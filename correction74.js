'use strict';
// V0.9.74 TEST: gesture, dictation and participant-scoped corrections.
// Deletion and delayed recognizer results share the *visible* comment-field identity.
const deleted74=new WeakMap();
function visibleMotorId74(c,d){
 if(d.id==='general')return 'general';
 if(d.id.startsWith('section:')||d.id.startsWith('group:'))return d.id;
 if(sectionPlus68(c))return 'section:'+d.section+'-'+(taskCriterion(d.key)?'task':'move');
 if(sectionMode65(c))return 'section:'+d.section;
 if(mixed(c))return 'group:'+groupFor930(d.key);
 return d.id;
}
function fieldKey74(t){return t.kind==='lp'?'lp:'+t.view+':'+(t.point??''):'motor:'+t.id;}
function fieldContext74(c){
 if(!c||!c.record956||!session)return null;
 if(c.lp956){if(c.lpTarget==='title'||c.lpView==='topic')return null;return fieldKey74({kind:'lp',view:c.lpView,point:c.lpView==='points'?c.lpId:null});}
 return c.target?.id?fieldKey74({kind:'motor',id:visibleMotorId74(session.config,c.target)}):null;
}
function isDeleted74(c){
 const k=fieldContext74(c),epoch=k&&deleted74.get(c?.record956)?.get(k);
 return typeof epoch==='number'&&Number(c.epoch)<=epoch;
}
function targetObject74(r,t){return t.view==='intro'?r.lp?.intro:t.view==='assessment'?r.lp?.assessment:r.lp?.points?.find(x=>x.id===t.point);}
function eraseComment74(r,c,t){
 if(t.kind==='lp'){const o=targetObject74(r,t);if(!o||(['intro','points'].includes(t.view)&&o.done))return false;o.comment='';o.comments={};return true;}
 const id=t.id;
 if(id==='general'){r.general='';r.generalFree65='';r.generalRefs65={};return true;}
 if(id.startsWith('section:')){
  const area=id.slice(8),[sec,kind]=area.split('-');
  if(r.sectionComments65)delete r.sectionComments65[area];
  for(const k of keys(c))if((!kind||taskCriterion(k)===(kind==='task'))&&r.cells[sec+':'+k])r.cells[sec+':'+k].comment='';
  return true;
 }
 if(id.startsWith('group:')){const i=Number(id.slice(6));if(r.groupComments930)delete r.groupComments930[i];
  for(const [sec,k] of groupSlots930(c,i))if(r.cells[sec+':'+k])r.cells[sec+':'+k].comment='';return true;}
 if(r.cells[id])r.cells[id].comment='';return true;
}
let tap74=null;
function validGesture74(t,r,draft){return screen==='eval'&&session?.id===t.exam&&session.current===t.n&&resultDraft===draft&&rec()===r&&canEdit(r)&&!r.absent&&!$('modal').open;}
function deleteDialog74(t,r,draft){
 if(!validGesture74(t,r,draft))return;
 const was=engine.active, cutoff=dictationEpoch;
 // Close recognition boundary before showing the confirmation. The capture stays warm.
 ask('Kommentar löschen?','Nur der Kommentar dieses Feldes wird gelöscht. Bewertungen, Noten und handschriftliche Notizen bleiben erhalten.',()=>{
  if(screen!=='eval'||session?.id!==t.exam||session.current!==t.n||resultDraft!==draft||rec()!==r||!canEdit(r)||r.absent)return;
  const before=clone(r);if(!eraseComment74(r,session.config,t))return;
  if(!save()){for(const k of Object.keys(r))delete r[k];Object.assign(r,before);toast('Kommentar konnte nicht gelöscht werden');return;}
  let map=deleted74.get(r);if(!map)deleted74.set(r,map=new Map());map.set(fieldKey74(t),cutoff);
  // Discard interim results and unresolved fragments explicitly belonging to the deleted field.
  for(const [id,s] of hybrid956.previews)if(isDeleted74(s.ctx))hybrid956.previews.delete(id);
  const old=hybrid956.pending.length;
  hybrid956.pending=hybrid956.pending.filter(s=>!(s.exam===t.exam&&s.participant===t.n&&s.candidates?.length&&s.candidates.every(x=>fieldContext74({...x,record956:r})===fieldKey74(t))));
  if(old!==hybrid956.pending.length)persistPending956();
  resetContext();lpTarget='';target956();render();toast('Kommentar gelöscht');
 },'Löschen');
 $('okModal').classList.add('delete-confirm');
 if(session.config.discipline==='lehrprobe')lpTarget='';
 target956();
 $('modal').addEventListener('close',()=>{if(was&&micAllowed74()&&!engine.active)startMic(true);if(screen==='eval')render();},{once:true});
}
inkTap961=function(b,single){
 const t=inkTarget961(b);if(!t||!session||!canEdit(rec())||rec().absent||b.disabled)return;
 const r=rec(),draft=resultDraft,k=fieldKey74(t),now=performance.now();
 if(tap74&&tap74.r===r&&tap74.draft===draft&&tap74.key===k&&now-tap74.at<=340&&tap74.epoch===dictationEpoch){
  clearTimeout(tap74.timer);tap74=null;deleteDialog74(t,r,draft);return;
 }
 if(tap74?.timer){clearTimeout(tap74.timer);tap74=null;}
 // Normal hybrid input is immediate; only handwriting opening waits for a second tap.
 if(mode951()==='ink'){
  const p={r,draft,key:k,at:now,epoch:dictationEpoch,timer:null};tap74=p;
  p.timer=setTimeout(()=>{if(tap74===p){tap74=null;if(validGesture74(t,r,draft))openSheet73(t);}},340);
 }else{single();tap74={r,draft,key:k,at:now,epoch:dictationEpoch};}
};
// Ink mode still supports the same deletion gesture and a deliberate long tap to keyboard.
let inkPress74=null;
document.addEventListener('pointerdown',e=>{
 const b=inkField73(e);if(mode951()!=='ink'||!b||b.disabled||!e.isPrimary||e.button!==0)return;
 e.stopPropagation();inkPress74={b,id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now()};
},true);
document.addEventListener('pointercancel',()=>inkPress74=null,true);
document.addEventListener('pointerup',e=>{
 const p=inkPress74;inkPress74=null;if(!p||p.id!==e.pointerId||mode951()!=='ink')return;
 e.stopPropagation();if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>10||!p.b.isConnected)return;
 if(performance.now()-p.at>=500){if(tap74?.timer)clearTimeout(tap74.timer);tap74=null;
  const t=inkTarget961(p.b);if(!t)return;
  if(t.kind==='lp')lpCommentTap951(t.view,true);else keyboard951(()=>t.id==='general'?editGeneral():editCell(t.id));
 }else inkTap961(p.b,()=>{});
},true);
document.addEventListener('click',e=>{if(mode951()==='ink'&&inkField73(e)){e.preventDefault();e.stopImmediatePropagation();}},true);
// Invalidate pending context for a deleted field, and ignore speech without a target.
const recoverBase74=recover956;
recover956=function(s,reason){if(isDeleted74(s.ctx)||(!s.ctx?.valid956&&!s.candidates?.some(c=>c?.valid956)))return;return recoverBase74(s,reason);};
const commitBase74=commit956;
commit956=function(s){
 const c=s.ctx;if(isDeleted74(c))return true;
 if(!c?.valid956)return true;
 // An unequivocal late result belongs to the original participant, never to the new one.
 if(session&&screen==='eval'&&session.id===c.exam&&session.current!==c.participant&&tutorial===c.tutorial&&!c.draft&&!resultDraft&&!session.ended){
  const r=session.records[c.participant],t=s.m10?s.text.trim():correctWords919(s.text.trim());
  if(!r||r!==c.record956||r.confirmed||r.absent||!t)return recover956(s,'Ursprünglicher Teilnehmer nicht mehr bearbeitbar'),false;
  const before=clone(r),join=(a,b)=>[a,b].filter(Boolean).join('; ');
  if(c.lp956){
   if(c.lpView==='topic')r.topic=t;
   else{const o=targetObject74(r,{view:c.lpView,point:c.lpId});if(!o||o!==c.lpObject955)return recover956(s,'Ursprüngliche Aufgabe nicht mehr vorhanden'),false;
    if(c.lpTarget==='title')o.title=[o.title,t].filter(Boolean).join(' ');
    else if(c.lpTarget==='comment')o.comment=join(o.comment,t);
    else if(c.lpTarget?.startsWith('criterion:')){o.comments??={};const k=c.lpTarget.slice(10);o.comments[k]=join(o.comments[k],t);}
    else return false;if(!['intro','points'].includes(c.lpView))o.done=false;}
  }else{
   const d=c.target;if(!d?.id)return false;
   if(d.id==='general'){if(sectionMode65(session.config)&&!sectionPlus68(session.config))appendGeneral65(r,t,d.hour);else r.general=join(normalizeGeneral950(r.general),d.hour?clockRef961(d.hour)+': '+t:t)+';';}
   else if(d.id.startsWith('group:')){r.groupComments930??={};const i=d.id.slice(6);r.groupComments930[i]=join(r.groupComments930[i],t);}
   else if(d.id.startsWith('section:')){r.sectionComments65??={};const i=d.id.slice(8);r.sectionComments65[i]=join(r.sectionComments65[i],(sectionPlus68(session.config)?reference68(d):'')+t);}
   else if(d.key){r.cells[d.id]??={grade:null,auto:false,comment:''};r.cells[d.id].comment=join(r.cells[d.id].comment,(sectionPlus68(session.config)?reference68(d):'')+t);}
   else return false;
  }
  if(!save()){for(const k of Object.keys(r))delete r[k];Object.assign(r,before);recover956(s,'Speichern fehlgeschlagen');return false;}return true;
 }
 return commitBase74(s);
};
// Merge old repeated notes with identical source identity, keeping every stroke and first tag order.
function mergeNoteBlocks74(list){
 const result=[],byKey=new Map();
 for(const entry of list){
  const k=source73(entry.target),existing=byKey.get(k);
  if(!existing){byKey.set(k,entry);result.push(entry);continue;}
  const oldH=height73(existing),incomingH=height73(entry),offset=Math.max(100,Math.ceil((maxY73(existing)+70)/100)*100);
  resize73(existing,offset+incomingH);
  for(const stroke of entry.strokes){const st=clone(stroke);for(const p of st.p)p[1]=(offset+p[1]*incomingH)/height73(existing);existing.strokes.push(st);}
 }
 return result;
}
// Leave level catalogue unchanged. Existing saved exam snapshots are not migrated.
const marker74=inkMarkers961;
inkMarkers961=function(){
 marker74();
 if(screen!=='eval'||!session)return;
 if(practice72)$('attendanceStatus').setAttribute('aria-label','Training T');
};


