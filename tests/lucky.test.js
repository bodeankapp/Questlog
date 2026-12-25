const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The lucky chest: now and then the best item turns into a better one. Once per chest, never on gifts or rewards, never on mythics and set pieces, and the pile of gear stays the same size.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860},deviceScaleFactor:1.5});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1200);
await p.evaluate(()=>{state.onb=1;state.tourDone=1;state.xp=BOSS.cumXp(20);state.chestsOpened=9;state.inventory=[];commit();});
const stat=await p.evaluate(()=>{const R=['common','uncommon','rare','ultra','legendary'];let hit=0,up=0,better=0,worn=0,same=0,gap=0,max=0,n=4000,dup=0;const rr=Math.random;state.lkN=0;
 for(let i=0;i<n;i++){state.inventory=[];const its=[0,1,2].map(()=>LOOT.rollChest(20,0,null,null,LOOT.WEEKLY_MODS));its.forEach(x=>state.inventory.push(x));const best=its.filter(x=>x.rarity!=='legendary'&&x.rarity!=='mythic'&&!x.mythic).sort((a,b)=>LOOT.itemScore(b)-LOOT.itemScore(a))[0];
  const m={type:'loot',ids:its.map(itemId)};luckRoll(m);const again=JSON.stringify(m);luckRoll(m);if(JSON.stringify(m)!==again)dup++;gap++;
  if(m.lk){hit++;max=Math.max(max,gap);gap=0;const t=state.inventory[findBag(m.lk.id)];if(R.indexOf(t.rarity)>R.indexOf(m.lk.from.rarity))up++;if(LOOT.itemScore(t)>LOOT.itemScore(m.lk.from))better++;if(LOOT.itemScore(m.lk.from)===LOOT.itemScore(best)&&t.slot===m.lk.from.slot)same++;}
  if(state.inventory.length!==3||m.ids.some(id=>findBag(id)<0))dup++;}
 state.inventory=[];return {why:[hit,up,better,same],rate:hit/n,all:up===hit&&better===hit&&same===hit,max,dup};});
if(process.env.SHOT)console.log(stat);
console.log('lucky:',stat.rate>.07&&stat.rate<.16,'| always better, same slot, best item:',stat.all,'| longest wait ok:',stat.max<=20,'| twice or lost:',stat.dup);
console.log('never:',await p.evaluate(()=>{const mk=(o,it)=>{state.inventory=[it||LOOT.makeItem('helm','rare',20)];state.lkN=99;const m=Object.assign({type:'loot',ids:[itemId(state.inventory[0])]},o);luckRoll(m);return !!m.lk;};const r=[mk({juiced:true}),mk({nolk:1}),mk({},{mythic:'m_snooze',il:20}),mk({},SETS.make('snooze','helm',20,()=>.5)),mk({},LOOT.makeItem('helm','legendary',20))];const yes=mk({});const c=state.chestsOpened;state.chestsOpened=2;const first=mk({});state.chestsOpened=c;state.inventory=[];return r.join()+' | normal '+yes+' | first chests '+first;}));
// the real thing: a daily chest that is lucky
const open=()=>p.evaluate(()=>{state.inventory=[LOOT.makeItem('helm','rare',20)];state.lkN=99;const r=Math.random;ui.modal={type:'loot',ids:[itemId(state.inventory[0])],title:'Daily chest',note:'+20 gold'};commit();window.__m=ui.modal;return ui.modal.lk.from.name;});
const from=await open();await p.waitForTimeout(400);
await p.evaluate(()=>{const c=document.querySelector('.jc');if(c)c.click();});let seen=[];for(let i=0;i<45;i++){const s=await p.evaluate(()=>[(document.querySelector('.jc-it b')||{}).textContent||'',!!document.querySelector('.jc-lkt'),!!document.querySelector('.lk-say')].join('|'));if(seen[seen.length-1]!==s){seen.push(s);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-'+seen.length+'.png'});}await p.waitForTimeout(150);}
const to=await p.evaluate(()=>state.inventory[0].name);const f=seen.findIndex(s=>s.startsWith(from+'|')),t=seen.findIndex(s=>s.startsWith(to+'|true'));
console.log('first the old one, then the better one:',f>=0&&t>f,'| window says it:',/true$/.test(seen[seen.length-1]));if(process.env.SHOT){console.log(from,to,seen);await p.screenshot({path:process.env.SHOT+'-end.png'});}
console.log('window:',await p.evaluate(()=>document.querySelector('.lk-say').textContent.replace(/\s+/g,' ')==='Lucky! '+__m.lk.from.name+' became something better.'));
// effects off: straight to the window, with the line
await p.evaluate(()=>{ui.modal=null;commit();});await p.emulateMedia({reducedMotion:'reduce'});await open();await p.waitForTimeout(300);await p.evaluate(()=>{const c=document.querySelector('.jc');if(c)c.click();});await p.waitForTimeout(900);console.log('reduced motion:',await p.evaluate(()=>!!document.querySelector('.lk-say')+' left over '+!!document.querySelector('.jc')));
console.log('odds shown:',await p.evaluate(()=>/%|chance/.test(document.querySelector('.lk-say').textContent)));
console.log('errors',JSON.stringify(errs));await b.close();})();
