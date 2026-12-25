const V='questlog-v209';
const CORE=['./','./index.html','./style.css?v=209','./ui-arcade.css?v=209','./ui-bloom.css?v=209','./ui-comic.css?v=209','./ui-neon.css?v=209','./ui-astral.css?v=209','./ui-dark.css?v=209','./ui-type.css?v=209','./battle.css?v=209','./juice.css?v=209','./battle.js?v=209','./loot.js?v=209','./mythic.js?v=209','./sets.js?v=209','./boss.js?v=209','./hero.js?v=209','./features.js?v=209','./dungeon.js?v=209','./companions.js?v=209','./suggest.js?v=209','./road.js?v=209','./compass.js?v=209','./app-look.js?v=209','./app-state.js?v=209','./app-rewards.js?v=209','./app-home.js?v=209','./app-pages.js?v=209','./app-tower.js?v=209','./app-sets.js?v=209','./app-hunt.js?v=209','./app-ui.js?v=209','./app-input.js?v=209','./gearicons.js?v=209','./sprites.js?v=209','./itemart.js?v=209','./config.js?v=209','./app-cloud.js?v=209','./app-gcal.js?v=209','./app-accounts.js?v=209','./app-onboard.js?v=209','./app-share.js?v=209','./app-collect.js?v=209','./app-native.js?v=209','./app-guide.js?v=209','./app-lore.js?v=209','./app-new.js?v=209','./app-day.js?v=209','./app-bounty.js?v=209','./app-streak.js?v=209','./app-sound.js?v=209','./app-juice.js?v=209','./app-finale.js?v=209','./app-fight.js?v=209','./questbook.js?v=209','./app-quests.js?v=209','./app-book.js?v=209','./app-track.js?v=209','./app-qpage.js?v=209','./app-road.js?v=209','./app-compass.js?v=209','./app-workout.js?v=209','./app-start.js?v=209','./app-boot.js?v=209','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=209').then(r=>r.ok?c.put('./viewer3d.js?v=209',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
