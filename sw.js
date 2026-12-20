const V='questlog-v118';
const CORE=['./','./index.html','./style.css?v=118','./ui-arcade.css?v=118','./ui-zen.css?v=118','./ui-system.css?v=118','./ui-tavern.css?v=118','./battle.css?v=118','./battle.js?v=118','./loot.js?v=118','./mythic.js?v=118','./boss.js?v=118','./hero.js?v=118','./features.js?v=118','./bossart.js?v=118','./bossart2.js?v=118','./dungeon.js?v=118','./companions.js?v=118','./suggest.js?v=118','./app.js?v=118','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=118').then(r=>r.ok?c.put('./viewer3d.js?v=118',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return res;}).catch(()=>caches.match('./index.html')));
    return;
  }
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin===location.origin||fonts){
    /* network first so updates arrive; cache is the offline fallback */
    e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res;}).catch(()=>caches.match(r)));
  }
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus();}return self.clients.openWindow('./');}));});
