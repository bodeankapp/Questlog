const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:900}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(300);
await p.evaluate(()=>{const s=window.__ql.state;s.potions={heal:1,power:1};s.xp=BOSS.cumXp(3);window.__ql.commit();});
await p.waitForTimeout(3200);await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.fl.now').click());await p.waitForTimeout(300);
console.log('BATTLE',await p.evaluate(()=>typeof window.BATTLE));
await p.click('.dgn-go');await p.waitForTimeout(2100);await p.screenshot({path:require('os').tmpdir()+'/bt1.png'});
console.log('layer',await p.locator('.bt-layer').count(),'modal early',await p.locator('.modal').count());
await p.waitForTimeout(9000);
console.log('modal after',await p.locator('.modal').count(),'pot',JSON.stringify(await p.evaluate(()=>window.__ql.state.potions)));
// the fight with sound, a companion, the kill and the window after it. The result is fixed beforehand: what plays must match it
const fight=async(q,o)=>{await q.evaluate(o=>{window.SNDS=[];if(!window.__pl){window.__pl=SND.play;SND.play=function(n,x){SNDS.push(n);const h=__pl(n,x);if(/victory|defeat/.test(n))window.__mus=h;return h;};window.__bf=BOSS.fight;}
  ui.modal=null;state.tickHint=0;state.onb=1;celebrate=function(){};streakCheck=function(){};showLevelUp=function(){};LVHOLD=null;const l=document.getElementById('lvup');if(l)l.remove();state.xp=BOSS.cumXp(50);ui.seenLv=50;state.companion=o.pet?'chick':null;state.potions={heal:0,power:0};state.bossesDefeated=realmOrder(false).filter(x=>x!==2);state.bossPaid=[];ui.tab='dungeon';ui.sub=null;ui.arena=2;render();
  BOSS.fight=(h,i,r,x)=>{for(let s=1;s<900;s++){const y=__bf(Object.assign({},h,{level:50,stats:o.win?{atk:2600,def:6000,hp:60000,spd:0,crit:10,luck:0}:{atk:600,def:300,hp:5000,spd:0,crit:0,luck:0}}),i,BOSS.makeRng(s),x);if(y.win===o.win&&y.frames.length>(o.win?3:1)){window.__res=y;window.__copy=JSON.stringify(y);return y;}}throw new Error('no such fight');};window.__gold=state.gold;document.querySelector('.fightbtn').click();},o);};
const over=q=>q.waitForFunction(()=>!!document.querySelector('.fres'),null,{timeout:60000});
await p.waitForFunction(()=>!ui.fighting&&!!ui.modal,null,{timeout:60000}); // the first fight is a real one and may take up to 45 rounds
await p.evaluate(()=>{ui.modal=null;ui.arena=null;render();});await fight(p,{win:true,pet:true});await p.waitForTimeout(1900);const alive=await p.evaluate(()=>({h:!!document.querySelector('.a-hero.has3d canvas'),b:!!document.querySelector('.a-boss.haswarp .a-warp'),ok:viewerOk()}));const wait=await p.evaluate(()=>getComputedStyle(document.getElementById('toast')).visibility==='hidden');
await p.waitForFunction(()=>SNDS.includes('kill'),null,{timeout:60000});const zero=await p.evaluate(()=>/^0 /.test(document.querySelector('.bt-hpn').textContent));await over(p);console.log('alive: hero',alive.h===alive.ok,'boss',alive.b,'| all gone after:',await p.evaluate(()=>!document.querySelector('.a-live,.a-warp,.bt-layer')));
console.log(await p.evaluate(([w,z])=>{const f=__res.frames,n=f.filter(x=>x.pDealt>0).length,s=SNDS.filter(x=>x==='fpet').length;return 'win: same numbers '+(__copy===JSON.stringify(__res)&&state.gold-__gold>=BOSS.BOSSES[2].reward.gold&&ui.modal.res===__res)+' | companion strikes '+s+' of '+n+': '+(n>0&&s>0&&s<=n)+' | toasts wait: '+w+' | kill '+SNDS.filter(x=>x==='kill').length+' | boss at 0: '+z;},[wait,zero]));
await p.waitForTimeout(700);const w1=await p.evaluate(()=>document.querySelector('.fres h2').textContent+' | chest '+(/coffer-\w+/.exec(document.querySelector('.fw-ch img').src)||[''])[0]+' | big buttons '+document.querySelectorAll('.modal .btn.pri').length+' | music on '+!!(window.__mus&&!__mus.dead));
await p.waitForTimeout(1800);const w2=await p.evaluate(()=>{const g=[...document.querySelectorAll('.fw-n b')].every(b=>b.querySelector('u').textContent===b.querySelector('i').textContent),l=document.querySelector('.fw-log'),h=l.hidden;document.querySelector('[data-act=fw-log]').click();return g+' | log hidden '+h+', opens '+!l.hidden;});
await p.evaluate(()=>document.querySelector('.fres-go').click());await p.waitForTimeout(500);console.log('window:',w1,'| stops with the chest:',await p.evaluate(()=>__mus.dead&&!!document.getElementById('jchest')));console.log('numbers:',w2);
await p.evaluate(()=>{jcDrop();ui.modal=null;render();});await fight(p,{win:true,pet:false});await over(p);console.log('no companion:',await p.evaluate(()=>(document.querySelector('.a-pet,.fw-pet')?'shown':'none')+', strikes '+SNDS.filter(x=>x==='fpet').length));
await fight(p,{win:false,pet:true});await over(p);await p.waitForTimeout(400);const l1=await p.evaluate(()=>document.querySelector('.fres h2').textContent+' | phrase '+SNDS.includes('defeat'));await p.evaluate(()=>document.querySelector('.fres>[data-act=close]').click());await p.waitForTimeout(500);console.log('loss:',l1,'| stops on close:',await p.evaluate(()=>__mus.dead));
await fight(p,{win:true,pet:true});await p.waitForTimeout(900);await p.click('.bt-layer');await p.waitForTimeout(300);console.log('skip: window at once',await p.evaluate(()=>!!document.querySelector('.fres')),'| arena sounds stopped',await p.evaluate(()=>SND.A.live.every(h=>!/^f/.test(h.name)&&h.name!=='kill')));
await p.emulateMedia({reducedMotion:'reduce'});await p.evaluate(()=>{ui.modal=null;render();});await fight(p,{win:true,pet:true});await p.waitForFunction(()=>SNDS.includes('kill'),null,{timeout:60000});await p.waitForTimeout(220);const ca=await p.evaluate(()=>!document.querySelector('.bt-shard'));await over(p);console.log('calm: no shards',ca,'| window',await p.evaluate(()=>!!document.querySelector('.fres')));
console.log(errs.filter(e=>!/glb/.test(e)));await b.close();})();
