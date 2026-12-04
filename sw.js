// Çevrimdışı çalışma. Sayfa (index.html): internet varsa her açılışta en yeni sürüm (3 sn bekler), yoksa önbellekten.
// Diğer dosyalar: önce önbellek, arka planda güncelle.
const C='rk-v4',A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/data.json'))return; // veri dosyası her zaman ağdan
  const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  e.respondWith((async()=>{
    const c=await caches.open(C),hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    if(page){const res=await Promise.race([net,new Promise(ok=>setTimeout(()=>ok(null),3000))]);if(res&&res.ok)return res}
    if(hit){e.waitUntil(net);return hit}
    return (await net)||(await c.match('./index.html'))||new Response('Çevrimdışı',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  })());
});
