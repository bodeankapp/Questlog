// Equip the last piece out of a chest: the window closes by itself and you are back where you opened it.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(800);
await p.evaluate(()=>{showLevelUp=celebrate=function(){};state.onb=1;state.tourDone=true;state.tickHint=null;state.xp=BOSS.cumXp(20);commit();});
const run=(tab,sub,slots)=>p.evaluate(async([tab,sub,slots])=>{ui.modal=null;ui.tab=tab;ui.sub=sub;state.inventory=[];const its=slots.map(s=>LOOT.makeItem(s,'rare',20));its.forEach(bagAdd);ui.modal={type:'loot',ids:its.map(itemId),title:'Test',juiced:true};render();const out=[];
  for(let i=0;i<slots.length;i++){const e=document.querySelector('.modal [data-act="equip"]');out.push(!!e);if(e)e.click();await new Promise(r=>setTimeout(r,120));}
  return out.join()+' open '+!!ui.modal+' window '+!!document.querySelector('.modal')+' at '+ui.tab+'/'+(ui.sub||'')+' last on '+(itemId(state.equipped[slots[slots.length-1]])===itemId(its[its.length-1]));},[tab,sub,slots]);
console.log('three pieces from Home:',await run('home',null,['helm','boots','weapon']));
console.log('two for one slot from Hero:',await run('hero',null,['helm','helm']));
console.log('one from Storage:',await run('hero','store',['chest']));
console.log('halfway it stays:',await p.evaluate(()=>{state.inventory=[];const its=['helm','legs'].map(s=>LOOT.makeItem(s,'rare',20));its.forEach(bagAdd);ui.modal={type:'loot',ids:its.map(itemId),title:'Test',juiced:true};render();document.querySelector('.modal [data-act="equip"]').click();return !!ui.modal+' '+/Equipped\./.test(document.querySelector('.modal').innerText);}));
console.log('errors',JSON.stringify(errs));await b.close();})();
