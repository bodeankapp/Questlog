const V='questlog-v240';
const CORE=['./','./index.html','./style.css?v=240','./ui-arcade.css?v=240','./ui-bloom.css?v=240','./ui-comic.css?v=240','./ui-neon.css?v=240','./ui-astral.css?v=240','./ui-dark.css?v=240','./ui-type.css?v=240','./battle.css?v=240','./juice.css?v=240','./battle.js?v=240','./loot.js?v=240','./mythic.js?v=240','./sets.js?v=240','./boss.js?v=240','./hero.js?v=240','./features.js?v=240','./dungeon.js?v=240','./companions.js?v=240','./suggest.js?v=240','./road.js?v=240','./compass.js?v=240','./app-look.js?v=240','./app-state.js?v=240','./app-rewards.js?v=240','./app-home.js?v=240','./app-pages.js?v=240','./app-tower.js?v=240','./app-sets.js?v=240','./app-hunt.js?v=240','./app-foe.js?v=240','./app-ui.js?v=240','./app-input.js?v=240','./gearicons.js?v=240','./sprites.js?v=240','./itemart.js?v=240','./config.js?v=240','./app-cloud.js?v=240','./app-gcal.js?v=240','./app-accounts.js?v=240','./app-onboard.js?v=240','./app-share.js?v=240','./app-collect.js?v=240','./app-native.js?v=240','./app-guide.js?v=240','./app-lore.js?v=240','./app-new.js?v=240','./app-day.js?v=240','./app-bounty.js?v=240','./app-streak.js?v=240','./app-sound.js?v=240','./sfx-data.js?v=240','./app-juice.js?v=240','./app-finale.js?v=240','./app-arena.js?v=240','./app-fight.js?v=240','./questbook.js?v=240','./app-quests.js?v=240','./app-book.js?v=240','./app-track.js?v=240','./app-qpage.js?v=240','./app-season.js?v=240','./app-road.js?v=240','./app-compass.js?v=240','./app-workout.js?v=240','./app-start.js?v=240','./app-back.js?v=240','./app-ios.js?v=240','./app-boot.js?v=240','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=240').then(r=>r.ok?c.put('./viewer3d.js?v=240',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
