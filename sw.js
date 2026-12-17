const V='questlog-v34';
const CORE=['./','./index.html','./style.css?v=34','./ui-arcade.css?v=34','./ui-zen.css?v=34','./ui-system.css?v=34','./ui-tavern.css?v=34','./battle.css?v=34','./battle.js?v=34','./loot.js?v=34','./mythic.js?v=34','./boss.js?v=34','./hero.js?v=34','./features.js?v=34','./bossart.js?v=34','./dungeon.js?v=34','./companions.js?v=34','./suggest.js?v=34','./app.js?v=34','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=34').then(r=>r.ok?c.put('./viewer3d.js?v=34',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
