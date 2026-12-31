const V='questlog-v249';
const CORE=['./','./index.html','./style.css?v=249','./ui-arcade.css?v=249','./ui-bloom.css?v=249','./ui-comic.css?v=249','./ui-neon.css?v=249','./ui-astral.css?v=249','./ui-dark.css?v=249','./ui-type.css?v=249','./battle.css?v=249','./juice.css?v=249','./battle.js?v=249','./loot.js?v=249','./mythic.js?v=249','./sets.js?v=249','./boss.js?v=249','./hero.js?v=249','./features.js?v=249','./dungeon.js?v=249','./companions.js?v=249','./suggest.js?v=249','./road.js?v=249','./compass.js?v=249','./app-look.js?v=249','./app-state.js?v=249','./app-rewards.js?v=249','./app-home.js?v=249','./app-pages.js?v=249','./app-tower.js?v=249','./app-sets.js?v=249','./app-hunt.js?v=249','./app-foe.js?v=249','./app-ui.js?v=249','./app-input.js?v=249','./gearicons.js?v=249','./sprites.js?v=249','./itemart.js?v=249','./config.js?v=249','./app-cloud.js?v=249','./app-gcal.js?v=249','./app-accounts.js?v=249','./app-onboard.js?v=249','./app-share.js?v=249','./app-collect.js?v=249','./app-native.js?v=249','./app-guide.js?v=249','./app-lore.js?v=249','./app-new.js?v=249','./app-day.js?v=249','./app-bounty.js?v=249','./app-streak.js?v=249','./app-sound.js?v=249','./sfx-data.js?v=249','./app-juice.js?v=249','./app-finale.js?v=249','./app-arena.js?v=249','./app-fight.js?v=249','./questbook.js?v=249','./app-quests.js?v=249','./app-book.js?v=249','./app-track.js?v=249','./app-qpage.js?v=249','./app-season.js?v=249','./app-road.js?v=249','./app-compass.js?v=249','./app-workout.js?v=249','./app-start.js?v=249','./app-proof.js?v=249','./app-back.js?v=249','./app-ios.js?v=249','./app-boot.js?v=249','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=249').then(r=>r.ok?c.put('./viewer3d.js?v=249',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
