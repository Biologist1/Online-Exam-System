/**
 * DEV-only synthetic fixture for primary-key lookup.
 * Refuses nonempty Users tables; cleans up its own temporary records.
 */
function testDevRepositoryLookup() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let sheet;
  let fixtureWritten = false;
  const checks = [];
  const fixture = [
    ['DEV-U001', 'dev-teacher-001', 'Test Teacher', 'teacher@example.com', 'TEACHER', true, '2026-12-10T00:00:00.000Z'],
    ['DEV-U002', 'dev-student-002', 'Test Student', 'student@example.com', 'STUDENT', true, '2026-12-10T00:00:00.000Z']
  ];
  function check(name, ok) {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  }
  function rejects(fn, code) {
    try { fn(); } catch (error) {
      if (error.message === code) return true;
      throw error;
    }
    return false;
  }
  function signature() {
    return JSON.stringify(sheet.getRange(2, 1, 2, 7).getValues());
  }
  try {
    sheet = getV2Table_('Users').sheet;
    if (sheet.getLastRow() !== 1) throw new Error('USERS_FIXTURE_REQUIRES_EMPTY_TABLE');
    const range = sheet.getRange(2, 1, 2, 7);
    // Format timestamps as text to preserve ISO representation.
    sheet.getRange(2, 7, 2, 1).setNumberFormat('@');
    range.setValues(fixture);
    fixtureWritten = true;
    SpreadsheetApp.flush();
    const before = signature();
    const record = findV2Record_('Users', 'DEV-U002');
    check('existing_key', record && record.user_id === 'DEV-U002' &&
      record.role === 'STUDENT' && record.display_name === 'Test Student' &&
      record.active === true && record.created_at === fixture[1][6]);
    check('missing_key', findV2Record_('Users', 'DEV-MISSING') === null);
    check('invalid_key', ['', ' ', 2, null, ' DEV-U001'].every(id =>
      rejects(() => findV2Record_('Users', id), 'INVALID_PRIMARY_KEY')));
    check('unknown_table', rejects(() =>
      findV2Record_('__unknown_table__', 'DEV-U001'), 'UNKNOWN_TABLE'));
    check('read_preserves_data', before === signature());
    // Temporarily replace a fixture key to exercise corruption detection.
    sheet.getRange(3, 1).setValue('DEV-U001');
    SpreadsheetApp.flush();
    check('duplicate_key', rejects(() =>
      findV2Record_('Users', 'DEV-U001'), 'DUPLICATE_PRIMARY_KEY'));
  } finally {
    try {
      if (fixtureWritten) {
        // Clear only the two rows reserved for this test, never the header.
        sheet.getRange(2, 1, 2, 7).clearContent();
        SpreadsheetApp.flush();
        if (sheet.getLastRow() !== 1) throw new Error('FIXTURE_CLEANUP_FAILED');
      }
    } finally {
      lock.releaseLock();
    }
  }
  const result = {environment: 'DEV', status: 'REPOSITORY_LOOKUP_OK',
    passed: checks.length, checks, fixtureCleanup: true};
  console.log(JSON.stringify(result));
  return result;
}
