/* Herobit: features of the Android app (and automatic backups everywhere). Loaded after app-share.js.
   - Daily reminder at a time you choose (Android app): today's reminder only fires if habits are still open.
   - Home-screen widget data (Android app): level, streak, today's habits; the widget itself is native code.
   - Automatic backups: one compressed copy per day on the device, the last 7 kept, restorable from Settings;
     the Android app also writes a readable copy per weekday to Documents/Herobit on the phone.
   - Update check for testers (Android app): shows a banner when a newer test build is published. */
'use strict';
/* from this file's own address: the app-boot tag comes later in the page and does not exist yet at this point (that made this 0 up to v170) */
var APP_VER=(function(){var s=document.currentScript,m=s&&/[?&]v=(\d+)/.exec(s.getAttribute('src')||'');return m?+m[1]:0;})();
var NV={upd:null,lastWidget:'',lastRem:'',snapDay:''};

/* ---------- daily reminder ---------- */
function remCfg(){return state.rem||(state.rem={on:false,time:'19:00'});}
var REM_IDS=[101,102,103,104,105,106,107,108];
/* Today's reminder (only while habits are still open) plus one for each of the next 7 days, so reminders keep
   coming if the app is not opened for a few days. Everything is rescheduled whenever progress changes. */
function remPlan(){var L=nPlug('LocalNotifications');if(!L)return;var r=remCfg(),t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),left=hs.filter(function(i){return !i.done;}).length,best=0;
  state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var ls=(state.login&&state.login.streak)||0,saves=!(state.login&&state.login.graceAt)||daysApart(state.login.graceAt,FEAT.addDays(t,1))>=GRACE_GAP;
  var key=[r.on,r.time,t,left,best,ls,JSON.stringify(cpRem({1:['',''],2:['',''],4:['',''],7:['','']}))].join('|');if(key===NV.lastRem)return;NV.lastRem=key;
  L.cancel({notifications:REM_IDS.map(function(id){return {id:id};})}).catch(function(){}).then(function(){if(!r.on)return;
    var hm=r.time.split(':'),now=new Date(),list=[],k,at=function(add){return new Date(now.getFullYear(),now.getMonth(),now.getDate()+add,+hm[0]||0,+hm[1]||0);};
    if(left&&at(0)>now)list.push({id:101,title:left===1?'One habit left today':left+' habits left today',body:cpLv()&&cpFirst()?'Start with \u201c'+cpFirst().title+'\u201d. The rest can wait.':best>=2?'Keep your '+best+'-day streak going. One small win is enough.':'One small win is enough to keep going.',schedule:{at:at(0),allowWhileIdle:true}});
    /* the next days, if the app stays closed: a nudge for the streak, then "two becomes a habit", then only two friendly ones */
    var msg={1:ls>=2?['Don\u2019t let your '+ls+'-day streak end','You are doing so well. One tick keeps it going.']:['Your habits are waiting','One small win is enough for today.'],
      2:['One missed day is fine. Two becomes a habit.',ls>=2&&saves?'Your '+ls+'-day streak is still alive. Come save it.':'Come tick one thing. That is all it takes.'],
      4:['Your companion saved you a spot','A comeback bonus is waiting. Tick one thing and it is yours.'],7:['A new week, a fresh start','Your hero is ready when you are. The comeback bonus is still there.']};
    msg=cpRem(msg);for(k=1;k<=7;k++)if(msg[k])list.push({id:101+k,title:msg[k][0],body:msg[k][1],schedule:{at:at(k),allowWhileIdle:true}});
    return L.schedule({notifications:list});}).catch(function(){});}
function remSet(on,time){var L=nPlug('LocalNotifications'),r=remCfg();r.time=time||r.time;
  if(!on){r.on=false;NV.lastRem='';save();remPlan();render();return;}
  if(!L){toast('Reminders work in the Android app.');return;}
  L.requestPermissions().then(function(p){if(p&&p.display==='granted'){r.on=true;NV.lastRem='';save();remPlan();toast('Daily reminder set for '+r.time+'.');}else{r.on=false;save();toast('Allow notifications for Herobit in your phone settings to get reminders.');}render();},function(){toast('Could not set the reminder.');});}
