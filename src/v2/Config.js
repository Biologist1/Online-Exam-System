/**
 * Reads development configuration from Script Properties.
 * This first implementation intentionally supports DEV only.
 */
function getDevConfig_() {
  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty('APP_ENV') !== 'DEV') {
    throw new Error('APP_ENV must be DEV.');
  }
  const spreadsheetId = (properties.getProperty('SPREADSHEET_ID') || '').trim();
  if (!/^[A-Za-z0-9_-]+$/.test(spreadsheetId)) {
    throw new Error('Missing or invalid SPREADSHEET_ID.');
  }
  return {
    environment: 'DEV',
    spreadsheetId: spreadsheetId,
    expectedTitle: 'Online Exam System V2 - DEV Database'
  };
}
