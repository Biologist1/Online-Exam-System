/**
 * DEV core schema v1, derived from docs/V2_DATA_MODEL.md.
 * This file does not create or migrate data automatically.
 */
function getV2Schema_() {
  return {
    Users: ['user_id', 'identity_subject', 'display_name', 'email', 'role', 'active', 'created_at'],
    Exams: ['exam_id', 'owner_id', 'title', 'created_at', 'archived_at'],
    ExamVersions: ['version_id', 'exam_id', 'version_no', 'status', 'duration_sec', 'scoring_policy', 'created_at', 'published_at'],
    Questions: ['question_id', 'version_id', 'ordinal', 'prompt', 'options_json', 'correct_option_id', 'points'],
    ExamRuns: ['run_id', 'version_id', 'status', 'opens_at', 'closes_at', 'started_at', 'closed_at'],
    Enrollments: ['enrollment_id', 'run_id', 'user_id', 'active', 'extra_time_sec'],
    Attempts: ['attempt_id', 'enrollment_id', 'started_at', 'deadline_at', 'status', 'submitted_at'],
    Answers: ['answer_id', 'attempt_id', 'question_id', 'selected_option_id', 'revision', 'updated_at'],
    Results: ['attempt_id', 'correct_count', 'wrong_count', 'blank_count', 'score', 'max_score', 'graded_at'],
    Events: ['event_id', 'run_id', 'attempt_id', 'event_type', 'created_at', 'detail_json'],
    Reports: ['run_id', 'file_id', 'status', 'revision', 'updated_at', 'last_error_code'],
    Jobs: ['job_id', 'dedupe_key', 'job_type', 'run_id', 'attempt_id', 'status', 'retry_count', 'next_retry_at', 'lease_until', 'last_error_code', 'created_at', 'updated_at']
  };
}

function openDevCoreDatabase_() {
  const config = getDevConfig_();
  const id = (PropertiesService.getScriptProperties()
    .getProperty('V2_DATABASE_ID') || '').trim();
  if (!/^[A-Za-z0-9_-]+$/.test(id) || id === config.spreadsheetId) {
    throw new Error('Missing or invalid separate V2_DATABASE_ID.');
  }
  const ss = SpreadsheetApp.openById(id);
  if (ss.getName() !== 'Online Exam System V2 - DEV Core Database') {
    throw new Error('Unexpected DEV core database title.');
  }
  return ss;
}

/** Read-only check of an existing table; no data is modified. */
function validateV2Header_(sheet, fields) {
  if (sheet.getLastRow() < 1 || sheet.getLastColumn() !== fields.length) {
    throw new Error('Header width mismatch: ' + sheet.getName());
  }
  const range = sheet.getRange(1, 1, 1, fields.length);
  if (range.getFormulas()[0].some(Boolean) ||
      !range.getValues()[0].every((v, i) => v === fields[i])) {
    throw new Error('Header mismatch: ' + sheet.getName());
  }
}

function verifyDevCoreSchema() {
  const ss = openDevCoreDatabase_();
  const schema = getV2Schema_();
  const names = Object.keys(schema);
  if (ss.getSheets().length !== names.length) {
    throw new Error('Expected exactly 12 core tables.');
  }
  const tables = names.map(name => {
    const sheet = ss.getSheetByName(name);
    if (!sheet) throw new Error('Missing table: ' + name);
    validateV2Header_(sheet, schema[name]);
    return {table: name, columns: schema[name].length, rows: sheet.getLastRow() - 1};
  });
  const result = {environment: 'DEV', status: 'SCHEMA_VERIFIED',
    tableCount: tables.length,
    columnCount: tables.reduce((sum, t) => sum + t.columns, 0), tables};
  console.log(JSON.stringify(result));
  return result;
}

function testDevCoreConnection() {
  const ss = openDevCoreDatabase_();
  const schema = getV2Schema_();
  const result = {environment: 'DEV', status: 'CORE_CONNECTED',
    title: ss.getName(), timeZone: ss.getSpreadsheetTimeZone(),
    existingSheets: ss.getSheets().map(s => ({name: s.getName(),
      usedRows: s.getLastRow(), usedColumns: s.getLastColumn()})),
    expectedTables: Object.keys(schema).length,
    expectedColumns: Object.values(schema).reduce((sum, cols) => sum + cols.length, 0)};
  console.log(JSON.stringify(result));
  return result;
}

/**
 * Explicit DEV-only schema installation. No tab deletion, no data clearing.
 * Re-running preserves valid headers and records; unknown layouts fail closed.
 */
function initializeDevCoreSchema() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = openDevCoreDatabase_();
    const schema = getV2Schema_();
    const names = Object.keys(schema);
    const sheets = ss.getSheets();
    const placeholder = ss.getSheetByName('Sayfa1');
    const isEmpty = sheet => sheet.getLastRow() === 0 && sheet.getLastColumn() === 0;

    // Validate the existing layout before making any changes.
    for (const sheet of sheets) {
      const name = sheet.getName();
      if (name === 'Sayfa1' && sheets.length === 1 && isEmpty(sheet)) continue;
      if (!names.includes(name)) throw new Error('Unexpected tab: ' + name);
      if (!isEmpty(sheet)) validateV2Header_(sheet, schema[name]);
      if (sheet.getMaxColumns() < schema[name].length) {
        throw new Error('Insufficient columns: ' + name);
      }
    }

    if (Session.getScriptTimeZone() !== 'Europe/Istanbul') {
      throw new Error('Unexpected script time zone.');
    }
    if (ss.getSpreadsheetTimeZone() !== 'Europe/Istanbul') {
      ss.setSpreadsheetTimeZone('Europe/Istanbul');
    }
    const created = [];
    const initialized = [];
    const preserved = [];
    if (placeholder) {
      placeholder.setName('Users');
      created.push('Users');
    }
    for (const name of names) {
      let sheet = ss.getSheetByName(name);
      if (!sheet) {
        sheet = ss.insertSheet(name);
        created.push(name);
      }
      if (isEmpty(sheet)) {
        const fields = schema[name];
        sheet.getRange(1, 1, 1, fields.length).setValues([fields]);
        sheet.setFrozenRows(1);
        initialized.push(name);
      } else {
        validateV2Header_(sheet, schema[name]);
        preserved.push(name);
      }
    }
    SpreadsheetApp.flush();
    if (ss.getSpreadsheetTimeZone() !== 'Europe/Istanbul') {
      throw new Error('Spreadsheet time zone not verified.');
    }
    const verified = verifyDevCoreSchema();
    console.log(JSON.stringify({environment: 'DEV', status: 'SCHEMA_INITIALIZED',
      timeZone: ss.getSpreadsheetTimeZone(), created, initialized, preserved,
      tableCount: verified.tableCount, columnCount: verified.columnCount}));
    return verified;
  } finally {
    lock.releaseLock();
  }
}
