/* Herobit: Google Calendar, read-only. Loaded after app-cloud.js.
   Connect: Supabase Auth's Google sign-in with the read-only calendar scope. A player who is not signed in is signed
   in with Google (that makes the account; the usual first-sign-in merge in app-cloud.js keeps this phone's progress).
   A player signed in with email gets Google linked to that same account (GoTrue manual identity linking), unless
   Google is already linked, then it is a fresh Google sign-in to that same account. PKCE when the browser can hash,
   otherwise the implicit flow; both returns are handled. In the Android app Google refuses sign-in inside the app's
   WebView, so the page opens in the system browser and comes back through app.lifequestlog://auth-callback.
   The Google refresh token goes once to the Edge Function "gcal" (supabase/functions/gcal) and is never stored here.
   Events: pulled from that function for yesterday to two weeks ahead on start, when the app comes back and every
   15 minutes, cached in localStorage "ql-gcal" (not in the save, not synced) and shown next to the player's own
   events with a Google tag. A failed pull keeps the cached events.
   Rewards: a Google event can be ticked done on or after its day like any event. The tick copies it into the save
   (src:'google', uid g:<id>@<day>), so the normal event rules and daily limits apply (20 shards, 30 XP a day) and a
   refresh can never pay it again; unticking takes the reward back and drops the copy. */
'use strict';
var GCAL_SCOPE='https://www.googleapis.com/auth/calendar.events.readonly';
var GCAL_DEEP='app.lifequestlog://auth-callback';
var GCAL={d:null,idx:null,busy:false,pulling:false,msg:''};
function gcalLoad(){var d=clGet('ql-gcal');GCAL.d=d&&typeof d==='object'?d:null;GCAL.idx=null;}
function gcalSave(){clSet('ql-gcal',GCAL.d);GCAL.idx=null;}
function gcalMine(){var d=GCAL.d,u=CL.session&&CL.session.user;return d&&u&&d.uid===u.id?d:null;}   /* only for the account it belongs to */
function gcalOn(){var d=gcalMine();return !!(d&&d.on);}
function gcalReset(){GCAL.d=null;gcalSave();}
function gcalRender(){if(typeof softRender==='function')softRender();else render();}

/* ---------- the cached events, per day ---------- */
function gcalDays(g){var out=[],mk=function(date,time,mins){var k='g:'+g.id+'@'+date;return {id:k,uid:k,gc:true,src:'google',title:String(g.title||'(No title)').slice(0,80),date:date,time:time,mins:mins,done:false,note:'',loc:String(g.location||'').slice(0,80),tmin:0,sh:0,gold:0,gxp:0};};
  if(!g||!g.id||!g.start)return out;
  if(g.allDay){var d=String(g.start).slice(0,10),end=String(g.end||'').slice(0,10),n=0;if(!/^\d{4}-\d\d-\d\d$/.test(d))return out;if(!(end>d))end=FEAT.addDays(d,1);
    while(d<end&&n<14){out.push(mk(d,'',0));d=FEAT.addDays(d,1);n++;}}
  else{var s=new Date(g.start),e=new Date(g.end),mn;if(isNaN(s.getTime()))return out;mn=isNaN(e.getTime())?0:Math.round((e-s)/60000);
    out.push(mk(ymd(s),pad(s.getHours())+':'+pad(s.getMinutes()),mn>0?Math.min(1440,mn):0));}
  return out;}
function gcalIndex(){if(GCAL.idx)return GCAL.idx;var idx={},d=gcalMine();
  if(d&&d.on&&Array.isArray(d.events))d.events.forEach(function(g){gcalDays(g).forEach(function(x){(idx[x.date]=idx[x.date]||[]).push(x);});});
  GCAL.idx=idx;return idx;}
/* a day's Google events, minus those already in the save (ticked done, or copies from the old client-side sync) */
function gcalFor(d){if(!state)return [];var l=gcalIndex()[d];if(!l||!l.length)return [];var have={};
  state.events.forEach(function(e){if(e.uid&&e.date===d)have[e.uid]=1;});return l.filter(function(x){return !have[x.uid];});}