function remCard(){var r=remCfg(),nat=!!nPlug('LocalNotifications');
  return setGroup('Reminders',nat?setRow('Daily reminder',r.on?'On, at '+esc(r.time)+'. At most one a day, only when it helps.':'At most one a day: when habits are still open, or your streak is about to end.',
    '<form data-form="rem" class="set-b"><input type="time" name="time" aria-label="Reminder time" value="'+esc(r.time)+'"><button class="btn sm'+(r.on?'':' pri')+'" type="submit">'+(r.on?'Save time':'Turn on')+'</button>'+(r.on?'<button class="btn sm" type="button" data-act="rem-off">Turn off</button>':'')+'</form>','col')
   :setRow('Daily reminder','Reminders work in the Android app. Get it from the test build link you were sent.'));}

/* ---------- home-screen widget data ---------- */
function widgetPush(){var W=nPlug('WidgetBridge');if(!W)return;var t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),best=0;
  state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var d={name:state.name||'Hero',lv:lvl(),streak:best,done:hs.filter(function(i){return i.done;}).length,total:hs.length,next:cpTop(hs).filter(function(i){return !i.done;}).slice(0,3).map(function(i){return i.title;}),todo:cpTop(hs).filter(function(i){return !i.done&&!lockOn(i.q);}).slice(0,12).map(function(i){return {i:i.q.id,t:i.title};}),day:t},s=JSON.stringify(d);
  if(s===NV.lastWidget)return;NV.lastWidget=s;W.update({json:s}).catch(function(){});}

/* ---------- automatic backups ---------- */
function snapList(){try{return JSON.parse(localStorage.getItem('ql-snaps')||'[]');}catch(e){return [];}}
function snapTake(){var t=today();if(NV.snapDay===t||clFreshState(state))return;var l=snapList();if(l.length&&l[0].d===t){NV.snapDay=t;return;}NV.snapDay=t;
  clPack(state).then(function(p){var c=snapList().filter(function(s){return s.d!==t;});c.unshift({d:t,lv:lvl(),done:+state.totalCompleted||0,p:p});c=c.slice(0,7);
    try{localStorage.setItem('ql-snaps',JSON.stringify(c));}catch(e){try{localStorage.setItem('ql-snaps',JSON.stringify(c.slice(0,3)));}catch(e2){}}});
  if(docsOk()){var FS=nPlug('Filesystem'),wd=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()],data=JSON.stringify(state),
      tag=typeof accOthers==='function'&&accOthers().length?'-'+String(CL.session&&CL.session.user.email||'').split('@')[0].replace(/[^\w-]/g,'').slice(0,20):'', /* two accounts: each its own copies */
      put=function(name){return FS.writeFile({path:'Herobit/'+name+tag+'.json',data:data,directory:'DOCUMENTS',encoding:'utf8',recursive:true});};
    /* after a reinstall Android no longer lets the app overwrite its old files, so it writes new names instead */
    put('backup-'+wd).catch(function(){var id=localStorage.getItem('ql-bkid');if(!id){id=Math.random().toString(36).slice(2,6);try{localStorage.setItem('ql-bkid',id);}catch(e){}}return put('backup-'+wd+'-'+id);}).catch(function(){});}}
/* v226, once: a beaten boss stays beaten. Bosses that a daily backup of this same hero knows as beaten and that are gone now come back. It only ever adds; no second rewards.
   The same hero = shares a habit or quest with him and was not further than he is now. Backups from before the reset of 18 December (bossReset1) don't count */
function bossBack(){if(state.bossBk||clFreshState(state)||CL.choice)return Promise.resolve(0);var me=state;
  return Promise.all(snapList().map(function(x){return clUnpack(x.p).catch(function(){return null;});})).then(function(l){if(state!==me)return 0;var ids={},n=0;state.quests.forEach(function(q){ids[q.id]=1;});
    l.forEach(function(o){if(!o||!o.bossReset1||!Array.isArray(o.bossesDefeated)||!Array.isArray(o.quests)||(+o.totalCompleted||0)>state.totalCompleted||!o.quests.some(function(q){return q&&ids[q.id];}))return;
      o.bossesDefeated.forEach(function(b){if(!Number.isInteger(b)||!BOSS.BOSSES[b]||state.bossesDefeated.indexOf(b)>=0)return;state.bossesDefeated.push(b);if(state.bossPaid.indexOf(b)<0)state.bossPaid.push(b);n++;});});
    state.bossBk=1;if(n){delete state.climb;bossGaps(state);state=normalize(state);state.updatedAt=Date.now();}save();if(n&&!ui.fighting&&!ui.modal){render();toast('The bosses you beat are back.');}return n;}).catch(function(){return 0;});}
