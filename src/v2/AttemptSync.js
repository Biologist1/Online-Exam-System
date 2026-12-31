/**
 * DEV only. Call from a trusted server handler with the authenticated student id.
 * Never forward a user id from the request. One snapshot per revision, ordered by
 * published ordinal. '' means unanswered. No answer key or score in receipts.
 */
function syncV2Attempt_(studentId, attemptId, command) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw new Error('SYNC_BUSY');
  try {
    const changes = [];
    const rows = {};
    function table(name) {
      if (!rows[name]) rows[name] = readV2Rows_(name);
      return rows[name];
    }
    function write(name, previous, record) {
      changes.push({name, previous, record});
    }
    const response = planV2Attempt_(studentId, attemptId, command, table, write,
      Date.now(), () => Utilities.getUuid());
    if (changes.length) {
      const ss = openDevCoreDatabase_();
      const fields = getV2Schema_();
      const requests = [], ids = {}, inserts = {};
      for (const {name, previous, record} of changes) {
        if (!(name in ids)) ids[name] = ss.getSheetByName(name).getSheetId();
        const index = previous ? rows[name].indexOf(previous) + 1 : 1;
        const update = buildV2UpdateRowRequest_(ids[name], index, fields[name], record).updateCells;
        if (previous) requests.push({updateCells:update});
        else {
          if (!inserts[name]) inserts[name] = {sheetId:ids[name], rows:[], fields:'userEnteredValue'};
          inserts[name].rows.push(update.rows[0]);
        }
      }
      Object.keys(inserts).forEach(name => requests.push({appendCells:inserts[name]}));
      Sheets.Spreadsheets.batchUpdate({requests}, ss.getId());
    }
    return response;
  } finally {
    lock.releaseLock();
  }
}

function planV2Attempt_(studentId, attemptId, cmd, table, write, now, uuid) {
  function requireSync(ok, code) { if (!ok) throw new Error(code); }
  function one(name, field, id) {
    const matches = table(name).filter(row => row[field] === id);
    requireSync(matches.length === 1, 'SYNC_DENIED');
    return matches[0];
  }
  requireSync(typeof studentId === 'string' && studentId.trim() &&
    typeof attemptId === 'string' && attemptId.trim(), 'SYNC_DENIED');
  requireSync(cmd && ['resume','save','submit'].includes(cmd.action), 'SYNC_COMMAND');
  const user = one('Users','user_id',studentId);
  requireSync(user.active === true && user.role === 'STUDENT','SYNC_DENIED');
  const a = one('Attempts','attempt_id',attemptId);
  const e = one('Enrollments','enrollment_id',a.enrollment_id);
  requireSync(e.active === true && e.user_id === studentId,'SYNC_DENIED');
  one('Attempts','enrollment_id',e.enrollment_id);
  const results = table('Results').filter(r => r.attempt_id === attemptId);
  requireSync(results.length <= 1,'SYNC_DUPLICATE_RESULT');
  function receipt(time) {
    return {attemptId,status:'SUBMITTED',submittedAt:time};
  }
  if (results.length) {
    const time = results[0].graded_at;
    requireSync(Number.isFinite(Date.parse(time)), 'SYNC_INVALID_RESULT');
    if (a.status !== 'SUBMITTED' || !a.submitted_at)
      write('Attempts',a,{...a,status:'SUBMITTED',submitted_at:time});
    return receipt(a.status === 'SUBMITTED' && a.submitted_at || time);
  }
  requireSync(a.status === 'IN_PROGRESS','SYNC_INCONSISTENT_ATTEMPT');
  const run = one('ExamRuns','run_id',e.run_id);
  const v = one('ExamVersions','version_id',run.version_id);
  requireSync(v.status === 'PUBLISHED' && v.scoring_policy === 'POINTS_ONLY','SYNC_VERSION');
  const deadline = Math.min(Date.parse(a.deadline_at),run.closes_at ? Date.parse(run.closes_at) : Infinity);
  requireSync(Number.isFinite(deadline) && Date.parse(a.started_at) <= now &&
    (!run.opens_at || Date.parse(run.opens_at) <= now) &&
    ['OPEN','CLOSED'].includes(run.status),'SYNC_TIME');
  const expired = now >= deadline || run.status === 'CLOSED';
  const questions = table('Questions').filter(q=>q.version_id===v.version_id)
    .sort((x,y)=>x.ordinal-y.ordinal);
  const summary = summarizeV2PublishQuestions_(questions,v.version_id);
  const old = table('Answers').filter(r=>r.attempt_id===attemptId);
  const byId = new Map(old.map(r=>[r.question_id,r]));
  requireSync(old.length === byId.size,'SYNC_DUPLICATE_ANSWER');
  const revision = old.length ? Math.max(...old.map(r=>r.revision)) : 0;
  requireSync(old.every(r=>Number.isSafeInteger(r.revision) && r.revision>0 &&
    questions.some(q=>q.question_id===r.question_id)), 'SYNC_CORRUPT_DRAFT');
  const saved = questions.map(q=>byId.has(q.question_id)?byId.get(q.question_id).selected_option_id:'');
  const stamp = new Date(now).toISOString();
  const answers = expired || cmd.action === 'resume' ? saved : cmd.answers;
  requireSync(Array.isArray(answers) && answers.length===questions.length,'SYNC_LENGTH');
  questions.forEach((q,i)=>requireSync(answers[i]==='' ||
    JSON.parse(q.options_json).some(opt=>opt.id===answers[i]),'SYNC_OPTION'));
  let rev = revision;
  if (!expired && cmd.action !== 'resume') {
    const same = answers.every((x,i)=>x===saved[i]);
    requireSync(Number.isSafeInteger(cmd.revision) && cmd.revision>=0 &&
      (cmd.revision===revision || (same && cmd.revision===revision-1)), 'SYNC_CONFLICT');
    if (!same) {
      rev++;
      questions.forEach((q,i)=>{
        if (saved[i]===answers[i]) return;
        const previous = byId.get(q.question_id);
        write('Answers',previous,{answer_id:previous ? previous.answer_id : uuid(),
          attempt_id:attemptId,question_id:q.question_id,selected_option_id:answers[i],
          revision:rev,updated_at:stamp});
      });
    }
  }
  if (!expired && cmd.action!=='submit')
    return {attemptId,status:'IN_PROGRESS',revision:rev,answers,deadline,serverTime:now};
  let correct=0, blank=0, score=0;
  questions.forEach((q,i)=>{
    if (!answers[i]) blank++;
    else if (answers[i]===q.correct_option_id) {correct++;score+=q.points;}
  });
  write('Results',null,{attempt_id:attemptId,correct_count:correct,
    wrong_count:questions.length-correct-blank,blank_count:blank,
    score,max_score:summary.max_score,graded_at:stamp});
  write('Attempts',a,{...a,status:'SUBMITTED',submitted_at:stamp});
  return receipt(stamp);
}
