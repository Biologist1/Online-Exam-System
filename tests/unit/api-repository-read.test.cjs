const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.resolve(__dirname,'../../src/v2/DataRepository.js'),'utf8');
const fields = ['question_id','version_id','ordinal','prompt','options_json','correct_option_id','points'];
const s = stringValue => ({userEnteredValue:{stringValue}});
const n = numberValue => ({userEnteredValue:{numberValue}});
const row = values => ({values});
const header = row(fields.map(s));
const q = (id='Q1') => row([s(id),s('V1'),n(1),s('= 2 + 3'),s('[]'),s('A'),n(5)]);
function read(rows,patch={}) {
  const calls=[];
  const ctx=vm.createContext({
    Sheets:{Spreadsheets:{get(id,args){
      assert.equal(args.fields,'sheets(properties(title),data(startRow,startColumn,rowData(values(userEnteredValue))))');
      calls.push([id,args]);
      return {sheets:[{properties:{title:'Questions'},data:[{rowData:rows,...patch}]}]};
    }}}
  });
  vm.runInContext(source,ctx);
  ctx.openDevCoreDatabase_=()=>({getId:()=> 'DEV'});
  ctx.getV2Table_=()=>({fields,sheet:{
    getLastRow(){throw new Error('STALE_NATIVE_READ');},
    getRange(){throw new Error('STALE_NATIVE_READ');}
  }});
  const result=JSON.parse(JSON.stringify(ctx.readV2Rows_('Questions')));
  assert.equal(calls.length,1);
  assert.equal(calls[0][0],'DEV');
  assert.equal(calls[0][1].ranges[0],'Questions!A1:G');
  return result;
}
test('API reader ignores stale native data and preserves typed literal formula text',()=>{
  assert.deepEqual(read([header,q()]),[{question_id:'Q1',version_id:'V1',ordinal:1,
    prompt:'= 2 + 3',options_json:'[]',correct_option_id:'A',points:5}]);
});
test('header only and trailing empty rows produce no phantom records',()=>{
  assert.deepEqual(read([header,{},row([{}])]),[]);
});
test('omitted trailing cells normalize to empty string',()=>{
  const result=read([header,row([s('Q1'),s('V1')])]);
  assert.equal(result[0].points,'');assert.equal(result[0].version_id,'V1');
});
test('real formula rejected even if it would evaluate to blank',()=>{
  const r=q();r.values[3]={userEnteredValue:{formulaValue:'=""'}};
  assert.throws(()=>read([header,r]),{message:'UNEXPECTED_DATA_FORMULA'});
});
test('missing primary key rejected in nonempty row',()=>{
  const r=q();r.values[0]={};
  assert.throws(()=>read([header,r]),{message:'INVALID_PRIMARY_KEY'});
});
test('internal blank row rejected rather than shifting later records',()=>{
  assert.throws(()=>read([header,{},q()]),{message:'INVALID_PRIMARY_KEY'});
});
test('duplicate primary key rejected',()=>{
  assert.throws(()=>read([header,q(),q()]),{message:'DUPLICATE_PRIMARY_KEY'});
});
test('invalid API header rejected',()=>{
  assert.throws(()=>read([row([s('wrong')]),q()]),{message:'INVALID_API_HEADER'});
});
test('unexpected grid offset rejected',()=>{
  assert.throws(()=>read([header,q()],{startRow:1}),{message:'INVALID_API_GRID'});
});
