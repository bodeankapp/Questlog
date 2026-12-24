const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// First-visit intros per page (once), the Guide, and reminders switched on by default in the Android app.
// Runs like a real player (no ql-skip-intro), with the home tour already done.
const {chromium}=require('playwright');
const seed={name:'Dean',onb:1,tourDone:1,xp:0,quests:[{id:'h1',kind:'daily',title:'Read',done:{},effort:1}]};
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(extra)=>{const c=await b.newContext({viewport:{width:390,height:844},userAgent:extra&&extra.ua||undefined});
  await c.addInitScript(([s,fake])=>{window.QL_CLOUD={url:'',key:''};if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}if(fake)eval(fake);},[seed,extra&&extra.fake||'']);
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);return [c,p];};
const sheet=p=>p.evaluate(()=>{const s=document.getElementById('sheet');return s&&!s.hidden?s.querySelector('h2').textContent:'none';});
const ok=p=>p.evaluate(()=>{const b=document.querySelector('[data-sheet="ok"]');if(b)b.click();});
const tab=(p,t)=>p.evaluate(t=>document.querySelector('.nb[data-id="'+t+'"]').click(),t);
let [c,p]=await open();
console.log('home:',await sheet(p));
await tab(p,'plan');await p.waitForTimeout(500);console.log('quests first time:',await sheet(p));
await ok(p);await p.waitForTimeout(400);console.log('after got it:',await sheet(p));
await tab(p,'home');await p.waitForTimeout(300);await tab(p,'plan');await p.waitForTimeout(500);console.log('quests again:',await sheet(p));
await p.evaluate(()=>{document.querySelector('.aq-old').click();const b=[...document.querySelectorAll('[data-act="qtab"]')].find(x=>x.dataset.id==='projects');b.click();});await p.waitForTimeout(500);console.log('projects:',await sheet(p));await ok(p);await p.waitForTimeout(300);
await tab(p,'dungeon');await p.waitForTimeout(500);console.log('dungeon, open from the start:',await sheet(p));await ok(p);await p.waitForTimeout(300);
await tab(p,'hero');await p.waitForTimeout(500);console.log('hero:',await sheet(p));await ok(p);await p.waitForTimeout(300);
await tab(p,'more');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="guide"]').click());await p.waitForTimeout(400);
console.log('guide:',await p.evaluate(()=>[...document.querySelectorAll('#app .card .cap')].map(x=>x.textContent).slice(0,6).join(' | ')));
console.log('styles:',await p.evaluate(()=>UISTYLES.map(u=>u[0]).slice(0,2).join(',')));
console.log('seen before reload:',await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('life-questlog-v1')).intro)));
await p.reload();await p.waitForTimeout(1500);console.log('seen after reload:',await p.evaluate(()=>JSON.stringify(window.__ql.state.intro)));await tab(p,'plan');await p.waitForTimeout(500);console.log('after reload, quests:',await sheet(p));
await c.close();
// Android app: reminders switch on by themselves once, with a heads-up
const fake=`window.__calls=[];(function(){var rec=function(n){return new Proxy({},{get:function(o,m){if(m==='then')return undefined;return function(a){window.__calls.push(n+'.'+m);return Promise.resolve(m==='requestPermissions'?{display:'granted'}:{});};}});};window.Capacitor={isNativePlatform:function(){return true;},Plugins:{LocalNotifications:rec('LN'),WidgetBridge:rec('WB'),Filesystem:rec('FS'),AppBars:rec('AB'),CapacitorUpdater:rec('CU')}};})();`;
[c,p]=await open({fake,ua:'Mozilla/5.0 (Linux; Android 14) Chrome/131 Mobile'});await p.waitForTimeout(800);
console.log('android notice:',await sheet(p),'| asked:',await p.evaluate(()=>window.__calls.includes('LN.requestPermissions')),'| reminder on:',await p.evaluate(()=>window.__ql.state.rem&&window.__ql.state.rem.on),'| scheduled:',await p.evaluate(()=>window.__calls.includes('LN.schedule')));
await ok(p);await p.waitForTimeout(400);await p.reload();await p.waitForTimeout(2000);
console.log('android second start:',await sheet(p),'| asked again:',await p.evaluate(()=>window.__calls.filter(x=>x==='LN.requestPermissions').length));
await c.close();
console.log('errors',JSON.stringify(errs));await b.close();})();
