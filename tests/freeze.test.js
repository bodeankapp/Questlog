const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{if(localStorage.getItem('x'))return;localStorage.setItem('x','1');
 const k=v=>String(v).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+k(d.getMonth()+1)+'-'+k(d.getDate()),off=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d);};
 const mk=(id,title,extra)=>Object.assign({id,kind:'daily',title,stat:'body',stats:['body'],effort:1,due:'',created:1,lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0,days:[],req:[]},extra||{});
 localStorage.setItem('life-questlog-v1',JSON.stringify({xp:3000,gold:100,quests:[
  mk('w','Go to work',{streak:5,lastDone:off(-10),fz:[{f:off(-9),t:off(-1)}]}),
  mk('n','No freeze',{streak:5,lastDone:off(-10)}),
  mk('g','Gym',{})]}));});
await p.goto(APP);await p.waitForTimeout(900);

const txt=()=>p.evaluate(()=>[...document.querySelectorAll('article.q,li.todo')].map(e=>e.textContent.replace(/\s+/g,' ').slice(0,80)).join(' || '));
await p.evaluate(()=>document.querySelector('[data-act=seg][data-id=week]')&&0);
console.log('home/plan:',await txt());
// open a habits list: Plan > Agenda shows today's habits? use hero goals home
await p.evaluate(()=>{var q=window.__ql;});
const gym=()=>p.evaluate(()=>[...document.querySelectorAll('article.q,li.todo')].filter(e=>/Gym/.test(e.textContent)).map(e=>e.className+' | '+e.textContent.replace(/\s+/g,' ').slice(0,90))[0]);
await p.evaluate(()=>{[...document.querySelectorAll('article.q,li.todo')].filter(e=>/Gym/.test(e.textContent))[0].querySelector('[data-act=menu]').click();});await p.waitForTimeout(250);
await p.evaluate(()=>document.querySelector('[data-act=freeze]').click());await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act=fz-quick][data-n="14"]').click());
console.log('to:',await p.evaluate(()=>document.getElementById('fz-to').value),'from:',await p.evaluate(()=>document.getElementById('fz-from').value));
await p.screenshot({path:require('os').tmpdir()+'/fz1.png'});
await p.evaluate(()=>document.querySelector('[data-form=fz]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(400);
console.log('after freeze:',await gym());
// unfreeze
await p.evaluate(()=>{[...document.querySelectorAll('article.q,li.todo')].filter(e=>/Gym/.test(e.textContent))[0].querySelector('[data-act=menu]').click();});await p.waitForTimeout(250);
console.log('menu btn while frozen:',await p.evaluate(()=>[...document.querySelectorAll('.row .btn')].filter(b=>/Unfreeze|Freeze/.test(b.textContent)).map(b=>b.textContent).join(',')));
await p.evaluate(()=>document.querySelector('[data-act=unfreeze]').click());await p.waitForTimeout(300);
console.log('after unfreeze:',await gym());
await p.evaluate(()=>{[...document.querySelectorAll('article.q,li.todo')].filter(e=>/Gym/.test(e.textContent))[0].querySelector('[data-act=menu]').click();});await p.waitForTimeout(250);
await p.evaluate(()=>document.querySelector('[data-act=freeze]').click());await p.waitForTimeout(300);
await p.evaluate(()=>{var d=document.getElementById('fz-days');d.value='5';d.dispatchEvent(new Event('input',{bubbles:true}));});
console.log('5 days -> to',await p.evaluate(()=>document.getElementById('fz-to').value));
await p.evaluate(()=>{var t=document.getElementById('fz-to');t.value='2027-01-30';t.dispatchEvent(new Event('input',{bubbles:true}));});
console.log('to 30 jan -> days',await p.evaluate(()=>document.getElementById('fz-days').value));
await p.screenshot({path:require('os').tmpdir()+'/fz3.png'});
const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('life-questlog-v1')).quests.map(q=>q.title+':'+q.streak+':'+(q.fz||[]).length));console.log(st.join(' | '));
console.log('errors',errs);await b.close();})();
