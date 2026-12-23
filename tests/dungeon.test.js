const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'&&!/glb|Failed to load|fetch/.test(m.text()))e.push(m.text())});
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(500);
await p.evaluate(()=>{const q=window.__ql;q.state.xp=2500;q.state.bossesDefeated=[0,1,18,19,20];q.commit();});
await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(400);
console.log('next fight:',await p.evaluate(()=>{const x=document.querySelector('.dgn-next'),g=x.querySelector('.dgn-go'),r=g.getBoundingClientRect();return x.querySelector('.dgn-k').textContent+' | '+g.textContent+' | '+x.querySelector('.winc').textContent+' | fired line '+!!x.querySelector('.fired')+' | on screen '+(r.bottom<document.querySelector('.nav').getBoundingClientRect().top)+' | loud buttons '+document.querySelectorAll('#app .btn.pri').length;}));
await p.click('[data-act=fold][data-id=cleared]');await p.click('[data-act=fold][data-id=trophies]');
console.log('folded away:',await p.evaluate(()=>document.querySelectorAll('.bl').length+' beaten, '+document.querySelectorAll('.tcell').length+' trophies'));
console.log(await p.evaluate(()=>({txt:(document.body.innerText.match(/\d+ more bosses? wait[^.]*\./)||[])[0]})));
await p.addStyleTag({content:'.toast{display:none!important}'});

await p.evaluate(()=>{state.xp=BOSS.cumXp(60);commit();});
// one tap on the big button opens the arena and starts the fight; a win leads back to the tower, with the next boss on top
await p.click('.dgn-go');await p.waitForTimeout(1500);console.log('one tap:',await p.evaluate(()=>'arena '+!!document.querySelector('#arena')+' fight '+!!document.querySelector('.bt-layer')));
await p.click('.bt-layer');await p.waitForTimeout(600);console.log('result:',await p.evaluate(()=>document.querySelector('.fres h2').textContent+' | loud buttons '+document.querySelectorAll('.modal .btn.pri').length));
await p.evaluate(()=>document.querySelector('.modal [data-act=close]').click());await p.waitForTimeout(300);console.log('back at the tower:',await p.evaluate(()=>!!document.querySelector('.dgn-go')&&!document.querySelector('.modal')));
await p.click('[data-act=enter]');await p.waitForTimeout(300);
await p.click('.fightbtn');await p.waitForTimeout(30000);console.log('modal',await p.evaluate(()=>!!document.querySelector('.modal')),e);
await b.close()})();
