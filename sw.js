// Keeps Life OS opening with no network. Data (local /api and Google Drive) never goes through this cache.
const CACHE='lifeos-v4';
const CDN=new Set(['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net']);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','bg.jpg','manifest.json','icon.svg'])));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const keep=(req,res)=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;};
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    if(u.pathname.includes('/api/'))return;
    // app files: newest when online, cached copy when not
    e.respondWith(fetch(e.request).then(r=>keep(e.request,r)).catch(()=>caches.match(e.request,{ignoreSearch:true})));
  }else if(CDN.has(u.hostname))// fonts and icons: cached copy first
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>keep(e.request,r))));
  // anything else (Google sign-in, Drive) goes straight to the network
});
