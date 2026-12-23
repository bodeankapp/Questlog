const V='questlog-v163';
const CORE=['./','./index.html','./style.css?v=163','./ui-arcade.css?v=163','./ui-bloom.css?v=163','./ui-pixelrpg.css?v=163','./ui-blocky.css?v=163','./ui-console.css?v=163','./battle.css?v=163','./juice.css?v=163','./battle.js?v=163','./loot.js?v=163','./mythic.js?v=163','./boss.js?v=163','./hero.js?v=163','./features.js?v=163','./bossart.js?v=163','./bossart2.js?v=163','./dungeon.js?v=163','./companions.js?v=163','./suggest.js?v=163','./app-state.js?v=163','./app-rewards.js?v=163','./app-home.js?v=163','./app-pages.js?v=163','./app-ui.js?v=163','./app-input.js?v=163','./gearicons.js?v=163','./sprites.js?v=163','./itemart.js?v=163','./config.js?v=163','./app-cloud.js?v=163','./app-gcal.js?v=163','./app-onboard.js?v=163','./app-share.js?v=163','./app-collect.js?v=163','./app-native.js?v=163','./app-guide.js?v=163','./app-lore.js?v=163','./app-new.js?v=163','./app-day.js?v=163','./app-bounty.js?v=163','./app-streak.js?v=163','./app-juice.js?v=163','./app-boot.js?v=163','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=163').then(r=>r.ok?c.put('./viewer3d.js?v=163',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
