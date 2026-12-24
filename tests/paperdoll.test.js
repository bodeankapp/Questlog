const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The Hero tab: six gear tiles beside the 3D hero, one button for all upgrades, the item and stats sheets, and touch on the stage.
const {chromium}=require('playwright');
const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
(async()=>{const b=await chromium.launch({args:GL});const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(900);
const txt=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' ').trim():'none';},s),click=async s=>{await p.evaluate(s=>document.querySelector(s).click(),s);await p.waitForTimeout(120);};
await p.evaluate(()=>{showLevelUp=celebrate=function(){};var q=window.__ql,S=q.state,mk=(sl,r,l,id)=>Object.assign(LOOT.makeItem(sl,r,l),{id:id});S.xp=BOSS.cumXp(40);S.lvGift=10;S.shards=200;S.companion='chick';
  S.equipped={weapon:mk('weapon','uncommon',20,'w0'),helm:mk('helm','rare',40,'h0'),chest:mk('chest','ultra',40,'c0'),legs:mk('legs','ultra',40,'l0'),boots:mk('boots','uncommon',20,'b0')};
  S.inventory=[mk('weapon','legendary',40,'w1'),mk('weapon','rare',40,'w2'),mk('boots','uncommon',40,'b1'),mk('legs','common',10,'l1')];q.commit();});
await click('.nb[data-id=hero]');await p.waitForTimeout(500);
console.log('cells',await p.evaluate(()=>document.querySelectorAll('.hstage .gt').length+' | old panels: '+document.querySelectorAll('.hero3d>.hp,.pd,.v3ctl,.bagf').length));
await click('.gt[data-id=weapon]');console.log('worn:',(await txt('.bsheet .is-h'))+' | swaps '+await p.evaluate(()=>document.querySelectorAll('.bsheet .srow').length));await click('.is-x');
await click('.gt[data-id=trinket]');console.log('empty:',await txt('.bsheet .is-h'));await click('.is-x');
console.log('button:',await txt('.hs-eq'),'| arrows',(await click('.hd-store'),await p.evaluate(()=>document.querySelectorAll('.store .gt-u').length)),'| weak:',await txt('[data-act=sell-junk]'));
await click('.srh[data-id=w1]');await click('.bsheet [data-act=upgrade]');console.log('upgrade in place:',await p.evaluate(()=>window.__ql.state.inventory.filter(r=>r.id==='w1')[0].up+' | sheet open: '+!!document.querySelector('.bsheet')));await click('.is-x');
await click('.hbr .sb-b');console.log('equipped both:',await p.evaluate(()=>{const S=window.__ql.state,a=gearPower();document.querySelector('.hs-eq').click();return (S.equipped.weapon.id==='w1'&&S.equipped.boots.id==='b1'&&S.inventory.length===4)+' | button gone: '+!document.querySelector('.hs-eq')+' | power up: '+(gearPower()>a);}));
await click('.hs-pow');await click('.bsheet [data-act=info][data-id=skills]');console.log('stats sheet:',await p.evaluate(()=>document.querySelectorAll('.bsheet .is-st>div').length+' stats, '+document.querySelectorAll('.is-at>div').length+' attributes, bonuses '+!!document.querySelector('.bsheet .upi')));await click('.is-x');
/* touch: the companion, a drag, a double tap */
const at=async f=>p.evaluate(f=>{V.inst.setAutoRotate(false);V.inst.resetView();const r=V.host.getBoundingClientRect(),q=V.inst.spot(f[0],f[1],f[2]);return [r.left+q[0],r.top+q[1]];},f),az=()=>p.evaluate(()=>{const y=V.inst._dbg().turn.rotation.y;return Math.atan2(Math.sin(y),Math.cos(y));});
await p.evaluate(()=>{ui.vRot=false;window.scrollTo(0,0);});const pet=await p.evaluate(()=>{const r=V.host.getBoundingClientRect(),b=V.inst.petSpot();return [r.left+(b[0]+b[2])/2,r.top+(b[1]+b[3])/2];});await p.mouse.click(pet[0],pet[1]);await p.waitForTimeout(200);const m1=await p.evaluate(()=>ui.modal&&ui.modal.type);await p.evaluate(()=>{ui.modal=null;render();});
const h=await at([0,2,0]);await p.mouse.move(h[0],h[1]);await p.mouse.down();await p.mouse.move(h[0]+70,h[1],{steps:6});await p.mouse.up();await p.waitForTimeout(500);const a1=await az(),m2=await p.evaluate(()=>ui.modal);
await p.waitForTimeout(400);let a2=9;for(let i=0;i<4&&Math.abs(a2)>.05;i++){await p.mouse.dblclick(h[0],h[1]);await p.waitForTimeout(400);a2=await az();}
console.log('companion tapped:',m1,'| drag opens nothing:',m2===null&&Math.abs(a1)>.2,'| double tap straightens:',Math.abs(a2)<.05);
console.log('nothing sticks out:',await p.evaluate(()=>{const s=document.getElementById('viewer3d').getBoundingClientRect();return document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.hstage .gt,.hstage button,.hs-top>*')].every(e=>{const r=e.getBoundingClientRect();return r.left>=s.left&&r.right<=s.right&&r.bottom<=s.bottom;});}));
console.log('errors',errs);await b.close();})();
