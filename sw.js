const CACHE='treino-v8-posicoes-originais';
const MEDIA='treino-media-v2-cors';
const OLD_MEDIA='treino-media-v1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^treino-v/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
 const media=u.origin==='https://raw.githubusercontent.com'&&u.pathname.startsWith('/MarvinNazari/exercise-images/main/images/');
 if(media){e.respondWith((async()=>{const c=await caches.open(MEDIA);const cached=await c.match(req);if(cached&&(cached.type!=='opaque'||req.mode==='no-cors'))return cached;
 try{const res=await fetch(req);if(res.ok||res.type==='opaque'){try{await c.put(req,res.clone())}catch(_){}}return res}catch(_){if(req.mode==='no-cors'){const old=await caches.open(OLD_MEDIA);const previous=await old.match(req);if(previous)return previous}return Response.error()}})());return}
 if(u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok){try{await c.put(req,res.clone())}catch(_){}return res}if(req.mode!=='navigate')return res}catch(_){}const cached=await c.match(req);if(cached)return cached;if(req.mode==='navigate'){const home=await c.match('./index.html');if(home)return home}return Response.error()})());
});
