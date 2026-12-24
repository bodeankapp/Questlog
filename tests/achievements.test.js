const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Achievements show how far along you are ("1 / 10"), closest first; the wording matches what is counted;
// chests are counted once per chest (old saves are recounted once).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);
const open=async()=>{await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="ach"]').click());await p.waitForTimeout(300);};
const row=name=>p.evaluate(n=>{const r=[...document.querySelectorAll('.ach')].find(x=>x.querySelector('.achb>div').textContent===n);return r?r.innerText.replace(/\s+/g,' ').trim():'missing';},name);
await open();
console.log('sections:',await p.evaluate(()=>[...document.querySelectorAll('h2.cap')].map(h=>h.textContent).join(' + ')));
console.log('apprentice before:',await row('Apprentice'));
await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.card.today li.todo .check').click());await p.waitForTimeout(3600);
await open();
console.log('apprentice after one:',await row('Apprentice'));
console.log('first blood:',await p.evaluate(()=>{const r=[...document.querySelectorAll('.ach:not(.lock)')].map(x=>x.querySelector('.achb>div').textContent);return r.includes('First Blood')?'earned':'not earned';}));
console.log('focus gone:',await p.evaluate(()=>!/focus/i.test(FEAT.ACHIEVEMENTS.map(a=>a.id+a.desc).join())&&BGS.every(b=>!b.need||b.adv||FEAT.ACHIEVEMENTS.some(a=>a.id===b.need))));
console.log('closest first:',await p.evaluate(()=>{const v=[...document.querySelectorAll('.ach.lock .achp .bar i')].map(i=>parseFloat(i.style.width));return v.every((x,i)=>i===0||v[i-1]>=x);}));
console.log('old words left:',await p.evaluate(()=>FEAT.ACHIEVEMENTS.filter(a=>/sub-task|daily quest|weekly chest|Complete \d+ quests|first time on a day/.test(a.desc)).map(a=>a.id).join(',')||'none'));
console.log('duplicate names:',await p.evaluate(()=>{const n=FEAT.ACHIEVEMENTS.map(a=>a.name);return n.filter((x,i)=>n.indexOf(x)!==i).join(',')||'none';}));
// old save that counted every item: 1 weekly + 1 monthly + 2 bosses with 1 chest still unopened = 3 chests
const old=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(window.__ql.state));s.chestsOpened=40;delete s.chFix;s.chests={'2026-12-07':{opened:true}};s.mchests={'2026-11':{opened:true}};s.bossesDefeated=[0,1];s.bossChests=[{id:'x',boss:1,kind:'normal'}];return s;});
const c2=await b.newContext({viewport:{width:390,height:844}});await c2.addInitScript(s=>{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},old);
const p2=await c2.newPage();p2.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p2.route('**/fonts.*/**',r=>r.abort());await p2.goto(APP);await p2.waitForTimeout(1500);
console.log('chests recounted:',await p2.evaluate(()=>window.__ql.state.chestsOpened));
console.log('errors',JSON.stringify(errs));await b.close();})();
