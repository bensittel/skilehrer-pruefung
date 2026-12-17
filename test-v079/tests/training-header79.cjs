const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.css':'text/css;charset=utf-8','.js':'application/javascript;charset=utf-8'};
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://127.0.0.1').pathname,f=path.join(root,pathname==='/'?'index.html':pathname);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return;}res.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');let body=fs.readFileSync(f);if(pathname==='/speech63.js'){const s=body.toString(),original="paintModelState();if(mode()==='m10')autoInstall();else void updateModel();";assert(s.includes(original));body=s.replace(original,"paintModelState();");}res.end(body);});
(async()=>{let browser;try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+'/';
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:375,height:667},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());await page.goto(url);await page.waitForFunction(()=>typeof startPractice72==='function');
 const measure=()=>page.evaluate(()=>{const info=sel=>{const el=document.querySelector(sel),r=el.getBoundingClientRect(),s=getComputedStyle(el);return {x:r.x,w:r.width,y:r.y,h:r.height,text:el.innerText,display:s.display,color:s.color,bg:s.backgroundColor};};return {head:info('.head'),t:info('#attendanceStatus'),name:info('#namesHeader66'),topic:info('#lpTopic925'),clock:info('#lpHeaderTimer'),controls:info('#lpClockControls'),menu:info('#theme'),info:info('#motorInfo940'),edit:info('#editResult'),dot:document.querySelector('.practiceTopicDot79')?.dataset.le};});
 for(const kind of ['motorik','methodik']){
   await page.evaluate(kind=>{show('help');startPractice72(kind);session.config.names66[session.current]={first:'Maximilian Alexander',last:'Mustername'};render();},kind);
   if(kind==='methodik'){let m=await measure();assert.equal(m.topic.display,'none');await page.locator('[data-topic66="Blau"]').click();await page.locator('#startLP66').click();await page.waitForFunction(()=>!!document.querySelector('.practiceTopicDot79'));}
   for(const width of [320,375,402,430,768,1024]){await page.setViewportSize({width,height:width<600?667:1024});for(const light of [false,true]){await page.evaluate(light=>setTheme(light),light);const m=await measure();const end=o=>o.x+o.w;
    assert.equal(m.t.text,'T');assert(m.name.text.includes('Maximilian Alexander'));assert(m.name.w>25,JSON.stringify({kind,width,m}));assert(end(m.t)<=m.name.x+1);assert(end(m.name)<=m.menu.x+1);
    if(kind==='methodik'){assert.equal(m.dot,'Blau');assert(m.topic.w>=14);assert(end(m.name)<=m.topic.x+1);assert(end(m.topic)<=m.clock.x+1);assert(end(m.clock)<=m.controls.x+1);assert(end(m.controls)<=m.menu.x+1);assert(m.topic.text==='');}else{assert.equal(m.info.display,'none');assert.equal(m.edit.display,'none');}
    assert(end(m.menu)<=end(m.head)+1,JSON.stringify({kind,width,m}));console.log(kind,width,light?'light':'dark','name width',m.name.w);
   }}
   await page.evaluate(()=>exitPractice72());
 }
 assert.deepEqual(errors,[]);console.log('PASS training headers in Chromium, 320–1024 CSS px, light/dark, actual view transitions.');
 }finally{await browser?.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
