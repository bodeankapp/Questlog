const V='questlog-v224';
const CORE=['./','./index.html','./style.css?v=224','./ui-arcade.css?v=224','./ui-bloom.css?v=224','./ui-comic.css?v=224','./ui-neon.css?v=224','./ui-astral.css?v=224','./ui-dark.css?v=224','./ui-type.css?v=224','./battle.css?v=224','./juice.css?v=224','./battle.js?v=224','./loot.js?v=224','./mythic.js?v=224','./sets.js?v=224','./boss.js?v=224','./hero.js?v=224','./features.js?v=224','./dungeon.js?v=224','./companions.js?v=224','./suggest.js?v=224','./road.js?v=224','./compass.js?v=224','./app-look.js?v=224','./app-state.js?v=224','./app-rewards.js?v=224','./app-home.js?v=224','./app-pages.js?v=224','./app-tower.js?v=224','./app-sets.js?v=224','./app-hunt.js?v=224','./app-foe.js?v=224','./app-ui.js?v=224','./app-input.js?v=224','./gearicons.js?v=224','./sprites.js?v=224','./itemart.js?v=224','./config.js?v=224','./app-cloud.js?v=224','./app-gcal.js?v=224','./app-accounts.js?v=224','./app-onboard.js?v=224','./app-share.js?v=224','./app-collect.js?v=224','./app-native.js?v=224','./app-guide.js?v=224','./app-lore.js?v=224','./app-new.js?v=224','./app-day.js?v=224','./app-bounty.js?v=224','./app-streak.js?v=224','./app-sound.js?v=224','./app-juice.js?v=224','./app-finale.js?v=224','./app-fight.js?v=224','./questbook.js?v=224','./app-quests.js?v=224','./app-book.js?v=224','./app-track.js?v=224','./app-qpage.js?v=224','./app-season.js?v=224','./app-road.js?v=224','./app-compass.js?v=224','./app-workout.js?v=224','./app-start.js?v=224','./app-back.js?v=224','./app-boot.js?v=224','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=224').then(r=>r.ok?c.put('./viewer3d.js?v=224',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
