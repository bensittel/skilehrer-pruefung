/* Prüfungsart-Akkordeon: bestehende Auswahl, Validierung und Sperren bleiben maßgeblich. */
const prepChoice69 = (() => {
  let ref, level, discipline, open = null, pending = null;
  const labels = {level:{'1':'Level 1','2':'Level 2','3':'Level 3',staatlich:'Staatlich'},discipline:{technik:'Motorik',frei:'Freie Abfahrt',lehrprobe:'Methodik'}};
  const groups = {}, running = new Map(), holdMs=160, durationMs=350;
  const canAnimate=()=>typeof groups.level.panel.animate==='function'&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  for(const key of ['level','discipline']) {
    groups[key]={group:$(key+'Group69'),toggle:$(key+'Toggle69'),value:$(key+'Value69'),row:$(key+'Choices69'),panel:$(key+'Panel69')};
    groups[key].toggle.onclick=()=>{
      if(key==='discipline'&&!config.level)return;
      cancelMotion();
      transitionTo(open===key?null:key);
    };
    // During the brief confirmation hold or an animation, suppress repeat tile clicks.
    // Header taps remain available, including to interrupt and reopen an accordion.
    groups[key].row.addEventListener('click',e=>{
      if(!pending&&!running.size)return;
      e.preventDefault();e.stopImmediatePropagation();
    },true);
    groups[key].row.addEventListener('click', e=>{
      // The original onclick handler runs first. Do not close on a rejected or disabled choice.
      const option=e.target.closest('button[data-val]');
      if(!option||option.disabled||String(config[key])!==option.dataset.val||open!==key||pending)return;
      requestOpen(key==='level'&&!config.discipline?'discipline':null,key);
    });
  }
  function clearPanel(panel){
    panel.inert=false;
    panel.removeAttribute?.('data-transition69');
  }
  function cancelMotion(){
    if(pending){clearTimeout(pending.timer);clearPanel(groups[pending.key].panel);pending=null;}
    for(const [panel,a] of running){a.cancel();clearPanel(panel);}running.clear();
    draw();
  }
  function draw(){
    for(const key of ['level','discipline']){
      const {group,toggle,value,row,panel}=groups[key];
      const available=key==='level'||!!config.level, expanded=available&&open===key;
      group.hidden=!available;
      // The legacy renderer can change row.hidden; a separate panel owns minimization.
      row.hidden=!available;
      if(!running.has(panel))panel.hidden=!expanded;
      toggle.setAttribute('aria-expanded',String(expanded));
      value.textContent=labels[key][config[key]]||'';
      value.hidden=expanded||!value.textContent;
      toggle.setAttribute('data-selected69',String(!expanded&&!!value.textContent));
      for(const option of row.querySelectorAll('button[data-val]')){
        option.setAttribute('aria-pressed',String(String(config[key])===option.dataset.val));
      }
    }
  }
  function transitionTo(next){
    const previous=open;
    if(previous===next){draw();return;}
    if(!canAnimate()||screen!=='setup') {open=next;draw();return;}
    // Capture old panel dimensions before changing the logical state. The new
    // panel is measured in normal flow; both animate real height, not transforms.
    const outgoing=previous&&groups[previous].panel;
    const oldHeight=outgoing&&!outgoing.hidden?outgoing.getBoundingClientRect().height:0;
    if(outgoing&&typeof document!=='undefined'&&outgoing.contains(document.activeElement))groups[previous].toggle.focus({preventScroll:true});
    open=next;draw();
    const incoming=next&&groups[next].panel;
    const animate=(panel,from,to,expanded)=>{
      if(!panel||!(from||to))return;
      panel.hidden=false;panel.inert=true;panel.setAttribute('data-transition69',expanded?'opening':'closing');
      const action=panel.animate([{height:from+'px',opacity:expanded ? .15 : 1},{height:to+'px',opacity:expanded ? 1 : .15}],{duration:durationMs,easing:'cubic-bezier(.2,.7,.25,1)',fill:'both'});
      running.set(panel,action);
      action.onfinish=()=>{
        if(running.get(panel)!==action)return;
        running.delete(panel);action.cancel();clearPanel(panel);draw();
      };
    };
    if(outgoing&&oldHeight)animate(outgoing,oldHeight,0,false);
    if(incoming&&!incoming.hidden)animate(incoming,0,incoming.getBoundingClientRect().height,true);
  }
  function requestOpen(next,key){
    if(pending)return;
    if(open!==key||!canAnimate()){transitionTo(next);return;}
    draw();
    const panel=groups[key].panel;
    // Let the already selected tile paint before moving it out of view. A
    // short hold changes presentation only; accepted config is never delayed.
    panel.setAttribute('data-transition69','hold');
    const current={key,next,ref,timer:null};pending=current;
    current.timer=setTimeout(()=>{
      if(pending!==current)return;
      pending=null;clearPanel(panel);
      if(screen!=='setup'||config!==current.ref){open=next;draw();return;}
      transitionTo(next);
    },holdMs);
  }
  function sync(){
    if(ref!==config){
      cancelMotion();ref=config;
      open=!config.level?'level':!config.discipline?'discipline':null;draw();
    }else if(level!==config.level){
      const next=!config.level?'level':!config.discipline?'discipline':null;
      if(open==='level'&&config.level)requestOpen(next,'level');else{cancelMotion();open=next;draw();}
    }else if(discipline!==config.discipline){
      const next=config.discipline?null:(config.level?'discipline':'level');
      if(open==='discipline'&&config.discipline)requestOpen(next,'discipline');else{cancelMotion();open=next;draw();}
    }else draw();
    level=config.level;
    discipline=config.discipline;
  }
  return {sync};
})();
const prepBase69=setupRender;
setupRender=function(){
  prepBase69();
  if(screen==='setup')prepChoice69.sync();
};
if(screen==='setup')prepChoice69.sync();
