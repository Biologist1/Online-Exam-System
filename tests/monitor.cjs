const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('src/v2/'+n,'utf8');
let login='teacher@example.invalid',now=Date.now(),seq=0,count=0,cache={};
const db={
 Users:[['t','x','Teacher',login,'TEACHER',true],['s','y','İpek Test','s@example.invalid','STUDENT',true],['s2','z','Deniz','d@example.invalid','STUDENT',true]],
 Exams:[['exam','t','Test']],ExamVersions:[['v','exam']],ExamRuns:[['r','v','OPEN']],
 Enrollments:[['e','r','s',true],['e2','r','s2',true],['e3','other','s',true]],
 Questions:[['q1','v'],['q2','v'],['q3','other']],
 Attempts:[['a','e','',new Date(now+100000).toISOString(),'IN_PROGRESS']],
 Answers:[['b1','a','q1','A',1,new Date(now-10000).toISOString()],['b2','a','q2','',2,new Date(now-5000).toISOString()]],
 Results:[],Events:[['ev','other','a','TAB_HIDDEN','']]
};
function cell(x){return {userEnteredValue:{[typeof x==='boolean'?'boolValue':typeof x==='number'?'numberValue':'stringValue']:x}}}
const ctx=vm.createContext({Session:{getActiveUser:()=>({getEmail:()=>login})},
 CacheService:{getScriptCache:()=>({put:(k,v)=>cache[k]=v,getAll:()=>cache})},
 Utilities:{getUuid:()=>String(++seq)},
 Sheets:{Spreadsheets:{get:(id,{ranges})=>({sheets:ranges.map(range=>{
   const [title,col]=range.split('!A1:'),n=col.charCodeAt(0)-64;
   return {properties:{title},data:[{rowData:[schema[title],...db[title]].map(row=>({values:row.slice(0,n).map(cell)}))}]}
 })}),batchUpdate:({requests})=>db.Events.push(requests[0].appendCells.rows[0].values.map(c=>c.userEnteredValue.stringValue))}}});
for(const f of ['Schema.js','Monitor.js'])vm.runInContext(read(f),ctx);
const schema=ctx.getV2Schema_();
ctx.openDevCoreDatabase_=()=>({getId:()=>1,getSheetByName:()=>({getSheetId:()=>9})});
ctx.validateV2Header_=()=>{};
const panel=()=>ctx.getTeacherMonitor('r'), row=()=>panel().rows[0];
function test(desc,fn){fn();count++;console.log('PASS',desc)}
test('roster isolation',()=>assert.equal(panel().rows.length,2));
test('not started',()=>assert.equal(panel().rows[1].state,'waiting'));
test('blank omitted',()=>assert.equal(row().count,1));
test('last edit',()=>assert.equal(row().saved,now-5000));
test('no false disconnection',()=>assert.equal(row().pulse,0));
test('no foreign event',()=>assert.equal(row().tabs,0));
test('minimal receipt',()=>assert(!/email|example.invalid|score|correct|question_id|attempt_id/i.test(JSON.stringify(panel()))));
test('no anonymous access',()=>{login='';assert.throws(panel,/DENIED/)});
test('no student dashboard',()=>{login='s@example.invalid';assert.throws(panel,/DENIED/)});
test('invalid event',()=>assert.throws(()=>ctx.reportExamPresence('a','invalid'),/BAD_EVENT/));
test('wrong student',()=>{login='d@example.invalid';assert.throws(()=>ctx.reportExamPresence('a','PING'),/DENIED/)});
test('pulse separate from answers',()=>{login='s@example.invalid';for(const k of ['PING','TAB_HIDDEN','ALARM_STARTED'])ctx.reportExamPresence('a',k);
 login='teacher@example.invalid';assert(row().pulse>=now&&row().tabs===1&&row().alarm===1&&row().saved===now-5000)});
test('different owner',()=>{db.Exams[0][1]='other';assert.throws(panel,/DENIED/);db.Exams[0][1]='t'});
test('incomplete submission',()=>{db.Attempts[0][4]='SUBMITTED';assert.equal(row().state,'review')});
test('authoritative result',()=>{db.Attempts[0][4]='IN_PROGRESS';db.Results.push(['a',1,0,1,5,10,new Date(now).toISOString()]);assert.equal(row().state,'done')});
const elements={};
function element(){return {value:'',children:[],setAttribute(){},prepend(){},replaceChildren(){this.children=[]},append(...x){this.children.push(...x)}}}
const document={createElement:element,getElementById:id=>elements[id]??=element()};
const script=read('TeacherMonitor.html').split('<script>')[1].split('</script>')[0];
vm.runInNewContext(script,{window:{},document});
test('demo 8 rows',()=>assert.equal(elements.list.children.length,8));
test('Turkish name search',()=>{elements.search.value='ipek';elements.search.oninput();assert.equal(elements.matches.textContent,'1 öğrenci gösteriliyor')});
test('late signal filter',()=>{elements.search.value='';elements.events.value='late';elements.events.onchange();assert.equal(elements.matches.textContent,'1 öğrenci gösteriliyor')});
test('alarm filter',()=>{elements.events.value='alarm';elements.events.onchange();assert.equal(elements.matches.textContent,'1 öğrenci gösteriliyor')});
let api={withSuccessHandler(f){this.ok=f;return this},withFailureHandler(f){this.fail=f;return this},getTeacherMonitor(id){if(id==='r')this.ok(panel());else this.fail()}};
elements.events.value='';
vm.runInNewContext(script,{window:{google:{script:{run:api}}},document,setInterval:(fn,t)=>assert.equal(t,15000)});
test('live adapter',()=>{elements.run.value='r';elements.refresh.onclick();assert.equal(elements.list.children.length,2)});
test('failed fetch clears data',()=>{elements.run.value='bad';elements.refresh.onclick();assert.equal(elements.list.children.length,0)});
const student=vm.createContext({});
for(const name of ['AttemptQueue','Presence'])vm.runInContext(read(name+'.html').replace(/<\/?script>/g,''),student);
const events=[],timers=new Map();let change;
const host={sessionStorage:{getItem(){return null},removeItem(){}},google:{script:{run:{
 withSuccessHandler(f){this.ok=f;return this},withFailureHandler(){return this},
 reportExamPresence(id,type){assert.equal(id,'a');events.push(type);this.ok()}
}}},document:{hidden:false,addEventListener(k,f){change=f},removeEventListener(){change=null}},
 setInterval(f,t){timers.set(t,f);return t},clearInterval(t){timers.delete(t)},
 addEventListener(){},removeEventListener(){},setTimeout(){},clearTimeout(){}};
const client=student.mountMonitoredAttempt({attemptId:'a',answers:[''],status:'IN_PROGRESS',revision:0,
 serverTime:now,deadline:now+60000},null,()=>{},()=>{},host);
test('presence timer',()=>{timers.get(45000)();assert.deepEqual(events,['PING','PING'])});
test('tab and alarm distinct',()=>{host.document.hidden=true;change();client.alarmStarted();assert.deepEqual(events.slice(-2),['TAB_HIDDEN','ALARM_STARTED'])});
test('cleanup',()=>{client.destroy();assert.equal(timers.size,0);assert.equal(change,null)});
console.log(count+' passed')
