const V='questlog-v140';
const CORE=['./','./index.html','./style.css?v=140','./ui-arcade.css?v=140','./ui-zen.css?v=140','./ui-system.css?v=140','./ui-tavern.css?v=140','./battle.css?v=140','./battle.js?v=140','./loot.js?v=140','./mythic.js?v=140','./boss.js?v=140','./hero.js?v=140','./features.js?v=140','./bossart.js?v=140','./bossart2.js?v=140','./dungeon.js?v=140','./companions.js?v=140','./suggest.js?v=140','./app-state.js?v=140','./app-rewards.js?v=140','./app-home.js?v=140','./app-pages.js?v=140','./app-ui.js?v=140','./app-input.js?v=140','./gearicons.js?v=140','./config.js?v=140','./app-cloud.js?v=140','./app-onboard.js?v=140','./app-share.js?v=140','./app-native.js?v=140','./app-boot.js?v=140','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=140').then(r=>r.ok?c.put('./viewer3d.js?v=140',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
