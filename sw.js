const V='questlog-v205';
const CORE=['./','./index.html','./style.css?v=205','./ui-arcade.css?v=205','./ui-bloom.css?v=205','./ui-comic.css?v=205','./ui-neon.css?v=205','./ui-astral.css?v=205','./ui-dark.css?v=205','./ui-type.css?v=205','./battle.css?v=205','./juice.css?v=205','./battle.js?v=205','./loot.js?v=205','./mythic.js?v=205','./sets.js?v=205','./boss.js?v=205','./hero.js?v=205','./features.js?v=205','./dungeon.js?v=205','./companions.js?v=205','./suggest.js?v=205','./road.js?v=205','./compass.js?v=205','./app-look.js?v=205','./app-state.js?v=205','./app-rewards.js?v=205','./app-home.js?v=205','./app-pages.js?v=205','./app-tower.js?v=205','./app-sets.js?v=205','./app-hunt.js?v=205','./app-ui.js?v=205','./app-input.js?v=205','./gearicons.js?v=205','./sprites.js?v=205','./itemart.js?v=205','./config.js?v=205','./app-cloud.js?v=205','./app-gcal.js?v=205','./app-accounts.js?v=205','./app-onboard.js?v=205','./app-share.js?v=205','./app-collect.js?v=205','./app-native.js?v=205','./app-guide.js?v=205','./app-lore.js?v=205','./app-new.js?v=205','./app-day.js?v=205','./app-bounty.js?v=205','./app-streak.js?v=205','./app-sound.js?v=205','./app-juice.js?v=205','./app-finale.js?v=205','./app-fight.js?v=205','./questbook.js?v=205','./app-quests.js?v=205','./app-book.js?v=205','./app-road.js?v=205','./app-compass.js?v=205','./app-workout.js?v=205','./app-start.js?v=205','./app-boot.js?v=205','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=205').then(r=>r.ok?c.put('./viewer3d.js?v=205',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
