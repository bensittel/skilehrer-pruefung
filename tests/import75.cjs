const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),file=n=>fs.readFileSync(path.join(root,n),'utf8'),js=file('v66.js'),h=file('index.html');
const slice=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)};
const nodes={},$=id=>nodes[id]??={value:'',hidden:false,disabled:false,textContent:'',innerHTML:'',classList:{toggle(){},remove(){}},focus(){this.focused=true},click(){this.clicked=true}};
const clone=x=>JSON.parse(JSON.stringify(x));let notices=0;
const cfg={level:'1',discipline:'technik',numberTab68:'import',participantMode:'individual',names66:{}};
const c={$,namesSetup:$('namesSetup66'),config:cfg,screen:'setup',prepTab938:'data',detailsExam:null,editingDetails:false,configReady:()=>true,seqFor:p=>p.nums,esc:v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),navigator:{clipboard:{readText:async()=> 'Nr\tVorname\tNachname\n1\tAnna\tBerg\n99\tTom\tTal'}},range:()=>{const v=$('individual927').value;if(!v)return null;return {nums:String(v).split(',').map(Number)}},prepDataOK938:()=>$('individual927').value!=='',prepNav938:()=>{notices++},setupRender(){},baseSetup(){},readXlsx66:async()=>[[6,'Excel','Name']]};
vm.createContext(c);vm.runInContext(slice(h,'function limit71(','function range()')+slice(js,'function normalizeRoster','async function readXlsx66')+slice(js,'function namesMap','renderManagement=function()'),c);
(async()=>{
 c.paintImport75();assert(!c.namesSetup.hidden);assert.match($('rosterLimit75').textContent,/99 Teilnehmer/);assert($('rosterPending75').hidden);assert(!$('rosterOptions75').hidden);assert.equal(c.prepDataOK938(),false);
 await $('rosterPaste75').onclick();assert(! $('rosterPending75').hidden);assert(! $('rosterApply75').disabled);assert.match($('rosterPreview75').innerHTML,/Anna/);assert.equal($('individual927').value,'');assert.equal(Object.keys(cfg.names66).length,0);$('rosterApply75').onclick();assert.equal($('individual927').value,'1, 99');assert.equal(cfg.names66[99].first,'Tom');assert(c.prepDataOK938());assert($('rosterPending75').hidden);
 // Clipboard permission denied → manual paste, then explicit preview and confirmation.
 c.navigator.clipboard.readText=async()=>{throw Error('denied')};await $('rosterPaste75').onclick();assert(!$('rosterPasteArea75').hidden);assert($('rosterPasteText75').focused);assert(!c.prepDataOK938());$('rosterPasteText75').oninput({target:{value:'4;Lena;Tal\n4;Tom;Berg'}});assert($('rosterApply75').disabled);assert.match($('rosterMessage75').textContent,/Doppelte/);assert.equal($('individual927').value,'1, 99');$('rosterCancel75').onclick();assert(c.prepDataOK938());assert($('rosterPending75').hidden);
 $('rosterFilePick75').onclick();assert($('rosterFile75').clicked);await $('rosterFile75').onchange({target:{files:[{name:'list.csv',text:async()=> '3;Ben;Sittel\n10;Anna;Tal'}]}});assert(!c.prepDataOK938());assert.match($('rosterPreview75').innerHTML,/Ben/);$('rosterApply75').onclick();assert.equal($('individual927').value,'3, 10');assert.equal(cfg.names66[3].last,'Sittel');
 await c.fileImport75({name:'roster.xlsx'});$('rosterApply75').onclick();assert.equal($('individual927').value,'6');assert.equal(cfg.names66[6].first,'Excel');
 // Correct per-discipline limits (numbers up to 99; Methodik counts <=20), no overwrite on invalid imports.
 cfg.discipline='lehrprobe';c.paintImport75();assert.match($('rosterLimit75').textContent,/20 Teilnehmer/);await c.fileImport75({name:'too-many.csv',text:async()=>Array.from({length:21},(_,i)=>i+1).join('\n')});assert($('rosterApply75').disabled);assert.match($('rosterMessage75').textContent,/Maximal 20/);assert.equal($('individual927').value,'6');c.cancelImport75();
 await c.fileImport75({name:'bad.csv',text:async()=> '100;Foo;Bar'});assert($('rosterApply75').disabled);assert.match($('rosterMessage75').textContent,/1–99/);c.cancelImport75();
 let showed=false;const old=c.openImport75('file');c.cancelImport75();c.stageImport75(old,()=>{showed=true;return [[2,'','']]});assert(!showed);assert($('rosterPending75').hidden);
 // Old exam order is protected and existing data remains unchanged until applied.
 c.detailsExam={nums:[6,8]};c.editingDetails=true;await c.fileImport75({name:'x.csv',text:async()=> '8\n6'});assert($('rosterApply75').disabled);assert.match($('rosterMessage75').textContent,/Reihenfolge/);c.cancelImport75();
 await c.fileImport75({name:'x.csv',text:async()=> '6\n7\n8'});assert(!$('rosterApply75').disabled);$('rosterApply75').onclick();assert.equal($('individual927').value,'6, 7, 8');
 c.editingDetails=false;c.paintImport75();assert($('rosterOptions75').hidden);assert.equal(c.openImport75('file'),null);
 c.detailsExam=null;c.config={...cfg,numberTab68:'range',participantMode:'range'};c.paintImport75();assert(c.namesSetup.hidden);
 c.config={...cfg,numberTab68:'import',participantMode:'individual'};c.prepTab938='criteria';c.paintImport75();assert(c.namesSetup.hidden);c.prepTab938='data';c.paintImport75();assert(!c.namesSetup.hidden);
 // A late file result after selecting a different tab cannot update the new context.
 let done;const promise=c.fileImport75({name:'late.csv',text:()=>new Promise(r=>done=r)});c.prepTab938='criteria';c.paintImport75();c.prepTab938='data';c.paintImport75();done('5;Late;Result');await promise;assert($('rosterPending75').hidden);assert.equal($('individual927').value,'6, 7, 8');
 assert(!js.includes('1–1000 Teilnehmer erforderlich'));assert(!js.includes("ask('Startliste',"));assert(js.includes('Kopierte Startliste einfügen'));assert(js.includes('Startliste aus Datei importieren'));
 assert(file('correction74.css').includes('grid-template-columns:1fr'));assert(notices>0);
 console.log('PASS inline import visibility and both sources, explicit apply, clipboard fallback, duplicate/limit rejection, old roster order, read-only gate and stale asynchronous import isolation.');
})().catch(e=>{console.error(e);process.exitCode=1;});