function gcalMonth(k){var idx=gcalIndex(),n=0,d;for(d in idx)if(d.slice(0,7)===k)n+=gcalFor(d).length;return n;}
function gcalFind(id){var m=/@(\d{4}-\d\d-\d\d)$/.exec(id||'');if(!m)return null;return gcalFor(m[1]).filter(function(x){return x.id===id;})[0]||null;}
/* copies in the save that are not done are stale once fresh events arrive (and the old sync left such copies) */
function gcalDropStale(){if(!state)return;var n=state.events.length;state.events=state.events.filter(function(e){return !(e.src==='google'&&!e.done);});if(state.events.length!==n)save();}

/* ---------- pulling the events ---------- */
function gcalWindow(){var t=today();return {from:new Date(FEAT.addDays(t,-1)+'T00:00:00').toISOString(),to:new Date(FEAT.addDays(t,15)+'T00:00:00').toISOString()};}
function gcalPull(force){var d=gcalMine();if(!cloudOn()||!d||!d.on||GCAL.pulling)return Promise.resolve();
  if(!force&&d.tried&&Date.now()-d.tried<60000)return Promise.resolve();
  GCAL.pulling=true;d.tried=Date.now();var w=gcalWindow();
  return clFresh().then(function(){return clFetch('/functions/v1/gcal/events?from='+encodeURIComponent(w.from)+'&to='+encodeURIComponent(w.to));})
   .then(function(j){var m=gcalMine();if(!m)return;
      if(j&&j.status==='ok'&&Array.isArray(j.events)){m.events=j.events.slice(0,1500);m.status='ok';m.reason='';m.last=Date.now();m.err='';gcalSave();gcalDropStale();}
      else if(j&&j.status==='reconnect'){m.status='reconnect';m.reason=j.reason||'';m.err='';gcalSave();}   /* the cached events stay */
      else if(j&&j.status==='none'){GCAL.d=null;gcalSave();gcalDropStale();}   /* disconnected on another device */
      gcalRender();},
    function(e){var m=gcalMine();if(m){m.err=e.message||'Could not reach Google Calendar.';gcalSave();}})   /* offline or server trouble: keep what we have */
   .then(function(){GCAL.pulling=false;});}

