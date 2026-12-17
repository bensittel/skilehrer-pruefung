const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../speech63.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const sandbox={clearInterval(){},performance:{now:()=>0},cfg:{recovery78:true},mode:()=> 'm10',screen:'eval',document:{hidden:false},prefs:{},mode951:()=> 'hybrid',$:()=>({open:false}),inkLocked962:()=>false,session:{ended:false},ctx956:()=>({valid956:true})};
vm.createContext(sandbox);vm.runInContext(src.slice(src.indexOf('function watchDecision78'),src.indexOf('function stopM10')),sandbox);
const decide=(now, overrides={})=>sandbox.watchDecision78({now,last:0,started:0,captureReady:true,modelReady:true,failed:false,attempts:0,...overrides});
assert.equal(decide(100),'healthy');assert.equal(decide(1500),'pending');assert.equal(decide(3500),'recover');assert.equal(decide(3500,{attempts:1}),'fail');
assert.equal(decide(5,{failed:true}),'recover');assert.equal(decide(5,{failed:true,attempts:1}),'fail');assert.equal(decide(24000,{captureReady:false}),'wait');assert.equal(decide(25000,{captureReady:false}),'fail');assert.equal(decide(30000,{modelReady:false}),'wait');
assert.equal(sandbox.watchAllowed78(),true);
for(const [obj,key] of [[sandbox.cfg,'recovery78'],[sandbox.document,'hidden'],[sandbox.prefs,'micManualOff74'],[sandbox.session,'ended']]){
 const old=obj[key];obj[key]=key==='recovery78'?false:true;assert.equal(sandbox.watchAllowed78(),false,key);obj[key]=old;
}
sandbox.ctx956=()=>({valid956:false});assert.equal(sandbox.watchAllowed78(),false);sandbox.ctx956=()=>({valid956:true});
sandbox.mode951=()=> 'ink';assert.equal(sandbox.watchAllowed78(),false);sandbox.mode951=()=> 'hybrid';
const rotation=html.slice(html.indexOf('function syncPortraitGuard()'),html.indexOf('async function requestPortraitLock()'));assert(!/engine\.stop|startMic\(|stopMic\(|clearTarget/.test(rotation));
console.log('V0.9.78 recovery decision, safe restart gates, portrait continuity OK');
