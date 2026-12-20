const V='questlog-v130';
const CORE=['./','./index.html','./style.css?v=130','./ui-arcade.css?v=130','./ui-zen.css?v=130','./ui-system.css?v=130','./ui-tavern.css?v=130','./battle.css?v=130','./battle.js?v=130','./loot.js?v=130','./mythic.js?v=130','./boss.js?v=130','./hero.js?v=130','./features.js?v=130','./bossart.js?v=130','./bossart2.js?v=130','./dungeon.js?v=130','./companions.js?v=130','./suggest.js?v=130','./app-state.js?v=130','./app-rewards.js?v=130','./app-home.js?v=130','./app-pages.js?v=130','./app-ui.js?v=130','./app-input.js?v=130','./app-boot.js?v=130','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=130').then(r=>r.ok?c.put('./viewer3d.js?v=130',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
