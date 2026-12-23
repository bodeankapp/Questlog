const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Timer alarms in the Android app, with a fake LocalNotifications plugin that keeps its pending list (also across reloads):
// start schedules an exact alarm-style notification at the end time on the ql-timer channel; pause, reset, edit, delete
// and done-early cancel it; resume reschedules; an end with the app open rings only in the app; an end in the background
// rings only natively; app start drops stale notifications and reschedules running timers. Plus the website without the bridge.
const {chromium}=require('playwright');
const fake=`window.__calls=[];(function(){var P=JSON.parse(localStorage.getItem('__pend')||'{}'),keep=function(){localStorage.setItem('__pend',JSON.stringify(P));},
  log=function(m,a){P=JSON.parse(localStorage.getItem('__pend')||'{}');window.__calls.push({p:'LN',m:m,a:JSON.parse(JSON.stringify(a||{}))});},ok=function(v){return Promise.resolve(v||{});};
  var LN={schedule:function(a){log('schedule',a);JSON.parse(JSON.stringify(a.notifications)).forEach(function(n){P[n.id]=n;});keep();return ok({notifications:a.notifications.map(function(n){return {id:n.id};})});},
    cancel:function(a){log('cancel',a);a.notifications.forEach(function(n){delete P[n.id];});keep();return ok();},
    getPending:function(){log('getPending');return ok({notifications:Object.keys(P).map(function(k){return P[k];})});},
    listChannels:function(){log('listChannels');return ok({channels:[{id:'ql-timer',importance:4}]});},
    checkPermissions:function(){log('checkPermissions');return ok({display:'granted'});},requestPermissions:function(){log('requestPermissions');return ok({display:'granted'});},
    checkExactNotificationSetting:function(){log('checkExact');return ok({exact_alarm:localStorage.getItem('__exact')||'granted'});},
    changeExactNotificationSetting:function(){log('changeExact');localStorage.setItem('__exact','granted');return ok({exact_alarm:'granted'});}};
  var rec=function(){return new Proxy({},{get:function(o,m){if(m==='then')return undefined;return function(){return Promise.resolve({});};}});};
  window.Capacitor={isNativePlatform:function(){return true;},Plugins:{LocalNotifications:LN,CapacitorUpdater:rec(),WidgetBridge:rec(),Filesystem:rec(),Share:rec(),AppBars:{info:function(){return Promise.resolve({versionName:'1.1.1-naaa11111'});},get:function(){return Promise.resolve({top:0,bottom:0,left:0,right:0});},style:function(){return Promise.resolve();}}}};})();`;
// a simulated "app was closed": applied at the start of the next page load, so the old page can't touch it
const inject=`(function(){var j=sessionStorage.getItem('__inj');if(!j)return;sessionStorage.removeItem('__inj');j=JSON.parse(j);
  var S=JSON.parse(localStorage.getItem('life-questlog-v1'));S.timers.ttk2={end:j.e,left:null};localStorage.setItem('life-questlog-v1',JSON.stringify(S));
  var T=JSON.parse(localStorage.getItem('ql-tmal')||'{}');T.ttk2=j.e;localStorage.setItem('ql-tmal',JSON.stringify(T));
  var P=JSON.parse(localStorage.getItem('__pend')||'{}');P[1234567]={id:1234567,title:'old',extra:{ql:'timer',key:'qgone',end:Date.now()+60000}};P[555]={id:555,title:'Something else'};localStorage.setItem('__pend',JSON.stringify(P));})();`;
const UA='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(exact)=>{const c=await b.newContext({viewport:{width:390,height:844},userAgent:UA});await c.addInitScript(inject);await c.addInitScript(fake);
  if(exact)await c.addInitScript(x=>{if(!localStorage.getItem('__exact'))localStorage.setItem('__exact',x);},exact);
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));const dialogs=[];p.on('dialog',d=>{dialogs.push(d.message());d.accept();});
  await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(2500);return {c,p,dialogs};};
let {c,p,dialogs}=await open();
const ln=()=>p.evaluate(()=>window.__calls.filter(x=>x.p==='LN'));
const pend=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('__pend')||'{}'));
const mark=()=>p.evaluate(()=>window.__calls.length);
const since=async(n,m)=>(await p.evaluate(n=>window.__calls.slice(n),n)).filter(x=>x.p==='LN'&&(!m||x.m===m));
// a habit with a 10-minute timer, a task with a 5-minute timer
const Q=await p.evaluate(()=>{const s=window.__ql.state,q=s.quests.filter(x=>x.kind==='daily')[0];q.title='Read 10 pages';q.tmin=10;s.name='Dean';s.xp=500;s.totalCompleted=20;   /* a hero with progress, so every change is saved */
  
  s.tasks.push({id:'tk1',title:'Stretch',date:today(),done:false,tmin:5,size:'n',subs:[]});window.__ql.commit();return {id:q.id,key:'q'+q.id,nid:taId('q'+q.id)};});
