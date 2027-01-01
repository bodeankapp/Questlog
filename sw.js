const V='questlog-v254';
const CORE=['./','./index.html','./style.css?v=254','./ui-arcade.css?v=254','./ui-bloom.css?v=254','./ui-comic.css?v=254','./ui-neon.css?v=254','./ui-astral.css?v=254','./ui-dark.css?v=254','./ui-type.css?v=254','./battle.css?v=254','./juice.css?v=254','./battle.js?v=254','./loot.js?v=254','./mythic.js?v=254','./sets.js?v=254','./boss.js?v=254','./hero.js?v=254','./features.js?v=254','./dungeon.js?v=254','./companions.js?v=254','./suggest.js?v=254','./road.js?v=254','./compass.js?v=254','./app-look.js?v=254','./app-state.js?v=254','./app-rewards.js?v=254','./app-home.js?v=254','./app-pages.js?v=254','./app-tower.js?v=254','./app-sets.js?v=254','./app-hunt.js?v=254','./app-foe.js?v=254','./app-ui.js?v=254','./app-input.js?v=254','./gearicons.js?v=254','./sprites.js?v=254','./itemart.js?v=254','./config.js?v=254','./app-cloud.js?v=254','./app-gcal.js?v=254','./app-accounts.js?v=254','./app-onboard.js?v=254','./app-share.js?v=254','./app-collect.js?v=254','./app-native.js?v=254','./app-guide.js?v=254','./app-lore.js?v=254','./app-new.js?v=254','./app-day.js?v=254','./app-bounty.js?v=254','./app-streak.js?v=254','./app-sound.js?v=254','./sfx-data.js?v=254','./app-juice.js?v=254','./app-finale.js?v=254','./app-arena.js?v=254','./app-fight.js?v=254','./questbook.js?v=254','./app-quests.js?v=254','./app-book.js?v=254','./app-track.js?v=254','./app-qpage.js?v=254','./app-season.js?v=254','./app-road.js?v=254','./app-compass.js?v=254','./app-workout.js?v=254','./app-start.js?v=254','./app-proof.js?v=254','./app-back.js?v=254','./app-ios.js?v=254','./app-boot.js?v=254','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=254').then(r=>r.ok?c.put('./viewer3d.js?v=254',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
