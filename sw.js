const V='questlog-v255';
const CORE=['./','./index.html','./style.css?v=255','./ui-arcade.css?v=255','./ui-bloom.css?v=255','./ui-comic.css?v=255','./ui-neon.css?v=255','./ui-astral.css?v=255','./ui-dark.css?v=255','./ui-type.css?v=255','./battle.css?v=255','./juice.css?v=255','./battle.js?v=255','./loot.js?v=255','./mythic.js?v=255','./sets.js?v=255','./boss.js?v=255','./hero.js?v=255','./features.js?v=255','./dungeon.js?v=255','./companions.js?v=255','./suggest.js?v=255','./road.js?v=255','./compass.js?v=255','./app-look.js?v=255','./app-state.js?v=255','./app-rewards.js?v=255','./app-home.js?v=255','./app-pages.js?v=255','./app-tower.js?v=255','./app-sets.js?v=255','./app-hunt.js?v=255','./app-foe.js?v=255','./app-ui.js?v=255','./app-input.js?v=255','./gearicons.js?v=255','./sprites.js?v=255','./itemart.js?v=255','./config.js?v=255','./app-cloud.js?v=255','./app-gcal.js?v=255','./app-accounts.js?v=255','./app-onboard.js?v=255','./app-share.js?v=255','./app-collect.js?v=255','./app-native.js?v=255','./app-guide.js?v=255','./app-lore.js?v=255','./app-new.js?v=255','./app-day.js?v=255','./app-bounty.js?v=255','./app-streak.js?v=255','./app-sound.js?v=255','./sfx-data.js?v=255','./app-juice.js?v=255','./app-finale.js?v=255','./app-arena.js?v=255','./app-fight.js?v=255','./questbook.js?v=255','./app-quests.js?v=255','./app-book.js?v=255','./app-track.js?v=255','./app-qpage.js?v=255','./app-season.js?v=255','./app-road.js?v=255','./app-compass.js?v=255','./app-workout.js?v=255','./app-start.js?v=255','./app-proof.js?v=255','./app-back.js?v=255','./app-ios.js?v=255','./app-boot.js?v=255','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=255').then(r=>r.ok?c.put('./viewer3d.js?v=255',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
