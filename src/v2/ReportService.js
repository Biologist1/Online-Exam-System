/**
 * DEV-only reporting prototype. Run manually; do not deploy as a web app.
 * Exports the single synthetic results sheet; repeated requests update one file.
 */
function testDevReport() {
  return runDevReport_(Utilities.getUuid());
}

function getDevReportTarget_(reportKey) {
  const key = reportKey === undefined ? 'DEV-TEST-001' : reportKey;
  if (key !== 'DEV-TEST-001' &&
      (typeof key !== 'string' || !/^DEV-CREATE-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(key))) {
    throw new Error('Unexpected DEV report key.');
  }
  return {
    reportKey: key,
    name: key + '.xlsx',
    propertyKey: key === 'DEV-TEST-001' ? 'DEV_REPORT_FILE_ID' : 'DEV_REPORT_FILE_ID_' + key
  };
}

function runDevReport_(requestId, reportKey) {
  const target = getDevReportTarget_(reportKey);
  const config = getDevConfig_();
  const properties = PropertiesService.getScriptProperties();
  const folderId = (properties.getProperty('REPORT_FOLDER_ID') || '').trim();
  if (!/^[A-Za-z0-9_-]+$/.test(folderId)) {
    throw new Error('Missing or invalid REPORT_FOLDER_ID.');
  }
  if (typeof Drive === 'undefined') {
    throw new Error('Enable Advanced Drive service (Drive API v3) first.');
  }

  const lock = LockService.getScriptLock();
  const lockRequestedMs = Date.now();
  if (!lock.tryLock(10000)) {
    const lockTimeoutMs = Date.now();
    console.log(JSON.stringify({requestId, status: 'REPORT_LOCK_TIMEOUT',
      lockRequestedMs, lockTimeoutMs, waitMs: lockTimeoutMs - lockRequestedMs}));
    throw new Error('REPORT_LOCK_TIMEOUT');
  }
  const lockAcquiredMs = Date.now();
  try {
    const check = testDevConnection();
    const ss = SpreadsheetApp.openById(config.spreadsheetId);
    if (ss.getSheets().length !== 1 || check.rows !== 3) {
      throw new Error('Expected one sheet with three synthetic records.');
    }
    const sheet = ss.getSheetByName('Sonuclar');
    const values = sheet.getRange(2, 1, 3, 8).getDisplayValues();
    if (!values.every((row, i) =>
      row[1] === 'TEST-00' + (i + 1) &&
      row[3] === 'student' + (i + 1) + '@example.com')) {
      throw new Error('Unexpected fixture records; export refused.');
    }
    if (sheet.getRange(1, 1, 4, 8).getFormulas().some(row => row.some(Boolean))) {
      throw new Error('Unexpected formula in DEV fixture.');
    }

    const folder = DriveApp.getFolderById(folderId);
    if (folder.isTrashed() ||
        folder.getName() !== 'Online Exam System V2 - DEV Reports') {
      throw new Error('Unexpected DEV report folder.');
    }
    const name = target.name;
    const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const matches = folder.getFilesByName(name);
    const existing = matches.hasNext() ? matches.next() : null;
    if (matches.hasNext()) throw new Error('Duplicate reports; manual reconciliation required.');
    const savedId = properties.getProperty(target.propertyKey);
    if (savedId && (!existing || existing.getId() !== savedId)) {
      throw new Error('Stored file ID does not match folder; manual reconciliation required.');
    }
    if (existing && existing.getMimeType() !== mime) {
      throw new Error('Unexpected report MIME type.');
    }

    const url = 'https://www.googleapis.com/drive/v3/files/' +
      encodeURIComponent(config.spreadsheetId) + '/export?mimeType=' +
      encodeURIComponent(mime);
    const response = UrlFetchApp.fetch(url, {
      headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
      muteHttpExceptions: true
    });
    if (response.getResponseCode() !== 200) {
      throw new Error('XLSX export failed: HTTP ' + response.getResponseCode());
    }
    const blob = response.getBlob().setContentType(mime).setName(name);
    const bytes = blob.getBytes();
    if (bytes.length < 4 || bytes[0] !== 80 || bytes[1] !== 75 ||
        bytes[2] !== 3 || bytes[3] !== 4) {
      throw new Error('Export is not a recognized XLSX ZIP payload.');
    }

    let fileId;
    let action;
    if (existing) {
      fileId = existing.getId();
      const updated = Drive.Files.update({}, fileId, blob, { fields: 'id' });
      if (updated.id !== fileId) throw new Error('Unexpected update file ID.');
      action = 'UPDATED';
    } else {
      fileId = folder.createFile(blob).getId();
      action = 'CREATED';
    }
    properties.setProperty(target.propertyKey, fileId);
    const after = folder.getFilesByName(name);
    let count = 0;
    while (after.hasNext()) { after.next(); count++; }
    if (count !== 1) throw new Error('Expected exactly one matching report.');
    const result = { environment: 'DEV', requestId, reportKey: target.reportKey,
      action, fileId, matchingFiles: count, rows: check.rows };
    console.log(JSON.stringify(result));
    return result;
  } finally {
    const lockReleaseStartedMs = Date.now();
    lock.releaseLock();
    console.log(JSON.stringify({ requestId, lockRequestedMs, lockAcquiredMs,
      lockReleaseStartedMs, waitMs: lockAcquiredMs - lockRequestedMs }));
  }
}
