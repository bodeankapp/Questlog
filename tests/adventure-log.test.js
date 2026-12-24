const APP='file://'+require('path').resolve(__dirname,'..','index.html');
// Adventure log (page id weeklog): everything you've done, by month. This month is open, earlier months of this year
// and earlier years fold away, empty months are hidden, and a month's entries are only built while it is open.
// The clock is fixed at 21 December 2026 so the seeded history (Jun 2025 to Dec 2026) always falls in the same months.
require('./_setup');
const {chromium}=require('playwright');
const A=(d,k,title,c)=>({d,t:Date.parse(d+'T09:00:00'),k,key:k+d+title,title,xp:10,m:1,st:'body',c:c||''});
const seed={name:'Dean',onb:1,tourDone:1,xp:500,quests:[{id:'h1',kind:'daily',title:'Read',done:{},effort:1}],
  activity:[A('2025-06-03','habit','Read 10 pages'),A('2025-12-02','task','Book dentist'),A('2025-12-30','goal','Weekly review','weekly'),
    A('2026-09-05','habit','Gym'),A('2026-09-20','event','Dinner with Tom'),
    A('2026-11-02','habit','Gym'),A('2026-11-02','quest','Finish the shed'),A('2026-11-17','task','Pay rent'),
    A('2026-12-01','habit','Gym'),A('2026-12-15','habit','Read 10 pages'),A('2026-12-20','goal','Monthly budget','monthly'),A('2026-12-21','habit','Walk')],
  journal:[{id:'j1',date:'2025-06-03',t:Date.parse('2025-06-03T21:00:00'),text:'Started reading again. Felt good.',mood:4,tags:['reading']},
    {id:'j2',date:'2026-09-05',t:Date.parse('2026-09-05T21:00:00'),text:'First gym day after the summer. Sore but happy.',mood:4,tags:[]},
    {id:'j3',date:'2026-12-20',t:Date.parse('2026-12-20T21:00:00'),text:'Budget done for the month, finally on track.',mood:5,tags:['money']}]};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const errs=[];
await c.addInitScript(s=>{if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.clock.setFixedTime(new Date('2026-12-21T10:00:00'));
await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(1500);
const ev=(f,a)=>p.evaluate(f,a);
const rows=()=>ev(()=>[...document.querySelectorAll('#app details')].filter(d=>!d.parentElement.closest('details')).map(d=>d.querySelector('summary').innerText.replace(/\s+/g,' ').trim()+(d.open?' [open]':'')).join(' | '));
const tap=id=>ev(id=>document.querySelector('[data-act="wlmo"][data-id="'+id+'"]').click(),id);
await ev(()=>document.querySelector('.nb[data-id=more]').click());await p.waitForTimeout(300);
// the log is a tab of the Journal page (More › Tools › Journal › Adventure log)
await ev(()=>document.querySelector('.mrow[data-id="tools"]').click());await p.waitForTimeout(200);
console.log('more row:',await ev(()=>{const r=document.querySelector('.mrow[data-id="journal"]');return r?r.innerText.replace(/\s+/g,' ').trim():'missing';}));
await ev(()=>document.querySelector('.mrow[data-id="journal"]').click());await p.waitForTimeout(300);
console.log('menu:',await ev(()=>{const r=document.querySelector('[data-act="go"][data-id="weeklog"]');return r?r.innerText.trim():'missing';}));
await ev(()=>document.querySelector('[data-act="go"][data-id="weeklog"]').click());await p.waitForTimeout(300);
console.log('header:',await ev(()=>document.querySelector('#app h2').textContent+' · tab '+document.querySelector('.sg[aria-pressed="true"]').textContent));
console.log('rows:',await rows());
console.log('built only for open months:',await ev(()=>({open:document.querySelectorAll('details[open] .wld').length,closed:document.querySelectorAll('details:not([open]) .wld, details:not([open]) .wll').length})));
console.log('december days:',await ev(()=>[...document.querySelectorAll('details[open] .wld b')].map(x=>x.textContent).length),'journal line:',await ev(()=>/Journal\s+Budget done for the month, finally on track\./i.test(document.querySelector("details[open]").innerText)));
console.log('empty october hidden:',await ev(()=>!/October/.test(document.querySelector('#app').innerText)));
await tap('2026-11');await p.waitForTimeout(200);
console.log('after tapping november:',await rows());
console.log('november entries:',await ev(()=>[...document.querySelectorAll('details[open] .wll li .wlk + span')].map(x=>x.textContent).filter(t=>/shed|rent/.test(t)).join(',')));
await tap('2026-12');await p.waitForTimeout(200);
console.log('after closing december:',await rows(),'| december body gone:',await ev(()=>!/Monthly budget/.test(document.querySelector('#app').innerText)));
await ev(()=>render());await p.waitForTimeout(200);
console.log('after re-render:',await rows(),'| ui:',await ev(()=>JSON.stringify(ui.wlOpen)));
await tap('y2025');await p.waitForTimeout(200);
console.log('2025 months:',await ev(()=>[...document.querySelectorAll('.wly[open] .wlm summary')].map(s=>s.innerText.replace(/\s+/g,' ').trim()).join(' | ')),'| any 2025 month open:',await ev(()=>document.querySelectorAll('.wly .wlm[open]').length));
await tap('2025-06');await p.waitForTimeout(200);
console.log('june 2025:',await ev(()=>document.querySelector('.wly .wlm[open]').innerText.replace(/\s+/g,' ').match(/Read 10 pages.*Started reading again\./)?'entries + journal':'missing'));
console.log('copy text:',await ev(()=>wlText(wlStats(wlMonthDays('2026-11')),'2026-11').split('\n').slice(0,3).join(' / ')));
await ev(()=>document.querySelector('.nb[data-id=more]').click());await p.waitForTimeout(200);
await ev(()=>document.querySelector('[data-act="go"][data-id="guide"]').click());await p.waitForTimeout(300);
console.log('guide:',await ev(()=>/Adventure log/i.test(document.querySelector('#app').innerText)),'old name left:',await ev(()=>/Weekly log/i.test(document.querySelector('#app').innerText+JSON.stringify(INTRO))));
console.log('errors',JSON.stringify(errs));await b.close();})();
