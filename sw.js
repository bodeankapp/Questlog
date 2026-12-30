const V='questlog-v247';
const CORE=['./','./index.html','./style.css?v=247','./ui-arcade.css?v=247','./ui-bloom.css?v=247','./ui-comic.css?v=247','./ui-neon.css?v=247','./ui-astral.css?v=247','./ui-dark.css?v=247','./ui-type.css?v=247','./battle.css?v=247','./juice.css?v=247','./battle.js?v=247','./loot.js?v=247','./mythic.js?v=247','./sets.js?v=247','./boss.js?v=247','./hero.js?v=247','./features.js?v=247','./dungeon.js?v=247','./companions.js?v=247','./suggest.js?v=247','./road.js?v=247','./compass.js?v=247','./app-look.js?v=247','./app-state.js?v=247','./app-rewards.js?v=247','./app-home.js?v=247','./app-pages.js?v=247','./app-tower.js?v=247','./app-sets.js?v=247','./app-hunt.js?v=247','./app-foe.js?v=247','./app-ui.js?v=247','./app-input.js?v=247','./gearicons.js?v=247','./sprites.js?v=247','./itemart.js?v=247','./config.js?v=247','./app-cloud.js?v=247','./app-gcal.js?v=247','./app-accounts.js?v=247','./app-onboard.js?v=247','./app-share.js?v=247','./app-collect.js?v=247','./app-native.js?v=247','./app-guide.js?v=247','./app-lore.js?v=247','./app-new.js?v=247','./app-day.js?v=247','./app-bounty.js?v=247','./app-streak.js?v=247','./app-sound.js?v=247','./sfx-data.js?v=247','./app-juice.js?v=247','./app-finale.js?v=247','./app-arena.js?v=247','./app-fight.js?v=247','./questbook.js?v=247','./app-quests.js?v=247','./app-book.js?v=247','./app-track.js?v=247','./app-qpage.js?v=247','./app-season.js?v=247','./app-road.js?v=247','./app-compass.js?v=247','./app-workout.js?v=247','./app-start.js?v=247','./app-proof.js?v=247','./app-back.js?v=247','./app-ios.js?v=247','./app-boot.js?v=247','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=247').then(r=>r.ok?c.put('./viewer3d.js?v=247',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
