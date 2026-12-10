const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../..');
const ctx = vm.createContext({});
for (const file of ['Schema.js', 'DataRepository.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'src/v2', file), 'utf8'), ctx, {filename: file});
}
const validate = ctx.validateV2UserRecord_;
const valid = {
  user_id: 'DEV-U001',
  identity_subject: 'dev-subject-001',
  display_name: 'Test Teacher',
  email: 'teacher@example.com',
  role: 'TEACHER',
  active: true,
  created_at: '2026-12-10T00:00:00.000Z'
};
const cases = [
  ['valid teacher', {}, null],
  ['valid inactive student', {role: 'STUDENT', active: false}, null],
  ['invalid role', {role: 'ADMIN'}, 'INVALID_ROLE'],
  ['string boolean', {active: 'true'}, 'INVALID_ACTIVE'],
  ['numeric boolean', {active: 1}, 'INVALID_ACTIVE'],
  ['empty display name', {display_name: ' '}, 'INVALID_FIELD: display_name'],
  ['numeric user ID', {user_id: 123}, 'INVALID_FIELD: user_id'],
  ['padded primary key', {user_id: ' DEV-U001 '}, 'INVALID_PRIMARY_KEY'],
  ['padded identity subject', {identity_subject: ' dev-subject-001 '}, 'INVALID_IDENTITY_SUBJECT'],
  ['invalid email', {email: 'teacherexample.com'}, 'INVALID_EMAIL'],
  ['invalid date', {created_at: '2026-02-30T00:00:00.000Z'}, 'INVALID_CREATED_AT'],
  ['noncanonical UTC date', {created_at: '2026-12-10T03:00:00+03:00'}, 'INVALID_CREATED_AT'],
  ['formula prefix', {display_name: '=SUM(1,2)'}, 'UNSAFE_TEXT: display_name'],
  ['formula prefix after space', {display_name: ' +1'}, 'UNSAFE_TEXT: display_name'],
  ['formula minus prefix', {display_name: '-1'}, 'UNSAFE_TEXT: display_name'],
  ['formula at prefix', {display_name: '@SUM(1,2)'}, 'UNSAFE_TEXT: display_name'],
  ['embedded tab', {display_name: 'Test\tTeacher'}, 'UNSAFE_TEXT: display_name'],
  ['extra field', {password: 'synthetic'}, 'INVALID_RECORD_FIELDS']
];
for (const [name, patch, expected] of cases) {
  test(name, () => {
    const record = {...valid, ...patch};
    const before = JSON.stringify(record);
    if (expected) assert.throws(() => validate(record), {message: expected});
    else assert.equal(validate(record), true);
    assert.equal(JSON.stringify(record), before);
  });
}
test('missing required field', () => {
  const record = {...valid};
  delete record.email;
  assert.throws(() => validate(record), {message: 'INVALID_RECORD_FIELDS'});
});
test('invalid record types', () => {
  for (const value of [null, undefined, [], 'record', 1]) {
    assert.throws(() => validate(value), {message: 'INVALID_RECORD'});
  }
});
