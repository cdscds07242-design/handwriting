const C='handwriting-v14';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),font=u.host==='fonts.gstatic.com',ok=font||u.host==='fonts.googleapis.com'||u.origin===location.origin;
  if(!ok)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(k=>k.put(e.request,c))}return r});
  // 글꼴 파일은 저장본 먼저, 나머지는 새 버전 먼저 받고 오프라인일 때만 저장본
  e.respondWith(font?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
