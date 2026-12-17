/* V0.9.66 TEST – local roster, workflow, and management UI. */
function nameHTML66(c,n){const a=c?.names66?.[n];return a&&(a.first||a.last)?`<span class="name66">${esc(a.first||'')}${a.last?`<small>${esc(a.last)}</small>`:''}</span>`:'';}
(function(){
'use strict';
prepLabels938.criteria='Kriterien';
const baseRender=render,baseList=renderList,baseSetup=setupRender,baseLP=renderLP,baseJump=jump,baseShow=show,baseRenderPairs=renderPairs936,basePhoto=renderPhoto937,baseConfirm=confirmButton.onclick;
let listSearch='',lastListExam=null,finalViewKey=null;
// Names are local only. The existing model and dictation targets are not changed.
const namesSetup=document.createElement('div');namesSetup.id='namesSetup66';namesSetup.className='import68';namesSetup.hidden=true;namesSetup.innerHTML=`<div id="rosterOptions75" class="importActions72">
<button type="button" id="rosterPaste75">Kopierte Startliste einfügen</button><button type="button" id="rosterFilePick75">Startliste aus Datei importieren</button><input id="rosterFile75" type="file" accept=".csv,.tsv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden></div>
<p id="rosterLimit75" class="muted"></p><p id="namesCount66" class="muted"></p>
<div id="rosterPending75" hidden><div id="rosterPasteArea75" hidden><label for="rosterPasteText75">Kopierte Startliste hier einfügen (Startnummer, Vorname, Nachname; Namen optional)</label><textarea id="rosterPasteText75" rows="3" placeholder="1; Julia; Müller&#10;2; Thomas; Berger" aria-label="Kopierte Startliste"></textarea></div><p id="rosterMessage75" role="status" aria-live="polite"></p><div id="rosterPreview75" class="rosterPreview75" hidden></div><div class="rosterConfirm75"><button type="button" id="rosterCancel75">Abbrechen</button><button type="button" class="primary" id="rosterApply75" disabled>Startliste übernehmen</button></div></div>`;$('individualWrap927').after(namesSetup);
const headerNames=document.createElement('span');headerNames.id='namesHeader66';$('participantHeader').append(headerNames);
const search=document.createElement('input');search.id='search66';search.hidden=true;search.type='hidden';$('filters').after(search);
const resume=document.createElement('button');resume.id='resume66';resume.type='button';$('listview').querySelector('.listfooter').before(resume);
function normalizeRoster(rows){const out=[];for(const row of rows){const n=Number(String(row[0]??'').trim());if(!String(row[0]??'').trim()&&!row.slice(1).some(Boolean))continue;if(!Number.isInteger(n)||n<1||n>9999)throw Error('Ungültige Startnummer: '+row[0]);if(out.some(x=>x[0]===n))throw Error('Doppelte Startnummer: '+n);out.push([n,String(row[1]??'').trim().slice(0,100),String(row[2]??'').trim().slice(0,100)]);}if(!out.length)throw Error('Keine Teilnehmer in der Startliste');if(out.length>1000)throw Error('Startliste zu groß');return out;}
function parseCSV66(text){
 text=String(text).replace(/^\uFEFF/,'').trim();if(!text)throw Error('Leere Startliste');
 if(/^\d+(?:[ ,;\t]+\d+)+$/.test(text))return normalizeRoster(text.split(/[ ,;\t]+/).map(x=>[x]));
 const first=text.split(/\r?\n/)[0],sep=first.includes('\t')?'\t':first.includes(';')?';':first.includes(',')?',':null;
 if(!sep){const lines=text.split(/\r?\n/).filter(x=>x.trim());return headerRows66(lines.map(line=>{const m=line.trim().match(/^(\d+)[.\s]*(.*)$/);if(!m)return [line];const names=m[2].trim().split(/\s+/);return [m[1],names.shift()||'',names.join(' ')];}));}
 let rows=[],row=[],field='',q=false;for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(q&&text[i+1]==='"'){field+='"';i++;}else q=!q;}else if(!q&&ch===sep){row.push(field);field='';}else if(!q&&(ch==='\n'||ch==='\r')){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';}else field+=ch;}if(q)throw Error('Offenes Anführungszeichen in CSV');row.push(field);rows.push(row);return headerRows66(rows);
}
function headerRows66(rows){
 rows=rows.filter(r=>r.some(x=>String(x??'').trim()));if(!rows.length)throw Error('Leere Startliste');
 const h=rows[0].map(x=>String(x??'').toLowerCase().replace(/[^a-zäöü]/g,'')),nr=h.findIndex(x=>['startnummer','startnr','nummer','nr','startnumber'].includes(x));
 const splitName=v=>{const a=String(v??'').trim().split(/\s+/);return [a.shift()||'',a.join(' ')];};
 if(nr>=0){const f=h.findIndex(x=>['vorname','firstname'].includes(x)),l=h.findIndex(x=>['nachname','lastname','familienname'].includes(x)),n=h.findIndex(x=>['name','teilnehmer','fullname'].includes(x));return normalizeRoster(rows.slice(1).map(r=>[r[nr],...(f>=0||l>=0?[r[f],r[l]]:n>=0?splitName(r[n]):['',''])]));}
 return normalizeRoster(rows.map(r=>r.length===2?[r[0],...splitName(r[1])]:r));
}
async function readXlsx66(file){const a=new Uint8Array(await file.arrayBuffer());if(a.length>15e6)throw Error('Datei zu groß');const d=new DataView(a.buffer);let end=-1;for(let i=a.length-22;i>=Math.max(0,a.length-65557);i--)if(d.getUint32(i,true)===0x06054b50){end=i;break;}if(end<0)throw Error('Keine gültige XLSX-Datei');const entries=new Map();let off=d.getUint32(end+16,true);const count=d.getUint16(end+10,true);for(let i=0;i<count;i++){if(d.getUint32(off,true)!==0x02014b50)throw Error('Ungültige XLSX-Struktur');const method=d.getUint16(off+10,true),size=d.getUint32(off+20,true),uncompressed=d.getUint32(off+24,true),nl=d.getUint16(off+28,true),el=d.getUint16(off+30,true),cl=d.getUint16(off+32,true),local=d.getUint32(off+42,true),name=new TextDecoder().decode(a.slice(off+46,off+46+nl));entries.set(name,{method,size,uncompressed,local});off+=46+nl+el+cl;}
async function xml(path){const e=entries.get(path);if(!e)return null;if(e.uncompressed>10e6)throw Error('Excel-Inhalt zu groß');const pos=e.local+30+d.getUint16(e.local+26,true)+d.getUint16(e.local+28,true);let raw=a.slice(pos,pos+e.size);if(e.method===8){if(typeof DecompressionStream==='undefined')throw Error('Excel nicht unterstützt – bitte CSV verwenden');raw=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());}else if(e.method!==0)throw Error('Excel-Kompression nicht unterstützt');const doc=new DOMParser().parseFromString(new TextDecoder().decode(raw),'application/xml');if(doc.querySelector('parsererror'))throw Error('Excel-XML ungültig');return doc;}
const shared=await xml('xl/sharedStrings.xml'),strings=shared?[...shared.getElementsByTagNameNS('*','si')].map(e=>[...e.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('')):[];let path='xl/worksheets/sheet1.xml';const wb=await xml('xl/workbook.xml'),rels=await xml('xl/_rels/workbook.xml.rels');if(wb&&rels){const first=wb.getElementsByTagNameNS('*','sheet')[0],id=first?.getAttribute('r:id');const rel=[...rels.getElementsByTagNameNS('*','Relationship')].find(x=>x.getAttribute('Id')===id);if(rel){const t=rel.getAttribute('Target');path=t.startsWith('/')?t.slice(1):'xl/'+t;}}const sheet=await xml(path);if(!sheet)throw Error('Kein Tabellenblatt gefunden');const rows=[...sheet.getElementsByTagNameNS('*','row')].map(row=>{const out=[];for(const c of row.getElementsByTagNameNS('*','c')){const ref=c.getAttribute('r')||'A1',col=[...ref.match(/^[A-Z]+/)[0]].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1;if(col>50)continue;const v=c.getElementsByTagNameNS('*','v')[0]?.textContent||'',t=c.getAttribute('t');out[col]=t==='s'?strings[Number(v)]||'':t==='inlineStr'?[...c.getElementsByTagNameNS('*','t')].map(x=>x.textContent).join(''):v;}return out;});return headerRows66(rows);}
// The dialog is exclusively for maintaining names on the participant list.
function rosterDialog(c,nums,saveFn,editable=true){
 ask('Teilnehmernamen',`<p class="muted">Namen sind optional.</p><p id="rosterMsg66" role="status" class="muted"></p><div id="namesTable66"></div><button id="rosterCopy72" type="button">Startliste kopieren</button><textarea id="rosterCopyText72" aria-label="Startliste zum Kopieren" rows="5" readonly hidden></textarea>`,()=>{if(!editable)return;try{saveFn(readRows());}catch(e){toast(e.message);}},editable?'Übernehmen':'Schließen','other',true);
 function readRows(){return normalizeRoster([...$('namesTable66').querySelectorAll('label')].map(el=>[...el.querySelectorAll('input')].map(i=>i.value)));}
 $('namesTable66').innerHTML=nums.map(n=>`<label><input aria-label="Startnummer" value="${esc(n)}" readonly><input aria-label="Vorname ${n}" placeholder="Vorname" value="${esc(c.names66?.[n]?.first||'')}" ${editable?'':'readonly'}><input aria-label="Nachname ${n}" placeholder="Nachname" value="${esc(c.names66?.[n]?.last||'')}" ${editable?'':'readonly'}></label>`).join('');
 $('okModal').disabled=editable&&!nums.length;
 $('rosterCopy72').onclick=async()=>{try{const rows=readRows(),quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const text=['Startnummer;Vorname;Nachname',...rows.map(([n,f,l])=>[n,quote(f),quote(l)].join(';'))].join('\n');try{await navigator.clipboard.writeText(text);$('rosterMsg66').textContent='Startliste kopiert. In Nachricht einfügen.';}catch{const t=$('rosterCopyText72');t.hidden=false;t.value=text;t.focus();t.select();$('rosterMsg66').textContent='Startliste manuell kopieren.';}}catch(e){$('rosterMsg66').textContent=e.message;}};
}
function namesMap(rows){return Object.fromEntries(rows.map(([n,first,last])=>[n,{first,last}]));}
// Import is a staged, inline preview. Only an explicit apply modifies the preparation draft.
let import75=null;
function importVisible75(){return screen==='setup'&&prepTab938==='data'&&configReady(config)&&config.numberTab68==='import'&&config.participantMode==='individual';}
function importEditable75(){return importVisible75()&&(!detailsExam||editingDetails)&&!detailsExam?.ended;}
function importCurrent75(s){return !!s&&import75===s&&s.config===config&&s.discipline===config.discipline&&s.details===detailsExam;}
function importActive75(s){return importCurrent75(s)&&importEditable75();}
function validateImport75(rows,c=config,old=detailsExam?seqFor(detailsExam):[]){
 const ns=rows.map(r=>r[0]);
 if(!ns.length)throw Error('Keine Teilnehmer in der Startliste');
 if(new Set(ns).size!==ns.length)throw Error('Doppelte Startnummer');
 if(!validRoster71(ns,c,old))throw Error('Maximal '+limit71(c)+' Teilnehmer, Startnummern 1–99');
 let i=0;for(const n of ns)if(n===old[i])i++;
 if(i!==old.length)throw Error('Bestehende Startnummern und Reihenfolge beibehalten; Ergänzungen möglich.');
 return ns;
}
function paintImport75(){
 const visible=importVisible75(),editable=importEditable75();namesSetup.hidden=!visible;
 if(!visible){if(import75&&(!importCurrent75(import75)||import75.busy)){import75=null;if(screen==='setup'&&config.numberTab68==='import')prepNav938();}return;}
 if(import75&&(!editable||!importCurrent75(import75)))import75=null;
 const state=import75,nums=range()?.nums||[];
 $('rosterOptions75').hidden=!editable;$('rosterLimit75').hidden=!editable;
 $('rosterLimit75').textContent='Max. '+limit71(config)+' Teilnehmer · Startnummern 1–99';
 $('namesCount66').textContent=nums.length?nums.length+' Teilnehmer · '+nums.filter(n=>config.names66?.[n]?.first||config.names66?.[n]?.last).length+' Namen':'Noch keine Startliste importiert';
 $('rosterPending75').hidden=!state;
 if(!state)return;
 $('rosterPasteArea75').hidden=!state.manual;$('rosterPasteText75').disabled=state.busy;
 if($('rosterPasteText75').value!==state.text)$('rosterPasteText75').value=state.text;
 $('rosterMessage75').textContent=state.busy?'Startliste wird gelesen …':state.error||(state.rows?state.rows.length+' Teilnehmer · Bitte prüfen und übernehmen.':'Startliste aus der Zwischenablage einfügen.');
 $('rosterMessage75').classList.toggle('importError75',!!state.error);
 const preview=$('rosterPreview75');preview.hidden=!state.rows;
 preview.innerHTML=state.rows?'<table aria-label="Vorschau der Startliste"><thead><tr><th>Nr.</th><th>Vorname</th><th>Nachname</th></tr></thead><tbody>'+state.rows.map(([n,f,l])=>'<tr><td>'+esc(n)+'</td><td>'+esc(f)+'</td><td>'+esc(l)+'</td></tr>').join('')+'</tbody></table>':'';
 $('rosterApply75').disabled=state.busy||!state.rows||!!state.error;
}
function refreshImport75(){paintImport75();prepNav938();}
function openImport75(source){
 if(!importEditable75())return null;
 const s={config,discipline:config.discipline,details:detailsExam,source,text:'',rows:null,busy:true,manual:false,error:''};import75=s;refreshImport75();return s;
}
function stageImport75(s,read){
 if(!importActive75(s))return;
 s.busy=false;s.rows=null;s.error='';
 try{const rows=read();validateImport75(rows);s.rows=rows;}catch(e){s.error=e.message==='Startliste zu groß'?'Maximal '+limit71(config)+' Teilnehmer, Startnummern 1–99':e.message;if(s.source==='paste')s.manual=true;}
 refreshImport75();
}
function cancelImport75(){import75=null;$('rosterFile75').value='';$('rosterPasteText75').value='';refreshImport75();}
async function pasteImport75(){
 const s=openImport75('paste');if(!s)return;
 try{if(!navigator.clipboard?.readText)throw Error('Zwischenablage nicht verfügbar');const text=await navigator.clipboard.readText();if(!importActive75(s))return;s.text=text;stageImport75(s,()=>parseCSV66(text));}
 catch{if(!importActive75(s))return;s.busy=false;s.manual=true;refreshImport75();$('rosterPasteText75').focus();}
}
async function fileImport75(file){
 if(!file)return;const s=openImport75('file');if(!s)return;
 try{const rows=file.name.toLowerCase().endsWith('.xlsx')?await readXlsx66(file):parseCSV66(await file.text());stageImport75(s,()=>rows);}
 catch(e){stageImport75(s,()=>{throw e;});}
}
function applyImport75(){
 const s=import75;if(!importActive75(s)||s.busy||!s.rows||s.error)return;
 let nums;try{nums=validateImport75(s.rows);}catch(e){s.error=e.message;refreshImport75();return;}
 config.numberTab68='import';config.participantMode='individual';$('individual927').value=nums.join(', ');$('first').value=nums[0];$('last').value=nums.at(-1);config.names66=namesMap(s.rows);
 import75=null;$('rosterFile75').value='';$('rosterPasteText75').value='';setupRender();
}
$('rosterPaste75').onclick=pasteImport75;
$('rosterFilePick75').onclick=()=>{if(!importEditable75())return;const el=$('rosterFile75');el.value='';el.click();};
$('rosterFile75').onchange=e=>fileImport75(e.target.files[0]);
$('rosterPasteText75').oninput=e=>{const s=import75;if(!importActive75(s))return;s.text=e.target.value;s.manual=true;stageImport75(s,()=>parseCSV66(s.text));};
$('rosterCancel75').onclick=cancelImport75;$('rosterApply75').onclick=applyImport75;
// While a preview is pending, do not advance with the previously accepted list by accident.
const dataOK75=prepDataOK938;prepDataOK938=function(){return !(importCurrent75(import75)&&config.numberTab68==='import')&&dataOK75();};
setupRender=function(){baseSetup();if(prepTab938!=='overview')$('setup').classList.remove('photoMode66');paintImport75();};
renderManagement=function(){const ordered=exams.slice().sort((a,b)=>String(b.config.date).localeCompare(String(a.config.date))||Number(b.id)-Number(a.id));$('examCount').textContent=ordered.length+' '+(ordered.length===1?'Prüfung':'Prüfungen');$('examrows').innerHTML=ordered.map(p=>{const c=p.config,n=seqFor(p).length,d=countConfirmed(p),dns=absentCount(p),x=p.lastExport,fresh=!!(x&&x.signature===exportSignature(p));return `<div class="examcard"><button class="examopen" data-exam="${esc(p.id)}"><div class="examtype66"><b>${esc(levelLabel(c))}</b> · ${esc(disciplineLabel(c))}</div><div class="meta66">${esc(c.date.split('-').reverse().join('.'))} · ${esc(c.ort||'–')}</div><div class="task66">${esc(c.description||'')}</div><div class="status66"><strong>${p.ended?'Abgeschlossen':d+dns===n?'Vollständig':'Offen'} · ${d}/${n}${dns?' · '+dns+' DNS':''}</strong><span>${!x?'Nicht exportiert':fresh?(x.interim?'Zwischenexport':'Exportiert'):'Export veraltet'}</span></div><div class="progress66"><i style="width:${n?100*(d+dns)/n:0}%"></i></div></button><button class="cardmenu" data-exam-menu="${esc(p.id)}" aria-label="Prüfungsaktionen">⋯</button></div>`;}).join('')||'<p class="muted" style="padding:12px;text-align:center">Noch keine gespeicherten Prüfungen.</p>';};
function updateHeader(){headerNames.innerHTML=screen==='eval'&&session?nameHTML66(session.config,session.current):'';headerNames.hidden=!headerNames.innerHTML;}
function applySearch(){}
search.oninput=()=>{listSearch=search.value;applySearch();};
renderList=function(){baseList();if(lastListExam!==session.id){listSearch='';search.value='';lastListExam=session.id;}for(const tr of $('listrows').querySelectorAll('tr[data-n]:not(.lpTopicRow931)')){const cell=tr.firstElementChild;if(cell?.querySelector('b')&&!cell.querySelector('.name66'))cell.insertAdjacentHTML('beforeend',nameHTML66(session.config,tr.dataset.n));}applySearch();resume.hidden=session.ended||!remaining().length;resume.textContent=hasAssessment(session)?'▶ Prüfung fortsetzen':'▶ Prüfung starten';};
resume.onclick=()=>{if(!session||session.ended)return;const ns=seqFor(session),n=hasAssessment(session)&&ns.includes(session.current)?session.current:ns[0];jump(n);};
// Names can also be edited in the participant list, without changing numbers.
const rosterButton=document.createElement('button');rosterButton.id='rosterEditList66';rosterButton.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 10-6M15 12l5 5m-7 4 2-5 5-5 3 3-5 5-5 2Z"/></svg>';rosterButton.setAttribute('aria-label','Namen bearbeiten');rosterButton.title='Namen bearbeiten';rosterButton.hidden=true;document.querySelector('.head .rightbuttons').insertBefore(rosterButton,$('theme'));rosterButton.onclick=()=>{if(session.ended)return;rosterDialog(session.config,seqFor(session),(rows)=>{if(JSON.stringify(rows.map(r=>r[0]))!==JSON.stringify(seqFor(session))){toast('Startnummern nur in Prüfungsdaten ändern');return;}session.config.names66=namesMap(rows);save();renderList();},true);};
// Names are opt-in per export, including intermediate exports.
$('export').onclick=()=>{if(!session)return;ask('Excel-Export','<label><input type="checkbox" id="exportNames66"> Teilnehmernamen einschließen</label><p class="muted">Ohne Auswahl enthält der Export nur Startnummern.</p>',()=>{session.config.exportNames66=$('exportNames66').checked;if(save()){closeModal();setTimeout(()=>exportExcel(),0);}},'Exportieren','other',true);};
// Draw workflow uses the existing balanced assignment and save logic.
const userIcon='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg>',groupIcon='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 5 5v3"/></svg>';
renderPairs936=function(u){$('setup').classList.remove('photoMode66');baseRenderPairs(u);const b=$('topicBody927'),foot=$('topicFoot927'),nums=topicNumbers926();foot.classList.remove('drawFooter66');if(tutorial)return;if(u.page==='overview'){const all=$('pairAll936'),done=$('pairDone936'),open=nums.filter(n=>!topicLocked926(n)&&pairOpen936(u,n).length);if(!all||!done)return;const row=document.createElement('div');row.className='drawActions66';const single=document.createElement('button');single.innerHTML=userIcon+'Einzelauslosung starten';single.disabled=!open.length;single.onclick=()=>topicPage927('single',open[0]);all.innerHTML=groupIcon+'Sammelauslosung starten';foot.prepend(row);row.append(single,all);done.textContent='Weiter';foot.classList.add('drawFooter66');for(const r of b.querySelectorAll('.topic926-row')){const n=Number(r.querySelector('.topic927-nr')?.textContent);r.querySelector('.topic927-nr')?.insertAdjacentHTML('beforeend',nameHTML66(config,n));}const counter=b.querySelector('.topic926-stack>b');if(counter)counter.textContent=nums.filter(n=>!pairOpen936(u,n).length).length+' von '+nums.length+' Teilnehmern ausgelost';}else if(u.page==='single'){const n=u.n,pair=u.topicPairs936[n]||{};if(!pairOpen936(u,n).length){topicPage927('photo',n);return;}b.innerHTML=`<div class="topic926-stack"><div class="topic927-largeNr">${numberLabel(n)}${nameHTML66(config,n)}</div>${pairLevels936.map(le=>`<div class="topic926-draw"><b class="topicColor930" data-le="${le}">Lernebene ${le}</b>${pair[le]?topicLong930('1',pair[le],config):'<p>Thema offen</p>'}</div>`).join('')}<button class="primary" id="drawBoth66" ${topicLocked926(n)?'disabled':''}>Beide Themen auslosen</button></div>`;$('drawBoth66').onclick=()=>{const plan=pairPlan936(u,[n]);if(!plan){toast('Keine verfügbaren Themen');return;}if(pairSave936(u,plan.pairs,plan.events))topicPage927('photo',n);};}};
renderPhoto937=function(u){basePhoto(u);$('setup').classList.toggle('photoMode66',screen==='setup');const name=$('topicBody927').querySelector('.photoNr937');$('topicBody927').scrollTop=0;if(name)name.insertAdjacentHTML('beforeend',`<div class="photoName66">${nameHTML66(config,u.n)}</div>`);const next=$('photoNext937');if(next&&!tutorial){next.textContent='Nächster Teilnehmer ›';next.onclick=()=>{const ns=topicNumbers926(),i=ns.indexOf(u.n),n=ns[i+1];if(n!=null)topicPage927(config.level==='1'&&pairOpen936(u,n).length?'single':'photo',n);};}};
// Assessment layout: phase-specific, without changing evaluation or speech bindings.
function prepLP(l,r,sheet){const pair=session.config.topicPairs936?.[session.current]||{},selected=lpTopicOf(session,session.current,r);sheet.innerHTML=`<div class="prepLP66"><h2>Thema auswählen</h2>${pairLevels936.map((le,i)=>pair[le]?`<button class="topicChoice66 ${selected===pair[le]?'selected':''}" data-topic66="${le}">${practice72?'':`<small class="topicColor930" data-le="${le}">Thema ${i+1} · ${le}</small>`}${topicShort930(session.config.level,pair[le],session.config)}</button>`:`<div class="muted">Thema ${i+1} noch nicht ausgelost</div>`).join('')}<div class="preTime66"><small class="muted" style="display:block;font-size:13px;font-weight:400">Prüfungsdauer · ${session.config.duration||15} Minuten</small>00:00</div><button class="startLP66" id="startLP66" ${selected&&Object.keys(pair).length===2?'':'disabled'}>▶ Lehrprobe starten</button></div>`;for(const b of sheet.querySelectorAll('[data-topic66]'))b.onclick=()=>{r.topic=pair[b.dataset.topic66];r.topicChosenAt936=new Date().toISOString();save();renderLP();};$('startLP66').onclick=()=>lpTimeAction('start');$('lpTopic925').hidden=true;$('lpHeaderTimer').hidden=true;$('lpClockControls').hidden=true;$('confirm').disabled=true;$('mic').disabled=true;}
renderLP=function(){if(screen!=='eval'||session?.config.discipline!=='lehrprobe')return;const r=rec(),l=lpData(r),key=session.id+':'+session.current+':'+l.stopped;if(!tutorial&&key!==finalViewKey&&l.stopped){const completed=!!(r.confirmed||l.assessment.done);lpFlowOpen937=completed;lpOpen=false;if(completed)lpIntroOpen=false;lpFinalOpen=!completed;}finalViewKey=key;baseLP();updateHeader();const sheet=$('sheet'),controls=$('lpClockControls'),confirm=$('confirm');confirm.classList.remove('stop66');if(tutorial||r.absent)return;$('lpTopic925').hidden=false;$('lpHeaderTimer').hidden=false;controls.hidden=false;if(!l.started&&lpEditable()){prepLP(l,r,sheet);return;}if(l.started&&!l.stopped){confirm.classList.add('stop66');confirm.innerHTML='<span>Lehrprobe<br>■ stoppen</span>';confirm.disabled=!lpEditable();controls.querySelector('[data-lp-time="stop"]')?.remove();if(!l.introClosed66&&!l.intro.done){sheet.querySelector('.chartWrap937')?.remove();sheet.querySelector('#lpFinalCard')?.remove();const list=sheet.querySelector('.lp-list925');if(list){list.querySelector('.lpSectionWrap954')?.remove();}sheet.classList.add('intro66');if(lpPaused70(l))sheet.insertAdjacentHTML('beforeend',lpPauseBadge70(l).replace('lpPause70','lpPause70 introPause74'));}}if(l.stopped&&!lpFlowOpen937){sheet.querySelector('.chartWrap937')?.remove();const list=sheet.querySelector('.lp-list925');if(list){list.innerHTML=`<button class="collapsedFlow66" data-lp-action="toggle:flow"><b>Unterrichtsverlauf</b><span aria-hidden="true">⌄</span></button>`;}sheet.classList.add('final66');}for(const el of sheet.querySelectorAll('.assessment .lp-name>span')){const label=el.textContent;el.textContent=label==='Methodischer Aufbau'?'Method. Aufbau':label;}if(l.started&&!l.stopped&&!l.introClosed66&&!l.intro.done){$('lpNotes932').hidden=true;}};
confirmButton.onclick=()=>{if(!tutorial&&session?.config.discipline==='lehrprobe'&&screen==='eval'&&lpData().started&&!lpData().stopped&&lpEditable()){lpTimeAction('stop');return;}baseConfirm();};
render=function(){baseRender();updateHeader();if(screen!=='eval'||session?.config.discipline!=='lehrprobe')$('confirm').classList.remove('stop66');};
show=function(s){if(s!=='eval')finalViewKey=null;if(s!=='setup'&&import75?.busy)import75=null;baseShow(s);rosterButton.hidden=screen!=='list';rosterButton.disabled=!!session?.ended;};
// Keep current rule targets compatible; expose new AOVD targets separately.
const originalEnd66=$('end').onclick;$('end').onclick=()=>{if(!session.ended&&!remaining().length&&inkEntries961().length){ask('Offene Handschriftnotizen', 'Bitte die Handschriftnotizen vor dem Prüfungsabschluss übertragen.',()=>{closeModal();setTimeout(()=>{if(!$('inkList961').hidden)$('inkList961').click();},0);},'Schließen');return;}originalEnd66();};
const baseTopicRender66=topicRender926;topicRender926=function(){baseTopicRender66();$('setup').classList.toggle('photoMode66',screen==='setup'&&topicUI926?.page==='photo');};
Object.assign(lpTargets938,{lpA:'Aufgabenwahl',lpO:'Organisation',lpV:'Vermittlung',lpD:'Demonstration',lpF1:'Methodischer Aufbau'});Object.assign(targets,lpTargets938);const baseRuleGrades=lpRuleGrades938;lpRuleGrades938=function(r,t){const map={lpA:'Aufg.wahl',lpO:'Organisation',lpV:'Vermittlung',lpD:'Demo'};if(map[t])return (r.lp?.points||[]).flatMap(p=>p.grades?.[map[t]]!=null&&!p.autoGrades942?.[map[t]]?[p.grades[map[t]]]:[]);return baseRuleGrades(r,t);};
window.Notenblatt66={parseCSV66,readXlsx66};
})();
