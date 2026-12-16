const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),css=fs.readFileSync(path.join(root,'v68.css'),'utf8'),speech=fs.readFileSync(path.join(root,'speech63.js'),'utf8');
const fn=speech.slice(speech.indexOf('function paintModelState(){'),speech.indexOf('\n\nfunction mode()'));
const nodes={},el=id=>nodes[id]??={id,textContent:'',dataset:{},hidden:false,removeAttribute(k){delete this[k]}};
const modelButtons=['welcome','management','eval'].map(id=>el('modelStatus64-'+id));
const ctx={el,modelButtons,mode:()=>ctx.currentMode,currentMode:'m10',modelState:'ready',modelDetail:'detail',modelPercent:100,screen:'management',setupBusy:false};vm.createContext(ctx);vm.runInContext(fn,ctx);
const render=(state,screen='management')=>{ctx.modelState=state;ctx.screen=screen;ctx.paintModelState();return el('modelStatus64-management')};
let ready=render('ready');assert.equal(ready.textContent,'Sprachmodell\n✓ verfügbar');assert.equal(ready.hidden,false);assert.equal(ready.dataset.modelState,'ready');assert.equal(el('modelStatus64-welcome').textContent,'✓ DSLV-Sprachmodell · offline verfügbar');assert.equal(el('modelStatus64-eval').hidden,true);
for(const state of ['offline','error','checking','waiting','catalog','download','verify','loading']){const b=render(state);assert.equal(b.dataset.modelState,state);assert.equal(b.hidden,false);assert(b.textContent.startsWith(state==='error'||state==='offline'?'⚠ DSLV-Sprachmodell':'DSLV-Sprachmodell'));assert(!b.textContent.includes('\n'));if(state==='offline')assert(b.textContent.includes('fehlt'));}
assert.equal(render('ready','help').hidden,true);ctx.currentMode='browser';assert.equal(render('ready').textContent,'Standard-Sprachmodell');assert.equal(ready.dataset.modelState,'browser');
const rule=selector=>{const start=css.indexOf(selector+'{');assert(start>=0,selector);return css.slice(start+selector.length+1,css.indexOf('}',start));};
const model=rule('.head.brand-head #modelStatus64-management'),compact=rule('.head.brand-head #modelStatus64-management[data-model-state=ready]'),title=rule('.head.brand-head #title'),version=rule('.head.brand-head #version'),sun=rule('.head.brand-head .rightbuttons');
assert(model.includes('position:static')&&model.includes('grid-row:3')&&model.includes('grid-column:1 / -1')&&model.includes('font-size:13px'));
assert(compact.includes('grid-column:3')&&compact.includes('grid-row:1 / 3')&&compact.includes('white-space:pre-line')&&compact.includes('color:var(--accent)!important'));
assert(sun.includes('grid-column:4'));assert(title.includes('grid-column:2')&&title.includes('grid-row:1')&&title.includes('padding:0'));assert(version.includes('position:static')&&version.includes('grid-row:2'));assert(!css.includes('bottom:15px;max-width:calc(100% - 170px)'));assert(!css.includes('padding-bottom:29px!important'));assert(css.includes('@media(max-width:350px){.head.brand-head'));
console.log('PASS model label and visibility for all states, existing welcome/eval behavior, separated header grid columns and warning row (static CSS assertions, not a browser layout test).');
