const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// New players: the Dungeon is open from level 1, the Shop at 5, the Forge at 8. Reaching a level opens them with a message.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(1500);
const lv=()=>p.evaluate(()=>BOSS.levelFor(window.__ql.state.xp,99));
const ck=async s=>{await p.evaluate(s=>document.querySelector(s).click(),s);await p.waitForTimeout(300);};
console.log('level',await lv());
await ck('.nb[data-id="dungeon"]');console.log('dungeon at level 1:',await p.evaluate(()=>!document.querySelector('.lockc')&&!document.querySelector('.nb[data-id="dungeon"]').classList.contains('lk')),'first boss win chance over 85%:',await p.evaluate(()=>BOSS.winChance(heroObj(),BOSS.ORDER[0],300)>0.85));
await ck('.nb[data-id="hero"]');console.log('hero shop button:',await p.evaluate(()=>!!document.querySelector('.hshop')),'forge locked:',await p.evaluate(()=>!!document.querySelector('.forge.lockmini')));
// the Shop row in More is there from the start and says when it opens; tapping it before that only shows a message
await ck('.nb[data-id="more"]');console.log('more shop row:',await p.evaluate(()=>{const r=document.querySelector('.mrow[data-id="shop"]');return (r.classList.contains('lk')?'locked, ':'open, ')+r.querySelector('.small').textContent;}));
await p.evaluate(()=>{const x=document.createElement('button');x.dataset.act='go';x.dataset.id='shop';x.id='shoplink';document.body.appendChild(x);});
await ck('#shoplink');console.log('shop blocked:',await p.evaluate(()=>!document.querySelector('[data-act="buy-pot"]')),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
// reach level 5: Dungeon and Shop open, with a message
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(5);window.__ql.commit();});await p.waitForTimeout(3600);
console.log('level',await lv(),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
await ck('.nb[data-id="dungeon"]');console.log('dungeon open:',await p.evaluate(()=>!document.querySelector('.lockc')&&!!document.querySelector('[data-act="enter"]')));
await ck('.nb[data-id="hero"]');await ck('.hshop');console.log('shop open:',await p.evaluate(()=>!!document.querySelector('[data-act="buy-pot"]')));
await ck('[data-act="go"][data-id=""]');console.log('shop back goes to:',await p.evaluate(()=>ui.tab+(ui.sub?'/'+ui.sub:'')));
await ck('.nb[data-id="hero"]');console.log('forge still locked:',await p.evaluate(()=>!!document.querySelector('.forge.lockmini')));
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(8);window.__ql.commit();});await p.waitForTimeout(3600);
await ck('.nb[data-id="hero"]');console.log('forge open:',await p.evaluate(()=>!!document.querySelector('.forge')&&!document.querySelector('.forge.lockmini')));
console.log('errors',JSON.stringify(errs));await b.close();})();
