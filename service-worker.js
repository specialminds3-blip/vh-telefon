const CACHE_NAME = 'vh-telefon-1.2.0';
const FILES = ["./vh-theme.css","./vh-logo.png",'./index.html','./manifest.json','./telefon.png','./telefon_clean_192.png','./telefon_clean_512.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES))));
self.addEventListener('message', e=>{if(e.data==='ACTIVATE') self.skipWaiting();});
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('vh-telefon-')||k==='mors-telefon-v1')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const u=new URL(e.request.url), scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||e.request.headers.has('range'))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE_NAME).then(c=>c.match('./index.html'))));return;}
 if(FILES.some(f=>new URL(f,scope).href===u.href))e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE_NAME).then(c=>c.match(e.request))));
});
