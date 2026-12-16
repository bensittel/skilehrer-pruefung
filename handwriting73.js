'use strict';
// RC1: shared, chronological handwriting sheet, each block retains exact source for transfer.
const oldInkKey73=inkKey961;
inkKey961=function(t){const base=oldInkKey73(t);return t.seq73==null?base:base+'#'+t.seq73;};
const oldInkAppend73=inkAppend961;
inkAppend961=function(r,t,text){
 if(t.kind==='motor'&&t.id.startsWith('section:')){r.sectionComments65??={};const a=t.id.slice(8);r.sectionComments65[a]=inkJoin961(r.sectionComments65[a],text);return;}
 return oldInkAppend73(r,t,text);
};
inkTarget961=function(b){
 if(!session||screen!=='eval'||!b)return null;
 const t={exam:session.id,n:session.current,tutorial:!!tutorial};
 if(b.matches('[data-lp-action="target:comment"]')){
  const entry=b.closest('[data-entry929]')?.dataset.entry929,view=lpScope(b),p=view==='points'?lpData().points.find(x=>x.id===Number(entry)):null;
  if(view==='points'&&!p)return null;
  return {...t,kind:'lp',view,point:p?.id??null,criterion:null,title:view==='intro'?'Intro':view==='assessment'?'Unterrichtsführung':(p.variation?'Variation: ':'Aufgabe: ')+(p.title||'Ohne Titel')};
 }
 if(b.matches('button.general[data-action="general"]'))return {...t,kind:'motor',id:'general',hour:null,title:'Allgemeiner Kommentar'};
 if(b.matches('button.comment[data-cell]')){
  const id=b.dataset.cell;if(!id)return null;
  let title=b.getAttribute('aria-label')||'Kommentar';
  if(id.startsWith('section:')){const a=id.slice(8);title='Abschnitt '+a.replace('-task',' · Tempo/Korridor').replace('-move',' · Bewegungen');}
  else if(id.startsWith('group:'))title=groups(session.config)[Number(id.slice(6))]?.[0]||title;
  return {...t,kind:'motor',id,hour:null,title};
 }
 return null;
};
const origLabel73=inkLabel961;
inkLabel961=function(t,p=session){return t.seq73!=null?'Teilnehmer '+t.n+' · '+t.title:origLabel73(t,p);};
function source73(t){return oldInkKey73(t);}
function height73(entry){return Math.max(100,Math.ceil(1000/(entry.aspect||4)));} 
function maxY73(e){const h=height73(e);let y=0;for(const stroke of e.strokes)for(const p of stroke.p)y=Math.max(y,p[1]*h);return y;}
function resize73(e,h){const prev=height73(e);if(h===prev)return;for(const st of e.strokes)for(const p of st.p)p[1]=p[1]*prev/h;e.aspect=1000/h;}
const note73=document.createElement('dialog');note73.id='note73';note73.innerHTML='<header><strong id="noteTitle73"></strong><button id="noteClose73" aria-label="Schließen" type="button">×</button></header><p class="noteHint73">Nur für den Notfall. Notizen später als Text ins entsprechende Kommentarfeld übertragen.</p><div class="noteBody73"><div id="noteScroll73"><div id="notePaper73"></div></div><div id="noteRail73" role="scrollbar" tabindex="0" aria-label="Notizblatt scrollen" aria-controls="noteScroll73" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="noteThumb73"></div></div></div><div id="noteError73" role="status" hidden></div><footer><button id="noteUndo73" type="button" aria-label="Rückgängig">↶</button><button id="noteRedo73" type="button" aria-label="Wiederholen">↷</button><button id="noteErase73" type="button" aria-label="Radierer" aria-pressed="false"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 13 9-9a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-7 7H9l-6-4a2 2 0 0 1 0-3Z"/><path d="m7 9 9 9M9 20h12"/></svg></button><button id="noteTransfer73" type="button" aria-label="Notizen als Text übertragen">Übertragen</button><button id="noteDone73" type="button" class="primary">Speichern</button></footer>';
document.body.append(note73);
const baseInkLock73=inkLocked962;inkLocked962=function(){return baseInkLock73()||note73.open;};
let sheet73=null,undo73=[],redo73=[],eraser73=false,gesture73=null;
const paper73=$('notePaper73'),scroll73=$('noteScroll73');
function pageHeight73(){return Math.max(350,Math.round(scroll73.clientHeight*1000/Math.max(1,paper73.clientWidth)));}
function blocks73(r){return Object.values(r?.ink961||{});}
function newBlock73(t,h){return {target:{...t,seq73:Date.now()+'-'+Math.random().toString(36).slice(2,8)},strokes:[],aspect:1000/h};}
function persistSheet73(){
 if(!sheet73)return true;
 const {target,blocks}=sheet73;
 const ok=inkPersist961(target,r=>{r.ink961={};for(const e of blocks.filter(x=>x.strokes.length))r.ink961[inkKey961(e.target)]=clone(e);});
 $('noteError73').hidden=ok;$('noteError73').textContent=ok?'':'Speichern fehlgeschlagen – Notiz bleibt geöffnet.';
 return ok;
}
function drawBlock73(svg,e){
 const h=height73(e);svg.setAttribute('viewBox','0 0 1000 '+h);svg.style.aspectRatio='1000 / '+h;svg.replaceChildren();
 const ns='http://www.w3.org/2000/svg';
 for(const st of e.strokes){if(!st.p.length)continue;
 const node=document.createElementNS(ns,st.p.length===1?'circle':'path');if(st.p.length===1){node.setAttribute('cx',st.p[0][0]*1000);node.setAttribute('cy',st.p[0][1]*h);node.setAttribute('r',3.6);node.setAttribute('fill','#17344e');}else{node.setAttribute('d',st.p.map((p,i)=>(i?'L':'M')+p[0]*1000+' '+p[1]*h).join(' '));node.setAttribute('fill','none');node.setAttribute('stroke','#17344e');node.setAttribute('stroke-width','7');node.setAttribute('stroke-linecap','round');node.setAttribute('stroke-linejoin','round');}svg.append(node);}
}
function paintSheet73(bottom=false){
 if(!sheet73)return;const pos=scroll73.scrollTop;paper73.replaceChildren();
 sheet73.blocks.forEach((e,i)=>{
  const div=document.createElement('section'),tag=document.createElement('div'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  tag.className='noteTag73';tag.textContent=e.target.title||inkLabel961(e.target).split(' · ').slice(1).join(' · ');
  svg.classList.add('noteDraw73');svg.dataset.idx=i;svg.setAttribute('aria-label',tag.textContent+' Schreibfläche');drawBlock73(svg,e);div.append(tag,svg);paper73.append(div);
 });
 scroll73.scrollTop=bottom?Math.max(0,scroll73.scrollHeight-scroll73.clientHeight):pos;thumb73();
}
function thumb73(){const rail=$('noteRail73'),t=$('noteThumb73'),max=scroll73.scrollHeight-scroll73.clientHeight,h=rail.clientHeight;
 const th=Math.min(h,Math.max(32,h*scroll73.clientHeight/Math.max(1,scroll73.scrollHeight)));t.style.height=th+'px';t.style.top=(max>0?(h-th)*scroll73.scrollTop/max:0)+'px';rail.setAttribute('aria-valuenow',String(max>0?Math.round(100*scroll73.scrollTop/max):0));}
scroll73.addEventListener('scroll',thumb73);
function openSheet73(t){
 if(!canEdit(rec())||rec().absent)return;
 stopMic();resetContext();resumeMicForeground960=null;
 const r=inkRecord961(t);if(!r)return;
 sheet73={target:t,blocks:clone(blocks73(r))};undo73=[];redo73=[];eraser73=false;$('noteErase73').setAttribute('aria-pressed','false');
 $('noteTitle73').textContent='Notizen · '+(practice72?'Training T':'Start-Nr. '+numberLabel(t.n));$('noteError73').hidden=true;note73.showModal();
 const last=sheet73.blocks.at(-1),h=pageHeight73();
 for(const b of sheet73.blocks){if(b!==last||source73(last.target)!==source73(t))resize73(b,Math.max(100,Math.ceil((maxY73(b)+100)/100)*100));}
 if(last&&source73(last.target)===source73(t))resize73(last,Math.max(height73(last),Math.ceil(maxY73(last)+h)));
 else sheet73.blocks.push(newBlock73(t,h));
 paintSheet73();const active=paper73.lastElementChild;scroll73.scrollTop=Math.max(0,active.offsetTop-scroll73.offsetTop+Math.max(0,maxY73(sheet73.blocks.at(-1))/1000*paper73.clientWidth-70));thumb73();
}
function snapshot73(){undo73.push(clone(sheet73.blocks));if(undo73.length>30)undo73.shift();redo73=[];}
function pointer73(ev,svg,e){const r=svg.getBoundingClientRect();return [Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height))];}
function write73(ev){const g=gesture73;if(!g||ev.pointerId!==g.id)return;const e=sheet73.blocks[g.i],p=pointer73(ev,g.svg,e);
 if(eraser73)e.strokes=e.strokes.filter(s=>!s.p.some(q=>Math.hypot((q[0]-p[0])*1000,(q[1]-p[1])*height73(e))<35));else if(g.stroke.p.length<10000)g.stroke.p.push(p);
 drawBlock73(g.svg,e);
}
paper73.addEventListener('pointerdown',ev=>{const svg=ev.target.closest('.noteDraw73');if(!svg||!ev.isPrimary||ev.button!==0||!sheet73)return;ev.preventDefault();snapshot73();const i=Number(svg.dataset.idx),e=sheet73.blocks[i],p=pointer73(ev,svg,e);gesture73={id:ev.pointerId,svg,i,stroke:null};svg.setPointerCapture(ev.pointerId);if(!eraser73){gesture73.stroke={p:[]};e.strokes.push(gesture73.stroke);}write73(ev);});
paper73.addEventListener('pointermove',ev=>{if(gesture73){const points=ev.getCoalescedEvents?.();for(const p of points?.length?points:[ev])write73(p);}});
function finish73(ev){if(!gesture73||ev&&ev.pointerId!==gesture73.id)return;const g=gesture73;gesture73=null;const e=sheet73.blocks[g.i];if(g.i===sheet73.blocks.length-1&&maxY73(e)>height73(e)-160){resize73(e,height73(e)+Math.max(350,pageHeight73()/2));drawBlock73(g.svg,e);}persistSheet73();thumb73();}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])paper73.addEventListener(ev,finish73);
$('noteUndo73').onclick=()=>{if(!sheet73||!undo73.length)return;redo73.push(clone(sheet73.blocks));sheet73.blocks=undo73.pop();paintSheet73();persistSheet73();};
$('noteRedo73').onclick=()=>{if(!sheet73||!redo73.length)return;undo73.push(clone(sheet73.blocks));sheet73.blocks=redo73.pop();paintSheet73();persistSheet73();};
$('noteErase73').onclick=()=>{eraser73=!eraser73;$('noteErase73').setAttribute('aria-pressed',String(eraser73));};
function closeSheet73(){finish73();if(!persistSheet73())return false;note73.close();return true;}
$('noteTransfer73').onclick=()=>{const n=sheet73?.target.n;if(closeSheet73())showTransferList73(n);};
$('noteClose73').onclick=$('noteDone73').onclick=closeSheet73;
note73.addEventListener('cancel',e=>{e.preventDefault();closeSheet73();});
note73.addEventListener('close',()=>{sheet73=null;render();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sheet73){finish73();persistSheet73();}});
window.addEventListener('pagehide',()=>{if(sheet73){finish73();persistSheet73();}});
let scrollDrag73=null;
const rail73=$('noteRail73');function jumpRail73(e){const r=rail73.getBoundingClientRect(),th=$('noteThumb73').offsetHeight,max=scroll73.scrollHeight-scroll73.clientHeight;scroll73.scrollTop=Math.max(0,Math.min(1,(e.clientY-r.top-th/2)/Math.max(1,r.height-th)))*max;}
rail73.addEventListener('pointerdown',e=>{e.preventDefault();scrollDrag73=e.pointerId;rail73.setPointerCapture(e.pointerId);jumpRail73(e);});rail73.addEventListener('pointermove',e=>{if(scrollDrag73===e.pointerId)jumpRail73(e);});for(const ev of ['pointerup','pointercancel','lostpointercapture'])rail73.addEventListener(ev,()=>scrollDrag73=null);
rail73.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){e.preventDefault();scroll73.scrollTop+=(e.key.endsWith('Down')?1:-1)*(/Page/.test(e.key)?scroll73.clientHeight:50);}});
function inkField73(e){return e.target.closest('#sheet button.comment[data-cell],#sheet button.general[data-action="general"],#sheet [data-lp-action="target:comment"]');}
document.addEventListener('pointerdown',e=>{if(mode951()==='ink'&&inkField73(e))e.stopPropagation();},true);
document.addEventListener('click',e=>{
 const warning=e.target.closest('.pointLabel952');if(warning?.querySelector('.warn73')){e.preventDefault();e.stopImmediatePropagation();ask('Plausibilitätsprüfung','Anforderungsniveau und Bewertung der Aufgabenwahl stimmen möglicherweise nicht überein.',()=>{},'OK','other',true);return;}
 if(mode951()!=='ink')return;const b=inkField73(e),t=b&&inkTarget961(b);if(!t||b.disabled)return;e.preventDefault();e.stopImmediatePropagation();openSheet73(t);
},true);
const originalTransferList73=inkShowList961;
function showTransferList73(n=null){
 originalTransferList73();
 if(n==null)return;
 const root=$('inkListBody961'),entries=inkEntries961().filter(e=>e.target.n===n);
 root.replaceChildren();
 for(const entry of entries){const b=document.createElement('button');b.type='button';b.textContent='✎ '+inkLabel961(entry.target);b.onclick=()=>inkOpen961(entry.target,true);root.append(b);}
 if(!entries.length)root.textContent='Keine handschriftlichen Notizen vorhanden.';
}
inkMarkers961=function(){
 if(!session)return;const all=inkEntries961(),list=$('inkList961');list.hidden=!all.length;list.textContent='Handschrift ('+all.length+')';
 if(screen==='list'){for(const tr of $('listrows').querySelectorAll('tr[data-n]:not(.lpTopicRow931)')){const n=Number(tr.dataset.n),notes=all.filter(e=>e.target.n===n);if(!notes.length||tr.querySelector('.inkParticipant72'))continue;const b=document.createElement('button');b.type='button';b.className='inkParticipant72';b.innerHTML=inkIcon962;b.setAttribute('aria-label','Offene Handschriftnotizen');b.onclick=e=>{e.stopPropagation();showTransferList73(n);};tr.cells[0].append(b);}return;}
 if(screen!=='eval')return;
 const ink=mode951()==='ink';document.documentElement.classList.toggle('inkMode73',ink);
 for(const b of $('sheet').querySelectorAll('button.comment[data-cell],button.general[data-action="general"],[data-lp-action="target:comment"]')){
  const t=inkTarget961(b);if(!t)continue;
  const has=all.some(x=>source73(x.target)===source73(t)),parent=b.parentElement;
  b.classList.toggle('inkField73',ink);b.classList.toggle('inkStored73',has);
  // One explicit access point in Motorik, two in Methodik, without per-task icons.
  const allowed=t.kind==='motor'?t.id==='general':t.view==='intro'||t.view==='assessment';
  if(!allowed)continue;
  let icon=parent.querySelector(':scope > .inkButton73');
  if(!icon){icon=document.createElement('button');icon.type='button';icon.className='inkButton73';icon.innerHTML=inkIcon962;icon.setAttribute('aria-label','Gemeinsames Notizblatt öffnen');parent.append(icon);parent.classList.add('inkHost73');}
  const some=all.some(e=>e.target.n===t.n);
  icon.classList.toggle('hasInk73',some);icon.hidden=ink||rec().absent||(!canEdit(rec())&&!some);
  icon.onclick=e=>{e.preventDefault();e.stopPropagation();if(canEdit(rec()))openSheet73(t);else showTransferList73(t.n);};
 }
 $('mic').disabled=ink||$('mic').disabled;
};
