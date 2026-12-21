const V='questlog-v149';
const CORE=['./','./index.html','./style.css?v=149','./ui-arcade.css?v=149','./ui-bloom.css?v=149','./battle.css?v=149','./battle.js?v=149','./loot.js?v=149','./mythic.js?v=149','./boss.js?v=149','./hero.js?v=149','./features.js?v=149','./bossart.js?v=149','./bossart2.js?v=149','./dungeon.js?v=149','./companions.js?v=149','./suggest.js?v=149','./app-state.js?v=149','./app-rewards.js?v=149','./app-home.js?v=149','./app-pages.js?v=149','./app-ui.js?v=149','./app-input.js?v=149','./gearicons.js?v=149','./itemart.js?v=149','./config.js?v=149','./app-cloud.js?v=149','./app-onboard.js?v=149','./app-share.js?v=149','./app-collect.js?v=149','./app-native.js?v=149','./app-guide.js?v=149','./app-boot.js?v=149','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=149').then(r=>r.ok?c.put('./viewer3d.js?v=149',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
