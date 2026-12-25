const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// New players: the Dungeon is open from level 1, the Shop at 6, gear upgrades at 10. Until then they are not on the screen. Reaching a level opens them with a message.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(1500);
const lv=()=>p.evaluate(()=>BOSS.levelFor(window.__ql.state.xp,99));
const ck=async s=>{await p.evaluate(s=>document.querySelector(s).click(),s);await p.waitForTimeout(300);};
console.log('level',await lv());
await ck('.nb[data-id="dungeon"]');console.log('dungeon at level 1:',await p.evaluate(()=>!document.querySelector('.lockc')&&!document.querySelector('.nb[data-id="dungeon"]').classList.contains('lk')),'first boss win chance over 85%:',await p.evaluate(()=>BOSS.winChance(heroObj(),BOSS.ORDER[0],300)>0.85));
await ck('.nb[data-id="hero"]');console.log('hero shop button:',await p.evaluate(()=>!!document.querySelector('.hshop')),'upgrades hidden:',await p.evaluate(()=>{ui.modal={type:'item',id:'e:weapon'};render();const r=!document.querySelector('.modal .upr,.modal .gx');ui.modal=null;render();return r;}));
// no Shop row in More before it opens; a link to it only shows a message
await ck('.nb[data-id="more"]');console.log('more shop row:',await p.evaluate(()=>document.querySelector('.mrow[data-id="shop"]')?'there':'hidden'));
await p.evaluate(()=>{const x=document.createElement('button');x.dataset.act='go';x.dataset.id='shop';x.id='shoplink';document.body.appendChild(x);});
await ck('#shoplink');console.log('shop blocked:',await p.evaluate(()=>!document.querySelector('[data-act="buy-pot"]')),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
// reach level 6: Dungeon and Shop open, with a message
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(6);window.__ql.commit();});await p.waitForTimeout(3600);
console.log('level',await lv(),'toast:',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent||''));
await ck('.nb[data-id="dungeon"]');console.log('dungeon open:',await p.evaluate(()=>!document.querySelector('.lockc')&&!!document.querySelector('[data-act="enter"]')));
await ck('.nb[data-id="hero"]');await ck('.hshop');console.log('shop open:',await p.evaluate(()=>!!document.querySelector('[data-act="buy-pot"]')));
await ck('[data-act="go"][data-id=""]');console.log('shop back goes to:',await p.evaluate(()=>ui.tab+(ui.sub?'/'+ui.sub:'')));
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(10);window.__ql.commit();});await p.waitForTimeout(3600);
await ck('.nb[data-id="hero"]');console.log('upgrades toast:',await p.evaluate(()=>document.getElementById('toast').textContent),'| open:',await p.evaluate(()=>{ui.modal={type:'item',id:'e:weapon'};render();const r=!!document.querySelector('.modal .upr')&&!!document.querySelector('.modal .gx');ui.modal=null;render();return r;}));
// whoever had them open under the old levels (5 and 8) keeps them; the first mythic is behind level 13
console.log('old players:',await p.evaluate(()=>[4,6,9].map(l=>{const o=JSON.parse(JSON.stringify(state));delete o.opn;o.xp=BOSS.cumXp(l);const s=normalize(o);return l+':'+Object.keys(s.opn).join('+');}).join(' ')),'| first mythic boss:',await p.evaluate(()=>BOSS.BOSSES[0].recLevel+' '+(BOSS.ORDER.indexOf(0))+' before it, chest mythic below: '+LOOT.mythicOdds(12,30)+' at: '+(LOOT.mythicOdds(13,0)>0)+' levels agree: '+BOSS.BOSSES.slice(0,9).every((b,i)=>MYTHIC.dropLevel(i)===b.recLevel)));
console.log('old climber:',await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(state));delete o.opn;o.xp=BOSS.cumXp(14);o.bossesDefeated=[18,0,19,20,1];o.bossChests=[];o.climb=3;const s=normalize(o),d=s.bossesDefeated,ix=realmOrder(false).map(i=>d.indexOf(i)>=0);const again=normalize(s);return 'gaps '+ix.slice(0,d.length).filter(x=>!x).length+' beaten '+d.length+' chests '+s.bossChests.length+' | again '+again.bossesDefeated.length+' '+again.bossChests.length+' | nobody beaten '+(()=>{const n=JSON.parse(JSON.stringify(state));delete n.opn;n.bossesDefeated=[];n.bossChests=[];const z=normalize(n);return z.bossesDefeated.length+' '+z.bossChests.length;})()+' | level kept '+(BOSS.levelFor(s.xp,99)===14);}));
console.log('errors',JSON.stringify(errs));await b.close();})();
