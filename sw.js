const V='questlog-v161';
const CORE=['./','./index.html','./style.css?v=161','./ui-arcade.css?v=161','./ui-bloom.css?v=161','./ui-pixelrpg.css?v=161','./ui-blocky.css?v=161','./ui-console.css?v=161','./battle.css?v=161','./battle.js?v=161','./loot.js?v=161','./mythic.js?v=161','./boss.js?v=161','./hero.js?v=161','./features.js?v=161','./bossart.js?v=161','./bossart2.js?v=161','./dungeon.js?v=161','./companions.js?v=161','./suggest.js?v=161','./app-state.js?v=161','./app-rewards.js?v=161','./app-home.js?v=161','./app-pages.js?v=161','./app-ui.js?v=161','./app-input.js?v=161','./gearicons.js?v=161','./sprites.js?v=161','./itemart.js?v=161','./config.js?v=161','./app-cloud.js?v=161','./app-gcal.js?v=161','./app-onboard.js?v=161','./app-share.js?v=161','./app-collect.js?v=161','./app-native.js?v=161','./app-guide.js?v=161','./app-lore.js?v=161','./app-bounty.js?v=161','./app-streak.js?v=161','./app-boot.js?v=161','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=161').then(r=>r.ok?c.put('./viewer3d.js?v=161',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
