const V='questlog-v234';
const CORE=['./','./index.html','./style.css?v=234','./ui-arcade.css?v=234','./ui-bloom.css?v=234','./ui-comic.css?v=234','./ui-neon.css?v=234','./ui-astral.css?v=234','./ui-dark.css?v=234','./ui-type.css?v=234','./battle.css?v=234','./juice.css?v=234','./battle.js?v=234','./loot.js?v=234','./mythic.js?v=234','./sets.js?v=234','./boss.js?v=234','./hero.js?v=234','./features.js?v=234','./dungeon.js?v=234','./companions.js?v=234','./suggest.js?v=234','./road.js?v=234','./compass.js?v=234','./app-look.js?v=234','./app-state.js?v=234','./app-rewards.js?v=234','./app-home.js?v=234','./app-pages.js?v=234','./app-tower.js?v=234','./app-sets.js?v=234','./app-hunt.js?v=234','./app-foe.js?v=234','./app-ui.js?v=234','./app-input.js?v=234','./gearicons.js?v=234','./sprites.js?v=234','./itemart.js?v=234','./config.js?v=234','./app-cloud.js?v=234','./app-gcal.js?v=234','./app-accounts.js?v=234','./app-onboard.js?v=234','./app-share.js?v=234','./app-collect.js?v=234','./app-native.js?v=234','./app-guide.js?v=234','./app-lore.js?v=234','./app-new.js?v=234','./app-day.js?v=234','./app-bounty.js?v=234','./app-streak.js?v=234','./app-sound.js?v=234','./sfx-data.js?v=234','./app-juice.js?v=234','./app-finale.js?v=234','./app-arena.js?v=234','./app-fight.js?v=234','./questbook.js?v=234','./app-quests.js?v=234','./app-book.js?v=234','./app-track.js?v=234','./app-qpage.js?v=234','./app-season.js?v=234','./app-road.js?v=234','./app-compass.js?v=234','./app-workout.js?v=234','./app-start.js?v=234','./app-back.js?v=234','./app-ios.js?v=234','./app-boot.js?v=234','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=234').then(r=>r.ok?c.put('./viewer3d.js?v=234',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
