const V='questlog-v242';
const CORE=['./','./index.html','./style.css?v=242','./ui-arcade.css?v=242','./ui-bloom.css?v=242','./ui-comic.css?v=242','./ui-neon.css?v=242','./ui-astral.css?v=242','./ui-dark.css?v=242','./ui-type.css?v=242','./battle.css?v=242','./juice.css?v=242','./battle.js?v=242','./loot.js?v=242','./mythic.js?v=242','./sets.js?v=242','./boss.js?v=242','./hero.js?v=242','./features.js?v=242','./dungeon.js?v=242','./companions.js?v=242','./suggest.js?v=242','./road.js?v=242','./compass.js?v=242','./app-look.js?v=242','./app-state.js?v=242','./app-rewards.js?v=242','./app-home.js?v=242','./app-pages.js?v=242','./app-tower.js?v=242','./app-sets.js?v=242','./app-hunt.js?v=242','./app-foe.js?v=242','./app-ui.js?v=242','./app-input.js?v=242','./gearicons.js?v=242','./sprites.js?v=242','./itemart.js?v=242','./config.js?v=242','./app-cloud.js?v=242','./app-gcal.js?v=242','./app-accounts.js?v=242','./app-onboard.js?v=242','./app-share.js?v=242','./app-collect.js?v=242','./app-native.js?v=242','./app-guide.js?v=242','./app-lore.js?v=242','./app-new.js?v=242','./app-day.js?v=242','./app-bounty.js?v=242','./app-streak.js?v=242','./app-sound.js?v=242','./sfx-data.js?v=242','./app-juice.js?v=242','./app-finale.js?v=242','./app-arena.js?v=242','./app-fight.js?v=242','./questbook.js?v=242','./app-quests.js?v=242','./app-book.js?v=242','./app-track.js?v=242','./app-qpage.js?v=242','./app-season.js?v=242','./app-road.js?v=242','./app-compass.js?v=242','./app-workout.js?v=242','./app-start.js?v=242','./app-back.js?v=242','./app-ios.js?v=242','./app-boot.js?v=242','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=242').then(r=>r.ok?c.put('./viewer3d.js?v=242',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