await p.waitForTimeout(400);
const tap=(act,key)=>p.evaluate(([a,k])=>document.querySelector('[data-act="'+a+'"][data-id="'+k+'"]').click(),[act,key]);
const endOf=k=>p.evaluate(k=>window.__ql.state.timers[k]&&window.__ql.state.timers[k].end,k);
console.log('ids: timer',Q.nid,'stable:',await p.evaluate(k=>taId(k)===taId(k),Q.key),'| clear of reminders:',Q.nid>=1000000);
// start
let n=await mark();await tap('tm-toggle',Q.key);await p.waitForTimeout(500);
let s=(await since(n,'schedule')).pop(),x=s&&s.a.notifications.find(o=>o.id===Q.nid),end=await endOf(Q.key);
console.log('start:',x&&x.title,'| channel',x&&x.channelId,'| idle',x&&x.schedule.allowWhileIdle,'| at end:',!!x&&new Date(x.schedule.at).getTime()===end,'| sound',x&&x.sound,
  '| exact checked:',(await since(n)).some(o=>o.m==='checkExact'),'| channel looked up:',(await ln()).some(o=>o.m==='listChannels'),'| dialogs',dialogs.length);
console.log('music stays loud: no sound while it runs',await p.evaluate(()=>!TMS.au||TMS.au.paused));
// pause
n=await mark();await tap('tm-toggle',Q.key);await p.waitForTimeout(500);
console.log('pause: cancelled',(await since(n,'cancel')).some(o=>o.a.notifications.some(y=>y.id===Q.nid)),'| pending',Object.keys(await pend()).length);
// resume
await p.waitForTimeout(1200);n=await mark();await tap('tm-toggle',Q.key);await p.waitForTimeout(500);
s=(await since(n,'schedule')).pop();x=s&&s.a.notifications.find(o=>o.id===Q.nid);end=await endOf(Q.key);
console.log('resume: rescheduled at new end:',!!x&&new Date(x.schedule.at).getTime()===end,'| pending',Object.keys(await pend()).length);
// reset
n=await mark();await tap('tm-reset',Q.key);await p.waitForTimeout(500);
console.log('reset: cancelled',(await since(n,'cancel')).some(o=>o.a.notifications.some(y=>y.id===Q.nid)),'| pending',Object.keys(await pend()).length);
// edit (a new length drops the running timer, as the edit form does)
await tap('tm-toggle',Q.key);await p.waitForTimeout(400);const before=Object.keys(await pend()).length;
await p.evaluate(k=>{const q=window.__ql.state.quests.find(x=>'q'+x.id===k);q.tmin=12;delete window.__ql.state.timers[k];window.__ql.commit();},Q.key);await p.waitForTimeout(500);
console.log('edit: pending',before,'->',Object.keys(await pend()).length);
// done early: tick the habit while its timer runs
await tap('tm-toggle',Q.key);await p.waitForTimeout(400);const b2=Object.keys(await pend()).length;
await p.evaluate(id=>document.querySelector('[data-act="toggle"][data-id="'+id+'"]').click(),Q.id);await p.waitForTimeout(600);
console.log('done early: pending',b2,'->',Object.keys(await pend()).length);
await p.evaluate(id=>document.querySelector('[data-act="toggle"][data-id="'+id+'"]').click(),Q.id);await p.waitForTimeout(600);
await p.evaluate(k=>{delete window.__ql.state.timers[k];window.__ql.commit();},Q.key);await p.waitForTimeout(400);
// deleted: a task with a running timer
await p.evaluate(()=>{tmStart('ttk1');window.__ql.commit();});await p.waitForTimeout(400);const b3=Object.keys(await pend()).length;
await p.evaluate(()=>{window.__ql.state.tasks=window.__ql.state.tasks.filter(t=>t.id!=='tk1');window.__ql.commit();});await p.waitForTimeout(500);
console.log('deleted: pending',b3,'->',Object.keys(await pend()).length);
// ends with the app open: the notification is handed back to the app in the last seconds, the app rings once
n=await mark();await p.evaluate(k=>{tmStart(k);window.__ql.state.timers[k].end=Date.now()+4000;window.__ql.commit();},Q.key);await p.waitForTimeout(300);
const sched1=(await since(n,'schedule')).length,p1=Object.keys(await pend()).length;await p.waitForTimeout(2200);
const p2=Object.keys(await pend()).length;await p.waitForTimeout(2500);
console.log('foreground end: scheduled',sched1,'pending',p1,'-> in last seconds',p2,'| at end: pending',Object.keys(await pend()).length,
  '| app alarm:',await p.evaluate(()=>!!(TMS.au&&TMS.au.dataset.k==='alarm')),'| banner:',await p.evaluate(()=>!!document.querySelector('.tmalert')),'| schedules after hand-back:',(await since(n,'schedule')).length-sched1);
