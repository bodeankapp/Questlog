const V='questlog-v186';
const CORE=['./','./index.html','./style.css?v=186','./ui-arcade.css?v=186','./ui-bloom.css?v=186','./ui-pixelrpg.css?v=186','./ui-blocky.css?v=186','./ui-console.css?v=186','./battle.css?v=186','./juice.css?v=186','./battle.js?v=186','./loot.js?v=186','./mythic.js?v=186','./sets.js?v=186','./boss.js?v=186','./hero.js?v=186','./features.js?v=186','./dungeon.js?v=186','./companions.js?v=186','./suggest.js?v=186','./road.js?v=186','./app-look.js?v=186','./app-state.js?v=186','./app-rewards.js?v=186','./app-home.js?v=186','./app-pages.js?v=186','./app-tower.js?v=186','./app-sets.js?v=186','./app-ui.js?v=186','./app-input.js?v=186','./gearicons.js?v=186','./sprites.js?v=186','./itemart.js?v=186','./config.js?v=186','./app-cloud.js?v=186','./app-gcal.js?v=186','./app-onboard.js?v=186','./app-share.js?v=186','./app-collect.js?v=186','./app-native.js?v=186','./app-guide.js?v=186','./app-lore.js?v=186','./app-new.js?v=186','./app-day.js?v=186','./app-bounty.js?v=186','./app-streak.js?v=186','./app-sound.js?v=186','./app-juice.js?v=186','./app-finale.js?v=186','./app-fight.js?v=186','./questbook.js?v=186','./app-quests.js?v=186','./app-road.js?v=186','./app-workout.js?v=186','./app-start.js?v=186','./app-boot.js?v=186','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=186').then(r=>r.ok?c.put('./viewer3d.js?v=186',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
