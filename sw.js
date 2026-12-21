const V='questlog-v151';
const CORE=['./','./index.html','./style.css?v=151','./ui-arcade.css?v=151','./ui-bloom.css?v=151','./ui-pixelrpg.css?v=151','./ui-blocky.css?v=151','./ui-console.css?v=151','./battle.css?v=151','./battle.js?v=151','./loot.js?v=151','./mythic.js?v=151','./boss.js?v=151','./hero.js?v=151','./features.js?v=151','./bossart.js?v=151','./bossart2.js?v=151','./dungeon.js?v=151','./companions.js?v=151','./suggest.js?v=151','./app-state.js?v=151','./app-rewards.js?v=151','./app-home.js?v=151','./app-pages.js?v=151','./app-ui.js?v=151','./app-input.js?v=151','./gearicons.js?v=151','./sprites.js?v=151','./itemart.js?v=151','./config.js?v=151','./app-cloud.js?v=151','./app-onboard.js?v=151','./app-share.js?v=151','./app-collect.js?v=151','./app-native.js?v=151','./app-guide.js?v=151','./app-boot.js?v=151','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=151').then(r=>r.ok?c.put('./viewer3d.js?v=151',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
