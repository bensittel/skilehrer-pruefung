'use strict';
// Isolated speech integration. Existing V62 data, views, grading and handwriting handlers stay in place.
(()=>{
const el=id=>document.getElementById(id), KEY='notenblatt-speech63-settings-test78', CACHE='notenblatt-m10-assets-v1', ROOT='https://bensittel.github.io/ski-sprachtest/', MODEL_ID='vosk-model-small-de-0.15-dslv-50';
const MODEL_SHA68='323b6519f4e35fcb8ad4ecc4f68933441b37f7150c250ad84e8e5610801eac9c',LIB_SHA68='29504515526e974f4cb053cf08811c4de5fb2a74007c0a5a957db50eaa8d5d0c';
const sha68=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function verifyLib68(r){const b=await r.arrayBuffer();if(await sha68(b)!==LIB_SHA68)throw Error('Vosk-Laufzeit: SHA-256 stimmt nicht überein');return new Response(b,{headers:{'content-type':'application/javascript','x-nb-sha256':LIB_SHA68}});}
const url=name=>new URL('m10-assets/'+name,location.href).href;
let cfg={mode:'m10',p1:true,device:'',recovery78:true};try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch{}
// V64 switches the V63 default once; subsequent manual choices persist.
if(!cfg.default67){cfg.mode='m10';cfg.default67=true;try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch{}}if(!cfg.default64){cfg.mode='m10';cfg.default64=true;try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch{}}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch{}};
let probeTimer=null;
let model=null, loading=null, correction=null, capture=null, generation=0, field=null, pending=new Set(), ready=false, browserAudio=false, probe=null, probing=false, setupBusy=false, probeGen=0, deviceTimer=null, meterAt=0, lastDevice='';
const d=document.createElement('dialog');d.id='speech63';d.innerHTML=`<h3>Technische Diagnose</h3><label>Erkennung für Prüfungen<select id="mode63"><option value="m10">DSLV-Sprachmodell</option><option value="browser">Browser-Spracherkennung (Diagnose)</option></select></label><p hidden id="modelHint65"></p><label class="diagCheck72"><input id="p163" type="checkbox"> Fachwortkorrektur (DSLV)</label><label class="diagCheck72"><input id="recoveryToggle78" type="checkbox"> Automatische Mikrofon-Wiederherstellung (TEST)</label><p id="model63" class="muted"></p><progress id="download63" max="100" value="0" hidden></progress><button id="install63" type="button">Sprachmodell prüfen</button><label>Mikrofon<select id="device63"><option value="">Automatisch (Systemstandard)</option></select></label><p id="source63" class="muted">Aktiver Eingang: nicht geöffnet</p><progress id="level63" max="60" value="0"></progress><p id="levelText63" class="muted">Pegel: –</p><div class="row63"><button id="probe63" type="button">Mikrofon prüfen</button><button id="refresh63" type="button">Geräte aktualisieren</button></div><label class="diagCheck72"><input id="diagRecord72" type="checkbox"> Diagnose aufzeichnen</label><p id="status63" role="status" aria-live="polite"></p><button id="diagCopy72" type="button">Diagnosebericht kopieren</button><button id="close63" type="button" class="primary">Schließen</button>`;document.body.append(d);
const status=t=>{el('status63').textContent=t;};
let installTask=null,modelState='checking',modelDetail='Modell wird geprüft …',modelPercent=null,autoAttempted=false;
const modelButtons=['welcome','management','eval'].map(id=>{const b=document.createElement('button');b.type='button';b.className='modelStatus64';b.id='modelStatus64-'+id;b.setAttribute('aria-live','polite');b.onclick=()=>openSettings();const root=el(id);if(id==='welcome')root.querySelector('.welcomeinner').append(b);else if(id==='management')el('version').after(b);else root.insertBefore(b,root.querySelector('.evalfooter'));return b;});
function showModelState(state,detail='',percent=null){modelState=state;modelDetail=detail;modelPercent=percent;paintModelState();}
function paintModelState(){el('modelHint65').textContent=mode()==='m10'?'Fachlich optimiert · offline nutzbar':'Spracherkennung des Browsers';const m10=mode()==='m10', labels={checking:'DSLV-Sprachmodell · prüft …',waiting:'DSLV-Sprachmodell · wartet auf App-Speicher',offline:'⚠ DSLV-Sprachmodell fehlt · Offline-Erkennung nicht verfügbar – einrichten',catalog:'DSLV-Sprachmodell · Download wird vorbereitet …',download:'DSLV-Sprachmodell · Download '+(modelPercent==null?'…':Math.floor(modelPercent)+' %'),verify:'DSLV-Sprachmodell · prüft Modell …',loading:'DSLV-Sprachmodell · initialisiert …',ready:'✓ DSLV-Sprachmodell · offline verfügbar',error:'⚠ DSLV-Sprachmodell · Fehler – erneut versuchen'};const label=m10?(labels[modelState]||'DSLV-Sprachmodell · prüft …'):'Browser-Erkennung (Diagnose)';for(const b of modelButtons){const text=b.id==='modelStatus64-management'&&m10&&modelState==='ready'?'Sprachmodell\n✓ verfügbar':label;if(b.textContent!==text)b.textContent=text;b.dataset.modelState=m10?modelState:'browser';b.title=modelDetail;b.hidden=(b.id==='modelStatus64-eval'&&(!m10||modelState==='ready'))||(b.id==='modelStatus64-management'&&screen!=='management');}const mic=el('mic');mic.dataset.model64=m10?modelState:'browser';mic.dataset.modelLabel64=m10?(modelState==='download'&&modelPercent!=null?Math.floor(modelPercent)+'%':modelState==='ready'?'DSLV':modelState==='error'||modelState==='offline'?'DSLV !':'DSLV …'):'';el('model63').textContent=modelDetail;el('download63').hidden=!m10||!['download','verify','loading','catalog'].includes(modelState);if(modelPercent==null)el('download63').removeAttribute('value');else el('download63').value=modelPercent;el('install63').textContent=modelState==='ready'?'DSLV-Sprachmodell erneut prüfen':modelState==='error'||modelState==='offline'?'Erneut versuchen':'DSLV-Sprachmodell herunterladen & prüfen';el('install63').disabled=setupBusy;paintTestModel72();}

function mode(){return cfg.mode==='m10'?'m10':'browser';}
function validCatalog(data){const m=data?.models?.find(x=>x.id===MODEL_ID);if(data?.schema!==1||!m||m.index!==4||m.weight!==0.5||m.sha256!==MODEL_SHA68||!(/^[a-f0-9]{64}$/).test(m.sha256)||m.archive!==MODEL_ID+'-'+m.sha256.slice(0,12)+'.tar.gz'||!Number.isSafeInteger(m.bytes)||m.bytes<1e6||m.bytes>100*1024*1024)throw Error('Sprachmodell-Katalogeintrag ungültig');return m;}
async function getMeta(){const c=await caches.open(CACHE),r=await c.match(url('manifest.json'));if(!r)return null;let m;try{m=await r.json();validCatalog({schema:1,models:[m]});}catch{return null;}const a=await c.match(url(m.archive)),lib=await c.match(url('vosk.js'));if(!a||!lib||a.headers.get('x-nb-sha256')!==m.sha256||a.headers.get('content-length')!==String(m.bytes))return null;if(lib.headers.get('x-nb-sha256')!==LIB_SHA68){try{await c.put(url('vosk.js'),await verifyLib68(lib));}catch{return null;}}return m;}
async function updateModel(){if(installTask)return null;try{const m=await getMeta();if(installTask)return m;showModelState(m?.smoke?'ready':m?'checking':navigator.onLine?'checking':'offline',m?.smoke?`DSLV-Sprachmodell · ${(m.bytes/1048576).toFixed(1)} MiB · Decoder geprüft, offline gespeichert`:m?'Archiv gespeichert, Decoder-Prüfung ausstehend':navigator.onLine?'DSLV-Sprachmodell noch nicht eingerichtet. Automatischer Download.':'DSLV-Sprachmodell fehlt – Internetverbindung erforderlich.');return m;}catch(e){if(!installTask)showModelState('error','Lokaler Modellspeicher nicht verfügbar: '+e.message);return null;}}
async function waitController(){if(navigator.serviceWorker?.controller)return;if(!navigator.serviceWorker)throw Error('Service Worker nicht verfügbar');showModelState('waiting','Offline-Speicher wird aktiviert …');await new Promise((resolve,reject)=>{let timer;const clean=()=>{clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',check);};const check=()=>{if(navigator.serviceWorker.controller){clean();resolve();}};timer=setTimeout(()=>{clean();reject(Error('App-Speicher noch nicht aktiv. App neu laden und erneut versuchen.'));},20000);navigator.serviceWorker.addEventListener('controllerchange',check);check();});}
async function fetchAsset(local,remote){const a=await fetch(local,{cache:'no-store'}).catch(()=>null);if(a?.ok&&!a.headers.get('content-type')?.includes('text/html'))return a;const b=await fetch(remote,{cache:'no-store',mode:'cors'});if(!b.ok)throw Error('HTTP '+b.status+' · '+remote);return b;}
async function verify(r,m){let buffer;if(r.body?.getReader){const reader=r.body.getReader(),out=new Uint8Array(m.bytes);let pos=0;try{for(;;){const {done,value}=await reader.read();if(done)break;if(pos+value.length>out.length)throw Error('Archiv größer als Katalog');out.set(value,pos);pos+=value.length;showModelState('download',`DSLV-Sprachmodell · ${(pos/1048576).toFixed(1)} / ${(m.bytes/1048576).toFixed(1)} MiB`,100*pos/m.bytes);}if(pos!==m.bytes)throw Error('Download unvollständig');buffer=out.buffer;}finally{try{await reader.cancel();}catch{}}}else buffer=await r.arrayBuffer();showModelState('verify','SHA-256 und Modellarchiv werden geprüft …',100);const b=new Uint8Array(buffer);if(b.length!==m.bytes||b[0]!==31||b[1]!==139)throw Error('Ungültiges GZIP-Modellarchiv');const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),x=>x.toString(16).padStart(2,'0')).join('');if(sha!==m.sha256)throw Error('SHA-256 stimmt nicht überein');return buffer;}
async function loadModel(){if(model)return model;if(loading)return loading;loading=(async()=>{const m=await getMeta();if(!m)throw Error('DSLV-Sprachmodell zuerst herunterladen');if(!navigator.serviceWorker?.controller)throw Error('App einmal neu laden, damit Offline-Speicher aktiv ist');const out=await NotenblattVosk.loadModel(url(m.archive));const lex=await fetch('./m10-lexicon.txt').then(r=>{if(!r.ok)throw Error('Fachwortliste fehlt');return r.text();});correction=NotenblattP1(lex);model=out.model;return model;})();try{return await loading;}finally{loading=null;}}
function smoke(m){return new Promise((resolve,reject)=>{let r;let timer=setTimeout(()=>{r?.remove();reject(Error('Decoder-Prüfung: Zeitüberschreitung'));},20000);const finish=(error)=>{clearTimeout(timer);error?reject(error):resolve();};try{r=NotenblattVosk.openField(m,16000,{onFinal:()=>finish(),onError:finish});if(!r.feed(new Float32Array(16000)))throw Error('Decoder nahm Audiopaket nicht an');r.finish();}catch(e){finish(e);}});}
function install(force=false){if(installTask)return installTask;setupBusy=true;showModelState('checking','Lokaler Sprachmodellspeicher wird geprüft …');installTask=(async()=>{try{let m=await getMeta(),c=await caches.open(CACHE);if(m?.smoke&&!force){showModelState('ready',`DSLV-Sprachmodell · ${(m.bytes/1048576).toFixed(1)} MiB · Decoder geprüft, offline gespeichert`,100);return true;}if(!m&&!navigator.onLine){showModelState('offline','DSLV-Sprachmodell fehlt – Download startet automatisch, sobald Internet verfügbar ist.');return false;}await waitController();if(m&&force){await c.put(url('manifest.json'),new Response(JSON.stringify({...m,smoke:false}),{headers:{'content-type':'application/json'}}));if(!engine.active&&!inkField){try{model?.terminate();}catch{}model=null;}}if(!m){await navigator.storage?.persist?.().catch(()=>{});showModelState('catalog','Modellkatalog wird geladen …');const catalog=await fetchAsset('./m10-dist/setup-v10.json',ROOT+'models/phase2/setup-v10.json');m=validCatalog(await catalog.json());showModelState('download','Vosk-Laufzeit wird heruntergeladen …');const lib=await fetchAsset('./m10-dist/vosk.js',ROOT+'vendor/vosk.js');const verifiedLib=await verifyLib68(lib);showModelState('download',`DSLV-Sprachmodell · ${(m.bytes/1048576).toFixed(1)} MiB`,0);const r=await fetchAsset('./m10-dist/'+m.archive,ROOT+'models/phase2/'+m.archive);const bytes=await verify(r,m);await c.put(url('vosk.js'),verifiedLib);await c.put(url(m.archive),new Response(bytes,{headers:{'content-type':'application/octet-stream','content-length':String(m.bytes),'x-nb-sha256':m.sha256}}));await c.put(url('manifest.json'),new Response(JSON.stringify({...m,smoke:false}),{headers:{'content-type':'application/json'}}));}showModelState('loading','Decoder wird initialisiert und geprüft …');try{await smoke(await loadModel());}catch(e){try{model?.terminate();}catch{}model=null;if(!navigator.onLine||!String(e.message).match(/Vosk|Bibliothek/i))throw e;const lib=await fetchAsset('./m10-dist/vosk.js',ROOT+'vendor/vosk.js');await c.put(url('vosk.js'),await verifyLib68(lib));await smoke(await loadModel());}await c.put(url('manifest.json'),new Response(JSON.stringify({...m,smoke:true}),{headers:{'content-type':'application/json'}}));showModelState('ready',`DSLV-Sprachmodell · ${(m.bytes/1048576).toFixed(1)} MiB · Decoder geprüft, offline gespeichert`,100);status('DSLV-Sprachmodell eingerichtet. Offline-Kaltstart im Flugmodus auf dem Endgerät prüfen.');return true;}catch(e){const offline=!navigator.onLine;showModelState(offline?'offline':'error',offline?'Internetverbindung unterbrochen – Download wird bei Verbindung erneut versucht.':'Einrichtung fehlgeschlagen: '+e.message);status(modelDetail+' · Standard-Sprachmodell bleibt manuell verfügbar.');return false;}finally{setupBusy=false;installTask=null;paintModelState();}})();return installTask;}
function autoInstall(){if(mode()!=='m10'||document.hidden||autoAttempted)return;autoAttempted=true;void install();}
function retryOnline(){autoAttempted=false;autoInstall();}
window.addEventListener('online',retryOnline);document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(modelState==='offline')autoAttempted=false;autoInstall();}});navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(modelState==='error'&&modelDetail.includes('App-Speicher'))retryOnline();});
function paint(){
 let c=null;try{c=ctx956();}catch{}
 const value=engine.active&&c?.valid956?(mode()==='m10'?(ready?'ready':'wait'):(browserAudio&&['ready','speech'].includes(engine.state)?'ready':'wait')):'';
 const nodes=new Set();
 if(value==='ready'){
  const node=commentNode956(c);
  const target=node?.closest('.area65')||node?.closest('button.comment,button.general,.lpShared930,.lp-title931')||node;
  if(target)nodes.add(target);
 }
 for(const old of document.querySelectorAll('#sheet [data-ready63]'))if(!nodes.has(old))delete old.dataset.ready63;
 for(const node of nodes)node.dataset.ready63='ready';
 const b=el('mic');if(value)b.dataset.ready63=value;else delete b.dataset.ready63;
}
window.nbBrowserAudio63=v=>{browserAudio=v;paint();};
const baseVariant=variant956;variant956=function(){return mode()==='m10'?'60':baseVariant();};
const browserStart=engine.start.bind(engine),browserStop=engine.stop.bind(engine),browserSchedule=engine.schedule.bind(engine),baseState=engine.stateTo.bind(engine);
engine.stateTo=function(s,t){if(s==='starting'||s==='off'||s==='error')browserAudio=false;baseState(s,t);paint();};
function meter(packet){if(!packet?.data?.length)return;const now=performance.now();if(now-meterAt<100)return;meterAt=now;let sum=0,peak=0;for(const x of packet.data){sum+=x*x;peak=Math.max(peak,Math.abs(x));}const db=Math.round(20*Math.log10(Math.max(1e-5,Math.sqrt(sum/packet.data.length))));el('level63').value=Math.max(0,Math.min(60,db+60));if(capture&&engine.active&&mode()==='m10'){const b=el('mic');b.dataset.meter63='1';b.style.setProperty('--level63',Math.max(0,Math.min(100,(db+60)/60*100))+'%');}el('levelText63').textContent=`Pegel: ${db} dBFS${peak>=.99?' · Übersteuerung':''}`;}
async function devices(){if(!navigator.mediaDevices?.enumerateDevices)return;const ds=(await navigator.mediaDevices.enumerateDevices()).filter(x=>x.kind==='audioinput');const sel=el('device63');sel.replaceChildren(new Option('Automatisch (Systemstandard)',''));for(const [i,x] of ds.entries()){if(!x.deviceId||x.deviceId==='default'||x.deviceId==='communications')continue;sel.append(new Option(x.label||`Audioeingang ${i+1}`,x.deviceId));}if(cfg.device&&!Array.from(sel.options).some(o=>o.value===cfg.device))sel.append(new Option('Gewählter Eingang nicht verfügbar',cfg.device));sel.value=cfg.device;const testSel=el('testDevice72');if(testSel){testSel.replaceChildren(...Array.from(sel.options).map(o=>new Option(o.text,o.value)));testSel.value=cfg.device;}const handle=capture||probe||testCapture72;if(handle){const t=handle.stream.getAudioTracks()[0],s=t.getSettings(),id=s.deviceId;const name=t.label||ds.find(x=>x.deviceId===id)?.label||'Name nicht offengelegt';const desc=`Aktiver Eingang laut Browser: ${name} · ${t.readyState==='live'&&!t.muted?'verbunden':'unterbrochen'}${cfg.device?(id? id===cfg.device?' · Auswahl bestätigt':' · abweichende ID':' · Geräte-ID nicht offengelegt'):''}`;el('source63').textContent=desc;if(engine.active&&mode()==='m10'){el('mic').title=desc+' · lang drücken: Einstellungen';if(lastDevice&&lastDevice!==desc){el('status').textContent=desc;}if(cfg.device&&id&&id!==cfg.device){stopM10('Mikrofoneingang hat gewechselt – bitte prüfen',true);}}lastDevice=desc;}}
function closeProbe(){probeGen++;if(probe)NotenblattVosk.closeCapture(probe);probe=null;probing=false;clearInterval(probeTimer);probeTimer=null;el('probe63').textContent='Mikrofon prüfen';el('level63').value=0;el('source63').textContent='Aktiver Eingang: nicht geöffnet';}
async function testMic(){if(probe||probing){closeProbe();return;}const g=++probeGen;probing=true;try{const h=await NotenblattVosk.openCapture({deviceId:cfg.device,onAudio:meter,onState:()=>void devices().catch(()=>{})});if(g!==probeGen||!d.open||document.hidden){h.close();return;}probe=h;el('probe63').textContent='Mikrofontest beenden';await devices();probeTimer=setInterval(()=>void devices().catch(()=>{}),1000);}catch(e){if(g===probeGen)status('Mikrofon: '+e.message);}finally{if(g===probeGen)probing=false;}}
function clearPreview(f){hybrid956.previews.delete(f.id);schedulePreview960();}
let serial=0,closing=[],processed=0,lastFinish=null;
// Every open decoder remains tracked until its final callback actually commits.
const inFlight76=new Set();
function finishField(f){if(!f||f.finishing)return;f.finishing=true;clearTimeout(f.boundaryTimer);if(field===f){field=null;ready=false;}closing=closing.filter(x=>x!==f);if(!f.fed){f.decoder?.remove();clearPreview(f);f.release();return;}pending.add(f);f.timer=setTimeout(()=>{pending.delete(f);f.decoder?.remove();clearPreview(f);if(f.text)recover956({ctx:f.ctx,candidates:[],text:f.text},'DSLV: Abschluss fehlgeschlagen');f.release(false);},20000);f.decoder.finish();}
function newField(c,frame,previous=lastFinish){let release;const done=new Promise(resolve=>{release=resolve;});const f={done,release:null,previous,voiceEnd:null,silenceFloor:-58,id:'m10-'+(++serial),ctx:c,text:'',fed:false,decoder:null,p1:cfg.p1,start:frame,end:Infinity};let settled76=false;f.release=(ok=true)=>{if(settled76)return;settled76=true;inFlight76.delete(f);release(ok);};inFlight76.add(f);field=f;lastFinish=done;try{f.decoder=NotenblattVosk.openField(model,capture.ctx.sampleRate,{onPartial:raw=>{f.text=raw;if(raw&&!f.ctx.voice71){hybrid956.previews.set(f.id,{...f,cross:false});schedulePreview960();}},onFinal:raw=>{clearTimeout(f.timer);pending.delete(f);clearPreview(f);const text=f.p1&&correction?correction(raw):raw;const commit=()=>{let ok=true;try{if(text.trim()){ok=f.ctx.voice71?dispatchVoice71(text,f.ctx)!==false:commit956({ctx:f.ctx,text,candidates:[],m10:true})!==false;}}catch(e){ok=false;recover956({ctx:f.ctx,text,candidates:[]},'Diktat konnte nicht übernommen werden');}finally{f.release(ok);}};if(f.previous)f.previous.then(commit,commit);else commit();},onError:e=>{f.release(false);clearTimeout(f.timer);pending.delete(f);clearPreview(f);closing=closing.filter(x=>x!==f);clearTimeout(f.boundaryTimer);if(field===f){field=null;ready=false;stopM10('DSLV: '+e.message,true);}else if(f.text)recover956({ctx:f.ctx,text:f.text,candidates:[]},'DSLV: '+e.message);}});}catch(e){f.release(false);if(field===f)field=null;throw e;}}
function frameNow(){return Math.max(processed,Math.round(capture.ctx.currentTime*capture.ctx.sampleRate));}
function routeTarget(){if(!engine.active||mode()!=='m10'||!capture||!model)return;let c=ctx956();if(inkLocked962()||!c?.valid956)c=null;if(!field&&!c){if(engine.state!=='ready')engine.stateTo('ready','Mikrofon aktiv · Bewertungsfeld wählen');return;}if(field?.ctx.key956===c?.key956&&field?.ctx.record956===c?.record956&&field?.ctx.lpObject955===c?.lpObject955)return;const boundary=frameNow(),old=field;field=null;ready=false;if(old){old.end=boundary;closing.push(old);old.boundaryTimer=setTimeout(()=>finishField(old),250);if(processed>=boundary)finishField(old);}if(c){engine.stateTo('starting','DSLV: Feld wird vorbereitet');try{newField(c,boundary);}catch(e){stopM10(e.message,true);}}else engine.stateTo('ready','Mikrofon aktiv · Bewertungsfeld wählen');paint();}
function audio(packet){if(!engine.active||mode()!=='m10'||document.hidden)return;meter(packet);routeTarget();const start=packet.start,end=start+packet.data.length;for(const f of [...closing,...(field?[field]:[])]){const a=Math.max(start,f.start),b=Math.min(end,f.end);if(b>a&&f.decoder.feed(packet.data.slice(a-start,b-start))){f.fed=true;if(f===field&&!ready){ready=true;engine.stateTo('ready','DSLV: Aufnahmebereit');paint();}}if(f.end<=end)finishField(f);}processed=Math.max(processed,end);const f=field;if(!f||!f.fed||!packet.data.length)return;let sum=0;for(const x of packet.data)sum+=x*x;const db=20*Math.log10(Math.max(1e-6,Math.sqrt(sum/packet.data.length)));const threshold=Math.max(-48,Math.min(-28,f.silenceFloor+12));if(db>threshold){f.voiceEnd=end;}else{f.silenceFloor=.98*f.silenceFloor+.02*db;}if(f.voiceEnd!=null&&end-f.voiceEnd>=capture.ctx.sampleRate&&f.text.trim()){const c=f.ctx;finishField(f);try{newField(c,end,f.done);ready=false;engine.stateTo('starting','DSLV: Feld wird vorbereitet');}catch(e){stopM10(e.message,true);}}}
// 6b: experimental monitor. Disabling restores legacy M10 start/stop behavior; 6a is independent.
function watchDecision78({now,last,started,captureReady,modelReady,failed,attempts}){
 if(!captureReady)return now-started>=25000?'fail':'wait';
 if(!modelReady)return 'wait';
 if(!failed&&now-last<1500)return 'healthy';
 if(!failed&&now-last<3500)return 'pending';
 return attempts>=1?'fail':'recover';
}
let watch78=null,watchTimer78=null,recoveryAttempts78=0,healthySince78=0;
function watchAllowed78(){
 if(cfg.recovery78===false||mode()!=='m10'||screen!=='eval'||document.hidden||prefs.micManualOff74||mode951()==='ink'||$('modal').open||inkLocked962()||!session||session.ended)return false;
 return !!ctx956()?.valid956;
}
function clearWatch78(){
 clearInterval(watchTimer78);watchTimer78=null;watch78=null;healthySince78=0;
}
function watchAudio78(g,packet){
 if(g!==generation||!engine.active)return;
 if(watch78&&packet?.data?.length){
   const now=performance.now(),previous=watch78.last;watch78.last=now;watch78.failed=false;
   if(now-previous>1500||!healthySince78)healthySince78=now;
   if(now-healthySince78>5000)recoveryAttempts78=0;
 }
 audio(packet);
}
function tickWatch78(){
 if(!watch78||watch78.g!==generation||!engine.active||cfg.recovery78===false||document.hidden)return;
 const now=performance.now(),tracks=capture?.stream?.getAudioTracks()||[];
 const ended=!!capture&&(tracks.length===0||tracks.some(t=>t.readyState==='ended'));
 const blocked=!!capture&&(capture.ctx.state!=='running'||tracks.some(t=>t.muted));
 if(blocked){watch78.blockedAt??=now;}else watch78.blockedAt=null;
 const failed=ended||(watch78.blockedAt!=null&&now-watch78.blockedAt>=2000);
 if(blocked||failed)healthySince78=0;
 const decision=watchDecision78({now,last:watch78.last,started:watch78.started,captureReady:!!capture,modelReady:!!model,failed,attempts:recoveryAttempts78});
 if(blocked&&!failed){ready=false;if(engine.state!=='starting')engine.stateTo('starting','DSLV: Audioübertragung unterbrochen');paint();return;}
 if(decision==='healthy'||decision==='wait')return;
 // No blue marker if no audio has arrived; stopped/hidden/handwriting/invalid targets never auto-start.
 ready=false;
 if(decision==='pending'){if(engine.state!=='starting')engine.stateTo('starting','DSLV: Audioübertragung unterbrochen');paint();return;}
 if(!watchAllowed78()){stopM10('Mikrofon unterbrochen – Diktierziel erneut antippen');return;}
 if(decision==='recover'){
  const attempts=recoveryAttempts78+1;diag956('Mikrofon-Wiederherstellung (TEST)',{attempts});
  stopM10('Audioübertragung unterbrochen – Wiederherstellung');recoveryAttempts78=attempts;
  void startM10(true);return;
 }
 stopM10('Mikrofon nicht verfügbar – erneut antippen',true);
 toast('Mikrofon unterbrochen – erneut antippen');
}
function stopM10(message='Mikrofon ausgeschaltet',error=false){clearWatch78();recoveryAttempts78=0;generation++;engine.active=false;for(const f of [...closing,...(field?[field]:[])])finishField(f);if(capture)capture.close();capture=null;ready=false;processed=0;clearInterval(deviceTimer);deviceTimer=null;el('mic').style.removeProperty('--level63');delete el('mic').dataset.meter63;engine.stateTo(error?'error':'off',message);paint();}
async function startM10(recovering=false){if(engine.active)return true;engine.active=true;ready=false;const g=++generation;if(!recovering)recoveryAttempts78=0;if(cfg.recovery78!==false){const now=performance.now();watch78={g,started:now,last:now,failed:false,blockedAt:null};watchTimer78=setInterval(tickWatch78,500);}engine.stateTo('starting','DSLV-Sprachmodell startet');try{const meta=await getMeta();if(!meta?.smoke){if(g===generation){stopM10('DSLV-Sprachmodell wird vorbereitet – Status beachten; danach Mikrofon erneut antippen');if(!installTask&&modelState!=='error')void install();}return false;}if(g!==generation||!engine.active||document.hidden){if(cfg.recovery78!==false&&g===generation&&engine.active)stopM10();return false;}const h=await NotenblattVosk.openCapture({deviceId:cfg.device,onAudio:p=>{if(cfg.recovery78===false)audio(p);else watchAudio78(g,p);},onState:()=>{if(g!==generation||!engine.active)return;if(cfg.recovery78===false){if(capture&&capture.stream.getAudioTracks().some(t=>t.readyState==='ended'||t.muted))stopM10('Mikrofon getrennt – erneut antippen',true);}else tickWatch78();}});if(g!==generation||!engine.active||document.hidden){h.close();if(cfg.recovery78!==false&&g===generation&&engine.active)stopM10();return false;}capture=h;await loadModel();if(g!==generation||!engine.active||document.hidden){if(cfg.recovery78!==false&&g===generation&&engine.active)stopM10();return false;}if(watch78){watch78.last=performance.now();watch78.blockedAt=null;}routeTarget();await devices().catch(()=>{});if(g!==generation||!engine.active)return false;deviceTimer=setInterval(()=>void devices().catch(()=>{}),1000);return true;}catch(e){if(g===generation){stopM10(e.message,true);if(/Modell|Vosk|Decoder|Bibliothek|Archiv|Fachwortliste/i.test(e.message)){try{const m=await getMeta();if(m){const c=await caches.open(CACHE);await c.put(url('manifest.json'),new Response(JSON.stringify({...m,smoke:false}),{headers:{'content-type':'application/json'}}));}}catch{}showModelState('error','DSLV-Sprachmodell konnte nicht gestartet werden: '+e.message);}}return false;}}
engine.start=function(){if(mode()==='m10'){void startM10();return true;}return browserStart();};engine.stop=function(){if(mode()==='m10')stopM10();else browserStop();};engine.schedule=function(ms,msg){if(mode()!=='m10')return browserSchedule(ms,msg);};
// Drain the existing draft before its clone is persisted. Keep context alive until commit.
async function flushEdit76(draft){
 if(mode()==='m10'){
  const wait=[...inFlight76].filter(f=>f.ctx?.draft===draft).map(f=>f.done);
  // Close the capture and finalize even the current field, without resetting its target.
  engine.stop();
  return (await Promise.all(wait)).every(ok=>ok!==false);
 }
 const sr=engine.sr;
 if(!engine.active||!sr){engine.stop();return true;}
 return new Promise(resolve=>{
  let settled=false,interim=engine.state==='speech';
  const finish=ok=>{if(settled)return;settled=true;clearTimeout(timer);if(engine.sr===sr)browserStop();resolve(ok);};
  const timer=setTimeout(()=>finish(false),12000);
  const oldResult=sr.onresult;
  sr.onresult=e=>{
   oldResult?.call(sr,e);
   interim=Array.from(e.results||[]).some(x=>!x.isFinal);
  };
  sr.onend=()=>finish(!interim&&!engine.router956?.slots.some(x=>!x.finished));
  sr.onerror=e=>finish(e?.error==='no-speech'&&!interim&&!engine.router956?.slots.some(x=>!x.finished));
  engine.clearWatch();
  try{sr.stop();}catch(e){finish(false);}
 });
}
window.notenblattFlushEdit76=flushEdit76;
const targetBase=target956;target956=function(){targetBase();if(mode()==='m10')routeTarget();paint();};
// Reapply indicator to DOM recreated by rendering, without changing layout.
const observer=new MutationObserver(()=>paint());observer.observe(el('sheet'),{childList:true,subtree:true});
function openTechnical72(){if(d.open)return;stopSpeechTest72(true);if(engine.active)stopMic();closeProbe();el('mode63').value=mode();el('p163').checked=cfg.p1;el('recoveryToggle78').checked=cfg.recovery78!==false;el('p163').disabled=mode()!=='m10';if(!setupBusy)status(modelState==='error'?modelDetail:'');el('diagRecord72').checked=!!prefs.hybridDiag956;d.showModal();paintModelState();if(!setupBusy&&!['error','offline'].includes(modelState))void updateModel().then(m=>{if(mode()==='m10'&&!m?.smoke)autoInstall();});void devices().catch(()=>{});}
function openSettings(){if(typeof openSpeechTest72==='function')openSpeechTest72();}
el('recoveryToggle78').onchange=()=>{cfg.recovery78=el('recoveryToggle78').checked;store();};el('mode63').onchange=()=>{cfg.mode=el('mode63').value;store();el('p163').disabled=mode()!=='m10';paintModelState();if(mode()==='m10'){autoAttempted=false;autoInstall();}};el('p163').onchange=()=>{cfg.p1=el('p163').checked;store();};el('device63').onchange=()=>{closeProbe();cfg.device=el('device63').value;store();};el('probe63').onclick=testMic;el('refresh63').onclick=()=>void devices().catch(e=>status(e.message));el('install63').onclick=()=>{autoAttempted=true;void install(true);};el('close63').onclick=()=>d.close();d.addEventListener('close',closeProbe);navigator.mediaDevices?.addEventListener?.('devicechange',()=>void devices().catch(()=>{}));document.addEventListener('visibilitychange',()=>{if(document.hidden)closeProbe();});window.addEventListener('pagehide',closeProbe);
// Short tap stays V62; long press or right-click opens settings. No additional permanent UI.
const b=el('mic');let hold=null,swallow=false;b.addEventListener('pointerdown',()=>{swallow=false;hold=setTimeout(()=>{swallow=true;openSettings();},550);});for(const evt of ['pointerup','pointercancel','pointerleave'])b.addEventListener(evt,()=>clearTimeout(hold));b.addEventListener('click',e=>{if(swallow){e.stopImmediatePropagation();e.preventDefault();swallow=false;}},true);b.addEventListener('contextmenu',e=>{e.preventDefault();clearTimeout(hold);swallow=true;openSettings();});b.addEventListener('keydown',e=>{if(e.key==='F2'){e.preventDefault();openSettings();}});b.title+=' · lang drücken: Einstellungen';
// M10 also available during handwriting transcription; the original Browser handler stays available.
const inkBrowser=el('inkMic961').onclick, stopInkBase=inkStopSR961;let inkCapture=null,inkField=null,inkToken=0,inkEnding=false,inkTimer=null;
inkStopSR961=function(){inkToken++;clearTimeout(inkTimer);inkEnding=false;if(inkCapture)inkCapture.close();inkCapture=null;inkField?.remove();inkField=null;stopInkBase();};
el('inkMic961').onclick=async()=>{if(mode()!=='m10')return inkBrowser();if(inkEnding)return;if(inkField){inkEnding=true;inkCapture?.close();inkCapture=null;inkTimer=setTimeout(()=>{inkStopSR961();el('inkStatus961').textContent='DSLV: Abschluss fehlgeschlagen; Text bitte prüfen.';},20000);inkField.finish();return;}if(inkCapture)return;const g=++inkToken;let active=inkActive961;el('inkApply961').disabled=true;el('inkStatus961').textContent='DSLV-Sprachmodell startet …';try{const m=await getMeta();if(!m?.smoke){if(!installTask&&modelState!=='error')void install();throw Error('DSLV-Sprachmodell wird vorbereitet – Downloadstatus prüfen, danach Mikrofon erneut antippen');}const h=await NotenblattVosk.openCapture({deviceId:cfg.device,onAudio:p=>{if(g===inkToken&&!inkEnding&&inkField?.feed(p.data))el('inkStatus961').textContent='DSLV: Aufnahmebereit';}});if(g!==inkToken||!inkDialog961.open||active!==inkActive961){h.close();return;}inkCapture=h;const mod=await loadModel();if(g!==inkToken||!inkDialog961.open||active!==inkActive961)return;inkField=NotenblattVosk.openField(mod,h.ctx.sampleRate,{onFinal:raw=>{if(g!==inkToken||active!==inkActive961)return;const text=cfg.p1&&correction?correction(raw):raw;el('inkText961').value=inkJoin961(el('inkText961').value,text);inkStopSR961();el('inkStatus961').textContent='Text prüfen und übernehmen';},onError:e=>{inkStopSR961();el('inkStatus961').textContent=e.message;}});el('inkMic961').setAttribute('aria-pressed','true');}catch(e){if(g===inkToken){inkStopSR961();el('inkStatus961').textContent=e.message;}}};
el('inkText961').addEventListener('focus',()=>{if(mode()==='m10'&&inkField&&!inkEnding)el('inkMic961').click();});
// Isolated speech test: actual M10 microphone + decoder, separate scratch rows. No exam mutation.
let testCapture72=null,testModel72=null,testGen72=0,testStartToken72=0,testActive72=null,testStarting72=false,testDesired72=null,testProcessed72=0,testSegments72=[],testClosing72=[];
function paintTestModel72(){
 const b=el('testModelStatus72');if(!b)return;
 const ready=modelState==='ready';b.dataset.ready=String(ready);b.innerHTML=ready?'<span class="check72">✓</span> Offline verfügbar':esc(modelState==='error'?'Nicht verfügbar':modelState==='offline'?'Noch nicht heruntergeladen':modelState==='download'?'Download '+(modelPercent==null?'…':Math.floor(modelPercent)+' %'):'Wird vorbereitet …');
 const action=el('testInstall72');action.hidden=ready||setupBusy;action.textContent=modelState==='error'?'Erneut prüfen':'Sprachmodell herunterladen';action.disabled=setupBusy;el('testDownload72').hidden=!(setupBusy&&modelPercent!=null);if(modelPercent!=null)el('testDownload72').value=modelPercent;
}
function testStatus72(t){const elx=el('testStatus72');if(elx){elx.textContent=t;elx.hidden=!t;}}
function testPaint72(){
 for(const i of [0,1]){const area=el('testComment'+i+'72');if(!area)continue;const active=testDesired72?.row===i,ready=active&&testActive72?.row===i&&testActive72.fed;area.dataset.state=active?(ready?'ready':'wait'):'';area.textContent=testSegments72.filter(f=>f.row===i).map(f=>f.final??f.partial??'').filter(Boolean).join('; ');area.setAttribute('aria-label','Kommentar '+(i+1)+(ready?', aufnahmebereit':''));}
 const end=el('testEnd72');if(end){end.textContent=testCapture72||testStarting72?'Test beenden':'Test zurücksetzen';end.disabled=!testCapture72&&!testStarting72&&!testSegments72.length&&!el('speechTest72').querySelector('[aria-pressed=true]');}
}
function endTestField72(f,finish=true){if(!f||f.ended)return;f.ended=true;clearTimeout(f.boundaryTimer);testClosing72=testClosing72.filter(x=>x!==f);if(testActive72===f)testActive72=null;if(!finish||!f.fed){f.decoder?.remove();return;}f.timer=setTimeout(()=>{f.decoder?.remove();f.final=f.partial||'';testStatus72('Abschluss der Erkennung nicht vollständig.');testPaint72();},20000);f.decoder.finish();}
function testBoundary72(){return Math.max(testProcessed72,Math.round(testCapture72.ctx.currentTime*testCapture72.ctx.sampleRate));}
function testRoute72(sel){
 if(!testCapture72||!testModel72||!sel)return;
 const boundary=testBoundary72(),old=testActive72;testActive72=null;
 if(old){old.end=boundary;testClosing72.push(old);old.boundaryTimer=setTimeout(()=>endTestField72(old),250);if(testProcessed72>=boundary)endTestField72(old);}
 const g=testGen72,f={row:sel.row,start:boundary,end:Infinity,fed:false,partial:'',final:null};testSegments72.push(f);
 try{f.decoder=NotenblattVosk.openField(testModel72,testCapture72.ctx.sampleRate,{onPartial:raw=>{if(g===testGen72){f.partial=raw;testPaint72();}},onFinal:raw=>{clearTimeout(f.timer);if(g===testGen72){f.final=cfg.p1&&correction?correction(raw):raw;testPaint72();}},onError:e=>{clearTimeout(f.timer);if(g===testGen72){testStatus72('Spracherkennung: '+e.message);stopSpeechTest72(true);}}});testActive72=f;testPaint72();}catch(e){testStatus72(e.message);stopSpeechTest72(true);}
}
function testAudio72(p){
 if(screen!=='speech72'||document.hidden||!testCapture72)return;meter(p);
 const end=p.start+p.data.length;
 for(const f of [...testClosing72,...(testActive72?[testActive72]:[])]){if(f.ended)continue;const a=Math.max(p.start,f.start),b=Math.min(end,f.end);if(b>a&&f.decoder.feed(p.data.slice(a-p.start,b-p.start))){const first=!f.fed;f.fed=true;if(first&&f===testActive72){testStatus72('Aufnahmebereit');testPaint72();}}if(f.end<=end)endTestField72(f);}
 testProcessed72=Math.max(testProcessed72,end);
}
async function testSelect72(row,grade){
 testDesired72={row,grade};const wrap=el('testRow'+row+'72');for(const b of wrap.querySelectorAll('button[data-testgrade]'))b.setAttribute('aria-pressed',String(b.dataset.testgrade===grade));testPaint72();
 if(testCapture72&&testModel72){testRoute72(testDesired72);return;}
 if(testStarting72)return;
 if(modelState!=='ready'){testStatus72('Bitte zuerst das Sprachmodell herunterladen.');testDesired72=null;testPaint72();return;}
 testStarting72=true;testStatus72('Mikrofon wird vorbereitet …');testPaint72();const g=++testStartToken72;
 // Preserve pending recognition on microphone restart; reset invalidates all callbacks.
 try{const h=await NotenblattVosk.openCapture({deviceId:cfg.device,onAudio:testAudio72,onState:()=>{if(testCapture72&&testCapture72.stream.getAudioTracks().some(t=>t.readyState==='ended'||t.muted)){stopSpeechTest72(true);testStatus72('Mikrofon getrennt – erneut antippen.');}}});if(g!==testStartToken72||!testStarting72||screen!=='speech72'||document.hidden){h.close();return;}testCapture72=h;testModel72=await loadModel();if(g!==testStartToken72||!testStarting72||screen!=='speech72'||document.hidden)return;testStarting72=false;testProcessed72=0;void devices().catch(()=>{});testRoute72(testDesired72);}
 catch(e){if(g===testStartToken72){stopSpeechTest72(true);testStatus72('Mikrofon oder Sprachmodell: '+e.message);}}
}
function stopSpeechTest72(keep=false){
 testStartToken72++;testStarting72=false;testDesired72=null;
 for(const f of [...testClosing72,...(testActive72?[testActive72]:[])])endTestField72(f,keep);
 if(testCapture72)testCapture72.close();testCapture72=null;testModel72=null;testClosing72=[];testActive72=null;testProcessed72=0;
 if(!keep){testGen72++;for(const f of testSegments72){clearTimeout(f.timer);f.decoder?.remove();}testSegments72=[];}
 testPaint72();
}
function renderSpeechTest72(){
 stopSpeechTest72(false);
 const root=el('speechTest72');
 root.innerHTML=`<div class="speechScroll72"><div class="modelCard72"><div class="modelTitle72"><b>DSLV-Sprachmodell</b><span id="testModelStatus72"></span></div><p>Das Sprachmodell bevorzugt DSLV-Fachbegriffe und ist auf kurze Sätze und Stichworte ausgelegt. Grammatikalisch korrekte Sätze sind nicht erforderlich.</p><progress id="testDownload72" max="100" hidden></progress><button id="testInstall72" type="button" hidden>Sprachmodell herunterladen</button></div><label class="device72">Mikrofon<select id="testDevice72" aria-label="Mikrofon"><option value="">Automatisch (Systemstandard)</option></select></label><div class="testIntro76"><h2>Spracherkennung ausprobieren</h2><p>Nur zum Testen – keine echte Prüfung.</p><p>Zum Start eine Bewertung oder ein Kommentarfeld antippen, dann sprechen.</p><p>Blauer Kasten = Diktierziel bereit.</p></div>${['KB','DB'].map((name,i)=>`<div class="testRow72" id="testRow${i}72"><b>${name}</b><div class="testScale72">${['++','+','0','−','−−'].map((g,j)=>`<button data-testgrade="${j}" aria-label="${name} ${g}" aria-pressed="false">${g}</button>`).join('')}</div><button type="button" class="testComment72" id="testComment${i}72" aria-live="polite" aria-label="Kommentar ${i+1}"></button></div>`).join('')}<p id="testStatus72" role="status" hidden></p></div><button id="testEnd72" type="button" class="primary" disabled>Test beenden</button>`;
 for(const elx of root.querySelectorAll('[data-testgrade]'))elx.onclick=()=>testSelect72(elx.closest('.testRow72').id==='testRow072'?0:1,elx.dataset.testgrade);
 for(const row of [0,1])el('testComment'+row+'72').onclick=()=>{const selected=el('testRow'+row+'72').querySelector('[data-testgrade][aria-pressed="true"]');if(testDesired72?.row===row&&(testActive72?.row===row||testStarting72))return;void testSelect72(row,selected?.dataset.testgrade??null);};
 el('testDevice72').onchange=()=>{stopSpeechTest72(true);cfg.device=el('testDevice72').value;store();testStatus72('Mikrofon geändert. Bewertung erneut antippen.');};
 el('testInstall72').onclick=()=>{autoAttempted=true;void install(true);};
 el('testEnd72').onclick=()=>{if(testCapture72||testStarting72){stopSpeechTest72(true);testStatus72('Test beendet.');}else{stopSpeechTest72(false);root.querySelectorAll('[data-testgrade]').forEach(x=>x.setAttribute('aria-pressed','false'));testStatus72('');testPaint72();}};
 paintTestModel72();void devices().catch(()=>{});if(!setupBusy)void updateModel().then(m=>{if(!m?.smoke&&navigator.onLine){autoAttempted=false;void install();}});
}
el('diagRecord72').onchange=()=>{prefs.hybridDiag956=el('diagRecord72').checked;try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{}};
el('diagCopy72').onclick=async()=>{const data={version:'0.9.78 TEST',browser:navigator.userAgent,online:navigator.onLine,model:modelState,detail:modelDetail,mode:mode(),p1:cfg.p1,input:el('source63').textContent,pegel:el('levelText63').textContent,events:hybrid956.events.slice(-100)};try{await navigator.clipboard.writeText(JSON.stringify(data,null,2));status('Diagnosebericht kopiert');}catch{status('Kopieren nicht möglich.');}};
window.NotenblattSpeech72={render:renderSpeechTest72,stop:stopSpeechTest72,technical:openTechnical72};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&screen==='speech72'){stopSpeechTest72(true);testStatus72('Test unterbrochen. Bewertung erneut antippen.');}});
window.addEventListener('pagehide',()=>stopSpeechTest72(false));
paintModelState();if(mode()==='m10')autoInstall();else void updateModel();
})();
