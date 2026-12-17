const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'correction74.css'),'utf8');
const nodes={},head={classList:{toggle(){}}},$=id=>nodes[id]??={hidden:false,disabled:false,textContent:'',attr:{},scrollTop:99,setAttribute(k,v){this.attr[k]=v}};
let saves=0,renders=0,stops=0;const context={$,document:{querySelector:()=>head},screen:'management',session:null,editingDetails:false,resultDraft:null,tutorial:null,flushSpeechUpdates(){},resetContext(){},syncTabs(){$('home').disabled=false},render(){renders++;if(context.screen==='help')context.renderHelp()},stopMic(){stops++},save(){saves++;return true},mode951:()=> 'hybrid',startTutorial(){},startPractice72(){},openSpeechTest72(){},lpSelection:null,lpTarget:'',lpMode:'',lpView:'',lpOpen:false,lpIntroOpen:null,lpFinalOpen:null,lpFlowOpen937:true,lpDrag:null,detailsExam:null};
vm.createContext(context);
const cut=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j)};
vm.runInContext(cut('function show(s) {','function syncDictationFocus()')+cut('function renderHelp(){',"\n$('helpBtn')")+cut("$('home').onclick = () => {",'function setTheme('),context);
context.show('help');assert.equal($('title').textContent,'Training');assert(!$('helpview').hidden);assert($('processView75').hidden);
for(let i=0;i<3;i++){
 $('processFlow75').scrollTop=99;$('processOpen75').onclick();assert.equal(context.screen,'process75');assert.equal($('title').textContent,'Prozessübersicht');assert(!$('processView75').hidden);assert($('helpview').hidden);assert(!$('home').hidden&&!$('home').disabled);assert.equal($('home').attr['aria-label'],'Zurück zu Training');assert.equal($('processFlow75').scrollTop,0);assert(!head.hidden);$('home').onclick();assert.equal(context.screen,'help');assert(!$('helpview').hidden);assert($('processView75').hidden);assert.equal($('title').textContent,'Training');
}
assert.equal(saves,0);$('home').onclick();assert.equal(context.screen,'management');assert($('processView75').hidden);assert(!$('management').hidden);
const view=cut('<section id="processView75"','<section id="speechTest72"');
for(const label of ['Vor dem Einsatz','Prüfung erstellen','Motorik','Methodik','Themenpool','Teilnehmer bestätigen','Teilnehmerliste kontrollieren','Prüfung beenden &amp; Excel-Export'])assert(view.includes(label),label);
assert(view.indexOf('processSplit75')<view.indexOf('processBranches75'));assert(view.indexOf('processJoin75')>view.indexOf('processBranches75'));
assert(!view.includes('target="_blank"')&&!view.includes('<iframe')&&!view.includes('<embed'));
const pdf=view.match(/href="([^"]+\.pdf)" download/);assert(pdf);assert(fs.existsSync(path.join(root,pdf[1])));assert(fs.readFileSync(path.join(root,'sw.js'),'utf8').includes(pdf[1]));
assert(css.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));assert(css.includes('overflow-x:hidden;overflow-y:auto'));assert(css.includes('var(--ui73)'));assert(css.includes('var(--panel)'));
console.log('PASS Training → native process flow → Training → exam list, repeated entry with reset scroll, fixed back navigation without saving, both discipline paths, local downloadable PDF cached, theme and tablet CSS.');
