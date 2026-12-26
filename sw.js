const V='questlog-v231';
const CORE=['./','./index.html','./style.css?v=231','./ui-arcade.css?v=231','./ui-bloom.css?v=231','./ui-comic.css?v=231','./ui-neon.css?v=231','./ui-astral.css?v=231','./ui-dark.css?v=231','./ui-type.css?v=231','./battle.css?v=231','./juice.css?v=231','./battle.js?v=231','./loot.js?v=231','./mythic.js?v=231','./sets.js?v=231','./boss.js?v=231','./hero.js?v=231','./features.js?v=231','./dungeon.js?v=231','./companions.js?v=231','./suggest.js?v=231','./road.js?v=231','./compass.js?v=231','./app-look.js?v=231','./app-state.js?v=231','./app-rewards.js?v=231','./app-home.js?v=231','./app-pages.js?v=231','./app-tower.js?v=231','./app-sets.js?v=231','./app-hunt.js?v=231','./app-foe.js?v=231','./app-ui.js?v=231','./app-input.js?v=231','./gearicons.js?v=231','./sprites.js?v=231','./itemart.js?v=231','./config.js?v=231','./app-cloud.js?v=231','./app-gcal.js?v=231','./app-accounts.js?v=231','./app-onboard.js?v=231','./app-share.js?v=231','./app-collect.js?v=231','./app-native.js?v=231','./app-guide.js?v=231','./app-lore.js?v=231','./app-new.js?v=231','./app-day.js?v=231','./app-bounty.js?v=231','./app-streak.js?v=231','./app-sound.js?v=231','./sfx-data.js?v=231','./app-juice.js?v=231','./app-finale.js?v=231','./app-arena.js?v=231','./app-fight.js?v=231','./questbook.js?v=231','./app-quests.js?v=231','./app-book.js?v=231','./app-track.js?v=231','./app-qpage.js?v=231','./app-season.js?v=231','./app-road.js?v=231','./app-compass.js?v=231','./app-workout.js?v=231','./app-start.js?v=231','./app-back.js?v=231','./app-ios.js?v=231','./app-boot.js?v=231','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=231').then(r=>r.ok?c.put('./viewer3d.js?v=231',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
