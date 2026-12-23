const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(500);
await p.evaluate(()=>{const q=window.__ql;q.state.xp=60000;q.state.bossesDefeated=[];q.state.potions={heal:0,power:0};q.commit();});
await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(300);
await p.click('.fl.now');await p.click('.dgn-go');await p.waitForTimeout(25000);
console.log('modal',await p.evaluate(()=>(document.querySelector('.modal')||{}).innerText?.replace(/\s+/g,' ').slice(0,300)));
console.log('chest in the bar:',await p.evaluate(()=>!!document.querySelector('.tw-h [data-act=open-bchest]')));console.log('chests',await p.evaluate(()=>window.__ql.state.bossChests.length),'inv before',await p.evaluate(()=>window.__ql.state.inventory.length));
await p.click('.modal [data-act=open-bchest]');await p.waitForTimeout(400);await p.click('#jchest');await p.waitForTimeout(300);await p.evaluate(()=>{if(JC.el)jcEnd();});await p.waitForTimeout(500);/* tap to open, tap to skip */
console.log('loot modal',await p.evaluate(()=>(document.querySelector('.modal .cap')||{}).innerText),'chests',await p.evaluate(()=>window.__ql.state.bossChests.length),'inv after',await p.evaluate(()=>window.__ql.state.inventory.length));
console.log(e);await b.close()})();
