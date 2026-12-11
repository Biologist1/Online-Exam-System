/**
 * Manual DEV integration test. Run without concurrent writers.
 * A PUBLISHED fixture is created solely to test the question write guard;
 * this is not the production publishing service.
 */
function testDevQuestionCreation() {
  const ss = openDevCoreDatabase_();
  const schema = getV2Schema_();
  const tables = ['Users','Exams','ExamVersions','Questions'];
  const expected = {Users:[],Exams:[],ExamVersions:[],Questions:[]};
  for (const table of tables) {
    if (getV2Table_(table).sheet.getLastRow() !== 1) {
      throw new Error('QUESTION_FIXTURE_REQUIRES_EMPTY_TABLE: ' + table);
    }
  }
  const token = Utilities.getUuid();
  const now = new Date().toISOString();
  const users = ['T1','T2','S1'].map((id,i) => ({
    user_id:'DEV-QUESTION-' + id + '-' + token,
    identity_subject:'dev-question-' + id + '-' + token,
    display_name:'Synthetic ' + id,
    email:'fixture' + i + '@example.com',
    role:i === 2 ? 'STUDENT' : 'TEACHER',
    active:true,created_at:now
  }));
  expected.Users = users;
  const inputs = [
    {prompt:'= 2 + 3', options:[{id:'A',text:'-5'},{id:'B',text:'5'}],correct_option_id:'B',points:10},
    {prompt:'  Hiz sorusu\nVerilenleri kullaniniz.  ',options:[{id:'A',text:'-2 m/s'},{id:'B',text:'+2 m/s'}],correct_option_id:'A',points:15},
    {prompt:'Madde sorusu',options:[{id:'A',text:'Kati'},{id:'B',text:'Sivi'}],correct_option_id:'A',points:5}
  ];
  const checks = [];
  function check(name,ok) {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  }
  function range(table) {
    return table + '!A2:' + String.fromCharCode(64 + schema[table].length);
  }
  function read(table) {
    return Sheets.Spreadsheets.Values.get(ss.getId(),range(table),
      {valueRenderOption:'UNFORMATTED_VALUE'}).values || [];
  }
  function same(table,row,record) {
    return !!row && !!record && row.length <= schema[table].length &&
      schema[table].every((field,i) => (i < row.length ? row[i] : '') === record[field]);
  }
  function rejects(fn,code) {
    try { fn(); } catch (error) {
      if (error.message === code) return true;
      throw error;
    }
    return false;
  }
  try {
    for (const user of users) insertV2Record_('Users',user);
    check('fixture_users',read('Users').length === 3);
    const drafts = [];
    for (const title of ['DEV Question Exam 1','DEV Question Exam 2']) {
      const draft = createV2DraftExam_(users[0].user_id,title,1800);
      drafts.push(draft);
      expected.Exams.push(draft.exam);
      expected.ExamVersions.push(draft.version);
    }
    const v1 = drafts[0].version.version_id;
    const v2 = drafts[1].version.version_id;
    check('two_draft_versions',v1 !== v2 && read('ExamVersions').length === 2);
    for (let i=0;i<inputs.length;i++) {
      const question = addV2Question_(users[0].user_id,i === 2 ? v2 : v1,inputs[i]);
      expected.Questions.push(question);
      check('question_' + (i+1) + '_ordinal',question.ordinal === (i === 1 ? 2 : 1) &&
        question.version_id === (i === 2 ? v2 : v1));
    }
    const saved = read('Questions');
    check('exact_question_readback',saved.length === 3 &&
      expected.Questions.every((record,i) => same('Questions',saved[i],record)));
    // Repository read rejects actual formulas. The mathematical prompt must remain literal.
    const repositoryRows = readV2Rows_('Questions');
    check('literal_math_and_json',repositoryRows.length === 3 &&
      repositoryRows[0].prompt === '= 2 + 3' &&
      JSON.parse(repositoryRows[0].options_json)[0].text === '-5' &&
      repositoryRows[1].prompt === 'Hiz sorusu\nVerilenleri kullaniniz.' &&
      JSON.parse(repositoryRows[1].options_json)[1].text === '+2 m/s');
    check('other_teacher_rejected',rejects(() => addV2Question_(users[1].user_id,v1,inputs[0]),
      'EXAM_OWNER_MISMATCH'));
    check('student_rejected',rejects(() => addV2Question_(users[2].user_id,v1,inputs[0]),
      'OWNER_NOT_ACTIVE_TEACHER'));
    check('invalid_points_rejected',rejects(() => addV2Question_(users[0].user_id,v1,{...inputs[0],points:0}),
      'INVALID_QUESTION_POINTS'));
    // Set the second synthetic version to PUBLISHED using a typed fixture update.
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const versions = read('ExamVersions');
      if (versions.length !== 2 ||
          !versions.every((row,i) => same('ExamVersions',row,expected.ExamVersions[i]))) {
        throw new Error('QUESTION_FIXTURE_VERSION_MISMATCH');
      }
      const published = {...drafts[1].version,status:'PUBLISHED',published_at:new Date().toISOString()};
      const {sheet,fields} = getV2Table_('ExamVersions');
      const request = buildV2UpdateRowRequest_(sheet.getSheetId(),2,fields,published);
      Sheets.Spreadsheets.batchUpdate({requests:[request]},ss.getId());
      expected.ExamVersions[1] = published;
      check('published_fixture_verified',same('ExamVersions',read('ExamVersions')[1],published));
    } finally { lock.releaseLock(); }
    check('published_version_rejected',rejects(() => addV2Question_(users[0].user_id,v2,inputs[0]),
      'VERSION_NOT_DRAFT'));
    check('rejections_preserve_questions',JSON.stringify(read('Questions')) === JSON.stringify(saved));
  } finally {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      // Refuse cleanup if any unknown, changed or duplicate record is found.
      for (const table of tables) {
        const rows = read(table);
        const keys = new Set();
        if (rows.length > expected[table].length || rows.some(row => {
          const known = expected[table].some(record => same(table,row,record));
          const duplicate = keys.has(row[0]);keys.add(row[0]);
          return !known || duplicate;
        })) {
          throw new Error('QUESTION_FIXTURE_CLEANUP_REFUSED: ' + table);
        }
      }
      Sheets.Spreadsheets.Values.batchClear({ranges:tables.map(range)},ss.getId());
      if (tables.some(table => read(table).length !== 0)) {
        throw new Error('QUESTION_FIXTURE_CLEANUP_FAILED');
      }
    } finally { lock.releaseLock(); }
  }
  const result = {environment:'DEV',status:'QUESTION_CREATION_OK',passed:checks.length,
    checks,fixtureCleanup:true};
  console.log(JSON.stringify(result));
  return result;
}
