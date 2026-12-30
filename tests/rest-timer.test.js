// The rest timer of a workout: ticking a set starts it, the last tick counts, two beeps at the end; the Android plugin or the page beeps, never both.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const open=async fake=>{const c=await b.newContext({viewport:{width:400,height:800},isMobile:true,hasTouch:true});
  /* a clock that can be moved: skip(ms) */
  await c.addInitScript(f=>{const D=Date;let off=+sessionStorage.getItem('off')||0;class F extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off);}static now(){return D.now()+off;}}window.Date=F;window.skip=ms=>{off+=ms;sessionStorage.setItem('off',off);};
    window.calls=[];if(f){const P={start:o=>{calls.push('start '+Math.round((o.at-Date.now())/1000));return f==='old'?Promise.reject(new Error('not implemented')):Promise.resolve();},cancel:()=>{calls.push('cancel');return Promise.resolve();}};window.Capacitor={isNativePlatform:()=>true,Plugins:{RestTimer:P}};}},fake||'');
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(900);await prep(p);return p;};
const prep=p=>p.evaluate(()=>{showLevelUp=function(){};celebrate=function(){};streakCheck=function(){};window.beeps=0;const o=SND.beep;SND.beep=function(){beeps++;return o();};window.L=()=>{const r=rtRun();return r?Math.ceil((r.e-Date.now())/1000):0;};window.B=()=>{const e=document.getElementById('wo-rt');return e?e.innerText.replace(/\s+/g,' ').trim():'none';};
  state.onb=1;state.tourDone=1;if(!state.quests.length)state.quests=[mk('daily','Read','mind',1)];state.xp=BOSS.cumXp(12);if(!state.wo){wo();woStart('push');state.wo.c.x.forEach(x=>x.s.forEach(s=>{s[0]=50;s[1]=8;}));}ui.tab='more';ui.sub='workouts';woTo('log');});
let p=await open();const ev=(f,a)=>p.evaluate(f,a),ck=async s=>{await p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await p.waitForTimeout(40);},tick=(x,s)=>ck(`[data-act=wo-tick][data-x="${x}"][data-s="${s}"]`),B=()=>ev(()=>B()),L=()=>ev(()=>L());
const over=async()=>{await ev(()=>skip(L()*1000+300));await p.waitForTimeout(500);};
console.log('before the first set:',await B(),'| runs',await L());
await tick(0,0);console.log('ticked:',await L(),await B());
await ev(()=>skip(40000));await p.waitForTimeout(450);console.log('40 s later:',await B());await tick(0,1);await tick(0,2);console.log('two more sets, one timer from full:',await L());
await ev(()=>skip(10000));await tick(0,2);console.log('untick starts nothing:',await L());await ev(()=>rtStop());await tick(0,1);console.log('untick after stop:',await L());
await tick(0,1);await over();console.log('over:',await B(),'| beeps',await ev(()=>beeps));await p.waitForTimeout(700);console.log('only once:',await ev(()=>beeps));await tick(0,2);console.log('next set starts it again:',await L(),await B());
await ev(()=>skip(30000));await ck('.wo-rt [data-s="1"]');await ck('.wo-rt [data-s="1"]');console.log('30 more on the way:',await L());await ck('.wo-rt [data-s="-1"]');console.log('15 less:',await L(),'| kept',await ev(()=>normalize(state).wo.r));await tick(1,0);console.log('next one uses it:',await L());
await ck('[data-act=wo-rx0]');console.log('stopped:',await L(),await B());await tick(1,1);console.log('and the next set:',await L());
await ev(()=>skip(95000));await ck('.wo-rt [data-s="-1"]');console.log('less than nothing left:',await L(),'beeps',await ev(()=>beeps));
// reload, and a reload long after
await tick(1,2);await ev(()=>{save(true);skip(20000);});await p.reload();await p.waitForTimeout(900);await prep(p);console.log('after a reload:',await L(),/^Rest 1:/.test(await B()));
await ev(()=>{sessionStorage.setItem('off',+sessionStorage.getItem('off')+400000);});await p.reload();await p.waitForTimeout(900);await prep(p);await p.waitForTimeout(400);console.log('long over after a reload: runs',await L(),'beeps',await ev(()=>beeps),await B());
// off, on, limits, before the workout
await ck('.wo-rt .jsw');await tick(2,0);console.log('off:',await L(),await B(),'| kept',await ev(()=>normalize(state).wo.ro));await ck('.wo-rt .jsw');await tick(2,1);console.log('on again:',await L());
console.log('limits:',await ev(()=>{const w=state.wo,r=[];w.r=15;rtMore(-1);r.push(w.r);w.r=600;rtMore(1);r.push(w.r);['x',-4,1,99999,97].forEach(v=>{const s=JSON.parse(JSON.stringify(state));s.wo.r=v;r.push(normalize(s).wo.r);});w.r=90;return r.join();}));
await ev(()=>{rtStop();render();});await tick(2,2);await ck('[data-act=wo-fin]');await ck('[data-act=wo-end]');console.log('finished: runs',await L(),'| stored',await ev(()=>localStorage.getItem('ql-rest')),'| bar',await B());
await ck('[data-act=close]');await ck('.wo-gear');await ck('.bsheet [data-act=wo-rt][data-s="1"]');console.log('set before the workout:',await ev(()=>document.querySelector('.bsheet [data-act=wo-rt]').parentNode.innerText.replace(/\s+/g,' ')));await ck('.bsheet [data-act=wo-ro][data-id="0"]');console.log('off there:',await ev(()=>state.wo.ro+' '+!document.querySelector('.bsheet [data-act=wo-rt]')));await ck('.bsheet [data-act=wo-ro][data-id="1"]');await ck('.btn[data-act=close]');
await ev(()=>{woStart('push');state.wo.c.x[0].s[0]=[50,8,0];woTo('log');});await tick(0,0);console.log('used:',await L());await ck('[data-act=wo-ask]');await ck('[data-act=wo-drop]');console.log('thrown away:',await L(),await ev(()=>localStorage.getItem('ql-rest')));
await ev(()=>{ui.woPast={id:state.wo.h[0].id,d:today(),n:'x',x:[{n:'Squat',s:[[50,5,0]]}]};woTo('past');});await tick(0,0);console.log('an old workout starts nothing:',await L(),await B());
console.log('sound: works with the game sounds off',await ev(async()=>{state.snd=false;const h=SND.beep();await new Promise(r=>setTimeout(r,500));state.snd=true;return !!h;}));
// Android with the plugin: it beeps, the page does not
p=await open('new');await tick(0,0);await tick(0,1);await ck('.wo-rt [data-s="1"]');await over();console.log('android:',await ev(()=>calls.join(', ')),'| page beeps',await ev(()=>beeps));await tick(0,2);await ck('[data-act=wo-rx0]');console.log('stop:',await ev(()=>calls.slice(-1)[0]));
await tick(1,0);await ev(()=>{save(true);skip(20000);});await p.reload();await p.waitForTimeout(900);await prep(p);await p.waitForTimeout(300);console.log('app started again: set once more',await ev(()=>calls.join()));await ck('[data-act=wo-fin]');await ck('[data-act=wo-end]');console.log('finish:',await ev(()=>calls.slice(-1)[0]));
// an installed app from before the plugin
p=await open('old');await tick(0,0);await over();console.log('older app: page beeps',await ev(()=>beeps));
console.log('errors',JSON.stringify(errs));await b.close();})().catch(e=>{console.log(e);process.exit(1);});
