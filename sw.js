const V='questlog-v250';
const CORE=['./','./index.html','./style.css?v=250','./ui-arcade.css?v=250','./ui-bloom.css?v=250','./ui-comic.css?v=250','./ui-neon.css?v=250','./ui-astral.css?v=250','./ui-dark.css?v=250','./ui-type.css?v=250','./battle.css?v=250','./juice.css?v=250','./battle.js?v=250','./loot.js?v=250','./mythic.js?v=250','./sets.js?v=250','./boss.js?v=250','./hero.js?v=250','./features.js?v=250','./dungeon.js?v=250','./companions.js?v=250','./suggest.js?v=250','./road.js?v=250','./compass.js?v=250','./app-look.js?v=250','./app-state.js?v=250','./app-rewards.js?v=250','./app-home.js?v=250','./app-pages.js?v=250','./app-tower.js?v=250','./app-sets.js?v=250','./app-hunt.js?v=250','./app-foe.js?v=250','./app-ui.js?v=250','./app-input.js?v=250','./gearicons.js?v=250','./sprites.js?v=250','./itemart.js?v=250','./config.js?v=250','./app-cloud.js?v=250','./app-gcal.js?v=250','./app-accounts.js?v=250','./app-onboard.js?v=250','./app-share.js?v=250','./app-collect.js?v=250','./app-native.js?v=250','./app-guide.js?v=250','./app-lore.js?v=250','./app-new.js?v=250','./app-day.js?v=250','./app-bounty.js?v=250','./app-streak.js?v=250','./app-sound.js?v=250','./sfx-data.js?v=250','./app-juice.js?v=250','./app-finale.js?v=250','./app-arena.js?v=250','./app-fight.js?v=250','./questbook.js?v=250','./app-quests.js?v=250','./app-book.js?v=250','./app-track.js?v=250','./app-qpage.js?v=250','./app-season.js?v=250','./app-road.js?v=250','./app-compass.js?v=250','./app-workout.js?v=250','./app-start.js?v=250','./app-proof.js?v=250','./app-back.js?v=250','./app-ios.js?v=250','./app-boot.js?v=250','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=250').then(r=>r.ok?c.put('./viewer3d.js?v=250',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    /* always ask the server: GitHub lets a phone keep the old page for ten minutes */
    e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return res;}).catch(()=>caches.match('./index.html')));
    return;
  }
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin===location.origin||fonts){
    /* network first so updates arrive; cache is the offline fallback */
    e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res;}).catch(()=>caches.match(r)));
  }
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus();}return self.clients.openWindow('./');}));});
