const C='fvault-v6',F=['./','./index.html','./manifest.json','./icon.svg','./icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(r,res)=>{if(res&&(res.ok||res.type==='opaque'))caches.open(C).then(c=>c.put(r,res.clone()));return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin)return e.respondWith(fetch(r).then(res=>keep(r,res)).catch(()=>caches.match(r)));
 if(u.hostname==='cdn.jsdelivr.net')e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>keep(r,res))))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
