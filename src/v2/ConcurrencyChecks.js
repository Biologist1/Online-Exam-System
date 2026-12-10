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

/**
 * Starts two one-shot DEV trigger executions with a shared rendezvous.
 * Trigger delivery is approximate; overlap must be verified from measurements.
 */
function scheduleDevConcurrencyTest() {
  return scheduleDevReportRace_(false);
}

function scheduleDevFirstCreateTest() {
  return scheduleDevReportRace_(true);
}

function scheduleDevReportRace_(firstCreate) {
  const config = getDevConfig_();
  const ss = SpreadsheetApp.openById(config.spreadsheetId);
  if (ss.getName() !== config.expectedTitle ||
      Session.getScriptTimeZone() !== 'Europe/Istanbul' ||
      ss.getSpreadsheetTimeZone() !== 'Europe/Istanbul') {
    throw new Error('Unexpected DEV configuration.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const created = [];
  try {
    const properties = PropertiesService.getScriptProperties();
    if (properties.getProperty('DEV_CONCURRENCY_BATCH') ||
        properties.getProperty('DEV_TIMEOUT_BATCH') ||
        ScriptApp.getProjectTriggers().some(t =>
          ['devConcurrentTrigger', 'devTimeoutTrigger'].includes(t.getHandlerFunction()))) {
      throw new Error('Previous test triggers remain. Run cleanupDevConcurrencyTest first.');
    }
    const startMs = Date.now() + 180000;
    const batchId = Utilities.getUuid();
    const target = getDevReportTarget_(firstCreate ? 'DEV-CREATE-' + batchId : undefined);
    if (firstCreate) {
      const folderId = properties.getProperty('REPORT_FOLDER_ID');
      if (!folderId) throw new Error('Missing DEV report folder.');
      const folder = DriveApp.getFolderById(folderId);
      if (folder.isTrashed() || folder.getName() !== 'Online Exam System V2 - DEV Reports') {
        throw new Error('Unexpected DEV report folder.');
      }
      if (folder.getFilesByName(target.name).hasNext() ||
          properties.getProperty(target.propertyKey)) {
        throw new Error('Expected an unused report key.');
      }
    }
    for (let i = 0; i < 2; i++) {
      created.push(ScriptApp.newTrigger('devConcurrentTrigger')
        .timeBased().after(60000).create());
    }
    const triggerIds = created.map(t => t.getUniqueId());
    PropertiesService.getScriptProperties().setProperty(
      'DEV_CONCURRENCY_BATCH', JSON.stringify({batchId, startMs, triggerIds, reportKey: target.reportKey}));
    console.log(JSON.stringify({batchId, triggerCount: triggerIds.length,
      reportKey: target.reportKey, initialMatchingFiles: firstCreate ? 0 : null,
      startLocal: Utilities.formatDate(new Date(startMs),
        'Europe/Istanbul', 'yyyy-MM-dd HH:mm:ss.SSS')}));
  } catch (error) {
    created.forEach(t => ScriptApp.deleteTrigger(t));
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function devConcurrentTrigger(e) {
  getDevConfig_();
  const uid = e && String(e.triggerUid || '');
  if (!uid) throw new Error('Run scheduleDevConcurrencyTest instead.');
  const own = ScriptApp.getProjectTriggers().find(t =>
    t.getHandlerFunction() === 'devConcurrentTrigger' && t.getUniqueId() === uid);
  try {
    const batch = JSON.parse(PropertiesService.getScriptProperties()
      .getProperty('DEV_CONCURRENCY_BATCH') || 'null');
    if (!batch || !batch.triggerIds.includes(uid)) {
      throw new Error('Unknown or expired test trigger.');
    }
    const requestId = Utilities.getUuid();
    const readyMs = Date.now();
    const remaining = batch.startMs - readyMs;
    console.log(JSON.stringify({batchId: batch.batchId, requestId,
      startMs: batch.startMs, readyMs, reportKey: batch.reportKey}));
    if (remaining < -10000 || remaining > 180000) {
      throw new Error('Trigger missed rendezvous window; repeat experiment.');
    }
    if (remaining > 0) Utilities.sleep(remaining);
    return runDevReport_(requestId, batch.reportKey);
  } finally {
    if (own) ScriptApp.deleteTrigger(own);
  }
}

function cleanupDevConcurrencyTest() {
  getDevConfig_();
  const triggers = ScriptApp.getProjectTriggers().filter(t =>
    t.getHandlerFunction() === 'devConcurrentTrigger');
  triggers.forEach(t => ScriptApp.deleteTrigger(t));
  PropertiesService.getScriptProperties().deleteProperty('DEV_CONCURRENCY_BATCH');
  console.log(JSON.stringify({removedTestTriggers: triggers.length}));
}
