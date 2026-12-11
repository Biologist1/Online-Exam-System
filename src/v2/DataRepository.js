/**
 * DEV read-only repository foundation.
 * Internal functions must not be exposed directly to a client.
 */
function getV2Table_(tableName) {
  const schema = getV2Schema_();
  if (typeof tableName !== 'string' ||
      !Object.prototype.hasOwnProperty.call(schema, tableName)) {
    throw new Error('UNKNOWN_TABLE');
  }
  const sheet = openDevCoreDatabase_().getSheetByName(tableName);
  if (!sheet) throw new Error('MISSING_TABLE');
  const fields = schema[tableName];
  validateV2Header_(sheet, fields);
  return {sheet, fields};
}

function readV2Rows_(tableName) {
  const {sheet, fields} = getV2Table_(tableName);
  const count = sheet.getLastRow() - 1;
  if (count === 0) return [];
  const range = sheet.getRange(2, 1, count, fields.length);
  if (range.getFormulas().some(row => row.some(Boolean))) {
    throw new Error('UNEXPECTED_DATA_FORMULA');
  }
  const keys = new Set();
  return range.getValues().map((row, index) => {
    const key = row[0];
    if (typeof key !== 'string' || !key.trim() || key !== key.trim()) {
      // DEV diagnostic only: report types and validity, never record contents.
      const diagnostic = {
        table: tableName, rowNumber: index + 2, nativeLastRow: count + 1,
        nativeKeyType: typeof key, nativeKeyBlank: key === '',
        nativeNonblankCells: row.filter(v => v !== '').length
      };
      try {
        const ss = openDevCoreDatabase_();
        const cell = tableName + '!A' + (index + 2);
        const response = Sheets.Spreadsheets.Values.get(ss.getId(), cell,
          {valueRenderOption:'UNFORMATTED_VALUE'});
        const apiKey = ((response.values || [])[0] || [])[0];
        diagnostic.apiKeyType = typeof apiKey;
        diagnostic.apiKeyValid = typeof apiKey === 'string' &&
          !!apiKey.trim() && apiKey === apiKey.trim();
        diagnostic.keysEqual = apiKey === key;
      } catch (error) {
        diagnostic.apiDiagnosticFailed = true;
      }
      console.log('DEV_PK_DIAGNOSTIC ' + JSON.stringify(diagnostic));
      throw new Error('INVALID_PRIMARY_KEY');
    }
    if (keys.has(key)) throw new Error('DUPLICATE_PRIMARY_KEY');
    keys.add(key);
    const record = {};
    fields.forEach((field, i) => { record[field] = row[i]; });
    return record;
  });
}

/** DEV-only smoke test. No records or private values are logged. */
function testDevRepositoryRead() {
  const schema = getV2Schema_();
  const tables = Object.keys(schema).map(table => ({
    table, rows: readV2Rows_(table).length
  }));
  let invalidTableRejected = false;
  try {
    readV2Rows_('__unknown_table__');
  } catch (error) {
    if (error.message !== 'UNKNOWN_TABLE') throw error;
    invalidTableRejected = true;
  }
  if (!invalidTableRejected) throw new Error('Unknown table was accepted.');
  const result = {environment: 'DEV', status: 'REPOSITORY_READ_OK',
    tableCount: tables.length, invalidTableRejected, tables};
  console.log(JSON.stringify(result));
  return result;
}
function findV2Record_(tableName, id) {
  if (typeof id !== 'string' || !id.trim() || id !== id.trim()) {
    throw new Error('INVALID_PRIMARY_KEY');
  }

  const rows = readV2Rows_(tableName);
  const primaryKey = getV2Schema_()[tableName][0];

  return rows.find(row => row[primaryKey] === id) || null;
}

