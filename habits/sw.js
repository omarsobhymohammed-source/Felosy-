/* عاداتي — service worker for task notifications.
   No caching on purpose: the app always loads fresh from the network,
   this worker only exists so notifications can be shown from the page. */
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const c of cs){if('focus' in c)return c.focus()}
    if(self.clients.openWindow)return self.clients.openWindow('./');
  })());
});
