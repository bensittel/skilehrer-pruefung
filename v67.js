/* V0.9.67 TEST – common UI policy. */
const themeMedia67=matchMedia('(prefers-color-scheme: light)');
function applyTheme67(mode){prefs.theme67=['auto','light','dark'].includes(mode)?mode:'auto';setTheme(prefs.theme67==='auto'?themeMedia67.matches:prefs.theme67==='light');try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{}}
function themeDialog67(){ask('Erscheinungsbild', '<label>Darstellung<select id="themeChoice67">'+[['auto','Automatisch'],['light','Hell'],['dark','Dunkel']].map(([id,label])=>'<option value="'+id+'" '+((prefs.theme67||'auto')===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label>',()=>applyTheme67($('themeChoice67').value),'Übernehmen','other',true);}
themeMedia67.addEventListener?.('change',()=>{if(!prefs.theme67||prefs.theme67==='auto')applyTheme67('auto');});applyTheme67(prefs.theme67||'auto');
(()=>{
const eye='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const topicBase=topicRender926;
function fitPhoto(){
 if(screen!=='setup'&&screen!=='topics')return;
 const host=$('topicBody927'),photo=host?.querySelector('.photo937')||($('setup').classList.contains('single67')?host?.querySelector('.topic926-stack'):null);
 if(!photo||photo.classList.contains('photo78')||!host.clientHeight)return;
 const max=Math.min(24,Math.max(16,Math.floor(host.clientWidth/18)));
 for(let size=max;size>=10;size-=.5){photo.style.setProperty('--photo67',size+'px');photo.style.setProperty('--nr67',Math.max(30,size*2.5)+'px');photo.style.setProperty('--name67',Math.max(14,size*1.15)+'px');if(photo.scrollHeight<=host.clientHeight+1&&photo.scrollWidth<=host.clientWidth+1)break;}
}
function topicUI67(){
 const host=$('topicBody927');if(!host)return;const u=topicUI926;
 $('setup').classList.toggle('single67',screen==='setup'&&u?.page==='single');
 for(const row of host.querySelectorAll('.topicPool936')){const sel=row.querySelector('select');if(!sel)continue;const paint=()=>row.dataset.le67=sel.value;paint();sel.onchange=paint;}
 for(const row of host.querySelectorAll('.topic926-list .topic926-row')){const nr=row.querySelector('.topic927-nr'),b=row.querySelector('[data-single936],[data-single927]'),text=row.querySelector('[data-photo937]');if(!nr||!b)continue;if(!nr.querySelector('.name66')){const n=Number(nr.textContent.trim());if(Number.isFinite(n))nr.insertAdjacentHTML('beforeend',nameHTML66(config,n));}if(b.textContent.trim()!=='Losen'){b.innerHTML=eye;b.setAttribute('aria-label','Themen anzeigen');b.title='Themen anzeigen';b.disabled=false;if(text)b.onclick=()=>topicPage927('photo',Number(text.dataset.photo937));}}
 requestAnimationFrame(fitPhoto);
}
topicRender926=function(){topicBase();topicUI67();};
const pairBase=renderPairs936;renderPairs936=function(u){pairBase(u);topicUI67();};
const photoBase=renderPhoto937;renderPhoto937=function(u){photoBase(u);topicUI67();};
window.addEventListener('resize',()=>requestAnimationFrame(fitPhoto));
const setupBase=setupRender;setupRender=function(){setupBase();if(screen==='setup'&&prepTab938==='data'){const wrap=$('motorMode65Wrap');if(wrap&&config.discipline==='technik'){wrap.hidden=false;const select=$('motorMode65');select.setAttribute('aria-label','Motorik-Notenblatt wählen');}}};
const renderLPBase=renderLP;renderLP=function(){renderLPBase();if(screen!=='eval'||session?.config.discipline!=='lehrprobe'||tutorial)return;const l=lpData(),r=rec();if(!l.started){$('confirm').disabled=true;}else if(l.stopped&&!r.confirmed){$('confirm').disabled=!lpEditable()||!lpTopicOf(session,session.current,r)||!l.points.some(p=>!p.variation)||!l.intro.done||l.points.some(p=>!p.done)||!l.assessment.done||r.notes.A==null||(!l.single&&r.notes.B==null);}};
const closeDialog67=d=>{if(d.querySelector('.close67')||d.querySelector('canvas'))return;const cancel=d.querySelector('#cancelModal');if(!cancel)return;const b=document.createElement('button');b.className='close67';b.type='button';b.textContent='×';b.setAttribute('aria-label','Dialog schließen');b.onclick=()=>cancel.click();d.prepend(b);};
document.querySelectorAll('dialog').forEach(closeDialog67);
})();
