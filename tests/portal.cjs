// In-memory DEV integration. No live accounts, no network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=n=>fs.readFileSync('src/v2/'+n,'utf8');
const ctx=vm.createContext({});
for(const n of ['Schema','DataRepository','QuestionService','PublishService','Monitor','StudentGateway','AttemptSync','Portal'])
 vm.runInContext(source(n+'.js'),ctx);
const schema=ctx.getV2Schema_(),tables=Object.keys(schema),db=Object.fromEntries(tables.map(t=>[t,[]]));
let login='t@example.invalid',serial=0,batches=0,lock=false;
const teacher=login,students=Array.from({length:45},(_,i)=>'s'+i+'@example.invalid');
db.Users=[teacher,...students].map((email,i)=>({user_id:'u'+i,identity_subject:'id'+i,display_name:'User '+i,email,role:i?'STUDENT':'TEACHER',active:true,created_at:'2026-01-01'}));
const props={},files={};
Object.assign(ctx,{
 Session:{getActiveUser:()=>({getEmail:()=>login})},
 CacheService:{getScriptCache:()=>({getAll:()=>({})})},
 Utilities:{getUuid:()=>String(++serial)},
 LockService:{getScriptLock:()=>({tryLock(){if(lock)return false;lock=true;return true},releaseLock(){lock=false}})},
 getV2Table_:name=>({fields:schema[name],sheet:{getSheetId:()=>tables.indexOf(name)}}),
 readV2Rows_:t=>structuredClone(db[t]),monitorRead_:()=>structuredClone(db),
 openDevCoreDatabase_:()=>({getId:()=>1,getSheetByName:t=>({getSheetId:()=>tables.indexOf(t)})}),
 DriveApp:{createFile:(name,data)=>{files[name]=data;return {getId:()=>name}},getFileById:id=>({getBlob:()=>({getDataAsString:()=>files[id]})})},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>props[k]=v})},
 Sheets:{Spreadsheets:{batchUpdate({requests}){
   batches++;
   for(const r of requests){
     const u=r.updateCells||r.appendCells,t=tables[u.sheetId??u.start.sheetId];
     for(const row of u.rows){
       const rec=Object.fromEntries(row.values.map((cell,i)=>[schema[t][i],Object.values(cell.userEnteredValue)[0]]));
       if(u.start)db[t][u.start.rowIndex-1]=rec;else db[t].push(rec);
     }
   }
 }}}});
const input={requestId:'12345678-1234-1234-1234-123456789012',title:'Test',minutes:40,emails:students,
 book:{format:'kitapcik-images-1',questions:Array.from({length:20},(_,i)=>({prompt:'Soru '+(i+1),
 options:[...'ABCD'].map(id=>({id,text:id})),points:5,correct_option_id:'A',image:'data:image/jpeg;base64,YQ=='}))}};
let checks=0;
function check(n,v){assert(v,n);console.log('PASS',n);checks++}
assert.throws(()=>ctx.createDevRun({...input,emails:['unregistered']}),/ROSTER/);
check('invalid enrollment no writes',batches===0);
login=students[0];assert.throws(()=>ctx.createDevRun(input),/DENIED/);
check('student cannot publish',batches===0);login=teacher;
const id=ctx.createDevRun(input);
check('one publish batch',batches===1&&db.Questions.length===20&&db.Enrollments.length===45);
check('same request no duplicate',ctx.createDevRun(input)===id&&batches===1);
check('45 waiting',ctx.getTeacherMonitor(id).rows.every(r=>r.state==='waiting'));
for(const user of students){
 login=user;const {initial,items}=ctx.openStudentExam(id);
 assert(items.length===20&&items[0].image&&!JSON.stringify(items).includes('correct_option_id'));
 const answers=Array(20).fill('');answers.fill('A',0,6);
 ctx.studentCommand(initial.attemptId,{action:'save',revision:0,answers});
 const resume=ctx.openStudentExam(id).initial;
 assert.equal(resume.revision,1);assert.equal(resume.attemptId,initial.attemptId);
 assert.equal(resume.answers.join(''),'AAAAAA');
}
login=teacher;
check('45 active, six answers each',ctx.getTeacherMonitor(id).rows.every(r=>r.state==='active'&&r.count===6));
for(const [i,user] of students.entries()){
 login=user;const cmd={action:'submit',answers:Array(20).fill('').fill('A',0,6),revision:1};
 const a=db.Attempts[i].attempt_id;
 assert.equal(ctx.studentCommand(a,cmd).status,'SUBMITTED');ctx.studentCommand(a,cmd);
 assert(!ctx.openStudentExam(id).items);
}
login=teacher;
check('one score each after repeat',db.Results.length===45&&db.Results.every(r=>r.score===30&&r.blank_count===14));
check('monitor shows 45 confirmed',ctx.getTeacherMonitor(id).rows.filter(r=>r.state==='done').length===45);
check('private book only once',Object.keys(files).length===1);
check('no leaked locks',!lock);
console.log(checks+' passed');
