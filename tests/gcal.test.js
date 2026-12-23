const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// Google Calendar (app-gcal.js) against a simulated Supabase: GoTrue's Google sign-in and identity linking (PKCE and
// implicit returns), the saves table, and the "gcal" Edge Function. Covers: connecting while signed out keeps this
// phone's progress, connecting while signed in with email links Google to that account, events are pulled, merged
// with the player's own and shown read-only, a failed pull keeps the cache, "reconnect" shows the prompt,
// disconnecting clears the events, and the Android app goes through the system browser and the deep link.
const {chromium}=require('playwright');const zlib=require('zlib');const crypto=require('crypto');
const MOCK='https://mock.supabase.test';const URL_=globalThis.URL;
const db={users:{},saves:{},tokens:{},codes:{},gtok:{},log:[],fn:[],mode:'ok',google:null,n:0};
const T=new Date().toISOString().slice(0,10),day=n=>new Date(Date.parse(T+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);
const EVENTS=()=>[{id:'standup',title:'Team standup',start:T+'T10:00:00Z',end:T+'T10:30:00Z',allDay:false,location:'Room 4'},
  {id:'dinner',title:'Dinner with Mia',start:T+'T19:00:00Z',end:T+'T21:00:00Z',allDay:false,location:''},
  {id:'gym',title:'Gym with Tom',start:day(1)+'T08:00:00Z',end:day(1)+'T09:00:00Z',allDay:false,location:''},
  {id:'trip',title:'Trip to Lisbon',start:day(3),end:day(5),allDay:true,location:'Lisbon'}];
const b64u=b=>b.toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function user(u){return {id:u.id,email:u.email,user_metadata:{full_name:u.name||''},identities:u.ids.map(i=>({provider:i.provider,identity_data:{email:i.email,sub:i.sub}}))};}
function session(u,extra){const t='tok-'+u.id+'-'+(++db.n);db.tokens[t]=u.id;return Object.assign({access_token:t,refresh_token:'r-'+t,expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:user(u)},extra||{});}
function unpack(d){return d&&d.gz?JSON.parse(zlib.gunzipSync(Buffer.from(d.gz,'base64')).toString()):d;}
/* what Google + GoTrue's /callback do: pick the Google account (db.google), sign in / make / link the user, send back */
function authorize(u){const q=u.searchParams,g=db.google,back=q.get('redirect_to'),link=q.get('link_uid');db.lastAuth=Object.fromEntries(q);
  let usr=Object.values(db.users).find(x=>x.ids.some(i=>i.provider==='google'&&i.sub===g.sub));
  if(link){if(usr&&usr.id!==link)return back+'?error=server_error&error_code=identity_already_exists&error_description=Identity+is+already+linked+to+another+user#error=server_error&sb=';
    usr=db.users[link];if(!usr.ids.some(i=>i.provider==='google'))usr.ids.push({provider:'google',email:g.email,sub:g.sub});}
  else if(!usr){usr={id:'u'+(Object.keys(db.users).length+1),email:g.email,name:g.name,ids:[{provider:'google',email:g.email,sub:g.sub}]};db.users[usr.id]=usr;}
  const prt=q.get('access_type')==='offline'&&q.get('prompt')==='consent'?'g-refresh-'+(++db.n):'';
  if(q.get('code_challenge')){const c='code-'+(++db.n);db.codes[c]={uid:usr.id,ch:q.get('code_challenge'),prt};return back+'?code='+c;}
  const s=session(usr);return back+'#access_token='+s.access_token+'&expires_at='+s.expires_at+'&expires_in=3600&provider_refresh_token='+prt+'&provider_token=ya29&refresh_token='+s.refresh_token+'&token_type=bearer&sb=';}
async function server(route){const r=route.request(),u=new URL_(r.url()),m=r.method(),body=r.postData()?JSON.parse(r.postData()):null,hd=r.headers();
  const who=db.tokens[(hd['authorization']||'').replace('Bearer ','')];const ok=(j,s)=>route.fulfill({status:s||200,contentType:'application/json',body:j==null?'':JSON.stringify(j)});
  db.log.push(m+' '+u.pathname+(u.pathname.includes('identities')?' auth='+!!who+' skip='+u.searchParams.get('skip_http_redirect'):''));
  if(u.pathname==='/auth/v1/authorize')return route.fulfill({status:302,headers:{Location:authorize(u)},body:''});   /* a browser navigation: no apikey */
  if(hd['apikey']!=='anon-key')return ok({msg:'No API key'},401);
  if(u.pathname==='/auth/v1/token'){const gt=u.searchParams.get('grant_type');
    if(gt==='pkce'){const c=db.codes[body.auth_code];delete db.codes[body.auth_code];if(!c)return ok({error_code:'flow_state_not_found',msg:'invalid flow state'},404);
      if(b64u(crypto.createHash('sha256').update(body.code_verifier).digest())!==c.ch)return ok({error_code:'bad_code_verifier',msg:'code challenge does not match'},400);
      db.pkceOk=(db.pkceOk||0)+1;return ok(session(db.users[c.uid],{provider_token:'ya29',provider_refresh_token:c.prt}));}
    if(gt==='password'){const usr=Object.values(db.users).find(x=>x.email===body.email&&x.pw===body.password);return usr?ok(session(usr)):ok({error:'invalid_grant'},400);}
    const uid=db.tokens[body.refresh_token.slice(2)];return uid?ok(session(db.users[uid])):ok({error:'invalid_grant'},400);}
  if(u.pathname==='/auth/v1/logout')return ok(null,204);
  if(!who)return ok({message:'JWT expired'},401);
  if(u.pathname==='/auth/v1/user')return ok(user(db.users[who]));
  if(u.pathname==='/auth/v1/user/identities/authorize'){const q=new URLSearchParams(u.search);q.delete('skip_http_redirect');q.set('link_uid',who);return ok({url:MOCK+'/auth/v1/authorize?'+q});}
  if(u.pathname==='/rest/v1/saves'&&m==='GET'){const s=db.saves[who];return ok(s?[{data:s.data,client_updated:s.client_updated}]:[]);}
  if(u.pathname==='/rest/v1/saves'&&m==='POST'){db.saves[who]={data:body.data,client_updated:body.client_updated};return ok(null,201);}
  if(u.pathname.startsWith('/functions/v1/gcal/')){const a=u.pathname.split('/').pop();db.fn.push(a+(a==='events'?' '+u.searchParams.get('from').slice(0,10)+'..'+u.searchParams.get('to').slice(0,10):''));
    if(a==='connect'){db.gtok[who]=body.refresh_token;return ok({status:'ok'});}
    if(a==='disconnect'){delete db.gtok[who];return ok({status:'none'});}
    if(a==='events'){if(db.mode==='offline')return route.abort('internetdisconnected');if(db.mode==='fail')return ok({error:'google_calendar_503',message:'Google Calendar is not reachable right now.'},502);
      if(!db.gtok[who])return ok({status:'none'});if(db.mode==='reconnect')return ok({status:'reconnect',reason:'expired'});return ok({status:'ok',events:EVENTS()});}}
  return ok({message:'not found'},404);}
const SEED={name:'Dean',xp:5000,totalCompleted:80,onb:1,tourDone:1,quests:[{id:'g',kind:'daily',title:'Gym',stat:'body',stats:['body'],effort:1,created:1,lastDone:null,streak:3,subs:[],days:[],req:[]}],
  wb:T,activity:[{d:'2026-12-01',t:1,k:'habit',key:'qg',title:'Gym',xp:10,m:1,st:'body',c:'daily'}],events:[{id:'e1',title:'Dentist',date:T,time:'09:00',done:false,note:''}]};
(async()=>{const b=await chromium.launch();const errs=[];
 const phone=async(o)=>{o=o||{};const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'UTC'});await c.route(MOCK+'/**',server);await c.route('**/fonts.*/**',r=>r.abort());await c.route('https://api.github.com/**',r=>r.abort());
   await c.addInitScript(([url,o])=>{window.QL_CLOUD={url:url,key:'anon-key'};if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');
       if(o.skip)localStorage.setItem('ql-skip-intro','1');if(o.seed)localStorage.setItem('life-questlog-v1',JSON.stringify(o.seed));if(o.session)localStorage.setItem('ql-session',JSON.stringify(o.session));}
     if(o.noHash)Object.defineProperty(window.crypto,'subtle',{value:undefined});
     if(o.native){window.__nat=[];var L={};window.__natL=L;window.Capacitor={isNativePlatform:function(){return true;},isPluginAvailable:function(n){return o.native==='old'?false:n==='Browser'||n==='App';},
       Plugins:{Browser:{open:function(a){window.__nat.push('open '+a.url);return Promise.resolve();},close:function(){window.__nat.push('close');return Promise.resolve();}},
         App:{addListener:function(ev,f){L[ev]=f;return Promise.resolve({remove:function(){}});},getLaunchUrl:function(){return Promise.resolve({});}}}};}},[MOCK,o]);
   const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.goto(APP);await p.waitForTimeout(1200);return p;};
 const txt=p=>p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' '));
 const click=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('no '+s);e.click();},sel);
 const evs=p=>p.evaluate(()=>[...document.querySelectorAll('.hbox article.ev')].map(a=>(a.querySelector('.gtag')?'[G] ':'')+a.querySelector('.qt').textContent+(a.querySelector('.tchip')?' '+a.querySelector('.tchip').textContent:'')).join(' | '));
 const settings=async p=>{await p.evaluate(()=>{document.querySelector('.nb[data-id="more"]').click();});await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('[data-act="go"][data-id="settings"]').click());await p.waitForTimeout(300);};
 const home=async p=>{await p.evaluate(()=>document.querySelector('.nb[data-id="home"]').click());await p.waitForTimeout(300);};
 const stored=p=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).map(k=>localStorage.getItem(k))));
 const S=p=>p.evaluate(()=>({name:window.__ql.state.name,done:window.__ql.state.totalCompleted,xp:Math.round(window.__ql.state.xp)}));

 // 1. not signed in, this phone has progress: "Continue with Google" on the sign-in screen makes the account and keeps it
 db.google={sub:'g-111',email:'dean@gmail.com',name:'Dean Example'};
 let p=await phone({seed:SEED});
 console.log('gate:',(await txt(p)).match(/Create your account.*?Continue with Google/i)?'sign-up screen with Continue with Google':'?');
 await click(p,'[data-act="gc-connect"]');await p.waitForURL(/code=/,{timeout:8000}).catch(()=>{});await p.waitForTimeout(2500);
 const a1=db.lastAuth;console.log('authorize: provider',a1.provider,'| scopes',a1.scopes,'| access_type',a1.access_type,'| prompt',a1.prompt,'| pkce',a1.code_challenge_method,'| back to',a1.redirect_to.replace(/:\d+/,':PORT'));
 console.log('signed out connect: user',await p.evaluate(()=>CL.session&&CL.session.user.email),'| pkce exchanged',db.pkceOk,'| url clean',await p.evaluate(()=>!location.search&&!location.hash));
 console.log('local kept:',JSON.stringify(await S(p)),'| uploaded:',JSON.stringify((({name,totalCompleted})=>({name,totalCompleted}))(unpack(db.saves.u1.data))),'| choice asked:',await p.evaluate(()=>!!CL.choice));
 console.log('token to function:',db.gtok.u1,'| kept in the browser:',(await stored(p)).includes(db.gtok.u1));
 console.log('events:',await evs(p));

 // 2. signed in with email: Connect links Google to the same account
 db.users.u2={id:'u2',email:'sam@test.dev',pw:'secret1',name:'Sam',ids:[{provider:'email',email:'sam@test.dev',sub:'u2'}]};db.tokens['tok-u2']='u2';
 db.google={sub:'g-222',email:'sam.cal@gmail.com',name:'Sam Cal'};db.fn=[];db.log=[];
 p=await phone({skip:true,seed:SEED,session:{access_token:'tok-u2',refresh_token:'r-tok-u2',expires_at:Math.floor(Date.now()/1000)+3600,user:{id:'u2',email:'sam@test.dev'}}});
 const btn=await p.evaluate(()=>{const b=document.querySelector('.hbox [data-act="gc-connect"]');return b&&b.textContent;});
 console.log('events card button:',btn,'| events before:',await evs(p));
 await click(p,'.hbox [data-act="gc-connect"]');await p.waitForURL(/code=/,{timeout:8000}).catch(()=>{});await p.waitForTimeout(2500);
 console.log('link call:',db.log.filter(l=>l.includes('identities'))[0],'| same account:',await p.evaluate(()=>CL.session.user.id),'| google linked:',db.users.u2.ids.map(i=>i.provider).join('+'),'| choice asked:',await p.evaluate(()=>!!CL.choice));
 console.log('pulled:',db.fn.join(', '),'| window',(db.fn.find(f=>f.startsWith('events'))||'').split(' ')[1]===day(-1)+'..'+day(15));
 // 3. merged with the player's own events, sorted, read-only
 console.log('events today:',await evs(p));
 const ro=await p.evaluate(()=>{const a=[...document.querySelectorAll('.hbox article.ev')].find(x=>/standup/.test(x.textContent));return 'menu '+!!a.querySelector('[data-act="ev-menu"]')+' check '+a.querySelector('.check').dataset.act+' location '+/Room 4/.test(a.textContent);});
 console.log('google card:',ro,'| in save:',await p.evaluate(()=>window.__ql.state.events.filter(e=>e.src==='google').length));
 await p.evaluate(()=>{document.querySelector('[data-act="hgoal"][data-id="weekly"]').click();});await p.waitForTimeout(300);
 console.log('week strip marks tomorrow:',await p.evaluate(d=>document.querySelector('.wd[data-id="'+d+'"]').classList.contains('has'),day(1)));
 await p.evaluate(d=>{document.querySelector('[data-act="hgoal"][data-id="monthly"]').click();},null);await p.waitForTimeout(300);
 await p.evaluate(d=>{const x=document.querySelector('[data-act="pdate"][data-id="'+d+'"]');if(x)x.click();},day(3));await p.waitForTimeout(300);
 console.log('month view, trip day:',await p.evaluate(()=>[...document.querySelectorAll('article.ev .qt')].map(x=>x.textContent).join(',')));
 await p.evaluate(()=>{document.querySelector('[data-act="hgoal"][data-id="daily"]').click();});await p.waitForTimeout(300);
 // ticking a Google event: the normal event rules, stored in the save, once
 const x0=(await S(p)).xp;await click(p,'.hbox [data-act="gc-tick"][data-id="g:standup@'+T+'"]');await p.waitForTimeout(300);
 const cp=await p.evaluate(()=>window.__ql.state.events.filter(e=>e.src==='google').map(e=>e.uid+' done='+e.done+' sh='+e.sh));
 console.log('tick: copy',cp.join(','),'| xp gained',(await S(p)).xp>x0,'| shown once:',(await evs(p)).split('Team standup').length-1);
 await click(p,'.hbox [data-act="gc-pull"]');await p.waitForTimeout(800);console.log('after refresh shown once:',(await evs(p)).split('Team standup').length-1);
 await click(p,'.hbox [data-act="ev-toggle"][data-id="'+(await p.evaluate(()=>window.__ql.state.events.find(e=>e.src==='google').id))+'"]');await p.waitForTimeout(300);
 console.log('untick: copies',await p.evaluate(()=>window.__ql.state.events.filter(e=>e.src==='google').length),'| xp back',(await S(p)).xp===x0,'| still shown:',/Team standup/.test(await evs(p)));
 await click(p,'.hbox [data-act="gc-tick"][data-id="g:dinner@'+T+'"]');await p.waitForTimeout(300);   /* stays done for the disconnect check */
 const tm=await p.evaluate(d=>{const a=document.querySelector('[data-act="gc-tick"][data-id="g:gym@'+d+'"]');return a?'found':'not shown today';},day(1));console.log('tomorrow on today list:',tm);
 // 4. a failed pull keeps the cached events
 db.mode='fail';await click(p,'.hbox [data-act="gc-pull"]');await p.waitForTimeout(800);console.log('server error: events',await evs(p));
 db.mode='offline';await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'));});await click(p,'.hbox [data-act="gc-pull"]');await p.waitForTimeout(800);
 await settings(p);console.log('offline: settings says',await p.evaluate(()=>document.getElementById('gc-row').innerText.replace(/\s+/g,' ')));await home(p);console.log('offline: events',await evs(p));
 // 5. Google ended the access (invalid_grant): reconnect prompt, events kept; Reconnect signs in with the linked Google account
 db.mode='reconnect';await click(p,'.hbox [data-act="gc-pull"]');await p.waitForTimeout(800);
 console.log('reconnect: home',await p.evaluate(()=>{const n=document.querySelector('.gcnote');return n?n.innerText.replace(/\s+/g,' '):'none';}),'| events kept',/Team standup/.test(await evs(p)));
 await settings(p);console.log('reconnect: settings',await p.evaluate(()=>document.getElementById('gc-row').innerText.replace(/\s+/g,' ')));
 db.mode='ok';db.log=[];await click(p,'#gc-row [data-act="gc-connect"]');await p.waitForURL(/code=/,{timeout:8000}).catch(()=>{});await p.waitForTimeout(2500);
 console.log('reconnected via:',db.log.filter(l=>/identities|authorize/.test(l)).join(', '),'| status',await p.evaluate(()=>GCAL.d.status),'| account',await p.evaluate(()=>CL.session.user.id));
 await settings(p);console.log('settings row:',await p.evaluate(()=>document.getElementById('gc-row').innerText.replace(/\s+/g,' ')));
 // 6. disconnect: revoked on the server, Google events gone, the done copy stays as history
 await click(p,'#gc-row [data-act="gc-off"]');await p.waitForTimeout(800);
 console.log('disconnect: server token',db.gtok.u2||'gone','| cache',await p.evaluate(()=>localStorage.getItem('ql-gcal')),'| row',await p.evaluate(()=>document.getElementById('gc-row').innerText.replace(/\s+/g,' ')));
 await home(p);console.log('after disconnect events:',await evs(p),'| connect button back:',await p.evaluate(()=>!!document.querySelector('.hbox [data-act="gc-connect"]')));
 await p.reload();await p.waitForTimeout(1200);console.log('after reload events:',await evs(p));

 // 7. a browser without crypto.subtle: implicit flow, tokens in the fragment; signed out with intros skipped (Events card button)
 db.google={sub:'g-333',email:'kim@gmail.com',name:'Kim'};db.fn=[];
 p=await phone({skip:true,seed:SEED,noHash:true});
 await click(p,'.hbox [data-act="gc-connect"]');await p.waitForURL(/access_token/,{timeout:8000}).catch(()=>{});await p.waitForTimeout(2500);
 console.log('implicit: pkce',db.lastAuth.code_challenge||'none','| user',await p.evaluate(()=>CL.session&&CL.session.user.email),'| url clean',await p.evaluate(()=>!location.hash),'| connected',await p.evaluate(()=>GCAL.d&&GCAL.d.status),'| progress kept',(await S(p)).done,'| events',(await evs(p)).split(' | ').length);

 // 8. Android: system browser out, deep link back; an APK without the plugins asks to update
 db.google={sub:'g-111',email:'dean@gmail.com',name:'Dean Example'};const u1=db.users.u1;db.tokens['tok-a']='u1';delete db.saves.u1;   /* empty account, so no progress choice */
 const ses={access_token:'tok-a',refresh_token:'r-tok-a',expires_at:Math.floor(Date.now()/1000)+3600,user:{id:'u1',email:u1.email}};
 p=await phone({skip:true,seed:SEED,session:ses,native:true});
 await click(p,'.hbox [data-act="gc-connect"]');await p.waitForTimeout(1200);
 const op=(await p.evaluate(()=>window.__nat))[0]||'';const au=new URL_(op.slice(5));
 console.log('native open: system browser',op.startsWith('open '+MOCK+'/auth/v1/authorize'),'| redirect_to',au.searchParams.get('redirect_to'),'| still in app',await p.evaluate(()=>location.protocol));
 const back=authorize(au);await p.evaluate(u=>window.__natL.appUrlOpen({url:u}),back);await p.waitForTimeout(2500);
 console.log('deep link back:',back.replace(/code=.*/,'code=…'),'| browser closed',(await p.evaluate(()=>window.__nat)).includes('close'),'| connected',await p.evaluate(()=>GCAL.d&&GCAL.d.status),'| events',(await evs(p)).split(' | ').length);
 delete db.saves.u1;p=await phone({skip:true,seed:SEED,session:ses,native:'old'});await click(p,'.hbox [data-act="gc-connect"]');await p.waitForTimeout(500);
 console.log('old APK:',await p.evaluate(()=>GCAL.msg),'| opened',(await p.evaluate(()=>window.__nat)).length);
 console.log('errors',JSON.stringify(errs));await b.close();})();
