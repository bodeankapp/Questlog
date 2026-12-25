const V='questlog-v214';
const CORE=['./','./index.html','./style.css?v=214','./ui-arcade.css?v=214','./ui-bloom.css?v=214','./ui-comic.css?v=214','./ui-neon.css?v=214','./ui-astral.css?v=214','./ui-dark.css?v=214','./ui-type.css?v=214','./battle.css?v=214','./juice.css?v=214','./battle.js?v=214','./loot.js?v=214','./mythic.js?v=214','./sets.js?v=214','./boss.js?v=214','./hero.js?v=214','./features.js?v=214','./dungeon.js?v=214','./companions.js?v=214','./suggest.js?v=214','./road.js?v=214','./compass.js?v=214','./app-look.js?v=214','./app-state.js?v=214','./app-rewards.js?v=214','./app-home.js?v=214','./app-pages.js?v=214','./app-tower.js?v=214','./app-sets.js?v=214','./app-hunt.js?v=214','./app-foe.js?v=214','./app-ui.js?v=214','./app-input.js?v=214','./gearicons.js?v=214','./sprites.js?v=214','./itemart.js?v=214','./config.js?v=214','./app-cloud.js?v=214','./app-gcal.js?v=214','./app-accounts.js?v=214','./app-onboard.js?v=214','./app-share.js?v=214','./app-collect.js?v=214','./app-native.js?v=214','./app-guide.js?v=214','./app-lore.js?v=214','./app-new.js?v=214','./app-day.js?v=214','./app-bounty.js?v=214','./app-streak.js?v=214','./app-sound.js?v=214','./app-juice.js?v=214','./app-finale.js?v=214','./app-fight.js?v=214','./questbook.js?v=214','./app-quests.js?v=214','./app-book.js?v=214','./app-track.js?v=214','./app-qpage.js?v=214','./app-road.js?v=214','./app-compass.js?v=214','./app-workout.js?v=214','./app-start.js?v=214','./app-boot.js?v=214','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=214').then(r=>r.ok?c.put('./viewer3d.js?v=214',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
