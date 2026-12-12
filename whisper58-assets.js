/* Pinned runtime and multilingual model for local inference. */
(function(root){
 const runtime='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/';
 const model='onnx-community/whisper-tiny',revision='ff41770';
 const remote=`https://huggingface.co/${model}/resolve/${revision}/`;
 const runtimeFiles=['transformers.min.js','ort-wasm-simd-threaded.jsep.mjs','ort-wasm-simd-threaded.jsep.wasm'];
 const modelFiles=['config.json','generation_config.json','preprocessor_config.json','tokenizer.json','tokenizer_config.json','special_tokens_map.json','added_tokens.json','normalizer.json','merges.txt','vocab.json','onnx/encoder_model_quantized.onnx','onnx/decoder_model_merged_quantized.onnx'];
 root.WHISPER58=Object.freeze({runtime,model,revision,remote,cache:'notenblatt-whisper58-assets-v1',urls:Object.freeze([...runtimeFiles.map(f=>runtime+f),...modelFiles.map(f=>remote+f)])});
})(globalThis);
