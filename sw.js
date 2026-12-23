const V='questlog-v171';
const CORE=['./','./index.html','./style.css?v=171','./ui-arcade.css?v=171','./ui-bloom.css?v=171','./ui-pixelrpg.css?v=171','./ui-blocky.css?v=171','./ui-console.css?v=171','./battle.css?v=171','./juice.css?v=171','./battle.js?v=171','./loot.js?v=171','./mythic.js?v=171','./boss.js?v=171','./hero.js?v=171','./features.js?v=171','./bossart.js?v=171','./bossart2.js?v=171','./dungeon.js?v=171','./companions.js?v=171','./suggest.js?v=171','./app-look.js?v=171','./app-state.js?v=171','./app-rewards.js?v=171','./app-home.js?v=171','./app-pages.js?v=171','./app-ui.js?v=171','./app-input.js?v=171','./gearicons.js?v=171','./sprites.js?v=171','./itemart.js?v=171','./config.js?v=171','./app-cloud.js?v=171','./app-gcal.js?v=171','./app-onboard.js?v=171','./app-share.js?v=171','./app-collect.js?v=171','./app-native.js?v=171','./app-guide.js?v=171','./app-lore.js?v=171','./app-new.js?v=171','./app-day.js?v=171','./app-bounty.js?v=171','./app-streak.js?v=171','./app-juice.js?v=171','./app-boot.js?v=171','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=171').then(r=>r.ok?c.put('./viewer3d.js?v=171',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
