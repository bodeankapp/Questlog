// Day chest on the bar, companion errand, repetitions, weak spot, streak milestones and ticks from the Android widget (app-day.js).
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());const at=t=>p.clock.setFixedTime(new Date(t));
await at('2026-12-23T09:00:00');await p.goto(APP);await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{window.H=(id,t,s,o)=>Object.assign(mk('daily',t,s,1),{id:id,created:+new Date('2026-11-01T12:00:00')},o||{});
 window.base=n=>{state=normalize({curve:2,xp:900,onb:1,tourDone:1,totalCompleted:20,starter:{n:7,last:'2026-12-23',open:[]},lvGift:10,quests:['a','b','c','d','e'].slice(0,n).map((i,k)=>H(i,'Habit '+i,k%2?'body':'mind'))});ui.seenLv=lvl();state.companion=compOpen(achCount())[0]||null;ui.modal=null;ui.tab='home';ui.hGoal='daily';commit();};
 window.T=s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' ').trim():'';};base(5);});
console.log('bar: chest at the end:',await E(()=>/100% - 15px/.test(document.querySelector('.dch').style.left)),'|',await E(()=>document.querySelector('.dch.won')?'won':'not won'));
console.log('below 3 habits: no chest',await E(()=>{base(2);const r=!document.querySelector('.dch');base(5);return r;}));
if(!await E(()=>!!petObj()))await E(()=>{window.petObj=()=>({name:'Rusty',pct:0});});
console.log('4 of 5 is not enough:',await E(()=>{['a','b','c','d'].forEach(toggleRec);return !dayReady()&&!document.querySelector('.dch.won')&&!dayChestList().length;}));
console.log('note of the old rule:',await E(()=>{delete state.dayRule;state.dayEarn={'2026-12-22':4,[today()]:4};state.activity.push({d:'2026-12-22',t:1,k:'habit',key:'1'},{d:'2026-12-22',t:2,k:'habit',key:'2'},{d:'2026-12-22',t:3,k:'habit',key:'3'},{d:'2026-12-22',t:4,k:'habit',key:'4'});commit();const r=!dayReady()+' yesterday kept '+dayChestList().join();state.activity=state.activity.filter(a=>a.d!=='2026-12-22');delete state.dayEarn['2026-12-22'];commit();return r;}));
console.log('won at 5:',await E(()=>{toggleRec('e');return !!document.querySelector('.dch.won[data-act="open-day"]');}),'| companion stays',await E(()=>!!heroCfg().companion),'| only on the bar',await E(()=>chestList().filter(c=>c.key==='ch-d'+today()).length===1&&!document.querySelector('.cs [data-act="open-day"]')));
console.log('undo: ready',await E(()=>{toggleRec('e');toggleRec('d');return dayReady()+' note '+JSON.stringify(state.dayEarn);}));
console.log('all done: fire',await E(()=>{toggleRec('d');toggleRec('e');return !!document.querySelector('.segs.fire');}),'ring',await E(()=>!!document.querySelector('.lvr.hot')));
await p.waitForTimeout(1600);console.log('line:',await E(()=>T('.dcl')));
/* the same evening, without opening: it waits, once */
await at('2026-12-24T09:00:00');console.log('not opened, next day:',await E(()=>chestList().filter(c=>c.act==='open-day').map(c=>c.id+' '+c.sub).join()));
await at('2027-01-09T09:00:00');console.log('two weeks later:',await E(()=>{daySync();return dayChestList().join();}));await at('2026-12-23T09:00:00');
/* open it with one tap on the bar */
await E(()=>{window.G=[state.gold,state.inventory.length];document.querySelector('.dch').click();});
console.log('one tap: chest on screen',await E(()=>!!document.getElementById('jchest')&&ui.modal.title.indexOf('Perfect day chest')===0),'| gold',await E(()=>state.gold>G[0]),'| item',await E(()=>state.inventory.length-G[1]));
console.log('opened: bar',await E(()=>{ui.modal=null;render();return !!document.querySelector('.dch.got');}),'| line gone',await E(()=>!document.querySelector('.dcl')));
console.log('farm:',await E(()=>{const g=state.gold,n=state.inventory.length;toggleRec('e');toggleRec('d');const kept=state.inventory.length===n;toggleRec('d');toggleRec('e');openDayChest(today());return dayChestList().length+' '+kept+' '+(state.inventory.length-n)+' modal '+!!ui.modal;}));
console.log('habit added after opening:',await E(()=>{state.quests.push(H('n','New one','body'));commit();toggleRec('n');return dayChestList().length+' '+!!document.querySelector('.dch.got');}));
console.log('other device or reload:',await E(()=>{const s=normalize(JSON.parse(JSON.stringify(state)));state=s;return dayChestList().length;}));
await at('2026-12-24T09:00:00');console.log('opened, next day:',await E(()=>dayChestList().length));await at('2026-12-23T09:00:00');
/* earned, then the list changes */
console.log('habits added before opening: still ready',await E(()=>{base(3);['a','b','c'].forEach(toggleRec);state.quests.push(H('n','New','body'),H('m','Newer','body'));commit();return dayReady()+' '+!!document.querySelector('.dch.won');}),'| untick',await E(()=>{toggleRec('a');const x=dayReady();toggleRec('a');return x+' again '+dayReady();}));
console.log('habit retired after earning: waits in the row',await E(()=>{base(3);['a','b','c'].forEach(toggleRec);masterHabit('a');ui.modal=null;render();return dayReady()+' '+!!document.querySelector('.cs [data-act="open-day"]');}));
console.log('not due today and nothing due:',await E(()=>{base(3);const o=(new Date().getDay()+1)%7;byId('c').days=[o];commit();['a','b'].forEach(toggleRec);const x=dayReady();state.quests.forEach(q=>{q.days=[o];q.lastDone=null;});state.activity=[];commit();return x+' '+dayReady()+' '+dayChestList().length;}));
/* the moment of updating: yesterday's chest from the old version, and today already done */
console.log('update:',await E(()=>{base(3);const q=state.quests;q.forEach(x=>{x.lastDone=today();x.streak=1;});state.history={'2026-12-22':{dailiesDone:3,dailiesTotal:3},'2026-12-21':{dailiesDone:3,dailiesTotal:3},'2026-12-23':{dailiesDone:3,dailiesTotal:3}};state.dayChests={'2026-12-21':1};state=normalize(JSON.parse(JSON.stringify(state)));const l=dayChestList().join();openDayChest('2026-12-22');ui.modal=null;openDayChest('2026-12-23');ui.modal=null;openDayChest('2026-12-22');return l+' | then '+dayChestList().length+' '+!!ui.modal;}));
console.log('starter and level chests wait their turn:',await E(()=>{base(5);state.starter={n:2,last:'',open:[]};commit();['a','b','c','d','e'].forEach(toggleRec);showLevelUp(4,5,'');const r=chestList().filter(c=>/start|day/.test(c.act)).map(c=>c.act).join();openDayChest(today());const gone=!document.getElementById('lvup');showLevelUp(5,6,'');return r+' | one at a time '+(gone&&!!ui.modal&&!!LVHOLD&&!document.querySelector('#lvup:not(.stk)'));}));
await E(()=>{LVHOLD=null;ui.modal=null;render();});
console.log('weak:',await E(()=>{const t=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent;},b=BOSS.BOSSES[4];state.stats[b.weakness]=0;const x=t(weakHtml(b));state.stats[b.weakness]=1e7;state.xp=BOSS.cumXp(60);return x+' | ok '+t(weakHtml(b));}));
console.log('same rule as the fight:',await E(()=>BOSS.BOSSES.every(b=>{const n=weakNeed(b);return n>=b.recLevel*0.5&&n-1<b.recLevel*0.5;})));
console.log('mile:',await E(()=>{streakShow({to:30,lost:0},false);const e=document.getElementById('lvup');const r=e.classList.contains('mile')+' 30 '+e.querySelector('.stkl').textContent;e.remove();return r;}),'| normal day:',await E(()=>{streakShow({to:31,lost:0},false);const e=document.getElementById('lvup'),r=e.classList.contains('mile');e.remove();clearTimeout(LVUP);return r;}));
console.log('widget today:',await E(()=>{base(3);const n=widgetApply([{id:'a',d:'2026-12-23'}]);return n+' done '+isDone(byId('a'))+' streak '+byId('a').streak+' | twice: '+widgetApply([{id:'a',d:'2026-12-23'}]);}));
console.log('widget yesterday:',await E(()=>{base(3);Object.assign(byId('b'),{streak:3,lastDone:'2026-12-21'});const n=widgetApply([{id:'b',d:'2026-12-22'}]),q=byId('b'),r=n+' last '+q.lastDone+' streak '+q.streak+' | history '+state.history['2026-12-22'].dailiesDone;toggleRec('b');return r+' | then today '+byId('b').streak;}));
console.log('widget junk:',await E(()=>widgetApply([null,{},{id:'zz',d:'2026-12-23'},{id:'a',d:'2027-01-01'},{id:'a',d:'2020-01-01'},{id:'a',d:'x'}])));
console.log('plugin:',await E(async()=>{base(3);let c=0;const o=window.nPlug;window.nPlug=n=>n==='WidgetBridge'?{ticks:()=>Promise.resolve({json:'[{"id":"c","d":"2026-12-23"}]'}),clearTicks:x=>{c=x.count;return Promise.resolve();}}:null;widgetTicks();await new Promise(r=>setTimeout(r,100));window.nPlug=o;return 'applied '+isDone(byId('c'))+' cleared '+c;}));
console.log('functions restored:',await E(()=>today()==='2026-12-23'&&keyFor('daily')==='2026-12-23'&&typeof juiceTick==='function'));
console.log('errors',JSON.stringify(errs));await b.close();})();
