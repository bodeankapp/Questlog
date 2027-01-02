const V='questlog-v258';
const CORE=['./','./index.html','./style.css?v=258','./ui-arcade.css?v=258','./ui-bloom.css?v=258','./ui-comic.css?v=258','./ui-neon.css?v=258','./ui-astral.css?v=258','./ui-dark.css?v=258','./ui-type.css?v=258','./battle.css?v=258','./juice.css?v=258','./battle.js?v=258','./loot.js?v=258','./mythic.js?v=258','./sets.js?v=258','./boss.js?v=258','./hero.js?v=258','./features.js?v=258','./dungeon.js?v=258','./companions.js?v=258','./suggest.js?v=258','./road.js?v=258','./compass.js?v=258','./app-look.js?v=258','./app-state.js?v=258','./app-rewards.js?v=258','./app-home.js?v=258','./app-pages.js?v=258','./app-tower.js?v=258','./app-sets.js?v=258','./app-hunt.js?v=258','./app-foe.js?v=258','./app-ui.js?v=258','./app-input.js?v=258','./gearicons.js?v=258','./sprites.js?v=258','./itemart.js?v=258','./config.js?v=258','./app-cloud.js?v=258','./app-gcal.js?v=258','./app-accounts.js?v=258','./app-onboard.js?v=258','./app-share.js?v=258','./app-collect.js?v=258','./app-native.js?v=258','./app-guide.js?v=258','./app-lore.js?v=258','./app-new.js?v=258','./app-day.js?v=258','./app-bounty.js?v=258','./app-streak.js?v=258','./app-sound.js?v=258','./sfx-data.js?v=258','./app-juice.js?v=258','./app-finale.js?v=258','./app-arena.js?v=258','./app-fight.js?v=258','./questbook.js?v=258','./app-quests.js?v=258','./app-book.js?v=258','./app-track.js?v=258','./app-qpage.js?v=258','./app-season.js?v=258','./app-road.js?v=258','./app-compass.js?v=258','./app-workout.js?v=258','./app-start.js?v=258','./app-proof.js?v=258','./app-back.js?v=258','./app-ios.js?v=258','./app-boot.js?v=258','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=258').then(r=>r.ok?c.put('./viewer3d.js?v=258',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
