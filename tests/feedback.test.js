const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http (see _http.js). No _setup: this test needs the online project switched on (with a fake address).
// More › Send feedback: mood, text (required, max 2000), area chips. Offline it waits in localStorage and goes out on the next start.
// The server is mocked: requests to the fake Supabase address are answered here, nothing reaches the real project.
const {chromium}=require('playwright');
const URL='https://fbtest.supabase.co',KEY='sb_publishable_test';
const seed={name:'Dean',onb:1,tourDone:1,xp:0,ui:'arcade',quests:[{id:'h1',kind:'daily',title:'Read',done:{},effort:1}]};
(async()=>{const b=await chromium.launch();const errs=[];let mode='offline';const reqs=[];
const open=async(extra)=>{const c=await b.newContext({viewport:{width:390,height:844}});
  await c.addInitScript(([s,u,k,ses])=>{localStorage.setItem('ql-skip-intro','1');window.QL_CLOUD={url:u,key:k};
    if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));if(ses)localStorage.setItem('ql-session',JSON.stringify(ses));}},[seed,URL,KEY,extra&&extra.session||null]);
  await c.route(URL+'/**',r=>{const q=r.request();if(mode==='offline')return r.abort('internetdisconnected');
    const u=new globalThis.URL(q.url());if(u.pathname==='/rest/v1/saves')return r.fulfill({status:q.method()==='GET'?200:201,contentType:'application/json',body:q.method()==='GET'?'[]':''});
    reqs.push({path:u.pathname+u.search,method:q.method(),h:q.headers(),body:q.postData()});return r.fulfill({status:201,body:''});});
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
  await p.goto(APP);await p.waitForTimeout(1200);return [c,p];};
const ck=async(p,s)=>{await p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await p.waitForTimeout(150);};
const toast=p=>p.evaluate(()=>document.getElementById('toast').textContent);
const queue=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ql-fb-queue')||'[]'));
let [c,p]=await open();
await ck(p,'.nb[data-id="more"]');await ck(p,'.mrow[data-id="feedback"]');
console.log('form:',await p.evaluate(()=>document.querySelector('#app h2').textContent+' | moods '+[...document.querySelectorAll('[data-act="fb-mood"]')].map(x=>x.textContent).join('')+' | areas '+[...document.querySelectorAll('[data-act="fb-area"]')].map(x=>x.textContent).join(',')+' | max '+document.getElementById('fb-text').maxLength+' | send disabled '+document.getElementById('fb-send').disabled));
await ck(p,'[data-act="fb-mood"][data-id="4"]');await p.fill('#fb-text','The dungeon button is hard to find.');await ck(p,'[data-act="fb-area"][data-id="dungeon"]');
await p.evaluate(()=>window.__ql.render());
console.log('after re-render:',await p.evaluate(()=>document.getElementById('fb-text').value+' | '+document.getElementById('fb-count').textContent+' | mood '+document.querySelector('[data-act="fb-mood"][aria-pressed="true"]').dataset.id+' | area '+document.querySelector('[data-act="fb-area"][aria-pressed="true"]').dataset.id+' | send disabled '+document.getElementById('fb-send').disabled));
await ck(p,'#fb-send');await p.waitForTimeout(600);
const q1=await queue(p);
console.log('offline: toast',await toast(p),'| queued',q1.length,'| page',await p.evaluate(()=>ui.tab+(ui.sub?'/'+ui.sub:'')),'| requests',reqs.length);
console.log('queued item:',JSON.stringify(q1.map(x=>({mood:x.mood,area:x.area,message:x.message,app_version:x.app_version,ui_style:x.ui_style,platform:x.platform,uid:x.uid}))));
// next start, online: the waiting message goes out by itself
mode='ok';await p.reload();await p.waitForTimeout(3500);
const r=reqs.find(x=>x.path.startsWith('/rest/v1/feedback'));
console.log('next start: requests',reqs.length,'| queue left',(await queue(p)).length);
console.log('request:',r.method,r.path,'| prefer',r.h['prefer'],'| apikey',r.h['apikey']===KEY,'| auth header',r.h['authorization']?'yes':'none');
console.log('body:',r.body);
await c.close();
// signed in and online: sent right away, with the account id
reqs.length=0;const uid='11111111-2222-3333-4444-555555555555';
[c,p]=await open({session:{access_token:'tok',refresh_token:'ref',expires_at:Math.floor(Date.now()/1000)+3600,user:{id:uid,email:'a@b.c'}}});
await ck(p,'.nb[data-id="more"]');await ck(p,'.mrow[data-id="feedback"]');
await p.fill('#fb-text','x'.repeat(2500));console.log('typed 2500, box holds:',await p.evaluate(()=>document.getElementById('fb-text').value.length));
await p.fill('#fb-text','Love the new menu');await ck(p,'#fb-send');await p.waitForTimeout(800);
const r2=reqs.find(x=>x.path.startsWith('/rest/v1/feedback'));
console.log('signed in: toast',await toast(p),'| queue',(await queue(p)).length,'| auth',r2&&r2.h['authorization'],'| body',r2&&r2.body);
await ck(p,'.mrow[data-id="feedback"]');await ck(p,'#fb-send');console.log('empty send: requests',reqs.filter(x=>x.path.startsWith('/rest/v1/feedback')).length,'| disabled',await p.evaluate(()=>document.getElementById('fb-send').disabled));
await c.close();
console.log('errors',JSON.stringify(errs));await b.close();})();
