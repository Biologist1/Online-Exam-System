const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ctx = vm.createContext({});
const file = path.resolve(__dirname, '../../src/v2/ExamService.js');
vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, {filename: file});
const validate = ctx.validateV2DraftInput_;

for (const [name, title, seconds, expected] of [
  ['valid title trimmed', '  Fen Bilimleri  ', 1800, 'Fen Bilimleri'],
  ['minimum duration', 'Quiz', 60, 'Quiz'],
  ['maximum duration', 'Exam', 10800, 'Exam'],
  ['maximum title length', 'a'.repeat(200), 600, 'a'.repeat(200)]
]) {
  test(name, () => assert.deepEqual(JSON.parse(JSON.stringify(validate(title, seconds))),
    {title: expected, duration_sec: seconds}));
}
for (const [name, title, seconds, code] of [
  ['empty title', '  ', 600, 'INVALID_EXAM_TITLE'],
  ['nontext title', 42, 600, 'INVALID_EXAM_TITLE'],
  ['title too long', 'a'.repeat(201), 600, 'INVALID_EXAM_TITLE'],
  ['formula prefix', ' =1', 600, 'UNSAFE_EXAM_TITLE'],
  ['apostrophe prefix', "'Exam", 600, 'UNSAFE_EXAM_TITLE'],
  ['tab inside title', 'A\tB', 600, 'UNSAFE_EXAM_TITLE'],
  ['below minimum', 'Exam', 59, 'INVALID_DURATION_SEC'],
  ['above maximum', 'Exam', 10801, 'INVALID_DURATION_SEC'],
  ['fractional duration', 'Exam', 60.5, 'INVALID_DURATION_SEC'],
  ['string duration', 'Exam', '600', 'INVALID_DURATION_SEC'],
  ['NaN duration', 'Exam', NaN, 'INVALID_DURATION_SEC']
]) {
  test(name, () => assert.throws(() => validate(title, seconds), {message: code}));
}
