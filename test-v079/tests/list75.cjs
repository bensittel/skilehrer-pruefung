const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),h=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'release71.js'),'utf8');
let renders=0;
const c={dirty:r=>!!r.dirty,renderList:()=>renders++};vm.createContext(c);
vm.runInContext(h.slice(h.indexOf('function seqFor('),h.indexOf('\n',h.indexOf('function seqFor(')))+'\n'+h.slice(h.indexOf('const listSort75='),h.indexOf('function renderList()')),c);
const make=(id,config)=>({id,config:{discipline:'technik',...config}}),asc=make(1,{first:1,last:10}),desc=make(2,{first:10,last:1}),mixed=make(3,{participantNumbers:[9,2,12,1]}),lp=make(4,{discipline:'lehrprobe'});
const nums=p=>Array.from(c.listOrder75(p));
assert.deepEqual(nums(asc),[1,2,3,4,5,6,7,8,9,10]);assert.deepEqual(nums(desc),[10,9,8,7,6,5,4,3,2,1]);assert.deepEqual(nums(mixed),[9,2,12,1]);
const btn={},th={setAttribute(k,v){this[k]=v},querySelector(){return btn}};
c.renderSortHeading75(th,asc);assert.equal(th['aria-sort'],'ascending');btn.onclick();assert.deepEqual(nums(asc),[10,9,8,7,6,5,4,3,2,1]);
c.renderSortHeading75(th,desc);assert.equal(th['aria-sort'],'descending');btn.onclick();assert.deepEqual(nums(desc),[1,2,3,4,5,6,7,8,9,10]);
c.renderSortHeading75(th,mixed);assert.equal(th['aria-sort'],'none');btn.onclick();assert.deepEqual(nums(mixed),[1,2,9,12]);c.renderSortHeading75(th,mixed);btn.onclick();assert.deepEqual(nums(mixed),[12,9,2,1]);assert.deepEqual(mixed.config.participantNumbers,[9,2,12,1]);assert.equal(asc.config.first,1);assert.equal(renders,4);
for(const [p,r,expected] of [[asc,{},'blank'],[asc,{dirty:true},'unconfirmed'],[asc,{confirmed:true},'confirmed'],[asc,{absent:true,confirmed:true},'absent'],[lp,{lp:{}},'blank'],[lp,{lp:{started:true,since:123}},'running'],[lp,{lp:{started:true,since:null}},'paused'],[lp,{lp:{started:true,stopped:true}},'unconfirmed'],[lp,{confirmed:true,lp:{started:true,stopped:true}},'confirmed']]){
 assert.equal(c.listStatus75(p,r),expected);const out=c.listStatusHTML75(p,r,7);assert(out.includes('listStatus75 '+expected));assert.equal(out.includes('data-lp-jump75="7"'),['running','paused'].includes(expected));
}
assert(h.includes("th[1].textContent=single?'NOTE':'Note A';th[5].textContent='NOTE'"));assert(h.includes('let seq=listOrder75(session,sequence()),rows=seq.map'));assert(h.includes('jump(Number(ls.dataset.lpJump75))'));assert(js.includes('renderSortHeading75(th,session)'));assert(h.includes('function sequence() { return seqFor(session); }'));
const gray=c.listStatusHTML75(asc,{dirty:true},1),green=c.listStatusHTML75(asc,{confirmed:true},1);assert.equal(gray.match(/<svg.*<\/svg>/)[0],green.match(/<svg.*<\/svg>/)[0]);
console.log('PASS numeric view-only sorting (asc/desc/mixed), untouched exam order, NOTE labels, status transitions and direct timer navigation; identical check shape.');
