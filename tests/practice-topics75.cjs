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
const levels=['Grün','Blau','Rot','Schwarz'],pair=Object.fromEntries(levels.map(le=>[le,'Lehrprobenthema '+le]));
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicPool)),Object.values(pair));
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicPairs936)),{1:pair});
assert.deepEqual(JSON.parse(JSON.stringify(opened.config.topicMeta930)),Object.fromEntries(levels.map(le=>[pair[le],{le}])));
const buttons=levels.map(le=>({dataset:{topic66:le}})),sheet={innerHTML:'',querySelectorAll:()=>buttons};const rec={};
c.prepLP({},rec,sheet);
assert(sheet.innerHTML.includes('id="startLP66" disabled'));
for(const le of levels)assert(sheet.innerHTML.includes('data-le="'+le+'">'+pair[le]));
assert(!sheet.innerHTML.includes('Thema 1 · Grün'));assert(!sheet.innerHTML.includes('Erste Pflugkurve'));
for(const b of buttons){b.onclick();assert.equal(rec.topic,pair[b.dataset.topic66]);c.prepLP({},rec,sheet);assert(sheet.innerHTML.includes('topicChoice66 selected" data-topic66="'+b.dataset.topic66+'"'));assert(!sheet.innerHTML.includes('id="startLP66" disabled'));}
assert.equal(rendered,4);
c.practice72=false;c.session=demo();c.prepLP({}, {},sheet);
assert(sheet.innerHTML.includes('Thema 1 · Grün'));assert(sheet.innerHTML.includes('Erste Pflugkurve(n)'));assert(sheet.innerHTML.includes('Thema 2 · Blau'));assert(sheet.innerHTML.includes('Schrägfahren und Seitrutschen'));
assert(h.includes("function demoMethod928()"));assert(h.includes("function persistExams(next) { if(practice72)return true;"));
console.log('PASS isolated training examples, colours, all four selection paths, start gate, regular exam topic labels unchanged.');
