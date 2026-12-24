const V='questlog-v189';
const CORE=['./','./index.html','./style.css?v=189','./ui-arcade.css?v=189','./ui-bloom.css?v=189','./ui-pixelrpg.css?v=189','./ui-blocky.css?v=189','./ui-console.css?v=189','./battle.css?v=189','./juice.css?v=189','./battle.js?v=189','./loot.js?v=189','./mythic.js?v=189','./sets.js?v=189','./boss.js?v=189','./hero.js?v=189','./features.js?v=189','./dungeon.js?v=189','./companions.js?v=189','./suggest.js?v=189','./road.js?v=189','./compass.js?v=189','./app-look.js?v=189','./app-state.js?v=189','./app-rewards.js?v=189','./app-home.js?v=189','./app-pages.js?v=189','./app-tower.js?v=189','./app-sets.js?v=189','./app-ui.js?v=189','./app-input.js?v=189','./gearicons.js?v=189','./sprites.js?v=189','./itemart.js?v=189','./config.js?v=189','./app-cloud.js?v=189','./app-gcal.js?v=189','./app-onboard.js?v=189','./app-share.js?v=189','./app-collect.js?v=189','./app-native.js?v=189','./app-guide.js?v=189','./app-lore.js?v=189','./app-new.js?v=189','./app-day.js?v=189','./app-bounty.js?v=189','./app-streak.js?v=189','./app-sound.js?v=189','./app-juice.js?v=189','./app-finale.js?v=189','./app-fight.js?v=189','./questbook.js?v=189','./app-quests.js?v=189','./app-road.js?v=189','./app-compass.js?v=189','./app-workout.js?v=189','./app-start.js?v=189','./app-boot.js?v=189','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=189').then(r=>r.ok?c.put('./viewer3d.js?v=189',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
