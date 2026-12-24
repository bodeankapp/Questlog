const V='questlog-v178';
const CORE=['./','./index.html','./style.css?v=178','./ui-arcade.css?v=178','./ui-bloom.css?v=178','./ui-pixelrpg.css?v=178','./ui-blocky.css?v=178','./ui-console.css?v=178','./battle.css?v=178','./juice.css?v=178','./battle.js?v=178','./loot.js?v=178','./mythic.js?v=178','./sets.js?v=178','./boss.js?v=178','./hero.js?v=178','./features.js?v=178','./dungeon.js?v=178','./companions.js?v=178','./suggest.js?v=178','./app-look.js?v=178','./app-state.js?v=178','./app-rewards.js?v=178','./app-home.js?v=178','./app-pages.js?v=178','./app-tower.js?v=178','./app-sets.js?v=178','./app-ui.js?v=178','./app-input.js?v=178','./gearicons.js?v=178','./sprites.js?v=178','./itemart.js?v=178','./config.js?v=178','./app-cloud.js?v=178','./app-gcal.js?v=178','./app-onboard.js?v=178','./app-share.js?v=178','./app-collect.js?v=178','./app-native.js?v=178','./app-guide.js?v=178','./app-lore.js?v=178','./app-new.js?v=178','./app-day.js?v=178','./app-bounty.js?v=178','./app-streak.js?v=178','./app-sound.js?v=178','./app-juice.js?v=178','./app-finale.js?v=178','./app-fight.js?v=178','./questbook.js?v=178','./app-quests.js?v=178','./app-workout.js?v=178','./app-start.js?v=178','./app-boot.js?v=178','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=178').then(r=>r.ok?c.put('./viewer3d.js?v=178',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
