const V='questlog-v173';
const CORE=['./','./index.html','./style.css?v=173','./ui-arcade.css?v=173','./ui-bloom.css?v=173','./ui-pixelrpg.css?v=173','./ui-blocky.css?v=173','./ui-console.css?v=173','./battle.css?v=173','./juice.css?v=173','./battle.js?v=173','./loot.js?v=173','./mythic.js?v=173','./boss.js?v=173','./hero.js?v=173','./features.js?v=173','./dungeon.js?v=173','./companions.js?v=173','./suggest.js?v=173','./app-look.js?v=173','./app-state.js?v=173','./app-rewards.js?v=173','./app-home.js?v=173','./app-pages.js?v=173','./app-tower.js?v=173','./app-ui.js?v=173','./app-input.js?v=173','./gearicons.js?v=173','./sprites.js?v=173','./itemart.js?v=173','./config.js?v=173','./app-cloud.js?v=173','./app-gcal.js?v=173','./app-onboard.js?v=173','./app-share.js?v=173','./app-collect.js?v=173','./app-native.js?v=173','./app-guide.js?v=173','./app-lore.js?v=173','./app-new.js?v=173','./app-day.js?v=173','./app-bounty.js?v=173','./app-streak.js?v=173','./app-sound.js?v=173','./app-juice.js?v=173','./app-finale.js?v=173','./app-boot.js?v=173','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
/* pictures of the chests: wanted offline, but an install never waits for them; one at a time, so they never hold up the app itself */
const CHESTS=['wood','iron','gold','legend','mythic','quest'].flatMap(t=>['0','1','2','3','l'].concat(t==='quest'?[]:['s','so']).map(f=>'./icons3d/coffer-'+t+'-'+f+'.webp')).concat('./icons3d/coffer-scene.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=173').then(r=>r.ok?c.put('./viewer3d.js?v=173',r):0).catch(()=>{}))).then(()=>{caches.open(V).then(c=>CHESTS.reduce((q,u)=>q.then(()=>c.add(u).catch(()=>{})),Promise.resolve()));return self.skipWaiting();}));});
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
