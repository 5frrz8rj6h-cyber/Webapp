const C='mes-apps-v2';const F=['./','index.html','budget.html','electricite.html','budget-manifest.webmanifest','electricite-manifest.webmanifest','budget-icon.svg','electricite-icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 // Pages HTML : réseau d'abord pour recevoir les mises à jour, cache en secours hors ligne.
 if(e.request.mode==='navigate'||e.request.url.endsWith('.html')){
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
