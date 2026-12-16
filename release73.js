'use strict';
// V0.9.73 – presentation only, plus independent number-entry drafts.
const baseSetup73=setupRender;
setupRender=function(){
 baseSetup73();
 if(screen!=='setup')return;
 if(config.numberTab68==='import'&&prepTab938==='data'&&configReady(config)){
   const nums=range()?.nums||[];
   if(!detailsExam||editingDetails)$('namesEdit66').textContent=nums.length?'Importierte Startliste bearbeiten':'Startliste importieren';
   $('namesCount66').textContent=nums.length?nums.length+' Teilnehmer · '+nums.filter(n=>config.names66?.[n]?.first||config.names66?.[n]?.last).length+' Namen':'Noch keine Startliste importiert';
 }
};
function fitTopic73(t){
 t.style.height='auto';
 t.style.height=Math.max(parseFloat(getComputedStyle(t).minHeight)||44,t.scrollHeight+2)+'px';
}
function paintTopics73(){
 for(const row of $('topicBody927').querySelectorAll('.topicPool936')){
  const t=row.querySelector('textarea'),s=row.querySelector('select');if(!t||!s)continue;
  fitTopic73(t);t.oninput=()=>fitTopic73(t);
 }
}
const pair73=renderPairs936;renderPairs936=function(u){pair73(u);paintTopics73();};
const topic73=topicRender926;topicRender926=function(){topic73();paintTopics73();};
window.addEventListener('resize',paintTopics73);
if(screen==='setup')setupRender();
