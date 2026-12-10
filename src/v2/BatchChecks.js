/**
 * DEV-only API capability check; uses two temporary sheets, not core tables.
 * Run manually with no other DEV writers.
 */
function testDevAtomicBatch() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const created = [];
  const checks = [];
  const prefix = 'DEV_BATCH_' + Utilities.getUuid().replace(/-/g, '');
  let ss;
  function check(name, ok) {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  }
  function request(sheet, value, rowIndex = 0) {
    return {updateCells: {
      start: {sheetId: sheet.getSheetId(), rowIndex, columnIndex: 0},
      rows: [{values: [{userEnteredValue: {stringValue: value}}]}],
      fields: 'userEnteredValue'
    }};
  }
  function read(sheet) {
    const response = Sheets.Spreadsheets.Values.get(
      ss.getId(), sheet.getName() + '!A1', {valueRenderOption: 'UNFORMATTED_VALUE'});
    return response.values && response.values[0] && response.values[0][0];
  }
  try {
    ss = openDevCoreDatabase_();
    if (typeof Sheets === 'undefined') throw new Error('ADVANCED_SHEETS_NOT_ENABLED');
    const a = ss.insertSheet(prefix + '_A');
    created.push(a);
    const b = ss.insertSheet(prefix + '_B');
    created.push(b);
    SpreadsheetApp.flush();

    Sheets.Spreadsheets.batchUpdate({requests: [
      request(a, '000123'), request(b, 'DRAFT')
    ]}, ss.getId());
    check('valid_batch_both_written', read(a) === '000123' && read(b) === 'DRAFT');

    let invalidRejected = false;
    try {
      Sheets.Spreadsheets.batchUpdate({requests: [
        request(a, 'MUST_NOT_APPEAR'), request(b, 'INVALID', -1)
      ]}, ss.getId());
    } catch (error) {
      if (!/row.?index|negative|invalid|out of bounds/i.test(String(error.message))) throw error;
      invalidRejected = true;
    }
    check('invalid_batch_rejected', invalidRejected);
    check('invalid_batch_no_partial_write', read(a) === '000123' && read(b) === 'DRAFT');
  } finally {
    try {
      if (ss) {
        for (const sheet of created.reverse()) {
          if (!sheet.getName().startsWith(prefix + '_')) throw new Error('BATCH_FIXTURE_CLEANUP_REFUSED');
          ss.deleteSheet(sheet);
        }
        SpreadsheetApp.flush();
        if (ss.getSheets().some(s => s.getName().startsWith(prefix + '_'))) {
          throw new Error('BATCH_FIXTURE_CLEANUP_FAILED');
        }
      }
    } finally {
      lock.releaseLock();
    }
  }
  const result = {environment: 'DEV', status: 'ATOMIC_BATCH_OK',
    passed: checks.length, checks, fixtureCleanup: true};
  console.log(JSON.stringify(result));
  return result;
}
