const V='questlog-v219';
const CORE=['./','./index.html','./style.css?v=219','./ui-arcade.css?v=219','./ui-bloom.css?v=219','./ui-comic.css?v=219','./ui-neon.css?v=219','./ui-astral.css?v=219','./ui-dark.css?v=219','./ui-type.css?v=219','./battle.css?v=219','./juice.css?v=219','./battle.js?v=219','./loot.js?v=219','./mythic.js?v=219','./sets.js?v=219','./boss.js?v=219','./hero.js?v=219','./features.js?v=219','./dungeon.js?v=219','./companions.js?v=219','./suggest.js?v=219','./road.js?v=219','./compass.js?v=219','./app-look.js?v=219','./app-state.js?v=219','./app-rewards.js?v=219','./app-home.js?v=219','./app-pages.js?v=219','./app-tower.js?v=219','./app-sets.js?v=219','./app-hunt.js?v=219','./app-foe.js?v=219','./app-ui.js?v=219','./app-input.js?v=219','./gearicons.js?v=219','./sprites.js?v=219','./itemart.js?v=219','./config.js?v=219','./app-cloud.js?v=219','./app-gcal.js?v=219','./app-accounts.js?v=219','./app-onboard.js?v=219','./app-share.js?v=219','./app-collect.js?v=219','./app-native.js?v=219','./app-guide.js?v=219','./app-lore.js?v=219','./app-new.js?v=219','./app-day.js?v=219','./app-bounty.js?v=219','./app-streak.js?v=219','./app-sound.js?v=219','./app-juice.js?v=219','./app-finale.js?v=219','./app-fight.js?v=219','./questbook.js?v=219','./app-quests.js?v=219','./app-book.js?v=219','./app-track.js?v=219','./app-qpage.js?v=219','./app-season.js?v=219','./app-road.js?v=219','./app-compass.js?v=219','./app-workout.js?v=219','./app-start.js?v=219','./app-boot.js?v=219','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=219').then(r=>r.ok?c.put('./viewer3d.js?v=219',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
