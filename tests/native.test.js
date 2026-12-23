const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Android app features with a fake Capacitor bridge: reminders, widget data, Documents backups,
// daily snapshots with restore, and the "new version" banner. Plus the website without the bridge.
const {chromium}=require('playwright');
const fake=`window.__calls=[];(function(){var rec=function(p){return new Proxy({},{get:function(o,m){if(m==='then')return undefined;return function(a){window.__calls.push({p:p,m:m,a:JSON.parse(JSON.stringify(a||{}))});
  if(m==='requestPermissions')return Promise.resolve({display:'granted'});return Promise.resolve({});};}});};
  window.Capacitor={isNativePlatform:function(){return true;},Plugins:{CapacitorUpdater:rec('CU'),LocalNotifications:rec('LN'),WidgetBridge:rec('WB'),Filesystem:rec('FS'),Share:rec('SH'),AppBars:{info:function(){return Promise.resolve({versionName:'1.140.14-n'+(window.__nat||'aaa11111')});},get:function(){window.__calls.push({p:'AB',m:'get',a:{}});return Promise.resolve({top:32,bottom:24,left:0,right:0});},style:function(a){window.__calls.push({p:'AB',m:'style',a:a});return Promise.resolve();}}}};})();`;
(async()=>{const b=await chromium.launch();const errs=[];
// ---- website: no bridge ----
let c=await b.newContext({viewport:{width:390,height:844}});let p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(2200);
console.log('fresh app, snapshots:',await p.evaluate(()=>JSON.parse(localStorage.getItem('ql-snaps')||'[]').length));
await p.evaluate(()=>document.querySelector('.card.today li.todo .check').click());await p.waitForTimeout(3600);
await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(300);
console.log('web edges:',await p.evaluate(()=>getComputedStyle(document.body).paddingTop+' / menu '+getComputedStyle(document.querySelector('.nav')).paddingBottom));
console.log('settings groups:',await p.evaluate(()=>[...document.querySelectorAll('.set-g>.cap')].map(x=>x.textContent).join(', ')));
console.log('web reminder card:',await p.evaluate(()=>[...document.querySelectorAll('.card')].find(x=>/daily reminder/i.test(x.innerText)).innerText.replace(/\s+/g,' ')));
console.log('web snapshots:',await p.evaluate(()=>JSON.parse(localStorage.getItem('ql-snaps')||'[]').length));
// make a change, then restore today's snapshot
await p.evaluate(()=>{window.__ql.state.name='Changed';window.__ql.state.xp=12345;window.__ql.commit();});await p.waitForTimeout(3500);
await p.evaluate(()=>document.querySelector('[data-act="fold"][data-id="snaps"]').click());await p.waitForTimeout(150);
console.log('restore list:',await p.evaluate(()=>!!document.querySelector('[data-act="snap-ask"]')));
await p.evaluate(()=>document.querySelector('[data-act="snap-ask"]').click());await p.waitForTimeout(150);
await p.evaluate(()=>document.querySelector('[data-act="snap-yes"]').click());await p.waitForTimeout(600);
console.log('restored:',await p.evaluate(()=>window.__ql.state.name+' xp='+window.__ql.state.xp));
console.log('web banner:',await p.evaluate(()=>!!document.querySelector('.updb')));
await c.close();
// ---- Android app: fake bridge, Android 14 ----
c=await b.newContext({viewport:{width:390,height:844},userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'});
await c.addInitScript(fake);
p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
await p.route('https://api.github.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({body:'Newest test build: app version v999, Android part kbbb22222, build 50',assets:[{name:'web.zip',browser_download_url:'https://github.com/bodeankapp/Questlog/releases/download/apk-latest/web.zip',updated_at:'2026-12-21T08:00:00Z'}]})}));
await p.goto(APP);await p.waitForTimeout(2500);
const calls=()=>p.evaluate(()=>window.__calls);
const edges=()=>p.evaluate(()=>{const nb=document.querySelector('.nav>div').getBoundingClientRect();return 'page top '+getComputedStyle(document.body).paddingTop+' / menu '+getComputedStyle(document.querySelector('.nav')).paddingBottom+' / menu gap to screen bottom '+Math.round(innerHeight-nb.bottom)+'px';});
console.log('app edges:',await edges());
console.log('bar icons:',JSON.stringify((await calls()).filter(x=>x.p==='AB'&&x.m==='style').map(x=>x.a.light)));
for(const ui of ['arcade']){await p.evaluate(u=>{window.__ql.state.ui=u;applyTheme();render();},ui);await p.waitForTimeout(150);
  console.log('style '+ui+':',await p.evaluate(()=>{const a=document.getElementById('app'),f=a.firstElementChild.getBoundingClientRect();return 'first content at '+Math.round(f.top)+'px';}));}
await p.evaluate(()=>{window.__ql.state.ui='classic';window.__ql.state.theme='dark';applyTheme();render();});await p.waitForTimeout(150);
console.log('dark theme icons:',JSON.stringify((await calls()).filter(x=>x.p==='AB'&&x.m==='style').map(x=>x.a.light).slice(-1)));
let cs=await calls();
const wb=cs.filter(x=>x.p==='WB'&&x.m==='update');console.log('widget update:',wb.length>0,wb.length&&JSON.stringify(Object.keys(JSON.parse(wb[wb.length-1].a.json))));
console.log('fresh app, documents writes:',cs.filter(x=>x.p==='FS'&&x.m==='writeFile').length);
console.log('banner:',await p.evaluate(()=>{const a=document.querySelector('.updb');return a?a.innerText.replace(/\s+/g,' ')+' | '+a.getAttribute('href'):'none';}));
// turn on the reminder an hour from now (or skip the "today" check late at night)
const tm=await p.evaluate(()=>{const d=new Date();return d.getHours()<23?String(d.getHours()+1).padStart(2,'0')+':00':'';});
await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(300);
console.log('app reminder form:',await p.evaluate(()=>!!document.querySelector('form[data-form="rem"] input[type=time]')));
await p.evaluate(t=>{const f=document.querySelector('form[data-form="rem"]');if(t)f.elements.time.value=t;f.requestSubmit();},tm);await p.waitForTimeout(600);
cs=await calls();let sch=cs.filter(x=>x.p==='LN'&&x.m==='schedule');let last=sch[sch.length-1].a.notifications;
console.log('permission asked:',cs.some(x=>x.p==='LN'&&x.m==='requestPermissions'),'| scheduled ids:',last.map(n=>n.id).join(','),'| today:',tm?last.some(n=>n.id===101&&/habits? left today/.test(n.title)):'skipped');
console.log('settings says:',await p.evaluate(()=>[...document.querySelectorAll('.card')].find(x=>/daily reminder/i.test(x.innerText)).innerText.replace(/\s+/g,' ')));
// tick off all habits on Home: today's reminder goes, the next 7 days stay; widget shows all done
await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(300);
for(let i=0;i<6;i++){const n=await p.evaluate(()=>{const x=document.querySelector('.card.today li.todo:not(.done) .check');if(x)x.click();return !!x;});if(!n)break;await p.waitForTimeout(350);}
await p.waitForTimeout(3600);
cs=await calls();sch=cs.filter(x=>x.p==='LN'&&x.m==='schedule');last=sch[sch.length-1].a.notifications;
console.log('after all done ids:',last.map(n=>n.id).join(','));
const fs=cs.filter(x=>x.p==='FS'&&x.m==='writeFile');console.log('documents backup:',fs.length,fs.length&&fs[0].a.directory+' '+/^Life Questlog\/backup-(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\.json$/.test(fs[0].a.path)+' '+(JSON.parse(fs[0].a.data).quests.length>0));
const w=JSON.parse(cs.filter(x=>x.p==='WB'&&x.m==='update').pop().a.json);console.log('widget now:',w.done+'/'+w.total,'next='+w.next.length);
// turn off
await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act="rem-off"]').click());await p.waitForTimeout(500);
cs=await calls();const lastLN=cs.filter(x=>x.p==='LN').pop();console.log('turned off, last call:',lastLN.m,lastLN.a.notifications.length);
await c.close();
// ---- automatic content update: same Android part, newer content -> downloaded quietly, no banner ----
c=await b.newContext({viewport:{width:390,height:844},userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 7) Chrome/131.0 Mobile'});
await c.addInitScript(fake);await c.addInitScript(()=>{window.__nat='ccc33333';});
p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());
await p.route('https://api.github.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({body:'Newest test build: app version v999, Android part kddd44444, web sha256 abababababababababababababababababababababababababababababababab, build 51',assets:[{name:'LifeQuestlog.apk',browser_download_url:'x'},{name:'web.zip',browser_download_url:'https://github.com/bodeankapp/Questlog/releases/download/apk-latest/web.zip',updated_at:'2026-12-21T08:00:00Z'}]})}));
await p.goto(APP);await p.waitForTimeout(2800);
let cu=(await calls()).filter(x=>x.p==='CU');
console.log('app ready reported:',cu.some(x=>x.m==='notifyAppReady'));
console.log('content update:',cu.filter(x=>x.m==='download').map(x=>x.a.url+' as '+x.a.version+' checksum '+(x.a.checksum||'MISSING').slice(0,8)).join(' | '),'| then next:',cu.some(x=>x.m==='next'),'| banner:',await p.evaluate(()=>!!document.querySelector('.updb')));
await p.evaluate(()=>updCheck(true));await p.waitForTimeout(800);
console.log('downloads after second check:',(await calls()).filter(x=>x.p==='CU'&&x.m==='download').length);
// ---- the pop-up: comes by itself, once per version, waits for other windows, and updates on one tap ----
const pop=()=>p.evaluate(()=>{const e=document.getElementById('updp');return e?e.innerText.replace(/\s+/g,' ').trim():'none';});
console.log('pop before the intro is done:',await pop());
await p.evaluate(()=>{state.onb=1;state.tourDone=1;TR.on=false;ui.modal={type:'hstats'};render();const d=document.getElementById('updp');if(d)d.remove();NV.popped=0;updCheck(true);});await p.waitForTimeout(2500);
console.log('pop over another window:',await pop());
await p.evaluate(()=>{ui.modal=null;render();});await p.waitForTimeout(2200);console.log('pop:',await pop());
await p.screenshot({path:'/tmp/pop.png'});
await p.evaluate(()=>document.querySelector('#updp [data-u=later]').click());await p.evaluate(()=>updCheck(true));await p.waitForTimeout(1800);console.log('after later:',await pop());
await p.evaluate(()=>{NV.popped=0;localStorage.setItem('ql-live-id','b77');updCheck(true);});await p.waitForTimeout(1800);await p.evaluate(()=>document.querySelector('#updp [data-u=go]').click());await p.waitForTimeout(300);
console.log('update now:',(await calls()).filter(x=>x.p==='CU'&&x.m==='set').map(x=>x.a.id).join());
console.log('did not take:',await p.evaluate(()=>{NV.popped=0;const d=document.getElementById('updp');if(d)d.remove();updPop('live',999,'b77');return '';})+await pop());
// content up to date, Android part older: offered once, never again
const once=async()=>{await p.evaluate(()=>{NV.popped=0;const d=document.getElementById('updp');if(d)d.remove();window.__v=APP_VER;APP_VER=999;updCheck(true);});await p.waitForTimeout(1200);return pop();};
console.log('new part:',await once(),'| again:',await once());await p.evaluate(()=>{APP_VER=window.__v;});
await p.evaluate(()=>{NV.popped=0;const d=document.getElementById('updp');if(d)d.remove();updPop('apk',999);});console.log('apk pop:',await pop(),await p.evaluate(()=>/LifeQuestlog\.apk$/.test(document.querySelector('#updp a').href)));
await c.close();
// ---- the website: an open tab notices a new version ----
c=await b.newContext({viewport:{width:390,height:844}});p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('**/sw.js?t=*',r=>r.fulfill({status:200,contentType:'text/javascript',body:"const V='questlog-v999';"}));
await p.goto(APP);await p.waitForTimeout(900);await p.evaluate(()=>{state.onb=1;state.tourDone=1;TR.on=false;ui.modal=null;render();NV.webAt=0;updCheck();});await p.waitForTimeout(2500);console.log('web pop:',await pop());
await c.close();
// ---- Android 10: no Documents copy (it would ask for storage permission) ----
c=await b.newContext({viewport:{width:390,height:844},userAgent:'Mozilla/5.0 (Linux; Android 10; SM-G960F) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36'});
await c.addInitScript(fake);p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(2500);
console.log('android 10 documents writes:',(await calls()).filter(x=>x.p==='FS'&&x.m==='writeFile').length);
console.log('errors',JSON.stringify(errs));await b.close();})();
