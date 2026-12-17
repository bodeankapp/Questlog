const V='questlog-v25';
const CORE=['./','./index.html','./style.css?v=25','./ui-arcade.css?v=25','./ui-zen.css?v=25','./ui-system.css?v=25','./ui-tavern.css?v=25','./battle.css?v=25','./battle.js?v=25','./loot.js?v=25','./mythic.js?v=25','./boss.js?v=25','./hero.js?v=25','./features.js?v=25','./bossart.js?v=25','./dungeon.js?v=25','./companions.js?v=25','./suggest.js?v=25','./app.js?v=25','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=25').then(r=>r.ok?c.put('./viewer3d.js?v=25',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
