const V='questlog-v148';
const CORE=['./','./index.html','./style.css?v=148','./ui-arcade.css?v=148','./ui-bloom.css?v=148','./battle.css?v=148','./battle.js?v=148','./loot.js?v=148','./mythic.js?v=148','./boss.js?v=148','./hero.js?v=148','./features.js?v=148','./bossart.js?v=148','./bossart2.js?v=148','./dungeon.js?v=148','./companions.js?v=148','./suggest.js?v=148','./app-state.js?v=148','./app-rewards.js?v=148','./app-home.js?v=148','./app-pages.js?v=148','./app-ui.js?v=148','./app-input.js?v=148','./gearicons.js?v=148','./itemart.js?v=148','./config.js?v=148','./app-cloud.js?v=148','./app-onboard.js?v=148','./app-share.js?v=148','./app-collect.js?v=148','./app-native.js?v=148','./app-guide.js?v=148','./app-boot.js?v=148','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=148').then(r=>r.ok?c.put('./viewer3d.js?v=148',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
