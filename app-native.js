/* Life Questlog: features of the Android app (and automatic backups everywhere). Loaded after app-share.js.
   - Daily reminder at a time you choose (Android app): today's reminder only fires if habits are still open.
   - Home-screen widget data (Android app): level, streak, today's habits; the widget itself is native code.
   - Automatic backups: one compressed copy per day on the device, the last 7 kept, restorable from Settings;
     the Android app also writes a readable copy per weekday to Documents/Life Questlog on the phone.
   - Update check for testers (Android app): shows a banner when a newer test build is published. */
'use strict';
var APP_VER=(function(){var s=document.querySelector('script[src*="app-boot.js"]'),m=s&&/[?&]v=(\d+)/.exec(s.getAttribute('src'));return m?+m[1]:0;})();
var NV={upd:null,lastWidget:'',lastRem:'',snapDay:''};

/* ---------- daily reminder ---------- */
function remCfg(){return state.rem||(state.rem={on:false,time:'19:00'});}
var REM_IDS=[101,102,103,104,105,106,107,108];
/* Today's reminder (only while habits are still open) plus one for each of the next 7 days, so reminders keep
   coming if the app is not opened for a few days. Everything is rescheduled whenever progress changes. */
function remPlan(){var L=nPlug('LocalNotifications');if(!L)return;var r=remCfg(),t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),left=hs.filter(function(i){return !i.done;}).length,best=0;
  state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var key=[r.on,r.time,t,left,best].join('|');if(key===NV.lastRem)return;NV.lastRem=key;
  L.cancel({notifications:REM_IDS.map(function(id){return {id:id};})}).catch(function(){}).then(function(){if(!r.on)return;
    var hm=r.time.split(':'),now=new Date(),list=[],k,at=function(add){return new Date(now.getFullYear(),now.getMonth(),now.getDate()+add,+hm[0]||0,+hm[1]||0);};
    if(left&&at(0)>now)list.push({id:101,title:left===1?'One habit left today':left+' habits left today',body:best>=2?'Keep your '+best+'-day streak going. One small win is enough.':'One small win is enough to keep going.',schedule:{at:at(0),allowWhileIdle:true}});
    for(k=1;k<=7;k++)list.push({id:101+k,title:'Your habits are waiting',body:'Open Life Questlog and tick off what you did today.',schedule:{at:at(k),allowWhileIdle:true}});
    return L.schedule({notifications:list});}).catch(function(){});}
function remSet(on,time){var L=nPlug('LocalNotifications'),r=remCfg();r.time=time||r.time;
  if(!on){r.on=false;NV.lastRem='';save();remPlan();render();return;}
  if(!L){toast('Reminders work in the Android app.');return;}
  L.requestPermissions().then(function(p){if(p&&p.display==='granted'){r.on=true;NV.lastRem='';save();remPlan();toast('Daily reminder set for '+r.time+'.');}else{r.on=false;save();toast('Allow notifications for Life Questlog in your phone settings to get reminders.');}render();},function(){toast('Could not set the reminder.');});}
function remCard(){var r=remCfg(),nat=!!nPlug('LocalNotifications');
  return '<div class="card" style="margin-top:12px"><span class="cap">Daily reminder</span>'+(nat?
   '<p class="small muted" style="margin:4px 0 10px">One reminder a day, only if habits are still open. Turn it off any time.</p><form data-form="rem" class="row" style="flex-wrap:wrap;gap:8px"><input type="time" name="time" value="'+esc(r.time)+'" style="width:118px;flex:0 0 auto"><button class="btn sm pri" type="submit">'+(r.on?'Save time':'Turn on')+'</button>'+(r.on?'<button class="btn sm" type="button" data-act="rem-off">Turn off</button>':'')+'</form>'+(r.on?'<p class="small" style="margin:8px 0 0">On, at '+esc(r.time)+'.</p>':'')
   :'<p class="small muted" style="margin:4px 0 0">Reminders work in the Android app. Get it from the test build link you were sent.</p>')+'</div>';}

/* ---------- home-screen widget data ---------- */
function widgetPush(){var W=nPlug('WidgetBridge');if(!W)return;var t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),best=0;
  state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var d={name:state.name||'Hero',lv:lvl(),streak:best,done:hs.filter(function(i){return i.done;}).length,total:hs.length,next:hs.filter(function(i){return !i.done;}).slice(0,3).map(function(i){return i.title;}),day:t},s=JSON.stringify(d);
  if(s===NV.lastWidget)return;NV.lastWidget=s;W.update({json:s}).catch(function(){});}

