const V='questlog-v204';
const CORE=['./','./index.html','./style.css?v=204','./ui-arcade.css?v=204','./ui-bloom.css?v=204','./ui-comic.css?v=204','./ui-neon.css?v=204','./ui-astral.css?v=204','./ui-dark.css?v=204','./ui-type.css?v=204','./battle.css?v=204','./juice.css?v=204','./battle.js?v=204','./loot.js?v=204','./mythic.js?v=204','./sets.js?v=204','./boss.js?v=204','./hero.js?v=204','./features.js?v=204','./dungeon.js?v=204','./companions.js?v=204','./suggest.js?v=204','./road.js?v=204','./compass.js?v=204','./app-look.js?v=204','./app-state.js?v=204','./app-rewards.js?v=204','./app-home.js?v=204','./app-pages.js?v=204','./app-tower.js?v=204','./app-sets.js?v=204','./app-hunt.js?v=204','./app-ui.js?v=204','./app-input.js?v=204','./gearicons.js?v=204','./sprites.js?v=204','./itemart.js?v=204','./config.js?v=204','./app-cloud.js?v=204','./app-gcal.js?v=204','./app-accounts.js?v=204','./app-onboard.js?v=204','./app-share.js?v=204','./app-collect.js?v=204','./app-native.js?v=204','./app-guide.js?v=204','./app-lore.js?v=204','./app-new.js?v=204','./app-day.js?v=204','./app-bounty.js?v=204','./app-streak.js?v=204','./app-sound.js?v=204','./app-juice.js?v=204','./app-finale.js?v=204','./app-fight.js?v=204','./questbook.js?v=204','./app-quests.js?v=204','./app-book.js?v=204','./app-road.js?v=204','./app-compass.js?v=204','./app-workout.js?v=204','./app-start.js?v=204','./app-boot.js?v=204','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=204').then(r=>r.ok?c.put('./viewer3d.js?v=204',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
