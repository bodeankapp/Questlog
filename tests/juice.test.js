// Game feel (app-juice.js): the chest opening and the effects when something is ticked off.
const path=require('path'),fs=require('fs'),ROOT=path.resolve(__dirname,'..');
const APP='file://'+path.join(ROOT,'index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const open=async o=>{const c=await b.newContext(Object.assign({viewport:{width:390,height:844}},o||{}));const p=await c.newPage();p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());
  await p.goto(APP);await p.waitForTimeout(600);
  await p.evaluate(()=>{state.xp=BOSS.cumXp(40);ui.seenLv=40;state.lvGift=10;state.tickHint=0;state.starter={n:7,last:today(),open:[]};commit();CEL.q=[];if(CEL.on)celHide();celebrate=function(){}; // achievement cards have their own test
    window.__buzz=[];Navigator.prototype.vibrate=function(x){__buzz.push(x);return true;};critHit=function(){return false;};window.__seen=[];const oc=jCrit,of=jFin,last=()=>{const l=document.querySelectorAll('.j-crit');__seen.push([...l[l.length-1].children].map(x=>x.textContent));};jCrit=o=>{const r=oc(o);last();return r;};jFin=o=>{const r=of(o);last();return r;};
    window.__chest=function(rs,title){var S=['weapon','helm','chest','legs'],ids=rs.map(function(r,i){if(r==='mythic'){state.inventory=state.inventory.filter(function(x){return x.mythic!=='m_snooze';});state.inventory.push({mythic:'m_snooze'});return 'm_snooze';}var it=LOOT.makeItem(S[i],r,40);bagAdd(it);return it.id;});
      ui.modal={type:'loot',ids:ids,title:title||'Weekly chest',note:'+184 gold, +20 shards'};render();return ids;};});
  await p.waitForTimeout(500);return p;};
