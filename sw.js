// كل الملفات تنحفظ عند أول فتح، وتشتغل من الجهاز حتى بدون نت
const CACHE='orders-v2';
const FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('orders-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const fresh=fetch(e.request,{cache:'no-cache'}).then(async r=>{
    if(r.ok){const copy=r.clone();await (await caches.open(CACHE)).put(key,copy)}
    return r;
  });
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||fresh));
});
