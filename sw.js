const V='questlog-v215';
const CORE=['./','./index.html','./style.css?v=215','./ui-arcade.css?v=215','./ui-bloom.css?v=215','./ui-comic.css?v=215','./ui-neon.css?v=215','./ui-astral.css?v=215','./ui-dark.css?v=215','./ui-type.css?v=215','./battle.css?v=215','./juice.css?v=215','./battle.js?v=215','./loot.js?v=215','./mythic.js?v=215','./sets.js?v=215','./boss.js?v=215','./hero.js?v=215','./features.js?v=215','./dungeon.js?v=215','./companions.js?v=215','./suggest.js?v=215','./road.js?v=215','./compass.js?v=215','./app-look.js?v=215','./app-state.js?v=215','./app-rewards.js?v=215','./app-home.js?v=215','./app-pages.js?v=215','./app-tower.js?v=215','./app-sets.js?v=215','./app-hunt.js?v=215','./app-foe.js?v=215','./app-ui.js?v=215','./app-input.js?v=215','./gearicons.js?v=215','./sprites.js?v=215','./itemart.js?v=215','./config.js?v=215','./app-cloud.js?v=215','./app-gcal.js?v=215','./app-accounts.js?v=215','./app-onboard.js?v=215','./app-share.js?v=215','./app-collect.js?v=215','./app-native.js?v=215','./app-guide.js?v=215','./app-lore.js?v=215','./app-new.js?v=215','./app-day.js?v=215','./app-bounty.js?v=215','./app-streak.js?v=215','./app-sound.js?v=215','./app-juice.js?v=215','./app-finale.js?v=215','./app-fight.js?v=215','./questbook.js?v=215','./app-quests.js?v=215','./app-book.js?v=215','./app-track.js?v=215','./app-qpage.js?v=215','./app-road.js?v=215','./app-compass.js?v=215','./app-workout.js?v=215','./app-start.js?v=215','./app-boot.js?v=215','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=215').then(r=>r.ok?c.put('./viewer3d.js?v=215',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
