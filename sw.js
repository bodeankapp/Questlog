const V='questlog-v198';
const CORE=['./','./index.html','./style.css?v=198','./ui-arcade.css?v=198','./ui-bloom.css?v=198','./ui-comic.css?v=198','./ui-neon.css?v=198','./ui-astral.css?v=198','./ui-dark.css?v=198','./ui-type.css?v=198','./battle.css?v=198','./juice.css?v=198','./battle.js?v=198','./loot.js?v=198','./mythic.js?v=198','./sets.js?v=198','./boss.js?v=198','./hero.js?v=198','./features.js?v=198','./dungeon.js?v=198','./companions.js?v=198','./suggest.js?v=198','./road.js?v=198','./compass.js?v=198','./app-look.js?v=198','./app-state.js?v=198','./app-rewards.js?v=198','./app-home.js?v=198','./app-pages.js?v=198','./app-tower.js?v=198','./app-sets.js?v=198','./app-ui.js?v=198','./app-input.js?v=198','./gearicons.js?v=198','./sprites.js?v=198','./itemart.js?v=198','./config.js?v=198','./app-cloud.js?v=198','./app-gcal.js?v=198','./app-onboard.js?v=198','./app-share.js?v=198','./app-collect.js?v=198','./app-native.js?v=198','./app-guide.js?v=198','./app-lore.js?v=198','./app-new.js?v=198','./app-day.js?v=198','./app-bounty.js?v=198','./app-streak.js?v=198','./app-sound.js?v=198','./app-juice.js?v=198','./app-finale.js?v=198','./app-fight.js?v=198','./questbook.js?v=198','./app-quests.js?v=198','./app-road.js?v=198','./app-compass.js?v=198','./app-workout.js?v=198','./app-start.js?v=198','./app-boot.js?v=198','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=198').then(r=>r.ok?c.put('./viewer3d.js?v=198',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
