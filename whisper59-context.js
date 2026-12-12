/* V59: bounded domain-specific decoder context, using only current lexicon terms. */
(function(root){
 const motor=['Kurvenwechsel','Kurvensteuerung','Kantbewegung','Drehbewegung','Außenskibelastung','Belastungsregulation','Korridorwechsel','Tempokontrolle','Kurvenuhr','Hüftknick','Körperschwerpunkt','Aufkantbewegung','Kantwinkel','Innenski','Außenski','Sprunggelenksbeugung','Hoch-Tief-Regulation','Stockeinsatz','Falllinie','Kurvenradius','S3','S5','M8','M13'];
 const method=['Aufgabenstellung','Gruppenführung','Lernklima','Lernerfolg','Geländewahl','Bewegungsaufgabe','Lehrprobe','Partnerübung','Fahrphilosophie','Technikstruktur','Qualitätsstufen','Pflugkurven','Kurvenwechsel','Kurvensteuerung','Bewegungsbereitschaft','Korridorbreite'];
 const norm=s=>s.normalize('NFC').trim().toLocaleLowerCase('de');
 function terms59(lexicon,isMethod,seed=[]){
  if(!lexicon?.enabled)return [];
  const entries=(lexicon.entries||[]).map(e=>String(e.term||'').trim()).filter(t=>t&&t.length<=100&&!/[<>\r\n]/.test(t));
  const map=new Map(entries.map(t=>[norm(t),t])),seedSet=new Set(seed.map(e=>norm(e.term))),rank=isMethod?method:motor;
  const selected=[],seen=new Set();const add=t=>{const k=norm(t);if(map.has(k)&&!seen.has(k)){seen.add(k);selected.push(map.get(k));}};
  // User additions are considered in a bounded slot, with domain priority retained.
  rank.slice(0,5).forEach(add);
  entries.filter(t=>!seedSet.has(norm(t))&&!/^(?:S[35]|M(?:8|13)|Ski|Skischuh|Skischuhe|S-Kurven|M-Kurven|L-Kurven)$/i.test(t)).slice(-6).forEach(add);
  rank.slice(5).forEach(add);
  return selected.slice(0,24);
 }
 function prefix59(pipe,terms){
  if(!terms?.length)return null;
  const tok=pipe.tokenizer,g=pipe.model.generation_config;
  const encode=s=>Array.from(tok.encode(s,{add_special_tokens:false}),Number);
  const prev=encode('<|startofprev|>');
  const init=[g.decoder_start_token_id,g.lang_to_id?.['<|de|>'],g.task_to_id?.transcribe,g.no_timestamps_token_id];
  if(prev.length!==1||!Number.isInteger(prev[0])||init.some(x=>!Number.isInteger(x)))throw Error('Whisper-Kontext: Start-Tokens fehlen');
  // Keep the entire prompt short; never cut a term in the middle.
  let text='',ids=[];
  for(const term of terms){const next=text?text+', '+term:' '+term;const candidate=encode(next+'.');if(candidate.length>64)break;text=next;ids=candidate;}
  if(!ids.length)return null;
  return [prev[0],...ids,...init];
 }
 async function transcribe59(pipe,pcm,terms){
  const prefix=prefix59(pipe,terms);
  if(!prefix){const result=await pipe(pcm,{language:'german',task:'transcribe',return_timestamps:false,do_sample:false,chunk_length_s:30,stride_length_s:4});return String(result.text??'').trim();}
  const texts=[];
  // Whisper accepts up to 30 seconds; retain all audio even for long segments.
  for(let offset=0;offset<pcm.length;offset+=480000){
   const features=await pipe.processor(pcm.subarray(offset,offset+480000));
   const output=await pipe.model.generate({inputs:features.input_features,decoder_input_ids:prefix,language:'german',task:'transcribe',return_timestamps:false,do_sample:false,max_new_tokens:Math.min(256,448-prefix.length)});
   const ids=output.tolist()[0].map(Number);
   if(ids.length<prefix.length||prefix.some((v,i)=>ids[i]!==v))throw Error('Whisper-Kontext: unerwartete Tokenfolge');
   texts.push(pipe.tokenizer.decode(ids.slice(prefix.length),{skip_special_tokens:true}).trim());
  }
  return texts.filter(Boolean).join(' ');
 }
 root.WhisperContext59={terms59,prefix59,transcribe59};
})(globalThis);
