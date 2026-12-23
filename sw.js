const V='questlog-v169';
const CORE=['./','./index.html','./style.css?v=169','./ui-arcade.css?v=169','./ui-bloom.css?v=169','./ui-pixelrpg.css?v=169','./ui-blocky.css?v=169','./ui-console.css?v=169','./battle.css?v=169','./juice.css?v=169','./battle.js?v=169','./loot.js?v=169','./mythic.js?v=169','./boss.js?v=169','./hero.js?v=169','./features.js?v=169','./bossart.js?v=169','./bossart2.js?v=169','./dungeon.js?v=169','./companions.js?v=169','./suggest.js?v=169','./app-look.js?v=169','./app-state.js?v=169','./app-rewards.js?v=169','./app-home.js?v=169','./app-pages.js?v=169','./app-ui.js?v=169','./app-input.js?v=169','./gearicons.js?v=169','./sprites.js?v=169','./itemart.js?v=169','./config.js?v=169','./app-cloud.js?v=169','./app-gcal.js?v=169','./app-onboard.js?v=169','./app-share.js?v=169','./app-collect.js?v=169','./app-native.js?v=169','./app-guide.js?v=169','./app-lore.js?v=169','./app-new.js?v=169','./app-day.js?v=169','./app-bounty.js?v=169','./app-streak.js?v=169','./app-juice.js?v=169','./app-boot.js?v=169','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>fetch('./viewer3d.js?v=169').then(r=>r.ok?c.put('./viewer3d.js?v=169',r):0).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
