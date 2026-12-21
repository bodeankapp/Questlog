const V='questlog-v150';
const CORE=['./','./index.html','./style.css?v=150','./ui-arcade.css?v=150','./ui-bloom.css?v=150','./battle.css?v=150','./battle.js?v=150','./loot.js?v=150','./mythic.js?v=150','./boss.js?v=150','./hero.js?v=150','./features.js?v=150','./bossart.js?v=150','./bossart2.js?v=150','./dungeon.js?v=150','./companions.js?v=150','./suggest.js?v=150','./app-state.js?v=150','./app-rewards.js?v=150','./app-home.js?v=150','./app-pages.js?v=150','./app-ui.js?v=150','./app-input.js?v=150','./gearicons.js?v=150','./itemart.js?v=150','./config.js?v=150','./app-cloud.js?v=150','./app-onboard.js?v=150','./app-share.js?v=150','./app-collect.js?v=150','./app-native.js?v=150','./app-guide.js?v=150','./app-boot.js?v=150','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=150').then(r=>r.ok?c.put('./viewer3d.js?v=150',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
