/**
 * Manual DEV integration test. No concurrent writers or direct Sheet edits.
 * Refuses nonempty target tables and removes only matching synthetic records.
 */
function testDevExamPublication() {
  const ss = openDevCoreDatabase_();
  const schema = getV2Schema_();
  const tables = ['Users','Exams','ExamVersions','Questions'];
  const expected = {Users:[],Exams:[],ExamVersions:[],Questions:[]};
  function range(table) {
    return table + '!A2:' + String.fromCharCode(64 + schema[table].length);
  }
  function read(table) {
    return readV2ApiRows_(table,schema[table]);
  }
  function same(table,row,record) {
    return !!row && !!record && schema[table].every((field,i) => row[i] === record[field]);
  }
  for (const table of tables.concat(['ExamRuns'])) {
    if (read(table).length !== 0) throw new Error('PUBLISH_FIXTURE_REQUIRES_EMPTY_TABLE: ' + table);
  }
  const token = Utilities.getUuid();
  const now = new Date().toISOString();
  const users = ['T1','T2','S1'].map((id,i) => ({
    user_id:'DEV-PUBLISH-' + id + '-' + token,
    identity_subject:'dev-publish-' + id + '-' + token,
    display_name:'Synthetic ' + id,email:'fixture' + i + '@example.com',
    role:i === 2 ? 'STUDENT' : 'TEACHER',active:true,created_at:now
  }));
  expected.Users = users;
  const checks = [];
  function check(name,ok) {
    if (!ok) throw new Error('TEST_FAILED: ' + name);
    checks.push(name);
  }
  function rejects(fn,code) {
    try { fn(); } catch (error) {
      if (error.message === code) return true;
      throw error;
    }
    return false;
  }
  const input = {prompt:'= 2 + 3',options:[{id:'A',text:'-5'},{id:'B',text:'5'}],
    correct_option_id:'B',points:10};
  try {
    for (const user of users) insertV2Record_('Users',user);
    check('fixture_users',read('Users').length === 3);
    const drafts = [];
    for (const title of ['DEV Publish Target','DEV Publish Empty']) {
      const draft = createV2DraftExam_(users[0].user_id,title,1800);
      drafts.push(draft);
      expected.Exams.push(draft.exam);
      expected.ExamVersions.push(draft.version);
    }
    const v1 = drafts[0].version.version_id;
    const v2 = drafts[1].version.version_id;
    check('empty_exam_rejected',rejects(() => publishV2Exam_(users[0].user_id,v2),'PUBLISH_EMPTY_EXAM'));
    expected.Questions.push(addV2Question_(users[0].user_id,v1,input));
    expected.Questions.push(addV2Question_(users[0].user_id,v1,{...input,prompt:'Second question',points:15}));
    const questionsBefore = read('Questions');
    check('other_teacher_rejected',rejects(() => publishV2Exam_(users[1].user_id,v1),'EXAM_OWNER_MISMATCH'));
    check('student_rejected',rejects(() => publishV2Exam_(users[2].user_id,v1),'OWNER_NOT_ACTIVE_TEACHER'));
    const result = publishV2Exam_(users[0].user_id,v1);
    // Register the exact returned fixture before subsequent assertions.
    expected.ExamVersions[0] = result.version;
    check('published_summary',result.question_count === 2 && result.max_score === 25);
    const date = result.version.published_at;
    check('published_utc_timestamp',typeof date === 'string' && new Date(date).toISOString() === date &&
      date >= drafts[0].version.created_at);
    check('published_preserves_fields',result.version.status === 'PUBLISHED' &&
      schema.ExamVersions.filter(f => !['status','published_at'].includes(f))
        .every(f => result.version[f] === drafts[0].version[f]));
    const versionsAfter = read('ExamVersions');
    check('exact_version_readback',versionsAfter.length === 2 &&
      same('ExamVersions',versionsAfter[0],result.version));
    check('other_draft_preserved',same('ExamVersions',versionsAfter[1],drafts[1].version));
    check('repeat_publication_rejected',rejects(() => publishV2Exam_(users[0].user_id,v1),'VERSION_NOT_DRAFT'));
    check('question_add_after_publish_rejected',rejects(() => addV2Question_(users[0].user_id,v1,input),'VERSION_NOT_DRAFT'));
    check('questions_and_versions_preserved',JSON.stringify(read('Questions')) === JSON.stringify(questionsBefore) &&
      JSON.stringify(read('ExamVersions')) === JSON.stringify(versionsAfter));
    check('no_exam_run_created',read('ExamRuns').length === 0);
  } finally {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      // Validate every target before clearing any. Unknown records remain for investigation.
      for (const table of tables) {
        const rows = read(table);
        const keys = new Set();
        if (rows.length > expected[table].length || rows.some(row => {
          const duplicate = keys.has(row[0]); keys.add(row[0]);
          return duplicate || !expected[table].some(record => same(table,row,record));
        })) throw new Error('PUBLISH_FIXTURE_CLEANUP_REFUSED: ' + table);
      }
      Sheets.Spreadsheets.Values.batchClear({ranges:tables.map(range)},ss.getId());
      if (tables.some(table => read(table).length !== 0)) {
        throw new Error('PUBLISH_FIXTURE_CLEANUP_FAILED');
      }
    } finally {lock.releaseLock();}
  }
  const result = {environment:'DEV',status:'EXAM_PUBLICATION_OK',passed:checks.length,
    checks,fixtureCleanup:true};
  console.log(JSON.stringify(result));
  return result;
}
