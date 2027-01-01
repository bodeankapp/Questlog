const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The boss of the month: only started by hand, hurt by the habits a player already has, gone when the month ends, a companion and a world when beaten.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:1.5});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
await p.clock.setFixedTime(new Date('2026-12-28T10:00:00'));await p.goto(APP);await p.waitForTimeout(1200);
const E=(f,a)=>p.evaluate(f,a),day=async(d,h)=>{await p.clock.setFixedTime(new Date(d+'T10:00:00'));await E(()=>{sfzProcess();ui.modal=null;commit();});};
await E(()=>{state.onb=1;state.tourDone=1;state.xp=BOSS.cumXp(12);state.quests=[1,2,3,4].map(i=>({id:'h'+i,kind:'daily',title:'Habit '+i,stat:'mind',effort:i<3?1:2,created:Date.now()-864e6}));ui.tab='plan';commit();});
const card=()=>E(()=>{const e=document.querySelector('.sea');return e?e.querySelector('.sea-t').innerText.replace(/\s+/g,' ')+(e.querySelector('[data-act=sea-ar]')?' [arena]':''):'none';});
console.log('december:',await card());
await day('2027-01-01');console.log('level 12:',await card());
await E(()=>{state.xp=BOSS.cumXp(20);commit();});console.log('level 20:',await card(),'| mark',await E(()=>!!document.querySelector('.nb[data-id=plan] .nwb,.sea .nwb')),'| not started',await E(()=>!state.sea.k));
const tick=n=>E(n=>{for(let i=1;i<=n;i++)if(!isDone(byId('h'+i)))toggleRec('h'+i);ui.modal=null;commit();},n);
await tick(4);console.log('before the start nothing counts:',await E(()=>!state.sea.k));
await p.click('.sea-b');await p.waitForTimeout(400);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-1.png'});await p.click('.sea-i [data-act=sea-ar]');await p.waitForTimeout(400);console.log('arena:',await E(()=>ui.arena+' '+!!document.querySelector('.sea-ar .a-boss img')+' '+!!document.querySelector('.fightbtn')));await p.click('[data-act=sea-go]');await p.click('[data-act=sea-back]');console.log('back on:',await E(()=>ui.tab));await p.waitForTimeout(300);console.log('started:',await card(),'| habits of his own only',await E(()=>state.quests.length));
await day('2027-01-02');await tick(2);console.log('two easy of four:',await E(()=>seaDmg(state.sea)+' today '+seaDay()));
await E(()=>{toggleRec('h2');ui.modal=null;commit();});console.log('undone:',await E(()=>seaDmg(state.sea)));if(process.env.SHOT){await tick(3);await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+'-2.png'});}
await day('2027-01-04');console.log('a day off costs nothing:',await E(()=>state.sea.hp-seaDmg(state.sea)<=900));
for(let d=5;d<=19;d++){await day('2027-01-'+String(d).padStart(2,'0'));await tick(4);}
console.log('beaten:',await card(),'| button',await E(()=>!!document.querySelector('.sea-i [data-act=sea-ar]')),'| not a pet yet',await E(()=>compOpen(achCount()).indexOf('s-jan')<0&&!bgOpen(bgById('s-jan'))));
await day('2027-02-01');console.log('still waits next month:',await E(()=>!!document.querySelector('.sea-i [data-act=sea-ar]')));
await p.click('.sea-i [data-act=sea-ar]');await p.waitForTimeout(300);console.log('last blow:',await E(()=>document.querySelector('.fightbtn').textContent));await p.click('[data-act=sea-hit]');await p.waitForTimeout(500);await p.click('.bt-layer');await p.waitForTimeout(500);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-3.png'});console.log('joined:',await E(()=>document.querySelector('.sea-w h2').textContent+' | '+(compOpen(achCount()).indexOf('s-jan')>=0)+' '+bgOpen(bgById('s-jan'))));
await p.click('.sea-w [data-act=pet]');await p.waitForTimeout(200);await E(()=>{if(!ui.modal){ui.modal={type:'sea',id:'s-jan'};render();}});await p.click('.sea-w [data-act=bg]');await p.waitForTimeout(200);console.log('with him:',await E(()=>state.companion+' '+state.bg+' '+(petObj()||{}).name+' '+bgNow()));
await E(()=>{ui.modal=null;commit();});console.log('february:',await card());
await day('2027-02-16');await E(()=>seaStart());console.log('late start, less health:',await E(()=>state.sea.hp));
await E(()=>{ui.modal=null;ui.tab='plan';ui.qOpen='sea';render();});const fold=()=>E(()=>{document.querySelector('.sea-b').click();return new Promise(r=>setTimeout(()=>r(document.querySelectorAll('.sea-i').length),700));});console.log('folds:',await fold(),await fold(),await fold());
await day('2027-03-01');console.log('not beaten, gone, nothing lost:',await E(()=>!state.sea.k&&seaWon('s-jan')&&!seaWon('s-feb')),'|',await card());
await day('2027-03-28');console.log('too late to start:',await card());
for(const [d,n] of [['2027-04-02','April'],['2027-05-02','May'],['2027-06-02','June'],['2027-07-02','July'],['2027-08-02','August'],['2027-09-02','September'],['2027-10-02','October'],['2027-11-02','November'],['2027-12-02','December'],['2028-01-02','January again'],['2028-02-02','February again']]){await day(d);console.log(n+':',await card());}
console.log('all there:',await E(()=>SEASONS.length===12&&SEASONS.every((s,i)=>s.m===i+1&&bgById(s.id)&&COMP.LIST.some(c=>c.id===s.id&&c.name===s.pet)&&PET_GIFT[s.id]&&PET_BIO[s.id])),'| pictures',await E(()=>Promise.all(SEASONS.flatMap(s=>['bosses3d/','pets3d/','bg/w-'].map(d=>new Promise(r=>{const i=new Image();i.onload=()=>r(0);i.onerror=()=>r(1);i.src=d+s.id+'.webp';})))).then(l=>l.reduce((a,b)=>a+b,0)+' missing')));
console.log('locked ones stay hidden:',await E(()=>{ui.tab='more';ui.sub='pets';render();const a=document.querySelectorAll('.petc[data-id^=s-]').length;ui.sub='bgs';render();return a+' '+document.querySelectorAll('.bgc[data-id^=s-]').length;}));
console.log('window of the pet:',await E(()=>{const t=petModal({id:'s-jan'});return /Slow and Sure/.test(t)&&/puddles/.test(t)&&!/undefined|NaN/.test(t);}),'| gifts',await E(()=>COMP.LIST.every(c=>PET_GIFT[c.id]&&PET_BIO[c.id]&&COMP.boostParts(petBoost(c.id)).length>0)));
console.log('broken save:',await E(()=>{const r=[];for(const x of [null,5,[],{k:'2027-01',id:'x'},{k:'2027-01',id:'s-jan',hp:9,dm:null},{won:3}]){state.sea=x;try{seaSync();r.push(!state.sea.k);}catch(e){r.push(e.message);}}return r.join();}));
console.log('home:',await (async()=>{await day('2027-04-01');await E(()=>{state.sea={won:{}};ui.modal=null;ui.tab='home';ui.sub=null;document.querySelectorAll('.show').forEach(x=>x.classList.remove('show'));commit();});const out=[];out.push(await E(()=>!!document.querySelector('.seah')));await E(()=>{window.QL_SEA=1;seaPop();});out.push(await E(()=>(ui.modal||{}).type+' '+/Shortcut/.test(document.querySelector('.sea-p').textContent)));await E(()=>{ui.modal=null;commit();seaPop();});out.push('again '+await E(()=>!!ui.modal));
 await E(()=>{seaStart();state.sea.dm={'2027-04-01':80};state.sea.hp=500;});out.push('blows '+await E(()=>[[420,80],[90,90],[500,3]].map(a=>{const F=seaFrames(a[0],a[1],500);return F.reduce((s,f)=>s+f.hDealt+f.pDealt,0)===a[1]&&F[F.length-1].bossHp===a[0]-a[1]&&(F[F.length-1].end==='boss')===(a[0]===a[1]);}).join()));return out.join(' | ');})());
console.log('sideways:',await E(()=>document.documentElement.scrollWidth<=400));
console.log('errors',JSON.stringify(errs));await b.close();})();
