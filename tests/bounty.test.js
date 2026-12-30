// Daily bounty (one small goal from today's own plan, with a small chest), Fired up (things done today = attack today) and the boss tip after a loss.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');const SHOTS='/home/claude/style-shots';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
const at=t=>p.clock.setFixedTime(new Date(t)); // only the date is fixed, timers keep running
await at('2026-12-22T08:00:00');await p.goto(APP);await p.waitForTimeout(800);
const line=()=>p.evaluate(()=>{const e=document.querySelector('.bty');return e?e.innerText.replace(/\s+/g,' ').trim():'none';});
const shot=async n=>{await p.evaluate(()=>{const e=document.querySelector('.bty');if(e)e.scrollIntoView({block:'center'});});await p.screenshot({path:SHOTS+'/bounty-'+n+'.png'});};
// new player: nothing before the first tick, then a bounty for the rest of the day
console.log('new save:',await p.evaluate(()=>typeof state.bounty.seed+' type "'+state.bounty.t+'"'),'| line',await line());
await p.evaluate(()=>{const d=state.quests.filter(q=>q.kind==='daily');toggleRec(d[0].id);});console.log('after the first tick:',await p.evaluate(()=>state.bounty.t!==''||openHabits().length<2));
// old save without a bounty, and a broken one
console.log('old save:',await p.evaluate(()=>{const s=normalize({curve:2,xp:900,quests:[],totalCompleted:9}),x=normalize({curve:2,quests:[],bounty:{seed:'x',day:5,t:'zz',open:[1,'2026-12-20','2026-12-20'],n:'a',keys:4}});return s.bounty.open.length+' '+(s.bounty.seed>0)+' | broken: '+JSON.stringify([x.bounty.day,x.bounty.t,x.bounty.open,x.bounty.n,x.bounty.keys])+' | kept: '+(normalize(s).bounty.seed===s.bounty.seed);}));
await p.evaluate(()=>{
  window.H=(id,title,stat,o)=>Object.assign(mk('daily',title,stat,1),{id:id,created:+new Date('2026-11-01T12:00:00')},o||{});
  window.base=()=>{state=normalize({curve:2,xp:900,onb:1,tourDone:1,totalCompleted:20,quests:[H('gym','Go to the gym','body',{effort:3}),H('walk','Walk for 20 minutes after lunch','body'),H('read','Read 10 pages','mind'),H('late','Plan tomorrow','career',{time:'21:00'}),H('ice','Cold shower','spirit',{fz:[{f:'2026-12-01',t:'2027-01-30'}]}),H('sat','Long run','body',{days:[6]})],bounty:{seed:7}});
    ['gym','walk','read','late'].forEach(i=>{byId(i).lastDone='2026-12-21';byId(i).streak=3;});ui.modal=null;ui.tab='home';ui.hGoal='daily';commit();};
  window.setB=o=>{base();Object.assign(state.bounty,{day:today(),t:'',q:'',s:'',n:0,b:0,by:0,keys:[],got:'',open:[]},o);commit();};
  window.B=()=>{const e=bountyEval(state.bounty);return (e.done?'done':e.miss?'missed':'open')+' chests '+state.bounty.open.length;};});
// picking: 400 players and days, every time of day
console.log('picks:',await p.evaluate(()=>{const kinds={},draw=render;let bad=[],same=true;render=()=>{};/* 400 drawings of Home prove nothing here */base();const real=Date.now;
  for(let i=0;i<400;i++){base();const bo=state.bounty;if(i%4===0)byId('read').lastDone='2026-12-19';if(i%5===0)state.journal=[{id:'j',date:'2026-12-20',t:1,text:'hello',mood:3,tags:[]}];bo.seed=i+1;bo.t='';bo.last='';bo.open=[];bo.day=today();
    bountyPick(bo);const a=JSON.stringify(bo);bountyPick(bo);if(JSON.stringify(bo)!==a)same=false;kinds[bo.t]=1;
    if(bo.q==='ice'||bo.q==='sat')bad.push('not due '+bo.q);if(bo.t==='first'&&bo.q==='late')bad.push('evening first');if(bo.t==='n'&&bo.n!==2)bad.push('n '+bo.n);
    const before=bountyEval(bo);if(before.done||before.miss||!before.ok)bad.push('not open '+bo.t);
    /* do exactly what it asks, with today's own habits */
    const tick=id=>{const q=byId(id);if(!isDone(q)){q.lastDone=today();state.activity.push({d:today(),t:Date.now(),k:'habit',key:'q'+id,title:q.title});}};
    if(bo.t==='n')['gym','walk'].forEach(tick);if(bo.q)tick(bo.q);if(bo.t==='skill')dueHabits().filter(q=>qStats(q).indexOf(bo.s)>=0).forEach(q=>tick(q.id));if(bo.t==='journal')state.journal.push({id:'k',date:today(),t:2,text:'x',mood:3,tags:[]});
    if(!bountyEval(bo).done)bad.push('cannot finish '+bo.t);}
  render=draw;render();return Object.keys(kinds).sort().join(',')+' | same every time: '+same+' | problems: '+(bad.slice(0,4).join(';')||'none');}));
