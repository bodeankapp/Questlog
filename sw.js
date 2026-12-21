const V='questlog-v147';
const CORE=['./','./index.html','./style.css?v=147','./ui-arcade.css?v=147','./ui-ironforge.css?v=147','./ui-neon.css?v=147','./ui-clutch.css?v=147','./ui-bloom.css?v=147','./battle.css?v=147','./battle.js?v=147','./loot.js?v=147','./mythic.js?v=147','./boss.js?v=147','./hero.js?v=147','./features.js?v=147','./bossart.js?v=147','./bossart2.js?v=147','./dungeon.js?v=147','./companions.js?v=147','./suggest.js?v=147','./app-state.js?v=147','./app-rewards.js?v=147','./app-home.js?v=147','./app-pages.js?v=147','./app-ui.js?v=147','./app-input.js?v=147','./gearicons.js?v=147','./itemart.js?v=147','./config.js?v=147','./app-cloud.js?v=147','./app-onboard.js?v=147','./app-share.js?v=147','./app-collect.js?v=147','./app-native.js?v=147','./app-guide.js?v=147','./app-boot.js?v=147','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=147').then(r=>r.ok?c.put('./viewer3d.js?v=147',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
