const V='questlog-v218';
const CORE=['./','./index.html','./style.css?v=218','./ui-arcade.css?v=218','./ui-bloom.css?v=218','./ui-comic.css?v=218','./ui-neon.css?v=218','./ui-astral.css?v=218','./ui-dark.css?v=218','./ui-type.css?v=218','./battle.css?v=218','./juice.css?v=218','./battle.js?v=218','./loot.js?v=218','./mythic.js?v=218','./sets.js?v=218','./boss.js?v=218','./hero.js?v=218','./features.js?v=218','./dungeon.js?v=218','./companions.js?v=218','./suggest.js?v=218','./road.js?v=218','./compass.js?v=218','./app-look.js?v=218','./app-state.js?v=218','./app-rewards.js?v=218','./app-home.js?v=218','./app-pages.js?v=218','./app-tower.js?v=218','./app-sets.js?v=218','./app-hunt.js?v=218','./app-foe.js?v=218','./app-ui.js?v=218','./app-input.js?v=218','./gearicons.js?v=218','./sprites.js?v=218','./itemart.js?v=218','./config.js?v=218','./app-cloud.js?v=218','./app-gcal.js?v=218','./app-accounts.js?v=218','./app-onboard.js?v=218','./app-share.js?v=218','./app-collect.js?v=218','./app-native.js?v=218','./app-guide.js?v=218','./app-lore.js?v=218','./app-new.js?v=218','./app-day.js?v=218','./app-bounty.js?v=218','./app-streak.js?v=218','./app-sound.js?v=218','./app-juice.js?v=218','./app-finale.js?v=218','./app-fight.js?v=218','./questbook.js?v=218','./app-quests.js?v=218','./app-book.js?v=218','./app-track.js?v=218','./app-qpage.js?v=218','./app-season.js?v=218','./app-road.js?v=218','./app-compass.js?v=218','./app-workout.js?v=218','./app-start.js?v=218','./app-boot.js?v=218','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=218').then(r=>r.ok?c.put('./viewer3d.js?v=218',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
