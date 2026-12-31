function testPortalDev(){checkPortalDev_()}
// DEV entry point. Only registered active accounts can open a page.
function doGet(e){
  const p=(e&&e.parameter)||{};
  if(p.view==='student')return studentPage_();
  if(p.view==='monitor')return teacherMonitorPage_();
  if(p.view==='prepare'){
    monitorActor_(readV2Rows_('Users'),'TEACHER');
    return HtmlService.createHtmlOutputFromFile('Prepare').setTitle('Kitapçık · Hazırlık');
  }
  const url=ScriptApp.getService().getUrl();
  return HtmlService.createHtmlOutput('<!doctype html><html lang="tr"><meta charset="utf-8"><base target="_top"><style>body{font:17px system-ui;background:#f4f5ef;color:#163838;margin:10vh auto;width:min(90%,620px)}h1{font:italic bold 42px Georgia}a{display:block;border:1px solid #b1ccc4;background:white;padding:20px;margin:12px 0;color:#10544c;text-decoration:none}a:hover{background:#ddefe7}</style><h1>Kitapçık</h1><p>Öğrenci</p><a href="'+url+'?view=student">Sınava katıl veya devam et →</a><p>Öğretmen</p><a href="'+url+'?view=prepare">PDF ile sınav hazırla →</a><a href="'+url+'?view=monitor">Sınavı takip et →</a></html>').setTitle('Kitapçık');
}
function createDevRun(input){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(5000))throw Error('BUSY');
  try{
    const users=readV2Rows_('Users'),teacher=monitorActor_(users,'TEACHER');
    const {title,minutes,emails,book,requestId}=input;
    if(!/^[a-f0-9-]{36}$/.test(requestId)||typeof title!=='string'||!title.trim()||
       title.length>150||!Number.isInteger(minutes)||minutes<1||minutes>240||
       !Array.isArray(emails)||!emails.length||emails.length>300)throw Error('INVALID_INPUT');
    const runId=requestId;
    const previous=readV2Rows_('ExamRuns').find(r=>r.run_id===runId);
    if(previous){
      const v=monitorOne_(readV2Rows_('ExamVersions'),'version_id',previous.version_id);
      if(monitorOne_(readV2Rows_('Exams'),'exam_id',v.exam_id).owner_id!==teacher.user_id)throw Error('DENIED');
      return runId;
    }
    const students=emails.map(email=>{
      const matches=users.filter(u=>u.email.trim().toLowerCase()===email.trim().toLowerCase());
      if(matches.length!==1||matches[0].role!=='STUDENT'||matches[0].active!==true)throw Error('ROSTER');
      return matches[0].user_id;
    });
    if(new Set(students).size!==students.length)throw Error('ROSTER');
    const visual=book.format==='kitapcik-images-1',items=visual?book.questions:book;
    if(!Array.isArray(items)||!items.length||items.length>200)throw Error('INVALID_BOOK');
    const id=()=>Utilities.getUuid(),exam=id(),version=id(),stamp=new Date().toISOString();
    const questions=items.map((item,i)=>{
      const {prompt,options,correct_option_id,points}=item;
      const normalized=validateV2QuestionInput_({prompt,options,correct_option_id,points});
      return {question_id:id(),version_id:version,ordinal:i+1,prompt:normalized.prompt,
        options_json:JSON.stringify(normalized.options),correct_option_id,points};
    });
    summarizeV2PublishQuestions_(questions,version);
    if(visual)studentView_(questions,book);
    const records={
      Exams:[{exam_id:exam,owner_id:teacher.user_id,title:title.trim(),created_at:stamp,archived_at:''}],
      ExamVersions:[{version_id:version,exam_id:exam,version_no:1,status:'PUBLISHED',duration_sec:minutes*60,scoring_policy:'POINTS_ONLY',created_at:stamp,published_at:stamp}],
      Questions:questions,
      ExamRuns:[{run_id:runId,version_id:version,status:'OPEN',opens_at:stamp,closes_at:'',started_at:stamp,closed_at:''}],
      Enrollments:students.map(user_id=>({enrollment_id:id(),run_id:runId,user_id,active:true,extra_time_sec:0}))
    };
    const requests=Object.keys(records).map(name=>{
      const {sheet,fields}=getV2Table_(name),sheetId=sheet.getSheetId();
      const rows=records[name].map(row=>buildV2UpdateRowRequest_(sheetId,1,fields,row).updateCells.rows[0]);
      return {appendCells:{sheetId,rows,fields:'userEnteredValue'}};
    });
    if(visual){
      const data=JSON.stringify(book);
      if(data.length>9000000)throw Error('BOOK_SIZE');
      const file=DriveApp.createFile('Kitapcik-'+version+'.json',data);
      PropertiesService.getScriptProperties().setProperty('V2_BOOK_'+version,file.getId());
    }
    Sheets.Spreadsheets.batchUpdate({requests},openDevCoreDatabase_().getId());
    return runId;
  }finally{lock.releaseLock()}
}
// Editor-only smoke check. No row values or account identifiers in logs.
function checkPortalDev_(){
  const d=monitorRead_({Users:6,Exams:3,ExamVersions:2,ExamRuns:7,Enrollments:4,Questions:2,Attempts:6,Answers:6,Results:7,Events:5});
  const email=Session.getActiveUser().getEmail().toLowerCase();
  const teachers=d.Users.filter(u=>u.active===true&&u.role==='TEACHER'&&u.email.toLowerCase()===email&&email);
  const student=d.Users.some(u=>u.active===true&&u.role==='STUDENT');
  const page=studentPage_().getContent();
  console.log('DEV_HTML length='+page.length+' queue='+page.includes('mountAttemptQueue')+' presence='+page.includes('mountMonitoredAttempt'));
  if(!page.includes('function mountMonitoredAttempt')||!page.includes('function mountAttemptQueue'))throw Error('MODULES');
  console.log('DEV_READ_OK tables='+Object.keys(d).length+' teacher='+Boolean(teachers.length===1)+' student='+student+' modules=OK');
}
