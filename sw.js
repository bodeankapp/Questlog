const V='questlog-v174';
const CORE=['./','./index.html','./style.css?v=174','./ui-arcade.css?v=174','./ui-bloom.css?v=174','./ui-pixelrpg.css?v=174','./ui-blocky.css?v=174','./ui-console.css?v=174','./battle.css?v=174','./juice.css?v=174','./battle.js?v=174','./loot.js?v=174','./mythic.js?v=174','./boss.js?v=174','./hero.js?v=174','./features.js?v=174','./dungeon.js?v=174','./companions.js?v=174','./suggest.js?v=174','./app-look.js?v=174','./app-state.js?v=174','./app-rewards.js?v=174','./app-home.js?v=174','./app-pages.js?v=174','./app-tower.js?v=174','./app-ui.js?v=174','./app-input.js?v=174','./gearicons.js?v=174','./sprites.js?v=174','./itemart.js?v=174','./config.js?v=174','./app-cloud.js?v=174','./app-gcal.js?v=174','./app-onboard.js?v=174','./app-share.js?v=174','./app-collect.js?v=174','./app-native.js?v=174','./app-guide.js?v=174','./app-lore.js?v=174','./app-new.js?v=174','./app-day.js?v=174','./app-bounty.js?v=174','./app-streak.js?v=174','./app-juice.js?v=174','./questbook.js?v=174','./app-quests.js?v=174','./app-workout.js?v=174','./app-boot.js?v=174','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=174').then(r=>r.ok?c.put('./viewer3d.js?v=174',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
