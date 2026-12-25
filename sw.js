const V='questlog-v206';
const CORE=['./','./index.html','./style.css?v=206','./ui-arcade.css?v=206','./ui-bloom.css?v=206','./ui-comic.css?v=206','./ui-neon.css?v=206','./ui-astral.css?v=206','./ui-dark.css?v=206','./ui-type.css?v=206','./battle.css?v=206','./juice.css?v=206','./battle.js?v=206','./loot.js?v=206','./mythic.js?v=206','./sets.js?v=206','./boss.js?v=206','./hero.js?v=206','./features.js?v=206','./dungeon.js?v=206','./companions.js?v=206','./suggest.js?v=206','./road.js?v=206','./compass.js?v=206','./app-look.js?v=206','./app-state.js?v=206','./app-rewards.js?v=206','./app-home.js?v=206','./app-pages.js?v=206','./app-tower.js?v=206','./app-sets.js?v=206','./app-hunt.js?v=206','./app-ui.js?v=206','./app-input.js?v=206','./gearicons.js?v=206','./sprites.js?v=206','./itemart.js?v=206','./config.js?v=206','./app-cloud.js?v=206','./app-gcal.js?v=206','./app-accounts.js?v=206','./app-onboard.js?v=206','./app-share.js?v=206','./app-collect.js?v=206','./app-native.js?v=206','./app-guide.js?v=206','./app-lore.js?v=206','./app-new.js?v=206','./app-day.js?v=206','./app-bounty.js?v=206','./app-streak.js?v=206','./app-sound.js?v=206','./app-juice.js?v=206','./app-finale.js?v=206','./app-fight.js?v=206','./questbook.js?v=206','./app-quests.js?v=206','./app-book.js?v=206','./app-road.js?v=206','./app-compass.js?v=206','./app-workout.js?v=206','./app-start.js?v=206','./app-boot.js?v=206','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=206').then(r=>r.ok?c.put('./viewer3d.js?v=206',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