console.log('nothing due:',await p.evaluate(()=>{const f=[];base();state.quests=[H('sat','Long run','body',{days:[6]})];state.bounty.t='';bountySync(true);f.push(state.bounty.t||'none');
  state.tasks=[{id:'t1',title:'Call the bank',date:today(),done:false,subs:[]}];bountySync(true);f.push(state.bounty.t);state.bounty.t='';state.tasks=[];state.journal=[{id:'j',date:'2026-12-20',t:1,text:'hello',mood:3,tags:[]}];bountySync(true);f.push(state.bounty.t);return f.join(' ');}));
console.log('not the same kind twice:',await p.evaluate(()=>{const draw=render;render=()=>{};let ok=true;for(let i=1;i<60;i++){base();state.bounty.seed=i;state.bounty.last='n';bountyPick(state.bounty);if(state.bounty.t==='n')ok=false;}render=draw;render();return ok;}));
// any 2 before 12:00: progress, undo, redo, chest
await p.evaluate(()=>setB({t:'n',n:2,by:12}));console.log('line:',await line());await shot('1-open');
await p.evaluate(()=>toggleRec('gym'));console.log('one done:',await line());
const lt=()=>p.evaluate(()=>Math.round(document.querySelector('.card.today').getBoundingClientRect().top));const y0=await lt();
await p.evaluate(()=>document.querySelector('.todo [data-id="walk"]').click());console.log('list stays put:',Math.abs(await lt()-y0)<=1);console.log('two done:',await line(),'| toast',await p.evaluate(()=>$('#toast').textContent.replace(/^.*(Bounty)/,'$1')),'|',await p.evaluate(()=>B()));await p.waitForTimeout(400);await shot('2-done');
console.log('undo:',await p.evaluate(()=>{toggleRec('walk');return B();}),'| line',await line());
await at('2026-12-22T13:00:00');console.log('redo after noon:',await p.evaluate(()=>{toggleRec('walk');return B();}));
console.log('slider:',await p.evaluate(()=>{window.scrollTo(0,0);const c=bountyChests()[0];return !!document.querySelector('.banner[data-act="open-bounty"]')+' | tells nothing: '+!/gold|item|rare|shard|potion/i.test(c.title+c.sub+c.head+c.note);}));await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:SHOTS+'/bounty-3-banner.png'});
const g0=await p.evaluate(()=>state.gold);await p.evaluate(()=>{window.rnd=Math.random;Math.random=()=>0.05;document.querySelector('button.bty').click();Math.random=rnd;});await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);/* tap to open, tap to skip */
console.log('opened:',await p.evaluate(()=>document.querySelector('.modal').innerText.replace(/\s+/g,' ').trim()),'| gold up:',await p.evaluate(g=>state.gold>g,g0));await p.screenshot({path:SHOTS+'/bounty-4-chest.png'});
await p.evaluate(()=>{ui.modal=null;render();});await shot('5-collected');
console.log('farm:',await p.evaluate(()=>{for(let i=0;i<4;i++){toggleRec('walk');toggleRec('walk');toggleRec('gym');toggleRec('gym');}openBounty(today());state.bounty.t='';commit();return state.bounty.open.length+' '+(ui.modal?'opened':'nothing');}),'| line',await line());
// missed: gone without a word
await at('2026-12-22T09:00:00');await p.evaluate(()=>setB({t:'n',n:2,by:12}));await at('2026-12-22T12:30:00');console.log('missed:',await p.evaluate(()=>{const o=$('#toast').textContent;toggleRec('gym');toggleRec('walk');return B()+' | says nothing: '+!/bounty/i.test($('#toast').textContent);}),'| line',await line());
await at('2026-12-22T09:00:00');
console.log('first:',await p.evaluate(()=>{setB({t:'first',q:'walk'});const f=[$('.bty').innerText.replace(/\s+/g,' ')];toggleRec('gym');f.push(B());toggleRec('gym');toggleRec('walk');f.push(B());toggleRec('gym');toggleRec('walk');f.push(B());toggleRec('walk');f.push(B());return f.join(' | ');}));
await p.evaluate(()=>setB({t:'first',q:'walk'}));await shot('6-long');console.log('one line, nothing cut off:',await p.evaluate(()=>{const e=document.querySelector('.bty'),r=e.getBoundingClientRect();return r.height<52&&r.right<=390&&e.scrollWidth<=e.clientWidth+1;}));
console.log('skill:',await p.evaluate(()=>{setB({t:'skill',s:'body'});const f=[$('.bty').innerText.replace(/\s+/g,' ')];toggleRec('gym');f.push(B());toggleRec('walk');f.push(B());return f.join(' | ');}));
console.log('frozen target:',await p.evaluate(()=>{setB({t:'first',q:'walk'});byId('walk').fz=[{f:today(),t:today()}];commit();return state.bounty.t+' '+(state.bounty.q==='walk')+' '+B();}).then(x=>/ false open chests 0/.test(x)?'swapped':x));
console.log('chest survives midnight:',await (async()=>{await p.evaluate(()=>{setB({t:'again',q:'read'});toggleRec('read');});await at('2026-12-23T07:00:00');return p.evaluate(()=>{commit();const f=state.bounty.open.join();openBounty('2026-12-22');ui.modal=null;return f+' | today still has its own: '+(state.bounty.got<today()&&state.bounty.day===today()&&!!state.bounty.t);});})());
console.log('bounty gold random:',await p.evaluate(()=>{const a=[];state.xp=0;for(let i=0;i<400;i++)a.push(chestGold('bounty'));const lo=Math.min(...a),hi=Math.max(...a);return lo>=CHEST_GOLD.bounty[0]&&hi<=CHEST_GOLD.bounty[1]&&hi>lo*1.5;}));
// what is in it: gold and shards that grow with his level, the better kinds from the level where the Shop sells them, and all in all less than the perfect day chest
console.log('pay:',await p.evaluate(()=>{const keep=JSON.stringify(state),c=commit,hd=bountyHold,n=1500,w=[1,10,60],say=new Set();commit=bountyHold=()=>{};state.opn=null;let last=0,up=true,under=true,shown=true,used=[];
  for(const L of [5,15,30,45,60,80,99]){state.xp=BOSS.cumXp(L);let g=0,e=0;const k=[0,0,0];for(let i=0;i<n;i++){state.gold=state.shards=state.shards2=state.shards3=0;state.potions={heal:0,power:0};state.bounty.open=['2026-01-01'];const b=state.inventory.length;openBounty('2026-01-01');if(!/^\+\d+ gold/.test(ui.modal.note)||unlocked('forge')!==/\+\d+ basic shards/.test(ui.modal.note)||state.inventory.length!==b)shown=false;g+=state.gold;[0,1,2].forEach(j=>{k[j]+=shHave(j);e+=shHave(j)*w[j];});}
    const u=shardUnit(),mine=(g+e*u)/n;if(mine<=last)up=false;last=mine;used.push(k.map(x=>x?1:0).join(''));if(unlocked('forge')){let d=0;for(let i=0;i<8000;i++){const x=LOOT.rollChest(L,0,null,null,DAYMODS);d+=chestGold('day');if(x.rarity!=='mythic')brkVal(x).forEach((q,j)=>d+=q*w[j]*u);}if(mine>=d/8000*1.15)under=false;}}
  state=JSON.parse(keep);commit=c;bountyHold=hd;ui.modal=null;render();return 'grows '+up+' | kinds '+used.join()+' | shown '+shown+' | under the perfect day chest '+under;}));
