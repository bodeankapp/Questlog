const V='questlog-v229';
const CORE=['./','./index.html','./style.css?v=229','./ui-arcade.css?v=229','./ui-bloom.css?v=229','./ui-comic.css?v=229','./ui-neon.css?v=229','./ui-astral.css?v=229','./ui-dark.css?v=229','./ui-type.css?v=229','./battle.css?v=229','./juice.css?v=229','./battle.js?v=229','./loot.js?v=229','./mythic.js?v=229','./sets.js?v=229','./boss.js?v=229','./hero.js?v=229','./features.js?v=229','./dungeon.js?v=229','./companions.js?v=229','./suggest.js?v=229','./road.js?v=229','./compass.js?v=229','./app-look.js?v=229','./app-state.js?v=229','./app-rewards.js?v=229','./app-home.js?v=229','./app-pages.js?v=229','./app-tower.js?v=229','./app-sets.js?v=229','./app-hunt.js?v=229','./app-foe.js?v=229','./app-ui.js?v=229','./app-input.js?v=229','./gearicons.js?v=229','./sprites.js?v=229','./itemart.js?v=229','./config.js?v=229','./app-cloud.js?v=229','./app-gcal.js?v=229','./app-accounts.js?v=229','./app-onboard.js?v=229','./app-share.js?v=229','./app-collect.js?v=229','./app-native.js?v=229','./app-guide.js?v=229','./app-lore.js?v=229','./app-new.js?v=229','./app-day.js?v=229','./app-bounty.js?v=229','./app-streak.js?v=229','./app-sound.js?v=229','./sfx-data.js?v=229','./app-juice.js?v=229','./app-finale.js?v=229','./app-arena.js?v=229','./app-fight.js?v=229','./questbook.js?v=229','./app-quests.js?v=229','./app-book.js?v=229','./app-track.js?v=229','./app-qpage.js?v=229','./app-season.js?v=229','./app-road.js?v=229','./app-compass.js?v=229','./app-workout.js?v=229','./app-start.js?v=229','./app-back.js?v=229','./app-ios.js?v=229','./app-boot.js?v=229','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=229').then(r=>r.ok?c.put('./viewer3d.js?v=229',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
