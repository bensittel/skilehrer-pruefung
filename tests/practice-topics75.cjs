const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),file=n=>fs.readFileSync(path.join(root,n),'utf8'),r=file('release72.js'),v=file('v66.js'),h=file('index.html');
const demo=()=>({id:-9495,current:12,config:{level:'1',discipline:'lehrprobe',topicPool:['Erste Pflugkurve(n)','Schrägfahren und Seitrutschen'],topicMeta930:{'Erste Pflugkurve(n)':{le:'Grün'}},topicPairs936:{12:{'Grün':'Erste Pflugkurve(n)','Blau':'Schrägfahren und Seitrutschen'}}},records:{12:{topic:'alt'}}});
let opened,rendered=0;
const nodes={},$=id=>nodes[id]??={hidden:false,disabled:false,open:false};
const c={tutorial:null,resultDraft:null,editingDetails:false,practice72:false,session:null,config:null,detailsExam:null,stopMic(){},$,
closeModal(){},demoMethod928:demo,demoExam:()=>({config:{},records:{}}),rulebook:{version:'test',rules:[]},clone:x=>JSON.parse(JSON.stringify(x)),
document:{documentElement:{classList:{add(){}}}},openExam:p=>{opened=p;c.session=p},
pairLevels936:['Grün','Blau'],lpTopicOf:(p,n,r)=>r.topic||'',topicShort930:(level,t,config)=>'<span class="topicColor930" data-le="'+config.topicMeta930[t]?.le+'">'+t+'</span>',
save(){},renderLP(){rendered++},lpTimeAction(){},LEVEL1_TASK937:'motor'};
vm.createContext(c);vm.runInContext(r.slice(r.indexOf('let speechReturn72='),r.indexOf('function exitPractice72()')),c);
vm.runInContext(v.slice(v.indexOf('function prepLP('),v.indexOf('\n',v.indexOf('function prepLP('))),c);
c.startPractice72('methodik');
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicPool)),['Beispielthema Grün','Beispielthema Blau']);
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicPairs936)),{1:{Grün:'Beispielthema Grün',Blau:'Beispielthema Blau'}});
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicMeta930)),{'Beispielthema Grün':{le:'Grün'},'Beispielthema Blau':{le:'Blau'}});
const a={},b={},sheet={innerHTML:'',querySelectorAll:()=>[a,b]};a.dataset={topic66:'Grün'};b.dataset={topic66:'Blau'};const rec={};
c.prepLP({},rec,sheet);
assert(sheet.innerHTML.includes('data-le="Grün">Beispielthema Grün'));
assert(sheet.innerHTML.includes('data-le="Blau">Beispielthema Blau'));
assert(!sheet.innerHTML.includes('Thema 1 · Grün'));assert(!sheet.innerHTML.includes('Erste Pflugkurve'));
a.onclick();assert.equal(rec.topic,'Beispielthema Grün');b.onclick();assert.equal(rec.topic,'Beispielthema Blau');assert.equal(rendered,2);
c.prepLP({},rec,sheet);assert(sheet.innerHTML.includes('topicChoice66 selected" data-topic66="Blau"'));assert(!sheet.innerHTML.includes('id="startLP66" disabled'));
c.practice72=false;c.session=demo();c.prepLP({}, {},sheet);
assert(sheet.innerHTML.includes('Thema 1 · Grün'));assert(sheet.innerHTML.includes('Erste Pflugkurve(n)'));assert(sheet.innerHTML.includes('Thema 2 · Blau'));assert(sheet.innerHTML.includes('Schrägfahren und Seitrutschen'));
assert(h.includes("function demoMethod928()"));assert(h.includes("function persistExams(next) { if(practice72)return true;"));
console.log('PASS isolated training examples, colours, both selection paths, start gate, regular exam topic labels unchanged.');