/* ---------- automatic backups ---------- */
function snapList(){try{return JSON.parse(localStorage.getItem('ql-snaps')||'[]');}catch(e){return [];}}
function snapTake(){var t=today();if(NV.snapDay===t||clFreshState(state))return;var l=snapList();if(l.length&&l[0].d===t){NV.snapDay=t;return;}NV.snapDay=t;
  clPack(state).then(function(p){var c=snapList().filter(function(s){return s.d!==t;});c.unshift({d:t,lv:lvl(),done:+state.totalCompleted||0,p:p});c=c.slice(0,7);
    try{localStorage.setItem('ql-snaps',JSON.stringify(c));}catch(e){try{localStorage.setItem('ql-snaps',JSON.stringify(c.slice(0,3)));}catch(e2){}}});
  if(docsOk()){var FS=nPlug('Filesystem'),wd=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()],data=JSON.stringify(state),
      put=function(name){return FS.writeFile({path:'Life Questlog/'+name+'.json',data:data,directory:'DOCUMENTS',encoding:'utf8',recursive:true});};
    /* after a reinstall Android no longer lets the app overwrite its old files, so it writes new names instead */
    put('backup-'+wd).catch(function(){var id=localStorage.getItem('ql-bkid');if(!id){id=Math.random().toString(36).slice(2,6);try{localStorage.setItem('ql-bkid',id);}catch(e){}}return put('backup-'+wd+'-'+id);}).catch(function(){});}}
/* Documents copies only on Android 11 and newer: older versions would ask for storage permission */
function docsOk(){var m=/Android (\d+)/.exec(navigator.userAgent||'');return !!(nPlug('Filesystem')&&m&&+m[1]>=11);}
function snapRestore(i){var s=snapList()[i];if(!s)return;clUnpack(s.p).then(function(o){if(!o||!Array.isArray(o.quests)){toast('That backup could not be read.');return;}state=normalize(o);state.updatedAt=Date.now();ui.seenLv=lvl();ui.snapAsk=null;save();applyTheme();render();toast('Restored your progress from '+dayLabel(s.d,true)+'.');});}
function snapCard(){var l=snapList();if(!l.length)return '';
  return '<div class="card" style="margin-top:12px"><span class="cap">Automatic backups</span><p class="small muted" style="margin:4px 0 8px">One copy a day on this device, the last 7 days.'+(docsOk()?' A readable copy is also saved per weekday in Documents › Life Questlog on your phone.':'')+'</p><div class="stack">'+
   l.map(function(s,i){return '<div class="row sp"><span class="small">'+dayLabel(s.d,true)+' · level '+s.lv+' · '+s.done+' done</span>'+(ui.snapAsk===i?'<span class="row"><button class="btn sm dng" data-act="snap-yes" data-id="'+i+'">Replace my progress</button><button class="btn sm" data-act="snap-no">Cancel</button></span>':'<button class="btn sm" data-act="snap-ask" data-id="'+i+'">Restore</button>')+'</div>';}).join('')+'</div></div>';}

/* ---------- updates in the Android app ----------
   Content (all the app's own files) updates itself: a newer version is downloaded in the background and takes
   over when the app is next in the background or restarted. When the Android part changes (its fingerprint in the
   release differs from the installed APK's), the app shows "New version ready" to install the new APK instead. */
