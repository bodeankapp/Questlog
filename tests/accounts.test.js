const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// Online accounts against a simulated Supabase server: sign up, first-start questions, saving online,
// wrong password, signing in on a second phone, linking a phone that already has progress, choosing between
// two progresses, offline saving, signing out and deleting the account.
const {chromium}=require('playwright');const zlib=require('zlib');
const URL='https://mock.supabase.test';
const db={users:{},saves:{},tokens:{},log:[]};let offline=false;
function session(u){const t='tok-'+u.id+'-'+Math.random().toString(36).slice(2,7);db.tokens[t]=u.id;return {access_token:t,refresh_token:'r-'+t,expires_in:3600,token_type:'bearer',user:{id:u.id,email:u.email,user_metadata:{name:u.name}}};}
function unpack(d){return d&&d.gz?JSON.parse(zlib.gunzipSync(Buffer.from(d.gz,'base64')).toString()):d;}
async function server(route){if(offline)return route.abort('internetdisconnected');const r=route.request(),u=new URL_(r.url()),m=r.method(),body=r.postData()?JSON.parse(r.postData()):null;
  const who=db.tokens[(r.headers()['authorization']||'').replace('Bearer ','')];const ok=(j,s)=>route.fulfill({status:s||200,contentType:'application/json',body:j==null?'':JSON.stringify(j)});
  db.log.push(m+' '+u.pathname);
  if(r.headers()['apikey']!=='anon-key')return ok({msg:'No API key'},401);
  if(u.pathname==='/auth/v1/signup'){if(Object.values(db.users).some(x=>x.email===body.email))return ok({error_code:'user_already_exists',msg:'User already registered'},422);
    if(body.password.length<6)return ok({error_code:'weak_password',msg:'Password should be at least 6 characters.'},422);
    const usr={id:'u'+(Object.keys(db.users).length+1),email:body.email,pw:body.password,name:body.data&&body.data.name};db.users[usr.id]=usr;return ok(session(usr));}
  if(u.pathname==='/auth/v1/token'){if(u.searchParams.get('grant_type')==='password'){const usr=Object.values(db.users).find(x=>x.email===body.email&&x.pw===body.password);return usr?ok(session(usr)):ok({error:'invalid_grant',error_description:'Invalid login credentials'},400);}
    const old=body.refresh_token.slice(2);const uid=db.tokens[old];return uid?ok(session(db.users[uid])):ok({error:'invalid_grant'},400);}
  if(u.pathname==='/auth/v1/logout')return ok(null,204);
  if(u.pathname==='/auth/v1/recover')return ok({});
  if(!who)return ok({message:'JWT expired'},401);
  if(u.pathname==='/rest/v1/saves'&&m==='GET'){const id=u.searchParams.get('user_id').replace('eq.','');if(id!==who)return ok([]);const s=db.saves[who];return ok(s?[{data:s.data,client_updated:s.client_updated}]:[]);}
  if(u.pathname==='/rest/v1/saves'&&m==='POST'){if(body.user_id!==who)return ok({message:'row-level security'},403);db.saves[who]={data:body.data,client_updated:body.client_updated};return ok(null,201);}
  if(u.pathname==='/rest/v1/rpc/delete_my_account'){delete db.saves[who];delete db.users[who];return ok(null,204);}
  return ok({message:'not found'},404);}
