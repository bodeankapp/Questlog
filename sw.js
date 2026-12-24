const V='questlog-v193';
const CORE=['./','./index.html','./style.css?v=193','./ui-arcade.css?v=193','./ui-bloom.css?v=193','./ui-comic.css?v=193','./ui-neon.css?v=193','./ui-astral.css?v=193','./ui-dark.css?v=193','./battle.css?v=193','./juice.css?v=193','./battle.js?v=193','./loot.js?v=193','./mythic.js?v=193','./sets.js?v=193','./boss.js?v=193','./hero.js?v=193','./features.js?v=193','./dungeon.js?v=193','./companions.js?v=193','./suggest.js?v=193','./road.js?v=193','./compass.js?v=193','./app-look.js?v=193','./app-state.js?v=193','./app-rewards.js?v=193','./app-home.js?v=193','./app-pages.js?v=193','./app-tower.js?v=193','./app-sets.js?v=193','./app-ui.js?v=193','./app-input.js?v=193','./gearicons.js?v=193','./sprites.js?v=193','./itemart.js?v=193','./config.js?v=193','./app-cloud.js?v=193','./app-gcal.js?v=193','./app-onboard.js?v=193','./app-share.js?v=193','./app-collect.js?v=193','./app-native.js?v=193','./app-guide.js?v=193','./app-lore.js?v=193','./app-new.js?v=193','./app-day.js?v=193','./app-bounty.js?v=193','./app-streak.js?v=193','./app-sound.js?v=193','./app-juice.js?v=193','./app-finale.js?v=193','./app-fight.js?v=193','./questbook.js?v=193','./app-quests.js?v=193','./app-road.js?v=193','./app-compass.js?v=193','./app-workout.js?v=193','./app-start.js?v=193','./app-boot.js?v=193','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=193').then(r=>r.ok?c.put('./viewer3d.js?v=193',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
