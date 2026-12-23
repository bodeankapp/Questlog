const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The companion reacts to today's habits; share cards are made and saved; gear shows an icon for its kind.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);
const bub=()=>p.evaluate(()=>{const e=document.getElementById('cbub');return (e&&!e.hidden?e.querySelector('.cbub-t').innerText:'none')+' | '+document.querySelector('.stage3d.home3d').className.replace(' live','');});
console.log('start:',await bub());
await p.evaluate(()=>document.querySelector('li.todo .check').click());await p.waitForTimeout(400);console.log('one done:',await bub());
await p.evaluate(()=>document.querySelector('li.todo:not(.done) .check').click());
// finishing the day can also level you up: the message then waits until the level-up screen is gone
for(let i=0;i<20;i++){await p.waitForTimeout(400);if(!/^none/.test(await bub()))break;}console.log('all done:',await bub());
for(const k of ['level','streak','year']){const ok=await p.evaluate(k=>{const cv=shareCanvas(k);return cv.width+'x'+cv.height+':'+(cv.toDataURL('image/png').length>20000);},k);console.log('card',k,ok);}
await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>{document.querySelector('[data-act="go"][data-id="ach"]').click();document.querySelector('[data-act="go"][data-id="stats"]').click();});await p.waitForTimeout(300);
const [dl]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null),p.evaluate(()=>document.querySelector('[data-act="share"][data-id="level"]').click())]);
console.log('download:',dl&&dl.suggestedFilename());
// gear icons
console.log('kinds:',await p.evaluate(()=>['Planner Blade','Habit Hammer','Timer Bow'].map(n=>GEARICON.kind({slot:'weapon',name:'Steady '+n})).join(',')+' '+GEARICON.kind({slot:'boots',name:'Swift Trail Shoes'})+' '+GEARICON.kind({slot:'trinket',name:'Old Pocket Watch of Dawn'})));
await p.evaluate(()=>{const S=window.__ql.state;S.xp=BOSS.cumXp(10);S.equipped.weapon=LOOT.makeItem('weapon','rare',10);S.inventory.push(LOOT.makeItem('boots','ultra',10));window.__ql.commit();});await p.waitForTimeout(3500);
await p.evaluate(()=>document.querySelector('.nb[data-id="hero"]').click());await p.waitForTimeout(500);
console.log('weapon tile icon matches item:',await p.evaluate(()=>{const w=window.__ql.state.equipped.weapon,cell=document.querySelector('[data-act="eqsel"][data-id="weapon"]'),sp=typeof SPRITE!=='undefined'&&SPRITE.forItem(w);if(sp){if(/^icons3d/.test(sp)&&!/^icons3d\/weapon-[a-z]+-2\.webp$/.test(sp))return false;const im=cell.querySelector('img.spr');return !!im&&im.getAttribute('src')===sp;}const d=cell.querySelector('path').getAttribute('d');return d===GEARICON.path(w);}),
 '| storage row icon:',await p.evaluate(()=>{document.querySelector('.hd-store').click();return !!document.querySelector('.srow .sic svg.gico, .srow .sic img.spr');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
