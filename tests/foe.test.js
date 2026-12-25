// The fight for a set piece: 700 health, at most 100 damage a day, a rule per set, undo, a missed day, putting aside, old Shadows.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.5}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(700);
const E=(f,a)=>p.evaluate(f,a);
await E(()=>{showLevelUp=celebrate=function(){};window.toast=toast=function(){};const A=FEAT.addDays;
 window.start=(set,n)=>{state=normalize({curve:2,xp:BOSS.cumXp(40),onb:1,tourDone:1,name:'T',lvGift:40,quests:[]});state.starter=null;state.xp=BOSS.cumXp(40);state.achievements={};FEAT.ACHIEVEMENTS.forEach(a=>state.achievements[a.id]=1);state.bossesDefeated=realmOrder(false).slice();state.bossPaid=state.bossesDefeated.slice();state.inventory=SETS.LIST.map(d=>({mythic:'m_'+d.id,il:20}));state.sets={on:2};
  const T=['Clean the kitchen','Gym','Read 10 pages','Journal','Walk 20 minutes'],S=['craft','body','mind','spirit','body'];for(let i=0;i<n;i++){const q=mk('daily',T[i],S[i],1);q.id='h'+i;q.created=Date.now()-40*864e5;state.quests.push(q);}
  ui.modal=null;ui.seenLv=lvl();commit();if(set)hStart(set,'duel');return hRuns()[0];};
 /* n days go by */
 window.wait=n=>{const sh=o=>{const h={};Object.keys(o||{}).forEach(k=>h[A(k,-n)]=o[k]);return h;};state.history=sh(state.history);state.activity.forEach(e=>{e.d=A(e.d,-n);e.t-=n*864e5;});(state.sets.a||[]).concat(state.sets.pk||[]).forEach(c=>{c.st=A(c.st,-n);if(c.t0)c.t0=A(c.t0,-n);if(c.off)c.off=A(c.off,-n);if(c.dm)c.dm=sh(c.dm);if(c.wk)c.wk.d=A(c.wk.d,-n);if(c.full)c.full=A(c.full,-n);});state.quests.forEach(q=>{if(q.lastDone)q.lastDone=A(q.lastDone,-n);q.undo=null;});commit();};
 window.tick=l=>l.forEach(i=>{const q=byId('h'+i);if(!isDone(q))toggleRec('h'+i);});window.N=()=>hNow(hRuns()[0]);window.all=n=>[...Array(n).keys()];});
