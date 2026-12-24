const V='questlog-v187';
const CORE=['./','./index.html','./style.css?v=187','./ui-arcade.css?v=187','./ui-bloom.css?v=187','./ui-pixelrpg.css?v=187','./ui-blocky.css?v=187','./ui-console.css?v=187','./battle.css?v=187','./juice.css?v=187','./battle.js?v=187','./loot.js?v=187','./mythic.js?v=187','./sets.js?v=187','./boss.js?v=187','./hero.js?v=187','./features.js?v=187','./dungeon.js?v=187','./companions.js?v=187','./suggest.js?v=187','./road.js?v=187','./app-look.js?v=187','./app-state.js?v=187','./app-rewards.js?v=187','./app-home.js?v=187','./app-pages.js?v=187','./app-tower.js?v=187','./app-sets.js?v=187','./app-ui.js?v=187','./app-input.js?v=187','./gearicons.js?v=187','./sprites.js?v=187','./itemart.js?v=187','./config.js?v=187','./app-cloud.js?v=187','./app-gcal.js?v=187','./app-onboard.js?v=187','./app-share.js?v=187','./app-collect.js?v=187','./app-native.js?v=187','./app-guide.js?v=187','./app-lore.js?v=187','./app-new.js?v=187','./app-day.js?v=187','./app-bounty.js?v=187','./app-streak.js?v=187','./app-sound.js?v=187','./app-juice.js?v=187','./app-finale.js?v=187','./app-fight.js?v=187','./questbook.js?v=187','./app-quests.js?v=187','./app-road.js?v=187','./app-workout.js?v=187','./app-start.js?v=187','./app-boot.js?v=187','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=187').then(r=>r.ok?c.put('./viewer3d.js?v=187',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