await tap('tm-dismiss',Q.key);await p.waitForTimeout(300);
// ends with the app in the background (page still running): only the native alarm rings, and it is not dismissed until the app is opened
await p.evaluate(k=>{tmStart(k);window.__ql.state.timers[k].end=Date.now()+3500;window.__ql.commit();},Q.key);await p.waitForTimeout(300);
await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});await p.waitForTimeout(4500);
console.log('background end: app alarm:',await p.evaluate(()=>!!(TMS.au&&TMS.au.dataset.k==='alarm')),'| notification still up:',!!(await pend())[Q.nid],'| banner:',await p.evaluate(()=>!!document.querySelector('.tmalert')));
await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'));});await p.waitForTimeout(700);
console.log('after opening: pending',Object.keys(await pend()).length);
await tap('tm-dismiss',Q.key);await p.waitForTimeout(300);
// app start: a stale timer notification, another notification, a running timer and one that rang while the app was closed
await p.evaluate(k=>{const s=window.__ql.state;s.tasks.push({id:'tk2',title:'Tea',date:today(),done:false,tmin:3,size:'n',subs:[]});
  tmStart(k);window.__ql.commit();},Q.key);await p.waitForTimeout(500);
const runEnd=await endOf(Q.key);
await p.evaluate(()=>sessionStorage.setItem('__inj',JSON.stringify({e:Date.now()-60000})));
await p.reload();await p.waitForTimeout(2800);
const cs=await ln(),P=await pend(),r=P[Q.nid];
console.log('startup: pending looked up:',cs.some(o=>o.m==='getPending'),'| stale cancelled:',cs.some(o=>o.m==='cancel'&&o.a.notifications.some(y=>y.id===1234567)),'| stale gone:',!P[1234567],
  '| other notification kept:',!!P[555],'| running rescheduled at end:',!!r&&new Date(r.schedule.at).getTime()===runEnd&&r.channelId==='ql-timer');
console.log('rang while closed: banner',await p.evaluate(()=>!!document.querySelector('.tmalert')),'| app alarm:',await p.evaluate(()=>!!(TMS.au&&TMS.au.dataset.k==='alarm')),'| its notification cleared:',!P[await p.evaluate(()=>taId('ttk2'))]);
await c.close();
// exact alarms off (Android 12+): offered once, the setting opens, then timers are rescheduled
({c,p,dialogs}=await open('denied'));
await p.evaluate(()=>{const s=window.__ql.state,q=s.quests.filter(x=>x.kind==='daily')[0];q.tmin=10;window.__ql.commit();tmStart('q'+q.id);window.__ql.commit();});await p.waitForTimeout(800);
const ch=(await ln()).filter(o=>o.m==='changeExact').length,sc=(await ln()).filter(o=>o.m==='schedule').length;
await p.reload();await p.waitForTimeout(2500);await p.evaluate(()=>{localStorage.setItem('__exact','denied');const q=window.__ql.state.quests.filter(x=>x.kind==='daily')[0];delete window.__ql.state.timers['q'+q.id];window.__ql.commit();tmStart('q'+q.id);window.__ql.commit();});await p.waitForTimeout(800);
console.log('exact off: asked',dialogs.length,'time(s) | settings opened:',ch,'| rescheduled after granting:',sc>=2);
await c.close();
// website: timers work as before, no native calls
c=await b.newContext({viewport:{width:390,height:844}});p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(2000);
console.log('web:',await p.evaluate(()=>{const q=window.__ql.state.quests.filter(x=>x.kind==='daily')[0];q.tmin=1;window.__ql.commit();tmStart('q'+q.id);window.__ql.commit();taSync();return 'timer running '+!!window.__ql.state.timers['q'+q.id].end+' | native plugin '+!!nPlug('LocalNotifications');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
