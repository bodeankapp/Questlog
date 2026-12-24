const V='questlog-v184';
const CORE=['./','./index.html','./style.css?v=184','./ui-arcade.css?v=184','./ui-bloom.css?v=184','./ui-pixelrpg.css?v=184','./ui-blocky.css?v=184','./ui-console.css?v=184','./battle.css?v=184','./juice.css?v=184','./battle.js?v=184','./loot.js?v=184','./mythic.js?v=184','./sets.js?v=184','./boss.js?v=184','./hero.js?v=184','./features.js?v=184','./dungeon.js?v=184','./companions.js?v=184','./suggest.js?v=184','./road.js?v=184','./app-look.js?v=184','./app-state.js?v=184','./app-rewards.js?v=184','./app-home.js?v=184','./app-pages.js?v=184','./app-tower.js?v=184','./app-sets.js?v=184','./app-ui.js?v=184','./app-input.js?v=184','./gearicons.js?v=184','./sprites.js?v=184','./itemart.js?v=184','./config.js?v=184','./app-cloud.js?v=184','./app-gcal.js?v=184','./app-onboard.js?v=184','./app-share.js?v=184','./app-collect.js?v=184','./app-native.js?v=184','./app-guide.js?v=184','./app-lore.js?v=184','./app-new.js?v=184','./app-day.js?v=184','./app-bounty.js?v=184','./app-streak.js?v=184','./app-sound.js?v=184','./app-juice.js?v=184','./app-finale.js?v=184','./app-fight.js?v=184','./questbook.js?v=184','./app-quests.js?v=184','./app-road.js?v=184','./app-workout.js?v=184','./app-start.js?v=184','./app-boot.js?v=184','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=184').then(r=>r.ok?c.put('./viewer3d.js?v=184',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
