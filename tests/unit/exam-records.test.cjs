const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../../src/v2/ExamService.js'), 'utf8'), ctx);
const build = (...args) => JSON.parse(JSON.stringify(ctx.buildV2DraftRecords_(...args)));
const input = {title:'Fen Bilimleri', duration_sec:1800};
const now = '2026-12-10T20:00:00.000Z';
test('draft records match both schemas and share the generated exam ID', () => {
  assert.deepEqual(build('DEV-T1', input, 'E1', 'V1', now), {
    exam: {exam_id:'E1', owner_id:'DEV-T1', title:'Fen Bilimleri', created_at:now, archived_at:''},
    version: {version_id:'V1', exam_id:'E1', version_no:1, status:'DRAFT',
      duration_sec:1800, scoring_policy:'POINTS_ONLY', created_at:now, published_at:''}
  });
});
test('different draft identifiers and timestamps are retained', () => {
  const next = '2026-12-10T20:05:00.000Z';
  const result = build('DEV-T2', {title:'Fizik',duration_sec:60}, 'E2', 'V2', next);
  assert.equal(result.exam.owner_id,'DEV-T2');
  assert.equal(result.version.exam_id,result.exam.exam_id);
  assert.equal(result.version.version_id,'V2');
  assert.equal(result.version.duration_sec,60);
  assert.equal(result.exam.created_at,next);
  assert.equal(result.version.created_at,next);
});
test('record construction does not mutate validated input', () => {
  const frozen = Object.freeze({...input});
  build('DEV-T1',frozen,'E1','V1',now);
  assert.deepEqual(frozen,input);
});
