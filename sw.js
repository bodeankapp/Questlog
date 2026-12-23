const V='questlog-v172';
const CORE=['./','./index.html','./style.css?v=172','./ui-arcade.css?v=172','./ui-bloom.css?v=172','./ui-pixelrpg.css?v=172','./ui-blocky.css?v=172','./ui-console.css?v=172','./battle.css?v=172','./juice.css?v=172','./battle.js?v=172','./loot.js?v=172','./mythic.js?v=172','./boss.js?v=172','./hero.js?v=172','./features.js?v=172','./dungeon.js?v=172','./companions.js?v=172','./suggest.js?v=172','./app-look.js?v=172','./app-state.js?v=172','./app-rewards.js?v=172','./app-home.js?v=172','./app-pages.js?v=172','./app-tower.js?v=172','./app-ui.js?v=172','./app-input.js?v=172','./gearicons.js?v=172','./sprites.js?v=172','./itemart.js?v=172','./config.js?v=172','./app-cloud.js?v=172','./app-gcal.js?v=172','./app-onboard.js?v=172','./app-share.js?v=172','./app-collect.js?v=172','./app-native.js?v=172','./app-guide.js?v=172','./app-lore.js?v=172','./app-new.js?v=172','./app-day.js?v=172','./app-bounty.js?v=172','./app-streak.js?v=172','./app-juice.js?v=172','./app-boot.js?v=172','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=172').then(r=>r.ok?c.put('./viewer3d.js?v=172',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
