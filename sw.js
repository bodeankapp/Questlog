const V='questlog-v137';
const CORE=['./','./index.html','./style.css?v=137','./ui-arcade.css?v=137','./ui-zen.css?v=137','./ui-system.css?v=137','./ui-tavern.css?v=137','./battle.css?v=137','./battle.js?v=137','./loot.js?v=137','./mythic.js?v=137','./boss.js?v=137','./hero.js?v=137','./features.js?v=137','./bossart.js?v=137','./bossart2.js?v=137','./dungeon.js?v=137','./companions.js?v=137','./suggest.js?v=137','./app-state.js?v=137','./app-rewards.js?v=137','./app-home.js?v=137','./app-pages.js?v=137','./app-ui.js?v=137','./app-input.js?v=137','./gearicons.js?v=137','./config.js?v=137','./app-cloud.js?v=137','./app-onboard.js?v=137','./app-share.js?v=137','./app-native.js?v=137','./app-boot.js?v=137','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=137').then(r=>r.ok?c.put('./viewer3d.js?v=137',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