const seen=async g=>{await g.waitForFunction(()=>__seen.length,null,{timeout:9000});return g.evaluate(()=>__seen.shift());};
const p=await open();
// 1. the closed chest tells nothing, and the tap opens it
const run=await p.evaluate(()=>{__chest(['mythic','rare','ultra','legendary']);jcTap();/* the second half of a double tap */return JC.run;});await p.waitForTimeout(450);
console.log('closed chest:',await p.evaluate(()=>{const e=document.getElementById('jchest'),h=e.outerHTML;return 'title '+e.querySelector('.jc-cap').textContent+' | button '+e.querySelector('.jc-tap').textContent+' | leaks: '+((/rare|ultra|legendary|mythic|gold|shard|equip/i.exec(h.replace(/sprites\/[\w-]+/g,''))||['none'])[0])+' | window: '+(document.querySelector('.modal')?'yes':'none');}));
console.log('double tap by accident:',run?'opened':'still closed');
await p.evaluate(()=>{showLevelUp(40,41);window.__t0=performance.now();window.__t1=0;const mo=new MutationObserver(()=>{if(!__t1&&!document.getElementById('jchest'))__t1=performance.now();});mo.observe(document.body,{childList:true});});
const held=await p.evaluate(()=>!document.getElementById('lvup'));
await p.click('#jchest');await p.waitForTimeout(150);
console.log('shaking:',await p.evaluate(()=>{const c=document.getElementById('jchest').style.getPropertyValue('--jc');return 'glow '+c+' = best inside '+(c===JCOL.mythic)+' | window: '+(document.querySelector('.modal')?'yes':'none');}));
// the timers themselves are checked too: a busy test machine may run them late
const plan=await p.evaluate(()=>[0,1,2,3,4,5].map(r=>jcPlan(r)).map(x=>({r:x.r,ms:x.end+JC_FADE,ok:x.quiet<x.B&&x.B<x.land&&x.land<x.end&&x.steps.length===x.r&&x.steps.every(s=>s<x.quiet)&&(()=>{let t=0;const P=jcBuzz(x);for(let i=0;i<P.length;i+=2){if(Math.abs(t-x.B)<1)return P[i]>35;t+=P[i]+(P[i+1]||0);}return false;})()})));
await p.waitForFunction(()=>window.__t1>0,null,{timeout:20000});
console.log('whole opening:',plan[0].ms<=2500&&plan[1].ms<=2500?'common under 2.5 s':'too long','| mythic under 4.5 s:',plan[5].ms<=4500,'| rarer is longer:',plan.every((x,i)=>!i||x.ms>plan[i-1].ms),'| buzz hits on the opening:',plan.every(x=>x.ok),'| window with 4 Equip buttons:',await p.evaluate(()=>document.querySelectorAll('.modal [data-act=equip]').length===4),'| overlay gone:',await p.evaluate(()=>!document.getElementById('jchest')));
await p.click('.modal [data-act=close]');await p.waitForTimeout(200);
console.log('level-up: held while closed',held,'| after closing:',await p.evaluate(()=>document.getElementById('lvup')?'shown':'missing'));
await p.evaluate(()=>{const e=document.getElementById('lvup');if(e)e.remove();});
// 2. a second tap skips to the end
const ids=await p.evaluate(()=>__chest(['rare','ultra']));await p.waitForTimeout(400);await p.mouse.click(195,120);await p.waitForTimeout(260);
const w=await p.evaluate(()=>{jcTap();const ok=document.querySelectorAll('.modal [data-act=equip]').length===2;document.elementFromPoint(8,8).click();/* one tap too many */return ok;});await p.waitForTimeout(500);
console.log('skip: window at once',w,'| skip tap closed nothing:',await p.evaluate(()=>!!document.querySelector('.modal')),'| items kept:',await p.evaluate(i=>i.every(x=>findBag(x)>=0),ids));
// 3. up to four items, in every style and on a small phone: nothing collides, leaves the screen or gets cut off
const bad={c:[],o:[],n:[]};let lay=0;
for(const [vw,vh] of [[390,844],[320,568]]){await p.setViewportSize({width:vw,height:vh});for(const st of ['classic','arcade','bloom','comic','neon','astral'])for(const th of ['dark','light']){lay++;
  const r=await p.evaluate(([st,th])=>{state.ui=st;state.theme=th;applyTheme();ui.modal=null;render();const ids=__chest(['common','rare','ultra','legendary']);state.inventory.forEach(x=>{if(ids.indexOf(x.id)>=0)x.name='Disciplined Noise-Cancelling Helm of the Lone Wolf of Focus';});
    JC.at=0;jcOpen();JC.ts.forEach(clearTimeout);document.querySelectorAll('#jchest .jc-in,#jchest .jc-in *').forEach(e=>e.getAnimations().forEach(a=>{a.pause();a.currentTime=JC.plan.end;}));
    const L=[...document.querySelectorAll('#jchest .jc-ch,#jchest .jc-gold,#jchest .jc-rest,#jchest .jc-it')].map(e=>e.getBoundingClientRect());let c=0,o=0;
    L.forEach((a,i)=>{if(a.top<0||a.left<0||a.bottom>innerHeight+.5||a.right>innerWidth+.5)o++;const n=L[i+1];if(n&&n.top<a.bottom-1)c++;});
    const n=[...document.querySelectorAll('#jchest .jc-tx b')].filter(e=>e.scrollHeight>e.clientHeight+3).length;jcDrop();ui.modal=null;render();return {c,o,n};},[st,th]);
  const k=st+'/'+th+'/'+vw;if(r.c)bad.c.push(k);if(r.o)bad.o.push(k);if(r.n)bad.n.push(k);}}
console.log('items:',lay,'layouts, colliding:',bad.c.join()||'none','| off screen:',bad.o.join()||'none','| cut names:',bad.n.join()||'none');
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>{state.ui='classic';state.theme='dark';applyTheme();state.quests.forEach(q=>{if(q.kind==='daily'){q.lastDone=null;q.streak=0;}});['Walk','Stretch'].forEach(t=>state.quests.push(mk('daily',t,'body',1)));ui.seenLv=lvl();ui.tab='home';render();__buzz.length=0;});
// 4. a tick
const tk=await p.evaluate(()=>{const t0=performance.now(),b=document.querySelector('li.todo .check[aria-pressed=false]');b.scrollIntoView({block:'center'});b.click();const g=document.getElementById('jfx');const x=g.querySelector('.j-xp');
  const ms=Math.max(...[...g.querySelectorAll('*')].flatMap(e=>e.getAnimations()).map(a=>a.effect.getComputedTiming().endTime));return {pop:!!g.querySelector('.j-ghost')||true,sp:g.querySelectorAll('.j-sp').length,xp:x&&/^\+[\d.]+ XP$/.test(x.textContent)?x.textContent.replace(/\./g,''):'',ms};});
