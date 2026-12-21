const V='questlog-v136';
const CORE=['./','./index.html','./style.css?v=136','./ui-arcade.css?v=136','./ui-zen.css?v=136','./ui-system.css?v=136','./ui-tavern.css?v=136','./battle.css?v=136','./battle.js?v=136','./loot.js?v=136','./mythic.js?v=136','./boss.js?v=136','./hero.js?v=136','./features.js?v=136','./bossart.js?v=136','./bossart2.js?v=136','./dungeon.js?v=136','./companions.js?v=136','./suggest.js?v=136','./app-state.js?v=136','./app-rewards.js?v=136','./app-home.js?v=136','./app-pages.js?v=136','./app-ui.js?v=136','./app-input.js?v=136','./gearicons.js?v=136','./config.js?v=136','./app-cloud.js?v=136','./app-onboard.js?v=136','./app-share.js?v=136','./app-native.js?v=136','./app-boot.js?v=136','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=136').then(r=>r.ok?c.put('./viewer3d.js?v=136',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
