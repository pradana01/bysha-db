// Caches app shell, libraries and photos. products.json is never cached here so status is always fresh.
const C='ps-v3';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.pathname.endsWith('products.json')||!(u.origin===location.origin||u.host==='cdnjs.cloudflare.com'||u.host==='cdn.jsdelivr.net'))return;
  e.respondWith(caches.open(C).then(async c=>{
    const m=await c.match(e.request);
    const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>m);
    return m||n;
  }));
});
