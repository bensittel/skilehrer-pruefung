const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'v69.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'v69.css'),'utf8');
class Element {
  constructor(){this.hidden=false;this.attrs={};this.handlers={};this.textContent='';}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,v){this.handlers[k]=v;}
  querySelectorAll(){return this.options||[];}
}
const els={};
for(const key of ['level','discipline'])for(const tail of ['Group69','Toggle69','Value69','Choices69','Panel69'])els[key+tail]=new Element();
for(const [key,vals] of Object.entries({level:['1','2','3','staatlich'],discipline:['technik','frei','lehrprobe']})){
  els[key+'Choices69'].options=vals.map(val=>({dataset:{val},attrs:{},disabled:key==='level'&&val!=='1',setAttribute(k,v){this.attrs[k]=v;},closest(){return this;}}));
}
let config={level:'',discipline:''},ctx={screen:'setup',config,$:id=>els[id]};
function legacyRender(){
  els.disciplineChoices69.hidden=!ctx.config.level;
  els.disciplineChoices69.options[1].hidden=ctx.config.level==='1';
}
ctx.setupRender=legacyRender;
vm.createContext(ctx);vm.runInContext(source,ctx);
function check(open,lv,di){
  assert.equal(els.levelPanel69.hidden,open!=='level');
  assert.equal(els.disciplinePanel69.hidden,open!=='discipline');
  assert.equal(els.disciplineGroup69.hidden,!lv);
  assert.equal(els.levelToggle69.attrs['aria-expanded'],String(open==='level'));
  assert.equal(els.disciplineToggle69.attrs['aria-expanded'],String(open==='discipline'));
  assert.equal(els.levelValue69.textContent,lv);
  assert.equal(els.disciplineValue69.textContent,di);
}
function choose(key,val,{reject=false}={}){
  const button=els[key+'Choices69'].options.find(o=>o.dataset.val===val);
  if(button.disabled)return;
  // Same event ordering as original HTML: base onclick, then subsequent listener.
  if(!reject&&ctx.config[key]!==val){
    ctx.config[key]=val;if(key==='level')ctx.config.discipline='';
    ctx.setupRender();
  }
  els[key+'Choices69'].handlers.click({target:button});
}
check('level','','');
choose('level','2');check('level','','');
choose('level','1');check('discipline','Level 1','');
choose('discipline','technik',{reject:true});check('discipline','Level 1','');
choose('discipline','technik');check(null,'Level 1','Motorik');
assert.equal(els.disciplineChoices69.options[0].attrs['aria-pressed'],'true');
// Older direct input listeners still run legacyRender: cannot reopen the minimized panel.
legacyRender();assert(els.disciplinePanel69.hidden);assert(!els.disciplineChoices69.hidden);
els.levelToggle69.onclick();check('level','Level 1','Motorik');
choose('level','1');check(null,'Level 1','Motorik');
els.disciplineToggle69.onclick();choose('discipline','lehrprobe');check(null,'Level 1','Methodik');
els.disciplineToggle69.onclick();choose('discipline','lehrprobe');check(null,'Level 1','Methodik');
els.levelToggle69.onclick();els.disciplineToggle69.onclick();check('discipline','Level 1','Methodik');
els.disciplineToggle69.onclick();check(null,'Level 1','Methodik');
ctx.config={level:'',discipline:''};ctx.setupRender();check('level','','');
ctx.config={level:'1',discipline:'technik'};ctx.setupRender();check(null,'Level 1','Motorik');
assert(!html.includes('class="seg" data-opt="level"'));assert(!html.includes('class="seg" data-opt="discipline"'));
assert(css.includes('height:auto; min-width:0; min-height:0'));assert(css.includes('min-height:112px'));assert(css.includes('width:94px; height:68px'));assert(css.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));assert(css.includes('#setup #prepChoice69 [hidden] { display:none!important; }'));
console.log('PASS Level/discipline: new exam, disabled levels, selection, rejected change, collapse, re-open, same selection, switching discipline, direct legacy re-render, existing exam, isolated auto-height grid.');
