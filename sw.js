const CACHE = 'lanelog-v7-20261208-1';
const FILES = ['./','./index.html','./LANELOG.html','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('lanelog-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request; if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const allowed=FILES.map(path=>new URL(path,self.registration.scope).href);
 if(!allowed.includes(new URL(req.url).origin+new URL(req.url).pathname))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;}catch(error){const cached=await cache.match(req,{ignoreSearch:true});if(cached)return cached;if(req.mode==='navigate')return cache.match('./LANELOG.html');throw error;}})());
});
