const V='questlog-v166';
const CORE=['./','./index.html','./style.css?v=166','./ui-arcade.css?v=166','./ui-bloom.css?v=166','./ui-pixelrpg.css?v=166','./ui-blocky.css?v=166','./ui-console.css?v=166','./battle.css?v=166','./juice.css?v=166','./battle.js?v=166','./loot.js?v=166','./mythic.js?v=166','./boss.js?v=166','./hero.js?v=166','./features.js?v=166','./bossart.js?v=166','./bossart2.js?v=166','./dungeon.js?v=166','./companions.js?v=166','./suggest.js?v=166','./app-look.js?v=166','./app-state.js?v=166','./app-rewards.js?v=166','./app-home.js?v=166','./app-pages.js?v=166','./app-ui.js?v=166','./app-input.js?v=166','./gearicons.js?v=166','./sprites.js?v=166','./itemart.js?v=166','./config.js?v=166','./app-cloud.js?v=166','./app-gcal.js?v=166','./app-onboard.js?v=166','./app-share.js?v=166','./app-collect.js?v=166','./app-native.js?v=166','./app-guide.js?v=166','./app-lore.js?v=166','./app-new.js?v=166','./app-day.js?v=166','./app-bounty.js?v=166','./app-streak.js?v=166','./app-juice.js?v=166','./app-boot.js?v=166','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=166').then(r=>r.ok?c.put('./viewer3d.js?v=166',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
