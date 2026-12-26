const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Tapping a companion in the Collection opens its detail view: art, name, a short bio, level, XP bar,
// total XP, bonus, boss strike share, boss counters, "Set as companion" and, for locked ones, how to unlock.
const {chromium}=require('playwright');
const SHOTS='/home/claude/style-shots';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);
// chick at level 5 plus 40 XP, one boss fight so the counters move
await p.evaluate(()=>{const S=window.__ql.state;(S.compXp||(S.compXp={})).chick=petCum(5)+40;S.xp=BOSS.cumXp(12);window.__ql.commit();});
const fight=await p.evaluate(()=>{fightBoss(0);const r=window.__ql.state.compStats.chick,m=ui.modal,sum=Math.round(m.res.frames.reduce((a,f)=>a+(+f.pDealt||0),0));ui.modal=null;window.__ql.render();return r.fights+' fights, dmg matches frames: '+(r.dmg===sum&&sum>0)+', wins '+r.wins+' (won: '+m.res.win+')';});
console.log('counters after one fight:',fight);
await p.evaluate(()=>{window.__ql.state.compOwned.push('fox');window.__ql.commit();});
await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);
await p.evaluate(()=>{document.querySelector('[data-act="go"][data-id="pets"]').click();});await p.waitForTimeout(300);
console.log('cards tappable:',await p.evaluate(()=>[...document.querySelectorAll('.petc')].filter(x=>!x.disabled&&x.dataset.act==='pet-info').length+'/'+COMP.LIST.filter(c=>!c.sea).length));
const read=()=>p.evaluate(()=>{const d=document.querySelector('.modal [role=dialog]');if(!d)return null;const t=s=>{const e=d.querySelector(s);return e?e.textContent.trim():'';};
  return {art:!!d.querySelector('.cpd-art img'),name:t('.cpd-n'),bio:t('.cpd-bio'),tag:t('.cpd-tag'),lv:t('.cpd-lv'),xp:t('.cpd-xp'),bar:(d.querySelector('.cpd-box .bar i')||{style:{}}).style.width,
    rows:[...d.querySelectorAll('.cpd-r')].map(r=>r.children[0].textContent+'='+r.children[1].textContent).join(' | '),set:!!d.querySelector('[data-act="pet"]')};});
await p.evaluate(()=>document.querySelector('.petc[data-id="chick"]').click());await p.waitForTimeout(300);
console.log('closed first:',await p.evaluate(()=>!document.querySelector('.cpd-r,.ptr')&&!document.querySelector('.cpd-g')));await p.evaluate(()=>document.querySelector('.cpd-m').click());await p.waitForTimeout(200);
const ch=await read();
const exp=await p.evaluate(()=>{const L=petLv('chick'),a=petCum(L),z=petCum(L+1);return {lv:L+' / '+PET_MAX,xp:fmtN(petXpOf('chick')-a)+' / '+fmtN(z-a)+' XP to level '+(L+1),bar:petProg('chick').pct+'%',tot:fmtN(petXpOf('chick')),
  bonus:COMP.boostParts(petBoost('chick')).join(' · '),str:Math.round(petMult(L)*100)+'% of base',strike:Math.round(petPct(L)*100)+'% of your hit',dmg:fmtN(window.__ql.state.compStats.chick.dmg)};});
console.log('chick:',ch.name,'| art',ch.art,'| tag',ch.tag,'| bio',ch.bio.length>20);
console.log('level ok:',ch.lv===exp.lv,ch.lv,'| xp ok:',ch.xp===exp.xp,ch.xp,'| bar ok:',ch.bar===exp.bar);
console.log('rows:',ch.rows);
console.log('rows ok:',[ 'Total XP='+exp.tot,'Bonus='+exp.bonus,'Bonus strength='+exp.str,'Boss damage='+exp.dmg].every(s=>ch.rows.includes(s))&&ch.rows.includes(exp.strike)&&/Boss fights=1/.test(ch.rows),'| set button on active:',ch.set);
await p.addStyleTag({content:'#toast,#cbub{display:none!important}'});await p.waitForTimeout(300); // keep pop-ups out of the screenshots
await p.screenshot({path:SHOTS+'/companion-detail.png'});
await p.evaluate(()=>{window.__ql.state.theme='dark';applyTheme();window.__ql.render();});await p.waitForTimeout(200);
await p.screenshot({path:SHOTS+'/companion-detail-dark.png'});
await p.evaluate(()=>document.querySelector('.modal [data-act="close"]').click());await p.waitForTimeout(200);
// a different unlocked companion: not active, has the button, and the button switches
await p.evaluate(()=>document.querySelector('.petc[data-id="fox"]').click());await p.waitForTimeout(300);
const fx=await read();console.log('fox:',fx.name,'| tag',fx.tag,'| set button',fx.set,'| bios differ',fx.bio!==ch.bio);
await p.evaluate(()=>document.querySelector('.modal [data-act="pet"]').click());await p.waitForTimeout(300);
const fx2=await read();console.log('after set:',await p.evaluate(()=>window.__ql.state.companion),'| tag',fx2&&fx2.tag,'| button gone',fx2&&!fx2.set);
await p.evaluate(()=>document.querySelector('.modal [data-act="close"]').click());await p.waitForTimeout(200);
// locked companion: how to unlock
await p.evaluate(()=>document.querySelector('.petc[data-id="kraken"]').click());await p.waitForTimeout(300);
console.log('locked:',await p.evaluate(()=>document.querySelector('.modal [role=dialog]').innerText.replace(/\s+/g,' ').trim()));
console.log('all bios unique:',await p.evaluate(()=>new Set(COMP.LIST.map(c=>PET_BIO[c.id])).size===COMP.LIST.length&&COMP.LIST.every(c=>PET_BIO[c.id])));
console.log('errors',JSON.stringify(errs));await b.close();})();
