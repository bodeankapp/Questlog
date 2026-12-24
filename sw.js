const V='questlog-v185';
const CORE=['./','./index.html','./style.css?v=185','./ui-arcade.css?v=185','./ui-bloom.css?v=185','./ui-pixelrpg.css?v=185','./ui-blocky.css?v=185','./ui-console.css?v=185','./battle.css?v=185','./juice.css?v=185','./battle.js?v=185','./loot.js?v=185','./mythic.js?v=185','./sets.js?v=185','./boss.js?v=185','./hero.js?v=185','./features.js?v=185','./dungeon.js?v=185','./companions.js?v=185','./suggest.js?v=185','./road.js?v=185','./app-look.js?v=185','./app-state.js?v=185','./app-rewards.js?v=185','./app-home.js?v=185','./app-pages.js?v=185','./app-tower.js?v=185','./app-sets.js?v=185','./app-ui.js?v=185','./app-input.js?v=185','./gearicons.js?v=185','./sprites.js?v=185','./itemart.js?v=185','./config.js?v=185','./app-cloud.js?v=185','./app-gcal.js?v=185','./app-onboard.js?v=185','./app-share.js?v=185','./app-collect.js?v=185','./app-native.js?v=185','./app-guide.js?v=185','./app-lore.js?v=185','./app-new.js?v=185','./app-day.js?v=185','./app-bounty.js?v=185','./app-streak.js?v=185','./app-sound.js?v=185','./app-juice.js?v=185','./app-finale.js?v=185','./app-fight.js?v=185','./questbook.js?v=185','./app-quests.js?v=185','./app-road.js?v=185','./app-workout.js?v=185','./app-start.js?v=185','./app-boot.js?v=185','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=185').then(r=>r.ok?c.put('./viewer3d.js?v=185',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
