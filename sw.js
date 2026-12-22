const V='questlog-v158';
const CORE=['./','./index.html','./style.css?v=158','./ui-arcade.css?v=158','./ui-bloom.css?v=158','./ui-pixelrpg.css?v=158','./ui-blocky.css?v=158','./ui-console.css?v=158','./battle.css?v=158','./battle.js?v=158','./loot.js?v=158','./mythic.js?v=158','./boss.js?v=158','./hero.js?v=158','./features.js?v=158','./bossart.js?v=158','./bossart2.js?v=158','./dungeon.js?v=158','./companions.js?v=158','./suggest.js?v=158','./app-state.js?v=158','./app-rewards.js?v=158','./app-home.js?v=158','./app-pages.js?v=158','./app-ui.js?v=158','./app-input.js?v=158','./gearicons.js?v=158','./sprites.js?v=158','./itemart.js?v=158','./config.js?v=158','./app-cloud.js?v=158','./app-onboard.js?v=158','./app-share.js?v=158','./app-collect.js?v=158','./app-native.js?v=158','./app-guide.js?v=158','./app-lore.js?v=158','./app-boot.js?v=158','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=158').then(r=>r.ok?c.put('./viewer3d.js?v=158',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