// V0.9.76 development: hybrid dictation during isolated result correction.
let savingDraft76=null,editSerial76=0;
const discardedDraft76=new WeakSet();
const baseRecover76=recover956,baseCommit76=commit956,baseSimple76=simple956,baseRestore76=restore956;
simple956=function(c){
 const v=baseSimple76(c);
 if(v&&c.draft)v.editId76=c.draft.editId76;
 return v;
};
restore956=function(d){
 // A recovered draft utterance may never attach to a later correction.
 if(d?.draft&&(!resultDraft||!d.editId76||resultDraft.editId76!==d.editId76))return null;
 return baseRestore76(d);
};
recover956=function(s,reason){
 if(s.ctx?.draft&&discardedDraft76.has(s.ctx.draft))return;
 return baseRecover76(s,reason);
};
commit956=function(s){
 if(s.ctx?.draft&&discardedDraft76.has(s.ctx.draft))return true;
 return baseCommit76(s);
};
function editBusy76(d,busy){
 if(busy){
  savingDraft76=d;
  $('sheet').inert=true;
  $('saveResult').disabled=true;
  $('editBanner').textContent='Diktat wird abgeschlossen …';
 }else if(savingDraft76===d){
  savingDraft76=null;
  $('sheet').inert=false;
  $('saveResult').disabled=false;
  $('editBanner').textContent='Editiermodus · Änderungen erst nach Speichern wirksam';
 }
}
const startMicBase76=startMic;
startMic=function(force=false){
 if(savingDraft76)return false;
 if(resultDraft&&mode951()!=='ink'&&prefs.micManualOff74&&ctx956()?.valid956){
  toast('Mikrofon ausgeschaltet – Mikrofon antippen');
 }
 return startMicBase76(force);
};
// The original is never unlocked or changed. Starting a correction opens a fresh
// mutable copy, without carrying forward a target from the confirmed evaluation.
startResultEdit=function(){
 if(!session||session.ended||resultDraft||screen!=='eval')return;
 const original=storedRecord();
 if(!original.confirmed||original.absent)return;
 stopMic();
 lpTarget='';
 resetContext();
 const record=clone(original);
 record.confirmed=false;
 resultDraft={record,participant:session.current,exam:session.id,editId76:Date.now()+'-'+(++editSerial76)+'-'+Math.random().toString(36).slice(2)};
 if(session.config.discipline==='lehrprobe'){lpView='assessment';lpFinalOpen=true;}
 target956();
 render();
};
const finishMotorBase76=finishResultEdit,finishLPBase76=lpCommit,cancelBase76=cancelResultEdit;
async function saveDraft76(d){
 if(!d||resultDraft!==d||savingDraft76)return false;
 editBusy76(d,true);
 try{
  // Wait for final recognition while rec() still refers to this exact draft.
  const before=new Set(hybrid956.pending.map(x=>x.id));
  const ok=await window.notenblattFlushEdit76(d);
  const unresolved=hybrid956.pending.some(x=>!before.has(x.id)&&x.candidates?.some(c=>c.editId76===d.editId76));
  if(resultDraft!==d||discardedDraft76.has(d))return false;
  if(!ok||unresolved){toast('Diktat nicht abgeschlossen – bitte offene Diktate prüfen und erneut speichern.');return false;}
  // Let validation see the final comments; it may require a section re-confirmation.
  return session.config.discipline==='lehrprobe'?finishLPBase76():finishMotorBase76();
 }catch(e){
  if(resultDraft===d)toast('Diktat konnte nicht abgeschlossen werden – bitte erneut speichern.');
  return false;
 }finally{editBusy76(d,false);if(resultDraft===d)render();}
}
finishResultEdit=function(){
 if(!resultDraft||savingDraft76)return false;
 void saveDraft76(resultDraft);
 return true;
};
lpCommit=function(){return resultDraft?finishResultEdit():finishLPBase76();};
cancelResultEdit=function(){
 const d=resultDraft;if(!d)return;
 discardedDraft76.add(d);
 stopMic();
 const count=hybrid956.pending.length;
 hybrid956.pending=hybrid956.pending.filter(x=>!x.candidates?.some(c=>c.editId76===d.editId76));
 if(count!==hybrid956.pending.length)persistPending956();
 for(const [id,p] of hybrid956.previews)if(p.ctx?.draft===d)hybrid956.previews.delete(id);
 editBusy76(d,false);
 cancelBase76();target956();schedulePreview960();
};
$('editResult').onclick=startResultEdit;
$('cancelResult').onclick=cancelResultEdit;
$('saveResult').onclick=finishResultEdit;
// During finalization the save and editing controls are frozen, but Cancel stays usable.
function freezeEditGesture76(e){
 if(!savingDraft76||!e.target.closest('#sheet,#mic,#theme,#saveResult,#attendanceStatus'))return;
 e.preventDefault();e.stopImmediatePropagation();
}
for(const type of ['pointerdown','pointerup','click','keydown'])document.addEventListener(type,freezeEditGesture76,true);

