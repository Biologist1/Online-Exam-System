// AT-02: local regression experiment, not a live Apps Script integration test.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
const legacy = path.join(root, 'legacy/v1');
const kod = fs.readFileSync(path.join(legacy, 'Kod.js'), 'utf8');
const rapor = fs.readFileSync(path.join(legacy, 'rapor.js'), 'utf8');

function simulate(source, requests = 100) {
  const count = { reports: 0, temporarySheets: 0, sleeps: 0 };
  for (let i = 0; i < requests; i++) {
    const tab = {
      setName() {}, setFrozenRows() {}, autoResizeColumns() {},
      getRange: () => ({ setValues() {} })
    };
    const context = vm.createContext({
      console: { log() {} },
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'OPEN' }) },
      Utilities: { sleep: () => { count.sleeps++; }, formatDate: () => 'test' },
      SpreadsheetApp: {
        flush() {},
        openById: () => ({ getSheetByName: () => ({ getDataRange: () => ({ getValues: () => [['header'], ['synthetic']] }) }) }),
        create: () => { count.temporarySheets++; return { getSheets: () => [tab], getId: () => 'temp' }; }
      },
      DriveApp: {
        getFoldersByName: () => ({ hasNext: () => true, next: () => ({ createFile: () => { count.reports++; return { getName: () => 'test.xlsx' }; } }) }),
        getFileById: () => ({ setTrashed() {} })
      },
      UrlFetchApp: { fetch: () => ({ getBlob: () => ({ setName: () => ({}) }) }) },
      ScriptApp: { getOAuthToken: () => 'fake' },
      Session: { getScriptTimeZone: () => 'UTC' }
    });
    vm.runInContext(rapor, context);
    vm.runInContext(source, context);
    assert.equal(vm.runInContext('getExamStatus()', context), 'OPEN');
  }
  return count;
}

test('V1: 100 fresh simulated status requests reproduce report side effects', () => {
  const actual = simulate(kod);
  console.log('V1:', actual);
  assert.deepEqual(actual, { reports: 100, temporarySheets: 100, sleeps: 100 });
});

test('AT-02 experiment: removing only the global call prevents report side effects', () => {
  const globalCall = /^excelRaporunuDriveaKaydet\(\);[\t ]*\r?$/gm;
  assert.equal([...kod.matchAll(globalCall)].length, 1);
  const candidate = kod.replace(globalCall, '');
  const actual = simulate(candidate);
  console.log('Candidate:', actual);
  assert.deepEqual(actual, { reports: 0, temporarySheets: 0, sleeps: 0 });
});
