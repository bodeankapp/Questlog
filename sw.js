const V='questlog-v145';
const CORE=['./','./index.html','./style.css?v=145','./ui-arcade.css?v=145','./ui-ironforge.css?v=145','./ui-neon.css?v=145','./ui-clutch.css?v=145','./ui-bloom.css?v=145','./battle.css?v=145','./battle.js?v=145','./loot.js?v=145','./mythic.js?v=145','./boss.js?v=145','./hero.js?v=145','./features.js?v=145','./bossart.js?v=145','./bossart2.js?v=145','./dungeon.js?v=145','./companions.js?v=145','./suggest.js?v=145','./app-state.js?v=145','./app-rewards.js?v=145','./app-home.js?v=145','./app-pages.js?v=145','./app-ui.js?v=145','./app-input.js?v=145','./gearicons.js?v=145','./config.js?v=145','./app-cloud.js?v=145','./app-onboard.js?v=145','./app-share.js?v=145','./app-collect.js?v=145','./app-native.js?v=145','./app-guide.js?v=145','./app-boot.js?v=145','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=145').then(r=>r.ok?c.put('./viewer3d.js?v=145',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
