importScripts('./whisper58-assets.js');
const CACHE='ski-pruefung-v0959';const ASSETS=['./','./index.html','./audio57.js','./audio57-worklet.js','./whisper58-assets.js','./whisper58.js','./whisper58-worker.mjs','./whisper59-context.js','./manifest.webmanifest','./dslv-header.png','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ski-pruefung-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(WHISPER58.urls.includes(u.href)){e.respondWith((async()=>{const c=await caches.open(WHISPER58.cache);const hit=await c.match(u.href);if(hit?.ok)return hit;const res=await fetch(r);if(res.ok&&res.type!=='opaque')await c.put(u.href,res.clone());return res;})());return;}if(u.origin!==self.location.origin)return;e.respondWith(fetch(r).catch(async()=>await caches.match(r)|| (r.mode==='navigate'?await caches.match('./index.html'):Response.error())));});

self.addEventListener('message',e=>{if(e.data==='notenblatt-version')e.ports[0]?.postMessage('notenblatt-59');});
