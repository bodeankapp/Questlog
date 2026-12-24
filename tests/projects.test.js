const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(4200);
const ev=(f,a)=>p.evaluate(f,a);const sub=async(sel,vals)=>{await ev(([sel,vals])=>{var f=document.querySelector(sel);Object.keys(vals).forEach(k=>{f.elements[k].value=vals[k];});f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));},[sel,vals]);await p.waitForTimeout(250);};
await ev(()=>document.querySelector('.nb[data-id=more]').click());await p.waitForTimeout(300);
await ev(()=>{document.querySelector('.nb[data-id=plan]').click();document.querySelector('.aq-old').click();});await p.waitForTimeout(300);await ev(()=>document.querySelector('[data-act=qtab][data-id=projects]').click());await p.waitForTimeout(300);
console.log('list empty:',await ev(()=>document.body.innerText.includes('Projects are big goals')));
await ev(()=>document.querySelector('[data-act=pj-new]').click());await p.waitForTimeout(250);
await sub('[data-form=pjnew]',{title:'Launch Life Questlog',goal:'A polished app I use every day',due:'2027-02-01',stat:'craft',effort:'5'});
console.log('detail open:',await ev(()=>document.querySelector('.disp')&&document.querySelector('.disp').textContent));
await sub('[data-form=pjtask]',{title:'Sign the hosting contract',due:'2026-12-30'});
await sub('[data-form=pjtask]',{title:'Write privacy page',due:''});
// task status
await ev(()=>document.querySelector('[data-act=status][data-tid]').click());await p.waitForTimeout(250);
await ev(()=>{document.querySelector('input[name=st][value=wait]').checked=true;document.getElementById('st-txt').value='Emailed to renegotiate terms';document.querySelector('[data-form=stup]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));});await p.waitForTimeout(300);
await ev(()=>document.querySelector('[data-act=close]').click());await p.waitForTimeout(250);
// subtask
await ev(()=>document.querySelector('[data-act=pj-sub]').click());await p.waitForTimeout(250);
await sub('[data-form=pjsub]',{sub:'Review clause 4'});
await sub('[data-form=pjup]',{txt:'Kicked off, contract sent'});
await ev(()=>document.querySelector('[data-act=pj-det]').click());await p.waitForTimeout(250);
await p.screenshot({path:require('os').tmpdir()+'/pj1.png',fullPage:true});
// finish attempt with open tasks
await ev(()=>document.querySelector('[data-act=pj-finish]').click());await p.waitForTimeout(250);
console.log('toast:',await ev(()=>(document.querySelector('.toast')||{}).textContent));
// complete tasks
for(let i=0;i<2;i++){await ev(()=>document.querySelector('.todo:not(.done) [data-act=pj-tt]').click());await p.waitForTimeout(250);}
const xp0=await ev(()=>JSON.parse(localStorage.getItem('life-questlog-v1')).xp);
await ev(()=>document.querySelector('[data-act=pj-finish]').click());await p.waitForTimeout(400);
const st=await ev(()=>{var s=JSON.parse(localStorage.getItem('life-questlog-v1'));var q=s.projects[0];return {status:q.status,aw:q.awarded,xpGain:s.xp,tasks:q.tasks.map(t=>t.done+':'+t.st+':'+(t.subs||[]).length+':'+(t.ups||[]).length).join(','),ups:q.ups.length};});
console.log(JSON.stringify(st),'xp before',xp0);
await p.waitForTimeout(3300);
await p.screenshot({path:require('os').tmpdir()+'/pj2.png',fullPage:true});
// back to list
await ev(()=>document.querySelector('[data-act=pj-back]').click());await p.waitForTimeout(250);
console.log('list:',await ev(()=>document.querySelector('main, #app, body').innerText.replace(/\s+/g,' ').slice(0,200)));
console.log('errors',errs);await b.close();})();
