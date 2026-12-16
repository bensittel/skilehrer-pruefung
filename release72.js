'use strict';
// V0.9.72: consolidated training, compact layout and one emergency note per participant.
let speechReturn72='help',practiceKind72='',practiceSerial72=0,layoutFrame72=0;
function startPractice72(kind){
 if(tutorial||resultDraft||editingDetails)return;
 stopMic();if($('modal').open)closeModal();
 practice72=true;practiceKind72=kind;const p=kind==='methodik'?demoMethod928():demoExam();
 p.id=-7200000-(++practiceSerial72);p.current=p.config.first=p.config.last=1;p.config.participantNumbers=[1];p.config.names66={};p.config.ort='Training';p.config.special=false;p.config.motorMode65='sections-plus';p.records={};
 if(kind==='methodik'){p.config.topicPairs936={1:{'Grün':'Erste Pflugkurve(n)','Blau':'Schrägfahren und Seitrutschen'}};p.config.topics={};}
 else{p.config.sectionOrder937='SM';p.config.description=LEVEL1_TASK937;p.config.requirements={'1:tempo':'Gleichbleibend, mittel oder sportlich kontrolliert','2:tempo':'Gleichbleibend, mittel oder sportlich kontrolliert','1:korridor':'S3–S5','2:korridor':'M8–M13','1:kanten':'Situationsangepasst dominante Kant- oder Drehbewegungen erkennbar','1:drehen':'Situationsangepasst dominante Dreh- oder Kantbewegungen erkennbar','1:wechsel':'Belastungsregulation weich, harmonisch und fließend','1:steuerung':'Belastungsregulation weich, harmonisch und fließend'};}
 p.ruleSnapshot={version:rulebook.version,rules:clone(rulebook.rules.filter(r=>r.active))};
 config=p.config;session=null;resultDraft=null;detailsExam=null;editingDetails=false;
 document.documentElement.classList.add('practice72');openExam(p,'eval');
}
function exitPractice72(){
 stopMic();flushSpeechUpdates();practice72=false;practiceKind72='';session=null;resultDraft=null;detailsExam=null;editingDetails=false;document.documentElement.classList.remove('practice72');$('prev').textContent='‹ Letzter';$('next').hidden=false;show('help');
}
function editPracticeName72(){
 if(!practice72||!session)return;
 const n=session.current,name=session.config.names66[n]||{};
 ask('Name (optional)','<label>Vorname<input id="practiceFirst72" value="'+esc(name.first||'')+'"></label><label>Nachname<input id="practiceLast72" value="'+esc(name.last||'')+'"></label>',()=>{session.config.names66[n]={first:$('practiceFirst72').value.trim().slice(0,100),last:$('practiceLast72').value.trim().slice(0,100)};render();},'Übernehmen','other',true);
}
function practiceHeader72(){
 if(screen!=='eval')return;
 if(practice72)$('home').setAttribute('aria-label','Zurück zum Training');
 if(!practice72){$('prev').textContent='‹ Letzter';$('next').hidden=false;return;}
 const name=$('namesHeader66'),n=session.config.names66[session.current]||{},text=[n.first,n.last].filter(Boolean).join(' ');
 name.hidden=false;name.innerHTML='<button class="practiceName72" type="button" aria-label="Name bearbeiten">'+esc(text||'Name +')+'</button><small>Training</small>';
 name.querySelector('button').onclick=editPracticeName72;
 $('prev').textContent='Zurücksetzen';$('next').hidden=true;
}
const oldMove72=move;move=function(d){if(practice72){toast('Übungsnotenblatt · über Zurücksetzen erneut üben');return;}return oldMove72(d);};
const prev72=$('prev').onclick;$('prev').onclick=()=>{if(!practice72){if(prev72)prev72();else move(-1);return;}ask('Übungsnotenblatt zurücksetzen?','Name, Bewertungen und Notizen dieses Trainings werden gelöscht.',()=>{closeModal();startPractice72(practiceKind72);},'Zurücksetzen');};
function openSpeechTest72(){
 if(screen==='speech72')return;
 if(resultDraft||editingDetails){toast('Bitte Bearbeitung zuerst abschließen.');return;}
 speechReturn72=screen;stopMic();show('speech72');if(screen==='speech72'){if(window.NotenblattSpeech72)window.NotenblattSpeech72.render();else $('speechTest72').textContent='App-Aktualisierung unvollständig. Bitte online neu laden.';}
}
const home72=$('home').onclick;$('home').onclick=()=>{
 if(screen==='speech72'){const dest=speechReturn72;window.NotenblattSpeech72?.stop(false);show(dest);return;}
 if(practice72){if(resultDraft){toast('Bitte Bearbeitung zuerst abschließen.');return;}exitPractice72();return;}
 home72();
};
const theme72=$('theme').onclick;$('theme').onclick=()=>{
 if(screen==='speech72'){window.NotenblattSpeech72?.technical();return;}
 theme72();
};
const oldShow72=show;show=function(s){
 if(practice72&&s==='list'){toast('Training wird nicht in einer Prüfung gespeichert.');return;}
 if(screen==='speech72'&&s!=='speech72'){window.NotenblattSpeech72?.stop(false);applyTheme67(prefs.theme67);$('theme').setAttribute('aria-label','Design wechseln');}
 oldShow72(s);
 if(screen!=='eval'&&screen!=='speech72'&&$('theme').getAttribute('aria-label')==='Notenblatt-Menü'){applyTheme67(prefs.theme67);$('theme').setAttribute('aria-label','Design wechseln');}
 if(screen==='speech72'){$('theme').textContent='⋯';$('theme').setAttribute('aria-label','Technische Diagnose');$('home').setAttribute('aria-label','Zurück');}
 if(screen==='eval')practiceHeader72();
};
// One pen icon; no persistent microphone lock or grade reference.
inkMarkers961=function(){
 if(!session)return;const all=inkEntries961(),list=$('inkList961');list.hidden=!all.length;list.textContent='Handschrift ('+all.length+')';
 if(screen==='list'){for(const tr of $('listrows').querySelectorAll('tr[data-n]:not(.lpTopicRow931)')){const note=all.find(e=>e.target.n===Number(tr.dataset.n));if(!note||tr.querySelector('.inkParticipant72'))continue;const b=document.createElement('button');b.type='button';b.className='inkParticipant72';b.innerHTML=inkIcon962;b.setAttribute('aria-label','Offene Handschriftnotiz');b.onclick=e=>{e.stopPropagation();inkOpen961(note.target,true);};tr.cells[0].append(b);}return;}
 if(screen!=='eval')return;
 for(const b of $('sheet').querySelectorAll('button.general[data-action="general"], .assessment button.lpShared930')){
  const t=inkTarget961(b);if(!t)continue;const note=inkFind961(t),parent=b.parentElement;
  let icon=parent.querySelector(':scope > .inkButton72');b.classList.add('inkField72');parent.classList.add('inkHost72');
  if(!icon){icon=document.createElement('button');icon.type='button';icon.className='inkButton72';icon.innerHTML=inkIcon962;parent.append(icon);}
  icon.hidden=rec().absent||(!canEdit(rec())&&!note);icon.classList.toggle('hasInk72',!!note);icon.setAttribute('aria-label',note?'Handschriftliche Notiz öffnen':'Handschriftliche Notiz hinzufügen');
  icon.onclick=e=>{e.preventDefault();e.stopPropagation();if(rec().absent||!canEdit(rec())&&!note)return;inkOpen961(t,!canEdit(rec())&&!!note);};
 }
};
const inkOpen72=inkOpen961;inkOpen961=function(t,transfer=false){
 if(!inkRecord961(t))return;inkOpen72(t,transfer);
 if(inkDialog961.open){if(inkResume961)inkResume961.active=false;resetContext();$('inkHint72').hidden=!!transfer;}
};
const inkList72=inkShowList961;inkShowList961=function(){inkList72();$('inkHint72').hidden=true;};$('inkList961').onclick=inkShowList961;
const inkTransfer72=inkTransferOpen961;inkTransferOpen961=function(){inkTransfer72();$('inkHint72').hidden=true;};$('inkOpenTransfer961').onclick=inkTransferOpen961;
// When content does not fit, shrink only the general comment; first reset to its normal height to measure.
function fitGeneral72(){
 cancelAnimationFrame(layoutFrame72);layoutFrame72=requestAnimationFrame(()=>{
  const sheet=$('sheet'),plus=sheet.querySelector(':scope > .plus68');if(screen!=='eval'||!plus)return;
  plus.style.setProperty('--general72','60px');
  // Force layout at normal size, then use the measured overflow, not a phone model or width.
  const overflow=Math.max(0,sheet.scrollHeight-sheet.clientHeight);
  if(overflow>1)plus.style.setProperty('--general72',Math.max(30,60-Math.ceil(overflow))+'px');
 });
}
const r72=render;render=function(){r72();if(screen==='eval'){practiceHeader72();fitGeneral72();}if(screen==='list')inkMarkers961();};
const lp72=renderLP;renderLP=function(){lp72();practiceHeader72();};
const list72=renderList;renderList=function(){list72();inkMarkers961();};
window.addEventListener('resize',fitGeneral72);window.visualViewport?.addEventListener('resize',fitGeneral72);
// Keep alternative assessment modes accessible in preparation, but collapse their controls initially.
const modeWrap72=$('motorMode65Wrap'), modeSummary72=document.createElement('button');modeSummary72.type='button';modeSummary72.className='modeSummary72';modeSummary72.hidden=true;modeWrap72.before(modeSummary72);
let modeOpen72=false,modeConfig72=null;
modeSummary72.onclick=()=>{modeOpen72=!modeOpen72;setupRender();};
const setup72=setupRender;setupRender=function(){
 setup72();const visible=screen==='setup'&&prepTab938==='data'&&config.discipline==='technik';
 if(modeConfig72!==config){modeConfig72=config;modeOpen72=false;}
 modeSummary72.hidden=!visible;modeWrap72.hidden=!visible||!modeOpen72;
 if(visible){const name=$('motorMode65').selectedOptions[0]?.textContent||'Abschnittsbezogen Plus';modeSummary72.textContent='Bewertungsmodus · '+name+' '+(modeOpen72?'⌃':'⌄');modeSummary72.setAttribute('aria-expanded',String(modeOpen72));}
};
if(screen==='setup')setupRender();if(screen==='management')renderManagement();
