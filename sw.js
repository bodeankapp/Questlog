const V='questlog-v152';
const CORE=['./','./index.html','./style.css?v=152','./ui-arcade.css?v=152','./ui-bloom.css?v=152','./ui-pixelrpg.css?v=152','./ui-blocky.css?v=152','./ui-console.css?v=152','./battle.css?v=152','./battle.js?v=152','./loot.js?v=152','./mythic.js?v=152','./boss.js?v=152','./hero.js?v=152','./features.js?v=152','./bossart.js?v=152','./bossart2.js?v=152','./dungeon.js?v=152','./companions.js?v=152','./suggest.js?v=152','./app-state.js?v=152','./app-rewards.js?v=152','./app-home.js?v=152','./app-pages.js?v=152','./app-ui.js?v=152','./app-input.js?v=152','./gearicons.js?v=152','./sprites.js?v=152','./itemart.js?v=152','./config.js?v=152','./app-cloud.js?v=152','./app-onboard.js?v=152','./app-share.js?v=152','./app-collect.js?v=152','./app-native.js?v=152','./app-guide.js?v=152','./app-boot.js?v=152','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=152').then(r=>r.ok?c.put('./viewer3d.js?v=152',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
