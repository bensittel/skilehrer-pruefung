/* Prüfungsart-Akkordeon: bestehende Auswahl, Validierung und Sperren bleiben maßgeblich. */
const prepChoice69 = (() => {
  let ref, level, discipline, open = null;
  const labels = {level:{'1':'Level 1','2':'Level 2','3':'Level 3',staatlich:'Staatlich'},discipline:{technik:'Motorik',frei:'Freie Abfahrt',lehrprobe:'Methodik'}};
  const groups = {};
  for(const key of ['level','discipline']) {
    groups[key]={group:$(key+'Group69'),toggle:$(key+'Toggle69'),value:$(key+'Value69'),row:$(key+'Choices69'),panel:$(key+'Panel69')};
    groups[key].toggle.onclick=()=>{
      if(key==='discipline'&&!config.level)return;
      open=open===key?null:key;
      draw();
    };
    groups[key].row.addEventListener('click', e=>{
      // The original onclick handler runs first. Do not close on a rejected or disabled choice.
      const option=e.target.closest('button[data-val]');
      if(!option||option.disabled||String(config[key])!==option.dataset.val||open!==key)return;
      open=key==='level'&&!config.discipline?'discipline':null;
      draw();
    });
  }
  function draw(){
    for(const key of ['level','discipline']){
      const {group,toggle,value,row,panel}=groups[key];
      const available=key==='level'||!!config.level, expanded=available&&open===key;
      group.hidden=!available;
      // The legacy renderer can change row.hidden; a separate panel owns minimization.
      row.hidden=!available;
      panel.hidden=!expanded;
      toggle.setAttribute('aria-expanded',String(expanded));
      value.textContent=labels[key][config[key]]||'';
      value.hidden=expanded||!value.textContent;
      for(const option of row.querySelectorAll('button[data-val]')){
        option.setAttribute('aria-pressed',String(String(config[key])===option.dataset.val));
      }
    }
  }
  function sync(){
    if(ref!==config){
      ref=config;
      open=!config.level?'level':!config.discipline?'discipline':null;
    }else if(level!==config.level){
      open=!config.level?'level':!config.discipline?'discipline':null;
    }else if(discipline!==config.discipline){
      open=config.discipline?null:(config.level?'discipline':'level');
    }
    level=config.level;
    discipline=config.discipline;
    draw();
  }
  return {sync};
})();
const prepBase69=setupRender;
setupRender=function(){
  prepBase69();
  if(screen==='setup')prepChoice69.sync();
};
if(screen==='setup')prepChoice69.sync();
