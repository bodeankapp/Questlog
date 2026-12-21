const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// When the level-up screen closes (on its own, or tapped away early), the new level stays on screen
// while it fades: the old level must never flash back.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);
// the number that is actually visible: per digit, the part with opacity over one half
const shown=()=>p.evaluate(()=>{const e=document.getElementById('lvup');if(!e)return 'gone';return [...e.querySelectorAll('.lvd')].map(d=>[...d.children].filter(x=>+getComputedStyle(x).opacity>0.5).map(x=>x.textContent).join('')).join('')+(e.classList.contains('off')?' (closing)':'');});
const watch=async(from,ms)=>{const seen=new Set();const t0=Date.now();while(Date.now()-t0<ms){seen.add(await shown());await p.waitForTimeout(25);}return [...seen];};
await p.evaluate(()=>showLevelUp(26,27));await p.waitForTimeout(2300);
console.log('before closing:',await shown());
const closing=(await watch(26,1200)).filter(s=>/closing/.test(s));console.log('while closing on its own:',JSON.stringify([...new Set(closing)]));
await p.waitForTimeout(400);
await p.evaluate(()=>showLevelUp(9,10));await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('lvup').click());
const early=(await watch(9,700)).filter(s=>/closing/.test(s));console.log('tapped away early:',JSON.stringify([...new Set(early)]));
await p.waitForTimeout(400);console.log('after:',await shown());
console.log('errors',JSON.stringify(errs));await b.close();})();
