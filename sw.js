const V='questlog-v160';
const CORE=['./','./index.html','./style.css?v=160','./ui-arcade.css?v=160','./ui-bloom.css?v=160','./ui-pixelrpg.css?v=160','./ui-blocky.css?v=160','./ui-console.css?v=160','./battle.css?v=160','./battle.js?v=160','./loot.js?v=160','./mythic.js?v=160','./boss.js?v=160','./hero.js?v=160','./features.js?v=160','./bossart.js?v=160','./bossart2.js?v=160','./dungeon.js?v=160','./companions.js?v=160','./suggest.js?v=160','./app-state.js?v=160','./app-rewards.js?v=160','./app-home.js?v=160','./app-pages.js?v=160','./app-ui.js?v=160','./app-input.js?v=160','./gearicons.js?v=160','./sprites.js?v=160','./itemart.js?v=160','./config.js?v=160','./app-cloud.js?v=160','./app-gcal.js?v=160','./app-onboard.js?v=160','./app-share.js?v=160','./app-collect.js?v=160','./app-native.js?v=160','./app-guide.js?v=160','./app-lore.js?v=160','./app-boot.js?v=160','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=160').then(r=>r.ok?c.put('./viewer3d.js?v=160',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
