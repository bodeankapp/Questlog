const APP='file://'+require('path').resolve(__dirname,'..','index.html');
const SHOTS=process.env.SHOTS||'';require('./_setup');
// The Quests page (app-qpage.js): the set he is chasing, the rows that fold, ticking a closed row, rewards on the row.
const {chromium}=require('playwright');let fr=null;try{fr=SHOTS&&require('/tmp/fontroute.js');}catch(e){}
(async()=>{const b=await chromium.launch(),errs=[],c=await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:SHOTS?1.5:1}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
if(fr)await fr(p);else await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1000);
const E=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t),ck=async s=>{await E(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await w(330);},n=s=>E(s=>document.querySelectorAll(s).length,s);
const shot=async(k,y)=>{if(!SHOTS)return;await E(()=>{document.querySelectorAll('#toast,#celeb,#cbub').forEach(e=>e.style.display='none');});await w(700);if(y!=null)await E(y=>window.scrollTo(0,y),y);await p.screenshot({path:SHOTS+'/qp-'+k+'.png'});};
await E(()=>{showLevelUp=celebrate=function(){};window.questFinale=undefined;
 window.base=sets=>{state=normalize({curve:2,xp:BOSS.cumXp(42),onb:1,tourDone:1,name:'Hero',lvGift:40,theme:'dark',quests:[]});state.tips={r:0};['plan','home','hero','sets'].forEach(k=>state.tips[k]=1);ui.seenLv=lvl();ui.modal=null;ui.tab='plan';ui.qOpen='';
  state.history={};for(let i=1;i<15;i++)state.history[FEAT.addDays(today(),-i)]={dailiesDone:3,dailiesTotal:3};
  if(sets){const o=realmOrder(false);state.bossesDefeated=o.slice(0,16);state.bossPaid=o.slice(0,16);state.sets={on:2};state.inventory=[{mythic:'m_wraith',il:30},SETS.make('wraith','boots',30)];}commit();applyTheme();};
 window.two=()=>{advAccept({bp:'',t:'Learn to cook',a:'craft',w:4,d:7,bg:'blossom'});advAccept({bp:'book1',p:250,w:3,d:7});};base(false);});
await w(300);const noBan=await n('.qp-ban');await shot('empty');const po=await n('.aq-po');await ck('.qp-new');console.log('empty: no banner',!noBan,'| posters',po,'| new quest:',await E(()=>ui.modal.type));await ck('[data-act=close]');
await E(()=>two());await w(300);console.log('no sets: banner',await n('.qp-ban'),/armou?r|adventure|chasing/i.test(await E(()=>document.querySelector('.aqp').innerText))?'spoils':'');console.log('just started is open:',await E(()=>document.querySelector('.qp-q.on .qp-f').dataset.id===adv().cur.id));
await ck('.qp-q.on .qp-f');console.log('closed: rows',await n('.qp-q'),'open',await n('.qp-q.on'),await E(()=>[...document.querySelectorAll('.qp-f')].some(e=>e.getAttribute('aria-expanded')==='true')));await shot('nosets');
await ck('.qp-new');const np=await n('.aq-po');await ck('.qp-new');console.log('top button: posters',np,'closes',!await n('.aq-po'));
/* one open at a time */
let book=await E(()=>advRuns().find(c=>c.pg).id),cook=await E(()=>advRuns().find(c=>!c.pg).id),F=id=>'.qp-f[data-id="'+id+'"]';
const y0=await E(s=>document.querySelector(s).getBoundingClientRect().top,F(book));await ck(F(book));
console.log('open:',await n('.qp-q.on'),'map',!!await n('.qp-q.on .aq-map'),'menu',!!await n('.qp-q.on .aq-more'),'| step once',await E(()=>{const q=document.querySelector('.qp-q.on'),t=q.querySelector('.qp-f b').textContent;return q.innerText.split(t).length===2;}),'| row stayed',Math.abs(y0-await E(s=>document.querySelector(s).getBoundingClientRect().top,F(book)))<2);await shot('open');
await ck(F(cook));console.log('other:',await n('.qp-q.on'),await E(()=>document.querySelector('.qp-q.on small').textContent));
await ck('.aq-more');await ck('[data-act="aq-dpw"][data-id="4"]');console.log('menu works on the open one:',await E(id=>advRuns().find(c=>c.id===id).dpw===4&&advRuns().find(c=>c.pg).dpw===7&&ui.qOpen===id,cook));
await ck(F(cook));console.log('closes:',await n('.qp-q.on'));
const T='.qp-q:has('+F(book)+') .check',done=()=>E(s=>document.querySelector(s).getAttribute('aria-pressed')==='true',T);
await p.locator(T).click();await w(300);const d1=await done(),lg=await E(()=>advRuns().find(c=>c.pg).log.length===1),o1=await n('.qp-q.on');await p.locator(T).click();await w(300);console.log('ticked closed row:',d1,lg,'open',o1,'| undone',!await done());
await ck(F(book));await shot('open2',520);await ck(F(book));
/* the set he is chasing */
await E(()=>{base(true);two();ui.advNew=0;ui.qOpen='';ui.modal=null;render();window.scrollTo(0,0);});book=await E(()=>advRuns().find(c=>c.pg).id);cook=await E(()=>advRuns().find(c=>!c.pg).id);
console.log('banner:',await E(()=>document.querySelector('.qp-bt b').textContent+' | '+document.querySelector('.qp-bt').textContent),'| tiles',await n('.qp-t'));
await ck('.qp-ban');console.log('unfolds:',await E(()=>document.querySelector('.qp-ban').getAttribute('aria-expanded')),'cells',await n('.qp-a'),'starts',await n('[data-act="h-go"]'),'link',!!await n('.qp-all'));
await shot('starts',150);await ck('[data-act="h-go"][data-id="wraith:grow"]');console.log('started:',await E(()=>hRuns().length),'| still open',!!await n('.qp-s.on'),'| two:',await (async()=>{await ck('[data-act="h-go"][data-id="wraith:duel"]');return await E(()=>hRuns().length)+' starts '+await n('[data-act="h-go"]')+' note '+!!await n('.qp-m');})());
await E(()=>{hRuns()[0].st=FEAT.addDays(today(),-6);hRuns()[1].st=FEAT.addDays(today(),-4);commit();});await shot('banner',0);
await ck('.qp-ban');console.log('folded: tiles',await n('.qp-t'),'cells',await n('.qp-a'));await shot('closed',0);
await ck('.qp-ban');await ck(F(cook));console.log('quest closes banner: set',await n('.qp-s.on'),'quest',await n('.qp-q.on'));await ck(F(cook));
/* every style, narrow, everything that can be open */
await p.setViewportSize({width:360,height:740});const wide=[],tiny=[];for(const u of ['classic','arcade','bloom','comic','neon','astral'])for(const o of ['','set',book])for(const th of ['dark','light']){
 const r=await E(([u,o,th])=>{state.ui=u;state.theme=th;applyTheme();if(o&&o!=='set')o=advRuns().find(c=>c.pg).id;ui.qOpen=o;ui.advMenu=!!o&&o!=='set';render();
  const bad=document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('.aqp *')].some(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.aq-map,.qp-ban>img')&&e.tagName!=='IMG'&&(r.right>innerWidth+1||r.left<-1);});
  const t=[...document.querySelectorAll('.qp-new,.qp-f,.qp-ban,.qp-t,.qp-r .check,.qp-s button')].filter(e=>e.getBoundingClientRect().height<43.5).map(e=>e.className+Math.round(e.getBoundingClientRect().height));return [bad,t];},[u,o,th]);if(r[0])wide.push(u+th+(o==='set'?'set':o?'quest':''));if(r[1].length)tiny.push(u+':'+r[1].join());
 if(SHOTS&&(th==='light'||u!=='classic')&&(o!==book||u==='bloom'))await shot(u+'-'+th+'-'+(o===book?'quest':o||'closed'),0);}
console.log('too wide:',wide.join()||'none');console.log('small taps:',[...new Set(tiny)].join(' ')||'none');await p.setViewportSize({width:400,height:860});
await E(()=>{state.ui='classic';state.theme='dark';applyTheme();ui.qOpen='';ui.advMenu=false;hRun('wraith','grow').b=9;commit();});const rd=await E(()=>document.querySelector('.qp-t.ok small').textContent+' | '+(document.querySelector('.qp-bt span').textContent.match(/A piece.*/)||[''])[0]);await shot('ready',0);await ck('.qp-ban');await shot('readyopen',0);const tk=await E(()=>document.querySelector('.qp-a.ok .btn').textContent);await ck('.qp-a.ok .btn');console.log('ready:',rd,'|',tk,'| claimed',await E(()=>ui.modal.type));await E(()=>{ui.modal=null;jcDrop();ui.qOpen='';render();});
/* what waits is on the closed row */
await E(()=>{const c=advRuns()[0];c.box=[0];commit();});console.log('chest on the row:',await E(()=>!!document.querySelector('.qp-q:not(.on) .qp-b[data-act="aq-chest"]')),'| got it',await (async()=>{await shot('chest',0);await ck('.qp-b');const r=await E(()=>!!ui.modal&&advRuns().every(c=>!c.box.length));await E(()=>{ui.modal=null;jcDrop();ui.qOpen='';render();});return r;})());
await E(()=>{advRuns()[0].fin=today();render();});const fin=await n('.qp-q:not(.on) .aq-fin');await E(()=>document.querySelector('.qp-q:has(.aq-fin) .qp-f').click());await w(330);console.log('reward on the row:',fin===1,'| once when open',await n('.aq-fin')===1);await E(()=>{delete advRuns()[0].fin;commit();});
console.log('see from Home: opens',await E(()=>{ui.tab='home';ui.qOpen='';render();const c=advRuns()[1],b=document.createElement('button');b.dataset.act='aq-see';b.dataset.id=c.id;document.body.appendChild(b);b.click();b.remove();return document.querySelector('.qp-q.on .qp-f').dataset.id===c.id;}));
await ck('.nb[data-id="home"]');await ck('.nb[data-id="plan"]');console.log('tab opens folded:',await n('.qp-q.on,.qp-s.on'));
await p.emulateMedia({reducedMotion:'reduce'});console.log('calm: at once',await E(()=>{const f=()=>document.querySelector('.qp-f').click();f();f();return document.querySelectorAll('.qp-q.on').length;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
