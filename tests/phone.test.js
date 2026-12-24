// The way a phone lays out: one thing sticking out sideways makes the whole page, and every pop-up, wider than the screen.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [360,412]){const c=await b.newContext({viewport:{width:w,height:820},isMobile:true,hasTouch:true});const p=await c.newPage();p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(700);
await p.evaluate(()=>{showLevelUp=function(){};celebrate=function(){};const S=state;S.onb=1;S.tourDone=1;S.xp=BOSS.cumXp(99);S.potions={heal:5,power:5};S.bossesDefeated=BOSS.ORDER.slice(0,15);commit();});
const bad=[],chk=async n=>{await p.waitForTimeout(220);const r=await p.evaluate(()=>{const s=document.querySelector('.modal>div'),q=s&&s.getBoundingClientRect();return [innerWidth,document.documentElement.scrollWidth,q?Math.ceil(q.right):0,q?Math.floor(q.left):0];});if(r[0]!==w||r[1]>w||r[2]>w||r[3]<0)bad.push(n+' '+r.join('/'));};
const tabs=await p.evaluate(()=>[].map.call(document.querySelectorAll('.nb'),e=>e.dataset.id));
for(const t of tabs){await p.evaluate(t=>{ui.modal=null;document.querySelector('.nb[data-id="'+t+'"]').click();},t);await chk(t);}
await p.evaluate(()=>{ui.modal=null;ui.sub=null;ui.tab='dungeon';render();document.querySelector('.tw-i').click();});await chk('tower info');
await p.evaluate(()=>{ui.open={odds:1};render();});await chk('tower odds');
for(const n of [0,15,36]){await p.evaluate(n=>{state.bossesDefeated=realmOrder(false).slice(0,n);ui.modal={type:'tmap'};render();},n);await chk('map '+n);await p.waitForFunction(()=>document.querySelector('.twmap').getAnimations().every(a=>a.playState==='finished'),null,{timeout:8000});const out=await p.evaluate(()=>[].filter.call(document.querySelectorAll('.twm-b,.twm-me'),e=>{const r=e.getBoundingClientRect();return r.left<0||r.right>innerWidth||r.bottom>innerHeight||r.top<0;}).length+(document.querySelector('.twm-v').scrollHeight>innerHeight?1:0));if(out)bad.push('map '+n+' cut '+out);}
await p.evaluate(()=>{state.bossesDefeated=BOSS.ORDER.slice(0,15);ui.modal={type:'door',first:true};render();});await chk('door');
const ids=await p.evaluate(()=>BOSS.BOSSES.map((x,i)=>i));
for(const beaten of [0,1])for(const i of ids){const r=await p.evaluate(([i,k])=>{state.bossesDefeated=BOSS.ORDER.slice(0,BOSS.ORDER.indexOf(i)+k);if(BOSS.BOSSES[i].beyond)state.doorOpen=true;ui.modal={type:'boss',id:i};render();const d=document.querySelector('.modal>div').getBoundingClientRect(),n=document.querySelector('.bw-in');return d.left<0||d.right>innerWidth+.5||n.scrollWidth>n.clientWidth+1||innerWidth;},[i,beaten]);if(r!==w)bad.push('boss '+i+' '+r);}
console.log(w,'tabs',tabs.length,'bosses',ids.length>=55,'too wide:',bad.join(' | ')||'none');await c.close();}
console.log('errors',JSON.stringify(errs));await b.close();})();
