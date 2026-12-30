const C='hm-4811a3be73',F=['./','key.txt','data.bin','manifest.webmanifest','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(r.ok)return c.put(f,r);if(r.status!=404)throw Error(f)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hm-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// newest version when there is signal, saved copy after 3 seconds or offline
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!u.href.startsWith(self.registration.scope))return;
 const key=e.request.mode=='navigate'?'./':u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=fetch(e.request.mode=='navigate'?'./':u.href,{cache:'no-store'}).then(async r=>{if(r.ok&&!r.redirected)await c.put(key,r.clone());return r});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(r=>r.ok?r:old,()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
