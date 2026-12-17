const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'), lex=fs.readFileSync(path.join(root,'m10-lexicon.txt'),'utf8'), code=fs.readFileSync(path.join(root,'m10-p1.js'),'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(code,ctx);
const p1=ctx.window.NotenblattP1(lex);
const cases=[
 ['s kurven','S-Kurven'],['ess kurven','S-Kurven'],['m kurven','M-Kurven'],['em kurven','M-Kurven'],['l kurven','L-Kurven'],['ell kurven','L-Kurven'],
 ['s drei','S3'],['ess drei','S3'],['s 3','S3'],['s3','S3'],['S3','S3'],
 ['s fünf','S5'],['ess 5','S5'],['s5','S5'],
 ['m acht','M8'],['em acht','M8'],['em 8','M8'],['m8','M8'],
 ['m dreizehn','M13'],['em dreizehn','M13'],['m 13','M13'],
 ['l einundzwanzig','L21'],['ell einundzwanzig','L21'],['l 21','L21'],
 ['macht','macht'],['das macht spaß','das macht spaß'],['er macht mehr','er macht mehr'],['das macht die gruppe gut','das macht die gruppe gut'],
 ['M 80','M 80'],['es drei','es drei'],['es gibt drei kurven','es gibt drei kurven'],
 ['mehr tempo kontrolle in ess kurven','mehr Tempokontrolle in S-Kurven'],
 ['zwischen s drei und m dreizehn','zwischen S3 und M13'],
 ['pflug kurven mit belastungs wechsel','Pflugkurven mit Belastungswechsel'],
 ['kurven wechsel','Kurvenwechsel'],['außen ski belastung','Außenskibelastung']
];
for(const [input,expected] of cases)assert.equal(p1(input),expected,JSON.stringify(input));
assert(!p1('das macht probleme beim kurven wechsel').includes('M8'));
const pairs=lex.trim().split(/\r?\n/).map(x=>x.split('|'));
assert.equal(new Set(pairs.map(x=>x[1])).size,208);
assert.equal(pairs.length,229);
console.log('PASS all eight ski codes and aliases, normal "macht" preserved, no "es drei" false positive, existing technical corrections retained.');
