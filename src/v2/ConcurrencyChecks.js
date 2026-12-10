/**
 * Manual DEV concurrency experiment; no triggers or web deployment.
 * The rendezvous delay belongs only to this test harness.
 */
function prepareDevConcurrencyTest() {
  const config = getDevConfig_();
  const ss = SpreadsheetApp.openById(config.spreadsheetId);
  if (ss.getName() !== config.expectedTitle ||
      Session.getScriptTimeZone() !== 'Europe/Istanbul' ||
      ss.getSpreadsheetTimeZone() !== 'Europe/Istanbul') {
    throw new Error('DEV timezone or spreadsheet configuration mismatch.');
  }
  const startMs = Date.now() + 90000;
  PropertiesService.getScriptProperties().setProperty(
    'DEV_CONCURRENCY_START_MS', String(startMs));
  console.log(JSON.stringify({
    scriptTimeZone: Session.getScriptTimeZone(),
    spreadsheetTimeZone: ss.getSpreadsheetTimeZone(),
    startMs,
    startLocal: Utilities.formatDate(new Date(startMs),
      'Europe/Istanbul', 'yyyy-MM-dd HH:mm:ss.SSS')
  }));
}

function testDevConcurrentReport() {
  getDevConfig_();
  const startMs = Number(PropertiesService.getScriptProperties()
    .getProperty('DEV_CONCURRENCY_START_MS'));
  const remaining = startMs - Date.now();
  if (!Number.isFinite(remaining) || remaining <= 0 || remaining > 90000) {
    throw new Error('Prepare a fresh concurrency test first.');
  }
  const requestId = Utilities.getUuid();
  console.log(JSON.stringify({ requestId, startMs, readyMs: Date.now() }));
  Utilities.sleep(remaining);
  return runDevReport_(requestId);
}
