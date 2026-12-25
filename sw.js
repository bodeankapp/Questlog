const V='questlog-v202';
const CORE=['./','./index.html','./style.css?v=202','./ui-arcade.css?v=202','./ui-bloom.css?v=202','./ui-comic.css?v=202','./ui-neon.css?v=202','./ui-astral.css?v=202','./ui-dark.css?v=202','./ui-type.css?v=202','./battle.css?v=202','./juice.css?v=202','./battle.js?v=202','./loot.js?v=202','./mythic.js?v=202','./sets.js?v=202','./boss.js?v=202','./hero.js?v=202','./features.js?v=202','./dungeon.js?v=202','./companions.js?v=202','./suggest.js?v=202','./road.js?v=202','./compass.js?v=202','./app-look.js?v=202','./app-state.js?v=202','./app-rewards.js?v=202','./app-home.js?v=202','./app-pages.js?v=202','./app-tower.js?v=202','./app-sets.js?v=202','./app-hunt.js?v=202','./app-ui.js?v=202','./app-input.js?v=202','./gearicons.js?v=202','./sprites.js?v=202','./itemart.js?v=202','./config.js?v=202','./app-cloud.js?v=202','./app-gcal.js?v=202','./app-accounts.js?v=202','./app-onboard.js?v=202','./app-share.js?v=202','./app-collect.js?v=202','./app-native.js?v=202','./app-guide.js?v=202','./app-lore.js?v=202','./app-new.js?v=202','./app-day.js?v=202','./app-bounty.js?v=202','./app-streak.js?v=202','./app-sound.js?v=202','./app-juice.js?v=202','./app-finale.js?v=202','./app-fight.js?v=202','./questbook.js?v=202','./app-quests.js?v=202','./app-road.js?v=202','./app-compass.js?v=202','./app-workout.js?v=202','./app-start.js?v=202','./app-boot.js?v=202','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=202').then(r=>r.ok?c.put('./viewer3d.js?v=202',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
