/* Nurse퀸 — 인터넷이 없어도 열리게 한다. 인터넷이 되면 늘 새 파일을 받고, 안 될 때만 받아 둔 것을 쓴다. */
const CACHE = 'nurse-queen-0.1.2612212325';
const CORE = ["./", "./med-data.js?v=5155247a3f", "./manifest.json", "./icons/icon-192.png", "./fonts/PretendardVariable.woff2", "./fonts/Paperlogy-4Regular.woff2", "./fonts/Paperlogy-7Bold.woff2", "./fonts/Paperlogy-8ExtraBold.woff2", "./fonts/Paperlogy-9Black.woff2"];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('nurse-queen-') === 0 && k !== CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;
  const page = req.mode === 'navigate' || url.searchParams.has('u');   /* 앱 화면 · 새 판 확인 */
  const key = page ? './' : req;
  e.respondWith(
    fetch(req).then(res=>{
      if(res && res.ok){ const cp = res.clone(); caches.open(CACHE).then(c=>c.put(key, cp)).catch(()=>{}); }
      return res;
    }).catch(()=>caches.match(key).then(m=>m || caches.match(req, {ignoreSearch:true})).then(m=>m || Response.error()))
  );
});
