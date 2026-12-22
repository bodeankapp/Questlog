const V='questlog-v156';
const CORE=['./','./index.html','./style.css?v=156','./ui-arcade.css?v=156','./ui-bloom.css?v=156','./ui-pixelrpg.css?v=156','./ui-blocky.css?v=156','./ui-console.css?v=156','./battle.css?v=156','./battle.js?v=156','./loot.js?v=156','./mythic.js?v=156','./boss.js?v=156','./hero.js?v=156','./features.js?v=156','./bossart.js?v=156','./bossart2.js?v=156','./dungeon.js?v=156','./companions.js?v=156','./suggest.js?v=156','./app-state.js?v=156','./app-rewards.js?v=156','./app-home.js?v=156','./app-pages.js?v=156','./app-ui.js?v=156','./app-input.js?v=156','./gearicons.js?v=156','./sprites.js?v=156','./itemart.js?v=156','./config.js?v=156','./app-cloud.js?v=156','./app-onboard.js?v=156','./app-share.js?v=156','./app-collect.js?v=156','./app-native.js?v=156','./app-guide.js?v=156','./app-lore.js?v=156','./app-boot.js?v=156','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=156').then(r=>r.ok?c.put('./viewer3d.js?v=156',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
