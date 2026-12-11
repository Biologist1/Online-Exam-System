/**
 * Manual DEV-only integration test. No concurrent DEV writers.
 * Refuses nonempty target tables and cleans only exact synthetic records.
 */
function testDevDraftExamCreation() {
  const ss = openDevCoreDatabase_();
  const schema = getV2Schema_();
  const tables = ['Users', 'Exams', 'ExamVersions'];
  for (const table of tables) {
    if (getV2Table_(table).sheet.getLastRow() !== 1) {
      throw new Error('DRAFT_FIXTURE_REQUIRES_EMPTY_TABLE: ' + table);
    }
  }
  const token = Utilities.getUuid();
  const now = new Date().toISOString();
  const fixtures = [
    {user_id:'DEV-DRAFT-T-' + token, identity_subject:'dev-draft-t-' + token,
      display_name:'Synthetic Teacher',email:'teacher@example.com',role:'TEACHER',active:true,created_at:now},
    {user_id:'DEV-DRAFT-S-' + token, identity_subject:'dev-draft-s-' + token,
      display_name:'Synthetic Student',email:'student@example.com',role:'STUDENT',active:true,created_at:now},
    {user_id:'DEV-DRAFT-P-' + token, identity_subject:'dev-draft-p-' + token,
      display_name:'Synthetic Inactive Teacher',email:'inactive@example.com',role:'TEACHER',active:false,created_at:now}
  ];
  const checks = [];
  let draft = null;
  function check(name, ok) {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  }
  function range(table) {
    return table + '!A2:' + String.fromCharCode(64 + schema[table].length);
  }
  function read(table) {
    const response = Sheets.Spreadsheets.Values.get(ss.getId(), range(table),
      {valueRenderOption:'UNFORMATTED_VALUE'});
    return response.values || [];
  }
  function same(table, row, record) {
    return !!row && !!record && row.length <= schema[table].length &&
      schema[table].every((field,i) => (i < row.length ? row[i] : '') === record[field]);
  }
  function rejects(fn, code) {
    try { fn(); } catch (error) {
      if (error.message === code) return true;
      throw error;
    }
    return false;
  }
  try {
    for (const user of fixtures) insertV2Record_('Users', user);
    check('fixture_users', read('Users').length === 3);
    draft = createV2DraftExam_(fixtures[0].user_id, '  DEV Fen Bilimleri  ', 1800);
    check('active_teacher_creates_draft', !!draft && !!draft.exam && !!draft.version);
    const exams = read('Exams');
    const versions = read('ExamVersions');
    check('exam_exact_readback', exams.length === 1 && same('Exams',exams[0],draft.exam) &&
      draft.exam.title === 'DEV Fen Bilimleri' && draft.exam.owner_id === fixtures[0].user_id);
    check('version_exact_readback', versions.length === 1 && same('ExamVersions',versions[0],draft.version) &&
      draft.version.status === 'DRAFT' && draft.version.version_no === 1 &&
      draft.version.duration_sec === 1800 && draft.version.scoring_policy === 'POINTS_ONLY' &&
      draft.version.published_at === '');
    check('linked_ids_and_timestamp', draft.exam.exam_id === draft.version.exam_id &&
      draft.exam.created_at === draft.version.created_at &&
      draft.exam.archived_at === '' && !!draft.version.version_id);
    check('student_rejected', rejects(() => createV2DraftExam_(fixtures[1].user_id,'DEV Test',600),
      'OWNER_NOT_ACTIVE_TEACHER'));
    check('inactive_teacher_rejected', rejects(() => createV2DraftExam_(fixtures[2].user_id,'DEV Test',600),
      'OWNER_NOT_ACTIVE_TEACHER'));
    check('missing_owner_rejected', rejects(() => createV2DraftExam_('DEV-MISSING-' + token,'DEV Test',600),
      'OWNER_NOT_FOUND'));
    check('invalid_input_rejected', rejects(() => createV2DraftExam_(fixtures[0].user_id,'DEV Test',59),
      'INVALID_DURATION_SEC'));
    check('rejected_calls_preserve_records', JSON.stringify(read('Exams')) === JSON.stringify(exams) &&
      JSON.stringify(read('ExamVersions')) === JSON.stringify(versions));
  } finally {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const expected = {Users:fixtures, Exams:draft?[draft.exam]:[],
        ExamVersions:draft?[draft.version]:[]};
      // Validate ALL tables before clearing any. If a write has an uncertain
      // outcome or unknown data appears, leave the records for reconciliation.
      for (const table of tables) {
        const rows = read(table);
        if (rows.length > expected[table].length ||
            rows.some(row => !expected[table].some(record => same(table,row,record)))) {
          throw new Error('DRAFT_FIXTURE_CLEANUP_REFUSED: ' + table);
        }
      }
      Sheets.Spreadsheets.Values.batchClear({ranges:tables.map(range)}, ss.getId());
      if (tables.some(table => read(table).length !== 0)) {
        throw new Error('DRAFT_FIXTURE_CLEANUP_FAILED');
      }
    } finally {
      lock.releaseLock();
    }
  }
  const result = {environment:'DEV',status:'DRAFT_EXAM_CREATION_OK',
    passed:checks.length,checks,fixtureCleanup:true};
  console.log(JSON.stringify(result));
  return result;
}
