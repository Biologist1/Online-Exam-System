// Run from repository root: node tests/attempt-sync.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const file=name=>fs.readFileSync('src/v2/'+name,'utf8');
let db,locked=false,fail=false,serial=0,count=0;
const ctx=vm.createContext({
 LockService:{getScriptLock:()=>({tryLock(){if(locked)return false;return locked=true},releaseLock(){locked=false}})},
 Utilities:{getUuid:()=>String(++serial)},Sheets:{Spreadsheets:{batchUpdate({requests}){
   if(fail)throw Error('offline');
   const next=structuredClone(db);
   for(const r of requests){
     const u=r.updateCells||r.appendCells,t=Object.keys(schema)[u.sheetId??u.start.sheetId];
     for(const row of u.rows){
       const obj=Object.fromEntries(row.values.map((cell,i)=>[schema[t][i],Object.values(cell.userEnteredValue)[0]]));
       if(u.start)next[t][u.start.rowIndex-1]=obj;else next[t].push(obj);
     }
   }
   db=next;
 }}}});
for(const f of ['Schema','DataRepository','QuestionService','PublishService','AttemptSync'])
 vm.runInContext(file(f+'.js'),ctx);
vm.runInContext(file('AttemptQueue.html').replace(/<\/?script>/g,''),ctx);
const schema=ctx.getV2Schema_();
ctx.openDevCoreDatabase_=()=>({getId:()=>1,getSheetByName:t=>({getSheetId:()=>Object.keys(schema).indexOf(t)})});
ctx.readV2Rows_=t=>structuredClone(db[t]);
function reset(){
 db={Users:[{user_id:'s',role:'STUDENT',active:true}],
 Attempts:[{attempt_id:'a',enrollment_id:'e',started_at:'2020-01-01',deadline_at:'2099-01-01',status:'IN_PROGRESS',submitted_at:''}],
 Enrollments:[{enrollment_id:'e',user_id:'s',run_id:'r',active:true}],
 ExamRuns:[{run_id:'r',version_id:'v',status:'OPEN'}],
 ExamVersions:[{version_id:'v',status:'PUBLISHED',scoring_policy:'POINTS_ONLY'}],
 Questions:Array.from({length:20},(_,i)=>({question_id:'q'+i,ordinal:i+1,version_id:'v',prompt:'Q'+i,
 options_json:JSON.stringify(['A','B','C','D'].map(id=>({id,text:id}))),correct_option_id:'A',points:5})),
 Answers:[],Results:[]};fail=false;locked=false;
}
const answers=Array(20).fill('');answers.fill('A',0,6);
const run=(action='resume',revision=0,list=answers)=>ctx.syncV2Attempt_('s','a',{action,revision,answers:list});
const test=(name,fn)=>{reset();fn();count++;console.log('PASS',name)};
test('resume deadline',()=>assert.equal(run().deadline,Date.parse('2099-01-01')));
test('save then restore',()=>{run('save');assert.equal(run().answers.join(''),'AAAAAA')});
test('repeat save',()=>{run('save');assert.equal(run('save').revision,1);assert.equal(db.Answers.length,6)});
test('stale submit',()=>{run('save');assert.throws(()=>run('submit',0,Array(20).fill('B')),/CONFLICT/);assert.equal(db.Results.length,0)});
test('clear selection',()=>{run('save');run('save',1,Array(20).fill(''));assert.equal(run().answers.join(''),'')});
test('grade',()=>{run('submit');assert.equal(db.Results[0].score,30);assert.equal(db.Results[0].blank_count,14)});
test('lost receipt',()=>{let r=run('submit');assert.deepEqual(run('submit'),r);assert.equal(db.Results.length,1)});
test('reconcile',()=>{run('submit');db.Attempts[0].status='IN_PROGRESS';run();assert.equal(db.Attempts[0].status,'SUBMITTED')});
test('deadline ignores late answers',()=>{run('save');db.Attempts[0].deadline_at='2021-01-01';run('submit',1,Array(20).fill('A'));assert.equal(db.Results[0].score,30)});
test('closed run',()=>{db.ExamRuns[0].status='CLOSED';run('submit');assert.equal(db.Results[0].score,0)});
test('unauthorized',()=>{db.Enrollments[0].user_id='x';assert.throws(()=>run(),/DENIED/)});
test('invalid option',()=>assert.throws(()=>run('submit',0,Array(20).fill('E')),/OPTION/));
test('truncated snapshot',()=>assert.throws(()=>run('save',0,[]),/LENGTH/));
test('busy',()=>{locked=true;assert.throws(()=>run(),/BUSY/)});
test('failed batch',()=>{fail=true;assert.throws(()=>run('submit'),/offline/);assert(!locked&&!db.Answers.length&&!db.Results.length)});
test('no key or score in receipt',()=>{for(const r of [run(),run('submit')])assert(!/correct|score|options_json/.test(JSON.stringify(r)))});
async function client(){
 reset();
 let cache=null,last,offline=true,drop=false;
 const storage={getItem:()=>cache,setItem:(k,s)=>cache=s,removeItem:()=>cache=null};
 const queue=()=>ctx.createAttemptQueue(run(),async c=>{
   if(offline)throw Error('offline');
   const r=ctx.syncV2Attempt_('s','a',c);
   if(drop){drop=false;throw Error('lost reply')}return r;
 },s=>last=s,storage);
 let q=queue();q.edit(0,'A');await q.flush();assert.equal(last.code,'RETRY_PENDING');
 q=queue();assert.equal(last.answers[0],'A');offline=false;await q.flush();
 assert.equal(run().answers[0],'A');count++;console.log('PASS offline + reload');
 drop=true;q.edit(1,'B');await q.flush();q.edit(2,'A');q=queue();await q.flush();
 assert.equal(run().answers.join(''),'ABA');count++;console.log('PASS edit after lost save receipt');
 drop=true;await q.submit();assert.equal(last.code,'RETRY_PENDING');assert(!q.edit(0,'D'));
 await q.flush();assert.equal(last.code,'SUBMITTED');assert.equal(cache,null);assert.equal(db.Results.length,1);
 count++;console.log('PASS lost submit receipt');
 reset();q=queue();q.edit(0,'B');const flight=q.flush();q.edit(1,'A');await q.submit();await flight;
 assert.equal(db.Results[0].score,5);assert.equal(db.Results[0].wrong_count,1);assert.equal(db.Results.length,1);
 count++;console.log('PASS submit during autosave'); 
 reset();
 let tick,reconnect,expire,delay,sends=0;
 const host={sessionStorage:storage,addEventListener:(k,f)=>reconnect=f,removeEventListener:()=>reconnect=null,
 setInterval:(f,t)=>{tick=f;delay=t},clearInterval:()=>tick=null,setTimeout:f=>expire=f,clearTimeout:()=>expire=null};
 let view=ctx.mountAttemptQueue(run(),async c=>{
   sends++;if(offline)throw Error('offline');return ctx.syncV2Attempt_('s','a',c);
 },s=>last=s,host);
 assert.equal(delay,15000);await tick();assert.equal(sends,0);
 view.edit(0,'A');offline=true;await tick();offline=false;await reconnect();assert.equal(run().answers[0],'A');
 await tick();assert.equal(sends,2);count++;console.log('PASS dirty-only 15s timer + reconnect');
 db.Attempts[0].deadline_at='2021-01-01';view.edit(1,'A');expire();await new Promise(setImmediate);
 assert.equal(db.Results[0].score,5);assert(!tick&&!expire&&!reconnect);count++;console.log('PASS expiry + cleanup');
 cache='old';ctx.mountAttemptQueue(run(),null,s=>last=s,host);assert(!cache&&last.done);
 count++;console.log('PASS reload after submission');
 console.log(count+' passed');
}
client().catch(e=>{console.error(e);process.exitCode=1});
