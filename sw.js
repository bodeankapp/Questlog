const V='questlog-v165';
const CORE=['./','./index.html','./style.css?v=165','./ui-arcade.css?v=165','./ui-bloom.css?v=165','./ui-pixelrpg.css?v=165','./ui-blocky.css?v=165','./ui-console.css?v=165','./battle.css?v=165','./juice.css?v=165','./battle.js?v=165','./loot.js?v=165','./mythic.js?v=165','./boss.js?v=165','./hero.js?v=165','./features.js?v=165','./bossart.js?v=165','./bossart2.js?v=165','./dungeon.js?v=165','./companions.js?v=165','./suggest.js?v=165','./app-state.js?v=165','./app-rewards.js?v=165','./app-home.js?v=165','./app-pages.js?v=165','./app-ui.js?v=165','./app-input.js?v=165','./gearicons.js?v=165','./sprites.js?v=165','./itemart.js?v=165','./config.js?v=165','./app-cloud.js?v=165','./app-gcal.js?v=165','./app-onboard.js?v=165','./app-share.js?v=165','./app-collect.js?v=165','./app-native.js?v=165','./app-guide.js?v=165','./app-lore.js?v=165','./app-new.js?v=165','./app-day.js?v=165','./app-bounty.js?v=165','./app-streak.js?v=165','./app-juice.js?v=165','./app-boot.js?v=165','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=165').then(r=>r.ok?c.put('./viewer3d.js?v=165',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
