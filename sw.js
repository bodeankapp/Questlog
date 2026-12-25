const V='questlog-v211';
const CORE=['./','./index.html','./style.css?v=211','./ui-arcade.css?v=211','./ui-bloom.css?v=211','./ui-comic.css?v=211','./ui-neon.css?v=211','./ui-astral.css?v=211','./ui-dark.css?v=211','./ui-type.css?v=211','./battle.css?v=211','./juice.css?v=211','./battle.js?v=211','./loot.js?v=211','./mythic.js?v=211','./sets.js?v=211','./boss.js?v=211','./hero.js?v=211','./features.js?v=211','./dungeon.js?v=211','./companions.js?v=211','./suggest.js?v=211','./road.js?v=211','./compass.js?v=211','./app-look.js?v=211','./app-state.js?v=211','./app-rewards.js?v=211','./app-home.js?v=211','./app-pages.js?v=211','./app-tower.js?v=211','./app-sets.js?v=211','./app-hunt.js?v=211','./app-ui.js?v=211','./app-input.js?v=211','./gearicons.js?v=211','./sprites.js?v=211','./itemart.js?v=211','./config.js?v=211','./app-cloud.js?v=211','./app-gcal.js?v=211','./app-accounts.js?v=211','./app-onboard.js?v=211','./app-share.js?v=211','./app-collect.js?v=211','./app-native.js?v=211','./app-guide.js?v=211','./app-lore.js?v=211','./app-new.js?v=211','./app-day.js?v=211','./app-bounty.js?v=211','./app-streak.js?v=211','./app-sound.js?v=211','./app-juice.js?v=211','./app-finale.js?v=211','./app-fight.js?v=211','./questbook.js?v=211','./app-quests.js?v=211','./app-book.js?v=211','./app-track.js?v=211','./app-qpage.js?v=211','./app-road.js?v=211','./app-compass.js?v=211','./app-workout.js?v=211','./app-start.js?v=211','./app-boot.js?v=211','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=211').then(r=>r.ok?c.put('./viewer3d.js?v=211',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
