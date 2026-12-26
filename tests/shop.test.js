const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:900}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(300);
const S=()=>p.evaluate(()=>({gold:window.__ql.state.gold,bag:window.__ql.state.inventory.length,pot:window.__ql.state.potions,dc:Object.keys(window.__ql.state.dayChests)}));
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(6);window.__ql.commit();});await p.waitForTimeout(3200); // Shop opens at level 5
console.log('start',JSON.stringify(await S()));
// quest gold
await p.evaluate(()=>{[...document.querySelectorAll('li.todo')][0].querySelector('.check').click()});await p.waitForTimeout(150);
console.log('after tick',JSON.stringify(await S()));
await p.evaluate(()=>{[...document.querySelectorAll('li.todo')].find(l=>l.classList.contains('done')).querySelector('.check').click()});await p.waitForTimeout(150);
console.log('after undo',JSON.stringify(await S()));
// daily chest
await p.evaluate(()=>{const s=window.__ql.state,d=new Date();d.setDate(d.getDate()-1);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');s.history=s.history||{};s.history[k]={dailiesDone:4,dailiesTotal:5};s.gold=500;s.starter={n:7,last:today(),open:[]};if(s.bounty)s.bounty.open=[];window.__ql.commit();});
console.log('banner',await p.evaluate(()=>/Daily chest ready/.test(document.body.innerText)));
await p.click('[data-act=open-day]');await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);/* tap to open, tap to skip */
console.log('opened',JSON.stringify(await S()),'modal',await p.evaluate(()=>(document.querySelector('.modal .cap')||{}).innerText));
await p.evaluate(()=>document.querySelector('[data-act=close]').click());await p.waitForTimeout(100);
console.log('banner gone',await p.evaluate(()=>!/Daily chest ready/.test(document.body.innerText)));
// shop
await p.click('.nb[data-id=hero]');await p.waitForTimeout(150); // the Shop opens from the Hero tab (it is a More row too)
await p.evaluate(()=>document.querySelector('.hd-shop').click());await p.waitForTimeout(300);
console.log('shop items',await p.locator('[data-act=buy-gear]').count());
await p.screenshot({path:require('os').tmpdir()+'/shop.png',fullPage:false});
await p.click('[data-act=buy-gear]');await p.waitForTimeout(200);console.log('after buy gear',JSON.stringify(await S()));
await p.click('[data-act=buy-pot][data-id=heal]');await p.click('[data-act=buy-pot][data-id=power]');await p.waitForTimeout(200);console.log('after potions',JSON.stringify(await S()));
// sell junk
await p.evaluate(()=>{for(let i=0;i<2;i++)bagAdd(LOOT.makeItem('helm','common',1));commit();});
await p.click('.nb[data-id=hero]');await p.click('.hd-store');await p.waitForTimeout(300);
await p.evaluate(()=>selHold(itemId(state.inventory.filter(selOk)[0])));await p.click('[data-act=sel-all]').catch(()=>{});await p.click('[data-act=sel-all]');await p.click('[data-act=sel-sell]');await p.waitForTimeout(150);await p.click('[data-act=sel-sell]');await p.waitForTimeout(200);console.log('after sell',JSON.stringify(await S()));
// fight with potions (no BATTLE yet -> fallback)
await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.fl.now').click());await p.waitForTimeout(300);
console.log('loadout chips',await p.locator('[data-act^=lo-]').count());
await p.click('.dgn-go');await p.waitForTimeout(2400);
console.log('after fight',JSON.stringify(await S()),'modal',await p.evaluate(()=>!!document.querySelector('.modal')));
console.log(errs.filter(e=>!/glb/.test(e)));await b.close();})();
