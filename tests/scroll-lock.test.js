const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// While a window is open the page behind it must not move, by finger or wheel; the window itself still scrolls and the page keeps its place.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:400,height:780},hasTouch:true,isMobile:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1200);const cd=await c.newCDPSession(p);
const drag=async(y,dy)=>{const s=await p.evaluate(()=>scrollY);const T=(t,yy)=>cd.send('Input.dispatchTouchEvent',{type:t,touchPoints:yy==null?[]:[{x:200,y:yy}]});await T('touchStart',y);for(let i=1;i<=12;i++){await T('touchMove',y+dy*i/12);await p.waitForTimeout(16);}await T('touchEnd');await p.waitForTimeout(350);return Math.abs(await p.evaluate(()=>scrollY)-s)>3;};
await p.evaluate(()=>{state.onb=1;state.tourDone=1;state.xp=BOSS.cumXp(30);state.bossesDefeated=[18,19,20,21,22];ui.tab='dungeon';ui.modal=null;commit();});await p.waitForTimeout(2500);await p.evaluate(()=>{const l=document.getElementById('lvup');if(l)l.remove();document.querySelectorAll('.celeb').forEach(x=>x.remove());});
console.log('tower scrolls:',await drag(400,300));await p.evaluate(()=>{const f=document.querySelector('.fl.now');f.scrollIntoView({block:'center'});});await p.waitForTimeout(300);const y0=await p.evaluate(()=>scrollY);
await p.evaluate(()=>document.querySelector('.fl.now').click());await p.waitForTimeout(500);console.log('window open:',await p.evaluate(()=>!!document.querySelector('.bossm')),'| behind it moves: top',await drag(40,250),await drag(40,-30),'middle',await drag(400,250),await drag(400,-250),'low',await drag(700,200));
await p.evaluate(()=>{ui.modal=null;render();});await p.waitForTimeout(300);console.log('same place after:',Math.abs(await p.evaluate(()=>scrollY)-y0)<4,'| scrolls again:',await drag(400,300));
await p.evaluate(()=>{ui.tab='hero';ui.modal={type:'hstats'};render();});await p.waitForTimeout(400);const a=await p.evaluate(()=>{const e=document.querySelector('.bsheet>div');return [e.scrollTop,e.scrollHeight>e.clientHeight+5];});await drag(550,-250);console.log('a long window still scrolls:',!a[1]||await p.evaluate(()=>document.querySelector('.bsheet>div').scrollTop>5),a[1]);
console.log('errors',JSON.stringify(errs));await b.close();})();
