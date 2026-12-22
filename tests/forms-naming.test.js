const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/glb|fonts|Failed to load resource/.test(m.text()))errs.push('CONSOLE '+m.text());});
const reqs=[];p.on('request',r=>{if(/glb/.test(r.url()))reqs.push(r.url());});
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(4500);
const click=async(sel)=>{await p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},sel);await p.waitForTimeout(500);};
const full=async(n)=>{await p.screenshot({path:require('os').tmpdir()+'/a_'+n+'.png',fullPage:true});};
await full('home_fresh');
console.log('name:',await p.evaluate(()=>document.querySelector('.hname').textContent),'| glb requests:',reqs.length);
// add an event today and freeze a habit through the app state
await p.evaluate(()=>{const S=window.__ql.state,d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  S.events.push({id:'ev1',title:'Dentist appointment',date:k,time:'15:00',done:false,note:'',mins:30});
  const h=S.quests.find(q=>q.kind==='daily'&&/Move/.test(q.title));h.fz=[{f:k,t:'2099-01-01'}];window.__ql.commit();});
await p.waitForTimeout(600);await full('home_ev');
const homeTxt=await p.evaluate(()=>document.querySelector('main,#app,body').innerText);
console.log('home has:',['Daily habits','Not due today (1)','Events today','Overall progress','Best streak','Current mission','Ideas','+ Event','NOTEPAD'].map(x=>x+'='+homeTxt.toLowerCase().includes(x.toLowerCase())).join(', '));
// open Not due today and the options menu on a habit
await click('details.ndt>summary');await click('.todo .more');await full('home_menu');
console.log('menu:',await p.evaluate(()=>[...document.querySelectorAll('.todo .row .btn')].map(b=>b.textContent).join('|')),'ndt open:',await p.evaluate(()=>document.querySelector('details.ndt').open));
// event pointer goes to Plan agenda
await click('.nb[data-id="plan"]');await full('quests');
const planTxt=await p.evaluate(()=>document.body.innerText);
console.log('quests tab:',await p.evaluate(()=>document.querySelector('.phead h2').textContent),'daily habits here=',/DAILY HABITS/i.test(planTxt));
// + Quest on Plan opens a quest form
await click('[data-act="new"][data-kind="main"]');
console.log('plan form: kind=',await p.evaluate(()=>document.querySelector('#f-kind').value),'label=',await p.evaluate(()=>document.querySelector('#f-ncap').textContent),'submit=',await p.evaluate(()=>document.querySelector('#f-sub').textContent));
await click('[data-act="cancel-form"]');
// Home + Habit form
await click('[data-act="tab"][data-id="home"]');await click('[data-act="new"][data-kind="daily"]');
await p.screenshot({path:require('os').tmpdir()+'/a_form.png'});
console.log('habit form: label=',await p.evaluate(()=>document.querySelector('#f-ncap').textContent),'submit=',await p.evaluate(()=>document.querySelector('#f-sub').textContent),'more open=',await p.evaluate(()=>document.querySelector('#f-more').open));
await p.selectOption('#f-kind','weekly');await p.waitForTimeout(300);
console.log('after kind=weekly: label=',await p.evaluate(()=>document.querySelector('#f-ncap').textContent),'submit=',await p.evaluate(()=>document.querySelector('#f-sub').textContent));
await p.selectOption('#f-kind','daily');
await click('#f-more>summary');await p.evaluate(()=>document.querySelector('#f-more').scrollIntoView());await p.waitForTimeout(300);
await p.screenshot({path:require('os').tmpdir()+'/a_form_more.png'});
// submit a habit with timer + lock to prove fields inside the fold still save
await p.fill('#f-title','Stretch 5 minutes');await p.fill('input[name=tmin]','5');await p.selectOption('select[name=rt0]','streak');
await p.evaluate(()=>{const f=document.querySelector('[data-form=quest]');f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));});await p.waitForTimeout(500);
console.log('saved:',JSON.stringify(await p.evaluate(()=>{const q=window.__ql.state.quests.find(q=>q.title==='Stretch 5 minutes');return q&&{kind:q.kind,tmin:q.tmin,req:q.req};})));
// edit it: More options opens itself
await p.evaluate(()=>{const q=window.__ql.state.quests.find(q=>q.title==='Stretch 5 minutes');document.querySelector('.todo .more[data-id="'+q.id+'"]').click();});await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('[data-act="edit"]')][0].click();});await p.waitForTimeout(400);
console.log('edit: more open=',await p.evaluate(()=>document.querySelector('#f-more').open),'submit=',await p.evaluate(()=>document.querySelector('#f-sub').textContent));
await click('[data-act="cancel-form"]');
// Dungeon and Analytics (the Dungeon opens at level 3)
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(3);window.__ql.commit();});await p.waitForTimeout(3200);
await click('[data-act="tab"][data-id="dungeon"]');await p.screenshot({path:require('os').tmpdir()+'/a_dungeon.png'});
console.log('floor lines:',await p.evaluate(()=>{const e=[...document.querySelectorAll('.tinfo .disp')][0];return Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight));}));
await click('[data-act="tab"][data-id="more"]');await click('[data-act="go"][data-id="ach"]');await click('[data-act="go"][data-id="stats"]');await full('stats');
console.log('errors:',errs);await b.close();})();
