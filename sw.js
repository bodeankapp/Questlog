const V='questlog-v230';
const CORE=['./','./index.html','./style.css?v=230','./ui-arcade.css?v=230','./ui-bloom.css?v=230','./ui-comic.css?v=230','./ui-neon.css?v=230','./ui-astral.css?v=230','./ui-dark.css?v=230','./ui-type.css?v=230','./battle.css?v=230','./juice.css?v=230','./battle.js?v=230','./loot.js?v=230','./mythic.js?v=230','./sets.js?v=230','./boss.js?v=230','./hero.js?v=230','./features.js?v=230','./dungeon.js?v=230','./companions.js?v=230','./suggest.js?v=230','./road.js?v=230','./compass.js?v=230','./app-look.js?v=230','./app-state.js?v=230','./app-rewards.js?v=230','./app-home.js?v=230','./app-pages.js?v=230','./app-tower.js?v=230','./app-sets.js?v=230','./app-hunt.js?v=230','./app-foe.js?v=230','./app-ui.js?v=230','./app-input.js?v=230','./gearicons.js?v=230','./sprites.js?v=230','./itemart.js?v=230','./config.js?v=230','./app-cloud.js?v=230','./app-gcal.js?v=230','./app-accounts.js?v=230','./app-onboard.js?v=230','./app-share.js?v=230','./app-collect.js?v=230','./app-native.js?v=230','./app-guide.js?v=230','./app-lore.js?v=230','./app-new.js?v=230','./app-day.js?v=230','./app-bounty.js?v=230','./app-streak.js?v=230','./app-sound.js?v=230','./sfx-data.js?v=230','./app-juice.js?v=230','./app-finale.js?v=230','./app-arena.js?v=230','./app-fight.js?v=230','./questbook.js?v=230','./app-quests.js?v=230','./app-book.js?v=230','./app-track.js?v=230','./app-qpage.js?v=230','./app-season.js?v=230','./app-road.js?v=230','./app-compass.js?v=230','./app-workout.js?v=230','./app-start.js?v=230','./app-back.js?v=230','./app-ios.js?v=230','./app-boot.js?v=230','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=230').then(r=>r.ok?c.put('./viewer3d.js?v=230',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
