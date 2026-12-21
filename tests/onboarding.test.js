const APP='file://'+require('path').resolve(__dirname,'..','index.html');
// First start without online accounts: name, 3 A/B/C questions, starter plan, then the guided tour.
// A player who already has progress skips the questions but gets the tour once. Both can be replayed from Settings.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 const page=async(seed)=>{const c=await b.newContext({viewport:{width:390,height:844}});await c.addInitScript(()=>{window.QL_CLOUD={url:'',key:''};});const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
   await p.route('**/fonts.*/**',r=>r.abort());if(seed)await p.addInitScript(s=>{if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
   await p.goto(APP);await p.waitForTimeout(1200);return p;};
 const txt=p=>p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' '));
 const tip=p=>p.evaluate(()=>{const t=document.querySelector('#tour:not([hidden]) .tour-tip');return t?t.innerText.replace(/\s+/g,' '):'(no tour)';});
 let p=await page();
 console.log('welcome:',/Welcome, hero/i.test(await txt(p)),'nav hidden:',await p.evaluate(()=>!document.querySelector('.nav')));
 await p.fill('input[name=name]','Sam');await p.evaluate(()=>document.querySelector('[data-form=onbname]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(300);
 console.log('q1:',(await txt(p)).slice(0,120));
 const pick=async id=>{await p.evaluate(id=>document.querySelector('[data-act="onb-pick"][data-id="'+id+'"]').click(),id);await p.waitForTimeout(250);};
 await pick('goal');console.log('q2 options:',await p.evaluate(()=>document.querySelectorAll('.onbopt').length));
 await pick('body');await pick('3');
 const plan=await p.evaluate(()=>[...document.querySelectorAll('.onbh')].map(h=>(h.getAttribute('aria-pressed')==='true'?'[x] ':'[ ] ')+h.innerText.replace(/\s+/g,' ')));
 console.log('plan:\n  '+plan.join('\n  '));
 // untick the first, then start
 await p.evaluate(()=>document.querySelector('.onbh[data-id="0"]').click());await p.evaluate(()=>document.querySelector('[data-act="onb-done"]').click());await p.waitForTimeout(500);
 const st=await p.evaluate(()=>({name:window.__ql.state.name,onb:window.__ql.state.onb,ans:window.__ql.state.onbAnswers,q:window.__ql.state.quests.map(q=>q.kind+':'+q.title+(q.anchor?' @'+q.anchor:'')+(q.subs.length?' +'+q.subs.length+' step':''))}));
 console.log('state:',JSON.stringify(st));
 // the tour
 await p.waitForTimeout(1200);
 const seen=[];for(let i=0;i<14;i++){const t=await tip(p);if(t==='(no tour)')break;seen.push(t.split(' ').slice(0,6).join(' '));
   if(i===0)console.log('tour hole around hero card:',await p.evaluate(()=>{const h=document.querySelector('.tour-hole').getBoundingClientRect(),c=document.querySelector('.card.hh').getBoundingClientRect();return Math.abs(h.left-c.left)<12&&Math.abs(h.width-c.width)<16;}),'tip inside screen:',await p.evaluate(()=>{const r=document.querySelector('.tour-tip').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;}));
   await p.evaluate(()=>document.querySelector('[data-tour="next"]').click());await p.waitForTimeout(350);}
 console.log('tour steps:',seen.length,'|',seen.join(' / '));
 console.log('tour done:',await p.evaluate(()=>window.__ql.state.tourDone),'overlay gone:',await tip(p));
 // replay and skip
 await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(200);
 console.log('settings has replay:',await p.evaluate(()=>!!document.querySelector('[data-act="tour-again"]')&&!!document.querySelector('[data-act="onb-again"]')));
 await p.evaluate(()=>document.querySelector('[data-act="tour-again"]').click());await p.waitForTimeout(1300);
 console.log('replay starts:',(await tip(p)).slice(0,40));
 await p.evaluate(()=>document.querySelector('[data-tour="skip"]').click());await p.waitForTimeout(200);console.log('skipped:',await tip(p),await p.evaluate(()=>window.__ql.state.tourDone));
 await p.screenshot({path:require('os').tmpdir()+'/onb_home.png'});
 // a player with progress: no questions, tour once
 p=await page({xp:3000,totalCompleted:40,quests:[{id:'a',kind:'daily',title:'Gym',stat:'body',stats:['body'],effort:1,created:1,lastDone:null,streak:0,subs:[],days:[],req:[]}]});
 console.log('existing player: questions shown:',/Question 1/.test(await txt(p)),'| home:',/DAILY HABITS/i.test(await txt(p)));
 await p.waitForTimeout(4500);console.log('existing player tour:',(await tip(p)).slice(0,40));
 console.log('errors',JSON.stringify(errs));await b.close();})();
