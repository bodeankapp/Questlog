const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'&&!/glb|Failed to load|fetch/.test(m.text()))e.push(m.text())});
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(500);
await p.evaluate(()=>{const q=window.__ql;q.state.xp=2500;q.state.bossesDefeated=[0,1,18,19,20];q.commit();});
await p.click('.nb[data-id=dungeon]');await p.waitForTimeout(400);
const on=s=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return r.top>40&&r.bottom<document.querySelector('.nav').getBoundingClientRect().top+4;},s);
const close=()=>p.evaluate(()=>{const c=document.querySelector('.modal [data-act=close]');if(c)c.click();});
console.log('tower:',await p.evaluate(()=>document.querySelectorAll('.fl[data-act=enter]').length+' floors, '+document.querySelectorAll('.fl.big').length+' big | '+document.querySelector('.dgn-f').textContent+' | beaten '+document.querySelectorAll('.fl.done').length+' | hero on floor '+(+document.querySelector('.tw-hero').parentNode.dataset.s+1)),'| opens at your floor:',await on('.fl.now'));
console.log('locked floors keep their secret:',await p.evaluate(()=>{twMeasure().forEach(x=>twFill(x.f));return [...document.querySelectorAll('.fl.locked')].every(f=>{const n=BOSS.BOSSES[+f.dataset.id].name;return !f.outerHTML.includes(n)&&/not reached yet/.test(f.getAttribute('aria-label'))&&/\?\?\?/.test(f.textContent);});}));
// every floor is its boss's own lair; a missing picture becomes a drawn cave, and the ladder up hangs down only where the boss is beaten
console.log('lairs:',await p.evaluate(async()=>{const im=[...document.querySelectorAll('.fl .lair')],own=new Set(im.map(i=>lairSrc(+i.dataset.lair))).size,t=im[3];const bad=new Image();bad.setAttribute('data-lair','30');delete TW.noL[30];document.body.appendChild(bad);bad.src='lairs/none.webp';let cave=false;for(let i=0;i<40&&!cave;i++){await new Promise(r=>setTimeout(r,250));cave=/^data:image.svg/.test(bad.src)&&bad.naturalWidth>0;}bad.remove();delete TW.noL[30];
  return im.length+' rooms, '+own+' different | cave '+cave;}),'| ladder down:',await p.evaluate(()=>{const y=s=>{const l=document.querySelector(s+' .fl-l'),i=l.firstChild;return i.getBoundingClientRect().bottom>l.getBoundingClientRect().bottom-3;};return y('.fl.done')+' '+y('.fl.now')+' '+y('.fl.locked');}));
// away from your floor a button brings you back
await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(300);const away=await p.isVisible('.tw-me');await p.click('.tw-me');await p.waitForFunction(()=>document.querySelector('.tw-me').hidden,null,{timeout:4000});await p.waitForTimeout(1500);console.log('back to my floor: shown',away,'| there',await on('.fl.now'));
// the window of the floor you are on
await p.click('.fl.now');await p.waitForTimeout(400);
console.log('next fight:',await p.evaluate(()=>{const x=document.querySelector('.bossm [role=dialog]'),g=x.querySelector('.dgn-go'),r=g.getBoundingClientRect();return x.querySelector('.bw-k').textContent+' | '+g.textContent+' | '+x.querySelector('.winc').textContent+' | fired line '+!!x.querySelector('.fired')+' | on screen '+(r.bottom<innerHeight)+' | loud buttons '+x.querySelectorAll('.btn.pri').length;}));
const box=()=>p.evaluate(()=>{const r=document.querySelector('.bossm>div').getBoundingClientRect();return Math.round(r.top)+'/'+Math.round(r.height);});const b0=await box();await p.click('.bw-f');await p.waitForTimeout(150);console.log('more: fired line',await p.isVisible('.bw-x .fired'));await p.click('.bw-f');
await p.click('.bw-n.nx');await p.waitForTimeout(200);console.log('window stays put:',b0===await box());
console.log('locked:',await p.evaluate(()=>{const x=document.querySelector('.bossm [role=dialog]');return x.querySelector('h2').textContent+' | '+x.querySelector('.bw-t').textContent+' | fight '+!!x.querySelector('[data-act^=fight]')+' | leaks '+x.outerHTML.includes(BOSS.BOSSES[22].name);}));
await p.click('.bw-n.nx');await p.waitForTimeout(200);console.log('two up:',await p.evaluate(()=>document.querySelector('.bw-t').textContent+' | leaks '+[22,23].some(i=>document.querySelector('.bossm').outerHTML.includes(BOSS.BOSSES[i].name))));
for(let i=0;i<3;i++){await p.click('.bw-n.pv');await p.waitForTimeout(150);}
console.log('beaten:',await p.evaluate(()=>{const x=document.querySelector('.bossm');return x.querySelector('.bw-ok').textContent+' | '+x.querySelector('.dgn-go').textContent+' | first win row '+!!x.querySelector('.bw-r');}));
await close();await p.click('.tw-k');await p.waitForTimeout(200);console.log('key:',await p.evaluate(()=>document.querySelector('.bsheet h2').textContent+' | trophies '+document.querySelectorAll('.tcell').length));await close();
await p.addStyleTag({content:'.toast,.celeb,#lvup{display:none!important}'});

