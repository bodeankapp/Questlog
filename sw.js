const V='questlog-v168';
const CORE=['./','./index.html','./style.css?v=168','./ui-arcade.css?v=168','./ui-bloom.css?v=168','./ui-pixelrpg.css?v=168','./ui-blocky.css?v=168','./ui-console.css?v=168','./battle.css?v=168','./juice.css?v=168','./battle.js?v=168','./loot.js?v=168','./mythic.js?v=168','./boss.js?v=168','./hero.js?v=168','./features.js?v=168','./bossart.js?v=168','./bossart2.js?v=168','./dungeon.js?v=168','./companions.js?v=168','./suggest.js?v=168','./app-look.js?v=168','./app-state.js?v=168','./app-rewards.js?v=168','./app-home.js?v=168','./app-pages.js?v=168','./app-ui.js?v=168','./app-input.js?v=168','./gearicons.js?v=168','./sprites.js?v=168','./itemart.js?v=168','./config.js?v=168','./app-cloud.js?v=168','./app-gcal.js?v=168','./app-onboard.js?v=168','./app-share.js?v=168','./app-collect.js?v=168','./app-native.js?v=168','./app-guide.js?v=168','./app-lore.js?v=168','./app-new.js?v=168','./app-day.js?v=168','./app-bounty.js?v=168','./app-streak.js?v=168','./app-juice.js?v=168','./app-boot.js?v=168','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=168').then(r=>r.ok?c.put('./viewer3d.js?v=168',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