/* ---------- connecting ---------- */
function gcalB64u(u){return clB64(u).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function gcalPkce(){try{if(!(window.crypto&&crypto.subtle&&crypto.getRandomValues&&window.TextEncoder))return Promise.resolve(null);
    var a=new Uint8Array(48);crypto.getRandomValues(a);var v=gcalB64u(a);
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(function(h){return {v:v,c:gcalB64u(new Uint8Array(h))};},function(){return null;});}
  catch(e){return Promise.resolve(null);}}
function gcalNativeOk(){var C=window.Capacitor;return !isNative()||!!(C&&C.isPluginAvailable&&C.isPluginAvailable('Browser')&&C.isPluginAvailable('App'));}
function gcalRedirect(){return isNative()?GCAL_DEEP:location.origin+location.pathname;}
function gcalConnect(){if(!cloudOn()){toast('Online accounts are not set up for this app yet.');return;}
  if(!gcalNativeOk()){GCAL.msg='Install the newest version of the app first (Settings › App updates), then connect Google Calendar.';toast(GCAL.msg);render();return;}
  if(GCAL.busy)return;GCAL.busy=true;GCAL.msg='';if(!CL.session)CL.err='';render();
  var add=!!(ui.addAcc&&CL.session),signed=!!CL.session&&!add; /* add: a second account next to this one, so Google lets you pick */
  (signed?clFresh().then(function(){return clFetch('/auth/v1/user');}):Promise.resolve(null)).then(function(u){
    var linked=!!(u&&(u.identities||[]).some(function(i){return i.provider==='google';})),mode=signed&&!linked?'link':'signin';
    return gcalPkce().then(function(p){
      var q='provider=google&redirect_to='+encodeURIComponent(gcalRedirect())+'&scopes='+encodeURIComponent(GCAL_SCOPE)+'&access_type=offline&prompt='+(add?'select_account%20consent':'consent')+(p?'&code_challenge='+p.c+'&code_challenge_method=s256':'');
      clSet('ql-gc-pending',{mode:mode,v:p?p.v:'',t:Date.now(),add:add?1:0});
      if(mode==='link')return clFetch('/auth/v1/user/identities/authorize?'+q+'&skip_http_redirect=true').then(function(j){if(!j||!j.url)throw new Error('Could not start linking Google.');return j.url;});
      return CL.cfg.url.replace(/\/$/,'')+'/auth/v1/authorize?'+q;});})
  .then(gcalOpen,function(e){clSet('ql-gc-pending',null);GCAL.busy=false;GCAL.msg=/manual linking|linking.*disabled/i.test(e.message)?'Linking Google is not switched on for this app yet.':e.message;if(!CL.session)CL.err=GCAL.msg;toast(GCAL.msg);render();});}
function gcalOpen(url){var B=isNative()?nPlug('Browser'):null;
  if(B){B.open({url:url}).catch(function(){toast('Could not open the browser.');});GCAL.busy=false;render();return;}
  location.assign(url);}

/* the way back: ?code=… (PKCE), #access_token=…&provider_token=… (implicit) or #error=… ; returns true when it was ours */
function gcalReturn(href){var u,pend=clGet('ql-gc-pending');if(!pend)return false;try{u=new URL(href);}catch(e){return false;}
  var q=u.searchParams,h=new URLSearchParams((u.hash||'').replace(/^#/,'')),err=q.get('error')||h.get('error'),code=q.get('code'),at=h.get('access_token');
  if(!err&&!code&&!(at&&h.has('provider_token')))return false;
  clSet('ql-gc-pending',null);
  if(!isNative()){try{history.replaceState(null,'',location.pathname);}catch(x){}}
  else{var B=nPlug('Browser');if(B&&B.close)B.close().catch(function(){});}
  if(err){var desc=q.get('error_description')||h.get('error_description')||err,ec=q.get('error_code')||h.get('error_code')||'';
    GCAL.msg=/identity_already_exists|already linked to another/i.test(ec+' '+desc)?'That Google account already belongs to another Herobit account. Sign in with it, or pick another Google account.'
      :/access_denied/.test(err)&&!ec?'Google Calendar was not connected.':'Google sign-in failed: '+desc.replace(/\+/g,' ');
    GCAL.busy=false;if(!CL.session)CL.err=GCAL.msg;toast(GCAL.msg);render();return true;}
  GCAL.busy=true;if(!CL.session)CL.busy=true;render();
  var get=code?clFetch('/auth/v1/token?grant_type=pkce',{method:'POST',auth:false,body:{auth_code:code,code_verifier:pend.v||''}})
    :clFetch('/auth/v1/user',{headers:{Authorization:'Bearer '+at}}).then(function(usr){return {access_token:at,refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600,expires_at:+h.get('expires_at')||0,provider_refresh_token:h.get('provider_refresh_token')||'',user:usr};});
  get.then(function(j){var usr=j.user||{},was=CL.session&&CL.session.user&&CL.session.user.id,grt=j.provider_refresh_token||'';
      if(was&&was!==usr.id)return gcalOther(j,grt);
      clKeep(j);CL.busy=false;if(ui.addAcc||pend.add){ui.addAcc=0;toast('You already play with this account.');}   /* the Google refresh token is not kept: clKeep stores only the Supabase session */
      var gi=(usr.identities||[]).filter(function(i){return i.provider==='google';})[0],email=(gi&&gi.identity_data&&gi.identity_data.email)||usr.email||'',
        md=usr.user_metadata||{},first=String(md.full_name||md.name||'').trim().split(/\s+/)[0];
      if(was!==usr.id)clAfterLogin(first);   /* signed in on this phone: the usual merge keeps its progress (uploads it, adopts the account's, or asks) */
      var keep=GCAL.d&&GCAL.d.uid===usr.id?GCAL.d.events:null;
      if(!grt){GCAL.d={uid:usr.id,on:true,email:email,status:'reconnect',reason:'norefresh',events:keep||[]};gcalSave();return;}
      return clFetch('/functions/v1/gcal/connect',{method:'POST',body:{refresh_token:grt}}).then(function(r){
        if(r&&r.status==='ok'){GCAL.d={uid:usr.id,on:true,email:email,status:'ok',events:keep||[]};gcalSave();toast('Google Calendar connected'+(email?': '+email:'')+'.',true);return gcalPull(true);}
        if(r&&r.reason==='scope'){GCAL.d=null;gcalSave();GCAL.msg='Google Calendar is not connected: tick the box that lets Herobit see your calendar events, then try again.';toast(GCAL.msg);return;}
        GCAL.d={uid:usr.id,on:true,email:email,status:'reconnect',reason:r&&r.reason||'',events:keep||[]};gcalSave();});})
   .catch(function(e){CL.busy=false;GCAL.msg='Could not connect Google Calendar: '+e.message;if(!CL.session)CL.err=GCAL.msg;toast(GCAL.msg);})
   .then(function(){GCAL.busy=false;render();});
  return true;}

/* a different account than the one that plays: connect its calendar with its own session, then open it next to this one */
function gcalOther(j,grt){var usr=j.user||{},gi=(usr.identities||[]).filter(function(i){return i.provider==='google';})[0],email=(gi&&gi.identity_data&&gi.identity_data.email)||usr.email||'',md=usr.user_metadata||{},
    d=function(st,why){return {uid:usr.id,on:true,email:email,status:st,reason:why||'',events:[]};},
    ready=!grt?Promise.resolve(d('reconnect','norefresh')):clFetch('/functions/v1/gcal/connect',{method:'POST',auth:false,headers:{Authorization:'Bearer '+j.access_token},body:{refresh_token:grt}}).then(function(r){return r&&r.status==='ok'?d('ok'):r&&r.reason==='scope'?null:d('reconnect',r&&r.reason);},function(){return d('reconnect','');});
  CL.busy=false;return accIn(j,String(md.full_name||md.name||'').trim().split(/\s+/)[0],ready);}

function gcalDisconnect(){if(!gcalMine()||GCAL.busy)return;GCAL.busy=true;render();
  clFresh().then(function(){return clFetch('/functions/v1/gcal/disconnect',{method:'POST',body:{}});})
   .then(function(){GCAL.d=null;gcalSave();gcalDropStale();GCAL.msg='';toast('Google Calendar disconnected. Its events are gone from the app.');},
     function(e){GCAL.msg='Could not disconnect: '+e.message;toast(GCAL.msg);})
   .then(function(){GCAL.busy=false;render();});}
/* deleting the account: revoke Google's access first (the token row goes with the account anyway) */
function gcalBeforeDelete(){if(!gcalMine())return Promise.resolve();return clFetch('/functions/v1/gcal/disconnect',{method:'POST',body:{}}).then(function(){},function(){}).then(gcalReset);}

/* a Google event ticked done becomes a copy in the save; from then on it is a normal event (see the top of this file) */
function gcalTick(id){var g=gcalFind(id);if(!g)return;if(g.date>today()){toast('Not yet: this event is on '+dayLabel(g.date)+'. You can complete it on the day.');return;}
  var ev={id:rid(),title:g.title,date:g.date,time:g.time,done:true,note:'',uid:g.uid,src:'google',sh:0,shDay:'',gold:0,gxp:0,gxpDay:'',mins:g.mins,tmin:0};
  state.events.push(ev);shardToggle(ev,'Event');actAdd('event','e'+ev.id,ev.title,ev.gxp||0,'');commit();}

/* ---------- what the screens show ---------- */
var GCAL_G='<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.2a5.3 5.3 0 01-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.5z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0012 23.5z"/><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 010-4.4v-3H1.8a11.5 11.5 0 000 10.4z"/><path fill="#EA4335" d="M12 5c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 001.8 6.8l3.8 3C6.5 7 9 5 12 5z"/></svg>';
function gcalTag(){return '<span class="gtag" title="From your Google Calendar (read-only)">'+GCAL_G+'Google</span> ';}
function gcalLabel(){return GCAL.busy?'Connecting…':'Connect Google Calendar';}
function gcalConnectBtn(){if(!cloudOn()||gcalOn())return '';return '<button class="btn sm gcbtn" data-act="gc-connect"'+(GCAL.busy?' disabled':'')+'>'+GCAL_G+gcalLabel()+'</button>';}
function gcalSyncBtn(){var d=gcalMine();if(!d||!d.on||d.status==='reconnect')return '';return '<button class="syncb'+(GCAL.pulling?' spin':'')+'" data-act="gc-pull" aria-label="Refresh Google Calendar events">'+ic('sync')+'</button>';}
function gcalNotice(){var d=gcalMine();if(d&&d.on&&d.status==='reconnect')return '<div class="gcnote small" role="status"><span>'+GCAL_G+' Google Calendar needs you to sign in again.</span><button class="btn sm" data-act="gc-connect"'+(GCAL.busy?' disabled':'')+'>Reconnect</button></div>';
  return GCAL.msg&&!gcalOn()?'<p class="small muted" role="status" style="margin:4px 0">'+esc(GCAL.msg)+'</p>':'';}
function gcalFormHint(){if(!cloudOn()||gcalOn())return '';return '<div class="gcform small muted"><span>Plans already in Google Calendar? Show them here, read-only.</span>'+gcalConnectBtn()+'</div>';}
function gcalAgo(t){if(!t)return '';var m=Math.round((Date.now()-t)/60000);return m<1?'updated just now':m<60?'updated '+m+' min ago':'updated '+new Date(t).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});}
/* Settings › Account */
function gcalRow(){var d=gcalMine(),st=d&&d.on?d.status:'off';
  var body=st==='ok'?'<span>Connected as <b>'+esc(d.email||'your Google account')+'</b></span> · <button class="linkb" data-act="gc-off"'+(GCAL.busy?' disabled':'')+'>Disconnect</button>'
    :st==='reconnect'?'<span class="autherr" style="margin:0">'+(d.reason==='scope'?'Calendar access was turned off.':'Google sign-in expired.')+'</span> <button class="btn sm pri" data-act="gc-connect"'+(GCAL.busy?' disabled':'')+'>Reconnect</button> <button class="linkb" data-act="gc-off">Disconnect</button>'
    :'<span class="muted">Not connected</span> · <button class="linkb" data-act="gc-connect"'+(GCAL.busy?' disabled':'')+'>'+gcalLabel()+'</button>';
  var sub=st==='ok'?(d.err?'Offline or unreachable: showing the events from '+(d.last?new Date(d.last).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'}):'before')+'.':gcalAgo(d.last)):st==='off'?'Shows your Google events next to your own, read-only.':'';
  return '<div class="gcrow" id="gc-row"><div class="gch">'+GCAL_G+'<b>Google Calendar</b></div><div class="gcb small">'+body+'</div>'+(sub?'<p class="small muted" style="margin:2px 0 0">'+esc(sub)+'</p>':'')+(GCAL.msg&&st==='off'?'<p class="small autherr" style="margin:4px 0 0">'+esc(GCAL.msg)+'</p>':'')+'</div>';}
/* sign-in screen */
function gcalAuthBtn(){return '<div class="gcauth"><span class="small muted">or</span><button class="btn full gcbtn" type="button" data-act="gc-connect"'+(GCAL.busy?' disabled':'')+'>'+GCAL_G+(GCAL.busy?'Connecting…':'Continue with Google')+'</button><span class="small muted">Also shows your Google Calendar events in the app, read-only.</span></div>';}

/* ---------- taps ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act;
  if(a==='gc-connect'){e.preventDefault();gcalConnect();}
  else if(a==='gc-off'){gcalDisconnect();}
  else if(a==='gc-pull'){gcalPull(true).then(function(){var d=gcalMine();toast(d&&d.err?'Could not reach Google Calendar. Showing the saved events.':'Google Calendar is up to date.');});render();}
  else if(a==='gc-tick'&&state){gcalTick(b.dataset.id);}});

/* ---------- start, coming back, every 15 minutes ---------- */
gcalLoad();
try{localStorage.removeItem('ql-gtok');localStorage.removeItem('ql-gcid');}catch(e){}   /* the old client-side sync's leftovers */
(function(){var p=clGet('ql-gc-pending');if(p&&Date.now()-(+p.t||0)>30*60e3)clSet('ql-gc-pending',null);})();
/* after app-boot.js has loaded the save (a timer started here could run before that while the next script downloads) */
function gcalStart(){if(!isNative())gcalReturn(location.href);   /* the web app: Supabase sends the player back to this page */
  var A=isNative()?nPlug('App'):null;
  if(A&&gcalNativeOk()){A.addListener('appUrlOpen',function(ev){if(ev&&ev.url&&ev.url.indexOf(GCAL_DEEP)===0)gcalReturn(ev.url);});
    A.getLaunchUrl().then(function(r){if(r&&r.url&&r.url.indexOf(GCAL_DEEP)===0)gcalReturn(r.url);}).catch(function(){});}
  if(gcalOn())gcalPull(true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gcalStart);else setTimeout(gcalStart,0);
setInterval(function(){if(!document.hidden&&gcalOn())gcalPull(true);},15*60e3);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&gcalOn())gcalPull(false);});
window.addEventListener('online',function(){if(gcalOn())gcalPull(false);});