/* Documents copies only on Android 11 and newer: older versions would ask for storage permission */
function docsOk(){var m=/Android (\d+)/.exec(navigator.userAgent||'');return !!(nPlug('Filesystem')&&m&&+m[1]>=11);}
function snapRestore(i){var s=snapList()[i];if(!s)return;clUnpack(s.p).then(function(o){if(!o||!Array.isArray(o.quests)){toast('That backup could not be read.');return;}state=normalize(o);state.updatedAt=Date.now();ui.seenLv=lvl();ui.snapAsk=null;save();applyTheme();render();toast('Restored your progress from '+dayLabel(s.d,true)+'.');});}
function snapCard(){var l=snapList(),open=!!(ui.open&&ui.open.snaps);if(!l.length)return '';
  return foldRow('snaps','','Automatic backups','One copy a day, the last 7 days',open)+(open?(docsOk()?'<p class="small muted">A readable copy is also saved per weekday in Documents \u203a Herobit on your phone.</p>':'')+
   l.map(function(s,i){return '<div class="set-r'+(ui.snapAsk===i?' col':'')+'"><div class="set-t"><b>'+dayLabel(s.d,true)+'</b><span class="small muted">Level '+s.lv+' \u00b7 '+s.done+' done</span></div>'+(ui.snapAsk===i?setBtns('<button class="btn sm dng" data-act="snap-yes" data-id="'+i+'">Replace my progress</button><button class="btn sm" data-act="snap-no">Cancel</button>'):'<button class="btn sm" data-act="snap-ask" data-id="'+i+'">Restore</button>')+'</div>';}).join(''):'');}

/* ---------- updates in the Android app ----------
   Content (all the app's own files) updates itself: a newer version is downloaded in the background and takes
   over when the app is next in the background or restarted. When the Android part changes (its fingerprint in the
   release differs from the installed APK's), the content still updates itself; the new APK is offered once. */
function nativeId(){var B=nPlug('AppBars');try{return B.info().then(function(r){var m=/-n([0-9a-f]+)$/.exec(r&&r.versionName||'');return m?m[1]:'';},function(){return '';});}catch(e){return Promise.resolve('');}}
function liveReady(){var U=nPlug('CapacitorUpdater');if(U)U.notifyAppReady().catch(function(){});}
function updCheck(force){if(!isNative()){webCheck(force);return;}if(!navigator.onLine)return;var last=+(localStorage.getItem('ql-updchk')||0);if(!force&&Date.now()-last<10*60e3)return;
  try{localStorage.setItem('ql-updchk',String(Date.now()));}catch(e){}
  Promise.all([updLatest(),nativeId()]).then(function(res){var j=res[0],mine=res[1],web=j?j.web:0;if(!j){updNote('Could not reach the update server');return;}
    if(!mine){if(web>APP_VER){NV.upd=web;render();updPop('apk',web);}return;}     /* an APK from before automatic updates */
    var U=nPlug('CapacitorUpdater');
    if(web<=APP_VER){updNote('Up to date');
      /* the content is new but the Android part is older: offer the new APK once, everything else keeps working without it */
      if(j.native&&j.native!==mine&&localStorage.getItem('ql-apk-asked')!==j.native)updPop('apk',web,j.native);return;}
    if(!U||!j.url||!j.sha){updNote('Version '+web+' is out, but it can\'t be downloaded automatically');return;}
    if(localStorage.getItem('ql-live')===j.sha){updPop('live',web,localStorage.getItem('ql-live-id')||'');updNote('Version '+web+' is ready. It switches over when you leave and reopen the app');return;}
    if(NV.dl===j.sha)return;NV.dl=j.sha; /* one at a time */
    var name='1.'+web+'.'+parseInt(j.sha.slice(0,10),16),part=function(p){updNote('Downloading version '+web+(p?', '+p+'%':'…'));};part();
    if(!NV.dlOn&&U.addListener){NV.dlOn=1;try{U.addListener('download',function(e){var p=Math.round(e&&e.percent||0);if(NV.dl&&p&&p%20===0&&p<100)part(p);});}catch(e){}}
    updHave(U,name).then(function(b){return b||updGet(U,j,name);}).then(function(b){return U.next({id:b.id}).then(function(){return b.id;});})
      .then(function(bid){NV.dl='';try{localStorage.setItem('ql-live',j.sha);localStorage.setItem('ql-live-id',bid||'');}catch(e){}updPop('live',web,bid);updNote('Version '+web+' is ready. It switches over when you leave and reopen the app');})
      .catch(function(e){NV.dl='';updNote('Download failed: '+String(e&&e.message||e).slice(0,120));});
  }).catch(function(){updNote('Could not reach the update server');});}
