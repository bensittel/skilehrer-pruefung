/* Participant editing: isolated draft and atomic roster commit. */
'use strict';
let rosterDraft76=null;
function rosterPlan76(p,rows){
 if(!p||p.ended)throw Error('Prüfung abgeschlossen');
 const old=seqFor(p), limit=limit71(p.config);
 if(rows.length<old.length||rows.length>limit)throw Error('Maximal '+limit+' Teilnehmer');
 if(rows.slice(0,old.length).some((r,i)=>r[0]!==old[i]))throw Error('Bestehende Startnummern bleiben unverändert');
 const nums=rows.map(r=>r[0]);
 if(nums.some(n=>!Number.isInteger(n)||n<1||n>99))throw Error('Startnummern von 1–99 eingeben');
 if(new Set(nums).size!==nums.length)throw Error('Doppelte Startnummer');
 const added=nums.slice(old.length),ordered=[...nums];
 if(added.length){
  if(old.every((n,i)=>!i||old[i-1]<n))ordered.sort((a,b)=>a-b);
  else if(old.every((n,i)=>!i||old[i-1]>n))ordered.sort((a,b)=>b-a);
 }
 const c={...p.config,names66:Object.fromEntries(rows.map(([n,first,last])=>[n,{first:first.trim(),last:last.trim()}]))};
 if(added.length)Object.assign(c,{participantNumbers:ordered,first:ordered[0],last:ordered.at(-1),participantMode:'individual',numberTab68:'individual'});
 if(added.length&&c.discipline==='lehrprobe'){
  // Same balanced draw as themes allocation, only for newly added participants.
  if(c.level==='1'){
   const pairs=clone(c.topicPairs936||{});
   for(const n of added){pairs[n]={};for(const le of pairLevels936){
    const pool=(c.topicPool||[]).filter(t=>topicMetaFor930('1',t,c)?.le===le);
    const assigned=Object.fromEntries(ordered.filter(k=>k!==n).map(k=>[k,pairs[k]?.[le]||'']));
    const t=topicRandom926(topicEligible926(pool,assigned,ordered,c.topicDrawMode));
    if(!t)throw Error('Für neue Teilnehmer fehlen Themen der Lernebene '+le+' im Themenpool.');
    pairs[n][le]=t;
   }}
   c.topicPairs936=pairs;
  }else{
   const topics=clone(c.topics||{});
   for(const n of added){const t=topicRandom926(topicEligible926(c.topicPool||[],topics,ordered,c.topicDrawMode));if(!t)throw Error('Keine verfügbaren Themen');topics[n]=t;}
   c.topics=topics;
  }
 }
 return {...p,config:c};
}
function openRoster76(){
 if(!session||session.ended||resultDraft||practice72)return;
 rosterDraft76={exam:session.id,original:seqFor(session)};
 $('rosterRows76').replaceChildren();$('rosterMsg76').textContent='';$('rosterCopyText76').hidden=true;
 for(const n of rosterDraft76.original){const name=session.config.names66?.[n]||{};addRosterRow76(n,name.first||'',name.last||'',true);}
 show('roster76');updateRoster76();
}
function addRosterRow76(n='',first='',last='',locked=false){
 const row=document.createElement('div');row.className='rosterRow76';
 const input=(label,value,type='text')=>{const el=document.createElement('input');el.type=type;el.value=value;el.setAttribute('aria-label',label);el.placeholder=label;el.maxLength=type==='text'?100:2;return el;};
 const nr=input('Nr.',n,'text');nr.inputMode='numeric';nr.readOnly=locked;nr.className='rosterNr76';nr.dataset.old=locked?'1':'0';
 row.append(nr,input('Vorname',first),input('Nachname',last));
 if(!locked){const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Neue Zeile entfernen');b.className='rosterRemove76';b.onclick=()=>{row.remove();updateRoster76();};row.append(b);}
 row.oninput=updateRoster76;$('rosterRows76').append(row);if(!locked)nr.focus();
}
function rosterRows76(){return [...$('rosterRows76').children].map(r=>{const [n,f,l]=r.querySelectorAll('input');return [/^\d{1,2}$/.test(n.value.trim())?Number(n.value):NaN,f.value,l.value];});}
function updateRoster76(){
 if(!rosterDraft76||!session)return;
 const rows=rosterRows76(),lim=limit71(session.config);
 $('rosterCount76').textContent=rows.length+' / '+lim+' Teilnehmer';
 $('rosterAdd76').disabled=rows.length>=lim;$('rosterSave76').disabled=!!session.ended;
}
function leaveRoster76(){rosterDraft76=null;show('list');}
$('rosterAdd76').onclick=()=>{if(!rosterDraft76||session.ended||rosterRows76().length>=limit71(session.config))return;addRosterRow76();updateRoster76();if(session.config.discipline==='lehrprobe')$('rosterMsg76').textContent='Für neue Teilnehmer werden Themen aus dem bestehenden Themenpool ausgelost.';};
$('rosterSave76').onclick=()=>{
 if(!rosterDraft76||session?.id!==rosterDraft76.exam||session.ended)return;
 try{const p=rosterPlan76(session,rosterRows76());if(!persistExams(exams.map(x=>x.id===p.id?p:x)))return;session=p;if(detailsExam?.id===p.id)detailsExam=p;leaveRoster76();toast('Teilnehmerliste gespeichert');}
 catch(e){$('rosterMsg76').textContent=e.message;}
};
$('rosterCopy76').onclick=async()=>{
 const rows=rosterRows76();if(rows.some(r=>!Number.isInteger(r[0]))){$('rosterMsg76').textContent='Bitte alle Startnummern eingeben.';return;}
 const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"',text=['Startnummer;Vorname;Nachname',...rows.map(([n,f,l])=>[n,quote(f),quote(l)].join(';'))].join('\n');
 try{await navigator.clipboard.writeText(text);$('rosterMsg76').textContent='Startliste kopiert. In Nachricht einfügen.';}catch{const t=$('rosterCopyText76');t.hidden=false;t.value=text;t.focus();t.select();$('rosterMsg76').textContent='Startliste manuell kopieren.';}
};
const home76=$('home').onclick;$('home').onclick=()=>{if(screen==='roster76'){leaveRoster76();return;}home76();};
const setup76=setupRender;setupRender=function(){
 setup76();
 const existing=!!detailsExam, summary=$('rosterSummary76');
 summary.hidden=!existing||prepTab938!=='data';
 if(existing){
  for(const id of ['numberMode927','firstWrap927','lastWrap927','individualWrap927','namesSetup66'])$(id).hidden=true;
  const nums=seqFor(detailsExam);summary.textContent=nums.length+' Teilnehmer · '+nums.join(', ');
 }else $('numberMode927').hidden=false;
};
