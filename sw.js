const V='questlog-v223';
const CORE=['./','./index.html','./style.css?v=223','./ui-arcade.css?v=223','./ui-bloom.css?v=223','./ui-comic.css?v=223','./ui-neon.css?v=223','./ui-astral.css?v=223','./ui-dark.css?v=223','./ui-type.css?v=223','./battle.css?v=223','./juice.css?v=223','./battle.js?v=223','./loot.js?v=223','./mythic.js?v=223','./sets.js?v=223','./boss.js?v=223','./hero.js?v=223','./features.js?v=223','./dungeon.js?v=223','./companions.js?v=223','./suggest.js?v=223','./road.js?v=223','./compass.js?v=223','./app-look.js?v=223','./app-state.js?v=223','./app-rewards.js?v=223','./app-home.js?v=223','./app-pages.js?v=223','./app-tower.js?v=223','./app-sets.js?v=223','./app-hunt.js?v=223','./app-foe.js?v=223','./app-ui.js?v=223','./app-input.js?v=223','./gearicons.js?v=223','./sprites.js?v=223','./itemart.js?v=223','./config.js?v=223','./app-cloud.js?v=223','./app-gcal.js?v=223','./app-accounts.js?v=223','./app-onboard.js?v=223','./app-share.js?v=223','./app-collect.js?v=223','./app-native.js?v=223','./app-guide.js?v=223','./app-lore.js?v=223','./app-new.js?v=223','./app-day.js?v=223','./app-bounty.js?v=223','./app-streak.js?v=223','./app-sound.js?v=223','./app-juice.js?v=223','./app-finale.js?v=223','./app-fight.js?v=223','./questbook.js?v=223','./app-quests.js?v=223','./app-book.js?v=223','./app-track.js?v=223','./app-qpage.js?v=223','./app-season.js?v=223','./app-road.js?v=223','./app-compass.js?v=223','./app-workout.js?v=223','./app-start.js?v=223','./app-boot.js?v=223','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=223').then(r=>r.ok?c.put('./viewer3d.js?v=223',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return res;}).catch(()=>caches.match('./index.html')));
    return;
  }
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin===location.origin||fonts){
    /* network first so updates arrive; cache is the offline fallback */
    e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res;}).catch(()=>caches.match(r)));
  }
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus();}return self.clients.openWindow('./');}));});
