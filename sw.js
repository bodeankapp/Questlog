const V='questlog-v241';
const CORE=['./','./index.html','./style.css?v=241','./ui-arcade.css?v=241','./ui-bloom.css?v=241','./ui-comic.css?v=241','./ui-neon.css?v=241','./ui-astral.css?v=241','./ui-dark.css?v=241','./ui-type.css?v=241','./battle.css?v=241','./juice.css?v=241','./battle.js?v=241','./loot.js?v=241','./mythic.js?v=241','./sets.js?v=241','./boss.js?v=241','./hero.js?v=241','./features.js?v=241','./dungeon.js?v=241','./companions.js?v=241','./suggest.js?v=241','./road.js?v=241','./compass.js?v=241','./app-look.js?v=241','./app-state.js?v=241','./app-rewards.js?v=241','./app-home.js?v=241','./app-pages.js?v=241','./app-tower.js?v=241','./app-sets.js?v=241','./app-hunt.js?v=241','./app-foe.js?v=241','./app-ui.js?v=241','./app-input.js?v=241','./gearicons.js?v=241','./sprites.js?v=241','./itemart.js?v=241','./config.js?v=241','./app-cloud.js?v=241','./app-gcal.js?v=241','./app-accounts.js?v=241','./app-onboard.js?v=241','./app-share.js?v=241','./app-collect.js?v=241','./app-native.js?v=241','./app-guide.js?v=241','./app-lore.js?v=241','./app-new.js?v=241','./app-day.js?v=241','./app-bounty.js?v=241','./app-streak.js?v=241','./app-sound.js?v=241','./sfx-data.js?v=241','./app-juice.js?v=241','./app-finale.js?v=241','./app-arena.js?v=241','./app-fight.js?v=241','./questbook.js?v=241','./app-quests.js?v=241','./app-book.js?v=241','./app-track.js?v=241','./app-qpage.js?v=241','./app-season.js?v=241','./app-road.js?v=241','./app-compass.js?v=241','./app-workout.js?v=241','./app-start.js?v=241','./app-back.js?v=241','./app-ios.js?v=241','./app-boot.js?v=241','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=241').then(r=>r.ok?c.put('./viewer3d.js?v=241',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
