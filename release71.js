/* V0.9.71 – release policy, responsive interface and mode selection. */
'use strict';
function micAllowed74(){
 return screen==='eval'&&!!session&&!session.ended&&!document.hidden&&!inkLocked962()&&mode951()!=='ink'&&!prefs.micManualOff74;
}
function hasDictation71(){return micAllowed74()&&!!ctx956()?.valid956;}
function micGate71(){if(engine.active&&!micAllowed74())engine.stop();}
const baseTarget71=target956;
target956=function(){baseTarget71();micGate71();};
const baseStart71=startMic;
startMic=function(force=false){
 if(!micAllowed74()||$('modal').open||$('readDetails940').open||$('reviewDialog952').open||$('diag956').open)return;
 if(portraitBlocked){resumeMicAfterRotation=true;return;}
 if(mode951()==='hybrid'&&!force&&!hasDictation71())return;
 target956();if(engine.active)return true;return engine.start();
};
const baseStop71=stopMic;
stopMic=function(){if(session?.config.discipline==='lehrprobe')lpTarget='';baseStop71();};
function manualMic74(off){prefs.micManualOff74=off;try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{}}
$('mic').onclick=()=>{
 if(engine.active){manualMic74(true);stopMic();render();}
 else{manualMic74(false);startMic(true);}
};
function dispatchVoice71(text,c){
 if(mode951()!=='voice'||!c?.voice71||!c.valid956||screen!=='eval'||!session||session.id!==c.exam||session.current!==c.participant||tutorial!==c.tutorial||resultDraft!==c.draft||$('modal').open||$('readDetails940').open||$('reviewDialog952').open||$('diag956').open)return false;
 if(c.epoch!==dictationEpoch){if(text.trim())recover956({ctx:c,candidates:[],text},'Sprachbefehl nach Zielwechsel nicht ausgeführt');return false;}
 const t=text.trim().replace(/[.!?]+$/,'');
 if(/^nächster$/i.test(t)){move(1);return true;}if(/^(?:letzter|vorheriger)$/i.test(t)){move(-1);return true;}if(!canEdit(rec())||rec().absent)return false;
 if(/^diktierziel (?:verlassen|beenden)$/i.test(t)){lpTarget='';resetContext();render();return true;}
 if(session.config.discipline==='lehrprobe'){
  if(/^intro$/i.test(t)){lpFocus('intro','comment');renderLP();return true;}
  if(/^(?:unterrichtsführung|lehrprobenführung)$/i.test(t)&&lpData().stopped){lpFocus('assessment','comment');renderLP();return true;}
  const m=t.match(/^(?:aufgabe|variation)\s+(\d+|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)$/i);
  if(m){const n=number(m[1])||Number(m[1]),p=lpData().points[n-1];if(p){lpSelect(p.id,'comment');return true;}}
 }
 processPhrase(text,c);target956();return true;
}
const oldList71=renderList;
renderList=function(){
 oldList71();
 const rows=[...$('listrows').querySelectorAll('tr[data-n]:not(.lpTopicRow931)')];
 let digits=Math.max(2,...rows.map(r=>String(r.dataset.n).length));
 $('listview').style.setProperty('--digits71',digits);
 for(const tr of rows){
   const cell=tr.firstElementChild,b=cell?.querySelector('b');
   if(!b)continue;
   const name=cell.querySelector('.name66');
   const group=document.createElement('span');group.className='roster71';
   group.append(b); if(name)group.append(name);cell.replaceChildren(group);
 }
 const th=$('listview').querySelector('th');if(th)renderSortHeading75(th,session);
};
const prepBase71=setupRender;
setupRender=function(){
 prepBase71();
 if(screen!=='setup')return;
 if(!detailsExam||editingDetails){
  for(const id of ['first','last'])$(id).max='99';
 }
 if(detailsExam&&!editingDetails)$('title').textContent='Prüfungsdetails';
 updateFields71();
};
function updateFields71(){
 if(screen!=='setup')return;
 for(const id of ['date','ort','a','b','first','last','individual927']){
  const el=$(id),parent=el.closest('label');if(!parent)continue;
  parent.classList.add('float71');
  parent.classList.toggle('filled71',!!el.value.trim()||id==='date'||id==='individual927');
  parent.classList.toggle('required71',el.classList.contains('required943'));
  if(id!=='date'&&id!=='individual927')el.placeholder=' ';
 }
}
const nav71=prepNav938;prepNav938=function(){nav71();updateFields71();};
for(const id of ['date','ort','a','b','first','last','individual927'])$(id).addEventListener('input',updateFields71);
const baseRender71=render;
render=function(){
 baseRender71();
 if(screen==='eval'){$('theme').textContent='⋯';$('theme').setAttribute('aria-label','Notenblatt-Menü');}
 micGate71();
};
const lpRender71=renderLP;
renderLP=function(){lpRender71();micGate71();if(screen==='eval'){$('theme').textContent='⋯';$('theme').setAttribute('aria-label','Notenblatt-Menü');}};
const menuOld71=$('theme').onclick;
function applyMode71(mode){
 if(mode951()!==mode){stopMic();prefs.bedienmodus71=mode;try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{}}
 render();
 if(mode==='voice'&&!engine.active)setTimeout(()=>startMic(true),0);
}
$('theme').onclick=()=>{
 if(screen!=='eval'){menuOld71();return;}
 const mode=mode951();
 if(engine.active)stopMic();
 ask('Notenblatt', '<div class="menu71"><h3>Bedienmodus</h3><label class="mode71"><input type="radio" name="mode71" value="hybrid" '+(mode==='hybrid'?'checked':'')+'><span><b>Hybrid (Standard)</b><small>Antippen = Diktierziel über Bewertung auswählen, dann sprechen</small></span></label><label class="mode71"><input type="radio" name="mode71" value="voice" '+(mode==='voice'?'checked':'')+'><span><b>Sprachmodus (Alternative)</b><small>Bewertung, Diktierziel und Navigation per Sprache steuern.</small></span></label><label class="mode71"><input type="radio" name="mode71" value="ink" '+(mode==='ink'?'checked':'')+'><span><b>Handschrift (Notfall)</b><small>Kommentarfeld antippen, dann schreiben.</small></span></label><button type="button" class="menuAction71" id="notesMenu75" '+(inkEntries961().some(x=>x.target.n===session?.current)?'':'hidden')+'><span>Offene Handschriftnotizen</span><span>›</span></button><h3>Einstellungen</h3><button type="button" class="menuAction71" id="speechMenu71"><span>Spracherkennung</span><span>›</span></button><label class="menuSelect71">Darstellung<select id="theme71"><option value="auto" '+((prefs.theme67||'auto')==='auto'?'selected':'')+'>Automatisch</option><option value="dark" '+(prefs.theme67==='dark'?'selected':'')+'>Dunkel</option><option value="light" '+(prefs.theme67==='light'?'selected':'')+'>Hell</option></select></label><button type="button" class="menuAction71" id="openDiag71" '+(hybrid956.pending.some(x=>x.exam===session?.id)?'':'hidden')+'><span>Offene Diktate</span><span>›</span></button><button type="button" class="menuAction71" id="commands71"><span>Sprachbefehle</span><span>›</span></button></div>',()=>{applyTheme67($('theme71').value);applyMode71(document.querySelector('input[name=mode71]:checked').value);},'Übernehmen','other',true);
 const d=$('modal');d.classList.add('bottom71');d.addEventListener('close',()=>d.classList.remove('bottom71'),{once:true});
 $('notesMenu75').onclick=()=>{const n=session.current;closeModal();showTransferList73(n);};
 $('speechMenu71').onclick=()=>{closeModal();openSpeechTest72();};
 $('openDiag71').onclick=()=>{closeModal();openDiag956();};
 $('commands71').onclick=()=>{closeModal();ask('Sprachbefehle', '<p><b>Motorik:</b> „Tempo eins minus“, „Kanten zwei plus“, „Note A 2“, „Note B 2“, „Bestätigen“, „Nächster“, „Letzter“.</p><p><b>Methodik:</b> „Intro“, „Aufgabe eins“, „Unterrichtsführung“, „Kommentar“, „Note 2“, „Aufgabe bestätigen“, „Bestätigen“, „Nächster“.</p><p>„Diktierziel verlassen“ beendet das Kommentieren. Kurze Befehle mit kurzer Pause sprechen. Manuelle Bedienung bleibt jederzeit möglich.</p>',()=>{},'Schließen','other',true);};
};
// Status icons in read-only details and preparation use one consistent outlined check.
const show71=show;
show=function(s){show71(s);if(screen==='setup'&&detailsExam&&!editingDetails)$('title').textContent='Prüfungsdetails';};
if(screen==='setup')setupRender();
