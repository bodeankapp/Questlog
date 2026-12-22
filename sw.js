const V='questlog-v157';
const CORE=['./','./index.html','./style.css?v=157','./ui-arcade.css?v=157','./ui-bloom.css?v=157','./ui-pixelrpg.css?v=157','./ui-blocky.css?v=157','./ui-console.css?v=157','./battle.css?v=157','./battle.js?v=157','./loot.js?v=157','./mythic.js?v=157','./boss.js?v=157','./hero.js?v=157','./features.js?v=157','./bossart.js?v=157','./bossart2.js?v=157','./dungeon.js?v=157','./companions.js?v=157','./suggest.js?v=157','./app-state.js?v=157','./app-rewards.js?v=157','./app-home.js?v=157','./app-pages.js?v=157','./app-ui.js?v=157','./app-input.js?v=157','./gearicons.js?v=157','./sprites.js?v=157','./itemart.js?v=157','./config.js?v=157','./app-cloud.js?v=157','./app-onboard.js?v=157','./app-share.js?v=157','./app-collect.js?v=157','./app-native.js?v=157','./app-guide.js?v=157','./app-lore.js?v=157','./app-boot.js?v=157','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=157').then(r=>r.ok?c.put('./viewer3d.js?v=157',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
