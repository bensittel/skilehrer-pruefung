const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'lp-motion70.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
let animations=[],reduced=false,renders=0,scene={},sheet,shown=[];
class Element{constructor(id){this.id=id;this.isConnected=true;this.nodes={};this.attrs={};this.dataset={};this.classes=[];this.classList={contains:c=>this.classes.includes(c)};}querySelector(s){return this.nodes[s]||null;}querySelectorAll(s){return Object.entries(this.nodes).filter(([k])=>k.startsWith('[data-entry929=')).map(([,v])=>v);}getAttribute(s){return this.attrs[s]??null;}closest(s){return s==='.lpSectionWrap954'?this.wrap||null:null;}animate(frames,options){assert(this.isConnected);animations.push({id:this.id,frames,options});}}
function make(){const root=new Element('sheet'),list=new Element('list'),flow=new Element('flow-toggle'),flowWrap=new Element('flow-header'),final=new Element('final'),finalToggle=new Element('final-toggle'),finalWrap=new Element('final-header');root.nodes['.chartWrap937']=new Element('chart');
 if(scene.flow!==null){root.nodes['.lp-list925']=list;list.nodes['[data-lp-action="toggle:flow"]']=flow;if(scene.flow===true){flow.attrs['aria-expanded']='true';flow.wrap=flowWrap;}else{flow.id='collapsed-flow-header';}}
 else if(scene.intro!==null)root.nodes['.lp-list925']=list;
 if(scene.intro!==null){const intro=new Element('intro');if(scene.intro)intro.classes.push('lp-active929');intro.nodes['.lp-line929']=new Element('intro-header');if(scene.intro)intro.nodes['.lp-detail929']=new Element('intro-detail');list.nodes['[data-entry929="intro"]']=intro;}
 if(scene.flow===true)for(const id of ['1','2']){const p=new Element('point-'+id);p.dataset.entry929=id;p.nodes['.lp-line929']=new Element('point-'+id+'-header');if(scene.point===id){p.classes.push('lp-active929');p.nodes['.lp-detail929']=new Element('point-'+id+'-detail');list.nodes['.lp-item929.lp-active929[data-variation952]']=p;}list.nodes[`[data-entry929="${id}"]`]=p;}
 if(scene.final!==null){root.nodes['#lpFinalCard']=final;final.nodes['[data-lp-action="toggle:assessment"]']=finalToggle;finalToggle.attrs['aria-expanded']=String(scene.final);finalToggle.wrap=finalWrap;}return root;}
const ctx={Element,screen:'eval',session:{id:'exam',current:1,config:{discipline:'lehrprobe'}},tutorial:null,$:id=>{assert.equal(id,'sheet');return sheet;},matchMedia:()=>({matches:reduced}),renderLP(){renders++;sheet=make();return 'original result';},show(s){shown.push(s);ctx.screen=s;}};vm.createContext(ctx);vm.runInContext(source,ctx);
const set=(flow,intro,point,final)=>{scene={flow,intro,point,final};assert.equal(ctx.renderLP(),'original result');};
const drain=async()=>{await Promise.resolve();await Promise.resolve();const a=animations;animations=[];return a;};
const ids=a=>a.map(x=>x.id).sort();
function expected(a,want){assert.deepEqual(ids(a),[...want].sort());for(const x of a){assert.equal(x.options.duration,180);assert.equal(x.options.fill,'none');for(const frame of x.frames){assert(Object.keys(frame).every(k=>k==='opacity'||k==='transform'));}assert(!x.id.includes('chart'));}}
(async()=>{
 set(null,true,null,null);expected(await drain(),[]);
 // Intro confirmed: compact Intro header and newly visible flow header.
 set(true,false,null,false);assert.equal(renders,2);expected(await drain(),['flow-header','intro-header']);
 // Open a task, switch to another, confirm variation.
 set(true,false,'1',false);expected(await drain(),['point-1-header','point-1-detail']);
 set(true,false,'2',false);expected(await drain(),['point-1-header','point-2-header','point-2-detail']);
 set(true,false,null,false);expected(await drain(),['point-2-header']);
 // Stop lesson: flow collapses, final opens; after confirmation reverse.
 set(false,null,null,true);expected(await drain(),['collapsed-flow-header','final-header']);
 set(true,false,null,false);expected(await drain(),['flow-header','final-header']);
 // Unchanged render, including dictated comments or pause, doesn't animate.
 set(true,false,null,false);set(true,false,null,false);expected(await drain(),[]);
 // Coalesce synchronously repeated rendering and cancel net-zero changes.
 set(true,false,'1',false);set(true,false,'1',false);expected(await drain(),['point-1-header','point-1-detail']);
 set(true,false,'2',false);set(true,false,'1',false);expected(await drain(),[]);
 // Change participant or leave/re-enter the notation screen: no carry-over motion.
 ctx.session.current=2;set(false,null,null,true);expected(await drain(),[]);ctx.show('list');ctx.show('eval');set(true,false,null,false);expected(await drain(),[]);
 // Preferences and absence of Web Animations support both suppress feedback.
 reduced=true;set(true,false,'2',false);expected(await drain(),[]);reduced=false;set(true,false,null,false);expected(await drain(),[]);
 const original=Element.prototype.animate;delete Element.prototype.animate;set(true,false,'1',false);expected(await drain(),[]);Element.prototype.animate=original;set(true,false,null,false);expected(await drain(),[]);
 // No Web Animations methods, timers, geometry reads, scrolling, or chart repaint in the added code.
 assert(!source.includes('getBoundingClientRect'));assert(!source.includes('setTimeout'));assert(!source.includes('requestAnimationFrame'));assert(!source.includes('height:'));assert(!source.includes('lpSave('));assert(!source.includes('startMic'));assert(html.includes('<script src="v69.js?v=0977-release-r1"></script><script src="lp-motion70.js?v=0977-release-r1"></script>'));assert(sw.includes("'./lp-motion70.js?v=0977-release-r1'"));
 console.log('PASS 5 Methodik transitions, 180 ms opacity/transform only; no motion for comment/pause redraws, synchronous coalescing, participant or screen changes, reduced motion and missing API.');
})().catch(e=>{console.error(e);process.exitCode=1;});
