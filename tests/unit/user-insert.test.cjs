const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../..');
const sources = ['Schema.js', 'DataRepository.js'].map(file =>
  [file, fs.readFileSync(path.join(root, 'src/v2', file), 'utf8')]);
const fields = ['user_id', 'identity_subject', 'display_name', 'email', 'role', 'active', 'created_at'];
const valid = {
  user_id: 'DEV-U001', identity_subject: 'dev-subject-001',
  display_name: 'Test Teacher', email: 'teacher@example.com',
  role: 'TEACHER', active: true, created_at: '2026-12-10T00:00:00.000Z'
};
const other = {...valid, user_id: 'DEV-U002', identity_subject: 'dev-subject-002'};
const valuesOf = record => fields.map(f => record[f]);

function harness({existing = [], timeout = false, failWrite = false,
  failFlush = false, corruptReadback = false, formulaReadback = false} = {}) {
  const data = [fields.slice(), ...existing.map(valuesOf)];
  const trace = [];
  let locked = false;
  let written = false;
  const requireLock = () => assert.equal(locked, true, 'operation without script lock');
  const sheet = {
    getName: () => 'Users',
    getLastRow() { requireLock(); return data.length; },
    getLastColumn() { requireLock(); return fields.length; },
    getRange(row, col, count, width) {
      requireLock();
      assert.equal(col, 1);
      assert.equal(width, fields.length);
      return {
        getValues() {
          requireLock();
          const result = data.slice(row - 1, row - 1 + count).map(v => v.slice());
          if (written && corruptReadback && row === data.length) result[0][0] = 'CORRUPTED';
          return result;
        },
        getFormulas() {
          requireLock();
          return Array.from({length: count}, () => Array.from({length: width},
            (_, i) => written && formulaReadback && row === data.length && i === 0 ? '=1' : ''));
        },
        setNumberFormats(formats) {
          requireLock();
          assert.equal(row, data.length + 1);
          assert.deepEqual(Array.from(formats[0]), ['@','@','@','@','@','General','@']);
          trace.push('format');
        },
        setValues(rows) {
          requireLock();
          assert.equal(row, data.length + 1);
          assert.equal(count, 1);
          trace.push('write');
          if (failWrite) throw new Error('MOCK_WRITE_ERROR');
          data.push(Array.from(rows[0]));
          written = true;
        }
      };
    }
  };
  const ctx = vm.createContext({
    LockService: {getScriptLock: () => ({
      tryLock(ms) {
        assert.equal(ms, 10000);
        trace.push('lock');
        if (timeout) return false;
        locked = true;
        return true;
      },
      releaseLock() {
        requireLock();
        trace.push('release');
        locked = false;
      }
    })},
    SpreadsheetApp: {flush() {
      requireLock();
      trace.push('flush');
      if (failFlush) throw new Error('MOCK_FLUSH_ERROR');
    }}
  });
  for (const [file, source] of sources) vm.runInContext(source, ctx, {filename: file});
  ctx.openDevCoreDatabase_ = () => ({
    getSheetByName(name) { requireLock(); assert.equal(name, 'Users'); return sheet; }
  });
  assert.equal(typeof ctx.insertV2Record_, 'function', 'INSERT function is missing');
  return {insert: (record = valid, table = 'Users') => ctx.insertV2Record_(table, record),
    data, trace, isLocked: () => locked};
}

test('one valid insert preserves values and releases lock after flush', () => {
  const h = harness();
  const before = JSON.stringify(valid);
  const result = h.insert();
  assert.deepEqual(JSON.parse(JSON.stringify(result)), valid);
  assert.deepEqual(h.data, [fields, valuesOf(valid)]);
  assert.equal(JSON.stringify(valid), before);
  assert.deepEqual(h.trace, ['lock','format','write','flush','release']);
  assert.equal(h.isLocked(), false);
});
test('distinct user preserves existing row and false boolean', () => {
  const h = harness({existing: [valid]});
  const record = {...other, active: false};
  h.insert(record);
  assert.deepEqual(h.data, [fields, valuesOf(valid), valuesOf(record)]);
  assert.equal(h.isLocked(), false);
});
for (const [name, record, expected] of [
  ['duplicate PK', {...other, user_id: valid.user_id}, 'DUPLICATE_PRIMARY_KEY'],
  ['duplicate identity subject', {...other, identity_subject: valid.identity_subject}, 'DUPLICATE_IDENTITY_SUBJECT'],
  ['leading apostrophe', {...other, display_name: "'Test"}, 'UNSAFE_TEXT_PREFIX']
]) {
  test(name + ' rejected without write', () => {
    const h = harness({existing: [valid]});
    assert.throws(() => h.insert(record), {message: expected});
    assert.deepEqual(h.data, [fields, valuesOf(valid)]);
    assert.deepEqual(h.trace, ['lock','release']);
  });
}
test('invalid record rejected before locking', () => {
  const h = harness();
  assert.throws(() => h.insert({...valid, role: 'ADMIN'}), {message: 'INVALID_ROLE'});
  assert.deepEqual(h.trace, []);
  assert.equal(h.data.length, 1);
});
test('formula input rejected before locking', () => {
  const h = harness();
  assert.throws(() => h.insert({...valid, display_name: '=1'}), {message: 'UNSAFE_TEXT: display_name'});
  assert.deepEqual(h.trace, []);
  assert.equal(h.data.length, 1);
});
test('unsupported table rejected before locking', () => {
  const h = harness();
  assert.throws(() => h.insert(valid, 'Exams'), {message: 'UNSUPPORTED_INSERT_TABLE'});
  assert.deepEqual(h.trace, []);
  assert.equal(h.data.length, 1);
});
test('lock timeout does not write or release unowned lock', () => {
  const h = harness({timeout: true});
  assert.throws(() => h.insert(), {message: 'INSERT_LOCK_TIMEOUT'});
  assert.deepEqual(h.trace, ['lock']);
  assert.equal(h.data.length, 1);
});
test('write exception releases lock', () => {
  const h = harness({failWrite: true});
  assert.throws(() => h.insert(), {message: 'MOCK_WRITE_ERROR'});
  assert.deepEqual(h.trace, ['lock','format','write','release']);
  assert.equal(h.data.length, 1);
});
test('flush exception releases lock; write outcome may be uncertain', () => {
  const h = harness({failFlush: true});
  assert.throws(() => h.insert(), {message: 'MOCK_FLUSH_ERROR'});
  assert.deepEqual(h.trace, ['lock','format','write','flush','release']);
  assert.equal(h.isLocked(), false);
});
for (const [name, option] of [['value mismatch','corruptReadback'], ['unexpected formula','formulaReadback']]) {
  test(name + ' fails verification and releases lock', () => {
    const h = harness({[option]: true});
    assert.throws(() => h.insert(), {message: 'INSERT_VERIFICATION_FAILED'});
    assert.deepEqual(h.trace, ['lock','format','write','flush','release']);
    assert.equal(h.data.length, 2, 'mock write remains; no rollback is implemented');
    assert.equal(h.isLocked(), false);
  });
}
