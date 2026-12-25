/* Herobit: online accounts and saving progress online (Supabase), loaded after app-input.js.
   The phone keeps working offline: progress is saved on the device first and uploaded when there is a connection.
   Data: one row per account in table "saves" (user_id, data, client_updated). Database rules only allow
   each signed-in person to read and write their own row. The saved data is gzip-compressed when the browser can. */
'use strict';
var CL={cfg:window.QL_CLOUD||{},session:null,mode:'signup',msg:'',err:'',busy:false,status:'',lastOk:0,timer:null,choice:null,pulling:false};
var SKIP_INTRO=(function(){try{return localStorage.getItem('ql-skip-intro')==='1';}catch(e){return false;}})();
function cloudOn(){return !!(CL.cfg&&CL.cfg.url&&CL.cfg.key);}
function clGet(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function clSet(k,v){if(CL.hold)return;/* the account is being swapped (app-accounts.js) */try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
CL.session=clGet('ql-session');

/* ---------- talking to the server ---------- */
function clFetch(path,opt){opt=opt||{};var h={'apikey':CL.cfg.key,'Content-Type':'application/json'};
  if(opt.auth!==false&&CL.session&&CL.session.access_token)h.Authorization='Bearer '+CL.session.access_token;
  Object.keys(opt.headers||{}).forEach(function(k){h[k]=opt.headers[k];});
  return fetch(CL.cfg.url.replace(/\/$/,'')+path,{method:opt.method||'GET',headers:h,body:opt.body!=null?JSON.stringify(opt.body):undefined})
   .then(function(r){return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null;}catch(e){}if(!r.ok){var er=new Error(clErrText(j,r.status));er.status=r.status;er.code=j&&(j.error_code||j.code||j.error);throw er;}return j;});},
         function(){var er=new Error('No internet connection. Connect and try again.');er.offline=true;throw er;});}
function clErrText(j,st){var c=j&&(j.error_code||j.code||j.error||''),m=j&&(j.msg||j.error_description||j.message||'');
  if(/invalid_credentials|invalid_grant/.test(c)||/invalid login credentials/i.test(m))return 'Wrong email or password.';
  if(/user_already_exists|email_exists/.test(c)||/already registered/i.test(m))return 'There is already an account with this email. Sign in instead.';
  if(/weak_password/.test(c)||/password should be/i.test(m))return 'Choose a password of at least 6 characters.';
  if(/email_not_confirmed/.test(c)||/not confirmed/i.test(m))return 'Confirm your email first: open the link we sent you, then sign in.';
  if(/over_email_send_rate_limit|over_request_rate_limit/.test(c)||st===429)return 'Too many tries. Wait a few minutes and try again.';
  if(/validation_failed|email_address_invalid/.test(c)||/invalid email|unable to validate email/i.test(m))return 'That email address does not look right.';
  return m||('Something went wrong (error '+st+'). Try again.');}
function clKeep(s){if(!s||!s.access_token||CL.hold)return null;var o={access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Math.floor(Date.now()/1000)+(s.expires_in||3600),user:{id:s.user&&s.user.id,email:s.user&&s.user.email}};CL.session=o;clSet('ql-session',o);clSet('ql-known',1);return o;}
function clFresh(){if(!CL.session)return Promise.reject(new Error('Signed out'));if(CL.session.expires_at-60>Date.now()/1000)return Promise.resolve(CL.session);
  return clFetch('/auth/v1/token?grant_type=refresh_token',{method:'POST',auth:false,body:{refresh_token:CL.session.refresh_token}}).then(clKeep,function(e){if(e.status===400||e.status===401){clSignedOut('Your session ended. Sign in again.');}throw e;});}

/* ---------- compressing the saved data ---------- */
function clB64(buf){var b=new Uint8Array(buf),s='',i;for(i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s);}
/* The online copy keeps XP on the old curve, with the exact new numbers beside it in n2. A phone that has not updated yet then shows
   the right level and cannot damage the save; normalize() puts the new numbers back (or carries over what the old phone added). */
