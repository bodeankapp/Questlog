const V='questlog-v220';
const CORE=['./','./index.html','./style.css?v=220','./ui-arcade.css?v=220','./ui-bloom.css?v=220','./ui-comic.css?v=220','./ui-neon.css?v=220','./ui-astral.css?v=220','./ui-dark.css?v=220','./ui-type.css?v=220','./battle.css?v=220','./juice.css?v=220','./battle.js?v=220','./loot.js?v=220','./mythic.js?v=220','./sets.js?v=220','./boss.js?v=220','./hero.js?v=220','./features.js?v=220','./dungeon.js?v=220','./companions.js?v=220','./suggest.js?v=220','./road.js?v=220','./compass.js?v=220','./app-look.js?v=220','./app-state.js?v=220','./app-rewards.js?v=220','./app-home.js?v=220','./app-pages.js?v=220','./app-tower.js?v=220','./app-sets.js?v=220','./app-hunt.js?v=220','./app-foe.js?v=220','./app-ui.js?v=220','./app-input.js?v=220','./gearicons.js?v=220','./sprites.js?v=220','./itemart.js?v=220','./config.js?v=220','./app-cloud.js?v=220','./app-gcal.js?v=220','./app-accounts.js?v=220','./app-onboard.js?v=220','./app-share.js?v=220','./app-collect.js?v=220','./app-native.js?v=220','./app-guide.js?v=220','./app-lore.js?v=220','./app-new.js?v=220','./app-day.js?v=220','./app-bounty.js?v=220','./app-streak.js?v=220','./app-sound.js?v=220','./app-juice.js?v=220','./app-finale.js?v=220','./app-fight.js?v=220','./questbook.js?v=220','./app-quests.js?v=220','./app-book.js?v=220','./app-track.js?v=220','./app-qpage.js?v=220','./app-season.js?v=220','./app-road.js?v=220','./app-compass.js?v=220','./app-workout.js?v=220','./app-start.js?v=220','./app-boot.js?v=220','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=220').then(r=>r.ok?c.put('./viewer3d.js?v=220',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
