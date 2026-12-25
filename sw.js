const V='questlog-v207';
const CORE=['./','./index.html','./style.css?v=207','./ui-arcade.css?v=207','./ui-bloom.css?v=207','./ui-comic.css?v=207','./ui-neon.css?v=207','./ui-astral.css?v=207','./ui-dark.css?v=207','./ui-type.css?v=207','./battle.css?v=207','./juice.css?v=207','./battle.js?v=207','./loot.js?v=207','./mythic.js?v=207','./sets.js?v=207','./boss.js?v=207','./hero.js?v=207','./features.js?v=207','./dungeon.js?v=207','./companions.js?v=207','./suggest.js?v=207','./road.js?v=207','./compass.js?v=207','./app-look.js?v=207','./app-state.js?v=207','./app-rewards.js?v=207','./app-home.js?v=207','./app-pages.js?v=207','./app-tower.js?v=207','./app-sets.js?v=207','./app-hunt.js?v=207','./app-ui.js?v=207','./app-input.js?v=207','./gearicons.js?v=207','./sprites.js?v=207','./itemart.js?v=207','./config.js?v=207','./app-cloud.js?v=207','./app-gcal.js?v=207','./app-accounts.js?v=207','./app-onboard.js?v=207','./app-share.js?v=207','./app-collect.js?v=207','./app-native.js?v=207','./app-guide.js?v=207','./app-lore.js?v=207','./app-new.js?v=207','./app-day.js?v=207','./app-bounty.js?v=207','./app-streak.js?v=207','./app-sound.js?v=207','./app-juice.js?v=207','./app-finale.js?v=207','./app-fight.js?v=207','./questbook.js?v=207','./app-quests.js?v=207','./app-book.js?v=207','./app-qpage.js?v=207','./app-road.js?v=207','./app-compass.js?v=207','./app-workout.js?v=207','./app-start.js?v=207','./app-boot.js?v=207','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=207').then(r=>r.ok?c.put('./viewer3d.js?v=207',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
