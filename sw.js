const V='questlog-v210';
const CORE=['./','./index.html','./style.css?v=210','./ui-arcade.css?v=210','./ui-bloom.css?v=210','./ui-comic.css?v=210','./ui-neon.css?v=210','./ui-astral.css?v=210','./ui-dark.css?v=210','./ui-type.css?v=210','./battle.css?v=210','./juice.css?v=210','./battle.js?v=210','./loot.js?v=210','./mythic.js?v=210','./sets.js?v=210','./boss.js?v=210','./hero.js?v=210','./features.js?v=210','./dungeon.js?v=210','./companions.js?v=210','./suggest.js?v=210','./road.js?v=210','./compass.js?v=210','./app-look.js?v=210','./app-state.js?v=210','./app-rewards.js?v=210','./app-home.js?v=210','./app-pages.js?v=210','./app-tower.js?v=210','./app-sets.js?v=210','./app-hunt.js?v=210','./app-ui.js?v=210','./app-input.js?v=210','./gearicons.js?v=210','./sprites.js?v=210','./itemart.js?v=210','./config.js?v=210','./app-cloud.js?v=210','./app-gcal.js?v=210','./app-accounts.js?v=210','./app-onboard.js?v=210','./app-share.js?v=210','./app-collect.js?v=210','./app-native.js?v=210','./app-guide.js?v=210','./app-lore.js?v=210','./app-new.js?v=210','./app-day.js?v=210','./app-bounty.js?v=210','./app-streak.js?v=210','./app-sound.js?v=210','./app-juice.js?v=210','./app-finale.js?v=210','./app-fight.js?v=210','./questbook.js?v=210','./app-quests.js?v=210','./app-book.js?v=210','./app-track.js?v=210','./app-qpage.js?v=210','./app-road.js?v=210','./app-compass.js?v=210','./app-workout.js?v=210','./app-start.js?v=210','./app-boot.js?v=210','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=210').then(r=>r.ok?c.put('./viewer3d.js?v=210',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