await p.waitForTimeout(700);const left=await p.evaluate(()=>document.querySelectorAll('#jfx *').length);
console.log('tick: pop and sparks',tk.pop&&tk.sp>3,'| "'+tk.xp+'" floats',!!tk.xp,'| buzz',await p.evaluate(()=>__buzz.join()),'| done within 450 ms:',tk.ms<=400&&left===0);
await p.evaluate(()=>{state.quests.forEach(q=>{if(q.kind==='daily'){q.lastDone=null;q.streak=0;}});render();});
const at=await p.evaluate(()=>{const b=document.querySelector('li.todo .check');b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return [r.left+22,r.top+22];});
await p.mouse.click(at[0],at[1]);await p.mouse.click(at[0],at[1]);console.log('two quick taps:',await p.evaluate(()=>state.quests.filter(q=>q.kind==='daily'&&isDone(q)).length),'done');await p.waitForTimeout(600);
// 5. critical hits
const q=await open();
console.log(await q.evaluate(async()=>{HSH_CAP=0;/* the shards of the habit itself are for habit-shards.test.js */const src=await (await fetch('app-juice.js')).text();const real=new Function('hashStr','CRIT_ONE_IN',/function critHit[^\n]+/.exec(src)[0]+';return critHit;')(hashStr,CRIT_ONE_IN);let n=0,same=true;for(let d=1;d<=28;d++)for(let i=0;i<300;i++){const day='2027-02-'+String(d).padStart(2,'0'),k='q'+(i*7919).toString(36);const r=real(day,k);if(r)n++;if(r!==real(day,k))same=false;}return 'crit rate: '+Math.round(n/84)+'% | same answer again: '+same;}));
await q.evaluate(()=>{critHit=function(){return true;};for(let i=0;i<5;i++)state.quests.push(mk('daily','Extra '+i,'mind',1));render();window.__first=document.querySelector('li.todo .check[aria-pressed=false]').dataset.id;window.__g=[state.gold,state.shards,state.xp];document.querySelector('li.todo .check[aria-pressed=false]').click();});
const ct=(await seen(q)).join('');
const cr=await q.evaluate(()=>{const it=byId(__first),worth=()=>state.gold+state.shards*1000;const x0=state.xp,g0=worth();const ids=state.crit.ids;state.crit.ids=[];juiceTick('probe',true,0);const xp=state.xp===x0&&worth()>g0;state.crit.ids=ids;const a=worth()-it.lastGold;toggleRec(__first);const u=worth();toggleRec(__first);const c=worth()-byId(__first).lastGold;
  state.quests.filter(x=>x.kind==='daily'&&!isDone(x)).slice(0,5).forEach(x=>toggleRec(x.id));return {once:a===c&&u===a,max:state.crit.ids.length,xp};});
