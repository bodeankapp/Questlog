const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// The full starter questions (Settings > Answer the starter questions again; new players start with tests/start3.test.js): 3 multi-pick questions (Next stays off until something is picked), a pre-ticked
// starter loadout of 5 to 6 habits worth about 60 minutes a day, then home with one pointer at the first checkbox.
// The 12-step tour is skipped for new players but can be replayed. A player who already has progress skips the
// questions but still gets the tour once. Both can be replayed from Settings.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 const page=async(seed)=>{const c=await b.newContext({viewport:{width:390,height:844}});await c.addInitScript(()=>{window.QL_CLOUD={url:'',key:''};});const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
   await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());if(seed)await p.addInitScript(s=>{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
   await p.goto(APP);await p.waitForTimeout(1200);return p;};
 const txt=p=>p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' '));
 const tip=p=>p.evaluate(()=>{const t=document.querySelector('#tour:not([hidden]) .tour-tip');return t?t.innerText.replace(/\s+/g,' '):'(no tour)';});
 const nextOff=p=>p.evaluate(()=>document.querySelector('[data-act="onb-next"]').disabled);
 const click=(p,sel)=>p.evaluate(s=>document.querySelector(s).click(),sel);
 const pick=async(p,id)=>{await click(p,'[data-act="onb-pick"][data-id="'+id+'"]');await p.waitForTimeout(80);};
 const next=async p=>{await click(p,'[data-act="onb-next"]');await p.waitForTimeout(250);};
 const plan=p=>p.evaluate(()=>[...document.querySelectorAll('.onbh')].map(h=>(h.getAttribute('aria-pressed')==='true'?'[x] ':'[ ] ')+h.innerText.replace(/\s+/g,' ')));
 const tot=p=>p.evaluate(()=>document.getElementById('onbtot').textContent);
 // a new player now starts with the three-tap start; here the older questions are opened directly
 const ask=p=>p.evaluate(()=>{ui.onbStep=1;ui.onbA={};render();});
 let p=await page();await ask(p);await p.waitForTimeout(200);
 const t0=await txt(p);
 console.log('first screen is question 1:',/QUESTION 1 OF 3/i.test(t0),'| name step gone:',!(await p.evaluate(()=>!!document.querySelector('[data-form=onbname]'))),'| nav hidden:',await p.evaluate(()=>!document.querySelector('.nav')));
 console.log('q1:',t0.slice(t0.search(/QUESTION 1/i),t0.search(/QUESTION 1/i)+90));
 console.log('next disabled with nothing picked:',await nextOff(p));
 await next(p);console.log('disabled next does nothing:',/QUESTION 1 OF 3/i.test(await txt(p)));
 await pick(p,'habits');console.log('after one pick, next disabled:',await nextOff(p));
 await pick(p,'habits');console.log('after unpicking, next disabled:',await nextOff(p));
 await pick(p,'goal');await pick(p,'feel');console.log('multi-pick q1:',await p.evaluate(()=>[...document.querySelectorAll('[data-act="onb-pick"][aria-pressed="true"]')].map(x=>x.dataset.id).join(',')));
 await next(p);console.log('q2 options:',await p.evaluate(()=>document.querySelectorAll('[data-act="onb-pick"]').length),'next disabled:',await nextOff(p));
 await pick(p,'body');await next(p);
 console.log('q3 next disabled:',await nextOff(p));await pick(p,'am');await pick(p,'pm');await next(p);
 let pl=await plan(p);console.log('1 area plan: '+pl.length+' habits, all ticked: '+pl.every(x=>x.startsWith('[x]'))+' | '+(await tot(p)));
 console.log('  '+pl.join('\n  '));
 const startVis=()=>p.evaluate(()=>{const r=document.querySelector('[data-act="onb-done"]').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;});
 console.log('start visible without scrolling:',await startVis());
 console.log('start button:',await p.evaluate(()=>[...document.querySelectorAll('[data-act="onb-done"]')].map(b=>b.textContent).join('|')),'| form fields:',await p.evaluate(()=>document.querySelectorAll('#app input,#app select,#app textarea').length));
 await click(p,'.onbh[data-id="1"]');console.log('untick one:',(await plan(p))[1].slice(0,4),'| total now:',await tot(p));
 await click(p,'[data-act="onb-done"]');await p.waitForTimeout(600);
 console.log('achievement popup before first tick:',await p.evaluate(()=>{const e=document.getElementById('celeb');return e&&!e.hidden?'shown':'held';}));
 const st=await p.evaluate(()=>({onb:window.__ql.state.onb,tourDone:window.__ql.state.tourDone,tickHint:window.__ql.state.tickHint,ans:window.__ql.state.onbAnswers,q:window.__ql.state.quests.map(q=>q.kind+':'+q.title)}));
 console.log('state:',JSON.stringify(st));
 await p.waitForTimeout(1200);
 console.log('home:',/Today Week Month Year/i.test(await txt(p)),'| tour shown:',await tip(p));
 const hint=await p.evaluate(()=>{const h=document.getElementById('tickhint');if(!h||h.hidden)return 'none';const r=h.querySelector('.thint-ring').getBoundingClientRect(),c=document.querySelector('#app li.todo .check').getBoundingClientRect(),t=h.querySelector('.thint-tip').getBoundingClientRect();
   return 'ring on first checkbox: '+(Math.abs(r.left+5-c.left)<2&&Math.abs(r.top+5-c.top)<2)+' | checkbox on screen: '+(c.top>=0&&c.bottom<=innerHeight)+' | tip on screen: '+(t.left>=0&&t.right<=innerWidth&&t.bottom<=innerHeight)+' | '+h.querySelector('.thint-tip').innerText.replace(/\s+/g,' ');});
 console.log('hint:',hint);
 await click(p,'#app li.todo .check[data-act="toggle"]');await p.waitForTimeout(600);
 await p.waitForTimeout(2600);console.log('achievement popup after first tick:',await p.evaluate(()=>{const e=document.getElementById('celeb');return e&&!e.hidden?'shown':'held';}));
 console.log('after first tick: hint',await p.evaluate(()=>{const h=document.getElementById('tickhint');return h&&!h.hidden?'shown':'gone';}),'tickHint',await p.evaluate(()=>window.__ql.state.tickHint),'done',await p.evaluate(()=>window.__ql.state.totalCompleted));
 await p.reload();await p.waitForTimeout(1500);console.log('after reload: questions',/QUESTION 1/i.test(await txt(p)),'hint',await p.evaluate(()=>{const h=document.getElementById('tickhint');return h&&!h.hidden?'shown':'gone';}),'tour',await tip(p));
 // the scaling rules, checked over every combination of answers
 const sc=await p.evaluate(()=>{const A=['body','mind','craft','career','spirit'],G=['habits','goal','structure','feel'],T=['am','mid','pm','bed'];
   const sub=a=>{const r=[];for(let m=1;m<1<<a.length;m++)r.push(a.filter((_,i)=>m>>i&1));return r;};const out={};let lo=999,hi=0;
   for(const ar of sub(A))for(const g of sub(G))for(const t of sub(T)){const l=onbSuggest({area:ar,goal:g,time:t}),m=l.reduce((s,h)=>s+h.min,0),k=Math.min(ar.length,3);
     (out[k]=out[k]||{});out[k][l.length]=1;lo=Math.min(lo,m);hi=Math.max(hi,m);}
   return 'habits for 1 pick: '+Object.keys(out[1])+' | 2 picks: '+Object.keys(out[2])+' | 3+ picks: '+Object.keys(out[3])+' | minutes '+lo+'-'+hi+' (target '+OB_DAILY_MIN+')';});
 console.log('scaling:',sc);
 // replay the questions with 3 picks everywhere
 await click(p,'.nb[data-id="more"]');await p.waitForTimeout(200);await click(p,'[data-act="go"][data-id="settings"]');await p.waitForTimeout(200);
 console.log('settings has replay:',await p.evaluate(()=>!!document.querySelector('[data-act="tour-again"]')&&!!document.querySelector('[data-act="onb-again"]')));
 await click(p,'[data-act="onb-again"]');await p.waitForTimeout(300);
 for(const id of ['habits','goal','structure'])await pick(p,id);await next(p);
 for(const id of ['body','mind','spirit'])await pick(p,id);await next(p);
 for(const id of ['am','mid','bed'])await pick(p,id);await next(p);
 pl=await plan(p);const mins=await p.evaluate(()=>ui.onbList.reduce((s,h)=>s+h.min,0));
 console.log('3 area plan: '+pl.length+' habits, all ticked: '+pl.every(x=>x.startsWith('[x]'))+' | '+(await tot(p))+' | minutes '+mins);
 console.log('  '+pl.join('\n  '));
 console.log('start visible on 6-habit loadout:',await startVis(),'| big goal tag:',await p.evaluate(()=>ui.onbList.filter(h=>/big goal/.test(h.title)).map(h=>statName(h.stat)).join(',')));
 console.log('areas covered:',await p.evaluate(()=>[...new Set(ui.onbList.map(h=>h.stat))].sort().join(',')));
 await click(p,'[data-act="onb-done"]');await p.waitForTimeout(600);
 console.log('replay keeps progress: done',await p.evaluate(()=>window.__ql.state.totalCompleted),'| habits',await p.evaluate(()=>window.__ql.state.quests.length),'| hint',await p.evaluate(()=>window.__ql.state.tickHint||0));
 // the full tour still works on request
 await click(p,'.nb[data-id="more"]');await p.waitForTimeout(200);await click(p,'[data-act="go"][data-id="settings"]');await p.waitForTimeout(200);
 await click(p,'[data-act="tour-again"]');await p.waitForTimeout(1300);
 console.log('replay starts:',(await tip(p)).slice(0,40));
 const seen=[];for(let i=0;i<14;i++){const t=await tip(p);if(t==='(no tour)')break;seen.push(t.split(' ').slice(0,6).join(' '));
   if(i===0)console.log('tour hole around hero card:',await p.evaluate(()=>{const h=document.querySelector('.tour-hole').getBoundingClientRect(),c=document.querySelector('.card.hh').getBoundingClientRect();return Math.abs(h.left-c.left)<12&&Math.abs(h.width-c.width)<16;}),'tip inside screen:',await p.evaluate(()=>{const r=document.querySelector('.tour-tip').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;}));
   await click(p,'[data-tour="next"]');await p.waitForTimeout(350);}
 console.log('tour steps:',seen.length,'|',seen.join(' / '));
 console.log('tour done:',await p.evaluate(()=>window.__ql.state.tourDone),'overlay gone:',await tip(p));
 // a brand-new player with 3 picks: all 6 starter habits are on home, none folded away
 p=await page();await ask(p);await p.waitForTimeout(200);for(const q of [['habits','goal','feel'],['body','craft','career'],['am','pm','bed']]){for(const id of q)await pick(p,id);await next(p);}
 const six=await p.evaluate(()=>ui.onbList.map(h=>h.title));await click(p,'[data-act="onb-done"]');await p.waitForTimeout(1400);
 console.log('home shows all 6 starter habits:',await p.evaluate(six=>{const on=[...document.querySelectorAll('#app li.todo .qt')].map(x=>x.textContent);return six.filter(t=>on.includes(t)).length+' of '+six.length+' | fold button: '+!!document.querySelector('[data-act="fold"][data-id="habits"]');},six));
 // a player with progress: no questions, tour once
 p=await page({xp:3000,totalCompleted:40,quests:[{id:'a',kind:'daily',title:'Gym',stat:'body',stats:['body'],effort:1,created:1,lastDone:null,streak:0,subs:[],days:[],req:[]}]});
 console.log('existing player: questions shown:',/Question 1/i.test(await txt(p)),'| home:',/Today Week Month Year/i.test(await txt(p)),'| hint:',await p.evaluate(()=>{const h=document.getElementById('tickhint');return h&&!h.hidden?'shown':'none';}));
 await p.waitForTimeout(4500);console.log('existing player tour:',(await tip(p)).slice(0,40));
 await click(p,'[data-tour="skip"]');await p.waitForTimeout(200);console.log('skipped:',await tip(p),await p.evaluate(()=>window.__ql.state.tourDone));
 console.log('errors',JSON.stringify(errs));await b.close();})();
