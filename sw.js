const V='questlog-v194';
const CORE=['./','./index.html','./style.css?v=194','./ui-arcade.css?v=194','./ui-bloom.css?v=194','./ui-comic.css?v=194','./ui-neon.css?v=194','./ui-astral.css?v=194','./ui-dark.css?v=194','./battle.css?v=194','./juice.css?v=194','./battle.js?v=194','./loot.js?v=194','./mythic.js?v=194','./sets.js?v=194','./boss.js?v=194','./hero.js?v=194','./features.js?v=194','./dungeon.js?v=194','./companions.js?v=194','./suggest.js?v=194','./road.js?v=194','./compass.js?v=194','./app-look.js?v=194','./app-state.js?v=194','./app-rewards.js?v=194','./app-home.js?v=194','./app-pages.js?v=194','./app-tower.js?v=194','./app-sets.js?v=194','./app-ui.js?v=194','./app-input.js?v=194','./gearicons.js?v=194','./sprites.js?v=194','./itemart.js?v=194','./config.js?v=194','./app-cloud.js?v=194','./app-gcal.js?v=194','./app-onboard.js?v=194','./app-share.js?v=194','./app-collect.js?v=194','./app-native.js?v=194','./app-guide.js?v=194','./app-lore.js?v=194','./app-new.js?v=194','./app-day.js?v=194','./app-bounty.js?v=194','./app-streak.js?v=194','./app-sound.js?v=194','./app-juice.js?v=194','./app-finale.js?v=194','./app-fight.js?v=194','./questbook.js?v=194','./app-quests.js?v=194','./app-road.js?v=194','./app-compass.js?v=194','./app-workout.js?v=194','./app-start.js?v=194','./app-boot.js?v=194','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=194').then(r=>r.ok?c.put('./viewer3d.js?v=194',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
