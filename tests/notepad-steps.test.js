const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{if(localStorage.getItem('x'))return;localStorage.setItem('x','1');const k=v=>String(v).padStart(2,'0'),f=d=>d.getFullYear()+'-'+k(d.getMonth()+1)+'-'+k(d.getDate()),T=new Date(),Y=new Date();Y.setDate(Y.getDate()-1);
 localStorage.setItem('life-questlog-v1',JSON.stringify({xp:100,gold:0,quests:[],tasks:[
  {id:'t1',title:'Email Anna about the contract',date:f(T),done:false,size:'n'},
  {id:'t2',title:'Book dentist',date:f(Y),done:true,size:'n',subs:[{id:'u1',title:'Call back Friday',done:false}]},
  {id:'t3',title:'Old finished task',date:f(Y),done:true,size:'n'}]}));});
await p.goto(APP);await p.waitForTimeout(4200);
const list=()=>p.evaluate(()=>[...document.querySelectorAll('.todo')].filter(e=>e.querySelector('[data-act=task-toggle]')).map(e=>e.className+' | '+e.textContent.replace(/\s+/g,' ').slice(0,100)).join('\n'));
console.log('start:\n'+await list());
await p.evaluate(()=>document.querySelector('[data-act=task-subs][data-id=t1]').click());await p.waitForTimeout(300);
await p.evaluate(()=>{var i=document.getElementById('tsub-in');i.value='Follow up if no reply by Friday';document.querySelector('[data-form=tsub]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));});await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act=task-toggle][data-id=t1]').click());await p.waitForTimeout(300);
console.log('after ticking parent:\n'+await list());
await p.evaluate(()=>document.querySelector('[data-act=task-toggle][data-id=t1]').scrollIntoView({block:'center'}));await p.screenshot({path:require('os').tmpdir()+'/ts.png'});
await p.evaluate(()=>{var c=document.querySelector('[data-act=tsub][data-id=t2]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));});await p.waitForTimeout(300);
const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('life-questlog-v1')).tasks.map(t=>t.id+':'+t.done+':'+(t.subs||[]).map(u=>u.done)).join(' '));console.log(st);
console.log('errors',errs);await b.close();})();
