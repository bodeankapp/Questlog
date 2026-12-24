const V='questlog-v188';
const CORE=['./','./index.html','./style.css?v=188','./ui-arcade.css?v=188','./ui-bloom.css?v=188','./ui-pixelrpg.css?v=188','./ui-blocky.css?v=188','./ui-console.css?v=188','./battle.css?v=188','./juice.css?v=188','./battle.js?v=188','./loot.js?v=188','./mythic.js?v=188','./sets.js?v=188','./boss.js?v=188','./hero.js?v=188','./features.js?v=188','./dungeon.js?v=188','./companions.js?v=188','./suggest.js?v=188','./road.js?v=188','./compass.js?v=188','./app-look.js?v=188','./app-state.js?v=188','./app-rewards.js?v=188','./app-home.js?v=188','./app-pages.js?v=188','./app-tower.js?v=188','./app-sets.js?v=188','./app-ui.js?v=188','./app-input.js?v=188','./gearicons.js?v=188','./sprites.js?v=188','./itemart.js?v=188','./config.js?v=188','./app-cloud.js?v=188','./app-gcal.js?v=188','./app-onboard.js?v=188','./app-share.js?v=188','./app-collect.js?v=188','./app-native.js?v=188','./app-guide.js?v=188','./app-lore.js?v=188','./app-new.js?v=188','./app-day.js?v=188','./app-bounty.js?v=188','./app-streak.js?v=188','./app-sound.js?v=188','./app-juice.js?v=188','./app-finale.js?v=188','./app-fight.js?v=188','./questbook.js?v=188','./app-quests.js?v=188','./app-road.js?v=188','./app-compass.js?v=188','./app-workout.js?v=188','./app-start.js?v=188','./app-boot.js?v=188','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=188').then(r=>r.ok?c.put('./viewer3d.js?v=188',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
