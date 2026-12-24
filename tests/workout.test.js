// More > Tools > Workouts: plan a week, log sets, finish, and the XP that goes with it (once a day, never twice for the same training).
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
await c.addInitScript(()=>{const D=Date,off=new D(2026,11,24,12,0,0).getTime()-D.now();class F extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off);}static now(){return D.now()+off;}}window.Date=F;});
const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(900);
const ev=(f,a)=>p.evaluate(f,a),ck=async s=>{await ev(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await p.waitForTimeout(60);};
const quiet=()=>ev(()=>{showLevelUp=function(){};celebrate=function(){};streakCheck=function(){};});
await quiet();await ev(()=>{state.onb=1;state.tourDone=1;state.quests=[mk('daily','Read','mind',1)];state.xp=BOSS.cumXp(12);commit();});
console.log('not there before the page is opened:',await ev(()=>!('wo' in state)&&!('wo' in normalize(state))));
const open=async()=>{await ck('.nb[data-id=more]');await ck('.mrow[data-id=tools]');await ck('.mrow[data-id=workouts]');};
await open();console.log('first look:',await ev(()=>document.querySelectorAll('.wo-p').length),'workouts | start button',await ev(()=>!!document.querySelector('.wo-go')));
await ck('[data-act=wo-day][data-id="4"]');await ck('[data-act=wo-dp][data-id=push]');await ck('.btn[data-act=close]');
console.log('planned:',await ev(()=>document.querySelector('.wo-go').innerText+' | day '+document.querySelector('.wo-d.td em').textContent));
await ck('.wo-go .btn');await ck('[data-act=wo-tick]');console.log('first time: weight empty stops the tick:',await ev(()=>!state.wo.c.x[0].s[0][2]&&document.activeElement.id==='wo-w-0-0'));
const type=async(id,t)=>{await p.fill('#'+id,t);await ev(()=>document.activeElement.blur());};
const val=id=>ev(id=>document.getElementById(id).value,id),tick=(x,s)=>ck(`[data-act=wo-tick][data-x="${x}"][data-s="${s}"]`);
await type('wo-w-0-0','62,5');console.log('comma:',await val('wo-w-0-0'),'| carried on:',(await tick(0,0),await val('wo-w-0-1')),await val('wo-w-0-2'));
await type('wo-w-0-1','60.25');console.log('point:',await val('wo-w-0-1'));await p.focus('#wo-w-0-1');await ck('[data-act=wo-st][data-f=w][data-s="2.5"]');await ck('[data-act=wo-st][data-f=r][data-s="1"]');console.log('buttons:',await val('wo-w-0-1'),await val('wo-r-0-1'));await tick(0,1);
await ck('.nb[data-id=home]');console.log('bar on home:',await ev(()=>document.querySelector('.wo-bar').innerText.replace(/\s+/g,' ').trim()));
await p.reload();await p.waitForTimeout(900);await quiet();await ck('.wo-bar');console.log('after reload:',await ev(()=>{const c=state.wo.c;return c.n+' '+woTicks(c)[0]+' ticked '+c.x[0].s[1].slice(0,2).join('x');}));
// finishing
await tick(0,0);await tick(0,1);await ck('[data-act=wo-fin]');console.log('empty finish refused:',await ev(()=>!!state.wo.c&&!ui.modal));await tick(0,0);await tick(0,1);await tick(0,2);await type('wo-w-1-0','40');await tick(1,0);
const X=()=>ev(()=>({xp:state.xp,body:state.stats.body,n:state.activity.length,g:state.gold}));let a=await X();
await ck('[data-act=wo-fin]');console.log('asks about unticked:',await ev(()=>/11 sets are not ticked/.test(document.querySelector('.bsheet').innerText)));await ck('[data-act=wo-end]');let z=await X();const line=()=>ev(()=>document.querySelector('.wo-xp').innerText);
console.log('done:',await ev(()=>woSets(state.wo.h[0])),'sets | Body xp up',z.body>a.body&&z.g>a.g,'| xp line',await line());console.log('log:',await ev(()=>{const e=state.activity[state.activity.length-1];return e.k+' '+e.title;}));await ck('[data-act=close]');
const quick=async(w,n,fin)=>{await ev(([w,n])=>{woStart('push');const c=state.wo.c;for(let i=0;i<n;i++){const s=c.x[i<3?0:1].s[i%3];s[0]=w;s[1]=8;s[2]=1;}render();},[w,n]);if(fin!==false){await ck('[data-act=wo-fin]');if(fin)return;await ck('[data-act=wo-end][data-id=""]');}};
a=await X();await quick(50,4);z=await X();console.log('second one, same day: paid',z.xp>a.xp,'|',await line());await ck('[data-act=close]');
await ev(()=>{ui.wt='hist';render();});a=await X();await ck('.wo-p:last-child [data-act=wo-past]');await ck('[data-act=wo-ask]');await ck('[data-act=wo-pdel]');z=await X();console.log('delete the paid one: xp back',z.xp<a.xp&&z.body<a.body&&z.g<a.g&&z.n===a.n-1);
a=await X();await ev(()=>{state.wo.h=[];});await quick(62.5,4);z=await X();console.log('log it again: paid',z.xp>a.xp);await ck('[data-act=close]');
await ev(()=>{state.wo.h=[{id:'o',d:'2026-12-23',n:'Push',p:'push',m:40,x:[['Bench press',[62.5,8,62.75,9]]]}];state.wo.xd='';delete state.wo.pay;woStart('push');render();});console.log('last time filled in:',await ev(()=>state.wo.c.x[0].s.slice(0,2).map(s=>s.slice(0,2).join('x')).join(' ')));await ev(()=>{delete state.wo.c;});
// a habit for training
await ev(()=>{state.quests.push(Object.assign(mk('daily','Gym','body',2),{id:'gym'}));render();});a=await X();await quick(60,6,true);const off=await ev(()=>/Gym is on your list today/.test(document.querySelector('.bsheet').innerText));await ck('[data-act=wo-end][data-id=gym]');z=await X();
console.log('habit offered:',off,'| ticked',await ev(()=>isDone(byId('gym'))),'| paid once:',Math.abs((z.body-a.body)-await ev(()=>byId('gym').lastXp))<.01,'| workout paid:',await ev(()=>!!state.wo.pay));await ck('[data-act=close]');
await ev(()=>{state.wo.xd='';});a=await X();await quick(60,6);z=await X();console.log('habit first, then workout:',a.xp===z.xp,await line());await ck('[data-act=close]');
await ev(()=>{state.quests.pop();state.wo.xd='';});a=await X();await quick(60,2);z=await X();console.log('two sets give nothing:',a.xp===z.xp&&/from 3 sets/.test(await line()));await ck('[data-act=close]');
await quick(65,3);console.log('new best:',await ev(()=>document.querySelector('.wo-pl').innerText.replace(/\s+/g,' ').trim()));await ck('[data-act=close]');
console.log('old one compares with before:',await ev(()=>woLast('Bench press','o')===null&&woBest('Bench press','o')===null));
await ev(()=>{ui.wt='hist';render();});await ck('.wo-p [data-act=wo-past]');await type('wo-w-0-0','70');await p.fill('#wo-pd','2026-12-20');await ck('[data-act=wo-psave]');console.log('corrected:',await ev(()=>state.wo.h[0].x[0][1][0]+' '+state.wo.h[0].d));
// other kinds, order, swap, remove
await ev(()=>{woStart('home');woTo('log');});await tick(0,0);console.log('push-ups without weight:',await ev(()=>state.wo.c.x[0].s[0][2]===1),'| Plank:',await ev(()=>[...document.querySelectorAll('.wo-x')].pop().querySelectorAll('.wo-th span')[2].textContent));
await ck('.wo-xh');await ck('[data-act=wo-dn]');const ord=await ev(()=>['Push-ups','Bodyweight squat'].map(n=>state.wo.c.x.findIndex(x=>x.n===n)).join());
await ck('.wo-xh');await ck('[data-act=wo-sw]');await ck('[data-act=wo-pk][data-n=Dips]');const sw=await ev(()=>state.wo.c.x[0].n);await ck('.wo-xh');const n0=await ev(()=>state.wo.c.x.length);await ck('[data-act=wo-rx]');console.log('order:',ord,'| swapped:',sw,'| removed:',n0-await ev(()=>state.wo.c.x.length));
await ev(()=>{delete state.wo.c;state.wo.u='lb';woStart('push');state.wo.c.x[0].s[0][0]=62.5;woTo('log');});const lb=await val('wo-w-0-0');await p.focus('#wo-w-0-0');await ev(()=>document.activeElement.blur());console.log('lb:',lb,'-> kept',await ev(()=>state.wo.c.x[0].s[0][0]));
await ck('[data-act=wo-ask]');await ck('[data-act=wo-drop]');const gone=await ev(()=>!state.wo.c&&ui.wv==='home');await ev(()=>{state.wo.u='kg';});
// an own workout, with an own exercise
await ck('[data-act=wo-new]');await type('wo-nm','Sunday lift');await ck('[data-act=wo-wd][data-id="0"]');await ck('[data-act=wo-pick]');await p.fill('#wo-q','cable fl');await ck('[data-act=wo-pk][data-n="Cable fly"]');await p.fill('#wo-q','Sled push');await ck('[data-own]');await ck('[data-act=wo-pok]');await ck('[data-act=wo-home].pri');
console.log('own:',await ev(()=>{const x=state.wo.p[state.wo.p.length-1];return x.n+' | '+x.x.map(e=>e[0])+' | '+x.d;}));
await ck('.wo-gear');await ck('[data-act=wo-g][data-s="1"]');await ck('.btn[data-act=close]');console.log('goal:',await ev(()=>state.wo.g),'|',await ev(()=>{const w=state.wo;w.h=w.h.slice(0,1).concat([1,2,3,4].map(i=>({id:'g'+i,d:'2026-12-2'+i,n:'Push',p:'push',m:40,x:[['Bench press',[60+i,8]]]})));render();return document.querySelector('.wo-goal b').textContent;}));
await ck('[data-act=wo-tab][data-id=prog]');await ck('[data-act=wo-ex]');console.log('line:',await ev(()=>!!document.querySelector('.bsheet polyline')));await ck('[data-act=close]');
console.log('normalize same twice:',await ev(()=>{const n=normalize(state);return JSON.stringify(n.wo)===JSON.stringify(normalize(n).wo)&&JSON.stringify(n.wo)===JSON.stringify(state.wo);}),'| broken:',await ev(()=>{const s=JSON.parse(JSON.stringify(state));s.wo={u:'stone',g:'x',p:[null,{id:'a',n:'A',d:[9,1],x:[['Squat','x',-1],5]}],h:[{id:'h',d:'2026-12-01',x:[['Squat',[1,2,3]]]},{id:'h',d:'bad'},7],c:{x:4},b:[]};const w=normalize(s).wo;return [w.p.length,w.h.length,w.u,w.g].join(' ');}),
 '| cap',await ev(()=>{const s=JSON.parse(JSON.stringify(state));s.wo.h=[];for(let i=0;i<450;i++)s.wo.h.push({id:'c'+i,d:FEAT.addDays('2025-01-01',i),n:'Push',p:'push',m:50,x:['Bench press','Overhead press','Incline dumbbell press','Lateral raise','Triceps pushdown'].map(n=>[n,[i?60:200,8,60,8,60,8]])});const w=normalize(s).wo;return w.h.length+' best kept '+(w.b['Bench press'][0]===200)+' | size KB '+Math.round(JSON.stringify(w).length/1024);}));
console.log('cancel:',gone);
console.log('online copy:',await ev(async()=>{woStart('push');const x=JSON.stringify(state.wo),h=clHash(),o=await clUnpack(JSON.parse(JSON.stringify(await clPack(clWire(state)))));state=normalize(o);const same=JSON.stringify(state.wo)===x&&clHash()===h;delete state.wo.c;return same;}));
// nothing sticks out and everything is big enough to hit, on a small phone and in every style
const bad=[],small={};for(const ui_ of ['classic','arcade','bloom','pixelrpg','blocky','console'])for(const v of ['home','hist','prog','log','edit','past']){const r=await ev(([u,v])=>{state.ui=u;applyTheme();ui.modal=null;ui.woEd='push';ui.wt=v==='hist'||v==='prog'?v:'plan';if(v==='log'&&!state.wo.c)woStart('full');if(v==='past')ui.woPast={id:'g1',d:'2026-12-21',n:'Push',x:[{n:'Bench press',s:[[102.5,12,1]]}]};woTo(v==='hist'||v==='prog'?'home':v);if(v==='home')delete state.wo.c;
  return [document.documentElement.scrollWidth,[...document.querySelectorAll('#app button,#app input')].filter(e=>/wo-/.test((e.dataset.act||'')+e.id)&&(e.getBoundingClientRect().height<43.5||e.getBoundingClientRect().width<38)).map(e=>(e.dataset.act||e.id)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height))];},[ui_,v]);if(r[0]>360)bad.push(ui_+' '+v+' '+r[0]);r[1].forEach(x=>small[ui_+' '+x]=1);}
console.log('too wide:',bad.join(', ')||'none');console.log('small targets:',Object.keys(small).join(', ')||'none');
console.log('cached:',/app-workout\.js/.test(require('fs').readFileSync(require('path').resolve(__dirname,'..','sw.js'),'utf8')));
console.log('errors',JSON.stringify(errs));await b.close();})().catch(e=>{console.log(e);process.exit(1);});
