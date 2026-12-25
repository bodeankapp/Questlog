const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const { chromium } = require('playwright');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:1,colorScheme:'dark'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|fonts|net::/.test(m.text()))errs.push('CONSOLE '+m.text());});
 await p.route('**/fonts.*/**',r=>r.abort());
 await p.goto(APP);await p.waitForTimeout(500);
 await p.screenshot({path:require('os').tmpdir()+'/s_home.png',fullPage:true});
 // complete both dailies + weekly
 for(const i of [0,1]){await p.click('.check >> nth=0');await p.waitForTimeout(150);}
 // the Dungeon and Shop open with level; this test player gets enough XP for both
 await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(6);window.__ql.commit();});await p.waitForTimeout(3200);
 for(const t of ['plan','hero','dungeon','more']){await p.click('.nb[data-id='+t+']');await p.waitForTimeout(250);await p.screenshot({path:require('os').tmpdir()+'/s_'+t+'.png',fullPage:true});}
 // every More row, then the tabs inside the shared pages (Journal: weeklog, quotes; Trophies: coll, stats), then Quest ideas from the Quests tab
 for(const s of ['tools','shop','pets','ach','guide','settings','feedback']){await p.click('.nb[data-id=more]');await p.click('button.mrow[data-id='+s+']');await p.waitForTimeout(200);await p.screenshot({path:require('os').tmpdir()+'/s_sub_'+s+'.png',fullPage:true});}
 for(const tab of ['weeklog','quotes']){await p.click('.nb[data-id=more]');await p.click('button.mrow[data-id=tools]');await p.click('button.mrow[data-id=journal]');await p.click('.sg[data-id='+tab+']');await p.waitForTimeout(200);await p.screenshot({path:require('os').tmpdir()+'/s_sub_'+tab+'.png',fullPage:true});}
 for(const [row,tab] of [['ach','troph'],['pets','bgs'],['ach','stats']]){await p.click('.nb[data-id=more]');await p.click('button.mrow[data-id='+row+']');await p.click('.sg[data-id='+tab+']');await p.waitForTimeout(200);await p.screenshot({path:require('os').tmpdir()+'/s_sub_'+tab+'.png',fullPage:true});}
 await p.click('.nb[data-id=more]');await p.click('[data-id=tools]');await p.click('.mrow[data-id=suggest]');await p.waitForTimeout(200);await p.screenshot({path:require('os').tmpdir()+'/s_sub_suggest.png',fullPage:true});
 // fight boss 1 via dungeon
 await p.click('.nb[data-id=dungeon]');await p.click('.fl.now');await p.click('.dgn-go');await p.waitForTimeout(2100);await p.screenshot({path:require('os').tmpdir()+'/s_fight.png'});
 const st=await p.evaluate(()=>({xp:window.__ql.state.xp,level:1,inv:window.__ql.state.inventory.length,def:window.__ql.state.bossesDefeated}));
 console.log(JSON.stringify(st));console.log('errors',JSON.stringify(errs));
 // light theme
 await p.evaluate(()=>{window.__ql.state.theme='light';window.__ql.commit();});await p.click('.modal button[data-act=close]').catch(()=>{});
 await p.evaluate(()=>{document.querySelector('[data-act=close]')&&document.querySelector('[data-act=close]').click();});
 await p.click('.nb[data-id=home]');await p.waitForTimeout(300);await p.screenshot({path:require('os').tmpdir()+'/s_light.png',fullPage:true});
 console.log('errors2',JSON.stringify(errs));
 await b.close();})();