/* What is the newest version? Two places know, and the highest one counts. GitHub's own list only answers a limited number of times an hour per internet address,
   and on mobile data thousands of phones share one: they got no answer and stayed behind. The small file on the branch "live" (tools/live.mjs) has no such trouble */
var LIVE='https://raw.githubusercontent.com/bodeankapp/Questlog/live/latest.json',WEBZIP='https://github.com/bodeankapp/Questlog/releases/download/apk-latest/web.zip';
function updLatest(){var get=function(u){return fetch(u,{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});};
  return Promise.all([get(LIVE),get('https://api.github.com/repos/bodeankapp/Questlog/releases/tags/apk-latest')]).then(function(l){var a=l[0]&&l[0].web>0&&/^[0-9a-f]{64}$/.test(l[0].sha||'')?l[0]:null,j=l[1],b=null;
    if(a)a.url=WEBZIP;
    if(j){var t=j.body||'',w=/app version v(\d+)/.exec(t),n=/Android part k([0-9a-f]+)/.exec(t),s=/web sha256 ([0-9a-f]{64})/.exec(t),z=(j.assets||[]).filter(function(x){return x.name==='web.zip';})[0];if(w)b={web:+w[1],native:n?n[1]:'',sha:s?s[1]:'',url:z?z.browser_download_url:''};}
    return a&&(!b||a.web>=b.web)?a:b;});}
/* a download goes on when he leaves the app, but then nobody told the phone to use it, and the next time everything was fetched again. Now a finished one is picked up */
function updHave(U,name){if(!U.list)return Promise.resolve(null);return Promise.resolve(U.list()).then(function(l){return ((l&&l.bundles)||[]).filter(function(b){return b.version===name&&/^(pending|success)$/.test(b.status);})[0]||null;}).catch(function(){return null;});}
/* only the files that changed (1 to 2 MB) when the list of files is there; otherwise, or when that fails, the whole package (24 MB) */
function updGet(U,j,name){var all=function(){return U.download({url:j.url,version:name,checksum:j.sha});};if(!j.files||!/^https:\/\/raw\.githubusercontent\.com\/bodeankapp\/Questlog\//.test(j.files))return all();
  return fetch(j.files).then(function(r){if(!r.ok)throw new Error('no list');return r.json();}).then(function(f){if(f.web!==j.web||!f.list||f.list.length<50)throw new Error('bad list');
    return U.download({url:j.url,version:name,manifest:f.list.map(function(x){return {file_name:x[0],file_hash:x[1],download_url:(x[2]?f.live:f.base)+x[0].split('/').map(encodeURIComponent).join('/')};})});}).catch(all);}
/* the website, and so the iPhone: a new version is fetched in the background and takes over when he comes back to the app, just like on Android.
   Until then the "New version ready" window offers it. webSwitch: never while he is writing or fighting, and once per version, so it cannot go round in circles */
function webCheck(force){if(!navigator.onLine||!/^http/.test(location.protocol)||!force&&Date.now()-(NV.webAt||0)<60e3)return;NV.webAt=Date.now();
  fetch('sw.js?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(t){var m=/questlog-v(\d+)/.exec(t),v=m?+m[1]:0;if(!v)throw 0;if(v<=APP_VER){updNote('Up to date');return;}
    NV.webNew=v;updNote('Version '+v+' is ready. It switches over when you leave and reopen the app');if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(function(g){if(g)return g.update();}).catch(function(){});
    if(Date.now()-(NV.backAt||0)<5000&&!ui.modal&&!document.querySelector('.modal,#jchest')&&webSwitch())return; /* he only just came back: switch at once */
    updPop('web',v);}).catch(function(){updNote('Could not reach the update server');});}
function webSwitch(){var v=NV.webNew;if(!v||isNative()||v<=APP_VER||!navigator.onLine||ui.fighting||S3.on||ui.form||ui.evForm||updBusy())return false;
  try{if(sessionStorage.getItem('ql-web-try')===String(v))return false;sessionStorage.setItem('ql-web-try',String(v));}catch(e){return false;}
  save();draftKeep();location.reload();return true;}
