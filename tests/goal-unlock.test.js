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
await p.click('.sg2[data-id=monthly]');await p.waitForTimeout(300);console.log('month tab:',await marks(),'|',await E(()=>/Tick off a goal to unlock it/.test(document.querySelector('.card.today').innerText)));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-1.png'});
await p.click('.check[data-id=m1]');await p.waitForTimeout(400);console.log('ticked:',await marks(),'|',await ch(),'| toast',await E(()=>/monthly chest is unlocked/.test(document.body.innerText)));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-3.png'});
await E(()=>{toggleRec('m1');});console.log('untick:',await ch());
await E(()=>{toggleRec('m1');openMonthChest('2027-03');ui.modal=null;commit();});console.log('opened once:',await ch());
await p.clock.setFixedTime(new Date('2027-04-02T10:00:00'));await E(()=>{delete state.mchests['2027-03'];ui.modal=null;commit();});console.log('new month:',await marks(),'| earned one not lost:',await E(()=>monthChest('2027-03').eligible));
await p.clock.setFixedTime(new Date('2027-03-20T10:00:00'));await E(()=>{state.mchests={};state.quests=state.quests.filter(q=>q.kind!=='monthly');commit();});console.log('no monthly goal:',await ch());
await E(()=>{state.quests.push({id:'w1',kind:'weekly',title:'Clean',stat:'body',effort:1,streak:0,lock:1});ui.hGoal='daily';commit();});console.log('weekly too:',await marks());
console.log('errors',JSON.stringify(errs));await b.close();})();
