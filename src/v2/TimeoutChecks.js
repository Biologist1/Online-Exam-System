/**
 * DEV-only fault injection. Two one-shot triggers; no report is intentionally
 * written during the timeout phase. Run recovery separately after verification.
 */
function scheduleDevTimeoutTest() {
  const config = getDevConfig_();
  if (SpreadsheetApp.openById(config.spreadsheetId).getName() !== config.expectedTitle) {
    throw new Error('Unexpected DEV database.');
  }
  const properties = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const created = [];
  try {
    if (properties.getProperty('DEV_TIMEOUT_BATCH') ||
        ScriptApp.getProjectTriggers().some(t =>
          ['devTimeoutTrigger', 'devConcurrentTrigger'].includes(t.getHandlerFunction()))) {
      throw new Error('Previous test state remains; clean up after executions finish.');
    }
    const batchId = Utilities.getUuid();
    const startMs = Date.now() + 180000;
    created.push(ScriptApp.newTrigger('devTimeoutTrigger').timeBased().after(60000).create());
    created.push(ScriptApp.newTrigger('devTimeoutTrigger').timeBased().after(60000).create());
    properties.setProperty('DEV_TIMEOUT_BATCH', JSON.stringify({
      batchId, startMs, holderUid: created[0].getUniqueId(),
      contenderUid: created[1].getUniqueId()
    }));
    console.log(JSON.stringify({batchId, triggerCount: 2, holdMs: 20000,
      timeoutMs: 10000, startLocal: Utilities.formatDate(new Date(startMs),
        'Europe/Istanbul', 'yyyy-MM-dd HH:mm:ss.SSS')}));
  } catch (error) {
    created.forEach(t => ScriptApp.deleteTrigger(t));
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function devTimeoutTrigger(e) {
  getDevConfig_();
  const uid = e && String(e.triggerUid || '');
  if (!uid) throw new Error('Run scheduleDevTimeoutTest instead.');
  const own = ScriptApp.getProjectTriggers().find(t =>
    t.getHandlerFunction() === 'devTimeoutTrigger' && t.getUniqueId() === uid);
  const properties = PropertiesService.getScriptProperties();
  try {
    const batch = JSON.parse(properties.getProperty('DEV_TIMEOUT_BATCH') || 'null');
    if (!batch || ![batch.holderUid, batch.contenderUid].includes(uid)) {
      throw new Error('Unknown timeout test trigger.');
    }
    const remaining = batch.startMs - Date.now();
    if (remaining < -5000 || remaining > 180000) {
      throw new Error('Missed test rendezvous.');
    }
    if (remaining > 0) Utilities.sleep(remaining);
    if (uid === batch.holderUid) {
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      const acquiredMs = Date.now();
      try {
        properties.setProperty('DEV_TIMEOUT_HOLDER', JSON.stringify({
          batchId: batch.batchId, acquiredMs
        }));
        Utilities.sleep(20000);
      } finally {
        const releaseStartedMs = Date.now();
        lock.releaseLock();
        console.log(JSON.stringify({batchId: batch.batchId, role: 'HOLDER',
          acquiredMs, releaseStartedMs, heldMs: releaseStartedMs - acquiredMs}));
      }
      return;
    }
    // Wait for evidence that this batch's holder has acquired the real lock.
    let marker;
    do {
      marker = JSON.parse(properties.getProperty('DEV_TIMEOUT_HOLDER') || 'null');
      if (marker && marker.batchId === batch.batchId) break;
      Utilities.sleep(200);
    } while (Date.now() < batch.startMs + 8000);
    if (!marker || marker.batchId !== batch.batchId ||
        Date.now() - marker.acquiredMs > 5000) {
      throw new Error('Holder not ready or insufficient overlap; test inconclusive.');
    }
    const requestId = Utilities.getUuid();
    try {
      runDevReport_(requestId);
    } catch (error) {
      if (error.message !== 'REPORT_LOCK_TIMEOUT') throw error;
      console.log(JSON.stringify({batchId: batch.batchId, role: 'CONTENDER',
        requestId, status: 'EXPECTED_TIMEOUT', observedMs: Date.now()}));
      return;
    }
    throw new Error('Unexpected report success; timeout test failed.');
  } finally {
    if (own) ScriptApp.deleteTrigger(own);
  }
}

function cleanupDevTimeoutTest() {
  getDevConfig_();
  const triggers = ScriptApp.getProjectTriggers().filter(t =>
    t.getHandlerFunction() === 'devTimeoutTrigger');
  triggers.forEach(t => ScriptApp.deleteTrigger(t));
  const properties = PropertiesService.getScriptProperties();
  properties.deleteProperty('DEV_TIMEOUT_BATCH');
  properties.deleteProperty('DEV_TIMEOUT_HOLDER');
  console.log(JSON.stringify({removedTestTriggers: triggers.length}));
}
