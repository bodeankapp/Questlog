const V='questlog-v232';
const CORE=['./','./index.html','./style.css?v=232','./ui-arcade.css?v=232','./ui-bloom.css?v=232','./ui-comic.css?v=232','./ui-neon.css?v=232','./ui-astral.css?v=232','./ui-dark.css?v=232','./ui-type.css?v=232','./battle.css?v=232','./juice.css?v=232','./battle.js?v=232','./loot.js?v=232','./mythic.js?v=232','./sets.js?v=232','./boss.js?v=232','./hero.js?v=232','./features.js?v=232','./dungeon.js?v=232','./companions.js?v=232','./suggest.js?v=232','./road.js?v=232','./compass.js?v=232','./app-look.js?v=232','./app-state.js?v=232','./app-rewards.js?v=232','./app-home.js?v=232','./app-pages.js?v=232','./app-tower.js?v=232','./app-sets.js?v=232','./app-hunt.js?v=232','./app-foe.js?v=232','./app-ui.js?v=232','./app-input.js?v=232','./gearicons.js?v=232','./sprites.js?v=232','./itemart.js?v=232','./config.js?v=232','./app-cloud.js?v=232','./app-gcal.js?v=232','./app-accounts.js?v=232','./app-onboard.js?v=232','./app-share.js?v=232','./app-collect.js?v=232','./app-native.js?v=232','./app-guide.js?v=232','./app-lore.js?v=232','./app-new.js?v=232','./app-day.js?v=232','./app-bounty.js?v=232','./app-streak.js?v=232','./app-sound.js?v=232','./sfx-data.js?v=232','./app-juice.js?v=232','./app-finale.js?v=232','./app-arena.js?v=232','./app-fight.js?v=232','./questbook.js?v=232','./app-quests.js?v=232','./app-book.js?v=232','./app-track.js?v=232','./app-qpage.js?v=232','./app-season.js?v=232','./app-road.js?v=232','./app-compass.js?v=232','./app-workout.js?v=232','./app-start.js?v=232','./app-back.js?v=232','./app-ios.js?v=232','./app-boot.js?v=232','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=232').then(r=>r.ok?c.put('./viewer3d.js?v=232',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
