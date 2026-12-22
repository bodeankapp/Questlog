const V='questlog-v159';
const CORE=['./','./index.html','./style.css?v=159','./ui-arcade.css?v=159','./ui-bloom.css?v=159','./ui-pixelrpg.css?v=159','./ui-blocky.css?v=159','./ui-console.css?v=159','./battle.css?v=159','./battle.js?v=159','./loot.js?v=159','./mythic.js?v=159','./boss.js?v=159','./hero.js?v=159','./features.js?v=159','./bossart.js?v=159','./bossart2.js?v=159','./dungeon.js?v=159','./companions.js?v=159','./suggest.js?v=159','./app-state.js?v=159','./app-rewards.js?v=159','./app-home.js?v=159','./app-pages.js?v=159','./app-ui.js?v=159','./app-input.js?v=159','./gearicons.js?v=159','./sprites.js?v=159','./itemart.js?v=159','./config.js?v=159','./app-cloud.js?v=159','./app-gcal.js?v=159','./app-onboard.js?v=159','./app-share.js?v=159','./app-collect.js?v=159','./app-native.js?v=159','./app-guide.js?v=159','./app-lore.js?v=159','./app-boot.js?v=159','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=159').then(r=>r.ok?c.put('./viewer3d.js?v=159',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
