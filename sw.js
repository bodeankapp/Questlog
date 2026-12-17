const V='questlog-v38';
const CORE=['./','./index.html','./style.css?v=38','./ui-arcade.css?v=38','./ui-zen.css?v=38','./ui-system.css?v=38','./ui-tavern.css?v=38','./battle.css?v=38','./battle.js?v=38','./loot.js?v=38','./mythic.js?v=38','./boss.js?v=38','./hero.js?v=38','./features.js?v=38','./bossart.js?v=38','./dungeon.js?v=38','./companions.js?v=38','./suggest.js?v=38','./app.js?v=38','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=38').then(r=>r.ok?c.put('./viewer3d.js?v=38',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
