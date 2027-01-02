const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Perfect months do not follow the calendar, forgive one missed week and add up to a perfect year. One monthly chest per calendar month.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:1.5})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.clock.setFixedTime(new Date('2027-01-10T20:00:00'));await p.goto(APP);await p.waitForTimeout(1200);await p.addStyleTag({content:'#celeb,.celeb,#lvup,#cbub{display:none!important}'});
const E=(f,a)=>p.evaluate(f,a);
// s: one letter per week from Monday 2027-01-18 (x perfect, . missed); the clock stands on the Sunday of the last one
const run=(s,lock=1)=>{const d=new Date('2027-01-18T20:00:00');d.setDate(d.getDate()+7*s.length-1);return p.clock.setFixedTime(d).then(()=>E(([s,lock])=>{showLevelUp=function(){};state.onb=1;state.tourDone=1;state.history={};state.perfFix={};state.mused={};state.yused={};state.mchests={};state.quests=[{id:'d1',kind:'daily',title:'Read',stat:'mind',effort:1,streak:0}].concat(lock?[{id:'m1',kind:'monthly',title:'3 perfect weeks',stat:'mind',effort:2,streak:0,lock:1},{id:'y1',kind:'yearly',title:'Perfect year',stat:'mind',effort:2,streak:0,lock:1}]:[]);
  [...s].forEach((c,i)=>{for(let k=0;k<(c==='x'?5:1);k++)state.perfFix[FEAT.addDays('2027-01-18',i*7+k)]=1;});ui.modal=null;ui.tab='home';ui.hGoal='monthly';commit();const r=perfRun();return r.m.length+' months, '+r.n+' weeks';},[s,lock]));};
console.log('starts in week three:',await run('xxx'));
console.log('five, a miss, two more:',await run('xxxxx.xx'));
console.log('one miss forgiven:',await run('xx.x'));
console.log('two misses start again:',await run('xx..x'));
console.log('earned ones stay:',await run('xxx......'));
console.log('warned after a miss:',await run('xx..'.slice(0,3)+'.'),'|',await run('xx.'),'|',await E(()=>document.querySelector('.pm-l').innerText));
const d=new Date('2027-02-09T10:00:00');await run('xx.');await p.clock.setFixedTime(d);console.log('during the next week:',await E(()=>{commit();return document.querySelector('.pm-l').innerText;}));
// one chest per calendar month, the rest waits
const ch=()=>E(()=>{const k=today().slice(0,7),m=monthChest(k);return (m.tick?'tick ':'')+(m.eligible?'chest ':'')+(lockOn(byId('m1'))?'locked':'open')+' free '+monthsFree();});
console.log('seven good weeks:',await run('xxxxxxx'),'|',await ch());
await E(()=>toggleRec('m1'));console.log('ticked:',await ch());
await E(()=>{openMonthChest(today().slice(0,7));ui.modal=null;commit();});console.log('opened:',await ch(),'|',await E(()=>document.querySelector('.pm-l').innerText));
await p.clock.setFixedTime(new Date('2027-04-02T10:00:00'));await E(()=>commit());console.log('next month:',await ch());
await E(()=>toggleRec('m1'));await p.clock.setFixedTime(new Date('2027-05-03T10:00:00'));await E(()=>commit());console.log('not opened, a month later:',await ch(),'| still there',await E(()=>chestList().filter(x=>x.act==='open-mchest').map(x=>x.id).join()));
await E(()=>{openMonthChest('2027-04');ui.modal=null;commit();});console.log('all used:',await ch(),await E(()=>chestList().some(x=>x.act==='open-mchest')));
console.log('without a goal:',await run('xxx',0),await E(()=>chestList().filter(x=>x.act==='open-mchest').map(x=>x.sub).join()));
// a year: 12 months, also over New Year
console.log('35 weeks:',await run('x'.repeat(35)),await E(()=>lockOn(byId('y1'))+' '+yearNow()));
console.log('over New Year with misses:',await run('xxx.'.repeat(12)+'...'),await E(()=>today()+' '+lockOn(byId('y1'))+' '+yearNow()));
await E(()=>toggleRec('y1'));await p.clock.setFixedTime(new Date('2028-01-10T10:00:00'));await E(()=>commit());console.log('used once:',await E(()=>lockOn(byId('y1'))+' '+yearNow()+' years '+streaks().pyear.best+' months '+streaks().pmonth.best));
console.log('saved:',await E(()=>{const s=normalize(JSON.parse(JSON.stringify(state)));return Object.keys(s.yused).join()+' | old save '+JSON.stringify((()=>{const o=JSON.parse(JSON.stringify(state));delete o.mused;delete o.yused;o.quests.forEach(q=>{if(q.kind==='monthly')q.lastDone='2027-12';});return normalize(o).mused;})());}));
await run('xx.x');await E(()=>{ui.info={lkm1:1,lky1:1};ui.hGoal='monthly';commit();});await p.waitForTimeout(300);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-m.png'});await E(()=>{ui.hGoal='yearly';commit();});await p.waitForTimeout(300);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-y.png'});
console.log('errors',JSON.stringify(errs));await b.close();})();
