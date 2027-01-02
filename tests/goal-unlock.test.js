const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// A locked monthly goal that opens gets a "!" (Home, the Month tab, the goal). Ticking it unlocks the monthly chest.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:1.5})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.clock.setFixedTime(new Date('2027-03-20T10:00:00'));await p.goto(APP);await p.waitForTimeout(1200);await p.addStyleTag({content:'#celeb,.celeb,#lvup,#cbub{display:none!important}'});
const E=(f,a)=>p.evaluate(f,a),marks=()=>E(()=>[...document.querySelectorAll('#app .nwb')].map(x=>{const e=x.parentElement;return e.classList.contains('nb')?'nav-'+e.dataset.id:e.classList.contains('sg2')?'tab-'+e.dataset.id:e.classList.contains('qt')?'goal '+e.textContent:'';}).filter(x=>/home|tab|goal/.test(x)).join()||'none');
const weeks=n=>E(n=>{state.perfFix={};['2027-03-01','2027-03-08','2027-03-15'].slice(0,n).forEach(m=>{for(let i=0;i<5;i++)state.perfFix[FEAT.addDays(m,i)]=1;});ui.modal=null;commit();},n);
await E(()=>{showLevelUp=function(){};state.onb=1;state.tourDone=1;state.quests=[{id:'d1',kind:'daily',title:'Read',stat:'mind',effort:1,streak:0},{id:'m1',kind:'monthly',title:'Save money',stat:'career',effort:2,streak:0,lock:1},{id:'m2',kind:'monthly',title:'No lock',stat:'mind',effort:1,streak:0}];ui.tab='home';ui.hGoal='daily';commit();});
const ch=()=>E(()=>{const m=monthChest('2027-03');return (m.eligible?'chest ready':'no chest')+' list '+chestList().some(x=>x.act==='open-mchest');});
await weeks(2);console.log('two weeks:',await marks(),'|',await ch());
if(process.env.SHOT){await p.click('.sg2[data-id=monthly]');await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+'-2.png'});await p.click('.sg2[data-id=daily]');}
await weeks(3);console.log('three weeks:',await marks(),'|',await ch());
await E(()=>{ui.tab='hero';render();});console.log('from another page:',await marks());await E(()=>{ui.tab='home';render();});
await p.click('.sg2[data-id=monthly]');await p.waitForTimeout(300);console.log('month tab:',await marks(),'|',await E(()=>/Tick off your goal to unlock the monthly chest/.test(document.querySelector('.card.today').innerText)));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-1.png'});
await p.click('.check[data-id=m1]');await p.waitForTimeout(400);console.log('ticked:',await marks(),'|',await ch(),'| toast',await E(()=>/monthly chest is unlocked/.test(document.body.innerText)));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-3.png'});
await E(()=>{toggleRec('m1');});console.log('untick:',await ch());
await E(()=>{toggleRec('m1');openMonthChest('2027-03');ui.modal=null;commit();});console.log('opened once:',await ch());
await p.clock.setFixedTime(new Date('2027-04-02T10:00:00'));await E(()=>{delete state.mchests['2027-03'];ui.modal=null;commit();});console.log('new month:',await marks(),'| earned one not lost:',await E(()=>monthChest('2027-03').eligible));
await p.clock.setFixedTime(new Date('2027-03-20T10:00:00'));await E(()=>{state.mchests={};state.quests=state.quests.filter(q=>q.kind!=='monthly');commit();});console.log('surprise for the rest:',await ch());
await E(()=>{state.quests.push({id:'m9',kind:'monthly',title:'Call mum',stat:'spirit',effort:1,streak:0});commit();});console.log('another goal is not asked for:',await ch());
await E(()=>{state.quests=state.quests.filter(q=>q.kind!=='monthly');state.perfFix={};state.mused={};state.mchests={};ui.tab='home';ui.hGoal='monthly';commit();});const mt=()=>E(()=>[...document.querySelectorAll('.card.today .qt')].map(x=>x.textContent).join()+' | line '+/Perfect month/.test(document.querySelector('.card.today').innerText)+' offer '+!!document.querySelector('.pw-g'));console.log('empty month:',await mt());if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-4.png'});
await p.click('.pw-g');await p.waitForTimeout(200);console.log('chosen:',await mt(),await E(()=>lockOn(state.quests.filter(q=>q.kind==='monthly')[0])));
console.log('old titles stay as they are:',await E(()=>{const o=JSON.parse(JSON.stringify(state));delete o.lockPerfect1;o.quests=[{id:'z',kind:'monthly',title:'Perfect month',stat:'mind',effort:1}];return !normalize(o).quests[0].lock;}));
await E(()=>{state.quests=state.quests.filter(q=>q.kind!=='monthly');});await weeks(3);
await E(()=>{state.quests.push({id:'w1',kind:'weekly',title:'Clean',stat:'body',effort:1,streak:0,lock:1});ui.hGoal='daily';commit();});console.log('weekly too:',await marks());
/* day one offers something for the week, day three the three perfect weeks. Both only offered, never set */
await E(()=>{SKIP_INTRO=false;state.perfFix={};s3Plan(['body','mind'],null);state.tour=0;state.s3a=1;ui.tab='home';ui.hGoal='daily';commit();});const off=()=>E(()=>[...document.querySelectorAll('.nx .btn')].map(e=>e.dataset.act).filter(a=>/goal/.test(a)).join()||'nothing'),has=()=>E(()=>wkHas()+' '+pwHas());
console.log('day one:',await has(),'offers',await off());
await p.waitForTimeout(6500);await E(()=>document.querySelector('.nx [data-act$=-goal]').click());await p.waitForTimeout(200);console.log('taken:',await has(),'offers',await off(),'|',await E(()=>document.getElementById('toast').textContent));
console.log('no moment attached:',await E(()=>state.quests.filter(q=>q.kind==='daily').every(q=>!q.anchor)&&!document.querySelector('.anc')),'| weekly:',await E(()=>state.quests.filter(q=>q.kind==='weekly').map(q=>q.title+' '+q.lock).join()));
await E(()=>{state.s3=FEAT.addDays(today(),-1);render();});const d2=await off();await E(()=>{state.s3=FEAT.addDays(today(),-2);render();});console.log('day two:',d2,'| day three:',await off());
await E(()=>document.querySelector('.nx [data-act$=-goal]').click());await p.waitForTimeout(200);console.log('taken too:',await has(),'offers',await off());
await E(()=>{state.quests=state.quests.filter(q=>q.kind!=='monthly');state.nx=null;commit();document.querySelector('.nx [data-act=nx-x][data-id=pw]').click();});console.log('closed for good:',await off());await E(()=>{state.s3=today();state.s3p=1;commit();});
for(const yes of [0,1]){await E(()=>{state.quests=state.quests.filter(q=>q.kind!=='weekly');commit();{const x=document.createElement('button');x.dataset.act='s3-tune';document.body.appendChild(x);x.click();x.remove();}ui.onbA={goal:['habits'],area:['body'],time:['am']};ui.onbStep=9;render();});if(yes)await p.click('.onbpw');await p.click('[data-act=onb-done]');await p.waitForTimeout(200);console.log('starter list, ticked '+yes+':',await has());await E(()=>{state.s3p=1;state.tickHint=0;commit();});}
console.log('errors',JSON.stringify(errs));await b.close();})();
