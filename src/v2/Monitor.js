// DEV. Only the verified active account identifies the viewer. Never use the
// effective user (deployment owner) or an email supplied by the browser.
function monitorActor_(users,role) {
  const email=String(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
  const found=users.filter(u=>String(u.email).trim().toLowerCase()===email);
  if(!email||found.length!==1||found[0].role!==role||found[0].active!==true)
    throw Error('MONITOR_DENIED');
  return found[0];
}
function monitorOne_(rows,field,id) {
  const matches=rows.filter(row=>row[field]===id);
  if(typeof id!=='string'||!id.trim()||matches.length!==1)throw Error('MONITOR_RECORD');
  return matches[0];
}
// One Sheets request per refresh. Read only columns needed by the monitor.
// Use typed inputs, reject formulas and check headers before indexing.
function monitorRead_(spec) {
  const schema=getV2Schema_(), db=openDevCoreDatabase_();
  const ranges=Object.keys(spec).map(t=>t+'!A1:'+String.fromCharCode(64+spec[t]));
  const res=Sheets.Spreadsheets.get(db.getId(),{ranges,
    fields:'sheets(properties(title),data(startRow,startColumn,rowData(values(userEnteredValue))))'});
  const data={};
  for(const name of Object.keys(spec)){
    const sheet=(res.sheets||[]).find(s=>s.properties.title===name);
    const grid=sheet&&sheet.data&&sheet.data[0];
    if(!grid||grid.startRow||grid.startColumn||!grid.rowData)throw Error('MONITOR_GRID');
    const fields=schema[name].slice(0,spec[name]),seen=new Set();
    data[name]=grid.rowData.map((row,i)=>{
      const record={};
      fields.forEach((field,j)=>{
        const v=((row.values||[])[j]||{}).userEnteredValue||{};
        if('formulaValue' in v)throw Error('MONITOR_FORMULA');
        const value=v.stringValue??v.numberValue??v.boolValue??'';
        if(!i&&value!==field)throw Error('MONITOR_HEADER');
        record[field]=value;
      });
      const id=record[fields[0]];
      if(i&&(!id||seen.has(id)))throw Error('MONITOR_KEY');
      if(i)seen.add(id);
      return record;
    }).slice(1);
    if(!grid.rowData.length)throw Error('MONITOR_HEADER');
  }
  return data;
}
function getTeacherMonitor(runId) {
  const d=monitorRead_({Users:6,Exams:3,ExamVersions:2,ExamRuns:7,Enrollments:4,
    Questions:2,Attempts:6,Answers:6,Results:7,Events:5});
  const teacher=monitorActor_(d.Users,'TEACHER');
  const run=monitorOne_(d.ExamRuns,'run_id',runId);
  const version=monitorOne_(d.ExamVersions,'version_id',run.version_id);
  const exam=monitorOne_(d.Exams,'exam_id',version.exam_id);
  if(exam.owner_id!==teacher.user_id)throw Error('MONITOR_DENIED');
  const now=Date.now();
  const ids=new Set(d.Questions.filter(q=>q.version_id===run.version_id).map(q=>q.question_id));
  const roster=d.Enrollments.filter(e=>e.run_id===runId&&e.active===true);
  const members=new Map(roster.map(e=>[e.enrollment_id,e]));
  const attempts=d.Attempts.filter(a=>members.has(a.enrollment_id));
  const keys=attempts.map(a=>'presence:'+a.attempt_id);
  const pulses=keys.length?CacheService.getScriptCache().getAll(keys):{};
  const stats=new Map(attempts.map(a=>[a.attempt_id,{saved:0,count:0,tabs:0,alarm:0,seen:new Set()}]));
  for(const a of d.Answers){
    const s=stats.get(a.attempt_id);
    if(!s)continue;
    if(!ids.has(a.question_id)||s.seen.has(a.question_id))throw Error('MONITOR_ANSWER');
    s.seen.add(a.question_id);
    if(a.selected_option_id)s.count++;
    s.saved=Math.max(s.saved,Date.parse(a.updated_at)||0);
  }
  for(const e of d.Events){
    const s=stats.get(e.attempt_id);
    if(!s||e.run_id!==runId)continue;
    if(e.event_type==='TAB_HIDDEN')s.tabs++;
    if(e.event_type==='ALARM_STARTED')s.alarm++;
  }
  const rows=roster.map(e=>{
    const u=monitorOne_(d.Users,'user_id',e.user_id);
    const row={name:u.display_name,state:'waiting',count:0,saved:0,tabs:0,alarm:0,pulse:0,submitted:0};
    if(!attempts.some(a=>a.enrollment_id===e.enrollment_id))return row;
    const a=monitorOne_(attempts,'enrollment_id',e.enrollment_id);
    const s=stats.get(a.attempt_id),result=d.Results.find(r=>r.attempt_id===a.attempt_id);
    const expired=run.status==='CLOSED'||Date.parse(a.deadline_at)<=now||Date.parse(run.closes_at)<=now;
    const state=result?'done':expired||a.status!=='IN_PROGRESS'?'review':'active';
    return {...row,state,count:s.count,saved:s.saved,tabs:s.tabs,alarm:s.alarm,
      pulse:Number(pulses['presence:'+a.attempt_id])||0,
      submitted:result?(Date.parse(a.submitted_at)||Date.parse(result.graded_at)||0):0};
  });
  return {title:exam.title,total:ids.size,now,rows};
}
// Transient presence is separate from answers. A missing cache entry is unknown.
function reportExamPresence(attemptId,eventType) {
  if(!['PING','TAB_HIDDEN','ALARM_STARTED'].includes(eventType))throw Error('BAD_EVENT');
  const d=monitorRead_({Users:6,Enrollments:4,Attempts:6,ExamRuns:7});
  const actor=monitorActor_(d.Users,'STUDENT');
  const a=monitorOne_(d.Attempts,'attempt_id',attemptId);
  const e=monitorOne_(d.Enrollments,'enrollment_id',a.enrollment_id);
  const run=monitorOne_(d.ExamRuns,'run_id',e.run_id),now=Date.now();
  if(actor.user_id!==e.user_id||e.active!==true||a.status!=='IN_PROGRESS'||run.status!=='OPEN'||
     !(Date.parse(a.deadline_at)>now)||(run.closes_at&&!(Date.parse(run.closes_at)>now)))throw Error('MONITOR_DENIED');
  CacheService.getScriptCache().put('presence:'+attemptId,String(now),600);
  if(eventType!=='PING'){
    const db=openDevCoreDatabase_(),sheet=db.getSheetByName('Events');
    validateV2Header_(sheet,getV2Schema_().Events);
    const values=[Utilities.getUuid(),e.run_id,attemptId,eventType,new Date(now).toISOString(),'{}']
      .map(stringValue=>({userEnteredValue:{stringValue}}));
    Sheets.Spreadsheets.batchUpdate({requests:[{appendCells:{sheetId:sheet.getSheetId(),
      rows:[{values}],fields:'userEnteredValue'}}]},db.getId());
  }
  return true;
}

// Return this from the teacher route of the DEV web app.
function teacherMonitorPage_() {
  monitorActor_(monitorRead_({Users:6}).Users,'TEACHER');
  return HtmlService.createHtmlOutputFromFile('TeacherMonitor').setTitle('Kitapçık · Sınav takibi');
}