console.log('names:',await E(()=>{const l=SETS.LIST.map(d=>hName(d.id,'duel'));return new Set(l).size+' different, Ronin: '+hName('wraith','duel');}));
console.log('a full day is always enough:',await E(()=>Object.keys(FOE).every(s=>[2,3,4,5].every(n=>{start(s,n);tick(all(n));return N().day===100;}))));
console.log('by difficulty:',await E(()=>{start('drake',5);[1,2,3,5,1].forEach((e,i)=>byId('h'+i).effort=e);hRuns()[0].wk={d:today(),id:'h4'};const v=foeHits(hRuns()[0]).map(x=>[x.q.effort,Math.round(x.dmg)]).sort((a,b)=>a[0]-b[0]).map(x=>x.join(':')).join(' '),n=state.quests.length;tick(all(5));return v+' | all '+N().day+' | no new habits '+(state.quests.length===n);}));
console.log('mixed, full day:',await E(()=>Object.keys(FOE).every(s=>{start(s,4);[5,3,1,1].forEach((e,i)=>byId('h'+i).effort=e);tick([0,1,2,3]);return N().day===100;})));
console.log('a week:',await E(()=>{start('drake',5);let d=0;while(!N().ok&&d<30){tick(all(5));d++;if(!N().ok)wait(1);}return d+' days '+N().n;}));
console.log('not faster:',await E(()=>{start('drake',5);tick(all(5));const a=N().n;commit();commit();return a+' '+N().n+' left '+N().hp;}));
console.log('undo:',await E(()=>{start('hydra',5);tick([1]);const a=N().day;tick([2]);const b=N().day;toggleRec('h2');const c=N().day;toggleRec('h1');return [a,b,c,N().day].join();}));
console.log('missed day:',await E(()=>{start('golem',5);tick(all(5));wait(1);wait(1);const a=N().n;tick([1]);const b=N().n;tick([2,3]);return a+' '+b+' '+N().n;}));
console.log('weak spot:',await E(()=>{const c=start('',5);for(let d=0;d<6;d++){tick(d%3?[1,2,3,4]:[0,1,2,3,4]);wait(1);}hStart('drake','duel');const m=hRuns()[0].wk.id;tick([0]);const o=N().day;tick([1]);return m+' '+o+' '+N().day+' stays '+hRuns()[0].wk.id;}));
console.log('comeback:',await E(()=>{start('critic',5);tick([1]);const a=N().day;state.history[today()]={dailiesDone:1,dailiesTotal:5};wait(1);tick([1]);return a+' then '+(N().day);}));
console.log('tide:',await E(()=>{start('sunk',5);const o=[];for(let d=0;d<7;d++){tick([1]);o.push(N().day);if(d<6)wait(1);}return o.join();}));
console.log('skills:',await E(()=>{const T=today,t0=T(),s=new Set();start('oldself',5);for(let d=0;d<8;d++){today=()=>FEAT.addDays(t0,d);s.add(foeMark(hRuns()[0],foeHabits()).s);}today=T;return s.size;}));
console.log('streak:',await E(()=>{start('snooze',5);byId('h1').streak=2;tick([1]);const a=N().day;byId('h2').streak=8;tick([2]);return a+' '+N().day;}));
console.log('aside:',await E(()=>{start('drake',5);tick(all(5));hStop('drake','duel');hStart('drake','duel');const a=N().n;wait(1);tick(all(5));return a+' '+N().n;}));
console.log('take it:',await E(()=>{start('drake',5);hRuns()[0].dm={'2026-01-01':600};tick(all(5));const k=N().ok;hClaim('drake','duel');return k+' '+hOwn('drake','duel')+' '+ui.modal.title;}));
console.log('old Shadow stays:',await E(()=>{start('',5);state.sets.a=[{s:'drake',w:'duel',st:today(),b:1,base:9,days:[1,1,1,1,1,2,2]}];commit();const c=hRuns()[0];return !!N().r+' '+N().n+' '+hName('drake','duel',c);}));
console.log('broken:',await E(()=>{start('drake',5);state.sets.a[0].dm='x';state.sets.a[0].wk=7;commit();return N().n===0;}));
/* a normal player: 4 of 5 a day, now and then a bad one */
console.log('days:',await E(()=>Object.keys(FOE).map(s=>{let sum=0,R=1;const rnd=()=>(R=(R*16807)%2147483647)/2147483647;for(let g=0;g<4;g++){start(s,5);let d=0;while(!N().ok&&d<40){d++;tick(all(5).filter(()=>rnd()<.8));state.history[today()]={dailiesDone:state.quests.filter(isDone).length,dailiesTotal:5};if(!N().ok)wait(1);}sum+=d;}return s+' '+(sum/4).toFixed(1);}).join(', ')));
for(const [s,t] of [['drake',[1]],['hydra',[1]],['golem',[0,1,2,3,4]]]){await E(([s,t])=>{start('',5);for(let d=0;d<6;d++){tick(d%3?[1,2,3,4]:[0,1,2,3,4]);wait(1);}hStart(s,'duel');for(let d=0;d<3;d++){tick([0,1,2,3]);wait(1);}tick(t);state.theme='dark';applyTheme();ui.modal=null;ui.tab='plan';ui.sub=null;ui.qOpen='set';render();document.querySelector('.foe').scrollIntoView({block:'start'});window.scrollBy(0,-90);},[s,t]);await p.waitForTimeout(600);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+s+'.png'});}
console.log('fits:',await E(()=>document.documentElement.scrollWidth<=innerWidth),'| closed tile:',await E(()=>{ui.qOpen='';render();return document.querySelector('.qp-t').textContent;}));
console.log('home mark:',await E(()=>{start('',5);hStart('drake','duel');ui.tab='home';render();return document.querySelectorAll('.foe-tg').length+' '+document.querySelector('.foe-tg').textContent;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
