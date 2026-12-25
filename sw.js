const V='questlog-v199';
const CORE=['./','./index.html','./style.css?v=199','./ui-arcade.css?v=199','./ui-bloom.css?v=199','./ui-comic.css?v=199','./ui-neon.css?v=199','./ui-astral.css?v=199','./ui-dark.css?v=199','./ui-type.css?v=199','./battle.css?v=199','./juice.css?v=199','./battle.js?v=199','./loot.js?v=199','./mythic.js?v=199','./sets.js?v=199','./boss.js?v=199','./hero.js?v=199','./features.js?v=199','./dungeon.js?v=199','./companions.js?v=199','./suggest.js?v=199','./road.js?v=199','./compass.js?v=199','./app-look.js?v=199','./app-state.js?v=199','./app-rewards.js?v=199','./app-home.js?v=199','./app-pages.js?v=199','./app-tower.js?v=199','./app-sets.js?v=199','./app-ui.js?v=199','./app-input.js?v=199','./gearicons.js?v=199','./sprites.js?v=199','./itemart.js?v=199','./config.js?v=199','./app-cloud.js?v=199','./app-gcal.js?v=199','./app-onboard.js?v=199','./app-share.js?v=199','./app-collect.js?v=199','./app-native.js?v=199','./app-guide.js?v=199','./app-lore.js?v=199','./app-new.js?v=199','./app-day.js?v=199','./app-bounty.js?v=199','./app-streak.js?v=199','./app-sound.js?v=199','./app-juice.js?v=199','./app-finale.js?v=199','./app-fight.js?v=199','./questbook.js?v=199','./app-quests.js?v=199','./app-road.js?v=199','./app-compass.js?v=199','./app-workout.js?v=199','./app-start.js?v=199','./app-boot.js?v=199','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=199').then(r=>r.ok?c.put('./viewer3d.js?v=199',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
