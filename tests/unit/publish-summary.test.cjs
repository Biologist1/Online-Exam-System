const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ctx = vm.createContext({});
for (const name of ['QuestionService.js','PublishService.js']) {
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../src/v2',name),'utf8'),ctx);
}
const make = (i,points=5) => ({
  question_id:'Q'+i,version_id:'V1',ordinal:i,prompt:'Question '+i,
  options_json:'[{"id":"A","text":"One"},{"id":"B","text":"Two"}]',
  correct_option_id:'A',points
});
const summarize = (rows,version='V1') =>
  JSON.parse(JSON.stringify(ctx.summarizeV2PublishQuestions_(rows,version)));
test('one question summary',()=>assert.deepEqual(summarize([make(1,5)]),{question_count:1,max_score:5}));
test('total points need not equal 100 and input order is preserved',()=>{
  const rows=[make(2,15),make(1,10)]; const before=JSON.stringify(rows);
  assert.deepEqual(summarize(rows),{question_count:2,max_score:25});
  assert.equal(JSON.stringify(rows),before);
});
test('200 questions with maximum points',()=>assert.deepEqual(
  summarize(Array.from({length:200},(_,i)=>make(i+1,100))),{question_count:200,max_score:20000}));
for(const [name,rows,code] of [
  ['empty exam',[],'PUBLISH_EMPTY_EXAM'],
  ['too many questions',Array.from({length:201},(_,i)=>make(i+1)),'PUBLISH_QUESTION_LIMIT'],
  ['malformed array',null,'PUBLISH_INVALID_QUESTION'],
  ['blank primary key',[{...make(1),question_id:''}],'PUBLISH_INVALID_QUESTION'],
  ['duplicate question ID',[make(1),{...make(2),question_id:'Q1'}],'PUBLISH_INVALID_QUESTION'],
  ['foreign version',[{...make(1),version_id:'V2'}],'PUBLISH_INVALID_QUESTION'],
  ['ordinal gap',[make(1),make(3)],'PUBLISH_INVALID_ORDINAL'],
  ['duplicate ordinal',[make(1),{...make(2),ordinal:1}],'PUBLISH_INVALID_ORDINAL'],
  ['noninteger ordinal',[{...make(1),ordinal:1.5}],'PUBLISH_INVALID_ORDINAL'],
  ['malformed options JSON',[{...make(1),options_json:'{'}],'PUBLISH_INVALID_QUESTION'],
  ['incorrect answer ID',[{...make(1),correct_option_id:'C'}],'PUBLISH_INVALID_QUESTION'],
  ['invalid points',[make(1,0)],'PUBLISH_INVALID_QUESTION'],
  ['noncanonical prompt',[{...make(1),prompt:'  Question 1  '}],'PUBLISH_INVALID_QUESTION']
]){
  test(name,()=>assert.throws(()=>summarize(rows),{message:code}));
}
