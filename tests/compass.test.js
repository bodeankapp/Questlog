const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The Compass (compass.js, app-compass.js): learns how somebody works, notices when he leaves his own course, asks what is up and offers one small change.
const {chromium}=require('playwright');const SHOTS=process.env.SHOTS||'';
(async()=>{const b=await chromium.launch(),errs=[];const c=await b.newContext({viewport:{width:360,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:SHOTS?1.5:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>localStorage.setItem('ql-skip-intro','1'));await p.goto(APP);await p.waitForTimeout(900);
const ev=(f,a)=>p.evaluate(f,a),shot=async n=>{if(SHOTS){await ev(()=>{CEL.q=[];document.querySelectorAll('#lvup,.cel,.cbub,#toast').forEach(e=>e.id==='toast'?e.className='toast':e.hidden=true);});await p.waitForTimeout(300);await p.screenshot({path:SHOTS+'/cp-'+n+'.png'});}},tap=s=>ev(s=>document.querySelector(s).click(),s);
/* o.n days, o.h = [title, stat, days old], o.did(habit nr, days ago, weekday) says if it was done, o.hour, o.mood(days ago) */
await ev(()=>{let rnd=7;window.R=()=>(rnd=(rnd*16807)%2147483647)/2147483647;window.who=(o)=>{rnd=7;const t=today(),add=FEAT.addDays;state.onb=1;state.tourDone=1;state.tickHint=0;state.name='Test';state.road=undefined;state.cp=undefined;state.adv={};state.activity=[];state.quests=[];state.journal=[];state.history={};state.wb=t;state.xp=BOSS.cumXp(20);state.dismissedSuggestions=[];state.acceptedSuggestions=[];state.sfzDays={};
  o.h.forEach(([title,stat,age,eff])=>{const q=mk('daily',title,stat,eff||1);q.created=Date.now()-(age-1)*864e5;state.quests.push(q);});
  for(let i=o.n;i>=0;i--){const d=add(t,-i),wd=FEAT.parseKey(d).getDay();let tot=0,dn=0;state.quests.forEach((q,k)=>{if(o.h[k][2]<=i)return;tot++;if(i&&o.did(k,i,wd)){dn++;const D=FEAT.parseKey(d);D.setHours(o.hour||9,10+k);state.activity.push({d,t:+D,k:'habit',key:'q'+q.id,title:q.title,xp:20,m:1,st:q.stat,c:'daily'});}});if(i&&(dn||!o.closed))state.history[d]={dailiesTotal:tot,dailiesDone:dn};
    if(i&&o.mood&&o.mood(i))state.journal.push({id:i,date:d,t:1,text:'x',mood:o.mood(i),tags:[]});}
  if(o.s)o.s(state);RD.k=CPS.k='';ui.cpW=null;ui.modal=null;ui.tab='home';ui.sub=null;ui.form=null;ui.seenLv=lvl();commit();ui.modal=null;render();window.scrollTo(0,0);};
 window.rd=()=>{const v=cpNow(),c=v.course;return (v.ready?'':'not ready ')+(v.name||'-')+' | lv '+c.lv+(c.why?' '+c.why:'')+' | '+v.traits.map(t=>t.k).join()+' | ask '+cpAsk();};
 window.card=()=>{const e=document.querySelector('.cpc');return e?e.innerText.replace(/\s+/g,' ').trim():'none';};window.H8=['Read 10 pages','Walk 20 min','Drink water','Stretch 5 min','Guitar 15 min','Plan my day','Call mom','Make the bed'].map((t,i)=>[t,['mind','body','body','body','craft','career','spirit','spirit'][i],60,i===4?2:1]);});
await ev(()=>who({n:4,h:H8.slice(0,3),did:()=>true}));console.log('new:',await ev(()=>rd()),'|',await ev(()=>card().slice(0,30)));
await ev(()=>who({n:60,h:H8.slice(0,4),hour:7,did:()=>R()<.88}));console.log('steady:',await ev(()=>rd()));
await ev(()=>who({n:60,h:H8.slice(0,4),hour:20,did:(k,i,wd)=>R()<(wd===5?.25:.85)}));console.log('friday:',await ev(()=>rd()+' '+COMPASS.WD[cpNow().weak]));
await ev(()=>who({n:60,h:H8.slice(0,4),hour:20,did:(k,i)=>{if(!k){window.on=R()<.55;return on;}return R()<(on?.9:.3);}}));console.log('key:',await ev(()=>rd()+' '+(cpNow().key||{}).title));
/* crash after adding a lot */
const crash=()=>who({n:60,h:H8.map((x,i)=>i<4?x:[x[0],x[1],12,x[3]]),hour:20,did:(k,i)=>i>9?R()<.9:R()<.2});
await ev(crash);console.log('crash:',await ev(()=>rd()));console.log('asks:',await ev(()=>card()));await shot('ask');
await tap('[data-act=cp-why][data-id=busy]');console.log('busy:',await ev(()=>card()));await shot('busy');await tap('[data-act=cp-yes]');console.log('parked:',await ev(()=>state.quests.filter(frozenNow).length+' of '+state.quests.length+' log '+state.cp.log[0].k+' card '+(card().indexOf('What is up')>=0)));
await ev(()=>{state.cp.log[0].d=FEAT.addDays(today(),-8);state.quests.forEach(q=>q.fz=[]);for(let i=7;i>=1;i--){const d=FEAT.addDays(today(),-i);state.history[d]={dailiesTotal:3,dailiesDone:3};}commit();});console.log('helped:',await ev(()=>{cpNow();return state.cp.log[0].a>state.cp.log[0].b;}));
await ev(crash);await tap('[data-act=cp-why][data-id=energy]');console.log('energy:',await ev(()=>card()));await tap('[data-act=cp-back]');await tap('[data-act=cp-why][data-id=fun]');console.log('fun:',await ev(()=>card()));await tap('[data-act=cp-yes]');console.log('swapped:',await ev(()=>state.quests.length+' '+state.quests.filter(frozenNow).length));
await ev(crash);await tap('[data-act=cp-why][data-id=forgot]');console.log('forgot:',await ev(()=>card()));await tap('[data-act=cp-yes]');console.log('form:',await ev(()=>!!document.querySelector('[data-form=quest]')&&!!ui.editId));
await ev(crash);await tap('[data-act=cp-ok]');console.log('left alone:',await ev(()=>cpAsk()+' '+(card().indexOf('What is up')>=0)));
/* away five days: welcome first, the question comes after the first tick; and somebody already coming back is left alone */
const away=()=>who({n:60,h:H8.slice(0,4),hour:9,closed:1,did:(k,i)=>i>5?R()<.9:false,s:s=>{s.wb=0;}});
await ev(away);console.log('away:',await ev(()=>rd()+' | '+card().slice(0,20)));await ev(()=>{const q=state.quests[0];state.wb=today();state.activity.push({d:today(),t:Date.now(),k:'habit',key:'q'+q.id,title:q.title,xp:20,m:1,st:q.stat,c:'daily'});q.lastDone=today();commit();});console.log('after a tick:',await ev(()=>rd()));
await ev(()=>who({n:60,h:H8.slice(0,4),did:(k,i)=>i>7||i<3?R()<.95:false}));console.log('coming back:',await ev(()=>rd()));
/* low moods: softer words */
await ev(()=>who({n:60,h:H8.slice(0,4),did:(k,i)=>i>8?R()<.9:R()<.1,mood:i=>i<9?(i%3?1:2):4}));console.log('heavy:',await ev(()=>rd()+' '+cpNow().heavy));await tap('[data-act=cp-why][data-id=energy]');console.log('soft:',await ev(()=>/someone you trust/.test(card())));await shot('heavy');console.log('quiet push:',await ev(()=>cpRem({1:['streak','x'],2:['a','b'],4:['a','b'],7:['a','b']})[1][0]));
/* reminders, widget, journal */
await ev(()=>who({n:60,h:H8.slice(0,4),closed:1,did:(k,i)=>{const w=i%14;if(w>9)return false;return w===9?k===1:R()<.9;},s:s=>{s.cp={note:{t:'You love the walk',d:today()}};}}));console.log('back:',await ev(()=>rd()+' '+(cpNow().back||{}).title));console.log('words:',await ev(()=>{const m=cpRem({1:['a','b'],2:['a','b'],4:['a','b'],7:['a','b']});return m[2].join(' / ')+' | '+m[4].join(' / ');}));
await ev(crash);console.log('journal:',await ev(()=>cpPrompt(today())));console.log('widget:',await ev(()=>{const l=agenda(today()).all.filter(i=>i.t==='h');return cpTop(l).length===l.length&&cpTop(l)[0].q===cpFirst();}));
/* the letter and the page */
await ev(()=>{window.FD=FEAT;who({n:60,h:H8.slice(0,4),hour:20,did:(k,i,wd)=>R()<(wd===3?.4:.95)});window._m=monday;monday=()=>today();render();});console.log('letter:',await ev(()=>card()));await shot('letter');
await ev(()=>{document.querySelector('#cp-note').value='You always feel better after a walk';document.querySelector('[data-form=cpnote]').requestSubmit();});console.log('note:',await ev(()=>state.cp.note.t+' | '+card()+' | kept '+normalize(JSON.parse(JSON.stringify(state))).cp.note.t.length));await ev(()=>{monday=_m;state.cp.log=[{d:FEAT.addDays(today(),-20),k:'park',w:'busy',b:.3,a:.7}];ui.tab='more';ui.sub='compass';commit();});await p.waitForTimeout(200);await shot('page');
console.log('page:',await ev(()=>document.querySelector('#app,main,body').innerText.replace(/\s+/g,' ').slice(0,900)));console.log('wide:',await ev(()=>document.documentElement.scrollWidth<=360));
const n0=await ev(()=>cpNow().traits.length);await tap('[data-act=cp-no]');console.log('removed:',await ev(n=>cpNow().traits.length===n-1,n0));await tap('[data-act=cp-all]');console.log('back again:',await ev(n=>cpNow().traits.length===n,n0));
await ev(crash);await ev(()=>{state.cp.off=1;commit();});console.log('off:',await ev(()=>card()+' '+cpLv()+' '+(cpPrompt(today())===FEAT.journalPrompt(today()))));
console.log('broken:',await ev(()=>[5,'x',[],{log:3,no:'a',note:7}].map(r=>{state.cp=r;CPS.k='';return cpNow()?1:0;}).join('')));
console.log('fast:',await ev(()=>{who({n:400,h:H8.map(x=>[x[0],x[1],400,1]),did:()=>R()<.8});const t=performance.now();for(let i=0;i<5;i++){CPS.k='';cpNow();}window.ms=(performance.now()-t)/5;return ms<60;}),SHOTS?await ev(()=>ms):'');
console.log('errors',JSON.stringify(errs));await b.close();})();
