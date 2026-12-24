// الشبكة أولاً عشان توصل التحديثات، والنسخة المخزنة إذا انقطع النت
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open('orders-v1').then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
