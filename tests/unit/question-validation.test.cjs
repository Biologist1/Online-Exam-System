const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../src/v2/QuestionService.js'),'utf8'),ctx);
const validate = input => JSON.parse(JSON.stringify(ctx.validateV2QuestionInput_(input)));
const valid = {prompt:'  Bir cismin hizi nedir?\nVerilenleri kullaniniz.  ',
  options:[{id:'A',text:'  -5 m/s '},{id:'B',text:'+5 m/s'}],correct_option_id:'A',points:5};
test('valid question preserves literal signed values, line break and input',()=>{
  const before=JSON.stringify(valid);
  assert.deepEqual(validate(valid),{prompt:valid.prompt.trim(),options:[{id:'A',text:'-5 m/s'},{id:'B',text:'+5 m/s'}],correct_option_id:'A',points:5});
  assert.equal(JSON.stringify(valid),before);
});
test('five options and maximum points',()=>{
  const options=['A','B','C','D','E'].map((id,i)=>({id,text:String(i)}));
  assert.equal(validate({...valid,options,correct_option_id:'E',points:100}).options.length,5);
});
test('minimum points and formula-like text are literal',()=>{
  assert.equal(validate({...valid,prompt:'= 2 + 3',points:1}).prompt,'= 2 + 3');
});
for(const [name,patch,code] of [
  ['extra field',{ordinal:1},'INVALID_QUESTION_INPUT'],
  ['empty prompt',{prompt:' '},'INVALID_QUESTION_PROMPT'],
  ['long prompt',{prompt:'x'.repeat(4001)},'INVALID_QUESTION_PROMPT'],
  ['control character',{prompt:'A\u0000B'},'UNSAFE_QUESTION_TEXT'],
  ['one option',{options:[valid.options[0]]},'INVALID_QUESTION_OPTIONS'],
  ['six options',{options:Array(6).fill(valid.options[0])},'INVALID_QUESTION_OPTIONS'],
  ['invalid option ID',{options:[{id:'F',text:'x'},valid.options[1]]},'INVALID_OPTION_ID'],
  ['duplicate option ID',{options:[valid.options[0],{id:'A',text:'x'}]},'DUPLICATE_OPTION_ID'],
  ['blank option text',{options:[{id:'A',text:' '},valid.options[1]]},'INVALID_OPTION_TEXT'],
  ['long option text',{options:[{id:'A',text:'x'.repeat(1001)},valid.options[1]]},'INVALID_OPTION_TEXT'],
  ['duplicate option text',{options:[{id:'A',text:'x'},{id:'B',text:' x '}]},'DUPLICATE_OPTION_TEXT'],
  ['missing correct ID',{correct_option_id:'C'},'INVALID_CORRECT_OPTION'],
  ['zero points',{points:0},'INVALID_QUESTION_POINTS'],
  ['excess points',{points:101},'INVALID_QUESTION_POINTS'],
  ['fractional points',{points:1.5},'INVALID_QUESTION_POINTS'],
  ['string points',{points:'5'},'INVALID_QUESTION_POINTS']
]){
  test(name,()=>assert.throws(()=>validate({...valid,...patch}),{message:code}));
}
test('malformed input and missing field',()=>{
  const missing={...valid};delete missing.points;
  for(const input of [null,[],missing]) assert.throws(()=>validate(input),{message:'INVALID_QUESTION_INPUT'});
});