function nativeId(){var B=nPlug('AppBars');try{return B.info().then(function(r){var m=/-n([0-9a-f]+)$/.exec(r&&r.versionName||'');return m?m[1]:'';},function(){return '';});}catch(e){return Promise.resolve('');}}
function liveReady(){var U=nPlug('CapacitorUpdater');if(U)U.notifyAppReady().catch(function(){});}
function updCheck(force){if(!isNative()||!navigator.onLine)return;var last=+(localStorage.getItem('ql-updchk')||0);if(!force&&Date.now()-last<10*60e3)return;
  try{localStorage.setItem('ql-updchk',String(Date.now()));}catch(e){}
  Promise.all([fetch('https://api.github.com/repos/bodeankapp/Questlog/releases/tags/apk-latest').then(function(r){return r.ok?r.json():null;}),nativeId()]).then(function(res){var j=res[0],mine=res[1];if(!j)return;
    var body=j.body||'',wm=/app version v(\d+)/.exec(body),nm=/native version n([0-9a-f]+)/.exec(body),web=wm?+wm[1]:0;
    if(nm&&mine&&nm[1]!==mine){NV.upd=web||1;render();return;}   /* the Android part changed: a new APK is needed */
    if(!mine){if(web>APP_VER){NV.upd=web;render();}return;}     /* an APK from before automatic updates */
    var U=nPlug('CapacitorUpdater'),a=(j.assets||[]).filter(function(x){return x.name==='web.zip';})[0],sha=/web sha256 ([0-9a-f]{64})/.exec(body);
    if(web<=APP_VER){updNote('Up to date');return;}
    if(!U||!a||!sha){updNote('Version '+web+' is out, but it can\'t be downloaded automatically');return;}
    var stamp=String(a.updated_at||a.id);if(localStorage.getItem('ql-live')===stamp){updNote('Version '+web+' is ready. It switches over when you leave and reopen the app');return;}
    updNote('Downloading version '+web+'…');
    U.download({url:a.browser_download_url,version:'1.'+web+'.'+stamp.replace(/\D/g,''),checksum:sha[1]}).then(function(b){return U.next({id:b.id});})
      .then(function(){try{localStorage.setItem('ql-live',stamp);}catch(e){}updNote('Version '+web+' is ready. It switches over when you leave and reopen the app');})
      .catch(function(e){updNote('Download failed: '+String(e&&e.message||e).slice(0,120));});
  }).catch(function(){updNote('Could not reach the update server');});}
function updNote(s){NV.updMsg=s+' · '+new Date().toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});if(ui.tab==='more'&&ui.sub==='settings')render();}
function updCard(){if(!isNative())return '';return '<div class="card" style="margin-top:12px"><span class="cap">App updates</span><p class="small" style="margin:6px 0 8px">Version '+APP_VER+(NV.updMsg?' · '+esc(NV.updMsg):'')+'</p><button class="btn sm" data-act="upd-now">Check now</button></div>';}
document.addEventListener('click',function(e){if(e.target.closest('[data-act="upd-now"]')){updNote('Checking…');updCheck(true);}});
/* after an update took over: say so once */
function liveNote(){if(!isNative())return;var was=+(localStorage.getItem('ql-ver')||0);try{localStorage.setItem('ql-ver',String(APP_VER));}catch(e){}if(was&&APP_VER>was)setTimeout(function(){toast('Updated to the newest version.');},1800);}
function updBanner(){if(!NV.upd||ui.tab!=='home')return '';return '<a class="updb" href="https://github.com/bodeankapp/Questlog/releases/latest/download/LifeQuestlog.apk" target="_blank" rel="noopener"><b>New version ready</b><span class="small">Tap to download version '+NV.upd+', then install it over this one. Your progress is kept.</span></a>';}

/* ---------- full screen in the Android app ---------- */
/* The notification bar is hidden (MainActivity); the page fills the screen, so it keeps its content clear of the
   camera cutout and the navigation bar using the sizes the app reports. */
function barsSync(){var B=nPlug('AppBars');if(!B)return;B.get().then(function(r){var s=document.documentElement.style;
  ['top','bottom','left','right'].forEach(function(k){s.setProperty('--nat-'+k,Math.max(0,Math.round(+r[k]||0))+'px');});}).catch(function(){});}
function barsStyle(light){var B=nPlug('AppBars');if(B)B.style({light:!!light}).catch(function(){});}
var barsT=0;window.addEventListener('resize',function(){clearTimeout(barsT);barsT=setTimeout(barsSync,150);});
if(isNative()){barsSync();setTimeout(barsSync,600);setTimeout(barsSync,2000);}

/* ---------- after every change ---------- */
function nativeAfter(){try{snapTake();}catch(e){}if(!isNative())return;try{remPlan();}catch(e){}try{widgetPush();}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;
  if(a==='rem-off')remSet(false);else if(a==='snap-ask'){ui.snapAsk=+b.dataset.id;render();}else if(a==='snap-no'){ui.snapAsk=null;render();}else if(a==='snap-yes')snapRestore(+b.dataset.id);});
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.dataset.form!=='rem')return;e.preventDefault();remSet(true,f.elements.time.value||'19:00');},true);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&state){NV.lastRem='';NV.lastWidget='';nativeAfter();updCheck();barsSync();}});
