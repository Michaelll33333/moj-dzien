const V='moj-dzien-3f2b2c8902',A=['manifest.webmanifest', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png', 'cormorant.woff2', 'cormorant-ext.woff2', 'hanken.woff2', 'hanken-ext.woff2'].concat('./');
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moj-dzien-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* strona: najpierw internet (do 3 s), potem zapisana kopia; reszta z kopii */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const kept=async k=>(await caches.open(V)).match(k,{ignoreSearch:true});
 if(q.mode==='navigate'){e.respondWith((async()=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;(await caches.open(V)).put('./',r.clone());return r}),c=await kept('./');
  if(!c)return net;return Promise.race([net.catch(()=>c),new Promise(r=>setTimeout(()=>r(c),3000))])})());return}
 e.respondWith(kept(q).then(r=>r||fetch(q)))});
