const V='questlog-v227';
const CORE=['./','./index.html','./style.css?v=227','./ui-arcade.css?v=227','./ui-bloom.css?v=227','./ui-comic.css?v=227','./ui-neon.css?v=227','./ui-astral.css?v=227','./ui-dark.css?v=227','./ui-type.css?v=227','./battle.css?v=227','./juice.css?v=227','./battle.js?v=227','./loot.js?v=227','./mythic.js?v=227','./sets.js?v=227','./boss.js?v=227','./hero.js?v=227','./features.js?v=227','./dungeon.js?v=227','./companions.js?v=227','./suggest.js?v=227','./road.js?v=227','./compass.js?v=227','./app-look.js?v=227','./app-state.js?v=227','./app-rewards.js?v=227','./app-home.js?v=227','./app-pages.js?v=227','./app-tower.js?v=227','./app-sets.js?v=227','./app-hunt.js?v=227','./app-foe.js?v=227','./app-ui.js?v=227','./app-input.js?v=227','./gearicons.js?v=227','./sprites.js?v=227','./itemart.js?v=227','./config.js?v=227','./app-cloud.js?v=227','./app-gcal.js?v=227','./app-accounts.js?v=227','./app-onboard.js?v=227','./app-share.js?v=227','./app-collect.js?v=227','./app-native.js?v=227','./app-guide.js?v=227','./app-lore.js?v=227','./app-new.js?v=227','./app-day.js?v=227','./app-bounty.js?v=227','./app-streak.js?v=227','./app-sound.js?v=227','./sfx-data.js?v=227','./app-juice.js?v=227','./app-finale.js?v=227','./app-arena.js?v=227','./app-fight.js?v=227','./questbook.js?v=227','./app-quests.js?v=227','./app-book.js?v=227','./app-track.js?v=227','./app-qpage.js?v=227','./app-season.js?v=227','./app-road.js?v=227','./app-compass.js?v=227','./app-workout.js?v=227','./app-start.js?v=227','./app-back.js?v=227','./app-boot.js?v=227','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=227').then(r=>r.ok?c.put('./viewer3d.js?v=227',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
