const V='questlog-v155';
const CORE=['./','./index.html','./style.css?v=155','./ui-arcade.css?v=155','./ui-bloom.css?v=155','./ui-pixelrpg.css?v=155','./ui-blocky.css?v=155','./ui-console.css?v=155','./battle.css?v=155','./battle.js?v=155','./loot.js?v=155','./mythic.js?v=155','./boss.js?v=155','./hero.js?v=155','./features.js?v=155','./bossart.js?v=155','./bossart2.js?v=155','./dungeon.js?v=155','./companions.js?v=155','./suggest.js?v=155','./app-state.js?v=155','./app-rewards.js?v=155','./app-home.js?v=155','./app-pages.js?v=155','./app-ui.js?v=155','./app-input.js?v=155','./gearicons.js?v=155','./sprites.js?v=155','./itemart.js?v=155','./config.js?v=155','./app-cloud.js?v=155','./app-onboard.js?v=155','./app-share.js?v=155','./app-collect.js?v=155','./app-native.js?v=155','./app-guide.js?v=155','./app-lore.js?v=155','./app-boot.js?v=155','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=155').then(r=>r.ok?c.put('./viewer3d.js?v=155',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
