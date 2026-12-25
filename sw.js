const V='questlog-v212';
const CORE=['./','./index.html','./style.css?v=212','./ui-arcade.css?v=212','./ui-bloom.css?v=212','./ui-comic.css?v=212','./ui-neon.css?v=212','./ui-astral.css?v=212','./ui-dark.css?v=212','./ui-type.css?v=212','./battle.css?v=212','./juice.css?v=212','./battle.js?v=212','./loot.js?v=212','./mythic.js?v=212','./sets.js?v=212','./boss.js?v=212','./hero.js?v=212','./features.js?v=212','./dungeon.js?v=212','./companions.js?v=212','./suggest.js?v=212','./road.js?v=212','./compass.js?v=212','./app-look.js?v=212','./app-state.js?v=212','./app-rewards.js?v=212','./app-home.js?v=212','./app-pages.js?v=212','./app-tower.js?v=212','./app-sets.js?v=212','./app-hunt.js?v=212','./app-ui.js?v=212','./app-input.js?v=212','./gearicons.js?v=212','./sprites.js?v=212','./itemart.js?v=212','./config.js?v=212','./app-cloud.js?v=212','./app-gcal.js?v=212','./app-accounts.js?v=212','./app-onboard.js?v=212','./app-share.js?v=212','./app-collect.js?v=212','./app-native.js?v=212','./app-guide.js?v=212','./app-lore.js?v=212','./app-new.js?v=212','./app-day.js?v=212','./app-bounty.js?v=212','./app-streak.js?v=212','./app-sound.js?v=212','./app-juice.js?v=212','./app-finale.js?v=212','./app-fight.js?v=212','./questbook.js?v=212','./app-quests.js?v=212','./app-book.js?v=212','./app-track.js?v=212','./app-qpage.js?v=212','./app-road.js?v=212','./app-compass.js?v=212','./app-workout.js?v=212','./app-start.js?v=212','./app-boot.js?v=212','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=212').then(r=>r.ok?c.put('./viewer3d.js?v=212',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
