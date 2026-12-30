const V='questlog-v244';
const CORE=['./','./index.html','./style.css?v=244','./ui-arcade.css?v=244','./ui-bloom.css?v=244','./ui-comic.css?v=244','./ui-neon.css?v=244','./ui-astral.css?v=244','./ui-dark.css?v=244','./ui-type.css?v=244','./battle.css?v=244','./juice.css?v=244','./battle.js?v=244','./loot.js?v=244','./mythic.js?v=244','./sets.js?v=244','./boss.js?v=244','./hero.js?v=244','./features.js?v=244','./dungeon.js?v=244','./companions.js?v=244','./suggest.js?v=244','./road.js?v=244','./compass.js?v=244','./app-look.js?v=244','./app-state.js?v=244','./app-rewards.js?v=244','./app-home.js?v=244','./app-pages.js?v=244','./app-tower.js?v=244','./app-sets.js?v=244','./app-hunt.js?v=244','./app-foe.js?v=244','./app-ui.js?v=244','./app-input.js?v=244','./gearicons.js?v=244','./sprites.js?v=244','./itemart.js?v=244','./config.js?v=244','./app-cloud.js?v=244','./app-gcal.js?v=244','./app-accounts.js?v=244','./app-onboard.js?v=244','./app-share.js?v=244','./app-collect.js?v=244','./app-native.js?v=244','./app-guide.js?v=244','./app-lore.js?v=244','./app-new.js?v=244','./app-day.js?v=244','./app-bounty.js?v=244','./app-streak.js?v=244','./app-sound.js?v=244','./sfx-data.js?v=244','./app-juice.js?v=244','./app-finale.js?v=244','./app-arena.js?v=244','./app-fight.js?v=244','./questbook.js?v=244','./app-quests.js?v=244','./app-book.js?v=244','./app-track.js?v=244','./app-qpage.js?v=244','./app-season.js?v=244','./app-road.js?v=244','./app-compass.js?v=244','./app-workout.js?v=244','./app-start.js?v=244','./app-back.js?v=244','./app-ios.js?v=244','./app-boot.js?v=244','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=244').then(r=>r.ok?c.put('./viewer3d.js?v=244',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
