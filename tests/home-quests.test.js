const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(4500);
const ck=async(sel)=>{await p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},sel);await p.waitForTimeout(350);};
const txt=()=>p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' '));
const shot=(n,full)=>p.screenshot({path:require('os').tmpdir()+'/m_'+n+'.png',fullPage:!!full});
const k=v=>String(v).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+k(d.getMonth()+1)+'-'+k(d.getDate());const T=ymd(new Date());const T3=ymd(new Date(Date.now()+3*864e5));
await p.evaluate(([T,T3])=>{const S=window.__ql.state;S.events.push({id:'ev1',title:'Dentist appointment',date:T,time:'15:00',done:false,note:'',mins:30},{id:'ev2',title:'Birthday party',date:T3,time:'19:00',done:false,note:'',mins:0});window.__ql.commit();},[T,T3]);
await p.waitForTimeout(500);
console.log('nav:',await p.evaluate(()=>[...document.querySelectorAll('.nb')].map(b=>b.getAttribute('aria-label')).join(',')));
let t=await txt();console.log('DAY has events today:',/EVENTS TODAY/i.test(t),'dentist:',/Dentist/.test(t),'+Event:',/\+ Event/.test(t),'notepad:',/NOTEPAD/i.test(t));
await shot('day',true);
// tick the event on Home
await p.evaluate(()=>{[...document.querySelectorAll('[data-act="ev-toggle"]')].find(b=>b.closest('article,li,div').textContent.includes('Dentist')).click();});await p.waitForTimeout(400);
console.log('dentist done:',await p.evaluate(()=>window.__ql.state.events.find(e=>e.id==='ev1').done));
// a ticked habit stays put for a moment, then folds away behind "n done today"; the flame opens the streak card with the freezes
console.log('ticked row:',await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),b=document.querySelector('.todos.open .check'),id=b.dataset.id,at=()=>{const e=document.querySelector('.todos.open [data-act="toggle"][data-id="'+id+'"]');return e?Math.round(e.closest('li').getBoundingClientRect().top):'folded';},y=at();b.click();await w(60);const y2=at();await w(1700);
  return 'stays '+(y2===y)+' then '+at()+' | '+document.querySelector('.donef summary').textContent+' | open list '+!!document.querySelector('.todos.open .todo:not(.done)');}));
