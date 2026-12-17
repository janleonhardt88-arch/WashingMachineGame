// Offline support for the installed app. Network first, so a new version shows up as soon as the phone is online;
// the cache is only the fallback when there is no connection.
const CACHE='waschtag-v5';
const FILES=['./','index.html','js/icons.js','js/game.js','js/art-room.js','js/art-people.js','js/art-fx.js','manifest.webmanifest','assets/cover.webp','assets/mascot.webp','assets/wide.webp','assets/room.webp','assets/heads.webp','assets/props.webp','assets/details.webp','assets/laundry.webp','assets/baloo-2-latin.woff2','assets/baloo-2-OFL.txt','icons/book-180.png','icons/book-192.png','icons/book-512.png','icons/book-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('waschtag-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
