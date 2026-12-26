const V='questlog-v236';
const CORE=['./','./index.html','./style.css?v=236','./ui-arcade.css?v=236','./ui-bloom.css?v=236','./ui-comic.css?v=236','./ui-neon.css?v=236','./ui-astral.css?v=236','./ui-dark.css?v=236','./ui-type.css?v=236','./battle.css?v=236','./juice.css?v=236','./battle.js?v=236','./loot.js?v=236','./mythic.js?v=236','./sets.js?v=236','./boss.js?v=236','./hero.js?v=236','./features.js?v=236','./dungeon.js?v=236','./companions.js?v=236','./suggest.js?v=236','./road.js?v=236','./compass.js?v=236','./app-look.js?v=236','./app-state.js?v=236','./app-rewards.js?v=236','./app-home.js?v=236','./app-pages.js?v=236','./app-tower.js?v=236','./app-sets.js?v=236','./app-hunt.js?v=236','./app-foe.js?v=236','./app-ui.js?v=236','./app-input.js?v=236','./gearicons.js?v=236','./sprites.js?v=236','./itemart.js?v=236','./config.js?v=236','./app-cloud.js?v=236','./app-gcal.js?v=236','./app-accounts.js?v=236','./app-onboard.js?v=236','./app-share.js?v=236','./app-collect.js?v=236','./app-native.js?v=236','./app-guide.js?v=236','./app-lore.js?v=236','./app-new.js?v=236','./app-day.js?v=236','./app-bounty.js?v=236','./app-streak.js?v=236','./app-sound.js?v=236','./sfx-data.js?v=236','./app-juice.js?v=236','./app-finale.js?v=236','./app-arena.js?v=236','./app-fight.js?v=236','./questbook.js?v=236','./app-quests.js?v=236','./app-book.js?v=236','./app-track.js?v=236','./app-qpage.js?v=236','./app-season.js?v=236','./app-road.js?v=236','./app-compass.js?v=236','./app-workout.js?v=236','./app-start.js?v=236','./app-back.js?v=236','./app-ios.js?v=236','./app-boot.js?v=236','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=236').then(r=>r.ok?c.put('./viewer3d.js?v=236',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
