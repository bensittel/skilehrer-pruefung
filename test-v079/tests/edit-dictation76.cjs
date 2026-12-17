'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const correction=fs.readFileSync(path.join(root,'correction74.js'),'utf8');
const speech=fs.readFileSync(path.join(root,'speech63.js'),'utf8');
new Function(correction);new Function(speech);
const marker='// V0.9.76 development: hybrid dictation during isolated result correction.';
assert.ok(correction.includes(marker));
const verify=async function(patch,speech,assert){
 const fixture=Function(`
 const window={},document={addEventListener(){}},els=new Proxy({}, {get:(o,k)=>o[k]??(o[k]={})}),$=k=>els[k];
 let session={current:1,id:'exam',config:{discipline:'motorik'}},screen='eval',resultDraft=null,original={confirmed:true,comment:'old'},lpTarget='',lpView='',lpFinalOpen=false;
 const storedRecord=()=>original,clone=x=>JSON.parse(JSON.stringify(x)),stopMic=()=>{},resetContext=()=>{},target956=()=>{},render=()=>{},mode951=()=>'hybrid',prefs={},ctx956=()=>({valid956:true}),toast=()=>{},schedulePreview960=()=>{},persistPending956=()=>{};
 let startResultEdit=()=>{},startMic=()=>true,cancelResultEdit=()=>{resultDraft=null;},finishResultEdit=()=>{original={...resultDraft.record,confirmed:true};resultDraft=null;return true;},lpCommit=finishResultEdit;
 let recover956=()=>{},commit956=s=>{s.ctx.draft.record.comment=s.text;return true;},simple956=c=>({draft:!!c.draft}),restore956=d=>d;
 const hybrid956={pending:[],previews:new Map()};
 ${patch}
 return {begin:(discipline='motorik')=>{session.config.discipline=discipline;startResultEdit();return resultDraft;},save:saveDraft76,commit:s=>commit956(s),cancel:()=>cancelResultEdit(),restore:d=>restore956(d),simple:c=>simple956(c),wait:p=>window.notenblattFlushEdit76=()=>p,current:()=>resultDraft,record:()=>original,busy:()=>savingDraft76,hybrid:hybrid956,lp:()=>lpCommit()};`)();
 let resolve;const deferred=()=>new Promise(r=>resolve=r);
 let d=fixture.begin(); assert.equal(d.record.confirmed,false);assert.equal(fixture.record().confirmed,true);fixture.wait(deferred());const save=fixture.save(d);assert.equal(fixture.busy(),d);fixture.commit({ctx:{draft:d},text:'final comment'});assert.equal(fixture.record().comment,'old');resolve(true);await save;assert.equal(fixture.record().comment,'final comment');assert.equal(fixture.current(),null);
 d=fixture.begin();fixture.wait(deferred());const failure=fixture.save(d);resolve(false);await failure;assert.equal(fixture.current(),d);assert.equal(fixture.busy(),null);
 const old=fixture.simple({draft:d});fixture.hybrid.pending.push({candidates:[old]});fixture.wait(deferred());const cancelled=fixture.save(d);fixture.cancel();fixture.commit({ctx:{draft:d},text:'discard'});resolve(true);await cancelled;assert.equal(fixture.record().comment,'final comment');assert.equal(fixture.hybrid.pending.length,0);d=fixture.begin('lehrprobe');assert.equal(fixture.restore(old),null);fixture.wait(deferred());assert.equal(fixture.lp(),true);fixture.commit({ctx:{draft:d},text:'methodik'});resolve(true);await Promise.resolve();await Promise.resolve();assert.equal(fixture.record().comment,'methodik');
 const start=speech.indexOf('async function flushEdit76'), end=speech.indexOf('window.notenblattFlushEdit76',start);
 const f=Function('inFlight76','engine','mode',speech.slice(start,end)+';return flushEdit76;');
 let a,b,stops=0,finished=false;const draft={};const p1=new Promise(r=>a=r),p2=new Promise(r=>b=r);const flush=f(new Set([{ctx:{draft},done:p1},{ctx:{draft},done:p2},{ctx:{draft:{}},done:new Promise(()=>{})}]),{stop(){stops++;}},()=> 'm10');const flushed=flush(draft).then(v=>{finished=true;return v;});assert.equal(stops,1);a(true);await Promise.resolve();assert.equal(finished,false);b(false);assert.equal(await flushed,false);
};
verify(correction.slice(correction.indexOf(marker),correction.indexOf('// V0.9.77: respect')),speech,assert).then(()=>console.log('Edit dictation regression: OK'),e=>{console.error(e);process.exitCode=1;});
