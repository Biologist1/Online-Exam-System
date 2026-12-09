/**
 * Run manually in the DEV Apps Script editor. No web deployment required.
 * No data writes or student details are logged.
 */
function testDevConnection() {
  const config = getDevConfig_();
  const spreadsheet = SpreadsheetApp.openById(config.spreadsheetId);
  if (spreadsheet.getName() !== config.expectedTitle) {
    throw new Error('Unexpected spreadsheet title; check DEV configuration.');
  }
  const sheet = spreadsheet.getSheetByName('Sonuclar');
  if (!sheet) {
    throw new Error('Missing Sonuclar sheet.');
  }
  const expectedHeaders = [
    'Tarih / Saat', 'Oturum ID', 'Ad Soyad', 'E-posta',
    'Doğru', 'Yanlış', 'Boş', 'Puan'
  ];
  const headers = sheet.getRange(1, 1, 1, 8).getDisplayValues()[0];
  if (sheet.getLastColumn() !== 8 ||
      !expectedHeaders.every((header, index) => header === headers[index])) {
    throw new Error('Unexpected Sonuclar schema.');
  }
  const result = {
    environment: config.environment,
    sheet: 'Sonuclar',
    columns: 8,
    rows: Math.max(0, sheet.getLastRow() - 1)
  };
  console.log(JSON.stringify(result));
  return result;
}
