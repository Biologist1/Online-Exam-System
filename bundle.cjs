// Run from repo root. Single Apps Script editor file for the existing DEV baseline.
const fs=require('node:fs');
const read=n=>fs.readFileSync('src/v2/'+n,'utf8');
const names=['AttemptQueue','Presence','StudentExam','TeacherMonitor','Prepare'];
let code=['Portal','AttemptSync','StudentGateway','Monitor'].map(n=>read(n+'.js')).join('\n').replaceAll('HtmlService.createHtmlOutputFromFile(', 'portalHtml_(');
code+='\nfunction portalHtml_(name){\n switch(name){\n';
for(const n of names)code+=" case '"+n+"':return HtmlService.createHtmlOutput("+JSON.stringify(read(n+'.html'))+");\n";
code+=" default:throw Error('HTML_NAME');\n }\n}\n";
new (require('vm').Script)(code);
if(code.includes('JVBERi0')||code.includes('data:image/jpeg;base64,/9j/'))throw Error('PRIVATE_ASSET');
// Preserve the module placeholder until both student scripts have been inserted.
const assembled=code.replaceAll('return HtmlService.createHtmlOutput("','return rawPortalHtml_("')+
  '\nfunction rawPortalHtml_(s){ return {getContent:()=>s,setTitle:t=>HtmlService.createHtmlOutput(s).setTitle(t)} }\n';
new (require('vm').Script)(assembled);
fs.writeFileSync('PortalDEV.txt',assembled);