if(!isNative()){(function(){var at=0;document.addEventListener('visibilitychange',function(){if(document.hidden){at=Date.now();return;}NV.backAt=Date.now();if(at&&Date.now()-at>2000&&state&&!webSwitch()){NV.webAt=0;webCheck();}});
  window.addEventListener('pageshow',function(e){if(e.persisted&&state)webCheck();});setInterval(function(){if(!document.hidden&&state)webCheck();},15*60e3);})();}
/* "New version ready": shown once per version each time the app is opened, never on top of something else.
   live = downloaded, only needs a restart; apk = the Android part changed; web = reload the page */
function updPop(kind,ver,id){if(NV.popped===ver)return;
  /* tapped Update now for this version before and still on the old one: no going round in circles, offer the full install */
  var again=kind==='live'&&localStorage.getItem('ql-upd-try')===String(ver);if(again){kind='apk';id='';}
 clearTimeout(NV.popT);
  if(!state||!state.onb||!!gateView()||s3Quiet('day')||TR.on||SHEET.open||ui.modal||ui.form||ui.evForm||ui.fighting||ui.streakNew&&!STK_SKIP||document.getElementById('lvup')||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'')){NV.popT=setTimeout(function(){updPop(kind,ver,id);},1500);return;}
  NV.popped=ver;if(kind==='apk'&&id)try{localStorage.setItem('ql-apk-asked',id);}catch(e){}var old=document.getElementById('updp');if(old)old.remove();
  var el=document.createElement('div');el.id='updp';el.className='modal';el.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="updt"><div class="updi" aria-hidden="true">'+iaArt('chest-wood',{size:72},ic('chest'))+'</div><h2 id="updt">'+(kind==='apk'&&id?'New Android part ready':'New version ready')+'</h2><p class="muted">'+
    (kind==='apk'?(again?'The quick update to version '+ver+' did not work on this phone. Install it once instead: download it, open the file and tap Install.':id?'There is a new Android part, for example so the rest timer of a workout also beeps with the screen off. Download it, open the file and tap Install. You can also skip this.':'Version '+ver+' needs a quick install over this one. Download it, open the file and tap Install.')+' Your progress is kept.':'Version '+ver+' is here. It takes a second and your progress is kept.')+'</p>'+
    (kind==='apk'?'<a class="btn pri full" data-u="go" href="https://github.com/bodeankapp/Questlog/releases/latest/download/Herobit.apk" target="_blank" rel="noopener">Download</a>':'<button class="btn pri full" type="button" data-u="go">Update now</button>')+'<button class="linkb" type="button" data-u="later">Later</button></div>';
  document.body.appendChild(el);
  el.addEventListener('click',function(e){var b=e.target.closest('[data-u]');e.stopPropagation();if(!b)return;
    if(b.dataset.u==='later'||kind==='apk'){el.remove();return;}
    b.disabled=true;b.textContent='Updating…';save();draftKeep();if(kind==='live')try{localStorage.setItem('ql-upd-try',String(ver));}catch(x){}
    if(kind==='web'){location.reload();return;}
    var U=nPlug('CapacitorUpdater'),fail=function(){/* the download may be gone from the phone: forget it, so the next opening fetches it again */try{localStorage.removeItem('ql-live');localStorage.removeItem('ql-live-id');}catch(x){}el.querySelector('p').textContent='Almost there: close the app and open it again.';b.remove();el.querySelector('[data-u="later"]').textContent='Okay';};
    if(!U||!id)fail();else Promise.resolve(U.set({id:id})).catch(fail);});}
/* A downloaded version takes over when the app goes to the background, and that restarts it. Never while he is writing: as long as a field has the focus or
   holds text that is not saved, the updater waits ('kill' = not before the app is really closed) */
function updBusy(){if(/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))return true;
  return [].some.call(document.querySelectorAll('textarea,input[type=text],input[type=number],input:not([type])'),function(e){return e.value!==e.defaultValue||(JFIELDS[e.id]&&!!e.value.trim());});}
