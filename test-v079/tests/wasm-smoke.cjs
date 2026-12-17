const fs=require('fs'),vm=require('vm');
const p=require('path').join(__dirname,'../m10-dist');
const archive=fs.readdirSync(p).find(x=>x.endsWith('.tar.gz'));
const originalFetch=global.fetch;global.fetch=(url,options)=>String(url).endsWith(archive)?Promise.resolve(new Response(fs.readFileSync(p+'/'+archive),{headers:{'Content-Length':String(fs.statSync(p+'/'+archive).size)}})):originalFetch(url,options);
let handle, waiter;global.self=global;global.location={href:'http://localhost:8768/worker.js'};global.addEventListener=(type,fn)=>{if(type==='message')handle=fn;};global.postMessage=x=>{console.log('RESULT',JSON.stringify(x));if(waiter){const w=waiter;waiter=null;w(x);}};global.close=()=>{};
let s=Buffer.from(fs.readFileSync(p+'/vosk.js','utf8').match(/createBase64WorkerFactory\('([^']+)'/)[1],'base64').toString('utf8');
// This standalone Node harness intentionally substitutes nonpersistent memory for browser IndexedDB;
// all original WASM, download/extraction, recognizer, audio processing and results remain unchanged.
s=s.replace('this.Vosk.FS.mount(this.Vosk.IDBFS, {}, storagePath);','/* Node harness: MEMFS */').replace('return this.Vosk.syncFilesystem(true);','return Promise.resolve();').replace('return this.Vosk.syncFilesystem(false);','return Promise.resolve();');
vm.runInThisContext(s,{filename:'vosk-worker-original-test.js'});
const request=async data=>new Promise((res,rej)=>{const timeout=setTimeout(()=>rej(Error('timeout '+data.action)),120000);waiter=x=>{clearTimeout(timeout);x?.event==='error'?rej(Error(x.error)):res(x)};handle({data});});
(async()=>{let x=await request({action:'load',modelUrl:'http://localhost:8768/m10-dist/'+archive});if(!x.result)throw Error('load false');await request({action:'create',recognizerId:'test1',sampleRate:16000});await request({action:'audioChunk',recognizerId:'test1',data:new Float32Array(16000),sampleRate:16000});await request({action:'retrieveFinalResult',recognizerId:'test1'});console.log('PASS real Vosk WASM, archived DSLV 50 model, recognition cycle with silent audio (not recognition quality or browser offline)');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
