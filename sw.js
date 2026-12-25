const V='questlog-v197';
const CORE=['./','./index.html','./style.css?v=197','./ui-arcade.css?v=197','./ui-bloom.css?v=197','./ui-comic.css?v=197','./ui-neon.css?v=197','./ui-astral.css?v=197','./ui-dark.css?v=197','./ui-type.css?v=197','./battle.css?v=197','./juice.css?v=197','./battle.js?v=197','./loot.js?v=197','./mythic.js?v=197','./sets.js?v=197','./boss.js?v=197','./hero.js?v=197','./features.js?v=197','./dungeon.js?v=197','./companions.js?v=197','./suggest.js?v=197','./road.js?v=197','./compass.js?v=197','./app-look.js?v=197','./app-state.js?v=197','./app-rewards.js?v=197','./app-home.js?v=197','./app-pages.js?v=197','./app-tower.js?v=197','./app-sets.js?v=197','./app-ui.js?v=197','./app-input.js?v=197','./gearicons.js?v=197','./sprites.js?v=197','./itemart.js?v=197','./config.js?v=197','./app-cloud.js?v=197','./app-gcal.js?v=197','./app-onboard.js?v=197','./app-share.js?v=197','./app-collect.js?v=197','./app-native.js?v=197','./app-guide.js?v=197','./app-lore.js?v=197','./app-new.js?v=197','./app-day.js?v=197','./app-bounty.js?v=197','./app-streak.js?v=197','./app-sound.js?v=197','./app-juice.js?v=197','./app-finale.js?v=197','./app-fight.js?v=197','./questbook.js?v=197','./app-quests.js?v=197','./app-road.js?v=197','./app-compass.js?v=197','./app-workout.js?v=197','./app-start.js?v=197','./app-boot.js?v=197','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=197').then(r=>r.ok?c.put('./viewer3d.js?v=197',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
