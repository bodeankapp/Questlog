const V='questlog-v196';
const CORE=['./','./index.html','./style.css?v=196','./ui-arcade.css?v=196','./ui-bloom.css?v=196','./ui-comic.css?v=196','./ui-neon.css?v=196','./ui-astral.css?v=196','./ui-dark.css?v=196','./ui-type.css?v=196','./battle.css?v=196','./juice.css?v=196','./battle.js?v=196','./loot.js?v=196','./mythic.js?v=196','./sets.js?v=196','./boss.js?v=196','./hero.js?v=196','./features.js?v=196','./dungeon.js?v=196','./companions.js?v=196','./suggest.js?v=196','./road.js?v=196','./compass.js?v=196','./app-look.js?v=196','./app-state.js?v=196','./app-rewards.js?v=196','./app-home.js?v=196','./app-pages.js?v=196','./app-tower.js?v=196','./app-sets.js?v=196','./app-ui.js?v=196','./app-input.js?v=196','./gearicons.js?v=196','./sprites.js?v=196','./itemart.js?v=196','./config.js?v=196','./app-cloud.js?v=196','./app-gcal.js?v=196','./app-onboard.js?v=196','./app-share.js?v=196','./app-collect.js?v=196','./app-native.js?v=196','./app-guide.js?v=196','./app-lore.js?v=196','./app-new.js?v=196','./app-day.js?v=196','./app-bounty.js?v=196','./app-streak.js?v=196','./app-sound.js?v=196','./app-juice.js?v=196','./app-finale.js?v=196','./app-fight.js?v=196','./questbook.js?v=196','./app-quests.js?v=196','./app-road.js?v=196','./app-compass.js?v=196','./app-workout.js?v=196','./app-start.js?v=196','./app-boot.js?v=196','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=196').then(r=>r.ok?c.put('./viewer3d.js?v=196',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
