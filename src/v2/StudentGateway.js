// DEV only. The authenticated account is resolved on every request.
// Script property V2_BOOK_<version_id> optionally points to the teacher's
// private Drive JSON. Never return the JSON itself to the browser.
function studentPage_(){
  const body=HtmlService.createHtmlOutputFromFile('StudentExam').getContent();
  const modules=['AttemptQueue','Presence'].map(name=>HtmlService.createHtmlOutputFromFile(name).getContent());
  return HtmlService.createHtmlOutput(body.replace('<!--MODULES-->',()=>modules.join('\n')))
    .setTitle('Kitapçık · Öğrenci');
}
function studentView_(questions,book){
  if(book&&(book.format!=='kitapcik-images-1'||!Array.isArray(book.questions)||
    book.questions.length!==questions.length))throw Error('BOOK_MISMATCH');
  return questions.map((q,i)=>{
    const options=JSON.parse(q.options_json).map(o=>({id:o.id,text:o.text}));
    const item={prompt:q.prompt,options};
    if(book){
      const b=book.questions[i];
      if(!b||b.prompt!==q.prompt||b.points!==q.points||b.correct_option_id!==q.correct_option_id||
         JSON.stringify(b.options)!==q.options_json||typeof b.image!=='string'||
         !/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(b.image))throw Error('BOOK_MISMATCH');
      item.image=b.image;
    }
    return item;
  });
}
function studentCommand(attemptId,command){
  const actor=monitorActor_(readV2Rows_('Users'),'STUDENT');
  return syncV2Attempt_(actor.user_id,attemptId,command);
}
function openStudentExam(runId){
  const actor=monitorActor_(readV2Rows_('Users'),'STUDENT');
  const run=monitorOne_(readV2Rows_('ExamRuns'),'run_id',runId);
  const enrollment=monitorOne_(readV2Rows_('Enrollments').filter(e=>e.run_id===runId),'user_id',actor.user_id);
  if(enrollment.active!==true)throw Error('SYNC_DENIED');
  const v=monitorOne_(readV2Rows_('ExamVersions'),'version_id',run.version_id);
  const title=monitorOne_(readV2Rows_('Exams'),'exam_id',v.exam_id).title;
  const prior=readV2Rows_('Attempts').filter(a=>a.enrollment_id===enrollment.enrollment_id);
  if(prior.length>1)throw Error('SYNC_DENIED');
  if(prior.length&&readV2Rows_('Results').some(r=>r.attempt_id===prior[0].attempt_id))
    return {title,initial:studentCommand(prior[0].attempt_id,{action:'resume'})};
  if(v.status!=='PUBLISHED'||v.scoring_policy!=='POINTS_ONLY')throw Error('SYNC_VERSION');
  const questions=readV2Rows_('Questions').filter(q=>q.version_id===v.version_id).sort((x,y)=>x.ordinal-y.ordinal);
  summarizeV2PublishQuestions_(questions,v.version_id);
  const file=PropertiesService.getScriptProperties().getProperty('V2_BOOK_'+v.version_id);
  const book=file?JSON.parse(DriveApp.getFileById(file).getBlob().getDataAsString('UTF-8')):null;
  const items=studentView_(questions,book);
  const id=prior.length?prior[0].attempt_id:startStudentAttempt_(runId,actor.user_id,v);
  const initial=studentCommand(id,{action:'resume'});
  return initial.status==='IN_PROGRESS'?{title,items,initial}:{title,initial};
}
function startStudentAttempt_(runId,userId,v){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(5000))throw Error('SYNC_BUSY');
  try{
    const run=monitorOne_(readV2Rows_('ExamRuns'),'run_id',runId);
    const e=monitorOne_(readV2Rows_('Enrollments').filter(row=>row.run_id===runId),'user_id',userId);
    if(e.active!==true||run.version_id!==v.version_id)throw Error('SYNC_DENIED');
    const existing=readV2Rows_('Attempts').filter(a=>a.enrollment_id===e.enrollment_id);
    if(existing.length>1)throw Error('SYNC_DENIED');
    if(existing.length)return existing[0].attempt_id;
    const now=Date.now(),extra=e.extra_time_sec===''?0:e.extra_time_sec;
    if(run.status!=='OPEN'||(run.opens_at&&!(Date.parse(run.opens_at)<=now))||
       !Number.isSafeInteger(v.duration_sec)||v.duration_sec<=0||
       !Number.isSafeInteger(extra)||extra<0)throw Error('SYNC_TIME');
    const deadline=Math.min(now+1000*(v.duration_sec+extra),run.closes_at?Date.parse(run.closes_at):Infinity);
    if(!(deadline>now))throw Error('SYNC_TIME');
    const attemptId=Utilities.getUuid(),{sheet,fields}=getV2Table_('Attempts');
    const record={attempt_id:attemptId,enrollment_id:e.enrollment_id,started_at:new Date(now).toISOString(),
      deadline_at:new Date(deadline).toISOString(),status:'IN_PROGRESS',submitted_at:''};
    const update=buildV2UpdateRowRequest_(sheet.getSheetId(),1,fields,record).updateCells;
    Sheets.Spreadsheets.batchUpdate({requests:[{appendCells:{sheetId:sheet.getSheetId(),
      rows:update.rows,fields:update.fields}}]},openDevCoreDatabase_().getId());
    return attemptId;
  }finally{lock.releaseLock()}
}
