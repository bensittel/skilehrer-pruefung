const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const take=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j);};
let now=1000,accept=null,commits=[];
const lesson={started:true,stopped:false,since:now,elapsed:0,introEnd:0,points:[{id:1,title:'Gleiten',time:0,level:.2}],assessment:{done:false}};
const before=JSON.stringify(lesson.points);
const c={Date:{now:()=>now},scrollAssessment77:()=>{},lpEditable:()=>true,lpData:()=>lesson,lpFocus:()=>{},lpSave:s=>commits.push(s),ask:(title,desc,callback)=>{accept=callback;},$:()=>null,tutorial:false,lpOpen:false,lpFlowOpen937:true,session:{config:{duration:15}},lpExtent:()=>900000,lpGeometry932:()=>({w:390,h:240,x:t=>390*t/900000,y:n=>240*(1-n)}),lpIdeal928:t=>.2+.6*t/900000,LP_CHART932:{colors:['#f3e3e5'],blue:'#2563b5'},lpBands928:()=>'',lpLabels950:()=>[],lpSelection:null,esc:String};
vm.createContext(c);
vm.runInContext(take('function lpElapsed','function lpFmt')+take('function lpTimeAction','function lpExtent')+take('function lpChart(l)','function lpDraw932'),c);
function expectState(paused){
 assert.equal(c.lpPaused70(lesson),paused);
 const badge=c.lpPauseBadge70(lesson);
 if(paused){assert(badge.includes('PAUSIERT'));assert(badge.includes('role="status"'));}else assert.equal(badge,'');
 const line=c.lpChart(lesson).match(/<line data-lp-current="true"[^>]+>/)[0];assert(line.includes(paused?'stroke="#e68b0b"':'stroke="#145bc5"'));
}
assert(!c.lpPaused70({started:false,stopped:false,since:null}));
assert(!c.lpPaused70({started:true,stopped:true,since:null}));
expectState(false);
now=62000;c.lpTimeAction('pause');expectState(false);assert.equal(commits.length,0); // until confirmed
accept();expectState(true);assert.equal(c.lpElapsed(lesson),61000);
now+=5000;assert.equal(c.lpElapsed(lesson),61000);expectState(true);
c.lpTimeAction('resume');expectState(false);assert.equal(c.lpElapsed(lesson),61000);
now+=1000;assert.equal(c.lpElapsed(lesson),62000);
c.lpTimeAction('pause');accept();expectState(true);
c.lpTimeAction('stop');accept();assert(lesson.stopped);expectState(false);
assert.equal(JSON.stringify(lesson.points),before);
assert.deepEqual(commits,['Pause','Lehrprobe fortgesetzt','Pause','Stopp']);
assert(html.includes('</svg>${lpPauseBadge70(l)}<div class="lp-actions chartActions937">'));
assert(html.includes('pointer-events:none;')&&html.includes('background:#efa31b'));
console.log('PASS displayed pause indicator/line only after confirmation, pause clock freezes, resume restores blue, stopping removes pause, no task change.');