await p.evaluate(()=>{state.xp=BOSS.cumXp(45);ui.seenLv=lvl();state.bounty.open=[today()];state.bounty.got='';const r=Math.random;Math.random=()=>0.05;openBounty(today());Math.random=r;});await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);console.log('window at 45:',await p.evaluate(()=>document.querySelector('.modal').innerText.replace(/\s+/g,' ').trim()));await p.screenshot({path:SHOTS+'/bounty-11-pay.png'});await p.evaluate(()=>{ui.modal=null;const e=document.getElementById('lvup');if(e)e.remove();LVHOLD=null;render();});
// fired up
await at('2026-12-22T09:00:00');
console.log('fired:',await p.evaluate(()=>{setB({});state.xp=BOSS.cumXp(6);state.tasks=[1,2,3].map(i=>({id:'t'+i,title:'Task '+i,date:today(),done:false,subs:[]}));commit();const f=[firedUp().pct],a0=fightHero().stats.atk,base0=heroStats().atk;['gym','walk','read'].forEach(toggleRec);f.push(firedUp().pct);window.lv=lvl();
  const h=heroStats().atk,x=fightHero().stats.atk;f.push(x===Math.round(h*1.09));toggleRec('read');f.push(firedUp().pct);toggleRec('read');actAdd('task','tt1','a',0,'');actAdd('task','tt2','b',0,'');actAdd('task','tt3','c',0,'');f.push(firedUp().pct);return f.join(' ')+' | hero page plain: '+(heroObj().stats.atk===heroStats().atk&&a0===base0);}));
