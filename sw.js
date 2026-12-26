const V='questlog-v225';
const CORE=['./','./index.html','./style.css?v=225','./ui-arcade.css?v=225','./ui-bloom.css?v=225','./ui-comic.css?v=225','./ui-neon.css?v=225','./ui-astral.css?v=225','./ui-dark.css?v=225','./ui-type.css?v=225','./battle.css?v=225','./juice.css?v=225','./battle.js?v=225','./loot.js?v=225','./mythic.js?v=225','./sets.js?v=225','./boss.js?v=225','./hero.js?v=225','./features.js?v=225','./dungeon.js?v=225','./companions.js?v=225','./suggest.js?v=225','./road.js?v=225','./compass.js?v=225','./app-look.js?v=225','./app-state.js?v=225','./app-rewards.js?v=225','./app-home.js?v=225','./app-pages.js?v=225','./app-tower.js?v=225','./app-sets.js?v=225','./app-hunt.js?v=225','./app-foe.js?v=225','./app-ui.js?v=225','./app-input.js?v=225','./gearicons.js?v=225','./sprites.js?v=225','./itemart.js?v=225','./config.js?v=225','./app-cloud.js?v=225','./app-gcal.js?v=225','./app-accounts.js?v=225','./app-onboard.js?v=225','./app-share.js?v=225','./app-collect.js?v=225','./app-native.js?v=225','./app-guide.js?v=225','./app-lore.js?v=225','./app-new.js?v=225','./app-day.js?v=225','./app-bounty.js?v=225','./app-streak.js?v=225','./app-sound.js?v=225','./app-juice.js?v=225','./app-finale.js?v=225','./app-arena.js?v=225','./app-fight.js?v=225','./questbook.js?v=225','./app-quests.js?v=225','./app-book.js?v=225','./app-track.js?v=225','./app-qpage.js?v=225','./app-season.js?v=225','./app-road.js?v=225','./app-compass.js?v=225','./app-workout.js?v=225','./app-start.js?v=225','./app-back.js?v=225','./app-boot.js?v=225','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=225').then(r=>r.ok?c.put('./viewer3d.js?v=225',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
