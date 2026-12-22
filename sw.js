// Работа без интернета. Всегда берём свежую версию с сайта, сохранённую – только если сети нет или она медленная
const C='plan-7d47d614738c';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(['./','icon.png'].map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.txt'))return;
 const k=e.request.mode==='navigate'||u.pathname.endsWith('/')?'./':u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(k);
  const net=fetch(u.origin+u.pathname,{cache:'no-store'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});
  if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})())});