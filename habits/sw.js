/* عاداتي — service worker: network-first shell, cache fallback offline, update notices, notification actions */
const V='7';
const CACHE='adaty-v'+V;
const SHELL=['./','./index.html','./manifest.json','./fonts.css','./icon.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-500.woff2','./fonts/plex-arabic-600.woff2','./fonts/plex-latin-400.woff2','./fonts/plex-latin-500.woff2','./fonts/plex-latin-600.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const isHTML=req.mode==='navigate'||((req.headers.get('accept')||'').indexOf('text/html')>=0);
 if(isHTML){
  e.respondWith(fetch(req,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return r}).catch(()=>caches.match('./index.html').then(r=>r||fetch(req))));
  return;
 }
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r}).catch(()=>hit)));
});
self.addEventListener('notificationclick',e=>{
 const n=e.notification;n.close();
 const d=n.data||{};
 e.waitUntil((async()=>{
  const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const c=cs[0];
  if(e.action==='done'||e.action==='snooze'){
   if(c){try{c.focus()}catch(x){};c.postMessage({type:e.action,data:d});return}
   if(self.clients.openWindow)return self.clients.openWindow('./?'+e.action+'='+encodeURIComponent((d.kind||'')+'|'+(d.id||'')+'|'+(d.day||'')));
   return;
  }
  if(c){return c.focus()}
  if(self.clients.openWindow)return self.clients.openWindow('./');
 })());
});
