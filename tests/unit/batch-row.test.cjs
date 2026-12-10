const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../../src/v2/DataRepository.js'), 'utf8'), ctx);
const build = (...args) => JSON.parse(JSON.stringify(ctx.buildV2UpdateRowRequest_(...args)));

test('row request preserves field order and explicit value types', () => {
  const record = {active:false, count:1800, id:'000123', blank:''};
  const before = JSON.stringify(record);
  assert.deepEqual(build(42, 1, ['id','count','active','blank'], record), {
    updateCells: {
      start:{sheetId:42,rowIndex:1,columnIndex:0},
      rows:[{values:[
        {userEnteredValue:{stringValue:'000123'}},
        {userEnteredValue:{numberValue:1800}},
        {userEnteredValue:{boolValue:false}},
        {userEnteredValue:{stringValue:''}}
      ]}],
      fields:'userEnteredValue'
    }
  });
  assert.equal(JSON.stringify(record), before);
});
test('formula-like string is literal, never formulaValue', () => {
  assert.deepEqual(build(0,1,['title'],{title:'=1'}).updateCells.rows[0].values,
    [{userEnteredValue:{stringValue:'=1'}}]);
});
test('missing and extra record fields are rejected', () => {
  for (const r of [{}, {id:'x',extra:1}]) {
    assert.throws(() => build(0,1,['id'],r), {message:'INVALID_BATCH_RECORD'});
  }
});
test('unsupported cell values are rejected', () => {
  for (const value of [null, undefined, {}, [], NaN, Infinity]) {
    assert.throws(() => build(0,1,['x'],{x:value}), {message:'INVALID_BATCH_CELL_VALUE'});
  }
});
test('invalid row coordinates and header overwrite are rejected', () => {
  for (const [sheet,row] of [[-1,1],[0,0],[0,-1],[0,1.5],['0',1]]) {
    assert.throws(() => build(sheet,row,['id'],{id:'x'}), {message:'INVALID_BATCH_COORDINATE'});
  }
});
test('invalid schema fields are rejected', () => {
  for (const fields of [[], ['id','id'], [''], null]) {
    assert.throws(() => build(0,1,fields,{id:'x'}), {message:'INVALID_BATCH_FIELDS'});
  }
});