console.log('better odds:',await p.evaluate(()=>{const i=18,a=BOSS.winChance(heroObj(),i),b2=winFor(i);return b2>=a&&winFor(i)===BOSS.winChance(fightHero(),i);}),'| real fight:',await p.evaluate(()=>{const F=BOSS.fight;let got=null;BOSS.fight=function(h){got=h;return F.apply(this,arguments);};const B2=window.BATTLE;window.BATTLE=null;fightBoss(18);window.BATTLE=B2;BOSS.fight=F;const l=ui.modal.res.log.join(' ');ui.modal=null;return got.fired+' '+/fired up by what you did today: \+15% attack/.test(l);}));
const arena=async()=>{await p.evaluate(()=>{ui.tab='dungeon';ui.sub=null;ui.arena=null;ui.modal={type:'boss',id:18};ui.open={boss:true};render();document.querySelector('.fired').scrollIntoView({block:'center'});});await p.waitForTimeout(300);return p.evaluate(()=>document.querySelector('.fired').innerText.replace(/\s+/g,' ').trim());};
await p.evaluate(()=>{setB({});['gym','walk','read'].forEach(toggleRec);});console.log('arena:',await arena());await p.screenshot({path:SHOTS+'/bounty-7-fired.png'});
await at('2026-12-23T00:01:00');console.log('after midnight:',await arena());await p.screenshot({path:SHOTS+'/bounty-8-hint.png'});
// boss tip
await at('2026-12-22T09:00:00');
const lose=()=>p.evaluate(()=>{ui.tab='dungeon';ui.arena=18;const h=fightHero();h.stats={atk:1,def:1,hp:1,spd:0,crit:0,luck:0};ui.modal={type:'fight',lv:1,i:18,res:BOSS.fight(h,18),first:true,rew:null,chest:null};render();return document.querySelector('.modal').innerText.replace(/\s+/g,' ').replace(/^.*(REMATCH|Rematch|It was)/,'$1').trim();});
await p.evaluate(()=>{setB({});window.weak=BOSS.BOSSES[18].weakness;byId('read').stats=[weak];byId('read').stat=weak;byId('ice').stats=[weak];commit();});
console.log('tip:',await lose());await p.waitForTimeout(5000);await p.evaluate(()=>document.querySelector('.modal .btn.full:last-child').scrollIntoView());await p.screenshot({path:SHOTS+'/bounty-9-tip.png'});
const there=await p.evaluate(()=>{document.querySelector('[data-act="go-habit"]').click();const e=document.querySelector('.todo.here'),r=e&&e.getBoundingClientRect();return ui.tab+' '+(ui.modal===null)+' '+(e?e.querySelector('.qt').textContent:'none')+' on screen: '+!!(r&&r.top>0&&r.bottom<760);}); // read at once: the highlight fades after a moment
await p.waitForTimeout(450);await p.screenshot({path:SHOTS+'/bounty-10-there.png'});console.log('takes you there:',there);
console.log('folded habit:',await p.evaluate(()=>{for(let i=0;i<8;i++)state.quests.push(H('x'+i,'Extra '+i,'craft'));ui.open={};goHabit('x7');return !!document.querySelector('.todo.here');}));
console.log('no weak habit:',await p.evaluate(()=>{base();state.quests.forEach(q=>{if(q.stat===weak)q.fz=[{f:today(),t:today()}];});const q=tipHabit(BOSS.BOSSES[18]);return q.id+' '+(q.stat!==weak);}));
console.log('all done:',await p.evaluate(()=>{base();dueHabits().forEach(q=>toggleRec(q.id));return 1;}).then(lose));
console.log('guide:',await p.evaluate(()=>/daily bounty/i.test(guideView())&&/fires you up/.test(guideView())),'| cached offline:',/app-bounty\.js\?v=\d+/.test(require('fs').readFileSync(require('path').resolve(__dirname,'..','sw.js'),'utf8')));
console.log('errors',JSON.stringify(errs));await b.close();})();
