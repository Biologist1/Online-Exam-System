const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const teacher = {user_id: 'DEV-T1', role: 'TEACHER', active: true};
const source = fs.readFileSync(path.resolve(__dirname, '../../src/v2/ExamService.js'), 'utf8');
function harness(record, error) {
  const calls = [];
  const ctx = vm.createContext({findV2Record_: (table, id) => {
    calls.push([table,id]);
    if (error) throw error;
    return record;
  }});
  vm.runInContext(source, ctx);
  return {check: id => ctx.requireV2ActiveTeacher_(id), calls};
}
test('active teacher is accepted', () => {
  const h = harness(teacher);
  assert.equal(h.check('DEV-T1'), teacher);
  assert.deepEqual(h.calls, [['Users','DEV-T1']]);
});
for (const [name, record, code] of [
  ['missing owner', null, 'OWNER_NOT_FOUND'],
  ['inactive teacher', {...teacher, active:false}, 'OWNER_NOT_ACTIVE_TEACHER'],
  ['student', {...teacher, role:'STUDENT'}, 'OWNER_NOT_ACTIVE_TEACHER'],
  ['nonboolean active', {...teacher, active:'true'}, 'OWNER_NOT_ACTIVE_TEACHER'],
  ['unknown role', {...teacher, role:'ADMIN'}, 'OWNER_NOT_ACTIVE_TEACHER']
]) {
  test(name, () => {
    const h = harness(record);
    assert.throws(() => h.check('DEV-T1'), {message:code});
    assert.deepEqual(h.calls, [['Users','DEV-T1']]);
  });
}
test('invalid owner ID rejected before reading', () => {
  const h = harness(teacher);
  for (const id of [null, undefined, 1, '', ' ', ' DEV-T1']) {
    assert.throws(() => h.check(id), {message:'INVALID_OWNER_ID'});
  }
  assert.deepEqual(h.calls, []);
});
test('repository failure is not treated as authorization', () => {
  const h = harness(null, new Error('DATABASE_ERROR'));
  assert.throws(() => h.check('DEV-T1'), {message:'DATABASE_ERROR'});
});
