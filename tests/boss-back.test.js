/* a beaten boss stays beaten: gaps left by v216 close, and a daily backup of the same hero gives lost ones back, once, without a second reward */
const APP='file://'+require('path').join(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:400,height:860}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(APP);await p.waitForTimeout(1200);
const mk=(lost,snap)=>p.evaluate(async([lost,snap])=>{const o=realmOrder(false);state.onb=1;state.tourDone=1;state.totalCompleted=300;state.xp=BOSS.cumXp(44);state.bossReset1=true;state.bossPaid=[];state.bossBk=0;state.gold=500;state.bossesDefeated=o.slice(0,18);delete state.climb;state.sets.on=2;
  const old=JSON.parse(JSON.stringify(state));old.totalCompleted=290;if(snap==='other')old.quests=[Object.assign({},old.quests[0],{id:'zz'})];if(snap==='further')old.totalCompleted=999;if(snap==='early')delete old.bossReset1;
  localStorage.setItem('ql-snaps',JSON.stringify([{d:'2026-12-25',lv:44,done:290,p:await clPack(old)}]));state.bossesDefeated=lost;save(true);},[lost,snap]);
const see=async()=>{await p.reload();await p.waitForTimeout(1500);return p.evaluate(()=>{ui.modal=null;ui.tab='dungeon';ui.sub=null;ui.arena=null;render();return document.querySelector('.dgn-f').textContent+' | beaten '+state.bossesDefeated.length+' chests '+state.bossChests.length;});};
await mk([],'same');console.log('all lost:',await see(),'| again:',await see());
await mk([18,19],'other');console.log('another hero:',await see());await mk([18,19],'further');console.log('a further hero:',await see());await mk([18,19],'early');console.log('before the old reset:',await see());
await p.evaluate(()=>{localStorage.removeItem('ql-snaps');state.bossesDefeated=[18,0,19,20,1,21,22,2,23,24,25,3,26,27,28,4];state.bossPaid=[29,30,31,32];state.bossBk=0;save(true);});console.log('gap closed:',await see());
console.log('errors',JSON.stringify(er));await b.close();})();
