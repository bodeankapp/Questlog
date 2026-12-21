const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The companion's speech bubble shows now and then: on opening (if quiet for 4 hours) and once at each
// moment of the day (first habit, halfway, all done). It fades after 6 seconds, closes on tap,
// and switching Day/Week/Month never brings it back.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
const bub=()=>p.evaluate(()=>{const e=document.querySelector('.hbub');return e?e.innerText+(e.classList.contains('still')?' [still]':''):'none';});
const tab=k=>p.evaluate(k=>document.querySelector('[data-act="hgoal"][data-id="'+k+'"]').click(),k);
await p.goto(APP);await p.waitForTimeout(1500);
// two daily habits due today
await p.evaluate(()=>{const S=window.__ql.state;S.quests=S.quests.filter(q=>q.kind!=='daily');S.quests.push({id:'h1',kind:'daily',title:'Read',done:{},xp:10},{id:'h2',kind:'daily',title:'Walk',done:{},xp:10});window.__ql.commit();});await p.waitForTimeout(300);
console.log('on open:',await bub());
await tab('weekly');await p.waitForTimeout(200);console.log('switch while showing:',await bub());
await p.waitForTimeout(6500);console.log('after 6 seconds:',await bub());
for(const k of ['monthly','weekly','daily']){await tab(k);await p.waitForTimeout(150);}console.log('switching tabs:',await bub());
await p.evaluate(()=>document.querySelector('.card.today li.todo:not(.done) .check').click());await p.waitForTimeout(400);console.log('first of two:',await bub());
await p.evaluate(()=>document.querySelector('[data-act="bub-x"]').click());await p.waitForTimeout(500);console.log('tapped:',await bub());
await p.evaluate(()=>document.querySelector('.card.today li.todo.done .check').click());await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('.card.today li.todo:not(.done) .check').click());await p.waitForTimeout(400);console.log('untick and tick again:',await bub());
await p.evaluate(()=>document.querySelector('.card.today li.todo:not(.done) .check').click());await p.waitForTimeout(400);console.log('all done:',await bub());
await p.waitForTimeout(3500);
await p.reload();await p.waitForTimeout(1500);console.log('reopen soon after:',await bub());
await p.evaluate(()=>localStorage.setItem('ql-bub',String(Date.now()-5*3600e3)));await p.reload();await p.waitForTimeout(1500);console.log('reopen 5 hours later:',await bub());
console.log('placement:',await p.evaluate(()=>{const s=document.querySelector('.stage3d.home3d').getBoundingClientRect(),e=document.querySelector('.hbub').getBoundingClientRect();return (e.left>s.left+s.width/2?'right half':'left half')+', '+(e.bottom<s.bottom-120?'above the companion':'low');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
