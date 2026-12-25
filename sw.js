const V='questlog-v217';
const CORE=['./','./index.html','./style.css?v=217','./ui-arcade.css?v=217','./ui-bloom.css?v=217','./ui-comic.css?v=217','./ui-neon.css?v=217','./ui-astral.css?v=217','./ui-dark.css?v=217','./ui-type.css?v=217','./battle.css?v=217','./juice.css?v=217','./battle.js?v=217','./loot.js?v=217','./mythic.js?v=217','./sets.js?v=217','./boss.js?v=217','./hero.js?v=217','./features.js?v=217','./dungeon.js?v=217','./companions.js?v=217','./suggest.js?v=217','./road.js?v=217','./compass.js?v=217','./app-look.js?v=217','./app-state.js?v=217','./app-rewards.js?v=217','./app-home.js?v=217','./app-pages.js?v=217','./app-tower.js?v=217','./app-sets.js?v=217','./app-hunt.js?v=217','./app-foe.js?v=217','./app-ui.js?v=217','./app-input.js?v=217','./gearicons.js?v=217','./sprites.js?v=217','./itemart.js?v=217','./config.js?v=217','./app-cloud.js?v=217','./app-gcal.js?v=217','./app-accounts.js?v=217','./app-onboard.js?v=217','./app-share.js?v=217','./app-collect.js?v=217','./app-native.js?v=217','./app-guide.js?v=217','./app-lore.js?v=217','./app-new.js?v=217','./app-day.js?v=217','./app-bounty.js?v=217','./app-streak.js?v=217','./app-sound.js?v=217','./app-juice.js?v=217','./app-finale.js?v=217','./app-fight.js?v=217','./questbook.js?v=217','./app-quests.js?v=217','./app-book.js?v=217','./app-track.js?v=217','./app-qpage.js?v=217','./app-season.js?v=217','./app-road.js?v=217','./app-compass.js?v=217','./app-workout.js?v=217','./app-start.js?v=217','./app-boot.js?v=217','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=217').then(r=>r.ok?c.put('./viewer3d.js?v=217',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
