const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The companion's floating message box: shows now and then (on opening if quiet for 4 hours, and once at
// each moment of the day: first habit, halfway, all done), sits above the bottom menu, fades after
// 3 seconds, closes on tap, never comes back from switching Day/Week/Month, and never covers a toast.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
const bub=()=>p.evaluate(()=>{const e=document.getElementById('cbub');return e&&!e.hidden&&e.classList.contains('in')?e.querySelector('.cbub-t').innerText:'none';});
const shows=()=>p.evaluate(()=>window.__shows);
const tab=k=>p.evaluate(k=>document.querySelector('[data-act="hgoal"][data-id="'+k+'"]').click(),k);
const count=()=>p.evaluate(()=>{window.__shows=0;const o=window.bubSay;window.bubSay=function(m){window.__shows++;return o(m);};});
await p.goto(APP);await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);await count();
// the layout checks below need the box still up: hold its 3-second timer (a busy machine made them miss it), restart it before 'after 3 seconds'
await p.evaluate(()=>clearTimeout(BUB.t));
// two daily habits due today
await p.evaluate(()=>{const S=window.__ql.state;S.quests=S.quests.filter(q=>q.kind!=='daily');S.quests.push({id:'h1',kind:'daily',title:'Read',done:{},xp:10},{id:'h2',kind:'daily',title:'Walk',done:{},xp:10});window.__ql.commit();});await p.waitForTimeout(300);
console.log('on open:',await bub());
console.log('stage bubble gone:',await p.evaluate(()=>!document.querySelector('.stage3d .hbub, .stage3d .cbub')));
console.log('placement:',await p.evaluate(()=>{const e=document.getElementById('cbub').getBoundingClientRect(),n=document.querySelector('.nav>div').getBoundingClientRect();return (getComputedStyle(document.getElementById('cbub')).position)+', '+(e.bottom<=n.top?'above the menu':'over the menu')+', '+(Math.abs((e.left+e.right)/2-innerWidth/2)<2?'centered':'off-center')+', has companion: '+!!document.querySelector('#cbub .cbub-av svg');}));
await tab('weekly');await p.waitForTimeout(200);await tab('monthly');await p.waitForTimeout(200);console.log('switch while showing:',await bub(),'| new shows:',await shows());
await p.evaluate(()=>toast('+5 Forge shards, +3 gold'));await p.waitForTimeout(300);
console.log('toast and box:',await p.evaluate(()=>{const t=document.getElementById('toast').getBoundingClientRect(),e=document.getElementById('cbub').getBoundingClientRect();return t.bottom<=e.top?'toast sits above the box':'overlap';}));
await p.evaluate(()=>{clearTimeout(BUB.t);BUB.t=setTimeout(bubHide,BUB_SHOW);});await tab('daily');await p.waitForTimeout(3500);console.log('after 3 seconds:',await bub());
for(const k of ['monthly','weekly','daily']){await tab(k);await p.waitForTimeout(150);}console.log('switching tabs:',await bub(),'| new shows:',await shows());
await p.evaluate(()=>document.querySelector('.card.today li.todo:not(.done) .check').click());await p.waitForTimeout(400);console.log('first of two:',await bub());
await p.evaluate(()=>document.getElementById('cbub').click());await p.waitForTimeout(500);console.log('tapped:',await bub());
await p.evaluate(()=>document.querySelector('.card.today li.todo.done .check').click());await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('.card.today li.todo:not(.done) .check').click());await p.waitForTimeout(400);console.log('untick and tick again:',await bub());
await p.evaluate(()=>document.querySelector('.nb[data-id="hero"]').click());await p.waitForTimeout(300);
await p.evaluate(()=>toggleRec('h2'));await p.waitForTimeout(400);console.log('all done, on another tab:',await bub());
await p.waitForTimeout(3500);
await p.reload();await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);console.log('reopen soon after:',await bub());
await p.evaluate(()=>localStorage.setItem('ql-bub',String(Date.now()-5*3600e3)));await p.reload();await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);console.log('reopen 5 hours later:',await bub());
console.log('errors',JSON.stringify(errs));await b.close();})();
