const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The small "!" badges (app-new.js): they lead from the bottom bar to the new thing and clear once it was opened.
const {chromium}=require('playwright');
const DAY=864e5;
const old={name:'Dean',onb:1,tourDone:1,xp:30000,totalCompleted:80,gold:900,shards:60,stats:{body:900,mind:400,craft:0,career:50,spirit:0},quests:[{id:'h1',kind:'daily',title:'Read',stat:'mind',effort:1}],
  achievements:{streak_7:1,boss_1:1},lore:{seen:{tick:'2026-01-02'}},bossesDefeated:[0],inventory:[]};
(async()=>{const b=await chromium.launch();const errs=[];
const open=async seed=>{const c=await b.newContext({viewport:{width:390,height:844}});
  await c.addInitScript(s=>{if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
  await p.goto(APP);await p.waitForTimeout(1500);return p;};
// every badge on screen, named by the element that carries it
const marks=p=>p.evaluate(()=>{const o=[...document.querySelectorAll('.nwb')].map(x=>{const e=x.closest('button,.upi,[data-act]');return e.classList.contains('nb')?'nav-'+e.dataset.id:e.classList.contains('hadj')?'adjust':e.classList.contains('hshop')?'hero-shop':e.classList.contains('nw-jump')?'jump':e.classList.contains('upi')?'skillrow-'+e.dataset.sk:(e.dataset.act||'lore')+':'+(e.dataset.lore||e.dataset.id||'').replace(/^(t-).*/,'$1');});
  const twice=[...document.querySelectorAll('#app button')].filter(e=>e.querySelectorAll('.nwb').length>1).length;return (o.join(',')||'none')+(twice?' TWICE '+twice:'');});
const go=(p,t,s)=>p.evaluate(([t,s])=>{document.querySelector('.nb[data-id="'+t+'"]').click();if(s)document.querySelector(s).click();},[t,s||'']);
const ck=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);
const item=(p,id,slot,rar,lv)=>p.evaluate(([id,slot,rar,lv])=>{const it=LOOT.makeItem(slot,rar,lv,()=>0.5);it.id=id;bagAdd(it);commit();},[id,slot,rar,lv]);

/* an existing save: nothing starts out marked, on any page */
let p=await open(old);const seen=[];
for(const [t,s] of [['home'],['hero'],['dungeon'],['plan'],['more'],['more','.mrow[data-id="ach"]']]){await go(p,t,s);seen.push(await marks(p));}
for(const t of ['troph','stats'])await ck(p,'.sg[data-id="'+t+'"]');await go(p,'more','.mrow[data-id="pets"]');seen.push(await marks(p));await ck(p,'.sg[data-id="bgs"]');seen.push(await marks(p));
console.log('old save:',[...new Set(seen)].join('|'),'| start known:',await p.evaluate(()=>{const n=state.news;return Object.keys(n.k).length===0&&n.b.u.includes('b:forest')&&n.b.u.includes('l:tick')&&n.b.u.includes('f:shop')&&n.b.o===1;}));

/* a new item: tab, then Adjust gear and Storage, then its row */
await go(p,'home');await item(p,'t-a','helm','common',1);console.log('item, on home:',await marks(p));
console.log('labels:',await p.evaluate(()=>document.querySelector('.nb[data-id="hero"]').getAttribute('aria-label')+' | '+document.querySelector('.nwb').getAttribute('aria-label')));
await go(p,'hero');console.log('item, on hero:',await marks(p));await ck(p,'.hd-store');console.log('item, in storage:',await marks(p));
await p.evaluate(()=>{render();render();});console.log('after re-render:',await marks(p),'| pops again:',await p.evaluate(()=>!!document.querySelector('.nw-pop')));
await go(p,'home');await go(p,'hero','.hd-store');console.log('page only is not enough:',await marks(p));
await ck(p,'.srh[data-id="t-a"]');await ck(p,'[data-act="close"]');console.log('item opened:',await marks(p));await go(p,'home');console.log('back home:',await marks(p));
/* better than what is worn: its own colour, seen through Better gear too */
await item(p,'t-b','weapon','legendary',40);await go(p,'hero','.hd-store');console.log('better item:',await p.evaluate(()=>{const e=document.querySelector('.srh[data-id="t-b"]');return !!e.querySelector('.gt-b')+' '+(getComputedStyle(e.querySelector('.nwb')).display==='none');}));
await go(p,'hero');await p.evaluate(()=>{document.querySelector('.pd-c[data-id="weapon"]').click();document.querySelector('.bsheet .srh[data-id="t-b"]').click();document.querySelector('[data-act="close"]').click();});console.log('seen in better gear:',await marks(p));

/* ignored for 7 days: gone, also after a reload */
await item(p,'t-c','boots','common',1);await p.evaluate(d=>{state.news.k['i:t-c']=Date.now()-6.9*d;render();},DAY);await go(p,'home');const d6=await marks(p);
await p.evaluate(d=>{state.news.k['i:t-c']=Date.now()-7.1*d;render();},DAY);console.log('almost 7 days:',d6,'| after 7 days:',await marks(p));
await item(p,'t-d','legs','common',1);await p.reload();await p.waitForTimeout(1200);console.log('kept after reload:',await marks(p),'| old one pruned:',await p.evaluate(()=>!state.news.k['i:t-c']));
/* the save goes through the online copy and back */
console.log('survives sync:',await p.evaluate(()=>{const before=clHash(),w=normalize(clWire(state));const same=JSON.stringify(w.news)===JSON.stringify(state.news);seenNew('i:t-d');return same+' | looking is no upload: '+(clHash()===before);}));
/* sold: nothing left to point at */
await item(p,'t-e','legs','common',1);await p.evaluate(()=>salvage('t-e'));console.log('sold:',await marks(p));
console.log('cap:',await p.evaluate(()=>{for(let i=0;i<60;i++)newMark('b:x'+i);const n=Object.keys(state.news.k).length;state.news.k={};render();return n;}));

/* skills: first level-up, then every 10 levels, on the i next to Attributes */
const skill=(k,l)=>p.evaluate(([k,l])=>{state.stats[k]=BOSS.cumXp(l)*0.5+1;commit();},[k,l]);
/* the fifth skill earns All Trades, and that opens a world: here it was already open, so only the skill is new */
await p.evaluate(()=>{state.achievements.well_rounded=1;const u=state.news.b.u;if(u.indexOf('b:set-golem')<0)u.push('b:set-golem');save();});
await skill('craft',2);console.log('first skill level:',await p.evaluate(()=>Object.keys(state.news.k).join()),'|',await marks(p));
await go(p,'hero');console.log('on hero:',await marks(p));await ck(p,'.hs-pow');console.log('i opened:',await p.evaluate(()=>{const l=[...document.querySelectorAll('.is-at .nwb')];return l.length+' '+(l[0]?l[0].parentNode.textContent.trim().toLowerCase():'');}));
await ck(p,'[data-act="close"]');console.log('closed:',await marks(p));
const lv=[];for(const l of [3,9,10,11,20]){await skill('craft',l);lv.push(l+(await p.evaluate(()=>isNew('s:craft'))?'!':''));await p.evaluate(()=>seenNew('s:craft'));}
await skill('craft',18);await skill('craft',20);console.log('skill levels:',lv.join(' '),'| undo and redo:',await p.evaluate(()=>isNew('s:craft')));

/* a background and a companion: More, Trophies, Collection, the card */
await go(p,'home');await p.evaluate(()=>{state.achievements.streak_100=1;state.compOwned.push('kraken');commit();});await p.waitForTimeout(100);
const way=[await marks(p)];await go(p,'more');way.push(await marks(p));await ck(p,'.mrow[data-id="pets"]');way.push(await marks(p));console.log('customize:',way.join(' > '));
await ck(p,'.petc[data-id="kraken"]');await ck(p,'[data-act="close"]');console.log('companion opened:',await marks(p));
await ck(p,'.sg[data-id="bgs"]');console.log('backgrounds:',await marks(p));await p.evaluate(()=>{const j=document.querySelector('.nw-jump');if(j)j.click();});await p.waitForTimeout(3200);await p.evaluate(()=>render());console.log('background in view:',await marks(p));

/* a boss: beatable and not yet entered */
await p.evaluate(()=>{const i=realmOrder(false).find(x=>!bDead(x)&&bUnlocked(x));state.news.b.u=state.news.b.u.filter(k=>k!=='o:'+i);window.__i=i;state.xp=BOSS.cumXp(60);SLOTS.forEach(s=>state.equipped[s]=LOOT.makeItem(s,'legendary',60));commit();});await p.waitForTimeout(1500);
await go(p,'dungeon');console.log('boss:',(await marks(p)).replace(/enter:\d+/,'enter'));await ck(p,'.fl.now');await go(p,'dungeon');console.log('boss entered:',await marks(p));

/* a new player: level 5 opens the Shop, level 8 the Forge, then the first upgrade */
p=await open({name:'Mia',onb:1,tourDone:1,xp:0,quests:[{id:'h1',kind:'daily',title:'Read',stat:'mind',effort:1}]});
await go(p,'more');console.log('new player:',await marks(p),'| shop row:',await p.evaluate(()=>{const r=document.querySelector('.mrow[data-id="shop"]');return r.classList.contains('lk')+' '+r.innerText.replace(/\s+/g,' ').trim();}));
await ck(p,'.mrow[data-id="shop"]');console.log('locked tap:',await p.evaluate(()=>(ui.sub||'stays')+' '+document.querySelector('#toast').textContent));
await p.evaluate(()=>{state.xp=BOSS.cumXp(5);state.stats.spirit=BOSS.cumXp(3);/* a skill level as well */commit();});await p.waitForTimeout(3300);console.log('level 5:',await marks(p));await go(p,'hero');console.log('shop, on hero:',await marks(p));
await go(p,'more','.mrow[data-id="shop"]');console.log('from More:',await p.evaluate(()=>ui.sub+' '+!!document.querySelector('[data-act="buy-pot"]')));await ck(p,'[data-act="go"][data-id=""]');console.log('back:',await p.evaluate(()=>ui.tab+' '+(ui.sub||'-')),'|',await marks(p));
await go(p,'hero','.hshop');await ck(p,'[data-act="go"][data-id=""]');console.log('back to hero:',await p.evaluate(()=>ui.tab+' '+(ui.sub||'-')));
await p.evaluate(()=>{state.shards=20;state.xp=BOSS.cumXp(8);commit();});await go(p,'hero');console.log('forge:',await marks(p));await ck(p,'.hd-forge');await p.evaluate(()=>commit());await go(p,'hero');console.log('then first upgrade:',await marks(p));
await ck(p,'.pd-c[data-id="weapon"]');await ck(p,'[data-act="close"]');console.log('slot open:',await marks(p));
console.log('errors',JSON.stringify(errs));await b.close();})();
