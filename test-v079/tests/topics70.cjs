const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),lex=fs.readFileSync(path.join(root,'m10-lexicon.txt'),'utf8'),code=fs.readFileSync(path.join(root,'m10-p1.js'),'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(code,ctx);
const p1=ctx.window.NotenblattP1(lex);
const entries=lex.trim().split(/\r?\n/).map(x=>x.split('|')).filter(x=>x.length===3);
assert.equal(entries.length,40);assert.equal(new Set(entries.map(x=>x[1])).size,38);
for(const [from,to] of entries){assert.equal(p1(from),to,from);assert.equal(p1(to),to,'idempotence: '+to);}
for(const [raw,want] of [
 ['schräg fahren und seit rutschen','Schrägfahren und Seitrutschen'],
 ['beim kurven steuern fehlt die kant bewegung','beim Kurvensteuern fehlt die Kantbewegung'],
 ['er kann kurven steuern','er kann kurven steuern'],
 ['er soll schräg fahren','er soll schräg fahren'],
 ['er soll rückwärts fahren','er soll rückwärts fahren'],
 ['beim rückwärts fahren','beim Rückwärtsfahren'],
 ['wir fahren um kanten herum','wir fahren um kanten herum'],
 ['das schema zwanzig plus passt','das Schema 20+ passt'],
 ['zwanzig plus drei','zwanzig plus drei'],
 ['schema zwanzig','schema zwanzig'],
 ['schema 20','schema 20'],
 ['aufgaben variationen im easy fun park','Aufgabenvariationen im Easy-Fun-Park'],
 ['pflug kurven und pflug kurve','Pflugkurven und Pflugkurve'],
 ['das macht spaß','das macht spaß'],
 ['keine kant bewegungen','keine Kantbewegungen'],
 ['mehr oberkörpeausgleich – schema zwanzig plus!','mehr Oberkörperausgleich – Schema 20+!'],
])assert.equal(p1(raw),want,raw);
console.log('PASS 38 topic terms, 40 exact/contextual aliases, singular/plural, title and verb distinction, 20+ and punctuation preservation, earlier rules.');