function updHold(){var U=nPlug('CapacitorUpdater'),b;if(!U||!U.setMultiDelay)return;b=updBusy();if(b===NV.hold)return;NV.hold=b;var p=b?U.setMultiDelay({delayConditions:[{kind:'kill',value:''}]}):U.cancelDelay();if(p&&p.catch)p.catch(function(){NV.hold=null;});}
['focusin','input'].forEach(function(n){document.addEventListener(n,updHold);});document.addEventListener('focusout',function(){setTimeout(updHold,400);});
function updNote(s){NV.updMsg=s+' · '+new Date().toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});if(ui.tab==='more'&&ui.sub==='settings')render();}
function updCard(){return isNative()||/^http/.test(location.protocol)?setRow('App version '+APP_VER,NV.updMsg?esc(NV.updMsg):'','<button class="btn sm" data-act="upd-now">Check now</button>'):'';}
document.addEventListener('click',function(e){if(e.target.closest('[data-act="upd-now"]')){updNote('Checking…');updCheck(true);}});
/* after an update took over: say so once */
function liveNote(){if(!isNative()&&!/^http/.test(location.protocol))return;var was=+(localStorage.getItem('ql-ver')||0);try{localStorage.setItem('ql-ver',String(APP_VER));}catch(e){}if(was&&APP_VER>was)setTimeout(function(){toast('Updated to the newest version.');},1800);}
function updBanner(){if(!NV.upd||ui.tab!=='home')return '';return '<a class="updb" href="https://github.com/bodeankapp/Questlog/releases/latest/download/Herobit.apk" target="_blank" rel="noopener"><b>New version ready</b><span class="small">Tap to download version '+NV.upd+', then install it over this one. Your progress is kept.</span></a>';}

/* ---------- timer alarms (Android app) ----------
   A running timer is also scheduled as an exact, alarm-style notification at its end time, so it rings with the
   phone locked or the app closed. Its channel "ql-timer" (alarm sound and volume, vibration, lock screen) is made
   by MainActivity. While the app is open, the last seconds are left to the in-app alarm, so it never rings twice.
   TA.sched remembers per timer the end time it is scheduled for (also across restarts), 'fg' if the app rings it. */
