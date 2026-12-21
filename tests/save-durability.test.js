const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// Saved progress survives: 36 reloads at random moments (mid-commit, during a render, right after a timer tick),
// a missing or unreadable main save comes back from the backup copy, a blank hero is never written over progress,
// a save with a broken quest still opens, and signing out removes the backup too.
const {chromium}=require('playwright');
const today=new Date().toISOString().slice(0,10);
const seed={v:2,name:'Dean',onb:1,tourDone:1,xp:2400,totalCompleted:140,gold:300,
  quests:[{id:'h1',kind:'daily',title:'Read',effort:1,stat:'mind',streak:4,lastDone:today},{id:'h2',kind:'daily',title:'Gym',effort:2,stat:'body'},{id:'w1',kind:'weekly',title:'Plan week',effort:2,stat:'mind'}],
  journal:Array.from({length:300},(_,i)=>({id:'j'+i,d:today,t:Date.now()-i*864e5,text:'Entry '+i+' '+'felt good today '.repeat(25),mood:3,tags:['run']})),
  activity:Array.from({length:300},(_,i)=>({d:today,t:Date.now()-i*1000,k:'habit',key:'qh1',title:'Read',xp:10,m:1,st:'mind',c:'daily'}))};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
await p.goto(APP);await p.evaluate(s=>localStorage.setItem('life-questlog-v1',JSON.stringify(s)),seed);await p.reload();await p.waitForTimeout(800);
const look=()=>p.evaluate(()=>{const s=window.__ql&&window.__ql.state;let j=null;try{j=JSON.parse(localStorage.getItem('life-questlog-v1'));}catch(e){}
  return {live:s?s.name+':'+s.quests.length+':'+(s.journal||[]).length:'-',saved:j?j.name+':'+j.quests.length+':'+(j.journal||[]).length:'none'};});
let lost=0,first='';
for(let i=0;i<36;i++){const how=i%4,wait=Math.floor(Math.random()*1200);
  if(how===1)await p.evaluate(()=>{window.__ql.state.gold++;window.__ql.commit();});
  if(how===2)await p.evaluate(()=>window.__ql.render());
  if(how===3)await p.evaluate(()=>tmCheck());
  await p.reload({waitUntil:'commit'});await p.waitForTimeout(wait);await p.waitForFunction(()=>window.__ql);
  const r=await look();if(r.live!=='Dean:3:300'||r.saved!=='Dean:3:300'){lost++;if(!first)first=i+' '+JSON.stringify(r);}}
console.log('reloads: 36 lost: '+lost+(first?' first: '+first:''));
console.log('gold kept:',await p.evaluate(()=>window.__ql.state.gold)===309);
console.log('backup key:',await p.evaluate(()=>{const j=JSON.parse(localStorage.getItem('life-questlog-v1-bak')||'null');return j&&j.name+':'+j.quests.length;}));
// main save cut off halfway (a crash during a write): open from the backup and keep the broken copy
await p.evaluate(()=>{const t=localStorage.getItem('life-questlog-v1');localStorage.setItem('life-questlog-v1',t.slice(0,t.length>>1));});await p.reload();await p.waitForTimeout(1800);
console.log('corrupt main: restored',(await look()).live,'| saved',(await look()).saved,'| broken copy kept:',await p.evaluate(()=>!!localStorage.getItem('life-questlog-v1-broken')),'| toast:',await p.evaluate(()=>/restored from the backup/.test(document.body.textContent)));
await p.evaluate(()=>localStorage.removeItem('life-questlog-v1'));await p.reload();await p.waitForTimeout(800);
console.log('missing main: restored',(await look()).live);
// a blank hero never goes over saved progress
await p.evaluate(()=>{window.__ql.state=normalize(seed());window.__ql.commit();}); // like a start that could not read the save
console.log('blank over progress: saved',(await look()).saved);
// a save with a broken quest still opens (it used to fall back to a blank hero) even without a backup
await p.evaluate(s=>{localStorage.removeItem('life-questlog-v1-bak');s.quests=[null].concat(s.quests);s.inventory=[null];localStorage.setItem('life-questlog-v1',JSON.stringify(s));},seed);await p.reload();await p.waitForTimeout(800);
console.log('broken quest: opens',(await look()).live);
// signing out clears the device on purpose: no backup brings the old hero back
await p.evaluate(()=>wipeSave());await p.evaluate(()=>{window.__ql.state=normalize(seed());});await p.reload();await p.waitForTimeout(800);
console.log('after wipe:',(await look()).live.split(':')[0],'| old hero in backup:',await p.evaluate(()=>/"name":"Dean"/.test(localStorage.getItem('life-questlog-v1-bak')||'')));
console.log('errors',JSON.stringify(errs));await b.close();})();
