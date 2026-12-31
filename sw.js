const V='questlog-v253';
const CORE=['./','./index.html','./style.css?v=253','./ui-arcade.css?v=253','./ui-bloom.css?v=253','./ui-comic.css?v=253','./ui-neon.css?v=253','./ui-astral.css?v=253','./ui-dark.css?v=253','./ui-type.css?v=253','./battle.css?v=253','./juice.css?v=253','./battle.js?v=253','./loot.js?v=253','./mythic.js?v=253','./sets.js?v=253','./boss.js?v=253','./hero.js?v=253','./features.js?v=253','./dungeon.js?v=253','./companions.js?v=253','./suggest.js?v=253','./road.js?v=253','./compass.js?v=253','./app-look.js?v=253','./app-state.js?v=253','./app-rewards.js?v=253','./app-home.js?v=253','./app-pages.js?v=253','./app-tower.js?v=253','./app-sets.js?v=253','./app-hunt.js?v=253','./app-foe.js?v=253','./app-ui.js?v=253','./app-input.js?v=253','./gearicons.js?v=253','./sprites.js?v=253','./itemart.js?v=253','./config.js?v=253','./app-cloud.js?v=253','./app-gcal.js?v=253','./app-accounts.js?v=253','./app-onboard.js?v=253','./app-share.js?v=253','./app-collect.js?v=253','./app-native.js?v=253','./app-guide.js?v=253','./app-lore.js?v=253','./app-new.js?v=253','./app-day.js?v=253','./app-bounty.js?v=253','./app-streak.js?v=253','./app-sound.js?v=253','./sfx-data.js?v=253','./app-juice.js?v=253','./app-finale.js?v=253','./app-arena.js?v=253','./app-fight.js?v=253','./questbook.js?v=253','./app-quests.js?v=253','./app-book.js?v=253','./app-track.js?v=253','./app-qpage.js?v=253','./app-season.js?v=253','./app-road.js?v=253','./app-compass.js?v=253','./app-workout.js?v=253','./app-start.js?v=253','./app-proof.js?v=253','./app-back.js?v=253','./app-ios.js?v=253','./app-boot.js?v=253','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=253').then(r=>r.ok?c.put('./viewer3d.js?v=253',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
