const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const fields = {
  Exams:['exam_id','owner_id','title','created_at','archived_at'],
  ExamVersions:['version_id','exam_id','version_no','status','duration_sec','scoring_policy','created_at','published_at']
};
function harness(opts = {}) {
  const trace = [], calls = [];
  const rows = {Exams:opts.exams || [], ExamVersions:opts.versions || []};
  const teacher = {user_id:'T1',role:opts.role || 'TEACHER',active:opts.active !== false};
  const ids = ['E1','V1'];
  let locked = false, requests;
  const mustLock = () => assert.equal(locked,true);
  const ctx = vm.createContext({
    LockService:{getScriptLock:()=>({
      tryLock(ms){assert.equal(ms,10000); trace.push('lock'); locked=!opts.timeout; return locked;},
      releaseLock(){mustLock();locked=false;trace.push('release');}
    })},
    Utilities:{getUuid(){mustLock();return ids.shift();}},
    Sheets:{Spreadsheets:{
      batchUpdate(body,id){mustLock();assert.equal(id,'DEV');trace.push('batch');calls.push(body);
        if(opts.failWrite) throw new Error('MOCK_BATCH_FAILURE');
        requests=body.requests;
      },
      Values:{batchGet(id,params){mustLock();assert.equal(id,'DEV');trace.push('verify');
        assert.equal(params.valueRenderOption,'UNFORMATTED_VALUE');
        assert.equal(params.ranges.length,2);
        const valueRanges=requests.map(r=>{
          const values=r.updateCells.rows[0].values.map(c=>Object.values(c.userEnteredValue)[0]);
          if(values[values.length-1]==='') values.pop();
          return {values:[values]};
        });
        if(opts.mismatch)valueRanges[1].values[0][4]=999;
        return {valueRanges};
      }}
    }}
  });
  for(const name of ['DataRepository.js','ExamService.js']) {
    vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../src/v2',name),'utf8'),ctx);
  }
  ctx.findV2Record_=(table,id)=>{mustLock();assert.equal(table,'Users');return id==='T1'?teacher:null;};
  ctx.openDevCoreDatabase_=()=>({getId:()=> 'DEV'});
  ctx.getV2Table_=table=>{mustLock();return {fields:fields[table],sheet:{
    getLastRow:()=>rows[table].length+1,
    getMaxRows:()=>opts.full?1:1000,
    getSheetId:()=>table==='Exams'?10:20
  }};};
  ctx.readV2Rows_=table=>{mustLock();return rows[table];};
  return {create:(id='T1',title='  Fen  ',sec=1800)=>ctx.createV2DraftExam_(id,title,sec),trace,calls};
}
test('draft uses one batch for two linked rows, verifies and releases lock',()=>{
  const h=harness();
  const result=h.create();
  assert.equal(result.exam.title,'Fen');
  assert.equal(result.exam.exam_id,'E1');
  assert.equal(result.version.exam_id,'E1');
  assert.equal(result.version.version_id,'V1');
  assert.equal(result.version.status,'DRAFT');
  assert.equal(h.calls.length,1);
  const requests=h.calls[0].requests;
  assert.equal(requests.length,2);
  assert.equal(requests[0].updateCells.start.sheetId,10);
  assert.equal(requests[1].updateCells.start.sheetId,20);
  assert.equal(requests[0].updateCells.start.rowIndex,1);
  assert.deepEqual(h.trace,['lock','batch','verify','release']);
});
test('invalid input does not acquire lock or write',()=>{
  const h=harness(); assert.throws(()=>h.create('T1','',1800),{message:'INVALID_EXAM_TITLE'});
  assert.deepEqual(h.trace,[]); assert.equal(h.calls.length,0);
});
test('timeout does not write or release unowned lock',()=>{
  const h=harness({timeout:true});assert.throws(()=>h.create(),{message:'DRAFT_LOCK_TIMEOUT'});
  assert.deepEqual(h.trace,['lock']);assert.equal(h.calls.length,0);
});
for(const [name,opts,id,code] of [
  ['missing teacher',{},'MISSING','OWNER_NOT_FOUND'],
  ['student',{role:'STUDENT'},'T1','OWNER_NOT_ACTIVE_TEACHER'],
  ['inactive teacher',{active:false},'T1','OWNER_NOT_ACTIVE_TEACHER'],
  ['exam ID collision',{exams:[{exam_id:'E1'}]},'T1','DRAFT_ID_COLLISION'],
  ['version ID collision',{versions:[{version_id:'V1',exam_id:'OLD'}]},'T1','DRAFT_ID_COLLISION'],
  ['orphan version conflict',{versions:[{version_id:'OLD',exam_id:'E1'}]},'T1','DRAFT_ID_COLLISION'],
  ['table capacity exhausted',{full:true},'T1','DRAFT_TABLE_FULL']
]){
  test(name+' fails before batch',()=>{
    const h=harness(opts);assert.throws(()=>h.create(id),{message:code});
    assert.equal(h.calls.length,0);assert.deepEqual(h.trace,['lock','release']);
  });
}
test('batch exception is not automatically retried',()=>{
  const h=harness({failWrite:true});assert.throws(()=>h.create(),{message:'MOCK_BATCH_FAILURE'});
  assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','batch','release']);
});
test('verification mismatch fails and releases lock without retry',()=>{
  const h=harness({mismatch:true});assert.throws(()=>h.create(),{message:'DRAFT_VERIFICATION_FAILED'});
  assert.equal(h.calls.length,1);assert.deepEqual(h.trace,['lock','batch','verify','release']);
});
