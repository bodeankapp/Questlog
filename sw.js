const V='questlog-v246';
const CORE=['./','./index.html','./style.css?v=246','./ui-arcade.css?v=246','./ui-bloom.css?v=246','./ui-comic.css?v=246','./ui-neon.css?v=246','./ui-astral.css?v=246','./ui-dark.css?v=246','./ui-type.css?v=246','./battle.css?v=246','./juice.css?v=246','./battle.js?v=246','./loot.js?v=246','./mythic.js?v=246','./sets.js?v=246','./boss.js?v=246','./hero.js?v=246','./features.js?v=246','./dungeon.js?v=246','./companions.js?v=246','./suggest.js?v=246','./road.js?v=246','./compass.js?v=246','./app-look.js?v=246','./app-state.js?v=246','./app-rewards.js?v=246','./app-home.js?v=246','./app-pages.js?v=246','./app-tower.js?v=246','./app-sets.js?v=246','./app-hunt.js?v=246','./app-foe.js?v=246','./app-ui.js?v=246','./app-input.js?v=246','./gearicons.js?v=246','./sprites.js?v=246','./itemart.js?v=246','./config.js?v=246','./app-cloud.js?v=246','./app-gcal.js?v=246','./app-accounts.js?v=246','./app-onboard.js?v=246','./app-share.js?v=246','./app-collect.js?v=246','./app-native.js?v=246','./app-guide.js?v=246','./app-lore.js?v=246','./app-new.js?v=246','./app-day.js?v=246','./app-bounty.js?v=246','./app-streak.js?v=246','./app-sound.js?v=246','./sfx-data.js?v=246','./app-juice.js?v=246','./app-finale.js?v=246','./app-arena.js?v=246','./app-fight.js?v=246','./questbook.js?v=246','./app-quests.js?v=246','./app-book.js?v=246','./app-track.js?v=246','./app-qpage.js?v=246','./app-season.js?v=246','./app-road.js?v=246','./app-compass.js?v=246','./app-workout.js?v=246','./app-start.js?v=246','./app-back.js?v=246','./app-ios.js?v=246','./app-boot.js?v=246','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=246').then(r=>r.ok?c.put('./viewer3d.js?v=246',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
