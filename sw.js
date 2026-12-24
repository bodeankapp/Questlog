const V='questlog-v182';
const CORE=['./','./index.html','./style.css?v=182','./ui-arcade.css?v=182','./ui-bloom.css?v=182','./ui-pixelrpg.css?v=182','./ui-blocky.css?v=182','./ui-console.css?v=182','./battle.css?v=182','./juice.css?v=182','./battle.js?v=182','./loot.js?v=182','./mythic.js?v=182','./sets.js?v=182','./boss.js?v=182','./hero.js?v=182','./features.js?v=182','./dungeon.js?v=182','./companions.js?v=182','./suggest.js?v=182','./app-look.js?v=182','./app-state.js?v=182','./app-rewards.js?v=182','./app-home.js?v=182','./app-pages.js?v=182','./app-tower.js?v=182','./app-sets.js?v=182','./app-ui.js?v=182','./app-input.js?v=182','./gearicons.js?v=182','./sprites.js?v=182','./itemart.js?v=182','./config.js?v=182','./app-cloud.js?v=182','./app-gcal.js?v=182','./app-onboard.js?v=182','./app-share.js?v=182','./app-collect.js?v=182','./app-native.js?v=182','./app-guide.js?v=182','./app-lore.js?v=182','./app-new.js?v=182','./app-day.js?v=182','./app-bounty.js?v=182','./app-streak.js?v=182','./app-sound.js?v=182','./app-juice.js?v=182','./app-finale.js?v=182','./app-fight.js?v=182','./questbook.js?v=182','./app-quests.js?v=182','./app-workout.js?v=182','./app-start.js?v=182','./app-boot.js?v=182','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=182').then(r=>r.ok?c.put('./viewer3d.js?v=182',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
