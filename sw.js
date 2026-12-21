const V='questlog-v154';
const CORE=['./','./index.html','./style.css?v=154','./ui-arcade.css?v=154','./ui-bloom.css?v=154','./ui-pixelrpg.css?v=154','./ui-blocky.css?v=154','./ui-console.css?v=154','./battle.css?v=154','./battle.js?v=154','./loot.js?v=154','./mythic.js?v=154','./boss.js?v=154','./hero.js?v=154','./features.js?v=154','./bossart.js?v=154','./bossart2.js?v=154','./dungeon.js?v=154','./companions.js?v=154','./suggest.js?v=154','./app-state.js?v=154','./app-rewards.js?v=154','./app-home.js?v=154','./app-pages.js?v=154','./app-ui.js?v=154','./app-input.js?v=154','./gearicons.js?v=154','./sprites.js?v=154','./itemart.js?v=154','./config.js?v=154','./app-cloud.js?v=154','./app-onboard.js?v=154','./app-share.js?v=154','./app-collect.js?v=154','./app-native.js?v=154','./app-guide.js?v=154','./app-lore.js?v=154','./app-boot.js?v=154','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=154').then(r=>r.ok?c.put('./viewer3d.js?v=154',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
