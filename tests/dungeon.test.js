const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'&&!/glb|Failed to load|fetch/.test(m.text()))e.push(m.text())});
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(500);
await p.evaluate(()=>{const q=window.__ql;q.state.xp=2500;q.state.bossesDefeated=[0,1,18,19,20];q.commit();});
await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(400);
console.log(await p.evaluate(()=>({cards:document.querySelectorAll('.bcard').length,first:[...document.querySelectorAll('.bcard')].slice(0,3).map(c=>c.querySelector('.bc-k').textContent+' | '+c.querySelector('.bc-t').textContent.replace(/\s+/g,' ')+' | '+c.querySelector('.bc-meta').textContent),txt:(document.body.innerText.match(/\d+ more bosses? wait[^.]*\./)||[])[0]})));
await p.addStyleTag({content:'.toast{display:none!important}'});

await p.click('.bcard .bc-go');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>document.querySelector('.cap')&&[...document.querySelectorAll('.cap')].map(x=>x.textContent).slice(0,3)));
await p.click('.fightbtn');await p.waitForTimeout(30000);console.log('modal',await p.evaluate(()=>!!document.querySelector('.modal')),e);
await b.close()})();
