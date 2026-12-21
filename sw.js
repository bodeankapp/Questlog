const V='questlog-v153';
const CORE=['./','./index.html','./style.css?v=153','./ui-arcade.css?v=153','./ui-bloom.css?v=153','./ui-pixelrpg.css?v=153','./ui-blocky.css?v=153','./ui-console.css?v=153','./battle.css?v=153','./battle.js?v=153','./loot.js?v=153','./mythic.js?v=153','./boss.js?v=153','./hero.js?v=153','./features.js?v=153','./bossart.js?v=153','./bossart2.js?v=153','./dungeon.js?v=153','./companions.js?v=153','./suggest.js?v=153','./app-state.js?v=153','./app-rewards.js?v=153','./app-home.js?v=153','./app-pages.js?v=153','./app-ui.js?v=153','./app-input.js?v=153','./gearicons.js?v=153','./sprites.js?v=153','./itemart.js?v=153','./config.js?v=153','./app-cloud.js?v=153','./app-onboard.js?v=153','./app-share.js?v=153','./app-collect.js?v=153','./app-native.js?v=153','./app-guide.js?v=153','./app-lore.js?v=153','./app-boot.js?v=153','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=153').then(r=>r.ok?c.put('./viewer3d.js?v=153',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
