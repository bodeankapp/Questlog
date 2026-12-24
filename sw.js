const V='questlog-v181';
const CORE=['./','./index.html','./style.css?v=181','./ui-arcade.css?v=181','./ui-bloom.css?v=181','./ui-pixelrpg.css?v=181','./ui-blocky.css?v=181','./ui-console.css?v=181','./battle.css?v=181','./juice.css?v=181','./battle.js?v=181','./loot.js?v=181','./mythic.js?v=181','./sets.js?v=181','./boss.js?v=181','./hero.js?v=181','./features.js?v=181','./dungeon.js?v=181','./companions.js?v=181','./suggest.js?v=181','./app-look.js?v=181','./app-state.js?v=181','./app-rewards.js?v=181','./app-home.js?v=181','./app-pages.js?v=181','./app-tower.js?v=181','./app-sets.js?v=181','./app-ui.js?v=181','./app-input.js?v=181','./gearicons.js?v=181','./sprites.js?v=181','./itemart.js?v=181','./config.js?v=181','./app-cloud.js?v=181','./app-gcal.js?v=181','./app-onboard.js?v=181','./app-share.js?v=181','./app-collect.js?v=181','./app-native.js?v=181','./app-guide.js?v=181','./app-lore.js?v=181','./app-new.js?v=181','./app-day.js?v=181','./app-bounty.js?v=181','./app-streak.js?v=181','./app-sound.js?v=181','./app-juice.js?v=181','./app-finale.js?v=181','./app-fight.js?v=181','./questbook.js?v=181','./app-quests.js?v=181','./app-workout.js?v=181','./app-start.js?v=181','./app-boot.js?v=181','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=181').then(r=>r.ok?c.put('./viewer3d.js?v=181',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
