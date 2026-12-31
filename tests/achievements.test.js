const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Achievements show how far along you are ("1 / 10"), closest first; the wording matches what is counted;
// chests are counted once per chest (old saves are recounted once).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);
const open=async()=>{await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="ach"]').click());await p.evaluate(()=>document.querySelector('.sg[data-id=ach]').click());await p.waitForTimeout(300);};
const row=name=>p.evaluate(n=>{const r=[...document.querySelectorAll('.ach')].find(x=>x.querySelector('.achb>div').textContent===n);return r?r.innerText.replace(/\s+/g,' ').trim():'missing';},name);
await open();
console.log('sections:',await p.evaluate(()=>[...document.querySelectorAll('h2.cap')].map(h=>h.textContent).join(' + ')));
console.log('apprentice before:',await row('Apprentice'));
await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.card.today li.todo .check').click());await p.waitForTimeout(3600);
await open();
console.log('apprentice after one:',await row('Apprentice'));
console.log('first blood:',await p.evaluate(()=>{const r=[...document.querySelectorAll('.ach:not(.lock)')].map(x=>x.querySelector('.achb>div').textContent);return r.includes('First Blood')?'earned':'not earned';}));
console.log('focus gone:',await p.evaluate(()=>!/focus/i.test(FEAT.ACHIEVEMENTS.map(a=>a.id+a.desc).join())&&BGS.every(b=>!b.need||b.adv||b.sea||FEAT.ACHIEVEMENTS.some(a=>a.id===b.need))));
console.log('closest first:',await p.evaluate(()=>{const v=[...document.querySelectorAll('.ach.lock .achp .bar i')].map(i=>parseFloat(i.style.width));return v.every((x,i)=>i===0||v[i-1]>=x);}));
console.log('old words left:',await p.evaluate(()=>FEAT.ACHIEVEMENTS.filter(a=>/sub-task|daily quest|weekly chest|Complete \d+ quests|first time on a day/.test(a.desc)).map(a=>a.id).join(',')||'none'));
console.log('duplicate names:',await p.evaluate(()=>{const n=FEAT.ACHIEVEMENTS.map(a=>a.name);return n.filter((x,i)=>n.indexOf(x)!==i).join(',')||'none';}));
// old save that counted every item: 1 weekly + 1 monthly + 2 bosses with 1 chest still unopened = 3 chests
const old=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(window.__ql.state));s.chestsOpened=40;delete s.chFix;s.chests={'2026-12-07':{opened:true}};s.mchests={'2026-11':{opened:true}};s.bossesDefeated=[0,1];s.bossChests=[{id:'x',boss:1,kind:'normal'}];return s;});
const c2=await b.newContext({viewport:{width:390,height:844}});await c2.addInitScript(s=>{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},old);
const p2=await c2.newPage();p2.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p2.route('**/fonts.*/**',r=>r.abort());await p2.goto(APP);await p2.waitForTimeout(1500);
console.log('chests recounted:',await p2.evaluate(()=>window.__ql.state.chestsOpened));
// new ones, the pay, and what stays secret
const q=await b.newPage({viewport:{width:390,height:844}});q.on('pageerror',e=>errs.push('PAGEERR '+e.message));await q.route('**/fonts.*/**',r=>r.abort());await q.goto(APP);await q.waitForTimeout(1200);
console.log('no sets yet:',await q.evaluate(()=>{const d=document.createElement('div');d.innerHTML=achView();const t=d.innerText+d.textContent;return !/full set|set piece|Shadow|riddle|Nine Wardrobes/i.test(t)+' | total '+(d.querySelectorAll('.ach').length===+t.match(/\d+ \/ (\d+)/)[1]);}));
console.log('day one pays:',await q.evaluate(()=>FEAT.ACHIEVEMENTS.filter(a=>a.day1).map(a=>{const w=FEAT.achWorth(a,makeCtx());return a.id+' '+w.xp+'/'+w.gold;}).join(', ')));
console.log('at most half a level:',await q.evaluate(()=>[1,2,5,10,30,60,99].every(L=>{const need=BOSS.cumXp(L+1)-BOSS.cumXp(L);return FEAT.ACHIEVEMENTS.every(a=>a.day1||a.tier>=1&&a.tier<=6&&FEAT.achWorth(a,{need:need,lf:1}).xp<=Math.max(1,need/2));})));
console.log('harder pays more:',await q.evaluate(()=>[1,2,3,4,5].every(i=>FEAT.ACH_PAY[i+1][0]>FEAT.ACH_PAY[i][0]&&FEAT.ACH_PAY[i+1][1]>FEAT.ACH_PAY[i][1])));
const has=id=>q.evaluate(i=>!!state.achievements[i],id);
await q.evaluate(()=>{celebrate=function(x){window.__cel=(window.__cel||[]).concat([x]);};showLevelUp=function(){LVHOLD=null;};state.quests=[mk('weekly','One','body',1)];state.xp=BOSS.cumXp(12);state.lvGift=10;toggleRec(state.quests[0].id);});
const one=await has('week_cleared');await q.evaluate(()=>{state.quests.push(mk('weekly','Two','mind',1));toggleRec(state.quests[1].id);});
console.log('week cleared: one goal',one,'| two goals',await has('week_cleared'));
console.log('weekly streak is not days:',await q.evaluate(()=>{const w=mk('weekly','W','body',1);w.streak=9;const s={quests:[w]};return FEAT._metrics(s,{}).bestStreak===0;}));
console.log('gear:',await q.evaluate(()=>{const r=LOOT.makeItem('helm','rare',12),e=LOOT.makeItem('weapon','rare',11);bagAdd(r);state.equipped.weapon=e;commit();const a=!!state.achievements.gear_break,b=!!state.achievements.gear_level;brkOne(itemId(r));const c=!!state.achievements.gear_break;state.shards3=9;for(let i=0;i<9&&meltLv(state.equipped.weapon)<lvl();i++)gFill('e:weapon');commit();return [a,b,c,!!state.achievements.gear_level].join();}));
console.log('book and quests:',await q.evaluate(()=>{state.adv={done:[{id:'a',bp:'book1',t:'Read',a:'mind',win:'x'}]};commit();const a=[!!state.achievements.book_1,!!state.achievements.main_event,!!state.achievements.quest_5];for(let i=0;i<4;i++)state.adv.done.push({id:'b'+i,bp:'x',t:'Q',a:'body',win:'x'});commit();return a.concat(!!state.achievements.quest_5).join();}));
console.log('sets:',await q.evaluate(()=>{const d=SETS.LIST[0].id;const g=w=>state.inventory.push(SETS.make(d,hSlot(d,w),5));g('duel');commit();const a=!!state.achievements.set_shadow;state.inventory.push({mythic:'m_'+d,il:10});render();commit();const b=!!state.achievements.set_shadow,c=!!state.achievements.set_riddle;g('riddle');commit();return [a,b,c,!!state.achievements.set_riddle,!!state.achievements.set_piece].join();}));
// an older save that meets the new ones: one card, less than a level, once; what he had stays and is not paid again
const os=await q.evaluate(()=>{const s=JSON.parse(JSON.stringify(state));['book_1','quest_5','gear_break','gear_level','set_piece','set_shadow','set_riddle'].forEach(i=>delete s.achievements[i]);s.achievements.old_gone=5;return s;});
const c3=await b.newContext({viewport:{width:390,height:844}});await c3.addInitScript(s=>{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},os);
const p3=await c3.newPage();p3.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p3.route('**/fonts.*/**',r=>r.abort());await p3.goto(APP);await p3.waitForTimeout(1500);
const st=()=>p3.evaluate(()=>({xp:state.xp,gold:state.gold,l:lvl(),n:Object.keys(state.achievements).length,cards:CEL.q.length+(CEL.on?1:0)}));const x1=await st();
const need=await p3.evaluate(x=>BOSS.cumXp(BOSS.levelFor(x)+1)-BOSS.cumXp(BOSS.levelFor(x)),os.xp);
console.log('old save: new',x1.n-Object.keys(os.achievements).length,'| under a level',x1.xp>os.xp&&x1.xp-os.xp<=need*.75,'| cards',x1.cards<=1,'| kept',await p3.evaluate(()=>state.achievements.old_gone===5));
await p3.reload();await p3.waitForTimeout(1200);const x2=await st();console.log('once:',x2.xp===x1.xp&&x2.n===x1.n);
console.log('errors',JSON.stringify(errs));await b.close();})();
