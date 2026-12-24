const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The guiding card on the Quests page (road.js, app-road.js): learns what somebody likes, grows proven habits, eases the ones that slip, and always has a next step.
const {chromium}=require('playwright');const SHOTS=process.env.SHOTS||'';
(async()=>{const b=await chromium.launch(),errs=[];const c=await b.newContext({viewport:{width:400,height:858},isMobile:true,hasTouch:true,deviceScaleFactor:SHOTS?1.5:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('ql-skip-intro','1'));await p.goto(APP);await p.waitForTimeout(900);
const ev=(f,a)=>p.evaluate(f,a),card=()=>window.card(),shot=async n=>{if(SHOTS){await ev(()=>{CEL.q=[];document.querySelectorAll('#lvup,.cel,#toast').forEach(e=>e.id==='toast'?e.className='toast':e.remove());});await p.waitForTimeout(350);await p.screenshot({path:SHOTS+'/road-'+n+'.png'});}};
/* o.h = [title, stat, days it exists, share of days done, extra]; the days are spread evenly */
await ev(()=>{window.who=(o)=>{const t=today(),add=FEAT.addDays;state.onb=1;state.tourDone=1;state.tickHint=0;state.road=undefined;state.adv={};state.activity=[];state.quests=[];state.mastered=[];state.journal=[];state.history={};state.dismissedSuggestions=[];state.acceptedSuggestions=[];state.onbAnswers={area:[]};state.stats={body:100,mind:100,craft:100,career:100,spirit:100};state.xp=BOSS.cumXp(o.lv||10);
  (o.h||[]).forEach(([title,stat,age,r,x])=>{const q=Object.assign(mk('daily',title,stat,1),x||{});q.created=Date.now()-(age-1)*864e5;for(let i=age-1;i>=(o.gap||1);i--)if(Math.floor((i+1)*r)>Math.floor(i*r)&&FEAT.onDay(q,add(t,-i))){state.activity.push({d:add(t,-i),t:1,k:'habit',key:'q'+q.id,title,xp:5,m:1,st:stat,c:'daily'});q.lastDone=add(t,-i);}state.quests.push(q);});
  Object.assign(state,o.s||{});RD.k='';ui.modal=null;ui.tab='more';ui.qtab='quest';ui.sub='compass';ui.form=null;ui.seenLv=lvl();commit();ui.modal=null;render();window.scrollTo(0,0);};
 window.card=()=>{const e=document.querySelector('.rdc');return e.dataset.k+': '+e.querySelector('.rd-t').innerText.replace(/\s+/g,' ').trim()+' ['+[...e.querySelectorAll('.rd-b button')].map(x=>x.textContent).join('/')+']';};});
const tap=s=>ev(s=>document.querySelector(s).click(),s);
console.log('grow:',await ev(()=>['Read 10 pages','Reach 8,000 steps','Lees 10 bladzijdes','Focus block: 25 min','Bed at 22:30','Drink 2 litres of water','Gym','Fast 16 hours','Eat 500 calories less'].map(t=>ROAD.grow(t,1)||'-').join(' | ')));
/* somebody new */
await ev(()=>who({lv:1}));console.log('empty:',(await ev(card)).split(':')[0],'| button',await ev(()=>!!document.querySelector('[data-act=rd-yes]')));await tap('[data-act=rd-yes]');console.log('added:',await ev(()=>state.quests.length+' '+state.quests[0].kind));
/* a reader who keeps it up */
const reader={lv:12,h:[['Read 10 pages','mind',40,.97],['Read about chess openings','mind',30,.5],['Drink water','body',40,.9]]};
await ev(o=>who(o),reader);console.log('ready:',await ev(card));await shot('grow');
console.log('likes:',await ev(()=>roadNow().likes.list.slice(0,3).map(x=>x.tag).join()),'| quests:',await ev(()=>advSug(3).map(x=>x.b.id+' ('+x.why+')').join(', ')));
await tap('[data-act=rd-yes]');console.log('stepped:',await ev(()=>{const q=state.quests[0];return q.title+' streak kept '+(q.lastDone!==null)+' up '+state.road.up+' then '+roadNow().step.k;}));
await ev(o=>who(o),reader);await tap('[data-act=rd-no]');console.log('not yet:',await ev(()=>roadNow().step.k!=='grow'||roadNow().step.q.title!=='Read 10 pages'));
await ev(o=>{who(o);ui.tab='home';ui.sub=null;render();},reader);console.log('home:',await ev(()=>card()+' road '+!!document.querySelector('.rd-l')));await ev(()=>{ui.tab='plan';render();});console.log('quests page:',await ev(()=>document.querySelectorAll('.rdc').length));
/* too much, too soon */
await ev(()=>who({lv:9,h:[['Run 5 km','body',25,.2],['Make the bed','mind',10,.8],['Journal for one line','mind',9,.8]]}));console.log('slips:',await ev(card));await shot('small');await tap('[data-act=rd-yes]');console.log('smaller:',await ev(()=>state.quests[0].title+' up '+state.road.up));
/* motivation gone */
await ev(()=>who({lv:20,gap:8,h:[['Play guitar','craft',30,.95],['Stretch 5 min','body',30,.8],['Plan my day','career',30,.6]]}));console.log('quiet:',await ev(card));await shot('low');await tap('[data-act=rd-yes]');console.log('goes home:',await ev(()=>ui.tab+' '+!!document.querySelector('.rd-hi')));
/* likes follow the person, not the weakest skill; a finished quest opens the harder one */
const kinds={run:[['Go for a run','body',30,.6],['Stretch my legs','body',30,.5],['Drink water','body',9,.5]],art:[['Sketch something','craft',30,.6],['Draw one face','craft',30,.5],['Call mom','spirit',9,.5]],faith:[['Pray in the morning','spirit',30,.6],['Read the Bible','spirit',30,.6],['Family dinner','spirit',20,.5]],work:[['Work on my portfolio','career',30,.6],['Learn Python','craft',30,.6],['Save money','career',20,.5]]};
for(const k in kinds){await ev(h=>who({lv:14,h}),kinds[k]);console.log(k+':',await ev(()=>advSug(3).map(x=>x.b.id).join()));}
await ev(()=>who({lv:30,h:[['Go for a run','body',40,.6]],s:{adv:{done:[{id:'a',bp:'run5',t:'Run 5 km',a:'body',win:'5K Runner',st:FEAT.addDays(today(),-80),end:FEAT.addDays(today(),-9),n:30,ch:4,w:10}]}}}));console.log('part two:',await ev(()=>advSug(3)[0].b.id+' '+advSug(3)[0].why));
console.log('remembers what was deleted:',await ev(()=>{state.quests=[];state.adv={};RD.k='';return roadNow().likes.w('running')>0;}));
/* always an idea when he asks */
await ev(()=>who({lv:12,h:[['Read 10 pages','mind',6,.9],['Drink water','body',6,.9],['Pray','spirit',6,.9]],s:{road:{s:2}}}));console.log('calm:',await ev(card));await shot('calm');await tap('[data-act=rd-no]');console.log('asked:',(await ev(card)));await shot('idea');
/* the road */
await ev(o=>who(o),reader);await tap('[data-act=rd-open]');await p.waitForTimeout(300);console.log('road:',await ev(()=>document.querySelectorAll('.rd-r li').length+' shown, now '+document.querySelector('.rd-r .rd-now b').textContent+' | chips '+document.querySelectorAll('.rd-c button').length+' | wide '+(document.documentElement.scrollWidth<=innerWidth)));await shot('sheet');
await tap('.rd-c [data-id=reading]');console.log('not my thing:',await ev(()=>roadNow().likes.w('reading')+' '+advSug(3).some(x=>/book/.test(x.b.id)&&/Fits/.test(x.why))));
await ev(()=>who({lv:9,h:[['Read 10 pages','mind',20,.5],['Walk','body',20,.6],['Pray','spirit',20,.6]]}));const ch=await ev(()=>{state.road.s=0;RD.k='';render();return card();});console.log('chest:',ch);await shot('chest');await tap('[data-act=rd-yes]');console.log('opened:',await ev(()=>{const m=ui.modal;const o=m.type+' '+m.ids.length+' s'+state.road.s;ui.modal=null;render();return o+' next '+roadNow().step.k;}));
/* a year with somebody who does most things: never empty, never two changes close together, nothing grows forever */
console.log('year:',await ev(()=>{who({lv:1});const real=Date.now,T0=real();let day=0,last=-99,close=0,empty=0,kinds={},R=mulberry(7);function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const D=Date;class F extends D{constructor(...a){a.length?super(...a):super(T0+day*864e5);}static now(){return T0+day*864e5;}}window.Date=F;const hs=[];
  for(day=0;day<365;day++){const off=day%90>70&&day%90<80;state.updatedAt=0;state.xp=BOSS.cumXp(1+Math.floor(day/365*70));RD.k='';let v=roadNow(),s=v.step;kinds[s.k]=(kinds[s.k]||0)+1;if(!s.k)empty++;if(!off&&R()<.7&&/grow|small|idea|chest/.test(s.k)){if(s.k!=='chest'){if(day-last<5&&s.k!=='idea')close++;last=day;}
      if(s.k==='grow'||s.k==='small')roadChange(s.q,s.to,s.k==='grow'?1:-1);else if(s.k==='chest')state.road.s++;else{const n=mk('daily',s.s.title,s.s.stat,s.s.effort);state.quests.push(n);state=SUGGEST.accept(state,s.s.id);roadSt().at=today();}}
    if(s.k==='mark'&&s.m.act==='anchor')state.quests[0].anchor='After lunch';if(day%60===59)state.adv.done=(state.adv.done||[]).concat({id:'d'+day,bp:day%120===59?'':'book1',t:'Quest',a:'mind',w:8,st:today(),end:today(),n:9,ch:2});if(day%20===3)state.journal.push({id:day,date:today(),text:'x',mood:3,tags:[]});if(!off)state.quests.forEach((q,i)=>{if(FEAT.onDay(q,today())&&R()<(i%4===3?.45:.92)){state.activity.push({d:today(),t:1,k:'habit',key:'q'+q.id,title:q.title,xp:5,m:1,st:q.stat,c:'daily'});q.lastDone=today();}});{const n=state.quests.length,k=state.activity.filter(e=>e.d===today()&&e.k==='habit').length;if(n)state.history[today()]={dailiesTotal:Math.max(3,n),dailiesDone:n<3?0:k};}}
  const out='empty '+empty+' close '+close+' habits '+(state.quests.length<=9)+' grown '+(state.road.up>=8)+' stretch '+state.road.s;window.yearLog=JSON.stringify(kinds)+' '+state.quests.map(q=>q.title+(restricted(q)?' x'+q.days.length:'')).join(' | ');window.Date=D;return out;}));
if(SHOTS)console.log(await ev(()=>yearLog));
console.log('broken:',await ev(()=>{return [5,'x',[],{s:99,z:5,no:'a',up:'q'}].map(r=>{state.road=r;RD.k='';return roadNow().step.k?1:0;}).join('');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