const URL_=globalThis.URL;
(async()=>{const b=await chromium.launch();const errs=[];
 const phone=async(seed)=>{const c=await b.newContext({viewport:{width:390,height:844}});await c.route(URL+'/**',server);await c.route('**/fonts.*/**',r=>r.abort());
   await c.addInitScript(([url,seed])=>{window.QL_CLOUD={url:url,key:'anon-key'};if(seed&&!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('life-questlog-v1',JSON.stringify(seed));}},[URL,seed||null]);
   const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.goto(APP);await p.waitForTimeout(1000);return p;};
 const txt=p=>p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' '));
 const fill=async(p,o)=>{for(const k in o)await p.fill('[data-form=auth] input[name='+k+']',o[k]);await p.evaluate(()=>document.querySelector('[data-form=auth]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));await p.waitForTimeout(900);};
 const mode=async(p,m)=>{await p.evaluate(m=>document.querySelector('[data-act="au-mode"][data-id="'+m+'"]').click(),m);await p.waitForTimeout(200);};
 const S=p=>p.evaluate(()=>({name:window.__ql.state.name,done:window.__ql.state.totalCompleted,quests:window.__ql.state.quests.length,onb:window.__ql.state.onb}));
 // phone 1: brand new
 let p=await phone();
 console.log('new phone: game first:',await p.evaluate(()=>!!document.querySelector('#s3 [data-s3=prove]')&&!document.querySelector('[data-form=auth]')));
 await p.evaluate(()=>document.querySelector('[data-s3=have]').click());await p.waitForTimeout(200);await mode(p,'signup');
 console.log('gate:',(await txt(p)).slice(0,60),'| nav hidden:',await p.evaluate(()=>!document.querySelector('.nav')));
 await fill(p,{name:'Sam',email:'sam@test.dev',password:'123'});console.log('short password:',(await txt(p)).match(/Choose a password[^.]*\./)?.[0]);
 await fill(p,{name:'Sam',email:'sam@test.dev',password:'secret1'});
 console.log('after sign up:',await p.evaluate(()=>S3.step+' '+document.querySelectorAll('[data-s3=prove]').length+' start'));
 await p.evaluate(()=>{ui.onbStep=1;ui.onbA={};render();});await p.waitForTimeout(200);
 for(const id of ['habits','mind','am']){await p.evaluate(id=>{document.querySelector('[data-act="onb-pick"][data-id="'+id+'"]').click();document.querySelector('[data-act="onb-next"]').click();},id);await p.waitForTimeout(200);}
 await p.evaluate(()=>document.querySelector('[data-act="onb-done"]').click());await p.waitForTimeout(5500);
 let row=db.saves.u1;console.log('saved online:',!!row,'compressed:',!!(row&&row.data.gz),'content:',row&&JSON.stringify((({name,onb,quests})=>({name,onb,quests:quests.length}))(unpack(row.data))));
 // tick a habit; it is uploaded a few seconds later
 await p.evaluate(()=>{document.querySelector('[data-tour="skip"]')&&document.querySelector('[data-tour="skip"]').click();document.querySelector('li.todo .check').click();});await p.waitForTimeout(9500);
 console.log('after tick online:',unpack(db.saves.u1.data).totalCompleted);
 // opening the app again does not upload anything
 await p.reload();await p.waitForTimeout(5500);const before=db.log.filter(x=>x==='POST /rest/v1/saves').length;await p.reload();await p.waitForTimeout(5500);
 console.log('reopen uploads:',db.log.filter(x=>x==='POST /rest/v1/saves').length-before,'still signed in:',!/Create your account|Welcome back/i.test(await txt(p)));
 // offline: progress stays on the phone, goes online when back
 offline=true;await p.evaluate(()=>document.querySelector('li.todo:not(.done) .check').click());await p.waitForTimeout(9000);
 await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(200);
 console.log('offline status:',await p.evaluate(()=>document.getElementById('cl-status').textContent),'| online still:',unpack(db.saves.u1.data).totalCompleted);
 offline=false;await p.evaluate(()=>window.dispatchEvent(new Event('online')));await p.waitForTimeout(1500);
 console.log('back online:',unpack(db.saves.u1.data).totalCompleted,'| status:',await p.evaluate(()=>document.getElementById('cl-status').textContent.slice(0,12)));
 // phone 2: sign in, wrong password first
 const p2=await phone();await p2.evaluate(()=>document.querySelector('[data-s3=have]').click());await p2.waitForTimeout(200);
 await fill(p2,{email:'sam@test.dev',password:'wrong!!'});console.log('wrong password:',(await txt(p2)).match(/Wrong email or password\./)?.[0]);
 await fill(p2,{email:'sam@test.dev',password:'secret1'});await p2.waitForTimeout(800);
 console.log('phone 2 got progress:',JSON.stringify(await S(p2)),'questions shown:',/Question 1/.test(await txt(p2)));
 // the same account changed on phone 2 shows up on phone 1
 await p2.evaluate(()=>{const t=document.querySelector('[data-tour="skip"]');if(t)t.click();window.__ql.state.name='Samuel';window.__ql.commit();});await p2.waitForTimeout(5500);
 await p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'));});await p.waitForTimeout(1500);
 console.log('phone 1 sees change:',(await S(p)).name);
 // an existing phone with its own progress links to a new, empty account: its progress is uploaded
 const old={name:'Dean',xp:5000,totalCompleted:80,quests:[{id:'g',kind:'daily',title:'Gym',stat:'body',stats:['body'],effort:1,created:1,lastDone:null,streak:3,subs:[],days:[],req:[]}],activity:[{d:'2026-12-01',t:1,k:'habit',key:'qg',title:'Gym',xp:10,m:1,st:'body',c:'daily'}]};
 const p3=await phone(old);await fill(p3,{name:'Dean',email:'dean@test.dev',password:'secret1'});await p3.waitForTimeout(800);for(let i=0;i<40&&!db.saves.u2;i++)await p3.waitForTimeout(200);
 console.log('existing phone uploaded:',JSON.stringify((({name,totalCompleted})=>({name,totalCompleted}))(unpack(db.saves.u2.data))),'questions shown:',/Question 1/.test(await txt(p3)));
 // a phone with other progress signs into an account that has progress: you choose
 const p4=await phone(Object.assign({},old,{name:'Other',totalCompleted:5}));await mode(p4,'signin');await fill(p4,{email:'sam@test.dev',password:'secret1'});await p4.waitForTimeout(800);
 await p4.waitForFunction(()=>/Which progress do you want to keep/i.test(document.body.innerText),null,{timeout:8000}).catch(()=>{});console.log('choice:',/Which progress do you want to keep/i.test(await txt(p4)));
 await p4.evaluate(()=>document.querySelector('[data-act="cl-keep"][data-id="cloud"]').click());await p4.waitForTimeout(500);console.log('kept account:',(await S(p4)).name);
 // sign out, then delete
 await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector('[data-act="cl-out"]').click());await p.waitForTimeout(1200);
 console.log('signed out:',(await txt(p)).slice(0,40),'| local cleared:',(await S(p)).done===0);
 await fill(p,{email:'sam@test.dev',password:'secret1'});await p.waitForTimeout(1500);console.log('back in:',JSON.stringify(await S(p)));
 await p.evaluate(()=>{const t=document.querySelector('[data-tour="skip"]');if(t)t.click();document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector('[data-act="cl-del-ask"]').click());await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="cl-del"]').click());await p.waitForTimeout(1200);
 console.log('deleted:',!db.saves.u1&&!db.users.u1,'| screen:',(await txt(p)).slice(0,40));
 // forgot password
 await mode(p,'signin');await mode(p,'forgot');await fill(p,{email:'sam@test.dev'});console.log('reset:',(await txt(p)).match(/we sent a link to set a new password/i)?.[0]);
 console.log('errors',JSON.stringify(errs));await b.close();})();
