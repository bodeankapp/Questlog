const V='questlog-v190';
const CORE=['./','./index.html','./style.css?v=190','./ui-arcade.css?v=190','./ui-bloom.css?v=190','./ui-pixelrpg.css?v=190','./ui-neon.css?v=190','./ui-console.css?v=190','./battle.css?v=190','./juice.css?v=190','./battle.js?v=190','./loot.js?v=190','./mythic.js?v=190','./sets.js?v=190','./boss.js?v=190','./hero.js?v=190','./features.js?v=190','./dungeon.js?v=190','./companions.js?v=190','./suggest.js?v=190','./road.js?v=190','./compass.js?v=190','./app-look.js?v=190','./app-state.js?v=190','./app-rewards.js?v=190','./app-home.js?v=190','./app-pages.js?v=190','./app-tower.js?v=190','./app-sets.js?v=190','./app-ui.js?v=190','./app-input.js?v=190','./gearicons.js?v=190','./sprites.js?v=190','./itemart.js?v=190','./config.js?v=190','./app-cloud.js?v=190','./app-gcal.js?v=190','./app-onboard.js?v=190','./app-share.js?v=190','./app-collect.js?v=190','./app-native.js?v=190','./app-guide.js?v=190','./app-lore.js?v=190','./app-new.js?v=190','./app-day.js?v=190','./app-bounty.js?v=190','./app-streak.js?v=190','./app-sound.js?v=190','./app-juice.js?v=190','./app-finale.js?v=190','./app-fight.js?v=190','./questbook.js?v=190','./app-quests.js?v=190','./app-road.js?v=190','./app-compass.js?v=190','./app-workout.js?v=190','./app-start.js?v=190','./app-boot.js?v=190','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=190').then(r=>r.ok?c.put('./viewer3d.js?v=190',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
