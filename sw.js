const C='envelopes-v4';
const V='10.12.2', G='https://www.gstatic.com/firebasejs/'+V+'/';
const FILES=['./','index.html','config.js','manifest.json','icon-192.png','icon-512.png'];
const SDK=[G+'firebase-app.js',G+'firebase-firestore.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(C);
  await c.addAll(FILES);
  // The Firebase files are versioned, so keep them for offline use. A failure here must not block install.
  await Promise.all(SDK.map(async u=>{try{const r=await fetch(u,{mode:'cors'});if(r.ok){await c.put(u,r.clone());const t=await r.clone().text();const m=[...t.matchAll(/from\s*["'](\.[^"']+)["']|import\s*["'](\.[^"']+)["']/g)];for(const x of m){const p=new URL(x[1]||x[2],u).href;try{const rr=await fetch(p,{mode:'cors'});if(rr.ok)await c.put(p,rr)}catch(_){}}}}catch(_){}}));
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timeout=(ms)=>new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),ms));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const sdk=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
  const ok=u.origin===location.origin||sdk||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(e.request.method!=='GET'||!ok)return;
  if(sdk){ // versioned and never changes: cache first
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})));
    return;
  }
  // Own files: newest from the network, but fall back to the saved copy when offline or the signal is too slow.
  e.respondWith(Promise.race([fetch(e.request,{cache:'no-store'}),timeout(4000)]).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
