const APP='file://'+require('path').resolve(__dirname,'..','index.html');
const SHOTS=process.env.SHOTS||'';require('./_setup');
// The Quests page (app-quests.js, questbook.js): one big quest, its week plan, chapters, chests, finish, suggestions and the old quests.
const {chromium}=require('playwright');
const seed={name:'Dean',onb:1,tourDone:1,curve:2,xp:900,totalCompleted:8,gold:100,stats:{body:50,mind:300,craft:200,career:250,spirit:220},lvGift:10,starter:{n:7,last:'',open:[]},bossesDefeated:[],achievements:{},
  quests:[{id:'h1',kind:'daily',title:'Read 10 pages',stat:'mind',effort:1},{id:'h2',kind:'daily',title:'Drink water',stat:'body',effort:1},{id:'m1',kind:'main',title:'Get promoted',stat:'career',effort:3,subs:[{id:'s1',title:'Talk to boss',done:false}]},{id:'sd1',kind:'side',title:'Fix the bike',stat:'craft',effort:1}],
  projects:[{id:'p1',title:'New kitchen',status:'active',tasks:[]}]};
(async()=>{const b=await chromium.launch(),errs=[];const c=await b.newContext({viewport:{width:400,height:858},isMobile:true,hasTouch:true});
await c.addInitScript(s=>{if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
const at=async d=>{await p.clock.setFixedTime(new Date(d+'T10:00:00'));await p.goto(APP);await p.waitForTimeout(1100);await ev(()=>{CEL.q=[];jcDrop();const l=document.getElementById('lvup');if(l)l.remove();});};
const ev=(f,a)=>p.evaluate(f,a),ck=s=>ev(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s),tab=t=>ck('.nb[data-id="'+t+'"]');
const wide=()=>ev(()=>document.documentElement.scrollWidth<=innerWidth&&![...document.querySelectorAll('#app *,.modal *')].some(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.aq-map,.aq-po,.seg,nav')&&(r.right>innerWidth+1||r.left<-1);}));
const plan=()=>ev(()=>state.adv.cur.plan.filter(x=>!x.x).map(x=>x.d.slice(8)).sort().join());
/* the book itself */
await at('2026-03-02'); // a Monday
console.log('book:',await ev(()=>{const bad=[];QUESTBOOK.forEach(q=>{if(q.w.indexOf(q.dw)<0||q.dd<q.d[0]||q.dd>q.d[1]||!BGS.some(g=>g.id===q.bg)||!q.win||!q.fin)bad.push(q.id);if(q.hard&&q.d[1]>4)bad.push('rest '+q.id);
  q.w.forEach(w=>{const n=advChapters(q.s,w,q.dd,q.hard);if(n.reduce((s,x)=>s+x.need,0)!==w*q.dd||n.some(x=>!x.s.length||x.s.some(y=>!y[0]||y[0].length>80)))bad.push(q.id+w);});});
  return QUESTBOOK.length+' goals, areas '+new Set(QUESTBOOK.map(q=>q.a)).size+', bad '+(bad.join()||'none')+', dashes '+/\u2014|\u2013/.test(JSON.stringify(QUESTBOOK)+JSON.stringify(QB_OWN));}));
/* choosing */
await tab('plan');console.log('cards:',await ev(()=>[...document.querySelectorAll('.aq-po')].length+' in '+new Set(advSug(3).map(x=>x.b.a)).size+' areas | first: '+advSug(3)[0].b.a+', '+advSug(3)[0].why+' | second: '+advSug(3)[1].why),'| fits:',await wide());
const c1=await ev(()=>document.querySelector('.aq-pt').textContent+advSug(3).map(x=>x.b.id));await ck('[data-act="aq-roll"]');console.log('others:',c1!==await ev(()=>document.querySelector('.aq-pt').textContent+advSug(3).map(x=>x.b.id)));
await ck('.aq-pb');console.log('details:',await ev(()=>!!document.querySelector('.bsheet .aq-road li')),'| fits:',await wide());await ck('[data-act="close"]');
await ck('[data-act="aq-go"]');console.log('a book asks its size first:',await ev(()=>!!ui.modal&&!!document.querySelector('#aq-p')&&/pages at a time/.test(document.querySelector('#aq-ld').textContent)));await ck('.tk-sw[aria-checked="true"]');await ck('[data-act="aq-accept"]');console.log('one tap:',await ev(()=>!!state.adv.cur&&!ui.modal&&state.quests.filter(q=>q.aq).length>0),'| map:',await ev(()=>!!document.querySelector('.aq-map .aq-me')),'| today first:',await ev(()=>state.adv.cur.plan.some(x=>x.d===today())),'| fits:',await wide());
/* pause keeps it; then a known quest, with a day that is full */
await ck('[data-act="aq-menu"]');await ck('[data-act="aq-ask"]');await ck('[data-act="aq-stop"]');console.log('paused:',await ev(()=>!state.adv.cur&&state.adv.shelf.length===1&&!state.quests.some(q=>q.aq)&&!!document.querySelector('[data-act="aq-resume"]')));
await ev(()=>{state.adv.shelf=[];state.events.push({id:'e1',title:'Long day',date:'2026-03-04',time:'09:00',mins:480,done:false,note:''});advAccept({bp:'run5',w:10,d:3});});
console.log('busy day skipped, rest between:',await plan());
/* Home: only on the right days, marked */
const home=()=>ev(()=>{ui.tab='home';render();const l=[...document.querySelectorAll('.todos.open .todo')].filter(x=>x.querySelector('.aq-mk'));return l.length+(l[0]?' '+l[0].querySelector('.qt').textContent:'');});
console.log('Monday home:',await home());await at('2026-03-03');console.log('missed Monday moved:',await plan(),'| Tuesday home:',await home());
console.log('no blame:',await ev(()=>document.querySelector('#app').innerText.match(/failed|overdue|you missed/i)===null));
const nx=(await plan()).split(',')[0];await at('2026-03-'+nx);console.log('step day home:',(await home()).slice(0,1));await tab('plan');await ck('.qp-r .check');
console.log('ticked:',await ev(()=>{const q=state.quests.filter(x=>x.aq&&isDone(x))[0];return state.adv.cur.log.length+' | xp like a habit '+(q.lastXp>=10&&q.lastXp<=30)+' | '+state.activity.slice(-1)[0].k;}));
await ck('.qp-r .check');const un=await ev(()=>state.adv.cur.log.length);await ck('.qp-r .check');console.log('undo and redo:',un,await ev(()=>state.adv.cur.log.length));
await p.reload();await p.waitForTimeout(1000);console.log('reload and sync:',await ev(()=>{const a=JSON.stringify(state.adv),w=normalize(JSON.parse(JSON.stringify(clWire(state))));return state.adv.cur.log.length+' '+(JSON.stringify(w.adv)===a)+' '+(w.quests.filter(q=>q.aq).length===state.quests.filter(q=>q.aq).length);}),'| broken:',await ev(()=>{const s=JSON.parse(JSON.stringify(state));s.adv={cur:{id:'x'},done:5,shelf:[3]};const n=normalize(s);return !n.adv.cur&&n.quests.length===state.quests.filter(q=>!q.aq).length;}));
/* a week too full: lighter next week; then the end of a chapter */
await at('2026-03-16');console.log('lighter week:',await ev(()=>state.adv.cur.plan.length<=state.adv.cur.dpw-1&&/lighter/i.test(state.adv.cur.note)),'| total got no bigger:',await ev(()=>advTotal(state.adv.cur)<=30));
await ev(()=>{const c=state.adv.cur;while(advDoneIn(c,0)<c.ch[0].need-1)c.log.push(['2026-03-05',9,0]);const x=advOpenPlan(c)[0];x.d=today();commit();toggleRec(advStepId(c,x.a));});
console.log('chapter 2:',await ev(()=>state.adv.cur.ci===1&&chestList()[0].title));await ev(()=>{const c=state.adv.cur,l=c.log[c.log.length-1];toggleRec(advStepId(c,l[1]));});console.log('untick gives it back:',await ev(()=>state.adv.cur.ci+' chests '+advChests().length));
await ev(()=>{const c=state.adv.cur;toggleRec(state.quests.filter(q=>q.aq&&dueToday(q))[0].id);});await tab('plan');await ck('.qp-f');await ck('.aq-n.box');console.log('chapter chest:',await ev(()=>ui.modal.kind+' '+ui.modal.ids.length+' left '+state.adv.cur.box.length));await ev(()=>{ui.modal=null;jcDrop();render();});
/* suggestions while it runs */
await ev(()=>{const a=state.adv;delete a.tip;a.tipAt=today();a.tipN=0;commit();});const seen=[];for(let i=17;i<=31;i++){await p.clock.setFixedTime(new Date('2026-03-'+i+'T10:00:00'));await ev(()=>commit());seen.push(await ev(()=>state.adv.tip?state.adv.tip.k:'-'));}console.log('tips:',seen.join(''));
await ev(()=>{state.adv.tip={k:'n',x:'medit',d:today()};ui.tab='plan';render();});console.log('fits with tip:',await wide());await ck('[data-act="aq-tip-ok"]');console.log('saved for later:',await ev(()=>state.adv.next+' '+!!state.adv.tip));
/* the finish calls the finale */
await ev(()=>{window.questFinale=o=>{window.__f=o;};const c=state.adv.cur;c.ch.forEach((h,i)=>{while(advDoneIn(c,i)<h.need-(i===c.ch.length-1?1:0))c.log.push(['2026-03-05',9,i]);});c.ci=c.ch.length-1;c.box=[];c.wk='';commit();const x=advOpenPlan(state.adv.cur)[0];x.d=today();commit();});
console.log('last step:',await ev(()=>state.quests.filter(q=>q.aq&&dueToday(q))[0].title));const lv=await ev(()=>lvl());await ev(()=>toggleRec(state.quests.filter(q=>q.aq&&dueToday(q))[0].id));await tab('plan');await ck('.aq-fin');
console.log('finale:',await ev(()=>{const f=__f;return [f.title,f.area,f.done===f.total,f.chapters,f.items.length,f.items.every(i=>findBag(i)>=0),f.unique.name,f.unique.world,typeof f.onEnd].join(' | ');}));await ev(()=>__f.onEnd());
console.log('levels up at most:',await ev(l=>lvl()-l<=12,lv),'| three new:',await ev(()=>document.querySelectorAll('.aq-po').length+' first '+advSug(3)[0].b.id),'| fits:',await wide());
await tab('home');console.log('title on Home:',await ev(()=>(document.querySelector('.who .hs-ttl')||{}).textContent===advTitle()&&!!advTitle()));await tab('hero');console.log('hero title:',await ev(()=>document.querySelector('.hs-ttl').textContent),'| world open:',await ev(()=>bgOpen(bgById('q-body'))+' '+bgOpen(bgById('q-mind'))));
/* without the finale: the normal loot window. And his own goal */
await tab('plan');await ck('[data-act="aq-own"]');await ck('[data-act="aq-accept"]');console.log('needs a name:',await ev(()=>!state.adv.cur));await p.fill('#aq-t','Build a tree house');await ck('[data-act="aq-w"][data-id="2"]');console.log('text kept:',await ev(()=>document.querySelector('#aq-t').value),'| fits:',await wide());
await ck('[data-act="aq-edit"]');await p.fill('[data-aqed="0.0"]','Saw the planks');await ck('[data-act="aq-accept"]');console.log('own:',await ev(()=>state.adv.cur.t+' | '+state.adv.cur.ch[0].s[0][0]+' | '+state.adv.cur.a));
await ev(()=>{questFinale=undefined;const c=state.adv.cur;while(advDoneIn(c,0)<c.ch[0].need)c.log.push(['2026-03-05',9,0]);commit();advFinish();});console.log('fallback:',await ev(()=>ui.modal.type+' '+ui.modal.kind+' '+ui.modal.ids.length));await ev(()=>{ui.modal=null;jcDrop();render();});
await at('2026-04-01');console.log('next day no steps left behind:',await ev(()=>state.quests.filter(q=>q.aq).length));
/* everything old is still there */
await tab('plan');console.log('not on this page:',await ev(()=>!document.querySelector('.aq-old')&&!/Get promoted|New kitchen/.test(document.querySelector('#app').innerText)));
const go=id=>ev(id=>{ui.tab='more';ui.sub='tools';render();document.querySelector('.mrow[data-id='+id+']').click();},id);await go('oldq');console.log('old quests:',await ev(()=>[...document.querySelectorAll('.qc-t')].map(x=>x.textContent).join()));await go('projects');console.log('project:',await ev(()=>/New kitchen/.test(document.querySelector('#app').innerText)));
await tab('plan');console.log('and back:',await ev(()=>!!document.querySelector('.aqp')));
/* six months, narrow phone */
await ev(()=>{advAccept({bp:'lang',w:26,d:6});});await p.setViewportSize({width:360,height:740});const f=[];for(const u of ['classic','arcade','bloom','comic','neon','astral']){await ev(u=>{state.ui=u;applyTheme();ui.advMenu=true;render();},u);if(!await wide())f.push(u);}console.log('six months:',await ev(()=>state.adv.cur.ch.length+' chapters'),'| too wide:',f.join()||'none');
/* several at once, a book with a size, his own picture */
await ev(()=>{state.adv={};state.quests=state.quests.filter(q=>!q.aq);state.events=[];ui.modal=null;commit();const f=[];[[120,5],[250,5],[400,5],[700,4],[1200,7]].forEach(([p,d])=>{const w=advPBest(p,d),n=advPps(p,w,d);f.push(p+'p/'+d+'d: '+w+'wk '+n+'p '+advPMin(n)+'min');});window.__b=f.join(' | ');});console.log('book sizes:',await ev(()=>__b));
console.log('three weeks for 400 pages offered:',await ev(()=>advPWeeks(400,5).includes(3)),'| every length can be done:',await ev(()=>QUESTBOOK.every(b=>{const ws=b.pg?advPWeeks(250*b.pg,b.dd):b.w;return ws.includes(b.pg?advPBest(250*b.pg,b.dd):b.dw)&&(!b.pg||ws.every(w=>advPMin(advPps(250*b.pg,w,b.dd))<=35||ws.length===1));})));
console.log('counts add up:',await ev(()=>{const c=(id,w,d)=>advTotal({ch:advBuild({bp:id,w,d})});return [c('cook',5,2)>=10,c('cook',8,2)>=10,c('thanks',3,5)>=15].join();}));
await ev(()=>{advAccept({bp:'book1',p:400,w:6,d:5});advAccept({bp:'run5',w:10,d:3});ui.modal=null;advOpen('');Object.assign(ui.modal,{t:'Build a tree house',a:'craft',bg:'ocean',w:4,d:2});advAccept(ui.modal);});
console.log('three at once:',await ev(()=>advRuns().length+' rows '+document.querySelectorAll('.qp-q').length+' own first '+state.adv.cur.t+' '+state.adv.cur.bg+' map '+!!document.querySelector('.aq-map svg path')+' homes '+new Set(state.quests.filter(q=>q.aq).map(q=>q.aq)).size));
console.log('fourth waits:',await ev(()=>{advAccept({bp:'medit',w:4,d:5});return advRuns().length;}));
if(SHOTS){await p.waitForTimeout(3200);await ev(()=>document.querySelectorAll('.cbub,.celeb,#lvup').forEach(e=>e.hidden=true));await p.screenshot({path:SHOTS+'/multi.png'});}
const bk=await ev(()=>state.adv.more.find(c=>c.bp==='book1').id);await ev(id=>document.querySelector('.qp-f[data-id="'+id+'"]').click(),bk);await ck('.aq-bk [data-act="bk-open"]');await ev(()=>{const c=bkRun(BK.id);bkResize(c,600);BK.v=150;bkSave();});
console.log('thicker book:',await ev(()=>{const c=state.adv.cur;return c.bp+' page '+advPage(c)+' of '+c.pg.n+' | fits '+((advTotal(c)-c.log.length)*c.pg.p>=450)+' '+(c.pg.p<=22)+' | '+c.ch[c.ci].s[0][0];}));
console.log('ticking one leaves the others:',await ev(()=>{const q=state.quests.find(x=>x.aq&&dueToday(x)&&!isDone(x)),n=advRuns().map(c=>c.log.length).join('');toggleRec(q.id);const m=advRuns().map(c=>c.log.length);return n+' '+m.reduce((a,b)=>a+b,0)+' '+m.filter(x=>x).length;}));
console.log('survives a reload:',await ev(()=>{const s=normalize(JSON.parse(JSON.stringify(clWire(state))));return s.adv.more.length+' '+s.quests.filter(q=>q.aq).length+'='+state.quests.filter(q=>q.aq).length;}));
await ev(()=>advStop());console.log('pause one:',await ev(()=>advRuns().length+' '+state.adv.shelf.length));
await ev(()=>{const c=advRuns()[1];c.box.push(0);commit();const o=chestList().filter(x=>x.act==='aq-chest')[0];advOpenChest(o.id);ui.modal=null;commit();});console.log('chest of the other:',await ev(()=>advRuns().every(c=>!c.box.length)));
if(SHOTS){await ev(()=>{advOpen('');});await p.waitForTimeout(400);await p.screenshot({path:SHOTS+'/own.png'});await ev(()=>{advOpen('book3');});await p.waitForTimeout(400);await p.screenshot({path:SHOTS+'/book3.png'});}
console.log('errors',JSON.stringify(errs));await b.close();})();
