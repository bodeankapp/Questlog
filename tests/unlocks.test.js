const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// New players: the Dungeon opens at level 3, the Shop at 5, the Forge at 8. Reaching a level opens them with a message.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(1500);
const lv=()=>p.evaluate(()=>BOSS.levelFor(window.__ql.state.xp,99));
const ck=async s=>{await p.evaluate(s=>document.querySelector(s).click(),s);await p.waitForTimeout(300);};
console.log('level',await lv());
await ck('.nb[data-id="dungeon"]');console.log('dungeon locked:',await p.evaluate(()=>!!document.querySelector('.lockc')&&/opens at level 3/i.test(document.body.innerText)),'nav dimmed:',await p.evaluate(()=>document.querySelector('.nb[data-id="dungeon"]').classList.contains('lk')));
await ck('.nb[data-id="hero"]');console.log('hero shop button:',await p.evaluate(()=>!!document.querySelector('.hshop')),'forge locked:',await p.evaluate(()=>!!document.querySelector('.forge.lockmini')));
await ck('.nb[data-id="more"]');console.log('more shop row locked:',await p.evaluate(()=>document.querySelector('.mrow[data-id="shop"]').classList.contains('lk')));
await ck('.mrow[data-id="shop"]');console.log('shop blocked:',await p.evaluate(()=>!document.querySelector('[data-act="buy-pot"]')),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
// reach level 5: Dungeon and Shop open, with a message
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(5);window.__ql.commit();});await p.waitForTimeout(3600);
console.log('level',await lv(),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
await ck('.nb[data-id="dungeon"]');console.log('dungeon open:',await p.evaluate(()=>!document.querySelector('.lockc')&&!!document.querySelector('[data-act="enter"]')));
await ck('.nb[data-id="more"]');await ck('.mrow[data-id="shop"]');console.log('shop open:',await p.evaluate(()=>!!document.querySelector('[data-act="buy-pot"]')));
await ck('.nb[data-id="hero"]');console.log('forge still locked:',await p.evaluate(()=>!!document.querySelector('.forge.lockmini')));
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(8);window.__ql.commit();});await p.waitForTimeout(3600);
await ck('.nb[data-id="hero"]');console.log('forge open:',await p.evaluate(()=>!!document.querySelector('.forge')&&!document.querySelector('.forge.lockmini')));
console.log('errors',JSON.stringify(errs));await b.close();})();
