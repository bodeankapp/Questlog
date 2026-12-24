const V='questlog-v183';
const CORE=['./','./index.html','./style.css?v=183','./ui-arcade.css?v=183','./ui-bloom.css?v=183','./ui-pixelrpg.css?v=183','./ui-blocky.css?v=183','./ui-console.css?v=183','./battle.css?v=183','./juice.css?v=183','./battle.js?v=183','./loot.js?v=183','./mythic.js?v=183','./sets.js?v=183','./boss.js?v=183','./hero.js?v=183','./features.js?v=183','./dungeon.js?v=183','./companions.js?v=183','./suggest.js?v=183','./app-look.js?v=183','./app-state.js?v=183','./app-rewards.js?v=183','./app-home.js?v=183','./app-pages.js?v=183','./app-tower.js?v=183','./app-sets.js?v=183','./app-ui.js?v=183','./app-input.js?v=183','./gearicons.js?v=183','./sprites.js?v=183','./itemart.js?v=183','./config.js?v=183','./app-cloud.js?v=183','./app-gcal.js?v=183','./app-onboard.js?v=183','./app-share.js?v=183','./app-collect.js?v=183','./app-native.js?v=183','./app-guide.js?v=183','./app-lore.js?v=183','./app-new.js?v=183','./app-day.js?v=183','./app-bounty.js?v=183','./app-streak.js?v=183','./app-sound.js?v=183','./app-juice.js?v=183','./app-finale.js?v=183','./app-fight.js?v=183','./questbook.js?v=183','./app-quests.js?v=183','./app-workout.js?v=183','./app-start.js?v=183','./app-boot.js?v=183','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=183').then(r=>r.ok?c.put('./viewer3d.js?v=183',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