function validateV2UserRecord_(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    throw new Error('INVALID_RECORD');
  }

  const fields = getV2Schema_().Users;

  // 1. Eksik ve fazla alan kontrolü
  if (
    Object.keys(record).length !== fields.length ||
    !fields.every(field =>
      Object.prototype.hasOwnProperty.call(record, field))
  ) {
    throw new Error('INVALID_RECORD_FIELDS');
  }

  // 2. Metin alanlarının doğrulanması
  const textFields = fields.filter(field => field !== 'active');

  for (const field of textFields) {
    const value = record[field];

    if (typeof value !== 'string' || !value.trim()) {
      throw new Error('INVALID_FIELD: ' + field);
    }

    // 3. Formül enjeksiyonu kontrolü
    if (/^[=+\-@]/.test(value.trim()) || /[\r\n\t]/.test(value)) {
      throw new Error('UNSAFE_TEXT: ' + field);
    }
  }

  // 4. Birincil anahtar kontrolü
  if (record.user_id !== record.user_id.trim()) {
    throw new Error('INVALID_PRIMARY_KEY');
  }

  // 5. Kullanıcı kimliği kontrolü
  if (record.identity_subject !== record.identity_subject.trim()) {
    throw new Error('INVALID_IDENTITY_SUBJECT');
  }

  // 6. Rol kontrolü
  if (!['TEACHER', 'STUDENT'].includes(record.role)) {
    throw new Error('INVALID_ROLE');
  }

  // 7. Boolean kontrolü
  if (typeof record.active !== 'boolean') {
    throw new Error('INVALID_ACTIVE');
  }

  // 8. E-posta biçimi kontrolü
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) {
    throw new Error('INVALID_EMAIL');
  }

  // 9. UTC ISO 8601 tarih kontrolü
  const date = new Date(record.created_at);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString() !== record.created_at
  ) {
    throw new Error('INVALID_CREATED_AT');
  }

  return true;
}
function insertV2Record_(tableName, record) {
  if (tableName !== 'Users') {
    throw new Error('UNSUPPORTED_INSERT_TABLE');
  }

  validateV2UserRecord_(record);

  const lock = LockService.getScriptLock();

  if (!lock.tryLock(10000)) {
    throw new Error('INSERT_LOCK_TIMEOUT');
  }

  try {
    const {sheet, fields} = getV2Table_(tableName);
    const rows = readV2Rows_(tableName);

    // Primary key kontrolü
    if (rows.some(row => row.user_id === record.user_id)) {
      throw new Error('DUPLICATE_PRIMARY_KEY');
    }

    // Unique constraint kontrolü
    if (rows.some(row =>
      row.identity_subject === record.identity_subject)) {
      throw new Error('DUPLICATE_IDENTITY_SUBJECT');
    }

    // Metin dönüşümü riskine karşı ek kontrol
    if (fields.some(field =>
      typeof record[field] === 'string' &&
      record[field].startsWith("'"))) {
      throw new Error('UNSAFE_TEXT_PREFIX');
    }

    // Kaydı hazırla
    const values = fields.map(field => record[field]);
    const rowNumber = sheet.getLastRow() + 1;

    const range = sheet.getRange(
      rowNumber, 1, 1, fields.length
    );

    // Hücre biçimlerini ayarla
    range.setNumberFormats([
      fields.map(field =>
        field === 'active' ? 'General' : '@')
    ]);

    // Kaydı yaz
    range.setValues([values]);

    SpreadsheetApp.flush();

    // Yazılan kaydı doğrula
    const saved = range.getValues()[0];

    if (
      range.getFormulas()[0].some(Boolean) ||
      !values.every((value, i) => value === saved[i])
    ) {
      throw new Error('INSERT_VERIFICATION_FAILED');
    }

    return { ...record };

  } finally {
    lock.releaseLock();
  }
}

/** Build a typed Sheets API request; no I/O, lock or business validation here. */
function buildV2UpdateRowRequest_(sheetId, rowIndex, fields, record) {
  if (!Number.isInteger(sheetId) || sheetId < 0 ||
      !Number.isInteger(rowIndex) || rowIndex < 1) {
    throw new Error('INVALID_BATCH_COORDINATE');
  }
  if (!Array.isArray(fields) || !fields.length ||
      fields.some(f => typeof f !== 'string' || !f.trim()) ||
      new Set(fields).size !== fields.length) {
    throw new Error('INVALID_BATCH_FIELDS');
  }
  if (!record || typeof record !== 'object' || Array.isArray(record) ||
      Object.keys(record).length !== fields.length ||
      !fields.every(f => Object.prototype.hasOwnProperty.call(record, f))) {
    throw new Error('INVALID_BATCH_RECORD');
  }
  const values = fields.map(field => {
    const value = record[field];
    let typed;
    if (typeof value === 'string') typed = {stringValue: value};
    else if (typeof value === 'number' && Number.isFinite(value)) typed = {numberValue: value};
    else if (typeof value === 'boolean') typed = {boolValue: value};
    else throw new Error('INVALID_BATCH_CELL_VALUE');
    return {userEnteredValue: typed};
  });
  return {updateCells: {
    start: {sheetId, rowIndex, columnIndex: 0},
    rows: [{values}],
    fields: 'userEnteredValue'
  }};
}