await p.evaluate(()=>{const l=document.getElementById('lvup');if(l)l.remove();document.querySelector('[data-act="streak"]').click();});console.log('streak card:',await p.evaluate(()=>{const e=document.getElementById('lvup'),t=e.innerText.replace(/\s+/g,' ');e.remove();return t;}));
// Week tab
await ck('[data-act="hgoal"][data-id="weekly"]');t=await txt();
console.log('WEEK: goals:',/Weekly review/.test(t),'calendar:',/CALENDAR/i.test(t),'week strip days:',await p.evaluate(()=>document.querySelectorAll('.week .wd').length),'has-event days:',await p.evaluate(()=>document.querySelectorAll('.week .wd.has').length));
await shot('week',true);
// pick the day with the birthday and add an event there
if(!(await p.evaluate(T3=>!!document.querySelector('.wd[data-id="'+T3+'"]'),T3))){await ck('[data-act="pweek"][data-id="7"]');}
await p.evaluate(T3=>{const b=document.querySelector('.wd[data-id="'+T3+'"]');if(b)b.click();},T3);await p.waitForTimeout(300);
console.log('picked day shows birthday:',/Birthday party/.test(await txt()));
await p.evaluate(T3=>document.querySelector('[data-act="ev-new"][data-date="'+T3+'"]').click(),T3);await p.waitForTimeout(300);
console.log('event form date:',await p.evaluate(()=>document.querySelector('[data-form=event] input[name=date]').value),'== T3',T3);
await p.fill('#e-title','Gym with Tom');await p.evaluate(()=>document.querySelector('[data-form=event]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(400);
console.log('after save still on week tab:',await p.evaluate(()=>document.querySelector('[data-act="hgoal"][aria-pressed="true"]').dataset.id),'gym listed:',/Gym with Tom/.test(await txt()));
// next week arrow
await ck('[data-act="pweek"][data-id="7"]');console.log('week moved, strip first day:',await p.evaluate(()=>document.querySelector('.week .wd').dataset.id));
// Month tab
await ck('[data-act="hgoal"][data-id="monthly"]');t=await txt();
console.log('MONTH: cal cells:',await p.evaluate(()=>document.querySelectorAll('.cal .md').length),'monthly goals section:',/Save|goal/i.test(t));
await shot('month',true);
await ck('[data-act="pmonth"][data-id="1"]');console.log('month moved to:',await p.evaluate(()=>document.querySelector('.cal .md').dataset.id.slice(0,7)));
// Year tab and jump to a month
await ck('[data-act="hgoal"][data-id="yearly"]');console.log('YEAR: months:',await p.evaluate(()=>document.querySelectorAll('.mgrid .mo').length));await shot('year',true);
await p.evaluate(()=>document.querySelectorAll('.mgrid .mo')[5].click());await p.waitForTimeout(300);
console.log('pgoto -> tab:',await p.evaluate(()=>document.querySelector('[data-act="hgoal"][aria-pressed="true"]').dataset.id),'month:',await p.evaluate(()=>document.querySelector('.cal .md').dataset.id.slice(0,7)));
// Quests tab: no old quests and no projects there any more
await ck('.nb[data-id="plan"]');console.log('QUESTS: title:',await p.evaluate(()=>document.querySelector('.phead h2').textContent),'| old things left:',/project|old quest/i.test(await txt()),await p.evaluate(()=>document.querySelectorAll('.aq-old,[data-act=qtab]').length));
await shot('quests',true);
// More > Tools: Old quests only while there are any
const tools=async()=>{await ck('.nb[data-id="more"]');await ck('.mrow[data-id="tools"]');};const rows=()=>p.evaluate(()=>[...document.querySelectorAll('.mrow')].map(x=>x.dataset.id).join());
await p.evaluate(()=>{state.quests=state.quests.filter(q=>CAD[q.kind]);commit();});await tools();console.log('tools:',await rows());
await p.evaluate(()=>{state.quests.push(mk('main','Finish the course','mind',2),mk('side','Fix the bike','craft',1));commit();});await tools();console.log('tools with old quests:',await rows(),'|',await p.evaluate(()=>document.querySelector('.mrow[data-id=oldq] .small').textContent));
await ck('.mrow[data-id="oldq"]');console.log('old quests page:',await p.evaluate(()=>[...document.querySelectorAll('.qc-t')].map(x=>x.textContent).join()),'| tabs',await p.evaluate(()=>document.querySelectorAll('.sg').length),'| new button',await p.evaluate(()=>!!document.querySelector('[data-act=new]')));
const card=()=>p.evaluate(()=>{const c=[...document.querySelectorAll('.qc')].find(x=>/Finish the course/.test(x.innerText));return c.innerText.replace(/\s+/g,' ').trim()+' | claim '+!!c.querySelector('[data-act=claim]');});
const head=()=>p.evaluate(()=>[...document.querySelectorAll('.qc-h')].find(x=>/Finish the course/.test(x.textContent)).click());await head();await p.waitForTimeout(200);
// steps go in one after the other, and closed it shows only the next one
await p.click('[data-form=addsub] input');for(const s of ['Pick a course','Do week 1']){await p.keyboard.type(s);await p.keyboard.press('Enter');await p.waitForTimeout(200);}
await ck('[data-act="edit"]');await p.fill('#f-title','Finish the course now');await p.evaluate(()=>document.querySelector('[data-form=quest]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(300);console.log('edited:',await p.evaluate(()=>ui.tab+'/'+ui.sub+' '+!document.querySelector('[data-form=quest]')+' '+/course now/.test(document.querySelector('#app').innerText)));
await p.evaluate(()=>{state.quests.find(q=>/course now/.test(q.title)).title='Finish the course';render();});
await head();console.log('closed quest:',await card());
const tick=()=>p.evaluate(()=>[...document.querySelectorAll('.qc')].find(x=>/Finish the course/.test(x.innerText)).querySelector('input[data-act=sub]').click());
await tick();await p.waitForTimeout(200);console.log('after a tick:',await card());await tick();await p.waitForTimeout(200);console.log('all ticked:',await card());
await ck('[data-act="go"][data-id=""]');console.log('old quests back:',await p.evaluate(()=>ui.tab+'/'+ui.sub));
// Projects, from Tools
await ck('.mrow[data-id="projects"]');t=await txt();console.log('PROJECTS: back bar:',/‹ Back/.test(t),'new btn:',await p.evaluate(()=>!!document.querySelector('[data-act="pj-new"]')),'tabs:',await p.evaluate(()=>document.querySelectorAll('.sg').length));
await ck('[data-act="pj-new"]');await p.fill('form[data-form=pjnew] input[name=title]','Build Questlog');
await p.evaluate(()=>document.querySelector('form[data-form=pjnew]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(400);
t=await txt();console.log('project created & shown:',/Build Questlog/i.test(t));
await shot('project_detail',true);
await ck('[data-act="pj-back"]');console.log('back to list:',await p.evaluate(()=>!!document.querySelector('[data-act="pj-new"]')));await shot('projects',true);
await ck('[data-act="go"][data-id=""]');console.log('projects back:',await p.evaluate(()=>ui.tab+'/'+ui.sub+' '+document.querySelector('.mrow[data-id=projects] .small').textContent));
// a link from another page opens it too, and Back returns there
await ck('.nb[data-id="home"]');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='go';b.dataset.id='projects';document.body.appendChild(b);b.click();b.remove();});await p.waitForTimeout(300);
console.log('go projects ->',await p.evaluate(()=>ui.tab+'/'+ui.sub));await ck('[data-act="go"][data-id=""]');console.log('and back ->',await p.evaluate(()=>ui.tab));
// + Event from a non-home page goes Home
await ck('.nb[data-id="hero"]');await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ev-new';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
console.log('ev-new from hero ->',await p.evaluate(()=>document.querySelector('.nb[aria-current]').dataset.id),'form:',await p.evaluate(()=>!!document.querySelector('[data-form=event]')));
console.log('errors',errs);await b.close();})();
