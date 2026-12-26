const V='questlog-v238';
const CORE=['./','./index.html','./style.css?v=238','./ui-arcade.css?v=238','./ui-bloom.css?v=238','./ui-comic.css?v=238','./ui-neon.css?v=238','./ui-astral.css?v=238','./ui-dark.css?v=238','./ui-type.css?v=238','./battle.css?v=238','./juice.css?v=238','./battle.js?v=238','./loot.js?v=238','./mythic.js?v=238','./sets.js?v=238','./boss.js?v=238','./hero.js?v=238','./features.js?v=238','./dungeon.js?v=238','./companions.js?v=238','./suggest.js?v=238','./road.js?v=238','./compass.js?v=238','./app-look.js?v=238','./app-state.js?v=238','./app-rewards.js?v=238','./app-home.js?v=238','./app-pages.js?v=238','./app-tower.js?v=238','./app-sets.js?v=238','./app-hunt.js?v=238','./app-foe.js?v=238','./app-ui.js?v=238','./app-input.js?v=238','./gearicons.js?v=238','./sprites.js?v=238','./itemart.js?v=238','./config.js?v=238','./app-cloud.js?v=238','./app-gcal.js?v=238','./app-accounts.js?v=238','./app-onboard.js?v=238','./app-share.js?v=238','./app-collect.js?v=238','./app-native.js?v=238','./app-guide.js?v=238','./app-lore.js?v=238','./app-new.js?v=238','./app-day.js?v=238','./app-bounty.js?v=238','./app-streak.js?v=238','./app-sound.js?v=238','./sfx-data.js?v=238','./app-juice.js?v=238','./app-finale.js?v=238','./app-arena.js?v=238','./app-fight.js?v=238','./questbook.js?v=238','./app-quests.js?v=238','./app-book.js?v=238','./app-track.js?v=238','./app-qpage.js?v=238','./app-season.js?v=238','./app-road.js?v=238','./app-compass.js?v=238','./app-workout.js?v=238','./app-start.js?v=238','./app-back.js?v=238','./app-ios.js?v=238','./app-boot.js?v=238','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=238').then(r=>r.ok?c.put('./viewer3d.js?v=238',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    /* always ask the server: GitHub lets a phone keep the old page for ten minutes */
    e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return res;}).catch(()=>caches.match('./index.html')));
    return;
  }
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin===location.origin||fonts){
    /* network first so updates arrive; cache is the offline fallback */
    e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res;}).catch(()=>caches.match(r)));
  }
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus();}return self.clients.openWindow('./');}));});
