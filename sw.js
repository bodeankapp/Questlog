const V='questlog-v143';
const CORE=['./','./index.html','./style.css?v=143','./ui-arcade.css?v=143','./battle.css?v=143','./battle.js?v=143','./loot.js?v=143','./mythic.js?v=143','./boss.js?v=143','./hero.js?v=143','./features.js?v=143','./bossart.js?v=143','./bossart2.js?v=143','./dungeon.js?v=143','./companions.js?v=143','./suggest.js?v=143','./app-state.js?v=143','./app-rewards.js?v=143','./app-home.js?v=143','./app-pages.js?v=143','./app-ui.js?v=143','./app-input.js?v=143','./gearicons.js?v=143','./config.js?v=143','./app-cloud.js?v=143','./app-onboard.js?v=143','./app-share.js?v=143','./app-collect.js?v=143','./app-native.js?v=143','./app-guide.js?v=143','./app-boot.js?v=143','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=143').then(r=>r.ok?c.put('./viewer3d.js?v=143',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
