const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Companion levels (XP with you, bonus grows, strikes in boss fights), backgrounds unlocked by achievements,
// and the unlock card that shows what an achievement gave you.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);
console.log('start:',await p.evaluate(()=>window.__ql.state.companion+' Lv '+petLv(window.__ql.state.companion)+' bonus '+COMP.boostParts(petBoost(window.__ql.state.companion)).join(',')));
// ticking a habit: the companion earns the same XP; the first achievement shows the unlock card
await p.evaluate(()=>document.querySelector('.card.today li.todo .check').click());await p.waitForTimeout(700);
console.log('after one habit:',await p.evaluate(()=>'pet xp '+Math.round(petXpOf('chick'))+' from the habit'));
console.log('unlock card:',await p.evaluate(()=>{const e=document.getElementById('celeb');return e&&!e.hidden?e.innerText.replace(/\s+/g,' ').trim():'none';}));
await p.evaluate(()=>document.getElementById('celeb').click());await p.waitForTimeout(500);
// level up: companion says so in its box
await p.evaluate(()=>{window.__ql.state.compXp.chick=petCum(5)-1;award('body',5,'test');});await p.waitForTimeout(3000);
console.log('level up:',await p.evaluate(()=>'Lv '+petLv('chick')+' | '+(document.querySelector('#cbub .cbub-t')||{}).textContent));
console.log('bonus at 1/10/20/30:',await p.evaluate(()=>[1,10,20,30].map(L=>{window.__ql.state.compXp.chick=petCum(L);return COMP.boostParts(petBoost('chick')).join('');}).join(' | ')));
console.log('fight share at 1/30:',await p.evaluate(()=>[1,30].map(L=>{window.__ql.state.compXp.chick=petCum(L);return Math.round(petObj().pct*100)+'%';}).join(' / ')));
// fights: the companion strikes every round
console.log('fight:',await p.evaluate(()=>{window.__ql.state.compXp.chick=petCum(10);const x0=state.xp;state.xp=Math.max(x0,BOSS.cumXp(12));const h=heroObj();state.xp=x0;const r=BOSS.fight(h,0,null,{steady:true});return (h.pet?h.pet.name+' joins':'no pet')+' | strikes logged: '+r.log.filter(l=>/strikes for/.test(l)).length+' | frames with pet damage: '+r.frames.filter(f=>f.pDealt>0).length+'/'+r.frames.length;}));
console.log('win chance with/without pet:',await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(4);window.__ql.state.compXp.chick=petCum(20);const h=heroObj();const w=BOSS.winChance(h,0,300);h.pet=null;const w0=BOSS.winChance(h,0,300);return (w>=w0)+' ('+Math.round(w*100)+'% vs '+Math.round(w0*100)+'%)';}));
// backgrounds: Burning Week unlocks Moonlit Forest
await p.evaluate(()=>{const S=window.__ql.state;const q=S.quests.find(x=>x.kind==='daily');q.streak=7;q.lastDone=today();S.bestStreak=7;window.__ql.commit();});await p.waitForTimeout(800);
console.log('streak card:',await p.evaluate(()=>{const e=document.getElementById('celeb');return e&&!e.hidden?e.innerText.replace(/\s+/g,' ').trim():'none';}));
await p.evaluate(()=>{const e=document.getElementById('celeb');if(e)e.click();});await p.waitForTimeout(400);
await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);await p.evaluate(()=>{document.querySelector('[data-act="go"][data-id="pets"]').click();document.querySelector('[data-act="go"][data-id="bgs"]').click();});await p.waitForTimeout(300);
console.log('backgrounds:',await p.evaluate(()=>[...document.querySelectorAll('.bgc')].map(x=>x.querySelector('b').textContent+(x.disabled?'':'*')).join(', ')));
await p.evaluate(()=>document.querySelector('.bgc[data-id="forest"]').click());await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(400);
console.log('stage background:',await p.evaluate(()=>document.querySelector('.stage3d').dataset.bg+' | painted: '+/w-forest\.webp/.test(getComputedStyle(document.querySelector('.stage3d')).backgroundImage)));
await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="ach"]').click());await p.evaluate(()=>document.querySelector('.sg[data-id=ach]').click());await p.waitForTimeout(300);
console.log('achievement reward line:',await p.evaluate(()=>{const r=[...document.querySelectorAll('.ach')].find(x=>x.querySelector('.achb>div').textContent==='Burning Week');return r&&r.querySelector('.achrw')?r.querySelector('.achrw').textContent:'none';}));
console.log('trophy pictures fill the medal:',await p.evaluate(()=>{state.trophies=[0,4,55].map(b=>({boss:b,date:'',level:1,rounds:1}));const d=document.createElement('div');d.innerHTML=[0,4,55].map(i=>trophyMedal(i,true)+trophyMedal(i,true,true)).join('');document.body.appendChild(d);const r=[...d.querySelectorAll('.tmedal')].every(m=>{const a=m.getBoundingClientRect(),b=m.firstElementChild.getBoundingClientRect();return b.width>a.width-12&&Math.abs(a.left+a.width/2-b.left-b.width/2)<2;});d.remove();return r;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
