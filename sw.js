const V='questlog-v245';
const CORE=['./','./index.html','./style.css?v=245','./ui-arcade.css?v=245','./ui-bloom.css?v=245','./ui-comic.css?v=245','./ui-neon.css?v=245','./ui-astral.css?v=245','./ui-dark.css?v=245','./ui-type.css?v=245','./battle.css?v=245','./juice.css?v=245','./battle.js?v=245','./loot.js?v=245','./mythic.js?v=245','./sets.js?v=245','./boss.js?v=245','./hero.js?v=245','./features.js?v=245','./dungeon.js?v=245','./companions.js?v=245','./suggest.js?v=245','./road.js?v=245','./compass.js?v=245','./app-look.js?v=245','./app-state.js?v=245','./app-rewards.js?v=245','./app-home.js?v=245','./app-pages.js?v=245','./app-tower.js?v=245','./app-sets.js?v=245','./app-hunt.js?v=245','./app-foe.js?v=245','./app-ui.js?v=245','./app-input.js?v=245','./gearicons.js?v=245','./sprites.js?v=245','./itemart.js?v=245','./config.js?v=245','./app-cloud.js?v=245','./app-gcal.js?v=245','./app-accounts.js?v=245','./app-onboard.js?v=245','./app-share.js?v=245','./app-collect.js?v=245','./app-native.js?v=245','./app-guide.js?v=245','./app-lore.js?v=245','./app-new.js?v=245','./app-day.js?v=245','./app-bounty.js?v=245','./app-streak.js?v=245','./app-sound.js?v=245','./sfx-data.js?v=245','./app-juice.js?v=245','./app-finale.js?v=245','./app-arena.js?v=245','./app-fight.js?v=245','./questbook.js?v=245','./app-quests.js?v=245','./app-book.js?v=245','./app-track.js?v=245','./app-qpage.js?v=245','./app-season.js?v=245','./app-road.js?v=245','./app-compass.js?v=245','./app-workout.js?v=245','./app-start.js?v=245','./app-back.js?v=245','./app-ios.js?v=245','./app-boot.js?v=245','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=245').then(r=>r.ok?c.put('./viewer3d.js?v=245',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
