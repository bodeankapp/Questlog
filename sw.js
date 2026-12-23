const V='questlog-v162';
const CORE=['./','./index.html','./style.css?v=162','./ui-arcade.css?v=162','./ui-bloom.css?v=162','./ui-pixelrpg.css?v=162','./ui-blocky.css?v=162','./ui-console.css?v=162','./battle.css?v=162','./juice.css?v=162','./battle.js?v=162','./loot.js?v=162','./mythic.js?v=162','./boss.js?v=162','./hero.js?v=162','./features.js?v=162','./bossart.js?v=162','./bossart2.js?v=162','./dungeon.js?v=162','./companions.js?v=162','./suggest.js?v=162','./app-state.js?v=162','./app-rewards.js?v=162','./app-home.js?v=162','./app-pages.js?v=162','./app-ui.js?v=162','./app-input.js?v=162','./gearicons.js?v=162','./sprites.js?v=162','./itemart.js?v=162','./config.js?v=162','./app-cloud.js?v=162','./app-gcal.js?v=162','./app-onboard.js?v=162','./app-share.js?v=162','./app-collect.js?v=162','./app-native.js?v=162','./app-guide.js?v=162','./app-lore.js?v=162','./app-new.js?v=162','./app-bounty.js?v=162','./app-streak.js?v=162','./app-juice.js?v=162','./app-boot.js?v=162','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=162').then(r=>r.ok?c.put('./viewer3d.js?v=162',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
