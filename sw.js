// Naikkan versi ini setiap kali aplikasi diubah.
const V='kasir-thrift-2',F=['./','manifest.webmanifest','outfit.woff2','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kasir-thrift-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch(e.request)));
 e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
