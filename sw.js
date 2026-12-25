const V='questlog-v216';
const CORE=['./','./index.html','./style.css?v=216','./ui-arcade.css?v=216','./ui-bloom.css?v=216','./ui-comic.css?v=216','./ui-neon.css?v=216','./ui-astral.css?v=216','./ui-dark.css?v=216','./ui-type.css?v=216','./battle.css?v=216','./juice.css?v=216','./battle.js?v=216','./loot.js?v=216','./mythic.js?v=216','./sets.js?v=216','./boss.js?v=216','./hero.js?v=216','./features.js?v=216','./dungeon.js?v=216','./companions.js?v=216','./suggest.js?v=216','./road.js?v=216','./compass.js?v=216','./app-look.js?v=216','./app-state.js?v=216','./app-rewards.js?v=216','./app-home.js?v=216','./app-pages.js?v=216','./app-tower.js?v=216','./app-sets.js?v=216','./app-hunt.js?v=216','./app-foe.js?v=216','./app-ui.js?v=216','./app-input.js?v=216','./gearicons.js?v=216','./sprites.js?v=216','./itemart.js?v=216','./config.js?v=216','./app-cloud.js?v=216','./app-gcal.js?v=216','./app-accounts.js?v=216','./app-onboard.js?v=216','./app-share.js?v=216','./app-collect.js?v=216','./app-native.js?v=216','./app-guide.js?v=216','./app-lore.js?v=216','./app-new.js?v=216','./app-day.js?v=216','./app-bounty.js?v=216','./app-streak.js?v=216','./app-sound.js?v=216','./app-juice.js?v=216','./app-finale.js?v=216','./app-fight.js?v=216','./questbook.js?v=216','./app-quests.js?v=216','./app-book.js?v=216','./app-track.js?v=216','./app-qpage.js?v=216','./app-season.js?v=216','./app-road.js?v=216','./app-compass.js?v=216','./app-workout.js?v=216','./app-start.js?v=216','./app-boot.js?v=216','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=216').then(r=>r.ok?c.put('./viewer3d.js?v=216',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