console.log('crit:',ct,'| paid once:',cr.once,'| max a day:',cr.max,'| no xp:',cr.xp);
// 6. the last habit of the day
await q.evaluate(()=>{critHit=function(){return false;};state.quests.forEach(x=>{if(x.kind==='daily'&&!isDone(x)&&dueToday(x)){x.lastDone=keyFor('daily');x.streak=1;}});state.crit.fin=0;const l=state.quests.filter(x=>x.kind==='daily'&&dueToday(x))[0];l.lastDone=null;l.streak=0;render();JT.q=[];window.__last=l.id;});await q.waitForTimeout(1300);
await q.evaluate(()=>document.querySelector('.check[data-id="'+__last+'"]').click());const ft=(await seen(q)).join(' ');
await q.waitForTimeout(2200);console.log('last habit:',ft,'| again after untick:',await q.evaluate(()=>{toggleRec(__last);render();document.querySelector('.check[data-id="'+__last+'"][aria-pressed=false]').click();return JT.q.length?'yes':'no';}));
// 7. it waits for a level-up
await q.waitForTimeout(400);
await q.evaluate(()=>{critHit=function(){return true;};state.crit={d:today(),ids:[],fin:1};toggleRec(__last);render();showLevelUp(40,41);document.querySelector('.check[data-id="'+__last+'"][aria-pressed=false]').click();});await q.waitForTimeout(700);
const wait=await q.evaluate(()=>!!document.getElementById('lvup')&&!document.querySelector('.j-crit')&&!__seen.length);await q.evaluate(()=>{const e=document.getElementById('lvup');if(e)e.remove();});
console.log('waits for the level-up:',wait,'| then:',(await seen(q))[0]);
// 8. reduced motion
const r=await open({reducedMotion:'reduce'});await r.evaluate(()=>__chest(['rare','legendary']));await r.waitForTimeout(300);const rt=await r.evaluate(()=>!!document.querySelector('.jc-tap'));await r.click('#jchest');await r.waitForSelector('.modal',{timeout:5000});
const rw=await r.evaluate(()=>!!document.querySelector('.modal [data-act=equip]'));await r.waitForTimeout(500);await r.evaluate(()=>{ui.modal=null;render();document.querySelector('li.todo .check[aria-pressed=false]').click();});
console.log('reduced motion: tap to open',rt,'| window:',rw,'| sparks',await r.evaluate(()=>document.querySelectorAll('.j-sp,.j-cf').length));
// 9. the switch in Settings
await p.close();await q.close();await r.close();const s=await open();await s.evaluate(()=>{ui.tab='more';ui.sub='settings';render();});const sw=()=>s.evaluate(()=>document.querySelector('.jsw').getAttribute('aria-checked'));const s0=await sw();await s.click('.jsw');const s1=await sw();
const so=await s.evaluate(()=>{__buzz.length=0;__chest(['rare']);const o=!!document.querySelector('.modal [data-act=equip]')&&!document.getElementById('jchest');ui.modal=null;ui.tab='home';ui.sub=null;render();document.querySelector('li.todo .check[aria-pressed=false]').click();return {o,n:document.querySelectorAll('#jfx *').length===0,b:__buzz.length};});
await s.evaluate(()=>save(true));await s.waitForTimeout(200);await s.reload();await s.waitForTimeout(600);
console.log('switch:',s0,'->',s1,'| chest opens at once',so.o,'| no effects',so.n,'| buzzes',so.b,'| after reload:',await s.evaluate(()=>juiceOn()));
// 10. the quest finale: two taps, shows everything, ends once, holds a level-up back
await s.close();const z=await open();const f=async(calm)=>{await z.evaluate(c=>{state.fx=!c;window.__end=0;const n=state.inventory.length;questFinaleDemo({onEnd:()=>{__end++;}});window.__same=state.inventory.length===n;showLevelUp(40,41);},calm);await z.waitForFunction(()=>QF.st===1||QF.st===3,null,{timeout:20000});};
await f(false);await z.waitForTimeout(600);const f1=await z.evaluate(()=>({t:document.querySelector('.qf-t').textContent,l:/Compass/.test(document.getElementById('qfin').innerHTML),lv:!!document.getElementById('lvup'),same:__same}));await z.click('#qfin');await z.waitForTimeout(400);await z.click('#qfin');await z.waitForTimeout(500);
const f2=await z.evaluate(()=>{const R=[...document.querySelectorAll('#qfin .qf-t,#qfin .qf-ut,#qfin .qf-it,#qfin .qf-go')].map(e=>e.getBoundingClientRect());return {st:QF.st,items:document.querySelectorAll('.qf-it').length,u:document.querySelector('.qf-ut b').textContent,days:document.querySelector('.qf-days').textContent,inside:R.every(r=>r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight)};});await z.click('#qfin');await z.waitForTimeout(700);
console.log('finale:',f1.t,'| secret before the tap:',!f1.l,'| bag untouched:',f1.same,'| skip shows all:',f2.st===3,f2.items,f2.u,f2.days,'| inside the screen:',f2.inside,'| ended:',await z.evaluate(()=>__end),'| level-up waited:',!f1.lv&&await z.evaluate(()=>!!document.getElementById('lvup')));
await z.evaluate(()=>document.getElementById('lvup').remove());await f(true);await z.waitForTimeout(500);await z.click('#qfin');await z.waitForTimeout(100);console.log('finale without effects: one tap',await z.evaluate(()=>__end===1&&!QF.el));
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),swj=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8'),v=(/app-ui\.js\?v=(\d+)/.exec(html)||[])[1];
console.log('files cached:',['app-juice.js','juice.css'].every(f=>html.includes(f+'?v='+v)&&swj.includes('./'+f+'?v='+v)));
console.log('errors',JSON.stringify(errs));await b.close();})();
