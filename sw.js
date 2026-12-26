const V='questlog-v235';
const CORE=['./','./index.html','./style.css?v=235','./ui-arcade.css?v=235','./ui-bloom.css?v=235','./ui-comic.css?v=235','./ui-neon.css?v=235','./ui-astral.css?v=235','./ui-dark.css?v=235','./ui-type.css?v=235','./battle.css?v=235','./juice.css?v=235','./battle.js?v=235','./loot.js?v=235','./mythic.js?v=235','./sets.js?v=235','./boss.js?v=235','./hero.js?v=235','./features.js?v=235','./dungeon.js?v=235','./companions.js?v=235','./suggest.js?v=235','./road.js?v=235','./compass.js?v=235','./app-look.js?v=235','./app-state.js?v=235','./app-rewards.js?v=235','./app-home.js?v=235','./app-pages.js?v=235','./app-tower.js?v=235','./app-sets.js?v=235','./app-hunt.js?v=235','./app-foe.js?v=235','./app-ui.js?v=235','./app-input.js?v=235','./gearicons.js?v=235','./sprites.js?v=235','./itemart.js?v=235','./config.js?v=235','./app-cloud.js?v=235','./app-gcal.js?v=235','./app-accounts.js?v=235','./app-onboard.js?v=235','./app-share.js?v=235','./app-collect.js?v=235','./app-native.js?v=235','./app-guide.js?v=235','./app-lore.js?v=235','./app-new.js?v=235','./app-day.js?v=235','./app-bounty.js?v=235','./app-streak.js?v=235','./app-sound.js?v=235','./sfx-data.js?v=235','./app-juice.js?v=235','./app-finale.js?v=235','./app-arena.js?v=235','./app-fight.js?v=235','./questbook.js?v=235','./app-quests.js?v=235','./app-book.js?v=235','./app-track.js?v=235','./app-qpage.js?v=235','./app-season.js?v=235','./app-road.js?v=235','./app-compass.js?v=235','./app-workout.js?v=235','./app-start.js?v=235','./app-back.js?v=235','./app-ios.js?v=235','./app-boot.js?v=235','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=235').then(r=>r.ok?c.put('./viewer3d.js?v=235',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
