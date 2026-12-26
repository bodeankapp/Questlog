const V='questlog-v233';
const CORE=['./','./index.html','./style.css?v=233','./ui-arcade.css?v=233','./ui-bloom.css?v=233','./ui-comic.css?v=233','./ui-neon.css?v=233','./ui-astral.css?v=233','./ui-dark.css?v=233','./ui-type.css?v=233','./battle.css?v=233','./juice.css?v=233','./battle.js?v=233','./loot.js?v=233','./mythic.js?v=233','./sets.js?v=233','./boss.js?v=233','./hero.js?v=233','./features.js?v=233','./dungeon.js?v=233','./companions.js?v=233','./suggest.js?v=233','./road.js?v=233','./compass.js?v=233','./app-look.js?v=233','./app-state.js?v=233','./app-rewards.js?v=233','./app-home.js?v=233','./app-pages.js?v=233','./app-tower.js?v=233','./app-sets.js?v=233','./app-hunt.js?v=233','./app-foe.js?v=233','./app-ui.js?v=233','./app-input.js?v=233','./gearicons.js?v=233','./sprites.js?v=233','./itemart.js?v=233','./config.js?v=233','./app-cloud.js?v=233','./app-gcal.js?v=233','./app-accounts.js?v=233','./app-onboard.js?v=233','./app-share.js?v=233','./app-collect.js?v=233','./app-native.js?v=233','./app-guide.js?v=233','./app-lore.js?v=233','./app-new.js?v=233','./app-day.js?v=233','./app-bounty.js?v=233','./app-streak.js?v=233','./app-sound.js?v=233','./sfx-data.js?v=233','./app-juice.js?v=233','./app-finale.js?v=233','./app-arena.js?v=233','./app-fight.js?v=233','./questbook.js?v=233','./app-quests.js?v=233','./app-book.js?v=233','./app-track.js?v=233','./app-qpage.js?v=233','./app-season.js?v=233','./app-road.js?v=233','./app-compass.js?v=233','./app-workout.js?v=233','./app-start.js?v=233','./app-back.js?v=233','./app-ios.js?v=233','./app-boot.js?v=233','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=233').then(r=>r.ok?c.put('./viewer3d.js?v=233',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
