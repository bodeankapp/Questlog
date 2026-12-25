const V='questlog-v213';
const CORE=['./','./index.html','./style.css?v=213','./ui-arcade.css?v=213','./ui-bloom.css?v=213','./ui-comic.css?v=213','./ui-neon.css?v=213','./ui-astral.css?v=213','./ui-dark.css?v=213','./ui-type.css?v=213','./battle.css?v=213','./juice.css?v=213','./battle.js?v=213','./loot.js?v=213','./mythic.js?v=213','./sets.js?v=213','./boss.js?v=213','./hero.js?v=213','./features.js?v=213','./dungeon.js?v=213','./companions.js?v=213','./suggest.js?v=213','./road.js?v=213','./compass.js?v=213','./app-look.js?v=213','./app-state.js?v=213','./app-rewards.js?v=213','./app-home.js?v=213','./app-pages.js?v=213','./app-tower.js?v=213','./app-sets.js?v=213','./app-hunt.js?v=213','./app-foe.js?v=213','./app-ui.js?v=213','./app-input.js?v=213','./gearicons.js?v=213','./sprites.js?v=213','./itemart.js?v=213','./config.js?v=213','./app-cloud.js?v=213','./app-gcal.js?v=213','./app-accounts.js?v=213','./app-onboard.js?v=213','./app-share.js?v=213','./app-collect.js?v=213','./app-native.js?v=213','./app-guide.js?v=213','./app-lore.js?v=213','./app-new.js?v=213','./app-day.js?v=213','./app-bounty.js?v=213','./app-streak.js?v=213','./app-sound.js?v=213','./app-juice.js?v=213','./app-finale.js?v=213','./app-fight.js?v=213','./questbook.js?v=213','./app-quests.js?v=213','./app-book.js?v=213','./app-track.js?v=213','./app-qpage.js?v=213','./app-road.js?v=213','./app-compass.js?v=213','./app-workout.js?v=213','./app-start.js?v=213','./app-boot.js?v=213','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=213').then(r=>r.ok?c.put('./viewer3d.js?v=213',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
