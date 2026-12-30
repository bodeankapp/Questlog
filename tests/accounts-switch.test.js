const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// Two accounts on one phone: add (email and Google), switch, offline, sign out; progress never mixes.
const {chromium}=require('playwright');const zlib=require('zlib');
const URL='https://mock.supabase.test';
const db={users:{},saves:{},tokens:{},log:[]};let offline=false;
function session(u){const t='tok-'+u.id+'-'+Math.random().toString(36).slice(2,7);db.tokens[t]=u.id;return {access_token:t,refresh_token:'r-'+t,expires_in:3600,token_type:'bearer',user:{id:u.id,email:u.email,user_metadata:{name:u.name}}};}
function unpack(d){return d&&d.gz?JSON.parse(zlib.gunzipSync(Buffer.from(d.gz,'base64')).toString()):d;}
async function server(route){if(offline)return route.abort('internetdisconnected');const r=route.request(),u=new URL_(r.url()),m=r.method(),body=r.postData()?JSON.parse(r.postData()):null;
  const who=db.tokens[(r.headers()['authorization']||'').replace('Bearer ','')];const ok=(j,s)=>route.fulfill({status:s||200,contentType:'application/json',body:j==null?'':JSON.stringify(j)});
  db.log.push(m+' '+u.pathname);
  if(u.pathname!=='/auth/v1/authorize'&&r.headers()['apikey']!=='anon-key')return ok({msg:'No API key'},401);
  if(u.pathname==='/auth/v1/signup'){if(Object.values(db.users).some(x=>x.email===body.email))return ok({error_code:'user_already_exists',msg:'User already registered'},422);
    if(body.password.length<6)return ok({error_code:'weak_password',msg:'Password should be at least 6 characters.'},422);
    const usr={id:'u'+(Object.keys(db.users).length+1),email:body.email,pw:body.password,name:body.data&&body.data.name};db.users[usr.id]=usr;return ok(session(usr));}
  if(u.pathname==='/auth/v1/token'){if(u.searchParams.get('grant_type')==='pkce'){const usr=db.users.g1=db.users.g1||{id:'g1',email:'dean@gmail.test',name:'Bo'};const s=session(usr);s.provider_refresh_token='grt';s.user.user_metadata={full_name:'Bo Dean'};s.user.identities=[{provider:'google',identity_data:{email:usr.email}}];return ok(s);}
    if(u.searchParams.get('grant_type')==='password'){const usr=Object.values(db.users).find(x=>x.email===body.email&&x.pw===body.password);return usr?ok(session(usr)):ok({error:'invalid_grant',error_description:'Invalid login credentials'},400);}
    const old=body.refresh_token.slice(2);const uid=db.tokens[old];return uid?ok(session(db.users[uid])):ok({error:'invalid_grant'},400);}
  if(u.pathname==='/auth/v1/authorize'){db.auth=u.search;return route.fulfill({status:200,contentType:'text/html',body:'<script>location.replace('+JSON.stringify(u.searchParams.get('redirect_to')+'?code=c1')+')</script>'});}
  if(u.pathname==='/functions/v1/gcal/connect'){db.gc=who;return ok({status:'ok'});}
  if(u.pathname==='/functions/v1/gcal/events')return ok({status:'ok',events:[]});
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

 const old=n=>({name:n,onb:1,tourDone:1,totalCompleted:9,xp:900,quests:[{id:'q1',type:'habit',key:'qg',title:'Gym of '+n,xp:10,m:1,st:'body',c:'daily'}]});
 const set=async p=>{await p.evaluate(()=>{ui.modal=null;ui.tab='more';ui.sub=null;ui.accOpen=0;render();document.querySelector('[data-act="acc-open"]').click();});await p.waitForTimeout(250);};
 const go=async(p,sel)=>{await p.evaluate(s=>document.querySelector(s).click(),sel);await p.waitForTimeout(2600);};
 const who=p=>p.evaluate(()=>[state.name,state.totalCompleted,CL.session&&CL.session.user.id,(clGet('ql-sync')||{}).uid].join(' '));
 let p=await phone(old('Ann'));
 await fill(p,{name:'Ann',email:'ann@test.dev',password:'secret1'});await p.waitForTimeout(800);
 console.log('first account:',await who(p));
 await p.evaluate(()=>{state.ui='neon';commit();});
 // add: back works, then a new email account
 await set(p);await p.evaluate(()=>document.querySelector('[data-act="acc-add"]').click());await p.waitForTimeout(300);
 console.log('add screen:',/Add another account/i.test(await txt(p)),'google',await p.evaluate(()=>!!document.querySelector('.authc [data-act="gc-connect"]')));
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'add.png'});
 await p.evaluate(()=>document.querySelector('[data-act="acc-no"]').click());await p.waitForTimeout(200);console.log('back:',await who(p));
 await set(p);await p.evaluate(()=>document.querySelector('[data-act="acc-add"]').click());await p.waitForTimeout(300);await mode(p,'signup');
 console.log('hero name empty:',await p.evaluate(()=>document.querySelector('[name=name]').value===''));
 await fill(p,{name:'Ben',email:'ben@test.dev',password:'secret1'});await p.waitForTimeout(2600);
 console.log('second account:',await who(p),'| new game:',await p.evaluate(()=>!!document.querySelector('#s3 [data-s3=prove]')),'| Ann online:',unpack(db.saves.u1.data).totalCompleted,unpack(db.saves.u1.data).ui,'| same style:',await p.evaluate(()=>state.ui));
 await p.evaluate(()=>{s3Off();state.onb=1;state.s3=today();state.tourDone=1;state.totalCompleted=2;state.xp=50;commit();});
 await set(p);console.log('list:',(await p.evaluate(()=>[].map.call(document.querySelectorAll('.accs .acc'),e=>e.innerText.replace(/\s+/g,' ')).join(' | '))));
 // switch back at once, before the four seconds of the upload
 await go(p,'[data-act="acc-go"]');console.log('switched:',await who(p),await p.evaluate(()=>state.quests[0].title),'| Ben online:',unpack(db.saves.u2.data).totalCompleted,'| choice',await p.evaluate(()=>!!CL.choice));
 // offline there and back, with a change that is not uploaded yet
 offline=true;await p.evaluate(()=>{state.totalCompleted=10;commit();});await set(p);await p.evaluate(()=>document.querySelector('[data-act="acc-go"]').click());await p.waitForTimeout(3000);
 console.log('offline:',await who(p));offline=false;await set(p);await go(p,'[data-act="acc-go"]');await p.waitForTimeout(800);
 console.log('change kept:',await who(p),'| online',unpack(db.saves.u1.data).totalCompleted,'| Ben untouched',unpack(db.saves.u2.data).totalCompleted);
 // the same account again
 await set(p);await p.evaluate(()=>document.querySelector('[data-act="acc-add"]').click());await p.waitForTimeout(300);await fill(p,{email:'ann@test.dev',password:'secret1'});console.log('same again:',await who(p),await p.evaluate(()=>!ui.addAcc));
 // Google
 await set(p);await p.evaluate(()=>document.querySelector('[data-act="acc-add"]').click());await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('.authc [data-act="gc-connect"]').click());await p.waitForTimeout(6000);
 console.log('google:',await who(p),'| picks account',/prompt=select_account(%20|\+)consent/.test(db.auth),'| calendar for',db.gc,await p.evaluate(()=>gcalOn()+' '+gcalMine().email));
 await p.evaluate(()=>{if(S3.on)s3Off();state.onb=1;state.s3=today();state.tourDone=1;state.totalCompleted=1;commit();});await set(p);
 if(process.env.SHOT){await p.evaluate(()=>document.querySelector('.accs').scrollIntoView({block:'center'}));await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+'list.png'});}
 console.log('three:',await p.evaluate(()=>document.querySelectorAll('[data-act="acc-go"]').length));
 // signing out goes on with the next one and leaves nothing behind
 await p.evaluate(()=>{ui.sub='settings';render();document.querySelector('[data-act="cl-out"]').click();});await p.waitForTimeout(3500);
 console.log('signed out:',await who(p),'| left',await p.evaluate(()=>Object.keys(localStorage).filter(k=>/g1/.test(k)).length+' others '+accOthers().length+' calendar '+gcalOn()));
 console.log('errors',JSON.stringify(errs));await b.close();})();
