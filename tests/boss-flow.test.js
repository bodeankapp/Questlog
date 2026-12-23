const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const { chromium } = require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:860},colorScheme:'dark'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.route('**/fonts.*/**',r=>r.abort());
 await p.goto(APP);await p.waitForTimeout(300);
 // 1) level 10 hero, fight boss 1 until win
 const res=await p.evaluate(()=>{var q=window.__ql;var s=q.state;s.xp=BOSS.cumXp(10);q.commit();
   var wins=0,tries=0;for(;tries<40&&!window.__ql.state.bossesDefeated.length;tries++){document.querySelector('.nb[data-id=dungeon]').click();document.querySelector('.fl[data-act=enter]').click();if(!document.querySelector('.bossm .dgn-go'))throw new Error('no fight button');ui.modal=null;ui.arena=18;render();var ar0=document.querySelector('#arena');if(ar0)ar0.id='x';document.querySelector('button[data-act=fight]').click();document.querySelector('[data-act=close]')&&document.querySelector('[data-act=close]').click();}
   var st=window.__ql.state;return {tries,def:st.bossesDefeated,inv:st.inventory.map(i=>i.mythic||i.name),gold:st.gold,xp:st.xp};});
 console.log('boss1',JSON.stringify(res));
 // 2) equip mythic from hero tab, compare stats at level 10 and 40
 const eq=await p.evaluate(()=>{var q=window.__ql;document.querySelector('.nb[data-id=hero]').click();var btn=document.querySelector('button[data-act=equip]');btn&&btn.click();
   var s=q.state;var m1=MYTHIC.resolve(s.equipped.weapon&&s.equipped.weapon.mythic?s.equipped.weapon:{mythic:'m_snooze'},10).stats;s.xp=BOSS.cumXp(40);q.commit();var m2=MYTHIC.resolve({mythic:'m_snooze'},40).stats;
   return {equipped:Object.keys(s.equipped).map(k=>k+':'+(s.equipped[k].mythic||s.equipped[k].name)),atkL10:m1.atk,atkL40:m2.atk,spdL10:m1.spd,spdL40:m2.spd};});
 console.log('mythic',JSON.stringify(eq));
 // 3) last week's chest: weekly snapshot + 5 perfect days
 const ch=await p.evaluate(()=>{var q=window.__ql,s=q.state,lm=FEAT.addDays(FEAT.mondayOf(FEAT.dateKey(Date.now())),-7);
   s.history=s.history||{};for(var i=0;i<5;i++)s.history[FEAT.addDays(lm,i)]={dailiesDone:2,dailiesTotal:2};
   s.weekly=s.weekly||{};s.weekly[lm]={done:1,total:1};q.commit();return JSON.stringify(FEAT.chestStatus(q.state,lm,FEAT.dateKey(Date.now())));});
 console.log('chest',ch);
 await p.click('.nb[data-id=hero]');const btn=await p.$('button[data-act=open-chest]');console.log('open button present',!!btn);
 if(btn){await btn.click();await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);/* tap to open, tap to skip */await p.screenshot({path:require('os').tmpdir()+'/f_loot.png'});const n=await p.evaluate(()=>({opened:window.__ql.state.chestsOpened,inv:window.__ql.state.inventory.length}));console.log('after open',JSON.stringify(n));
   await p.click('.modal [data-act=close]').catch(()=>{});await p.click('.nb[data-id=hero]');const again=await p.$('button[data-act=open-chest]');console.log('can open same chest twice',!!again);}
 // 4) light theme via settings
 await p.evaluate(()=>{document.querySelector('.nb[data-id=more]').click();});await p.click('button.mrow[data-id=settings]');await p.click('button.chip[data-id=light]');await p.waitForTimeout(200);
 await p.click('.nb[data-id=home]');await p.waitForTimeout(300);await p.screenshot({path:require('os').tmpdir()+'/f_light_home.png'});
 await p.click('.nb[data-id=hero]');await p.waitForTimeout(300);await p.screenshot({path:require('os').tmpdir()+'/f_light_hero.png',fullPage:true});
 console.log('errors',JSON.stringify(errs));await b.close();})();
