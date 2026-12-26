const cacheName='hana-offline-v1';
const home=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./hana-192.png','./hana-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(home))return;
 const key=r.mode==='navigate'?home+'index.html':r.url;
 const live=fetch(r);
 e.waitUntil(live.then(res=>{if(res.ok){const copy=res.clone();return caches.open(cacheName).then(c=>c.put(key,copy))}}).catch(()=>{}));
 e.respondWith(live.catch(()=>caches.open(cacheName).then(c=>c.match(key)).then(hit=>hit||Response.error())));
});