// V0.9.77: respect an explicit title replacement even if an old result arrives late.
const titleCommitBase77=commit956,titleRecoverBase77=recover956;
commit956=function(s){if(supersededTitle77(s.ctx))return true;return titleCommitBase77(s);};
recover956=function(s,reason){if(supersededTitle77(s.ctx))return;return titleRecoverBase77(s,reason);};
// V0.9.77: only scroll on assessment opening (including correction) or when a previously hidden confirmation appears.
const renderAssessmentBase77=renderLP;
let assessmentScroll77=null;
renderLP=function(){
 const result=renderAssessmentBase77();
 if(screen!=='eval'||session?.config.discipline!=='lehrprobe'){assessmentScroll77=null;return result;}
 const card=$('lpFinalCard'),open=!!card?.classList.contains('lp-active929'),confirm=!!card?.querySelector('[data-lp-action="confirm:assessment"]');
 const key=JSON.stringify([session.id,session.current,resultDraft?.editId76??null]);
 const previous=assessmentScroll77;
 assessmentScroll77={key,open,confirm};
 if(open&&(!previous||previous.key!==key||!previous.open||(!previous.confirm&&confirm)))scrollAssessment77();
 return result;
};
const assessmentShowBase77=show;
show=function(next){if(next!=='eval'||screen!=='eval')assessmentScroll77=null;return assessmentShowBase77(next);};
