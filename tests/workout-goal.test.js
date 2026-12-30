// Hard lock "Finish workouts in the Workouts tool": finished workouts open the tick of a habit or goal, never two rewards for one training.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:400,height:800},isMobile:true,hasTouch:true});
/* Thursday 24 December 2026 */
await c.addInitScript(()=>{const D=Date,off=new D(2026,11,24,12,0,0).getTime()-D.now();class F extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off);}static now(){return D.now()+off;}}window.Date=F;});
const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(900);
const ev=(f,a)=>p.evaluate(f,a),ck=async s=>{await ev(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await p.waitForTimeout(60);};
await ev(()=>{showLevelUp=function(){};celebrate=function(){};streakCheck=function(){};state.onb=1;state.tourDone=1;state.quests=[mk('daily','Read','mind',1)];state.xp=BOSS.cumXp(12);commit();
  window.H=(id,d)=>({id,d,n:'Push',p:'push',m:40,x:[['Bench press',[60,8,60,8,60,8]]]});window.go=(n)=>{woStart('push');for(let i=0;i<(n||4);i++){const s=state.wo.c.x[i<3?0:1].s[i%3];s[0]=50;s[1]=8;s[2]=1;}ui.tab='more';ui.sub='workouts';woTo('log');};});
// the form
await ev(()=>{ui.tab='home';ui.form=true;ui.formKind='weekly';render();const f=document.querySelector('form[data-form=quest]');document.querySelector('#f-more').open=true;f.elements.title.value='Train 3 times';f.elements.rt0.value='work';f.elements.rt0.dispatchEvent(new Event('change',{bubbles:true}));});
console.log('form:',await ev(()=>{const r=document.querySelector('.req .rp[data-t=work]');return !r.hidden+' '+r.querySelector('input').value+' | '+r.textContent.trim();}));
await ev(()=>{document.querySelector('form[data-form=quest]').requestSubmit();});
console.log('saved:',await ev(()=>{const q=state.quests.find(q=>q.title==='Train 3 times');window.G=q.id;return q.kind+' '+JSON.stringify(q.req);}));
const G=()=>ev(()=>{const q=byId(G),L=lockInfo(q);return (L.chip||'open')+' done '+isDone(q);});
console.log('no workouts yet:',await G());await ev(()=>toggleRec(G));console.log('tick refused:',await G());
await ev(()=>{wo().h=[H('a','2026-12-20'),H('b','2026-12-21'),H('c','2026-12-23')];commit();});console.log('Sunday before does not count:',await G());
await ev(()=>{ui.tab='more';ui.sub='workouts';ui.wv='home';ui.wt='plan';render();});console.log('quiet line:',await ev(()=>document.querySelector('.wo-gl').innerText.replace(/\s+/g,' ')));
// the last one
await ev(()=>go());await ck('[data-act=wo-fin]');await ck('[data-act=wo-end]');console.log('third one:',await ev(()=>document.querySelector('.bsheet .wo-gl').innerText.replace(/\s+/g,' ')),'| ticked by itself:',await ev(()=>isDone(byId(G))));
const n0=await ev(()=>state.xp);await ck('.bsheet [data-act=wo-gt]');console.log('tick from the window:',await ev(()=>isDone(byId(G))),'| pays',await ev(n=>state.xp>n,n0),'| window stays',await ev(()=>ui.modal&&ui.modal.k==='sum'&&/Ticked off/.test(document.querySelector('.bsheet .wo-gl').innerText)));
const n1=await ev(()=>state.xp);await ev(()=>{document.querySelector('[data-act=close]').click();ui.wt='plan';render();});console.log('no second tick:',await ev(()=>!document.querySelector('[data-act=wo-gt]')));
// untick, delete, move to another week, change the goal
await ev(()=>toggleRec(G));console.log('untick, still open:',await G());await ev(()=>{state.wo.h=state.wo.h.filter(h=>h.id!=='c');commit();});console.log('one deleted:',await G());
await ev(()=>{state.wo.h.push(H('c2','2026-12-24'));commit();});console.log('two on one day count both:',await G());
await ev(()=>{state.wo.h.find(h=>h.id==='c2').d='2026-12-19';woSave();});console.log('moved to last week:',await G());
await ev(()=>{ui.tab='home';ui.modal=null;ui.editId=G;ui.form=true;render();});console.log('edit shows it:',await ev(()=>{const f=document.querySelector('form[data-form=quest]');const x=f.elements.rt0.value+' '+f.elements.rw0.value;f.elements.rw0.value='2';f.requestSubmit();return x;}),'| goal of 2:',await G());
// periods
console.log('periods:',await ev(()=>{const w=state.wo.h;state.wo.h=['2026-01-05','2026-11-30','2026-12-01','2026-12-20','2026-12-21','2026-12-24','2027-01-01'].map((d,i)=>H('p'+i,d));const r=['daily','weekly','monthly','yearly'].map(k=>woCountFor({kind:k})).join();state.wo.h=w;return r;}));
// saves
console.log('kept by normalize:',await ev(()=>JSON.stringify(normalize(state).quests.find(q=>q.id===G).req)),'| unknown kind dropped:',await ev(()=>{const s=JSON.parse(JSON.stringify(state));s.quests[0].req=[{t:'new',n:1},{t:'count',a:WOREQ,n:1}];return normalize(s).quests[0].req.length;}),'| no tool opened yet:',await ev(()=>{const w=state.wo;delete state.wo;const n=woCountFor(byId(G));state.wo=w;return n;}));
// a daily habit behind one workout: one reward
await ev(()=>{state.quests=state.quests.filter(q=>q.id!==G);state.wo.h=[];state.wo.xd='';delete state.wo.pay;state.quests.push(Object.assign(mk('daily','Get stronger','mind',2),{id:'gs',req:[{t:'count',a:WOREQ,n:1}]}));commit();});
const X=()=>ev(()=>state.xp);await ev(()=>go());await ck('[data-act=wo-fin]');console.log('daily asks:',await ev(()=>document.querySelector('.wo-hq').innerText));
let a=await X();await ck('.bsheet [data-act=wo-end][data-id=""]');console.log('only finish: xp same',a===await X(),'|',await ev(()=>document.querySelector('.wo-xp').innerText),'| open',await ev(()=>!lockOn(byId('gs'))));
await ev(()=>toggleRec('gs'));console.log('ticked later, paid once:',await ev(a=>Math.abs(state.xp-a-byId('gs').lastXp)<.01&&!state.wo.pay,a));
await ev(()=>{toggleRec('gs');state.wo.h=[];ui.modal=null;go();});a=await X();await ck('[data-act=wo-fin]');await ck('[data-act=wo-end][data-id=gs]');console.log('finish and tick:',await ev(a=>isDone(byId('gs'))&&Math.abs(state.xp-a-byId('gs').lastXp)<.01&&!state.wo.pay,a),'| not counted ahead:',await ev(()=>WOPLUS===''));
await ev(()=>{toggleRec('gs');state.wo.h=[];state.wo.xd='';ui.modal=null;byId('gs').req[0].n=2;go();});a=await X();await ck('[data-act=wo-fin]');console.log('needs two, first one:',await ev(()=>!document.querySelector('.wo-hq')));await ck('[data-act=wo-end]');console.log('waits:',await ev(()=>lockInfo(byId('gs')).chip),'| nothing paid double:',a===await X());
await ev(()=>{ui.modal=null;go();});await ck('[data-act=wo-fin]');console.log('second one asks:',await ev(()=>!!document.querySelector('.wo-hq')));
// an ordinary training habit stays as it was
console.log('by hand:',await ev(()=>{ui.modal=null;const q=mk('weekly','Gym by hand','body',1);state.quests.push(q);toggleRec(q.id);return isDone(q)+' '+woGoals().length;}));
console.log('errors',JSON.stringify(errs));await b.close();})().catch(e=>{console.log(e);process.exit(1);});
