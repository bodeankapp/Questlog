const V='questlog-v252';
const CORE=['./','./index.html','./style.css?v=252','./ui-arcade.css?v=252','./ui-bloom.css?v=252','./ui-comic.css?v=252','./ui-neon.css?v=252','./ui-astral.css?v=252','./ui-dark.css?v=252','./ui-type.css?v=252','./battle.css?v=252','./juice.css?v=252','./battle.js?v=252','./loot.js?v=252','./mythic.js?v=252','./sets.js?v=252','./boss.js?v=252','./hero.js?v=252','./features.js?v=252','./dungeon.js?v=252','./companions.js?v=252','./suggest.js?v=252','./road.js?v=252','./compass.js?v=252','./app-look.js?v=252','./app-state.js?v=252','./app-rewards.js?v=252','./app-home.js?v=252','./app-pages.js?v=252','./app-tower.js?v=252','./app-sets.js?v=252','./app-hunt.js?v=252','./app-foe.js?v=252','./app-ui.js?v=252','./app-input.js?v=252','./gearicons.js?v=252','./sprites.js?v=252','./itemart.js?v=252','./config.js?v=252','./app-cloud.js?v=252','./app-gcal.js?v=252','./app-accounts.js?v=252','./app-onboard.js?v=252','./app-share.js?v=252','./app-collect.js?v=252','./app-native.js?v=252','./app-guide.js?v=252','./app-lore.js?v=252','./app-new.js?v=252','./app-day.js?v=252','./app-bounty.js?v=252','./app-streak.js?v=252','./app-sound.js?v=252','./sfx-data.js?v=252','./app-juice.js?v=252','./app-finale.js?v=252','./app-arena.js?v=252','./app-fight.js?v=252','./questbook.js?v=252','./app-quests.js?v=252','./app-book.js?v=252','./app-track.js?v=252','./app-qpage.js?v=252','./app-season.js?v=252','./app-road.js?v=252','./app-compass.js?v=252','./app-workout.js?v=252','./app-start.js?v=252','./app-proof.js?v=252','./app-back.js?v=252','./app-ios.js?v=252','./app-boot.js?v=252','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=252').then(r=>r.ok?c.put('./viewer3d.js?v=252',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
