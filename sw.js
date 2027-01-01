const V='questlog-v257';
const CORE=['./','./index.html','./style.css?v=257','./ui-arcade.css?v=257','./ui-bloom.css?v=257','./ui-comic.css?v=257','./ui-neon.css?v=257','./ui-astral.css?v=257','./ui-dark.css?v=257','./ui-type.css?v=257','./battle.css?v=257','./juice.css?v=257','./battle.js?v=257','./loot.js?v=257','./mythic.js?v=257','./sets.js?v=257','./boss.js?v=257','./hero.js?v=257','./features.js?v=257','./dungeon.js?v=257','./companions.js?v=257','./suggest.js?v=257','./road.js?v=257','./compass.js?v=257','./app-look.js?v=257','./app-state.js?v=257','./app-rewards.js?v=257','./app-home.js?v=257','./app-pages.js?v=257','./app-tower.js?v=257','./app-sets.js?v=257','./app-hunt.js?v=257','./app-foe.js?v=257','./app-ui.js?v=257','./app-input.js?v=257','./gearicons.js?v=257','./sprites.js?v=257','./itemart.js?v=257','./config.js?v=257','./app-cloud.js?v=257','./app-gcal.js?v=257','./app-accounts.js?v=257','./app-onboard.js?v=257','./app-share.js?v=257','./app-collect.js?v=257','./app-native.js?v=257','./app-guide.js?v=257','./app-lore.js?v=257','./app-new.js?v=257','./app-day.js?v=257','./app-bounty.js?v=257','./app-streak.js?v=257','./app-sound.js?v=257','./sfx-data.js?v=257','./app-juice.js?v=257','./app-finale.js?v=257','./app-arena.js?v=257','./app-fight.js?v=257','./questbook.js?v=257','./app-quests.js?v=257','./app-book.js?v=257','./app-track.js?v=257','./app-qpage.js?v=257','./app-season.js?v=257','./app-road.js?v=257','./app-compass.js?v=257','./app-workout.js?v=257','./app-start.js?v=257','./app-proof.js?v=257','./app-back.js?v=257','./app-ios.js?v=257','./app-boot.js?v=257','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=257').then(r=>r.ok?c.put('./viewer3d.js?v=257',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
