// The daily streak moment: rolls up on the first open of a day, survives one missed day, and the notifications that guard it.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');const SHOTS='/home/claude/style-shots';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());await p.addInitScript(()=>{localStorage.setItem('ql-streak','1');});
await p.goto(APP);await p.waitForTimeout(900);
console.log('new player:',await p.evaluate(()=>document.querySelector('#lvup.stk')?'shown':'none'));
// open the app as if the last visit was `ago` days back with a streak of n; done = something was done yesterday
const open=async(ago,n,o={})=>{await p.evaluate(([ago,n,o])=>{state.onb=1;state.tourDone=true;state.tickHint=null;state.login={last:FEAT.addDays(today(),-ago),streak:n,best:Math.max(n,9),graceAt:o.graceAt?FEAT.addDays(today(),-o.graceAt):undefined};
   state.activity=[{d:FEAT.addDays(today(),o.idle?-3:-ago),t:1,k:'habit',key:'x',title:'x',xp:10,m:1,st:'body',c:'daily'}];state.wb=today();save();},[ago,n,o]);await p.reload();await p.waitForTimeout(1900);};
const txt=()=>p.evaluate(()=>{const e=document.querySelector('#lvup.stk');return e?[...e.querySelectorAll('.lvcap,.stkl,.stks,.stkb')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' | '):'none';});
await open(1,4);console.log('next day:',await p.evaluate(()=>state.login.streak)+' '+(await txt()).toLowerCase());
console.log('rolls from 4 to 5:',await p.evaluate(()=>{ui.streakNew=null;streakShow({to:5,kept:false,lost:0},false);const e=document.querySelector('#lvup.stk');return !!e.querySelector('.lvo')&&/5/.test(e.querySelector('.lvnum').getAttribute('aria-label'));}));
await p.waitForTimeout(900);await p.screenshot({path:SHOTS+'/streak-1-day.png'});await p.evaluate(()=>{state.login.box=[];document.getElementById('lvup').remove();streakShow({to:5,kept:false,lost:0},false);});await p.waitForTimeout(5200);const gone=await p.evaluate(()=>!document.getElementById('lvup'));await p.reload();await p.waitForTimeout(1200);console.log('closes by itself:',gone,'| once a day:',(await txt())==='none');
await open(2,5);console.log('one missed day:',(await txt()).split(' | ')[1],'...',await txt());await p.screenshot({path:SHOTS+'/streak-2-missed.png'});
console.log('streak after one miss:',await p.evaluate(()=>state.login.streak+' | kept: '+!!state.login.graceAt));
await p.click('#lvup .stkb');await p.waitForTimeout(700);
await open(2,6,{graceAt:4});console.log('second miss in a week:',await p.evaluate(()=>state.login.streak),'|',(await txt()).split(' | ')[1]);await p.screenshot({path:SHOTS+'/streak-3-new.png'});
await open(1,7,{idle:true});console.log('opened but idle:',(await txt()).split(' | ')[1]);
console.log('level-up waits:',await p.evaluate(()=>{showLevelUp(11,12,'');return !!document.querySelector('#lvup.stk')&&!!LVHOLD;}),'| then shows:',await (async()=>{await p.mouse.click(195,30);await p.waitForTimeout(900);return p.evaluate(()=>!!document.querySelector('#lvup:not(.stk)'));})());
// notifications for the days the app stays closed
console.log('notifications:',await p.evaluate(async()=>{const real=window.nPlug;let got=[];window.nPlug=nPlug=function(n){return n==='LocalNotifications'?{cancel:()=>Promise.resolve(),schedule:o=>{got=o.notifications;return Promise.resolve();}}:null;};
 state.rem={on:true,time:'19:00'};state.login={last:today(),streak:5,best:5};NV.lastRem='';remPlan();await new Promise(r=>setTimeout(r,100));nPlug=real;return got.filter(x=>x.id>101).map(x=>x.title).join('; ');}));
// an update or a reload in the first second must not swallow it, and a slow start may not hide it
await p.evaluate(()=>{state.login={last:FEAT.addDays(today(),-1),streak:4,best:9};state.activity=[{d:FEAT.addDays(today(),-1),t:1,k:'habit',key:'x',title:'x',xp:10,m:1,st:'body',c:'daily'}];save();});await p.reload();await p.waitForTimeout(500);
const early=await p.evaluate(()=>!!document.querySelector('#lvup.stk')+' flame '+document.querySelector('.hstk').innerText.trim());await p.reload();await p.waitForTimeout(1700);
console.log('after a quick reload:',(await p.evaluate(()=>document.querySelector('#lvup.stk .lvnum').getAttribute('aria-label'))),'| before it',early);await p.waitForTimeout(3100);await p.screenshot({path:SHOTS+'/streak-5-home.png'});await p.waitForTimeout(2200);
console.log('flame after:',await p.evaluate(()=>document.querySelector('.hstk').innerText.trim()+' pending '+!!state.login.show));await p.reload();await p.waitForTimeout(1900);console.log('not twice:',(await txt())==='none');
// the app stayed open in the background overnight; and another window is open when it comes back
await p.evaluate(()=>{state.login={last:FEAT.addDays(today(),-1),streak:7,best:9};state.activity=[{d:FEAT.addDays(today(),-1),t:1,k:'habit',key:'x',title:'x',xp:10,m:1,st:'body',c:'daily'}];ui.form='x';document.dispatchEvent(new Event('visibilitychange'));});await p.waitForTimeout(900);
const held=await p.evaluate(()=>!document.querySelector('#lvup.stk'));await p.evaluate(()=>{ui.form=null;});await p.waitForTimeout(1200);
console.log('back after a night: waits',held,'| then',await p.evaluate(()=>{const e=document.querySelector('#lvup.stk .lvnum');return e&&e.getAttribute('aria-label');}));
await p.evaluate(()=>{state.login={last:FEAT.addDays(today(),-1),streak:0,best:0};state.activity=[{d:today(),t:1,k:'habit',key:'x',title:'x',xp:10,m:1,st:'body',c:'daily'}];state.quests=[mk('daily','x','body',1)];});console.log('started today, missed nothing:',await p.evaluate(()=>!idleYesterday()));
console.log('errors',JSON.stringify(errs));await b.close();})();
