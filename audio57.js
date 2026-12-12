/* V0.9.57: one microphone, independent segments, parallel recognition requests. */
(function(root){
function wav57(samples,rate){const out=new ArrayBuffer(44+samples.length*2),v=new DataView(out);const str=(p,s)=>{for(let i=0;i<s.length;i++)v.setUint8(p+i,s.charCodeAt(i));};str(0,'RIFF');v.setUint32(4,out.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++){const x=Math.max(-1,Math.min(1,samples[i]));v.setInt16(44+i*2,x<0?x*32768:x*32767,true);}return out;}
class SegmentQueue57 {
 constructor({recognize,commit,diagnose=()=>{},parallel=3}){Object.assign(this,{recognize,commit,diagnose,parallel});this.jobs=[];this.running=0;this.sequence=0;this.fields=new Map();this.failed=[];}
 submit(ctx,audio,rate){const job={id:++this.sequence,ctx,audio,rate,done:false};const k=ctx.key956;let field=this.fields.get(k);if(!field)this.fields.set(k,field=[]);field.push(job);this.jobs.push(job);this.diagnose('Audioabschnitt',{id:job.id,ziel:k});this.pump();return job.id;}
 pump(){while(this.running<this.parallel&&this.jobs.length){const j=this.jobs.shift();this.running++;this.diagnose('Erkennung gestartet',{id:j.id,parallel:this.running});Promise.resolve().then(()=>this.recognize(j)).then(t=>{j.text=String(t||'').trim();},e=>{j.error=String(e);this.failed.push(j);}).finally(()=>{j.done=true;this.running--;this.diagnose('Erkennung beendet',{id:j.id,ok:!j.error});this.drain(j.ctx.key956);this.pump();});}}
 drain(k){const f=this.fields.get(k);while(f?.[0]?.done){const j=f.shift();if(j.text&&!j.error){try{if(this.commit(j.ctx,j.text)!==true){j.error='Ziel nicht mehr verfügbar';this.failed.push(j);}}catch(e){j.error=String(e);this.failed.push(j);}}if(!j.error)j.audio=null;this.diagnose('Zuordnung',{id:j.id,ok:!j.error});}if(!f?.length)this.fields.delete(k);}
}
root.wav57=wav57;root.SegmentQueue57=SegmentQueue57;
})(typeof window==='undefined'?globalThis:window);
