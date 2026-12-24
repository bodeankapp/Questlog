const V='questlog-v191';
const CORE=['./','./index.html','./style.css?v=191','./ui-arcade.css?v=191','./ui-bloom.css?v=191','./ui-ronin.css?v=191','./ui-neon.css?v=191','./ui-console.css?v=191','./battle.css?v=191','./juice.css?v=191','./battle.js?v=191','./loot.js?v=191','./mythic.js?v=191','./sets.js?v=191','./boss.js?v=191','./hero.js?v=191','./features.js?v=191','./dungeon.js?v=191','./companions.js?v=191','./suggest.js?v=191','./road.js?v=191','./compass.js?v=191','./app-look.js?v=191','./app-state.js?v=191','./app-rewards.js?v=191','./app-home.js?v=191','./app-pages.js?v=191','./app-tower.js?v=191','./app-sets.js?v=191','./app-ui.js?v=191','./app-input.js?v=191','./gearicons.js?v=191','./sprites.js?v=191','./itemart.js?v=191','./config.js?v=191','./app-cloud.js?v=191','./app-gcal.js?v=191','./app-onboard.js?v=191','./app-share.js?v=191','./app-collect.js?v=191','./app-native.js?v=191','./app-guide.js?v=191','./app-lore.js?v=191','./app-new.js?v=191','./app-day.js?v=191','./app-bounty.js?v=191','./app-streak.js?v=191','./app-sound.js?v=191','./app-juice.js?v=191','./app-finale.js?v=191','./app-fight.js?v=191','./questbook.js?v=191','./app-quests.js?v=191','./app-road.js?v=191','./app-compass.js?v=191','./app-workout.js?v=191','./app-start.js?v=191','./app-boot.js?v=191','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp').concat(['hills','sun','stroke','line','btn','enso','seal','edge'].map(x=>'./ink/'+x+'.webp'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=191').then(r=>r.ok?c.put('./viewer3d.js?v=191',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
