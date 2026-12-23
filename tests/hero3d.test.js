const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The 3D hero: it loads, wears what is equipped (kind, rarity, name), changes at once on Home and Hero, and falls back to the flat hero and the old icons.
const {chromium}=require('playwright');
const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
(async()=>{const b=await chromium.launch({args:GL});const errs=[];
const open=async(init,block)=>{const c=await b.newContext({viewport:{width:390,height:844}});if(init)await c.addInitScript(init);const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(/VIEWER set failed|^part /.test(m.text()))errs.push(m.text());});
  await p.route('**/fonts.*/**',r=>r.abort());if(block)await p.route(block,r=>r.fulfill({status:404,body:''}));await p.goto(APP);await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1200);return p;};
const p=await open();
console.log('viewer live on home:',await p.evaluate(()=>!!V.inst&&!!V.inst._dbg().hero&&document.getElementById('viewer3d').classList.contains('live')&&!!document.querySelector('#viewer3d canvas')));
await p.evaluate(()=>{V.inst.pause();window.__sets=[];const o=V.inst.set;V.inst.set=c=>{window.__sets.push(JSON.parse(JSON.stringify(c)));return o(c);};
  const S=window.__ql.state,mk=(slot,rarity,name)=>Object.assign(LOOT.makeItem(slot,rarity,10),{name});S.equipped={weapon:mk('weapon','rare','Silver Habit Hammer'),helm:mk('helm','ultra','Gilded Focus Hood'),chest:mk('chest','common','Plain Hoodie'),legs:mk('legs','uncommon','Tidy Greaves'),boots:mk('boots','legendary','Eternal Trail Shoes'),trinket:{mythic:'m_hydra'}};window.__ql.commit();});await p.waitForTimeout(400);
console.log('all slots:',await p.evaluate(()=>{const e=window.__sets.pop().equipped;return Object.keys(e).sort().map(k=>k+'='+e[k].kind+'/'+e[k].rarity).join(' ')+' | names: '+Object.keys(e).every(k=>!!e[k].name&&!!e[k].seed)+' | mythic: '+e.trinket.name;}));
console.log('unequip:',await p.evaluate(()=>{const h=V.inst._dbg().hero;window.__ql.state.equipped.weapon=null;window.__ql.commit();return window.__sets.pop().equipped.weapon===null&&V.inst._dbg().hero!==h;}));
await p.evaluate(()=>{window.__ql.state.inventory=[Object.assign(LOOT.makeItem('weapon','rare',10),{name:'Steel Timer Bow',id:'bow1'})];window.__ql.commit();document.querySelector('.nb[data-id=hero]').click();});await p.waitForTimeout(300);
await p.click('.hd-store');await p.waitForTimeout(200);/* Storage is its own page */await p.evaluate(()=>{document.querySelector('.srh[data-id=bow1]').click();document.querySelector('.bsheet [data-act=equip][data-id=bow1]').click();});await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.nb[data-id=hero]').click());await p.waitForTimeout(300);
await p.evaluate(()=>{const o=V.inst.set;V.inst.set=c=>{window.__sets.push(JSON.parse(JSON.stringify(c)));return o(c);};window.__ql.commit();});/* a new viewer after the visit to Storage */
console.log('equipped with the button on Hero:',await p.evaluate(()=>window.__sets.pop().equipped.weapon.kind+' | live: '+document.getElementById('viewer3d').classList.contains('live')));
// every slot that has models must change the picture for each of its kinds and rarities
console.log('every model builds:',await p.evaluate(()=>{const bad=[];let n=0;for(const s of Object.keys(VIEWER.PARTS))for(const kind of VIEWER.PARTS[s].KINDS)for(let r=0;r<6;r++){n++;let q=null;try{q=VIEWER.PARTS[s].build({slot:s,kind,r,name:'x',seed:7,colors:{},eq:{},tier:1});}catch(e){}if(!q||!q.add||!Object.keys(q.add).length)bad.push(s+'-'+kind+'-'+r);}return (bad.length?'BAD '+bad.join(' '):'true')+' ('+n+')';}));
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(6);window.__ql.commit();document.querySelector('.nb[data-id=dungeon]').click();});await p.waitForTimeout(300);await p.evaluate(()=>fightGo(18));await p.waitForFunction(()=>document.querySelector('.a-hero .a-h3d'),null,{timeout:15000}).catch(()=>{});
console.log('arena picture:',await p.evaluate(()=>{const i=document.querySelector('.a-hero img.a-h3d');return !!i&&i.naturalWidth>0&&V.inst===null;}));
// back on Home the viewer starts again
await p.evaluate(()=>document.querySelector('.nb[data-id=home]').click());await p.waitForTimeout(400);console.log('home again:',await p.evaluate(()=>!!V.inst&&document.querySelectorAll('#viewer3d canvas').length===1));
// a viewer that cannot start: the flat hero stays, no icon file: old sprite or line icon
const q=await open(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a);};},'**/icons3d/**');
console.log('no 3D: flat hero:',await q.evaluate(()=>!V.inst&&!document.getElementById('viewer3d').classList.contains('live')&&!!document.querySelector('.fbh svg')));
await q.evaluate(()=>{const S=window.__ql.state,mk=(slot,rarity,name)=>Object.assign(LOOT.makeItem(slot,rarity,10),{name});S.equipped.weapon=mk('weapon','rare','Silver Planner Blade');S.equipped.chest=mk('chest','common','Plain Hoodie');window.__ql.commit();document.querySelector('.nb[data-id=hero]').click();});await q.waitForTimeout(700);
console.log('missing icons:',await q.evaluate(()=>{const c=s=>document.querySelector('.pd-c[data-id='+s+']'),w=c('weapon').querySelector('img.spr'),h=c('chest').querySelector('svg.gico path');return (w?w.getAttribute('src').replace(/-\d+/,''):'none')+' | '+(!!h&&h.getAttribute('d')===GEARICON.path({slot:'chest',name:'Plain Hoodie'}));}));
console.log('errors',JSON.stringify(errs));await b.close();})();
