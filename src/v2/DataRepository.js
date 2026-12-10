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
  return range.getValues().map(row => {
    const key = row[0];
    if (typeof key !== 'string' || !key.trim() || key !== key.trim()) {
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