/**
 * Manual DEV integration test. Run only with no other DEV writers.
 * Uses the actual INSERT path; never clears unknown or mismatched records.
 */
function testDevUsersInsert() {
  const {sheet, fields} = getV2Table_('Users');
  if (sheet.getLastRow() !== 1) {
    throw new Error('USERS_FIXTURE_REQUIRES_EMPTY_TABLE');
  }
  const token = Utilities.getUuid();
  const teacher = {
    user_id: 'DEV-INSERT-T-' + token,
    identity_subject: '000123',
    display_name: 'Synthetic Teacher',
    email: 'teacher@example.com',
    role: 'TEACHER',
    active: true,
    created_at: '2026-12-10T00:00:00.000Z'
  };
  const student = {...teacher,
    user_id: 'DEV-INSERT-S-' + token,
    identity_subject: '000124',
    display_name: 'Synthetic Student',
    email: 'student@example.com',
    role: 'STUDENT',
    active: false
  };
  const fixtures = [teacher, student];
  const checks = [];
  const same = (a, b) => !!a && fields.every(f => a[f] === b[f]);
  const check = (name, ok) => {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  };
  const rejects = (record, code, table = 'Users') => {
    try { insertV2Record_(table, record); }
    catch (error) {
      if (error.message === code) return true;
      throw error;
    }
    return false;
  };
  try {
    check('insert_teacher', same(insertV2Record_('Users', teacher), teacher));
    check('insert_inactive_student', same(insertV2Record_('Users', student), student));
    check('exact_readback_types_and_values',
      fixtures.every(f => same(findV2Record_('Users', f.user_id), f)));
    check('duplicate_pk', rejects({...student, user_id: teacher.user_id,
      identity_subject: '000125'}, 'DUPLICATE_PRIMARY_KEY'));
    check('duplicate_identity', rejects({...student,
      user_id: 'DEV-INSERT-X-' + token, identity_subject: teacher.identity_subject},
      'DUPLICATE_IDENTITY_SUBJECT'));
    check('invalid_role', rejects({...student, role: 'ADMIN'}, 'INVALID_ROLE'));
    check('formula_rejected', rejects({...student, display_name: '=1'},
      'UNSAFE_TEXT: display_name'));
    check('unsupported_table', rejects(teacher, 'UNSUPPORTED_INSERT_TABLE', 'Exams'));
    const actual = readV2Rows_('Users');
    check('rejections_preserve_two_records',
      actual.length === 2 && fixtures.every((f, i) => same(actual[i], f)));
  } finally {
    // INSERT acquires its own lock; do not nest it inside a held lock.
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const rows = readV2Rows_('Users');
      if (rows.length > fixtures.length || rows.some(row =>
        !fixtures.some(f => same(row, f)))) {
        throw new Error('FIXTURE_CLEANUP_REFUSED_UNKNOWN_OR_MISMATCHED_RECORD');
      }
      if (rows.length) {
        sheet.getRange(2, 1, rows.length, fields.length).clearContent();
        SpreadsheetApp.flush();
      }
      if (sheet.getLastRow() !== 1) throw new Error('FIXTURE_CLEANUP_FAILED');
    } finally {
      lock.releaseLock();
    }
  }
  const result = {environment: 'DEV', status: 'USERS_INSERT_OK',
    passed: checks.length, checks, fixtureCleanup: true};
  console.log(JSON.stringify(result));
  return result;
}
