/* Methodik: lightweight feedback for actual accordion transitions only.
   No layout animation, overlays, delayed state, or microphone/timer changes. */
const lpMotion70=(()=>{
  let previous=null,pending=null,scheduled=false;
  const duration=180;
  const enabled=()=>typeof Element!=='undefined'&&typeof Element.prototype.animate==='function'&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const key=()=>screen==='eval'&&session?.config.discipline==='lehrprobe'?JSON.stringify([session.id,session.current,!!tutorial]):null;
  function read(sheet,participant){
    const list=sheet.querySelector('.lp-list925');
    const flowToggle=list?.querySelector('[data-lp-action="toggle:flow"]');
    const intro=list?.querySelector('[data-entry929="intro"]');
    const selected=list?.querySelector('.lp-item929.lp-active929[data-variation952]');
    const final=sheet.querySelector('#lpFinalCard');
    const finalToggle=final?.querySelector('[data-lp-action="toggle:assessment"]');
    return {participant,flow:flowToggle?flowToggle.getAttribute('aria-expanded')==='true':null,intro:intro?intro.classList.contains('lp-active929'):null,point:selected?.dataset.entry929??null,final:finalToggle?finalToggle.getAttribute('aria-expanded')==='true':null};
  }
  function same(a,b){return a.flow===b.flow&&a.intro===b.intro&&a.point===b.point&&a.final===b.final;}
  function header(toggle){return toggle?.closest('.lpSectionWrap954')||toggle;}
  function entry(list,id){
    // Existing numeric entry IDs are safe in the selector; fallback is for unexpected IDs.
    if(id==null)return null;
    return (id==='intro'||/^\d+$/.test(id))?list?.querySelector('[data-entry929="'+id+'"]'):[...list?.querySelectorAll('[data-entry929]')||[]].find(n=>n.dataset.entry929===id);
  }
  function animate(node,opening,detail=false){
    if(!node||!node.isConnected||typeof node.animate!=='function')return;
    // On old/slow phones these two properties can be composited without animating
    // size. The UI is already functional and clickable at its final layout.
    const from=detail?{opacity:.84}:{opacity:.68,transform:`translateY(${opening?-3:3}px)`};
    const to=detail?{opacity:1}:{opacity:1,transform:'translateY(0px)'};
    try{node.animate([from,to],{duration,easing:'ease-out',fill:'none'});}catch{/* Visual feedback is optional. */}
  }
  function play(sheet,before,after){
    // No motion across pages/participants, at initial load, or when the state is unchanged.
    if(!enabled()||key()!==after.participant||before.participant!==after.participant||same(before,after))return;
    if(before.flow===null&&before.intro===null&&before.point===null&&before.final===null)return;
    const list=sheet.querySelector('.lp-list925'),final=sheet.querySelector('#lpFinalCard');
    if(before.flow!==after.flow&&after.flow!==null)animate(header(list?.querySelector('[data-lp-action="toggle:flow"]')),after.flow);
    if(before.intro!==after.intro&&after.intro!==null&&(before.intro!==null||after.intro)){
      const intro=entry(list,'intro');
      animate(intro?.querySelector('.lp-line929'),after.intro);
      if(after.intro)animate(intro?.querySelector('.lp-detail929'),true,true);
    }
    if(before.point!==after.point){
      if(before.point!==null)animate(entry(list,before.point)?.querySelector('.lp-line929'),false);
      if(after.point!==null){const point=entry(list,after.point);animate(point?.querySelector('.lp-line929'),true);animate(point?.querySelector('.lp-detail929'),true,true);}
    }
    if(before.final!==after.final&&after.final!==null&&(before.final!==null||after.final))animate(header(final?.querySelector('[data-lp-action="toggle:assessment"]')),after.final);
  }
  function reset(){previous=null;pending=null;}
  function afterRender(){
    const participant=key();if(!participant||!enabled()){reset();return;}
    const sheet=$('sheet'),next=read(sheet,participant);
    if(!previous||previous.participant!==participant){previous=next;pending=null;return;}
    if(!same(previous,next)){
      // Coalesce synchronous rerenders (for example target activation) into one
      // visual transition, using the final DOM. No delay to input or saving.
      if(!pending)pending={before:previous};
      if(!scheduled){scheduled=true;Promise.resolve().then(()=>{scheduled=false;const change=pending;pending=null;if(change&&previous&&key()===previous.participant)play($('sheet'),change.before,previous);});}
    }
    previous=next;
  }
  return {afterRender,reset};
})();
const lpMotionRender70=renderLP;
renderLP=function(){const result=lpMotionRender70();lpMotion70.afterRender();return result;};
const lpMotionShow70=show;
show=function(s){if(s!=='eval'||screen!=='eval')lpMotion70.reset();return lpMotionShow70(s);};
