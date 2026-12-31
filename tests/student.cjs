const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('src/v2/'+n,'utf8');
let tests=0;
function check(label,ok){assert(ok,label);tests++;console.log('PASS',label)}
const ctx=vm.createContext({});
for(const file of ['Monitor','QuestionService','PublishService','StudentGateway'])vm.runInContext(read(file+'.js'),ctx);
const item={question_id:'q',ordinal:1,version_id:'v',prompt:'Q',correct_option_id:'A',points:5,
 options_json:JSON.stringify([{id:'A',text:'A'},{id:'B',text:'B'}])};
const book={format:'kitapcik-images-1',questions:[{...item,options:JSON.parse(item.options_json),image:'data:image/jpeg;base64,YQ=='}]};
const clean=ctx.studentView_([item],book);
check('no key or points',!JSON.stringify(clean).match(/correct|points|answer|version_id|question_id/));
check('image preserved',clean[0].image===book.questions[0].image);
check('text mode',ctx.studentView_([item],null)[0].prompt==='Q');
function reject(name,fn,re){assert.throws(fn,re);check(name,true)}
book.questions[0].correct_option_id='B';reject('key mismatch',()=>ctx.studentView_([item],book),/MISMATCH/);
book.questions[0].correct_option_id='A';book.questions[0].image='https://example.invalid';
reject('remote image',()=>ctx.studentView_([item],book),/MISMATCH/);
let opens=0,user='s@invalid',db={Users:[{user_id:'s',email:user,active:true,role:'STUDENT'}],
 ExamRuns:[{run_id:'r',version_id:'v',status:'OPEN',closes_at:new Date(Date.now()+120000).toISOString()}],
 ExamVersions:[{version_id:'v',exam_id:'e',status:'PUBLISHED',duration_sec:2400,scoring_policy:'POINTS_ONLY'}],
 Exams:[{exam_id:'e',title:'Exam'}],Enrollments:[{run_id:'r',user_id:'s',enrollment_id:'en',extra_time_sec:0,active:true}],
 Attempts:[],Questions:[item],Results:[]};
Object.assign(ctx,{Session:{getActiveUser:()=>({getEmail:()=>user})},readV2Rows_:n=>db[n],
 PropertiesService:{getScriptProperties:()=>({getProperty:()=>null})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
 Utilities:{getUuid:()=>String(++opens)},getV2Table_:()=>({sheet:{getSheetId:()=>1},fields:[]}),
 buildV2UpdateRowRequest_:(i,j,k,row)=>({updateCells:{rows:[row]}}),openDevCoreDatabase_:()=>({getId:()=>1}),
 Sheets:{Spreadsheets:{batchUpdate:({requests})=>db.Attempts.push(...requests[0].appendCells.rows)}},
 syncV2Attempt_:(u,id)=>({status:db.Results.length?'SUBMITTED':'IN_PROGRESS',attemptId:id})});
const start=()=>ctx.openStudentExam('r');
db.ExamRuns[0].status='CLOSED';reject('closed entry',start,/TIME/);db.ExamRuns[0].status='OPEN';
check('start',start().items.length===1);
check('deadline capped',db.Attempts[0].deadline_at===db.ExamRuns[0].closes_at);
check('reopen same attempt',start().initial.attemptId==='1'&&opens===1);
check('concurrent recheck',ctx.startStudentAttempt_('r','s',db.ExamVersions[0])==='1'&&opens===1);
db.Results.push({attempt_id:'1'});check('receipt hides questions',!start().items);
user='';reject('no account',start,/DENIED/);
const elements={},memory=new Map(),timers=new Map();
function make(){return {value:'',children:[],setAttribute(k,v){this[k]=v},append(x){this.children.push(x)},replaceChildren(){this.children=[]},showModal(){this.open=true},close(){this.open=false}}}
const fake={document:{getElementById:k=>elements[k]??=make(),createElement:make,addEventListener(){}},
 sessionStorage:{setItem:(k,v)=>memory.set(k,v),getItem:k=>memory.get(k)||null,removeItem:k=>memory.delete(k)},
 addEventListener(){},removeEventListener(){},scrollTo(){},performance:{now:()=>0},setInterval:(f,n)=>{timers.set(n,f);return n},
 clearInterval:n=>timers.delete(n),setTimeout(){},clearTimeout(){}};
function load(){
 const sandbox=vm.createContext({...fake,window:fake});
 for(const file of ['AttemptQueue','Presence','StudentExam']){
 const js=read(file+'.html').split('<script>')[1].split('</script>')[0].replace('/*SAMPLE*/null',JSON.stringify(Array(20).fill('image')));
 vm.runInContext(js,sandbox);
 }
 return elements.begin.onclick()
}
(async()=>{
 await load();check('20 items',elements.map.children.length===20);
 elements.options.children[1].onclick();check('choice',elements.count.textContent.startsWith('1 /'));
 elements.clear.onclick();check('clear',elements.count.textContent.startsWith('0 /'));
 elements.options.children[2].onclick();elements.mark.onclick();elements.next.onclick();check('flag',elements.map.children[0].className.includes('flag'));
 check('next',elements.number.textContent==='Soru 2 / 20');
 elements.pic.onclick();check('zoom',elements.zoom.open);elements.close.onclick();
 await load();check('pending restored',elements.options.children[2]['aria-pressed']==='true');
 await timers.get(15000)();check('autosave',elements.save.textContent.includes('kaydedildi'));
 elements.end.onclick();check('19 blank',elements.summary.textContent.includes('19 boş'));
 elements.cancel.onclick();check('cancel',!elements.confirmBox.open);
 elements.end.onclick();elements.confirm.onclick();await new Promise(setImmediate);
 check('demo receipt',!elements.receipt.hidden&&elements.exam.hidden);
 await load();check('receipt restored',elements.exam.hidden&&elements.result.textContent.includes('tamamlandı'));
 console.log(tests+' passed')
})().catch(e=>{console.error(e);process.exitCode=1});
