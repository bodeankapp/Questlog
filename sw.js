const V='questlog-v228';
const CORE=['./','./index.html','./style.css?v=228','./ui-arcade.css?v=228','./ui-bloom.css?v=228','./ui-comic.css?v=228','./ui-neon.css?v=228','./ui-astral.css?v=228','./ui-dark.css?v=228','./ui-type.css?v=228','./battle.css?v=228','./juice.css?v=228','./battle.js?v=228','./loot.js?v=228','./mythic.js?v=228','./sets.js?v=228','./boss.js?v=228','./hero.js?v=228','./features.js?v=228','./dungeon.js?v=228','./companions.js?v=228','./suggest.js?v=228','./road.js?v=228','./compass.js?v=228','./app-look.js?v=228','./app-state.js?v=228','./app-rewards.js?v=228','./app-home.js?v=228','./app-pages.js?v=228','./app-tower.js?v=228','./app-sets.js?v=228','./app-hunt.js?v=228','./app-foe.js?v=228','./app-ui.js?v=228','./app-input.js?v=228','./gearicons.js?v=228','./sprites.js?v=228','./itemart.js?v=228','./config.js?v=228','./app-cloud.js?v=228','./app-gcal.js?v=228','./app-accounts.js?v=228','./app-onboard.js?v=228','./app-share.js?v=228','./app-collect.js?v=228','./app-native.js?v=228','./app-guide.js?v=228','./app-lore.js?v=228','./app-new.js?v=228','./app-day.js?v=228','./app-bounty.js?v=228','./app-streak.js?v=228','./app-sound.js?v=228','./sfx-data.js?v=228','./app-juice.js?v=228','./app-finale.js?v=228','./app-arena.js?v=228','./app-fight.js?v=228','./questbook.js?v=228','./app-quests.js?v=228','./app-book.js?v=228','./app-track.js?v=228','./app-qpage.js?v=228','./app-season.js?v=228','./app-road.js?v=228','./app-compass.js?v=228','./app-workout.js?v=228','./app-start.js?v=228','./app-back.js?v=228','./app-boot.js?v=228','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=228').then(r=>r.ok?c.put('./viewer3d.js?v=228',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
