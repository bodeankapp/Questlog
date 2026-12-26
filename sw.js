const V='questlog-v237';
const CORE=['./','./index.html','./style.css?v=237','./ui-arcade.css?v=237','./ui-bloom.css?v=237','./ui-comic.css?v=237','./ui-neon.css?v=237','./ui-astral.css?v=237','./ui-dark.css?v=237','./ui-type.css?v=237','./battle.css?v=237','./juice.css?v=237','./battle.js?v=237','./loot.js?v=237','./mythic.js?v=237','./sets.js?v=237','./boss.js?v=237','./hero.js?v=237','./features.js?v=237','./dungeon.js?v=237','./companions.js?v=237','./suggest.js?v=237','./road.js?v=237','./compass.js?v=237','./app-look.js?v=237','./app-state.js?v=237','./app-rewards.js?v=237','./app-home.js?v=237','./app-pages.js?v=237','./app-tower.js?v=237','./app-sets.js?v=237','./app-hunt.js?v=237','./app-foe.js?v=237','./app-ui.js?v=237','./app-input.js?v=237','./gearicons.js?v=237','./sprites.js?v=237','./itemart.js?v=237','./config.js?v=237','./app-cloud.js?v=237','./app-gcal.js?v=237','./app-accounts.js?v=237','./app-onboard.js?v=237','./app-share.js?v=237','./app-collect.js?v=237','./app-native.js?v=237','./app-guide.js?v=237','./app-lore.js?v=237','./app-new.js?v=237','./app-day.js?v=237','./app-bounty.js?v=237','./app-streak.js?v=237','./app-sound.js?v=237','./sfx-data.js?v=237','./app-juice.js?v=237','./app-finale.js?v=237','./app-arena.js?v=237','./app-fight.js?v=237','./questbook.js?v=237','./app-quests.js?v=237','./app-book.js?v=237','./app-track.js?v=237','./app-qpage.js?v=237','./app-season.js?v=237','./app-road.js?v=237','./app-compass.js?v=237','./app-workout.js?v=237','./app-start.js?v=237','./app-back.js?v=237','./app-ios.js?v=237','./app-boot.js?v=237','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=237').then(r=>r.ok?c.put('./viewer3d.js?v=237',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
