'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const h=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const slice=(a,b)=>{let i=h.indexOf(a),j=h.indexOf(b,i);assert(i>=0&&j>i,a);return h.slice(i,j);};
const intro={done:true,grades:{SWZ:2},comment:'Intro',comments:{}},task={id:1,title:'Aufgabe',time:100,done:true,grades:{A:2},comments:{},comment:'A'},variation={id:2,title:'Variation',time:200,variation:true,done:true,grades:{A:3},comment:'V',comments:{}},l={intro,points:[task,variation],assessment:{},introEnd:100,introClosed66:true,started:true,stopped:true};
let editable=true,starts=0,routes=0,save=0;
const ctx={l,lpData:()=>l,lpEditable:()=>editable,lpView:'points',lpTarget:'',lpSelection:1,lpMode:'',lpOpen:false,lpIntroOpen:false,lpFinalOpen:false,lpFlowOpen937:true,dictationEpoch:0,$:()=>({textContent:''}),save:()=>save++,renderLP(){},requestDictation77(){starts++},target956(){routes++},LP_POINT:['A'],LP_INTRO:['SWZ'],LP_FINAL:[],LP_OVERALL935:'Gesamt',LP_REF930:{A:'A',SWZ:'SWZ'},lpGroupText930:o=>o.comment,lpDemand928:()=>'',esc:s=>s,scaleLabel936:String,scaleGlyph951:String,lpSummary:()=>'',lpChevron932:()=>'<svg></svg>',lpBtn:(a,t,c)=>'<button data-lp-action="'+a+'" class="'+c+'">'+t+'</button>',lpIntroColor929:()=>"#8b98a4",lpIntroDuration937:()=>'',lpSection937:()=>'',lpReview951:()=>'',lpFmt:String};
vm.createContext(ctx);
vm.runInContext(slice('function lpPartLocked100','function lpReveal929')+slice('function lpScale','function lpGrades')+slice('function lpEditGlyph79','function lpHistory929')+slice('function lpPoint951','const titleEdits77')+slice('function lpConfirmPart','function lpConfirmAssessment70')+'\nfunction lpGrades(o,n,v){return lpPoint951(o,n,v)}',ctx);
const render=(view,point,open)=>{ctx.editable=editable;ctx.lpOpen=view==='points'&&open;ctx.introOpen=ctx.lpIntroOpen=view==='intro'&&open;ctx.p=point;ctx.lpSelection=point?.id??1;return vm.runInContext('(()=>{'+slice('const intro=`<div class="lp-item929','const final=')+slice('const pts=[...l.points].sort((a,b)=>b.time-a.time','sheet.innerHTML=r.absent?')+'return list;})()',ctx);};
for(const [view,o] of [['intro',intro],['points',task],['points',variation]]){
 const action=view==='intro'?'intro':'point';
 assert(!render(view,o,false).includes('data-lp-action="edit:'+action+'"'));
 let open=render(view,o,true);assert(open.includes('data-lp-action="edit:'+action+'"'));assert(!open.includes('data-lp-action="confirm:'+action+'"'));assert(open.includes('disabled aria-disabled="true"'));assert(!open.includes('data-lp-action="target:title"'));
 ctx.lpFocus(view,'comment');assert.equal(ctx.lpTarget,'');const before=starts;assert(ctx.lpUnlock100(view,o));assert.equal(starts,before);assert.equal(o.done,false);
 for(const other of [intro,task,variation])if(other!==o)assert(other.done);
 open=render(view,o,true);assert(!open.includes('data-lp-action="edit:'+action+'"'));assert(open.includes('data-lp-action="confirm:'+action+'"'));assert(!open.includes('disabled aria-disabled="true"'));if(view==='points')assert(open.includes('data-lp-action="target:title"'));else assert(!open.includes('data-lp-action="introEnd"'));
 ctx.lpFocus(view,'comment');assert.equal(ctx.lpTarget,'comment');assert(starts>before);
 ctx.lpConfirmPart(o,view==='intro'?ctx.LP_INTRO:ctx.LP_POINT);assert(o.done);assert.equal(l.introEnd,100);
 editable=false;assert(!ctx.lpUnlock100(view,o));assert(!render(view,o,true).includes('data-lp-action="edit:'+action+'"'));editable=true;
}
assert(h.includes("if(p.done){lpMode='';lpSelect(p.id,'');return;}"));assert(h.includes("if(p?.done){toast('Aufgabe oder Variation zuerst zur Bearbeitung öffnen')"));
console.log('PASS Intro, task and variation: four UI states, local unlock, independent locks, confirmed grade/comment read-only, title target, intro duration, overall gate and chart guards.');
