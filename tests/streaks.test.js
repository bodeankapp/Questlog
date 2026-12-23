const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Streak rules: one missed day keeps a streak (once per 7 days), freezes cover a second missed day, freezes are earned
// with perfect days, undo restores the streak, habits can be mastered and brought back, anchors show on Home.
const {chromium}=require('playwright');
const k=v=>String(v).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+k(d.getMonth()+1)+'-'+k(d.getDate()),off=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d);};
const H=(id,title,extra)=>Object.assign({id,kind:'daily',title,stat:'body',stats:['body'],effort:1,due:'',created:Date.now()-40*864e5,lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0,days:[],req:[]},extra||{});
async function open(b,seed){const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
  await p.route('**/fonts.*/**',r=>r.abort());
  await p.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));},seed);
  await p.goto(APP);await p.waitForTimeout(1200);return {p,errs};}
const Q=(p,id)=>p.evaluate(id=>{const q=window.__ql.state.quests.find(x=>x.id===id);return q&&{streak:q.streak,lastDone:q.lastDone,graceAt:q.graceAt||null};},id);
const live=(p,id)=>p.evaluate(id=>{const r=[...document.querySelectorAll('li.todo')].find(l=>l.querySelector('[data-id="'+id+'"]'));return r?r.innerText.replace(/\s+/g,' '):'(not on Home)';},id);
const tick=(p,id)=>p.evaluate(id=>document.querySelector('li.todo [data-act="toggle"][data-id="'+id+'"]').click(),id);
(async()=>{const b=await chromium.launch();const all=[];
 // 1) one missed day keeps the streak; two need a freeze, and one freeze day protects every habit
 let {p,errs}=await open(b,{xp:3000,sfz:1,sfzSeen:off(-3),quests:[
   H('a','Read',{streak:5,lastDone:off(-2)}),
   H('g','Gym',{streak:5,lastDone:off(-3)}),
   H('w','Walk',{streak:4,lastDone:off(-3)})]});
 console.log('freezes after rollover:',await p.evaluate(()=>window.__ql.state.sfz),'freeze day:',await p.evaluate(()=>Object.keys(window.__ql.state.sfzDays).join(',')),'expected',off(-1));
 console.log('Read row:',await live(p,'a'));
 await tick(p,'a');await p.waitForTimeout(300);console.log('Read after tick:',JSON.stringify(await Q(p,'a')));
 await tick(p,'g');await p.waitForTimeout(300);console.log('Gym after tick:',JSON.stringify(await Q(p,'g')));
 await tick(p,'w');await p.waitForTimeout(300);console.log('Walk after tick:',JSON.stringify(await Q(p,'w')));
 await p.waitForTimeout(400);await tick(p,'a');await p.waitForTimeout(300);console.log('Read after undo:',JSON.stringify(await Q(p,'a')));
 all.push(...errs);await p.close();
 // 2) without a freeze, two missed days end the streak; the free pass works once per 7 days
 ({p,errs}=await open(b,{xp:3000,sfz:0,sfzSeen:off(-3),quests:[
   H('w','Walk',{streak:4,lastDone:off(-3)}),
   H('r','Run',{streak:6,lastDone:off(-2),graceAt:off(-4)}),
   H('h','Journal',{streak:9,lastDone:off(-2)})]}));
 console.log('Journal row:',await live(p,'h'));
 console.log('no-freeze freezes:',await p.evaluate(()=>window.__ql.state.sfz));
 await tick(p,'w');await p.waitForTimeout(300);console.log('Walk without freeze:',JSON.stringify(await Q(p,'w')));
 await tick(p,'r');await p.waitForTimeout(300);console.log('Run second pass in 7 days:',JSON.stringify(await Q(p,'r')));
 all.push(...errs);await p.close();
 // 3) seven perfect days earn a freeze
 const hist={};for(let i=8;i>=2;i--)hist[off(-i)]={dailiesDone:3,dailiesTotal:3};
 ({p,errs}=await open(b,{xp:3000,sfz:0,sfzSeen:off(-9),history:hist,quests:[H('a','Read'),H('b','Write'),H('c','Stretch')]}));
 console.log('earned:',await p.evaluate(()=>window.__ql.state.sfz),'progress:',await p.evaluate(()=>window.__ql.state.sfzProg));
 console.log('freeze line:',await p.evaluate(()=>{const l=document.getElementById('lvup');if(l)l.remove();document.querySelector('[data-act="streak"]').click();const t=document.querySelector('.sfzl').innerText;document.getElementById('lvup').remove();return t.replace(/\s+/g,' ');}));
 all.push(...errs);await p.close();
 // 4) master a habit (running 40 days), then bring it back; anchors show on Home
 ({p,errs}=await open(b,{xp:3000,quests:[H('m','Meditate',{anchor:'After morning coffee'}),H('n','New habit',{created:Date.now()})]}));
 console.log('anchor row:',await live(p,'m'));
 await p.evaluate(()=>document.querySelector('li.todo .more[data-id="m"]').click());await p.waitForTimeout(250);
 console.log('menu:',await p.evaluate(()=>document.querySelector('li.todo .hage').innerText),'| buttons:',await p.evaluate(()=>[...document.querySelectorAll('li.todo .row .btn')].map(x=>x.textContent).join('|')));
 const xp0=await p.evaluate(()=>window.__ql.state.xp);
 await p.evaluate(()=>document.querySelector('[data-act="master-ask"]').click());await p.waitForTimeout(250);
 await p.evaluate(()=>document.querySelector('[data-act="master"]').click());await p.waitForTimeout(400);
 console.log('mastered:',await p.evaluate(()=>window.__ql.state.mastered.map(m=>m.title+':'+m.days).join(',')),'still a habit:',await p.evaluate(()=>window.__ql.state.quests.some(q=>q.id==='m')),'xp gained:',(await p.evaluate(()=>window.__ql.state.xp))>xp0);
 await p.evaluate(()=>document.querySelector('li.todo .more[data-id="n"]').click());await p.waitForTimeout(250);
 console.log('new habit can be mastered:',await p.evaluate(()=>!!document.querySelector('[data-act="master-ask"]')));
 await p.evaluate(()=>{window.__ql.state;document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(250);
 await p.evaluate(()=>{document.querySelector('[data-act="go"][data-id="ach"]').click();document.querySelector('[data-act="go"][data-id="stats"]').click();});await p.waitForTimeout(300);
 console.log('analytics:',await p.evaluate(()=>/Automatic habits \(1\)/i.test(document.body.innerText)));
 await p.evaluate(()=>document.querySelector('[data-act="unmaster"]').click());await p.waitForTimeout(300);
 console.log('brought back:',await p.evaluate(()=>window.__ql.state.quests.filter(q=>q.title==='Meditate').map(q=>q.anchor+'|'+q.streak).join(',')),'mastered left:',await p.evaluate(()=>window.__ql.state.mastered.length));
 // anchor field in the form
 await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(250);
 await p.evaluate(()=>document.querySelector('[data-act="new"][data-kind="daily"]').click());await p.waitForTimeout(250);
 await p.fill('#f-title','Floss');await p.fill('input[name=anchor]','After brushing my teeth');
 await p.evaluate(()=>document.querySelector('[data-form=quest]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(400);
 console.log('form anchor:',await p.evaluate(()=>{const q=window.__ql.state.quests.find(x=>x.title==='Floss');return q&&q.anchor;}));
 await p.evaluate(()=>document.querySelector('[data-act="new"][data-kind="main"]')?0:0);
 await p.evaluate(()=>document.querySelector('[data-act="new"][data-kind="daily"]').click());await p.waitForTimeout(200);await p.selectOption('#f-kind','main');await p.waitForTimeout(200);
 console.log('anchor hidden for quests:',await p.evaluate(()=>document.querySelector('#anc-wrap').hidden));
 all.push(...errs);await p.close();
 console.log('errors',JSON.stringify(all));await b.close();})();
