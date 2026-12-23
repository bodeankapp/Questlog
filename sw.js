const V='questlog-v170';
const CORE=['./','./index.html','./style.css?v=170','./ui-arcade.css?v=170','./ui-bloom.css?v=170','./ui-pixelrpg.css?v=170','./ui-blocky.css?v=170','./ui-console.css?v=170','./battle.css?v=170','./juice.css?v=170','./battle.js?v=170','./loot.js?v=170','./mythic.js?v=170','./boss.js?v=170','./hero.js?v=170','./features.js?v=170','./bossart.js?v=170','./bossart2.js?v=170','./dungeon.js?v=170','./companions.js?v=170','./suggest.js?v=170','./app-look.js?v=170','./app-state.js?v=170','./app-rewards.js?v=170','./app-home.js?v=170','./app-pages.js?v=170','./app-ui.js?v=170','./app-input.js?v=170','./gearicons.js?v=170','./sprites.js?v=170','./itemart.js?v=170','./config.js?v=170','./app-cloud.js?v=170','./app-gcal.js?v=170','./app-onboard.js?v=170','./app-share.js?v=170','./app-collect.js?v=170','./app-native.js?v=170','./app-guide.js?v=170','./app-lore.js?v=170','./app-new.js?v=170','./app-day.js?v=170','./app-bounty.js?v=170','./app-streak.js?v=170','./app-juice.js?v=170','./app-boot.js?v=170','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=170').then(r=>r.ok?c.put('./viewer3d.js?v=170',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
