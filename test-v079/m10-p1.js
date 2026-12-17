'use strict';
window.NotenblattP1=(()=>{
const tokens=s=>s.toLocaleLowerCase('de-DE').normalize('NFC').match(/[\p{L}\p{N}]+/gu)||[];

const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// Short ski codes use explicit aliases only. Never merge "m acht" into the ordinary word "macht".
const shortSkiCode=to=>/^[SML](?:-Kurven|\d+)$/i.test(to);
function compileRules(s,include=()=>true){return s.split(/\r?\n/).map(x=>x.split('|').map(y=>y.trim())).filter(x=>(x.length===2||(x.length===3&&['exact','noun'].includes(x[2])))&&x[0]&&x[1]&&include(x[1])).sort((a,b)=>b[0].length-a[0].length).map(([a,b,mode])=>{
  const sep=shortSkiCode(b)&&!/^[sml][\s-]+(?:\d+|kurven)$/i.test(a)?'[\\s-]+':'[\\s-]*';
  return [new RegExp('(?<![\\p{L}\\p{N}])'+a.split(/[\s-]+/).map(esc).join(sep)+'(?![\\p{L}\\p{N}])','giu'),b,mode];
});}
// Topic nouns can be recognized as titles, after a determiner, or as already compounded words.
// A split verb phrase in the middle of a sentence remains a verb phrase.
function correct(text,rules){for(const [re,to,mode] of rules)text=text.replace(re,(match,offset,source)=>{
  if(mode==='noun'&&/[\s-]/.test(match)){
    const before=source.slice(0,offset),prev=tokens(before).at(-1);
    if(before.trim()&&!/(?:[;:.!?]\s*)$/.test(before)&&!['beim','zum','das','dem','des','ein','durch','vom','für','nach','vor','mit','ohne','übung','lernziel','thema'].includes(prev))return match;
  }
  return to;
});return text;}


function phoneticKey(input){const s=input.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').replace(/[^a-z]/g,'');let out='',prev='';for(let i=0;i<s.length;i++){let c=s[i],next=s[i+1]||'',before=s[i-1]||'',v='';if('aeijouy'.includes(c))v='0';else if(c==='h')continue;else if('bp'.includes(c))v=c==='p'&&next==='h'?'3':'1';else if('dt'.includes(c))v='csz'.includes(next)&&next?'8':'2';else if('fvw'.includes(c))v='3';else if('gkq'.includes(c))v='4';else if(c==='c')v=(i===0?'ahkloqrux'.includes(next):!'sz'.includes(before)&&'ahkoqux'.includes(next))?'4':'8';else if(c==='x')v='ckq'.includes(before)&&before?'8':'48';else if(c==='l')v='5';else if('mn'.includes(c))v='6';else if(c==='r')v='7';else if('sz'.includes(c))v='8';for(const z of v){if(z!==prev&&(z!=='0'||!out))out+=z;prev=z;}}return out;}
function editDistance(a,b){let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=row;}return prev[b.length];}
const similarity=(a,b)=>1-editDistance(a,b)/Math.max(a.length,b.length,1);
function buildPhoneticTerms(lex){const byKey=new Map();for(const line of lex.split(/\r?\n/)){const [from,to,mode]=line.split('|').map(x=>x.trim());if(!from||!to||mode)continue;const key=tokens(to).join('');if(key.length<9)continue;const pieces=tokens(from);byKey.set(key,{key,to,code:phoneticKey(key),pieces});}return [...byKey.values()];}
function phoneticCorrect(text,terms,guard=null,protectedCodes=[]){const positions=wordsAt(text),words=positions.map(w=>w.word),out=[],changes=[];let cursor=0;const exact=new Set([...terms.map(x=>x.key),...protectedCodes]);
// A fuzzy match must not overwrite part of a recognized multi-token topic or ski code.
const protectedSet=new Set(protectedCodes),locked=new Set();for(let i=0;i<words.length;i++)for(let n=1;n<=Math.min(5,words.length-i);n++){if(protectedSet.has(compact(words.slice(i,i+n).join(' '))))for(let k=i;k<i+n;k++)locked.add(k);}
for(let i=0;i<words.length;){let winner=null;for(let len=1;len<=Math.min(4,words.length-i);len++){const original=words.slice(i,i+len).join(' '),key=tokens(original).join('');if(words.slice(i,i+len).some((_,j)=>locked.has(i+j))||key.length<9||exact.has(key)||words.slice(i,i+len).some(w=>exact.has(w.toLowerCase()))||(guard&&!guard(words.slice(i,i+len),exact)))continue;const code=phoneticKey(key);let best=null,runner=0;for(const t of terms){if(Math.abs(t.key.length-key.length)>Math.max(3,Math.floor(t.key.length*.3)))continue;const orth=similarity(key,t.key);if(orth<.60)continue;const phon=similarity(code,t.code),anchor=t.pieces.some(p=>p.length>=5&&(key.startsWith(p)||key.endsWith(p)));if(phon<.68||(!anchor&&orth<.82))continue;const value=.55*phon+.45*orth;if(!best||value>best.value){runner=best?.value||0;best={t,value};}else runner=Math.max(runner,value);}
      if(best&&best.value>=.82&&best.value-runner>=.065&&(!winner||best.value>winner.value))winner={...best,len,original};}
    if(winner){out.push(text.slice(cursor,positions[i].start),winner.t.to);cursor=positions[i+winner.len-1].end;changes.push(winner.original+' → '+winner.t.to);i+=winner.len;}else i++;}
  return {text:changes.length?out.join('')+text.slice(cursor):text,changes};}

const P_ALIASES=[['kochen wechsel','Kurvenwechsel'],['körper der wechsel','Korridorwechsel'],['kulturwechsel','Korridorwechsel'],['balkon wieder wechsel','Korridorwechsel'],['kommentare welche','Korridorwechsel'],['außen die belastung','Außenskibelastung'],['außen chip belastung','Außenskibelastung'],['außentür belastung','Außenskibelastung'],['aus nicht die belastung','Außenskibelastung'],['aus und die belastung','Außenskibelastung'],['die ersten ski belastung','die Außenskibelastung'],['kurven stören','Kurvensteuerung'],['kochen steuer','Kurvensteuerung'],['repo körper ausgleich','Oberkörperausgleich']];
// Ambiguous ordinary terms such as Ölwechsel or Wechsel alone intentionally are not aliases.
const compact=s=>tokens(s).join('');
const glue=new Set('der die das den dem des ein eine einer eines einem einen im in am an auf aus bei beim mit ohne zu zum zur für von vom und oder aber ist sind war wird werden bleibt fehlt mehr weniger sehr nicht kein keine so weit hinten vorne ich du er sie es wir ihr mir dir sich nach vor über unter'.split(' '));
function contextSki(text,terms){const ts=tokens(text);for(let i=0;i<ts.length;i++)for(let n=1;n<=Math.min(5,ts.length-i);n++){const k=ts.slice(i,i+n).join('');if(k.length>=8&&terms.some(t=>t.key===k))return true;}return ts.some(w=>['ski','skifahren','skifahrer','piste','schnee','hang','kurve','kurven','skischuh','skikurs','kantung'].includes(w));}
function wordsAt(text){return Array.from(text.matchAll(/[\p{L}\p{N}]+/gu),m=>({word:m[0],start:m.index,end:m.index+m[0].length}));}
function aliasCorrect(text,terms,guard=null){const events=[];for(const [from,to] of P_ALIASES){const re=new RegExp('(?<![\\p{L}\\p{N}])'+tokens(from).map(esc).join('[\\s-]*')+'(?![\\p{L}\\p{N}])','giu');let m;while((m=re.exec(text))){const outside=text.slice(0,m.index)+' '+text.slice(m.index+m[0].length);if(!contextSki(outside,terms)||(guard&&!guard(m[0],to)))continue;const before=text; text=text.slice(0,m.index)+to+text.slice(m.index+m[0].length);events.push({from:m[0],to,before,after:text,method:'Beobachteter Fehler'});re.lastIndex=m.index+to.length;}}return {text,events};}

function legacyEvents(base,p){let text=base;const events=[];for(const change of p.changes){const [from,to]=change.split(' → ');const re=new RegExp('(?<![\\p{L}\\p{N}])'+tokens(from).map(esc).join('[\\s-]*')+'(?![\\p{L}\\p{N}])','iu');const after=text.replace(re,()=>to);events.push({from,to,before:text,after,method:'Bisherige Phonetik'});text=after;}return events;}

function protectedSpan(words,exact){const ts=words.map(w=>w.toLowerCase());if(glue.has(ts[0])||glue.has(ts.at(-1))||ts.some(w=>['nicht','kein','keine','keinen','keinem','keiner','keines','ohne','nie','niemals'].includes(w)))return false;for(let i=0;i<ts.length;i++)for(let j=i+1;j<=ts.length;j++)if(exact.has(ts.slice(i,j).join('')))return false;return true;}
function protectedP1(raw,rules,terms,protectedCodes){const base=correct(raw||'',rules),a=aliasCorrect(base,terms,(fromText,toText)=>{const from=tokens(fromText),to=tokens(toText);return !from.some(w=>['nicht','kein','keine','keinen','keinem','keiner','keines','ohne','nie','niemals'].includes(w))&&!(glue.has(from[0])&&from[0]!==to[0])&&!(glue.has(from.at(-1))&&from.at(-1)!==to.at(-1));});const legacy=phoneticCorrect(a.text,terms,protectedSpan,protectedCodes);return {base,text:legacy.text,events:[...a.events,...legacyEvents(a.text,legacy)]};}

return lex=>{
  const rules=compileRules(lex),terms=buildPhoneticTerms(lex),shortRules=compileRules(lex,shortSkiCode);
  const protectedCodes=lex.split(/\r?\n/).map(x=>x.split('|').map(y=>y.trim())).filter(([,to,mode])=>to&&(shortSkiCode(to)||mode)).map(([,to])=>compact(to));
  // Retain the canonical spelling of short ski codes after the phonetic stage.
  return raw=>correct(protectedP1(raw,rules,terms,protectedCodes).text,shortRules);
};
})();
