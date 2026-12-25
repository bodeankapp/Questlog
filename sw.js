const V='questlog-v221';
const CORE=['./','./index.html','./style.css?v=221','./ui-arcade.css?v=221','./ui-bloom.css?v=221','./ui-comic.css?v=221','./ui-neon.css?v=221','./ui-astral.css?v=221','./ui-dark.css?v=221','./ui-type.css?v=221','./battle.css?v=221','./juice.css?v=221','./battle.js?v=221','./loot.js?v=221','./mythic.js?v=221','./sets.js?v=221','./boss.js?v=221','./hero.js?v=221','./features.js?v=221','./dungeon.js?v=221','./companions.js?v=221','./suggest.js?v=221','./road.js?v=221','./compass.js?v=221','./app-look.js?v=221','./app-state.js?v=221','./app-rewards.js?v=221','./app-home.js?v=221','./app-pages.js?v=221','./app-tower.js?v=221','./app-sets.js?v=221','./app-hunt.js?v=221','./app-foe.js?v=221','./app-ui.js?v=221','./app-input.js?v=221','./gearicons.js?v=221','./sprites.js?v=221','./itemart.js?v=221','./config.js?v=221','./app-cloud.js?v=221','./app-gcal.js?v=221','./app-accounts.js?v=221','./app-onboard.js?v=221','./app-share.js?v=221','./app-collect.js?v=221','./app-native.js?v=221','./app-guide.js?v=221','./app-lore.js?v=221','./app-new.js?v=221','./app-day.js?v=221','./app-bounty.js?v=221','./app-streak.js?v=221','./app-sound.js?v=221','./app-juice.js?v=221','./app-finale.js?v=221','./app-fight.js?v=221','./questbook.js?v=221','./app-quests.js?v=221','./app-book.js?v=221','./app-track.js?v=221','./app-qpage.js?v=221','./app-season.js?v=221','./app-road.js?v=221','./app-compass.js?v=221','./app-workout.js?v=221','./app-start.js?v=221','./app-boot.js?v=221','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=221').then(r=>r.ok?c.put('./viewer3d.js?v=221',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
