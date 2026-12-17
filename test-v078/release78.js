'use strict';
(()=>{
// 1. Single number entry: the virtual keyboard's Enter/Done dismisses instead of continuing the wizard.
for (const id of ['first','last','individual927']) {
 const field=$(id); field.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;
  e.preventDefault();e.stopPropagation();
  if(id==='first'&&!$('last').disabled&&!$('last').hidden)$('last').focus({preventScroll:true});else field.blur();
 });
}
// 2. Photo view: compact header, topic-focused layout; standard topic wording stays intact.
const activePhoto78=()=>['setup','topics'].includes(screen)&&topicUI926?.page==='photo'&&!!$('topicBody927').querySelector('.photo78');
function photoHead78(){
 const active=activePhoto78(),head=document.querySelector('.head');
 head.classList.toggle('photoHead78',active);$('topicScreen927').classList.toggle('photoMode78',active&&screen==='topics');
 if(!active)return;
 const u=topicUI926,n=u.n,a=config.names66?.[n],name=[a?.first,a?.last].filter(Boolean).join(' ');
 $('title').hidden=false;
 $('title').innerHTML='<span class="photoNum78" aria-label="Startnummer '+esc(numberLabel(n))+'">'+esc(numberLabel(n))+'</span><span class="photoIdentity78">'+(name?'<b>'+esc(name)+'</b>':'')+'<small>'+esc(TOPIC_LEVELS926[config.level])+' · Methodik</small></span>';
 $('home').setAttribute('aria-label','Zur Themenvergabe');
}
function fitPhoto78(){
 if(!activePhoto78())return;
 const photo=$('topicBody927').querySelector('.photo78');if(!photo.clientHeight)return;
 // Fit to physical viewport; shrink only when the actual standard/individual topic texts need it.
 for(let scale=1;scale>=.49;scale-=.025){
  photo.style.setProperty('--fit78',String(scale));
  if(photo.scrollHeight<=photo.clientHeight+1&&photo.scrollWidth<=photo.clientWidth+1)break;
 }
 // Fallback for abnormally long custom free text: do not silently crop any exam instruction.
 photo.style.overflowY=photo.scrollHeight>photo.clientHeight+1?'auto':'hidden';
}
const previousPhoto=renderPhoto937;
renderPhoto937=function(u){
 previousPhoto(u);const host=$('topicBody927'),old=host.querySelector('.photo937');
 if(!old)return;
 const ts=config.level==='1'?pairLevels936.map(le=>u.topicPairs936[u.n]?.[le]):[u.topics[u.n]],shared=config.level==='1'?pairText937(ts,config):null;
 const standard=shared&&ts.every((t,i)=>shared.individual[i].replace(/\s+/g,' ').trim()===('Erarbeite mit deiner Schülergruppe das Lernziel „'+t+'“.'));
 const photo=document.createElement('div');photo.className='photo937 photo78';
 photo.innerHTML=(standard?'<p class="photoLead78">Erarbeite mit deiner Schülergruppe das jeweilige Lernziel:</p>':'')+
 ts.map((t,i)=>{const le=config.level==='1'?pairLevels936[i]:topicMetaFor930(config.level,t,config)?.le||'';return '<section class="photoTopic78" data-le="'+esc(le)+'">'+(le?'<span class="photoLevel78">Lernebene '+esc(le)+'</span>':'')+(t?(standard?'<strong class="photoTitle78">'+esc(t)+'</strong>':shared?individual937(t,shared.individual[i],config):topicLong930(config.level,t,config)):'<strong class="photoTitle78">Thema noch offen</strong>')+'</section>';}).join('')+
 (shared?'<section class="photoCommon78"><b>Für beide Themen</b><p>Unterrichte erlebnisorientiert und motiviere deine Gruppe. Achte auf die funktionale Ausführung der Bewegungen. Verwende mindestens zwei verschiedene Aufgabenvariationen.</p><p>Hilfsmittel erwünscht. Ausarbeitungsbogen verwenden.</p><p><b>Prüfungsdauer: 15 Minuten</b></p></section>':'')+
 (config.level==='1'?'<div class="photoHint78">Das durchzuführende Thema wird vom Prüfer 15 Minuten vor der Lehrprobe festgelegt.</div>':'');
 old.replaceWith(photo);
 $('photoNext937').textContent='Nächster ›';$('photoBack937').textContent='Übersicht';$('photoPrev937').textContent='‹ Letzter';
 photoHead78();requestAnimationFrame(fitPhoto78);
};
const previousTopic=topicRender926;
topicRender926=function(){previousTopic();photoHead78();requestAnimationFrame(fitPhoto78);};
const previousShow=show;
show=function(s){const ret=previousShow(s);photoHead78();return ret;};
const previousSetup=setupRender;
setupRender=function(){const ret=previousSetup();photoHead78();return ret;};
window.addEventListener('resize',()=>requestAnimationFrame(fitPhoto78));
if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fitPhoto78)).observe($('topicBody927'));
// 5. Modal geometry tracks the visible viewport rather than the layout viewport behind the keyboard.
const vv=window.visualViewport;
function keyboardViewport78(){
 const d=$('modal'),field=document.activeElement,typing=d.open&&(d.classList.contains('keyboard78')||(field&&d.contains(field)&&field.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=button])')));
 const height=vv?.height||window.innerHeight,width=vv?.width||window.innerWidth,top=vv?.offsetTop||0,left=vv?.offsetLeft||0;
 // An open input is anchored in the visible area even before the keyboard animation has completed.
 d.classList.toggle('keyboard78',!!typing);
 if(typing){d.style.setProperty('--keyboardTop78',(top+Math.min(14,Math.max(4,height*.025)))+'px');d.style.setProperty('--keyboardLeft78',(left+width/2)+'px');d.style.setProperty('--keyboardWidth78',width+'px');d.style.setProperty('--keyboardHeight78',Math.max(100,height-28)+'px');}
}
for(const ev of ['resize','scroll'])vv?.addEventListener(ev,keyboardViewport78);
window.addEventListener('resize',keyboardViewport78);
$('modal').addEventListener('focusin',keyboardViewport78);
$('modal').addEventListener('focusout',()=>requestAnimationFrame(keyboardViewport78));
$('modal').addEventListener('close',()=>{$('modal').classList.remove('keyboard78');});
const ask78=ask;
ask=function(...args){const result=ask78(...args);keyboardViewport78();requestAnimationFrame(keyboardViewport78);return result;};
})();