var TA={sched:{},ready:false,busy:false,again:false,perm:false,ch:false,denied:false,FG:2500};
try{TA.sched=JSON.parse(localStorage.getItem('ql-tmal')||'{}')||{};}catch(e){}
function taId(k){var h=0,i;for(i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return 1000000+Math.abs(h)%1000000000;}   /* stable, far from the reminder ids */
function taKeep(){try{localStorage.setItem('ql-tmal',JSON.stringify(TA.sched));}catch(e){}}
function taWant(){var o={},k,r,it;for(k in state.timers){r=state.timers[k];if(!r||!r.end)continue;it=tmItem(k);if(it&&!taDone(k,it))o[k]=r.end;}return o;}
function taDone(k,it){return k.charAt(0)==='q'?isDone(it):!!it.done;}   /* finished early: habits and quests count as done for today */
function taNote(k,e){var it=tmItem(k),n={id:taId(k),title:'\u23F0 '+(it&&it.title||'Timer')+': time\'s up!',body:'Your '+((it&&it.tmin)|0)+'-minute timer is done. Tap to open Herobit.',
  sound:'ql_alarm.wav',autoCancel:true,schedule:{at:new Date(e),allowWhileIdle:true},extra:{ql:'timer',key:k,end:e}};if(TA.ch)n.channelId='ql-timer';return n;}
/* the native notification already rang for this timer (the app was in the background), so the app stays quiet */
function taRang(k,e){return isNative()&&!TA.denied&&TA.sched[k]===e&&(document.hidden||Date.now()-e>1500);}
/* app start: drop timer notifications that no longer belong to a running timer; running ones are scheduled again */
function taStartup(L){return Promise.all([
    L.listChannels().then(function(r){TA.ch=((r&&r.channels)||[]).some(function(c){return c.id==='ql-timer';});},function(){TA.ch=false;}),
    L.getPending().then(function(r){return (r&&r.notifications)||[];},function(){return [];})]).then(function(res){
    var want=taWant(),now=Date.now(),drop=[],keep={},k;
    res[1].forEach(function(n){var x=n.extra||{};if(x.ql==='timer'||n.id>=1000000)drop.push({id:n.id});});
    for(k in TA.sched)if(typeof TA.sched[k]==='number'&&want[k]===TA.sched[k]&&TA.sched[k]<=now)keep[k]=TA.sched[k];   /* rang while the app was closed */
    TA.sched=keep;TA.ready=true;taKeep();
    return drop.length?L.cancel({notifications:drop}).catch(function(){}):null;});}
function taSync(){var L=nPlug('LocalNotifications');if(!L||!state)return;if(TA.busy){TA.again=true;return;}TA.busy=true;
  (TA.ready?Promise.resolve():taStartup(L)).then(function(){var want=taWant(),now=Date.now(),vis=!document.hidden,add=[],del=[],k,e;
    for(k in TA.sched)if(!(k in want)){e=TA.sched[k];if(!vis&&typeof e==='number'&&e<=now)continue;   /* it is ringing in the background: leave it until the app is opened */
      if(e!=='fg')del.push({id:taId(k)});delete TA.sched[k];}
    for(k in want){e=want[k];if(e<=now)continue;   /* ending right now: the app rings it, or it already rang */
      if(vis&&e-now<=TA.FG){if(TA.sched[k]!=='fg'){if(TA.sched[k])del.push({id:taId(k)});TA.sched[k]='fg';}}
      else if(TA.sched[k]!==e){add.push(taNote(k,e));TA.sched[k]=e;}}
    taKeep();if(add.length&&!TA.perm){TA.perm=true;taPerm(L);}
    return (del.length?L.cancel({notifications:del}).catch(function(){}):Promise.resolve()).then(function(){if(add.length)return L.schedule({notifications:add}).catch(function(){});});
  }).catch(function(){}).then(function(){TA.busy=false;if(TA.again){TA.again=false;taSync();}});}
/* first timer of a session: notification permission, then exact alarms (Android 12+); if those are off, ask once */
function taPerm(L){L.checkPermissions().then(function(p){if(p&&p.display&&p.display!=='granted')return L.requestPermissions().then(function(q){TA.denied=!(q&&q.display==='granted');});}).catch(function(){})
  .then(function(){return L.checkExactNotificationSetting();}).then(function(r){if(!r||r.exact_alarm!=='denied'||localStorage.getItem('ql-exact-ask'))return;
    try{localStorage.setItem('ql-exact-ask','1');}catch(e){}
    if(!window.confirm('Timers can ring a few minutes late while the phone sleeps. To ring right on time, allow "Alarms & reminders" for Herobit. Open that setting now?'))return;
    return L.changeExactNotificationSetting().then(function(s){if(s&&s.exact_alarm==='granted'){for(var k in TA.sched)if(typeof TA.sched[k]==='number')delete TA.sched[k];taSync();}});}).catch(function(){});}
setInterval(function(){if(!state||document.hidden||!isNative())return;var now=Date.now(),k;for(k in TA.sched)if(typeof TA.sched[k]==='number'&&TA.sched[k]-now<=TA.FG&&TA.sched[k]>now){taSync();return;}},500);
document.addEventListener('visibilitychange',function(){if(document.hidden&&state&&isNative())taSync();});   /* leaving the app: the last seconds ring natively again */

/* ---------- full screen in the Android app ---------- */
/* The notification bar is hidden (MainActivity); the page fills the screen, so it keeps its content clear of the
   camera cutout and the navigation bar using the sizes the app reports. */
function barsSync(){var B=nPlug('AppBars');if(!B)return;B.get().then(function(r){var s=document.documentElement.style;
  ['top','bottom','left','right'].forEach(function(k){s.setProperty('--nat-'+k,Math.max(0,Math.round(+r[k]||0))+'px');});}).catch(function(){});}
function barsStyle(light){var B=nPlug('AppBars');if(B)B.style({light:!!light}).catch(function(){});}
var barsT=0;window.addEventListener('resize',function(){clearTimeout(barsT);barsT=setTimeout(barsSync,150);});
if(isNative()){barsSync();setTimeout(barsSync,600);setTimeout(barsSync,2000);}

/* ---------- after every change ---------- */
function nativeAfter(){try{snapTake();}catch(e){}if(!isNative())return;try{remPlan();}catch(e){}try{widgetPush();}catch(e){}try{taSync();}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;
  if(a==='rem-off')remSet(false);else if(a==='snap-ask'){ui.snapAsk=+b.dataset.id;render();}else if(a==='snap-no'){ui.snapAsk=null;render();}else if(a==='snap-yes')snapRestore(+b.dataset.id);});
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.dataset.form!=='rem')return;e.preventDefault();remSet(true,f.elements.time.value||'19:00');},true);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&state){NV.lastRem='';NV.lastWidget='';if(typeof widgetTicks==='function')widgetTicks();nativeAfter();updCheck();barsSync();}});
