// New players: a starter chest on each of the first 7 active days, gifts for levels 2 to 10, and a comeback bonus after a missed day.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');const SHOTS='/home/claude/style-shots';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1000);
console.log('new player:',await p.evaluate(()=>state.starter.n+' chests '+state.starter.open.length+' gift level '+state.lvGift));
const GIFT=await p.evaluate(async()=>{document.querySelector('li.todo .check').click();for(let i=0;i<40;i++){const e=document.querySelector('#lvup .lvsub');if(e)return e.innerText.replace(/\s+/g,' ');await new Promise(r=>setTimeout(r,50));}return 'none';});/* it only shows for 1.5 s, so read it the moment it is there: a slow machine missed it */
console.log('level-up shows gift:',GIFT);await p.waitForTimeout(2500);
console.log('banner:',await p.evaluate(()=>{const e=document.querySelector('[data-act="open-start"]');return e?e.innerText.replace(/\s+/g,' '):'none';}));await p.screenshot({path:SHOTS+'/early-1-home.png'});
await p.waitForTimeout(4500);await p.evaluate(()=>document.querySelector('[data-act="open-start"]').click());await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);/* tap to open, tap to skip */await p.screenshot({path:SHOTS+'/early-2-chest.png'});
console.log('opened:',await p.evaluate(()=>document.querySelector('.modal').innerText.replace(/\s+/g,' ').slice(0,260)),'| rare:',await p.evaluate(()=>state.inventory.some(r=>r.rarity==='rare')));
console.log('nothing over the open chest:',await p.evaluate(()=>!document.getElementById('lvup')&&(!CEL.el||CEL.el.hidden||!CEL.on)));
await p.evaluate(()=>{ui.modal=null;render();});
console.log('second tick, same day:',await p.evaluate(()=>{toggleRec(state.quests.filter(q=>q.kind==='daily'&&!isDone(q))[0].id);return state.starter.n+' '+state.starter.open.filter(k=>k[0]==='d').length;}));
console.log('seven days:',await p.evaluate(()=>{state.starter.open=[];for(var i=0;i<9;i++){state.starter.last='2020-01-0'+(i+1);dayFirst();}return state.starter.n+' '+state.starter.open.join(',');}));
console.log('day 7 legendary:',await p.evaluate(()=>{var n=state.inventory.length;openStart('d7');var ok=state.inventory.slice(n).some(r=>r.rarity==='legendary');ui.modal=null;openStart('d7');return ok+' | twice: '+(ui.modal?'yes':'no');}));
console.log('level gifts:',await p.evaluate(()=>{state.starter.open=[];state.lvGift=1;state.xp=BOSS.cumXp(12);var g=state.gold,t=levelGift();return t+' | '+(state.gold-g)+' | '+state.starter.open.join(',')+' | again: '+(levelGift()||'nothing');}));
// comeback: last thing done 3 days ago, habits planned since
await p.evaluate(()=>{const d=FEAT.addDays(today(),-3);state.activity=[{d:d,t:1,k:'habit',key:'x',title:'x',xp:10,m:1,st:'body',c:'daily'}];state.wb='';state.quests.forEach(q=>{q.lastDone=null;q.streak=0;});ui.tab='home';ui.modal=null;render();});await p.waitForTimeout(300);await p.screenshot({path:SHOTS+'/early-3-comeback.png'});
console.log('comeback banner:',await p.evaluate(()=>(document.querySelector('.cback')||{innerText:'none'}).innerText.replace(/\s+/g,' ')));
console.log('comeback paid:',await p.evaluate(()=>{state.achievements.skill_10=1;const q=state.quests.filter(q=>q.kind==='daily')[0],x=state.xp;toggleRec(q.id);const g=Math.round(state.xp-x-q.lastXp);state.achievements.skill_10=1;const x2=state.xp;toggleRec(q.id);toggleRec(q.id);return g+' | tick again adds: '+Math.round(state.xp-x2)+' | banner gone: '+!document.querySelector('.cback');}));
console.log('not again this week:',await p.evaluate(()=>{state.activity[0].d=FEAT.addDays(today(),-3);state.activity.length=1;return comeback()===null;}),'| yesterday done, no bonus:',await p.evaluate(()=>{state.wb='';state.activity[0].d=FEAT.addDays(today(),-1);return comeback()===null;}));
console.log('existing player:',await p.evaluate(()=>{const a=[1,2,3].map(i=>({d:'2026-12-0'+i,t:i,k:'habit',key:'k',title:'t'}));const s=normalize({curve:2,xp:BOSS.cumXp(37),quests:[],totalCompleted:9,activity:a});return s.starter.n+' '+s.starter.open.length+' '+s.lvGift;}));
console.log('closed chests tell nothing:',await p.evaluate(()=>{state.starter.open=['d1','d7','l5'];state.bossChests=[{id:'z',boss:0,kind:'major',m:{mythic:'x'}},{id:'y',boss:18,kind:'minor',m:null}];
 var t=chestList().map(c=>c.title+c.sub).join(' ')+state.bossChests.map(bcDesc).join(' ');return !/rare|ultra|legendary|mythic|gold|item/i.test(t);}));
console.log('gold ranges:',await p.evaluate(()=>{state.xp=0;return Object.keys(CHEST_GOLD).map(k=>{var a=[];for(var i=0;i<400;i++)a.push(chestGold(k));var lo=Math.min(...a),hi=Math.max(...a);return k+' '+(lo>=CHEST_GOLD[k][0]&&hi<=CHEST_GOLD[k][1]&&hi>lo*1.5);}).join(' ');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
