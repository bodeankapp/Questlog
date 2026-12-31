const V='questlog-v251';
const CORE=['./','./index.html','./style.css?v=251','./ui-arcade.css?v=251','./ui-bloom.css?v=251','./ui-comic.css?v=251','./ui-neon.css?v=251','./ui-astral.css?v=251','./ui-dark.css?v=251','./ui-type.css?v=251','./battle.css?v=251','./juice.css?v=251','./battle.js?v=251','./loot.js?v=251','./mythic.js?v=251','./sets.js?v=251','./boss.js?v=251','./hero.js?v=251','./features.js?v=251','./dungeon.js?v=251','./companions.js?v=251','./suggest.js?v=251','./road.js?v=251','./compass.js?v=251','./app-look.js?v=251','./app-state.js?v=251','./app-rewards.js?v=251','./app-home.js?v=251','./app-pages.js?v=251','./app-tower.js?v=251','./app-sets.js?v=251','./app-hunt.js?v=251','./app-foe.js?v=251','./app-ui.js?v=251','./app-input.js?v=251','./gearicons.js?v=251','./sprites.js?v=251','./itemart.js?v=251','./config.js?v=251','./app-cloud.js?v=251','./app-gcal.js?v=251','./app-accounts.js?v=251','./app-onboard.js?v=251','./app-share.js?v=251','./app-collect.js?v=251','./app-native.js?v=251','./app-guide.js?v=251','./app-lore.js?v=251','./app-new.js?v=251','./app-day.js?v=251','./app-bounty.js?v=251','./app-streak.js?v=251','./app-sound.js?v=251','./sfx-data.js?v=251','./app-juice.js?v=251','./app-finale.js?v=251','./app-arena.js?v=251','./app-fight.js?v=251','./questbook.js?v=251','./app-quests.js?v=251','./app-book.js?v=251','./app-track.js?v=251','./app-qpage.js?v=251','./app-season.js?v=251','./app-road.js?v=251','./app-compass.js?v=251','./app-workout.js?v=251','./app-start.js?v=251','./app-proof.js?v=251','./app-back.js?v=251','./app-ios.js?v=251','./app-boot.js?v=251','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=251').then(r=>r.ok?c.put('./viewer3d.js?v=251',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
