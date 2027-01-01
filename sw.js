const V='questlog-v256';
const CORE=['./','./index.html','./style.css?v=256','./ui-arcade.css?v=256','./ui-bloom.css?v=256','./ui-comic.css?v=256','./ui-neon.css?v=256','./ui-astral.css?v=256','./ui-dark.css?v=256','./ui-type.css?v=256','./battle.css?v=256','./juice.css?v=256','./battle.js?v=256','./loot.js?v=256','./mythic.js?v=256','./sets.js?v=256','./boss.js?v=256','./hero.js?v=256','./features.js?v=256','./dungeon.js?v=256','./companions.js?v=256','./suggest.js?v=256','./road.js?v=256','./compass.js?v=256','./app-look.js?v=256','./app-state.js?v=256','./app-rewards.js?v=256','./app-home.js?v=256','./app-pages.js?v=256','./app-tower.js?v=256','./app-sets.js?v=256','./app-hunt.js?v=256','./app-foe.js?v=256','./app-ui.js?v=256','./app-input.js?v=256','./gearicons.js?v=256','./sprites.js?v=256','./itemart.js?v=256','./config.js?v=256','./app-cloud.js?v=256','./app-gcal.js?v=256','./app-accounts.js?v=256','./app-onboard.js?v=256','./app-share.js?v=256','./app-collect.js?v=256','./app-native.js?v=256','./app-guide.js?v=256','./app-lore.js?v=256','./app-new.js?v=256','./app-day.js?v=256','./app-bounty.js?v=256','./app-streak.js?v=256','./app-sound.js?v=256','./sfx-data.js?v=256','./app-juice.js?v=256','./app-finale.js?v=256','./app-arena.js?v=256','./app-fight.js?v=256','./questbook.js?v=256','./app-quests.js?v=256','./app-book.js?v=256','./app-track.js?v=256','./app-qpage.js?v=256','./app-season.js?v=256','./app-road.js?v=256','./app-compass.js?v=256','./app-workout.js?v=256','./app-start.js?v=256','./app-proof.js?v=256','./app-back.js?v=256','./app-ios.js?v=256','./app-boot.js?v=256','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=256').then(r=>r.ok?c.put('./viewer3d.js?v=256',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
