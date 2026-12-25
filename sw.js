const V='questlog-v203';
const CORE=['./','./index.html','./style.css?v=203','./ui-arcade.css?v=203','./ui-bloom.css?v=203','./ui-comic.css?v=203','./ui-neon.css?v=203','./ui-astral.css?v=203','./ui-dark.css?v=203','./ui-type.css?v=203','./battle.css?v=203','./juice.css?v=203','./battle.js?v=203','./loot.js?v=203','./mythic.js?v=203','./sets.js?v=203','./boss.js?v=203','./hero.js?v=203','./features.js?v=203','./dungeon.js?v=203','./companions.js?v=203','./suggest.js?v=203','./road.js?v=203','./compass.js?v=203','./app-look.js?v=203','./app-state.js?v=203','./app-rewards.js?v=203','./app-home.js?v=203','./app-pages.js?v=203','./app-tower.js?v=203','./app-sets.js?v=203','./app-hunt.js?v=203','./app-ui.js?v=203','./app-input.js?v=203','./gearicons.js?v=203','./sprites.js?v=203','./itemart.js?v=203','./config.js?v=203','./app-cloud.js?v=203','./app-gcal.js?v=203','./app-accounts.js?v=203','./app-onboard.js?v=203','./app-share.js?v=203','./app-collect.js?v=203','./app-native.js?v=203','./app-guide.js?v=203','./app-lore.js?v=203','./app-new.js?v=203','./app-day.js?v=203','./app-bounty.js?v=203','./app-streak.js?v=203','./app-sound.js?v=203','./app-juice.js?v=203','./app-finale.js?v=203','./app-fight.js?v=203','./questbook.js?v=203','./app-quests.js?v=203','./app-road.js?v=203','./app-compass.js?v=203','./app-workout.js?v=203','./app-start.js?v=203','./app-boot.js?v=203','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=203').then(r=>r.ok?c.put('./viewer3d.js?v=203',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
