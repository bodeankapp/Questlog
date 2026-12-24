const V='questlog-v176';
const CORE=['./','./index.html','./style.css?v=176','./ui-arcade.css?v=176','./ui-bloom.css?v=176','./ui-pixelrpg.css?v=176','./ui-blocky.css?v=176','./ui-console.css?v=176','./battle.css?v=176','./juice.css?v=176','./battle.js?v=176','./loot.js?v=176','./mythic.js?v=176','./sets.js?v=176','./boss.js?v=176','./hero.js?v=176','./features.js?v=176','./dungeon.js?v=176','./companions.js?v=176','./suggest.js?v=176','./app-look.js?v=176','./app-state.js?v=176','./app-rewards.js?v=176','./app-home.js?v=176','./app-pages.js?v=176','./app-tower.js?v=176','./app-sets.js?v=176','./app-ui.js?v=176','./app-input.js?v=176','./gearicons.js?v=176','./sprites.js?v=176','./itemart.js?v=176','./config.js?v=176','./app-cloud.js?v=176','./app-gcal.js?v=176','./app-onboard.js?v=176','./app-share.js?v=176','./app-collect.js?v=176','./app-native.js?v=176','./app-guide.js?v=176','./app-lore.js?v=176','./app-new.js?v=176','./app-day.js?v=176','./app-bounty.js?v=176','./app-streak.js?v=176','./app-sound.js?v=176','./app-juice.js?v=176','./app-finale.js?v=176','./questbook.js?v=176','./app-quests.js?v=176','./app-workout.js?v=176','./app-start.js?v=176','./app-boot.js?v=176','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=176').then(r=>r.ok?c.put('./viewer3d.js?v=176',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
