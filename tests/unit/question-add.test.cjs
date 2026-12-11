const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const fields = ['question_id','version_id','ordinal','prompt','options_json','correct_option_id','points'];
const input = {prompt:'= 2 + 3',options:[{id:'A',text:'-5'},{id:'B',text:'5'}],correct_option_id:'B',points:10};
const source = ['DataRepository.js','ExamService.js','QuestionService.js'].map(name =>
  fs.readFileSync(path.resolve(__dirname,'../../src/v2',name),'utf8'));
function harness(opts={}) {
  const trace=[], calls=[], rows=opts.rows || [];
  let locked=false, saved;
  const mustLock=()=>assert.equal(locked,true);
  const ctx=vm.createContext({
    LockService:{getScriptLock:()=>({
      tryLock(ms){assert.equal(ms,10000);trace.push('lock');locked=!opts.timeout;return locked;},
      releaseLock(){mustLock();locked=false;trace.push('release');}
    })},
    Utilities:{getUuid(){mustLock();return 'QNEW';}},
    Sheets:{Spreadsheets:{
      batchUpdate(body,id){mustLock();assert.equal(id,'DEV');trace.push('write');calls.push(body);
        if(opts.failWrite)throw new Error('MOCK_WRITE');
        saved=body.requests[0].updateCells.rows[0].values.map(c=>Object.values(c.userEnteredValue)[0]);},
      Values:{get(id,range,params){mustLock();assert.equal(id,'DEV');trace.push('verify');
        assert.equal(range,'Questions!A'+(rows.length+2)+':G'+(rows.length+2));
        assert.equal(params.valueRenderOption,'UNFORMATTED_VALUE');
        const result=saved.slice();if(opts.mismatch)result[6]=999;return {values:[result]};}}
    }}
  });
  for(const code of source) vm.runInContext(code,ctx);
  ctx.findV2Record_=(table,id)=>{
    mustLock();
    if(table==='Users')return id==='T1'?{user_id:id,role:opts.role||'TEACHER',active:opts.active!==false}:null;
    if(table==='ExamVersions')return id==='V1'&&!opts.missingVersion?
      {version_id:'V1',exam_id:'E1',status:opts.published?'PUBLISHED':'DRAFT',published_at:opts.published?'2026-12-11T00:00:00.000Z':''}:null;
    if(table==='Exams')return opts.missingExam?null:
      {exam_id:'E1',owner_id:opts.otherOwner?'T2':'T1',archived_at:opts.archived?'2026-12-11T00:00:00.000Z':''};
    throw new Error('UNEXPECTED_TABLE');
  };
  ctx.openDevCoreDatabase_=()=>({getId:()=> 'DEV'});
  ctx.getV2Table_=table=>{mustLock();assert.equal(table,'Questions');return {fields,sheet:{
    getSheetId:()=>30,getLastRow:()=>rows.length+1,getMaxRows:()=>opts.full?rows.length+1:1000
  }};};
  ctx.readV2Rows_=table=>{mustLock();assert.equal(table,'Questions');return rows;};
  return {add:(id='T1',version='V1',q=input)=>ctx.addV2Question_(id,version,q),trace,calls};
}
test('first question writes literal text, exact JSON and ordinal one',()=>{
  const h=harness();const q=h.add();
  assert.equal(q.ordinal,1);assert.equal(q.version_id,'V1');assert.equal(q.correct_option_id,'B');
  assert.equal(q.options_json,JSON.stringify(input.options));
  assert.equal(h.calls.length,1);
  const r=h.calls[0].requests[0].updateCells;
  assert.equal(r.start.rowIndex,1);
  assert.deepEqual(JSON.parse(JSON.stringify(r.rows[0].values[3])),{userEnteredValue:{stringValue:'= 2 + 3'}});
  assert.deepEqual(h.trace,['lock','write','verify','release']);
});
test('next ordinal uses maximum for same version only',()=>{
  const h=harness({rows:[{question_id:'Q1',version_id:'V1',ordinal:1},
    {question_id:'Q3',version_id:'V1',ordinal:3},{question_id:'Q4',version_id:'V2',ordinal:150}]});
  assert.equal(h.add().ordinal,4);
});
test('invalid input fails before lock',()=>{
  const h=harness();assert.throws(()=>h.add('T1','V1',{...input,points:0}),{message:'INVALID_QUESTION_POINTS'});
  assert.deepEqual(h.trace,[]);
});
test('timeout does not release unowned lock',()=>{
  const h=harness({timeout:true});assert.throws(()=>h.add(),{message:'QUESTION_LOCK_TIMEOUT'});
  assert.deepEqual(h.trace,['lock']);assert.equal(h.calls.length,0);
});
for(const [name,opts,id,version,code] of [
 ['missing owner',{},'X','V1','OWNER_NOT_FOUND'],
 ['student',{role:'STUDENT'},'T1','V1','OWNER_NOT_ACTIVE_TEACHER'],
 ['inactive teacher',{active:false},'T1','V1','OWNER_NOT_ACTIVE_TEACHER'],
 ['invalid version',{},'T1',' V1','INVALID_VERSION_ID'],
 ['missing version',{missingVersion:true},'T1','V1','VERSION_NOT_FOUND'],
 ['missing exam',{missingExam:true},'T1','V1','EXAM_NOT_FOUND'],
 ['other owner',{otherOwner:true},'T1','V1','EXAM_OWNER_MISMATCH'],
 ['archived exam',{archived:true},'T1','V1','EXAM_ARCHIVED'],
 ['published version',{published:true},'T1','V1','VERSION_NOT_DRAFT'],
 ['duplicate ordinal',{rows:[{question_id:'A',version_id:'V1',ordinal:1},{question_id:'B',version_id:'V1',ordinal:1}]},'T1','V1','QUESTION_ORDINAL_CORRUPTION'],
 ['invalid ordinal',{rows:[{question_id:'A',version_id:'V1',ordinal:'1'}]},'T1','V1','QUESTION_ORDINAL_CORRUPTION'],
 ['question limit',{rows:[{question_id:'A',version_id:'V1',ordinal:200}]},'T1','V1','QUESTION_LIMIT_REACHED'],
 ['question ID collision',{rows:[{question_id:'QNEW',version_id:'V2',ordinal:1}]},'T1','V1','QUESTION_ID_COLLISION'],
 ['full table',{full:true},'T1','V1','QUESTION_TABLE_FULL']
]){
  test(name+' rejects without write',()=>{
    const h=harness(opts);assert.throws(()=>h.add(id,version),{message:code});
    assert.equal(h.calls.length,0);assert.deepEqual(h.trace,['lock','release']);
  });
}
test('API error releases lock without retry',()=>{
 const h=harness({failWrite:true});assert.throws(()=>h.add(),{message:'MOCK_WRITE'});
 assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','write','release']);
});
test('readback mismatch releases lock without retry',()=>{
 const h=harness({mismatch:true});assert.throws(()=>h.add(),{message:'QUESTION_VERIFICATION_FAILED'});
 assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','write','verify','release']);
});
