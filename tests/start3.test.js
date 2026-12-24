const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// The first minute: every real tap from first paint is counted. 1 pick, 2 done (level 2), 3 open the chest; then the gear is worn and Home opens
// with a plan, without a fourth tap. Also: nothing breaks in, closing halfway loses nothing, skip, account link, guests, existing players.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];let last=null;
 const open=async(o={})=>{if(last)await last.close(); /* one 3D page at a time */ const c=last=await b.newContext({viewport:o.vp||{width:400,height:858},isMobile:true,hasTouch:true,reducedMotion:o.calm?'reduce':'no-preference'});
  await c.addInitScript(([seed,ls,cloud])=>{window.QL_CLOUD=cloud?{url:'https://mock.supabase.test',key:'k'}:{url:'',key:''};
   if(!localStorage.getItem('t')){localStorage.setItem('t','1');if(seed)localStorage.setItem('life-questlog-v1',JSON.stringify(seed));for(const k in ls)localStorage.setItem(k,ls[k]);}
   new MutationObserver((m,ob)=>{if(document.querySelector('.s3c')){window.t3=performance.now();ob.disconnect();}}).observe(document,{childList:true,subtree:true});
   /* short moments are written down as they happen, so a slow computer cannot miss them */
   window.rec={};window.brk=()=>['#tour','#sheet','#celeb','#cbub','#updp','#tickhint','.toast.show','.stk'].filter(s=>[...document.querySelectorAll(s)].some(e=>!e.hidden)).join(',')||'nothing';
   new MutationObserver(()=>{const l=document.querySelector('#lvup .lvsub'),w=document.querySelector('.s3loot .s3n');if(l&&!rec.lv)rec.lv=l.innerText.replace(/\s+/g,' ')+' | breaks in: '+brk();
    if(w&&!rec.worn){rec.worn=1;setTimeout(()=>{const g=state.equipped.weapon;rec.worn='equipped '+g.rarity+' weapon '+(w.textContent===g.name)+' | on the 3D hero '+(heroCfg().equipped.weapon.name===g.name)+' | level '+lvl()+' | loot window '+!!document.querySelector('.modal')+' | breaks in: '+brk();},0);}}).observe(document,{childList:true,subtree:true});},[o.seed||null,o.ls||{},o.cloud!==false]);
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));for(const u of ['**/fonts.*/**','https://api.github.com/**','https://mock.supabase.test/**'])await p.route(u,r=>r.abort());
  p.taps=0;p.t=async s=>{await p.tap(s);p.taps++;};await p.goto(APP);return p;};
 const E=(p,f,a)=>p.evaluate(f,a),busy=p=>E(p,()=>brk());
 let p=await open();await p.waitForSelector('.s3c');
 const early=await E(p,()=>{document.querySelector('.s3c').dispatchEvent(new Event('x'));return Math.round(t3);});console.log('open to first interactive:',early,'ms | under 3 s:',early<3000);
 console.log('first screen: choices',await E(p,()=>document.querySelectorAll('.s3c').length),'| links:',await E(p,()=>[...document.querySelectorAll('.s3links button')].map(x=>x.textContent).join(', ')),'| all on screen:',await E(p,()=>[...document.querySelectorAll('#s3 button')].every(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;})));
 await p.t('.s3c[data-id=body]');await p.waitForTimeout(500);console.log('quest:',await E(p,()=>document.querySelector('.s3n').textContent),'| breaks in:',await busy(p));
 const t2=Date.now();await p.t('[data-s3=done]');console.log('saved at the tap:',await E(p,()=>{const s=JSON.parse(localStorage.getItem('life-questlog-v1'));return s.onb+' '+s.totalCompleted+' '+s.quests.length+' '+s.starter.open;}));
 await p.waitForFunction(()=>rec.lv);console.log('level-up:',await E(p,()=>rec.lv));
 await p.waitForSelector('#jchest');console.log('done to chest: '+(Date.now()-t2)+' ms');await p.waitForTimeout(500);await p.t('#jchest .jc-tap');
 await p.waitForFunction(()=>rec.worn&&rec.worn!==1);console.log('TAPS to worn gear:',p.taps,'|',await E(p,()=>rec.worn));
 await p.waitForSelector('.nav',{timeout:15000});await p.waitForTimeout(700);
 console.log('home after taps:',p.taps,'| plan:',await E(p,()=>state.quests.map(q=>q.kind+':'+q.title+(isDone(q)?' (done)':'')).join('; ')),'| card:',await E(p,()=>document.querySelector('.s3home').innerText.replace(/\s+/g,' ')));
 console.log('nothing over home:',await busy(p),'| layer gone:',await E(p,()=>!document.getElementById('s3')),'| chests left:',await E(p,()=>state.starter.n+' '+state.starter.open.length),'| boss ready:',await E(p,()=>unlocked('dungeon')&&BOSS.winChance(heroObj(),BOSS.ORDER[0])>=.85));
 await p.waitForTimeout(6000);console.log('achievements after a while:',await busy(p));
 await E(p,()=>{state.quests.slice(1,3).forEach(q=>toggleRec(q.id));ui.modal=null;render();});console.log('after 3 done:',await E(p,()=>document.querySelector('.s3home').innerText.replace(/\s+/g,' ')));
 await E(p,()=>document.querySelector('[data-act=s3-auth]').click());console.log('account:',await E(p,()=>!!document.querySelector('[data-form=auth]')&&!!document.querySelector('[data-act=s3-noauth]')));await E(p,()=>document.querySelector('[data-act=s3-noauth]').click());console.log('not now: back home',await E(p,()=>!!document.querySelector('.nav')));
 await p.reload();await p.waitForTimeout(900);console.log('after reload: home',await E(p,()=>!!document.querySelector('.nav')&&!S3.on));
 // tune the plan: two questions, the untouched habits make room, done ones stay
 p=await open({cloud:false,calm:true});await p.t('.s3c[data-id=mind]');await p.waitForTimeout(450);await p.t('[data-s3=other]');await p.waitForTimeout(50);console.log('another one:',await E(p,()=>document.querySelector('.s3n').textContent));await p.t('[data-s3=back]');await p.t('.s3c[data-id=spirit]');await p.waitForTimeout(450);await p.t('[data-s3=done]');await p.waitForSelector('#jchest');await p.waitForTimeout(400);await p.t('#jchest .jc-tap');await p.waitForSelector('[data-act=s3-tune]');
 await p.t('[data-act=s3-tune]');const q1=await E(p,()=>document.querySelector('.authc .cap').textContent);await p.t('[data-act=onb-cancel]');const kept=await E(p,()=>state.quests.length);await p.t('[data-act=s3-tune]');await p.t('[data-act=onb-pick][data-id=feel]');await p.t('[data-act=onb-next]');await p.t('[data-act=onb-pick][data-id=am]');await p.t('[data-act=onb-next]');await p.t('[data-act=onb-done]');await p.waitForTimeout(300);
 console.log('tune:',q1.slice(0,15),'| never mind keeps',kept,'| then',await E(p,()=>state.quests.length+' habits, doubles '+(state.quests.length-new Set(state.quests.map(q=>q.title.replace(/\d+/,'#'))).size)+', first still done '+isDone(state.quests[0])+', answers '+JSON.stringify(state.onbAnswers)));
 // closed right after the second tap: the chest waits on Home
 p=await open();await p.t('.s3c[data-id=career]');await p.waitForTimeout(450);await p.t('[data-s3=done]');await p.reload();await p.waitForTimeout(900);console.log('closed halfway: home',await E(p,()=>!!document.querySelector('.nav')),'| chest waits',await E(p,()=>!!document.querySelector('[data-act=open-start]')),'| habits',await E(p,()=>state.quests.length));
 // skip: Home, small plan, the pointer; the first tick gives the same chest, once
 p=await open();await p.t('[data-s3=skip]');await p.waitForTimeout(900);console.log('skip: habits',await E(p,()=>state.quests.length+' pointer '+!document.getElementById('tickhint').hidden));await E(p,()=>toggleRec(state.quests[0].id));console.log('skip, first tick: chests',await E(p,()=>state.starter.open.join()));
 // who does not see it
 const on=p=>E(p,()=>S3.on?S3.step:document.querySelector('[data-form=auth]')?'sign in':document.querySelector('.nav')?'home':'?');
 const S={v:2,curve:2,name:'Dean',xp:500,totalCompleted:20,quests:[]};
 p=await open({seed:S,cloud:false});await p.waitForTimeout(500);const a=await on(p);p=await open({seed:S});await p.waitForTimeout(500);const c=await on(p);p=await open({ls:{'ql-known':'1'}});await p.waitForTimeout(500);const d=await on(p);
 p=await open({ls:{'ql-session':JSON.stringify({access_token:'a',refresh_token:'r',expires_at:9e9,user:{id:'u1',email:'x@y.z'}})}});await p.waitForTimeout(1500);console.log('existing player:',a,'| with accounts, signed out:',c,'| known phone:',d,'| signed in, server away:',await on(p),await E(p,()=>document.querySelector('.s3t').textContent));
 for(const vp of [{width:360,height:740},{width:360,height:600},{width:800,height:1100}]){p=await open({vp,calm:true});await p.waitForSelector('.s3c');const fit=()=>E(p,()=>{const r=[...document.querySelectorAll('#s3 button,#s3 h1')].map(e=>e.getBoundingClientRect());return r.every(x=>x.top>=0&&x.bottom<=innerHeight&&x.right<=innerWidth);});const f1=await fit();await E(p,()=>document.querySelector('.s3c').click());await p.waitForTimeout(300);console.log('fits '+vp.width+'x'+vp.height+':',f1,await fit());}
 console.log('errors',JSON.stringify(errs));await b.close();})();
