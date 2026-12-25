const V='questlog-v201';
const CORE=['./','./index.html','./style.css?v=201','./ui-arcade.css?v=201','./ui-bloom.css?v=201','./ui-comic.css?v=201','./ui-neon.css?v=201','./ui-astral.css?v=201','./ui-dark.css?v=201','./ui-type.css?v=201','./battle.css?v=201','./juice.css?v=201','./battle.js?v=201','./loot.js?v=201','./mythic.js?v=201','./sets.js?v=201','./boss.js?v=201','./hero.js?v=201','./features.js?v=201','./dungeon.js?v=201','./companions.js?v=201','./suggest.js?v=201','./road.js?v=201','./compass.js?v=201','./app-look.js?v=201','./app-state.js?v=201','./app-rewards.js?v=201','./app-home.js?v=201','./app-pages.js?v=201','./app-tower.js?v=201','./app-sets.js?v=201','./app-ui.js?v=201','./app-input.js?v=201','./gearicons.js?v=201','./sprites.js?v=201','./itemart.js?v=201','./config.js?v=201','./app-cloud.js?v=201','./app-gcal.js?v=201','./app-accounts.js?v=201','./app-onboard.js?v=201','./app-share.js?v=201','./app-collect.js?v=201','./app-native.js?v=201','./app-guide.js?v=201','./app-lore.js?v=201','./app-new.js?v=201','./app-day.js?v=201','./app-bounty.js?v=201','./app-streak.js?v=201','./app-sound.js?v=201','./app-juice.js?v=201','./app-finale.js?v=201','./app-fight.js?v=201','./questbook.js?v=201','./app-quests.js?v=201','./app-road.js?v=201','./app-compass.js?v=201','./app-workout.js?v=201','./app-start.js?v=201','./app-boot.js?v=201','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=201').then(r=>r.ok?c.put('./viewer3d.js?v=201',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
