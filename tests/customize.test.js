const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Wear the look (stats stay, only the 3D hero changes), favourites first, what an upgrade gives, and the Hero page that fits one screen.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(700);
await p.evaluate(()=>{showLevelUp=function(){};celebrate=function(){};const S=state,mk=(sl,r,n)=>Object.assign(LOOT.makeItem(sl,r,20,()=>.5),{name:n,id:n.replace(/ /g,'')});S.xp=BOSS.cumXp(30);S.shards=50;S.bossesDefeated=[0];S.equipped={weapon:mk('weapon','legendary','Bright Habit Hammer')};S.inventory=[mk('weapon','rare','Old Timer Bow')];BGS.forEach(x=>{if(x.need)S.achievements[x.need]=1;});state=normalize(S);commit();document.querySelector('.nb[data-id=hero]').click();});await p.waitForTimeout(400);
const ck=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);
console.log('one screen:',await p.evaluate(()=>{const d=document.querySelector('.hdoors').getBoundingClientRect(),n=document.querySelector('.nav>div').getBoundingClientRect(),g=n.top-d.bottom;return (g>=0&&g<40)+' gap '+Math.round(g);}));
await ck('.gt[data-id=weapon]');console.log('upgrade shows:',await p.evaluate(()=>{const l=[...document.querySelectorAll('.upx>span')].map(x=>x.textContent);return l.length>0&&l.every(t=>/\u2192/.test(t));}));
await ck('[data-act=lk-open]');console.log('looks:',await p.evaluate(()=>[...document.querySelectorAll('.lk-t')].map(x=>x.dataset.id||'own').sort().join(',')));
const st=()=>p.evaluate(()=>JSON.stringify(heroStats())+gearPower());const before=await st();await ck('.lk-t[data-id=m_snooze]');
console.log('wears:',await p.evaluate(()=>heroCfg().equipped.weapon.id),'| stats the same:',before===await st(),'| kept after reload:',await p.evaluate(()=>normalize(JSON.parse(JSON.stringify(state))).wear.weapon));
await ck('.lk-t[data-id=""]');console.log('own again:',await p.evaluate(()=>heroCfg().equipped.weapon.kind+' '+heroCfg().equipped.weapon.id));
await p.evaluate(()=>{ui.modal=null;render();});await ck('.hd-forge');console.log('forge gains:',await p.evaluate(()=>/\+\d/.test(document.querySelector('.fg-d').textContent)));const up=await p.evaluate(()=>state.equipped.weapon.up|0);await ck('.fg-u');console.log('upgraded:',up,'->',await p.evaluate(()=>state.equipped.weapon.up));
await ck('.nb[data-id=more]');await ck('.mrow[data-id=pets]');await ck('.sg[data-id=bgs]');await ck('.fvs[data-id=terrace]');console.log('favourite first:',await p.evaluate(()=>document.querySelector('.bgc').dataset.id),'| chosen stays:',await p.evaluate(()=>bgNow()!=='terrace'));
await ck('.fvs[data-id=terrace]');console.log('and off again:',await p.evaluate(()=>document.querySelector('.bgc').dataset.id!=='terrace'));
await ck('.sg[data-id=pets]');await ck('.fvs[data-id=chick]');console.log('pet favourite:',await p.evaluate(()=>state.favPets.join()+' '+!!document.querySelector('.fvs.on')));
console.log('errors',JSON.stringify(errs));await b.close();})();
