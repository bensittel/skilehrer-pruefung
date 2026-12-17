const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'v68.css'),'utf8');
const start=html.indexOf('function renderHelp(){'),end=html.indexOf("\n$('helpBtn')",start),body=html.slice(start,end);assert(start>=0&&end>start);
const elements={},calls=[];const $=id=>elements[id]??={id,innerHTML:''};
const ctx={$,startTutorial:kind=>calls.push('tutorial '+kind),startPractice72:kind=>calls.push('practice '+kind),openSpeechTest72:()=>calls.push('speech'),show:s=>calls.push(s)};vm.createContext(ctx);vm.runInContext(body+'\nrenderHelp()',ctx);
const help=$('helpcontent').innerHTML;
for(const id of ['practiceMotor72','practiceMethod72','startTutorial','startMethod928','speechTrain72','processOpen75']){assert.equal((help.match(new RegExp(`id="${id}"`,'g'))||[]).length,1);$(id).onclick();}
assert.deepEqual(calls,['practice motorik','practice methodik','tutorial motorik','tutorial methodik','speech','process75']);
const order=['Selbstständig üben','Geführtes Training','Hilfsmittel','Spracherkennung Test','Neu in V0.9.78 TEST'].map(x=>help.indexOf(x));assert(order.every((pos,i)=>pos>=0&&(i===0||pos>order[i-1])));assert(help.trim().endsWith('</section>'));
const links=Array.from(help.matchAll(/href="([^"]+\.pdf)"/g),m=>m[1]);assert.equal(links.length,4);assert.equal(new Set(links).size,4);for(const l of links){assert(l.includes('v0.9.77'));assert(fs.existsSync(path.join(root,l)),l);}
assert.equal((help.match(/target="_blank" rel="noopener"/g)||[]).length,4);
assert(css.includes('#helpcontent .help70docs{display:grid'));assert(css.includes('min-height:44px;background:var(--panel)'));assert(css.includes('#helpcontent button:focus-visible,#helpcontent a:focus-visible'));
console.log('PASS Training menu, actions and four direct PDF links and native process overview.');
