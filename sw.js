const V='questlog-v164';
const CORE=['./','./index.html','./style.css?v=164','./ui-arcade.css?v=164','./ui-bloom.css?v=164','./ui-pixelrpg.css?v=164','./ui-blocky.css?v=164','./ui-console.css?v=164','./battle.css?v=164','./juice.css?v=164','./battle.js?v=164','./loot.js?v=164','./mythic.js?v=164','./boss.js?v=164','./hero.js?v=164','./features.js?v=164','./bossart.js?v=164','./bossart2.js?v=164','./dungeon.js?v=164','./companions.js?v=164','./suggest.js?v=164','./app-state.js?v=164','./app-rewards.js?v=164','./app-home.js?v=164','./app-pages.js?v=164','./app-ui.js?v=164','./app-input.js?v=164','./gearicons.js?v=164','./sprites.js?v=164','./itemart.js?v=164','./config.js?v=164','./app-cloud.js?v=164','./app-gcal.js?v=164','./app-onboard.js?v=164','./app-share.js?v=164','./app-collect.js?v=164','./app-native.js?v=164','./app-guide.js?v=164','./app-lore.js?v=164','./app-new.js?v=164','./app-day.js?v=164','./app-bounty.js?v=164','./app-streak.js?v=164','./app-juice.js?v=164','./app-boot.js?v=164','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=164').then(r=>r.ok?c.put('./viewer3d.js?v=164',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
