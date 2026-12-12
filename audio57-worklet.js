// Single continuous stream, immutable segment IDs. The cut is applied on the audio thread.
class NotenblattCapture57 extends AudioWorkletProcessor {
  constructor(){super();this.id=null;this.reset();this.port.onmessage=e=>{const m=e.data;if(m.type==='target'){this.flush();this.id=m.id;}else if(m.type==='stop'){this.flush();this.id=null;this.port.postMessage({type:'stopped'});}};}
  reset(){this.parts=[];this.frames=0;this.quiet=0;this.voiced=0;this.started=false;this.pre=[];this.preFrames=0;}
  flush(){if(this.id!==null&&this.voiced>=sampleRate*.075&&this.frames){const pcm=new Float32Array(this.frames);let n=0;for(const p of this.parts){pcm.set(p,n);n+=p.length;}this.port.postMessage({type:'segment',id:this.id,rate:sampleRate,pcm},[pcm.buffer]);}this.reset();}
  process(inputs,outputs){for(const output of outputs)for(const ch of output)ch.fill(0);const a=inputs[0]?.[0];if(!a||this.id===null)return true;let sum=0;for(const v of a)sum+=v*v;const voiced=Math.sqrt(sum/a.length)>.006;const p=new Float32Array(a);if(!this.started){this.pre.push(p);this.preFrames+=p.length;while(this.preFrames>sampleRate*.25&&this.pre.length>1)this.preFrames-=this.pre.shift().length;if(!voiced)return true;this.started=true;this.parts=this.pre;this.frames=this.preFrames;this.pre=[];this.preFrames=0;}else{this.parts.push(p);this.frames+=p.length;}if(voiced){this.voiced+=p.length;this.quiet=0;}else this.quiet+=p.length;if(this.quiet>=sampleRate*.65||this.frames>=sampleRate*45)this.flush();return true;}
}
registerProcessor('notenblatt-capture57',NotenblattCapture57);