function clWire(s){var o=JSON.parse(JSON.stringify(s)),k;o.n2={xp:s.xp,ox:BOSS.backXp(s.xp),stats:JSON.parse(JSON.stringify(s.stats)),os:{}};o.xp=o.n2.ox;for(k in s.stats)o.n2.os[k]=o.stats[k]=BOSS.backXp(s.stats[k],0.5);delete o.curve;return o;}
function clPack(obj){var txt=JSON.stringify(obj);if(typeof CompressionStream!=='function')return Promise.resolve(obj);
  return new Response(new Blob([txt]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer().then(function(ab){return {v:1,gz:clB64(ab)};},function(){return obj;});}
function clUnpack(d){if(!d||typeof d.gz!=='string')return Promise.resolve(d);var bin=atob(d.gz),u=new Uint8Array(bin.length),i;for(i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(function(t){return JSON.parse(t);});}
/* fingerprint of the progress without the "last saved" time, so opening the app does not count as a change */
function clHash(){var n=normalize(state);n.updatedAt=0;delete n.login;delete n.pots;delete n.curveNote;delete n.news;delete n.tips;/* looking at a new thing is not progress: it travels along with the next real change */var s=JSON.stringify(n),h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h+':'+s.length;}
function clFreshState(s){return !s||(!(+s.totalCompleted)&&!((s.activity||[]).length)&&!s.onb);} /* no progress and no starter plan yet */

/* ---------- saving and loading ---------- */
function clRow(){var uid=CL.session.user.id;return clFetch('/rest/v1/saves?select=data,client_updated&user_id=eq.'+encodeURIComponent(uid)).then(function(rows){return rows&&rows[0]||null;});}
function clPush(){if(!cloudOn()||!CL.session||CL.choice)return Promise.resolve();var h=clHash(),sy=clGet('ql-sync')||{};
  if(sy.uid===CL.session.user.id&&sy.hash===h)return Promise.resolve();
  CL.status='saving';clBadge();
  return clFresh().then(function(){return clPack(clWire(state));}).then(function(data){var cu=Date.now();
    return clFetch('/rest/v1/saves',{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},body:{user_id:CL.session.user.id,data:data,client_updated:cu}}).then(function(){clSet('ql-sync',{uid:CL.session.user.id,hash:h,cu:cu});CL.status='saved';CL.lastOk=Date.now();clBadge();});})
   .catch(function(e){CL.status=e.offline?'offline':'error';CL.err=e.message;clBadge();});}
function clSoon(){if(!cloudOn()||!CL.session)return;clearTimeout(CL.timer);var n=Date.now();if(!CL.since)CL.since=n; /* 4 seconds after the last change, but never later than 8 after the first */
  CL.timer=setTimeout(function(){CL.since=0;clPush();},Math.max(0,Math.min(4000,CL.since+8000-n)));}
/* compare this device with the account: adopt the account's newer progress, upload this device's changes,
   or ask once when a device with its own progress is linked to an account that already has progress */
function clSync(first){if(!cloudOn()||!CL.session||CL.pulling)return Promise.resolve();CL.pulling=true;
  return clFresh().then(clRow).then(function(row){var sy=clGet('ql-sync')||{},mine=sy.uid===CL.session.user.id,changed=!mine||sy.hash!==clHash();
    if(!row)return clPush();
    return clUnpack(row.data).then(function(cloud){var cu=+row.client_updated,cloudNew=cu!==+sy.cu,lf=clFreshState(state),cf=clFreshState(cloud);
      if(!mine){ /* first time this device meets this account */
        if(cf&&!lf)return clPush();               /* empty account: upload this phone's progress */
        if(lf){clAdopt(cloud,cu);return;}          /* empty phone: take the account's progress */
        CL.choice={cloud:cloud,cu:cu};render();return;}
      if(cloudNew&&!changed){clAdopt(cloud,cu);return;}            /* changed on another device */
      if(cloudNew&&changed){CL.choice={cloud:cloud,cu:cu,both:true};render();return;} /* changed on both, offline */
      if(changed)return clPush();});})
   .catch(function(e){CL.status=e.offline?'offline':'error';CL.err=e.message;clBadge();})
   .then(function(){CL.pulling=false;});}
function clAdopt(cloud,cu){var keepName=state&&state.name,tips=state&&state.tips;state=normalize(cloud);if(tips)state.tips=tipsJoin(state.tips,tips);save();clSet('ql-sync',{uid:CL.session.user.id,hash:clHash(),cu:cu});CL.status='saved';CL.lastOk=Date.now();ui.seenLv=lvl();if(!state.name&&keepName)state.name=keepName;applyTheme();render();}
function clBadge(){var el=document.getElementById('cl-status');if(el)el.textContent=clStatusText();}
function clStatusText(){if(!CL.session)return 'Not signed in';if(CL.status==='saving')return 'Saving online…';if(CL.status==='offline')return 'Offline. Your progress is saved on this phone and goes online when you reconnect.';if(CL.status==='error')return 'Could not save online: '+CL.err;
  return CL.lastOk?'Saved online '+new Date(CL.lastOk).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'}):'Saved online';}

/* ---------- signing in and out ---------- */
function clSignedOut(msg){if(CL.hold)return;CL.session=null;clSet('ql-session',null);CL.mode='signin';CL.msg=msg||'';CL.err='';CL.choice=null;render();}
function clAfterLogin(name){CL.err='';CL.msg='';ui.auth=0;if(name&&(clFreshState(state)||state.name==='Hero'))state.name=name.slice(0,16);
  save();render();clSync(true).then(function(){render();});}
function clSubmit(f){var mode=CL.mode,email=(f.elements.email?f.elements.email.value:'').trim(),pw=f.elements.password?f.elements.password.value:'',name=f.elements.name?f.elements.name.value.trim():'';
  CL.err='';CL.msg='';CL.busy=true;render();var done=function(){CL.busy=false;render();};
  if(mode==='signup'){if(!name){CL.err='Enter a name for your hero.';return done();}
    clFetch('/auth/v1/signup',{method:'POST',auth:false,body:{email:email,password:pw,data:{name:name}}}).then(function(j){CL.busy=false;
      if(j&&j.access_token){accIn(j,name);}else{CL.mode='check';CL.msg='We sent a confirmation link to '+email+'. Open it, then sign in here.';if(!ui.addAcc){state.name=name.slice(0,16);save();}render();}},function(e){CL.err=e.message;done();});}
  else if(mode==='signin'){clFetch('/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:{email:email,password:pw}}).then(function(j){CL.busy=false;accIn(j,j.user&&j.user.user_metadata&&j.user.user_metadata.name);},function(e){CL.err=e.message;done();});}
  else if(mode==='forgot'){clFetch('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{method:'POST',auth:false,body:{email:email}}).then(function(){CL.busy=false;CL.mode='signin';CL.msg='If there is an account for '+email+', we sent a link to set a new password.';render();},function(e){CL.err=e.message;done();});}
  else if(mode==='reset'){clFetch('/auth/v1/user',{method:'PUT',headers:{Authorization:'Bearer '+CL.reset},body:{password:pw}}).then(function(){CL.busy=false;CL.reset=null;CL.mode='signin';CL.msg='Your password is changed. Sign in with the new password.';render();},function(e){CL.err=e.message;done();});}}
function clSignOut(){var go=function(){if(CL.session&&CL.session.access_token)clFetch('/auth/v1/logout',{method:'POST'}).catch(function(){});
    ui.soForce=false;var o=accOthers()[0];if(o)return accGo(o.id,true); /* another account waits here: go on with that one */
    clSet('ql-accts',null);clSet('ql-sync',null);if(typeof gcalReset==='function')gcalReset();wipeSave();state=normalize(seed());ui.tab='home';ui.sub=null;clSignedOut('You are signed out. Your progress is saved in your account.');};
  if(ui.soForce)return go();
  clPush().then(function(){var sy=clGet('ql-sync')||{};if(sy.hash!==clHash()){CL.err='Some changes are not online yet. Connect to the internet, or tap Sign out again to sign out anyway (those changes are then lost).';ui.soForce=true;render();return;}go();});}
function clDelete(){clFresh().then(function(){return typeof gcalBeforeDelete==='function'?gcalBeforeDelete():null;}).then(function(){return clFetch('/rest/v1/rpc/delete_my_account',{method:'POST',body:{}});}).then(function(){var o=accOthers()[0];if(o)return accGo(o.id,true);clSet('ql-accts',null);clSet('ql-sync',null);wipeSave();state=normalize(seed());ui.tab='home';ui.sub=null;clSignedOut('Your account and its progress are deleted.');CL.mode='signup';render();},function(e){toast('Could not delete the account: '+e.message);});}

/* a password-reset link opens the app with the reset token in the address */
(function(){var h=location.hash||'';if(/type=recovery/.test(h)){var m=/access_token=([^&]+)/.exec(h);if(m){CL.reset=decodeURIComponent(m[1]);CL.mode='reset';try{history.replaceState(null,'',location.pathname);}catch(e){}}}})();

/* ---------- screens ---------- */
function authView(){var m=CL.mode,b=CL.busy,add=!!(ui.addAcc&&CL.session),oth=CL.session?[]:accOthers(),ttl=add&&m==='signin'?'Add another account':{signup:'Create your account',signin:'Welcome back',forgot:'Reset your password',reset:'Choose a new password',check:'Check your email'}[m];
  var f='<form class="authf" data-form="auth" novalidate>'+
   (m==='signup'?'<label class="f"><span class="cap">Hero name</span><input type="text" name="name" maxlength="16" autocomplete="nickname" placeholder="Your name" value="'+esc(!add&&state&&state.name&&state.name!=='Hero'?state.name:'')+'"></label>':'')+
   (m!=='reset'?'<label class="f"><span class="cap">Email</span><input type="email" name="email" autocomplete="email" inputmode="email" required placeholder="you@example.com"></label>':'')+
   (m!=='forgot'?'<label class="f"><span class="cap">'+(m==='reset'?'New password':'Password')+'</span><span class="pwrow"><input type="password" name="password" id="au-pw" minlength="6" autocomplete="'+(m==='signin'?'current-password':'new-password')+'" required placeholder="At least 6 characters"><button type="button" class="btn sm" data-act="au-show">Show</button></span></label>':'')+
   '<button class="btn pri full" type="submit"'+(b?' disabled':'')+'>'+(b?'One moment…':{signup:'Create account',signin:'Sign in',forgot:'Send reset link',reset:'Save new password'}[m])+'</button></form>';
  return '<div class="authw"><section class="card authc">'+(add?'<button class="btn sm acc-b" data-act="acc-no">\u2039 Back</button>':'')+'<div class="authl">'+ic('hero')+'<span>Herobit</span></div><h1 class="disp">'+ttl+'</h1>'+
   (CL.msg?'<p class="small authm" role="status">'+esc(CL.msg)+'</p>':'')+(CL.err?'<p class="small autherr" role="alert">'+esc(CL.err)+'</p>':'')+
   (oth.length&&m==='signin'?'<div class="accs">'+accRows(oth)+'</div>':'')+(m==='check'?'<button class="btn pri full" data-act="au-mode" data-id="signin">I confirmed it, sign in</button>':f)+((m==='signup'||m==='signin')&&typeof gcalAuthBtn==='function'?gcalAuthBtn():'')+
   '<div class="authlinks">'+(m==='signup'?'<button class="linkb" data-act="au-mode" data-id="signin">I already have an account</button>':'')+(m==='signin'?'<button class="linkb" data-act="au-mode" data-id="signup">Create a new account</button><button class="linkb" data-act="au-mode" data-id="forgot">Forgot your password?</button>':'')+((m==='forgot'||m==='reset')?'<button class="linkb" data-act="au-mode" data-id="signin">Back to sign in</button>':'')+(ui.auth&&!CL.session&&!clGet('ql-known')?'<button class="linkb" data-act="s3-noauth">Not now</button>':'')+'</div>'+
   '<p class="small muted authp">Your progress is saved in your account, so you keep it on a new phone. Only you can see it.</p></section></div>';}
function choiceView(){var c=CL.choice.cloud,lp=BOSS.levelFor(state.xp,99),lc=BOSS.levelFor(c.curve===2?+c.xp||0:BOSS.carryXp(c.xp),99),n=function(s){return (s.quests||[]).length;};
  return '<div class="authw"><section class="card authc"><h1 class="disp">Which progress do you want to keep?</h1><p class="small muted">'+(CL.choice.both?'Your progress changed on this phone and on another device while one of them was offline.':'This phone and your account both have progress.')+' Pick one; the other is replaced.</p>'+
   '<div class="stack" style="margin-top:12px"><button class="btn full chb" data-act="cl-keep" data-id="phone"><b>This phone</b><span class="small">Level '+lp+' · '+n(state)+' habits and quests · '+(+state.totalCompleted||0)+' completed</span></button>'+
   '<button class="btn full chb" data-act="cl-keep" data-id="cloud"><b>My account</b><span class="small">Level '+lc+' · '+n(c)+' habits and quests · '+(+c.totalCompleted||0)+' completed</span></button></div></section></div>';}
function accountCard(){if(!cloudOn()||!CL.session)return s3Account();var u=CL.session.user||{};
  return '<div class="set-r col"><div class="set-t"><b>'+esc(u.email||'')+'</b><span class="small muted" id="cl-status">'+esc(clStatusText())+'</span></div>'+
   setBtns('<button class="btn sm" data-act="cl-sync">Save online now</button><button class="btn sm" data-act="cl-out">Sign out</button><button class="linkb qc-del" data-act="cl-del-ask">Delete account</button>')+
   (ui.clDelAsk?'<p class="small">Delete your account and all its progress for good?</p>'+setBtns('<button class="btn sm dng" data-act="cl-del">Delete for good</button><button class="btn sm" data-act="cl-del-no">Keep it</button>'):'')+
   (CL.err&&ui.sub==='settings'?'<p class="small autherr">'+esc(CL.err)+'</p>':'')+'</div>'+(typeof gcalRow==='function'?gcalRow():'');}

/* ---------- taps and forms on these screens ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='au-mode'){e.preventDefault();CL.mode=id;CL.err='';if(id!=='signin')CL.msg='';render();}
  else if(a==='au-show'){var pw=document.getElementById('au-pw');if(pw){pw.type=pw.type==='password'?'text':'password';b.textContent=pw.type==='password'?'Show':'Hide';}}
  else if(a==='cl-keep'){var c=CL.choice;CL.choice=null;if(id==='cloud')clAdopt(c.cloud,c.cu);else{clSet('ql-sync',{uid:CL.session.user.id,hash:'',cu:c.cu});clPush();render();}}
  else if(a==='cl-sync'){CL.err='';clSync(false);}
  else if(a==='cl-out'){clSignOut();}
  else if(a==='cl-del-ask'){ui.clDelAsk=true;render();}
  else if(a==='cl-del-no'){ui.clDelAsk=false;render();}
  else if(a==='cl-del'){ui.clDelAsk=false;clDelete();}});
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.dataset.form!=='auth')return;e.preventDefault();clSubmit(f);},true);
document.addEventListener('visibilitychange',function(){if(!cloudOn()||!CL.session)return;if(document.hidden)clPush();else clSync(false);});
window.addEventListener('online',function(){if(cloudOn()&&CL.session)clSync(false);});

/* ---------- feedback (More › Send feedback) ----------
   One row per message in table "feedback": mood, area, message, app version, interface style, web or android, and the account id
   when signed in. Nothing else is sent. The database lets anyone add a row and nobody read rows with the app's key. It is sent with
   Prefer: return=minimal, so adding a row needs no read rights. A message that cannot be sent (offline, server down) waits in
   localStorage (ql-fb-queue, at most 20) and goes out on the next start or when the connection comes back. */
var FB={p:null,MAX:2000,KEEP:20,MOODS:[['😞','Unhappy'],['😐','Okay'],['🙂','Happy'],['😍','Love it']],AREAS:[['habits','Habits'],['quests','Quests'],['dungeon','Dungeon'],['hero','Hero'],['other','Other']]};
function fbQueue(){var q=clGet('ql-fb-queue');return Array.isArray(q)?q:[];}
function fbUid(){return CL.session&&CL.session.user&&CL.session.user.id||null;}
/* the account id goes along only if the same account is still signed in when it is sent */
function fbRow(it){var u=fbUid();return {user_id:u&&u===it.uid?u:null,mood:it.mood||null,area:it.area||null,message:it.message,app_version:it.app_version,ui_style:it.ui_style,platform:it.platform};}
function fbSendOne(it){return (CL.session?clFresh().catch(function(){}):Promise.resolve()).then(function(){return clFetch('/rest/v1/feedback',{method:'POST',headers:{'Prefer':'return=minimal'},body:fbRow(it)});});}
/* sends the waiting messages one by one, oldest first, and stops at the first failure; resolves with how many went out */
function fbFlush(){if(FB.p)return FB.p;if(!cloudOn()||!fbQueue().length)return Promise.resolve(0);var sent=0;
  var next=function(){var l=fbQueue();if(!l.length)return Promise.resolve();var it=l[0];
    return fbSendOne(it).then(function(){var rest=fbQueue().filter(function(x){return x.qid!==it.qid;});clSet('ql-fb-queue',rest.length?rest:null);sent++;return next();});};
  FB.p=next().catch(function(){}).then(function(){FB.p=null;return sent;});return FB.p;}
function fbSubmit(){var msg=String(ui.fbText||'').trim().slice(0,FB.MAX);if(!msg){toast('Write a few words first.');var ta=$('#fb-text');if(ta)ta.focus();return;}
  var it={qid:rid(),t:Date.now(),uid:fbUid(),mood:ui.fbMood||null,area:ui.fbArea||null,message:msg,app_version:String(typeof APP_VER!=='undefined'?APP_VER:''),ui_style:String(state.ui||'classic'),platform:isNative()?'android':'web'};
  var q=fbQueue();q.push(it);clSet('ql-fb-queue',q.slice(-FB.KEEP));
  ui.fbText='';ui.fbMood=0;ui.fbArea=null;ui.sub=null;ui.tab=ui.backTab||'more';ui.backTab=null;window.scrollTo(0,0);render();
  fbFlush().then(function(){var waiting=fbQueue().some(function(x){return x.qid===it.qid;});
    toast(waiting?'Saved! It sends as soon as you are online. A real human reads every one.':'Sent! A real human reads every one.',true);});}
function feedbackView(){var n=String(ui.fbText||'').length,w=fbQueue().length;
  return backBar('Send feedback')+'<form class="card" data-form="feedback" novalidate>'+
   '<p class="small muted" style="margin:0 0 12px">A bug, an idea, or a part you love? Tell us. Only what you fill in here is sent, plus the app version, your interface style and web or Android'+(CL.session?', and that it came from your account':'')+'.</p>'+
   '<span class="cap">How is the app for you? (optional)</span><div class="mood" style="margin:8px 0 14px" role="group" aria-label="How is the app for you">'+FB.MOODS.map(function(m,i){return '<button type="button" data-act="fb-mood" data-id="'+(i+1)+'" aria-pressed="'+(ui.fbMood===i+1)+'" aria-label="'+m[1]+'">'+m[0]+'</button>';}).join('')+'</div>'+
   '<label class="f"><span class="cap">Your feedback</span><textarea id="fb-text" name="message" maxlength="'+FB.MAX+'" placeholder="What should we fix, add or keep?" aria-describedby="fb-count">'+esc(ui.fbText||'')+'</textarea></label>'+
   '<p class="small muted num" id="fb-count" style="margin:4px 0 12px;text-align:right">'+n+' / '+FB.MAX+'</p>'+
   '<span class="cap">What were you doing? (optional)</span><div class="chips" style="margin:8px 0 16px;flex-wrap:wrap" role="group" aria-label="What were you doing">'+FB.AREAS.map(function(a){return '<button type="button" class="chip" data-act="fb-area" data-id="'+a[0]+'" aria-pressed="'+(ui.fbArea===a[0])+'">'+a[1]+'</button>';}).join('')+'</div>'+
   '<button class="btn pri full" type="submit" id="fb-send"'+(String(ui.fbText||'').trim()?'':' disabled')+'>Send</button>'+
   (w?'<p class="small muted" style="margin:10px 0 0">'+w+(w===1?' message waits':' messages wait')+' to be sent. They go out when you are online.</p>':'')+'</form>';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='fb-mood'){ui.fbMood=ui.fbMood===+id?0:+id;render();}
  else if(a==='fb-area'){ui.fbArea=ui.fbArea===id?null:id;render();}});
document.addEventListener('input',function(e){var t=e.target;if(!t||t.id!=='fb-text')return;ui.fbText=t.value;
  var c=document.getElementById('fb-count'),s=document.getElementById('fb-send');if(c)c.textContent=t.value.length+' / '+FB.MAX;if(s)s.disabled=!t.value.trim();});
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.dataset.form!=='feedback')return;e.preventDefault();fbSubmit();},true);
window.addEventListener('online',function(){fbFlush();});
setTimeout(function(){fbFlush();},2500); /* retry what is waiting from an earlier session */
