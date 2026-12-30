const V='questlog-v243';
const CORE=['./','./index.html','./style.css?v=243','./ui-arcade.css?v=243','./ui-bloom.css?v=243','./ui-comic.css?v=243','./ui-neon.css?v=243','./ui-astral.css?v=243','./ui-dark.css?v=243','./ui-type.css?v=243','./battle.css?v=243','./juice.css?v=243','./battle.js?v=243','./loot.js?v=243','./mythic.js?v=243','./sets.js?v=243','./boss.js?v=243','./hero.js?v=243','./features.js?v=243','./dungeon.js?v=243','./companions.js?v=243','./suggest.js?v=243','./road.js?v=243','./compass.js?v=243','./app-look.js?v=243','./app-state.js?v=243','./app-rewards.js?v=243','./app-home.js?v=243','./app-pages.js?v=243','./app-tower.js?v=243','./app-sets.js?v=243','./app-hunt.js?v=243','./app-foe.js?v=243','./app-ui.js?v=243','./app-input.js?v=243','./gearicons.js?v=243','./sprites.js?v=243','./itemart.js?v=243','./config.js?v=243','./app-cloud.js?v=243','./app-gcal.js?v=243','./app-accounts.js?v=243','./app-onboard.js?v=243','./app-share.js?v=243','./app-collect.js?v=243','./app-native.js?v=243','./app-guide.js?v=243','./app-lore.js?v=243','./app-new.js?v=243','./app-day.js?v=243','./app-bounty.js?v=243','./app-streak.js?v=243','./app-sound.js?v=243','./sfx-data.js?v=243','./app-juice.js?v=243','./app-finale.js?v=243','./app-arena.js?v=243','./app-fight.js?v=243','./questbook.js?v=243','./app-quests.js?v=243','./app-book.js?v=243','./app-track.js?v=243','./app-qpage.js?v=243','./app-season.js?v=243','./app-road.js?v=243','./app-compass.js?v=243','./app-workout.js?v=243','./app-start.js?v=243','./app-back.js?v=243','./app-ios.js?v=243','./app-boot.js?v=243','./icon-ios.png','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat('./art/astral.jpg','./art/astral-day.jpg');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))).then(()=>fetch('./viewer3d.js?v=243').then(r=>r.ok?c.put('./viewer3d.js?v=243',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
