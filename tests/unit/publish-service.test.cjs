const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const fields=['version_id','exam_id','version_no','status','duration_sec','scoring_policy','created_at','published_at'];
const source=['DataRepository.js','ExamService.js','QuestionService.js','PublishService.js'].map(name=>
  fs.readFileSync(path.resolve(__dirname,'../../src/v2',name),'utf8'));
const original={version_id:'V1',exam_id:'E1',version_no:1,status:'DRAFT',duration_sec:1800,
  scoring_policy:'POINTS_ONLY',created_at:'2026-12-11T00:00:00.000Z',published_at:''};
const question=(id,version,ordinal,points)=>({question_id:id,version_id:version,ordinal,prompt:'Q '+id,
  options_json:'[{"id":"A","text":"One"},{"id":"B","text":"Two"}]',correct_option_id:'A',points});
function harness(opts={}) {
  const trace=[],calls=[];
  let locked=false,written=false;
  const version={...original,...opts.version};
  const other={...original,version_id:'V2',exam_id:'E2'};
  const rows=[other,version].map(x=>({...x}));
  const questions=opts.questions??[question('Q1','V1',1,10),question('Q2','V1',2,15),question('Q3','V2',1,100)];
  const mustLock=()=>assert.equal(locked,true);
  const ctx=vm.createContext({
    LockService:{getScriptLock:()=>({
      tryLock(ms){assert.equal(ms,10000);trace.push('lock');locked=!opts.timeout;return locked;},
      releaseLock(){mustLock();locked=false;trace.push('release');}
    })},
    Sheets:{Spreadsheets:{batchUpdate(body,id){
      mustLock();assert.equal(id,'DEV');trace.push('write');calls.push(body);
      if(opts.failWrite)throw new Error('MOCK_WRITE');
      assert.equal(body.requests.length,1);
      const request=body.requests[0].updateCells;
      assert.equal(request.start.sheetId,20);
      assert.equal(request.start.rowIndex,2);
      const values=request.rows[0].values.map(c=>Object.values(c.userEnteredValue)[0]);
      rows[1]=Object.fromEntries(fields.map((f,i)=>[f,values[i]]));
      if(opts.mismatch)rows[1].duration_sec=999;
      if(opts.otherMismatch)rows[0].duration_sec=999;
      written=true;
    }}}
  });
  for(const code of source)vm.runInContext(code,ctx);
  ctx.findV2Record_=(table,id)=>{
    mustLock();
    if(table==='Users')return id==='T1'?{user_id:id,role:opts.role||'TEACHER',active:opts.active!==false}:null;
    if(table==='ExamVersions')return id==='V1'?{...version}:null;
    if(table==='Exams')return opts.missingExam?null:{exam_id:'E1',owner_id:opts.otherOwner?'T2':'T1',archived_at:opts.archived?'2026-12-11T01:00:00.000Z':''};
    throw new Error('UNEXPECTED_TABLE');
  };
  ctx.openDevCoreDatabase_=()=>({getId:()=> 'DEV'});
  ctx.getV2Table_=table=>{mustLock();assert.equal(table,'ExamVersions');return {fields,sheet:{getSheetId:()=>20}};};
  ctx.readV2Rows_=table=>{
    mustLock();
    if(table==='Questions')return questions.map(q=>({...q}));
    assert.equal(table,'ExamVersions');
    if(written)trace.push('verify');
    if(opts.changed&&!written)return [other,{...version,duration_sec:999}];
    return rows.map(r=>({...r}));
  };
  return {publish:(owner='T1',id='V1')=>ctx.publishV2Exam_(owner,id),trace,calls,rows,questions};
}
test('publishes only the target version and calculates points from that version',()=>{
  const h=harness();const before=JSON.stringify(h.questions);
  const result=h.publish();
  assert.equal(result.question_count,2);assert.equal(result.max_score,25);
  assert.equal(result.version.status,'PUBLISHED');
  assert.equal(new Date(result.version.published_at).toISOString(),result.version.published_at);
  assert.deepEqual(JSON.parse(JSON.stringify(result.version)),
    {...original,status:'PUBLISHED',published_at:result.version.published_at});
  assert.equal(h.rows[0].status,'DRAFT');assert.equal(JSON.stringify(h.questions),before);
  assert.deepEqual(h.trace,['lock','write','verify','release']);
});
test('timeout does not write or release an unowned lock',()=>{
  const h=harness({timeout:true});assert.throws(()=>h.publish(),{message:'PUBLISH_LOCK_TIMEOUT'});
  assert.deepEqual(h.trace,['lock']);assert.equal(h.calls.length,0);
});
for(const [name,opts,owner,id,code] of [
  ['missing teacher',{},'X','V1','OWNER_NOT_FOUND'],
  ['student',{role:'STUDENT'},'T1','V1','OWNER_NOT_ACTIVE_TEACHER'],
  ['inactive teacher',{active:false},'T1','V1','OWNER_NOT_ACTIVE_TEACHER'],
  ['missing version',{},'T1','V9','VERSION_NOT_FOUND'],
  ['missing exam',{missingExam:true},'T1','V1','EXAM_NOT_FOUND'],
  ['other owner',{otherOwner:true},'T1','V1','EXAM_OWNER_MISMATCH'],
  ['archived exam',{archived:true},'T1','V1','EXAM_ARCHIVED'],
  ['published version',{version:{status:'PUBLISHED',published_at:'2026-12-11T01:00:00.000Z'}},'T1','V1','VERSION_NOT_DRAFT'],
  ['invalid policy',{version:{scoring_policy:'UNKNOWN'}},'T1','V1','PUBLISH_INVALID_SCORING_POLICY'],
  ['empty exam',{questions:[question('Q3','V2',1,5)]},'T1','V1','PUBLISH_EMPTY_EXAM'],
  ['corrupt ordinal',{questions:[question('Q1','V1',2,5)]},'T1','V1','PUBLISH_INVALID_ORDINAL'],
  ['version changed',{changed:true},'T1','V1','PUBLISH_VERSION_CHANGED']
]){
  test(name+' prevents publication write',()=>{
    const h=harness(opts);assert.throws(()=>h.publish(owner,id),{message:code});
    assert.equal(h.calls.length,0);assert.deepEqual(h.trace,['lock','release']);
  });
}
test('API error releases lock without retry',()=>{
  const h=harness({failWrite:true});assert.throws(()=>h.publish(),{message:'MOCK_WRITE'});
  assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','write','release']);
});
for(const flag of ['mismatch','otherMismatch']){
  test('verification rejects '+flag+' and releases lock',()=>{
    const h=harness({[flag]:true});assert.throws(()=>h.publish(),{message:'PUBLISH_VERIFICATION_FAILED'});
    assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','write','verify','release']);
  });
}