await p.evaluate(()=>{state.xp=BOSS.cumXp(60);commit();});await p.waitForTimeout(200);await p.evaluate(()=>{const l=document.getElementById('lvup');if(l)l.remove();});
// one tap on the big button starts the fight; a win leads back to the tower, and the hero climbs one floor once the window is closed
await p.click('.fl.now');await p.click('.dgn-go');await p.waitForTimeout(1500);console.log('one tap:',await p.evaluate(()=>'arena '+!!document.querySelector('#arena')+' fight '+!!document.querySelector('.bt-layer')));
await p.click('.bt-layer');await p.waitForTimeout(600);console.log('result:',await p.evaluate(()=>document.querySelector('.fres h2').textContent+' | loud buttons '+document.querySelectorAll('.modal .btn.pri').length+' | hero waits on floor '+(+document.querySelector('.tw-hero').parentNode.dataset.s+1)));
await close();await p.waitForTimeout(300);console.log('back at the tower:',await p.evaluate(()=>!!document.querySelector('.climb')&&!document.querySelector('.modal')));
await p.waitForFunction(()=>state.climb===6&&!TW.busy,null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(1100);
console.log('climbed: floor',await p.evaluate(()=>(+document.querySelector('.tw-hero').parentNode.dataset.s+1)+' | '+document.querySelector('.fl.me .fl-p').textContent+' | saved '+JSON.parse(localStorage.getItem(KEY)).climb),'| on screen',await on('.fl.me'));
console.log('old and broken saves:',await p.evaluate(()=>{const f=c=>{const s=JSON.parse(JSON.stringify(state));if(c===undefined)delete s.climb;else s.climb=c;return normalize(s).climb;};return [f(undefined),f('x'),f(-3),f(999),f(4)].map(String).join(' ');}));
// a rematch leads back to the floor of that boss, without a climb
await p.evaluate(()=>document.querySelector('.fl.done').click());await p.click('.dgn-go');await p.waitForTimeout(1500);await p.click('.bt-layer').catch(()=>{});await p.waitForTimeout(700);
console.log('modal',await p.evaluate(()=>!!document.querySelector('.modal')),'climb',await p.evaluate(()=>state.climb),e);
// everything beaten: the door opens and shows the rocks above it
await close();await p.evaluate(()=>{state.bossesDefeated=realmOrder(false);delete state.climb;commit();});await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('.fl.door').click());await p.waitForTimeout(200);console.log('door:',await p.evaluate(()=>state.doorOpen+' | rocks '+document.querySelectorAll('.fl.isle').length));
console.log('errors',JSON.stringify(e));
await b.close()})();
