const V='questlog-v131';
const CORE=['./','./index.html','./style.css?v=131','./ui-arcade.css?v=131','./ui-zen.css?v=131','./ui-system.css?v=131','./ui-tavern.css?v=131','./battle.css?v=131','./battle.js?v=131','./loot.js?v=131','./mythic.js?v=131','./boss.js?v=131','./hero.js?v=131','./features.js?v=131','./bossart.js?v=131','./bossart2.js?v=131','./dungeon.js?v=131','./companions.js?v=131','./suggest.js?v=131','./app-state.js?v=131','./app-rewards.js?v=131','./app-home.js?v=131','./app-pages.js?v=131','./app-ui.js?v=131','./app-input.js?v=131','./config.js?v=131','./app-cloud.js?v=131','./app-onboard.js?v=131','./app-boot.js?v=131','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=131').then(r=>r.ok?c.put('./viewer3d.js?v=131',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
