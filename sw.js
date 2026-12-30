const V='questlog-v248';
const CORE=['./','./index.html','./style.css?v=248','./ui-arcade.css?v=248','./ui-bloom.css?v=248','./ui-comic.css?v=248','./ui-neon.css?v=248','./ui-astral.css?v=248','./ui-dark.css?v=248','./ui-type.css?v=248','./battle.css?v=248','./juice.css?v=248','./battle.js?v=248','./loot.js?v=248','./mythic.js?v=248','./sets.js?v=248','./boss.js?v=248','./hero.js?v=248','./features.js?v=248','./dungeon.js?v=248','./companions.js?v=248','./suggest.js?v=248','./road.js?v=248','./compass.js?v=248','./app-look.js?v=248','./app-state.js?v=248','./app-rewards.js?v=248','./app-home.js?v=248','./app-pages.js?v=248','./app-tower.js?v=248','./app-sets.js?v=248','./app-hunt.js?v=248','./app-foe.js?v=248','./app-ui.js?v=248','./app-input.js?v=248','./gearicons.js?v=248','./sprites.js?v=248','./itemart.js?v=248','./config.js?v=248','./app-cloud.js?v=248','./app-gcal.js?v=248','./app-accounts.js?v=248','./app-onboard.js?v=248','./app-share.js?v=248','./app-collect.js?v=248','./app-native.js?v=248','./app-guide.js?v=248','./app-lore.js?v=248','./app-new.js?v=248','./app-day.js?v=248','./app-bounty.js?v=248','./app-streak.js?v=248','./app-sound.js?v=248','./sfx-data.js?v=248','./app-juice.js?v=248','./app-finale.js?v=248','./app-arena.js?v=248','./app-fight.js?v=248','./questbook.js?v=248','./app-quests.js?v=248','./app-book.js?v=248','./app-track.js?v=248','./app-qpage.js?v=248','./app-season.js?v=248','./app-road.js?v=248','./app-compass.js?v=248','./app-workout.js?v=248','./app-start.js?v=248','./app-proof.js?v=248','./app-back.js?v=248','./app-ios.js?v=248','./app-boot.js?v=248','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=248').then(r=>r.ok?c.put('./viewer3d.js?v=248',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
