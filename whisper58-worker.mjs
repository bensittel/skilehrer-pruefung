import './whisper58-assets.js';
import './whisper59-context.js';
const cfg=globalThis.WHISPER58;
let pipe=null,busy=false;
self.onmessage=async({data:m})=>{
 try{
  if(m.type==='init'){
   if(!pipe){
    const {pipeline,env}=await import(cfg.runtime+'transformers.min.js');
    env.allowLocalModels=false;env.useBrowserCache=false;
    env.backends.onnx.wasm.wasmPaths=cfg.runtime;
    env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;
    pipe=await pipeline('automatic-speech-recognition',cfg.model,{revision:cfg.revision,device:'wasm',dtype:'q8',progress_callback:p=>self.postMessage({type:'progress',file:p.file??'',status:p.status,progress:p.progress??null})});
   }
   self.postMessage({type:'ready'});return;
  }
  if(m.type==='recognize'){
   if(!pipe||busy)throw Error('Worker nicht bereit');busy=true;
   try{const text=m.terms59===null||m.terms59===undefined?String((await pipe(m.pcm,{language:'german',task:'transcribe',return_timestamps:false,do_sample:false})).text??'').trim():await globalThis.WhisperContext59.transcribe59(pipe,m.pcm,m.terms59);self.postMessage({type:'result',id:m.id,text});}finally{busy=false;}
  }
 }catch(e){self.postMessage({type:'error',id:m.id??null,message:String(e?.message??e)});}
};
