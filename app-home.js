/* Herobit: Home: habits, goals, calendars, status updates, freezes, timers, notepad, calendar files. Part 3 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- views ---------- */
function quoteBy(q){return '— '+esc(q.by)+(q.from?', '+esc(q.from):'');}
function quoteHtml(q,withBtn,small){var w=q.text.trim().split(' '),last=w.pop();
  var on=state.savedQuotes.indexOf(q.id)>=0;
  return '<div class="quote'+(q.text.length>95?' long':'')+(small?' qsm':'')+'" style="position:relative">'+(withBtn&&q.id?'<button class="save qfav" data-act="saveq" data-id="'+q.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Remove from favourites':'Add to favourites')+'">'+(on?'★':'☆')+'</button>':'')+'<p>'+esc(w.join(' '))+' <em>'+esc(last)+'</em></p><span class="tag">'+quoteBy(q)+'</span>'+'</div>';}
function heroSvg(){var g={};SLOTS.forEach(function(s){var r=state.equipped[s];g[s]=r?((r.mythic||r.rarity==='mythic')?'legendary':r.rarity):null;});return HERO.render({tier:HERO.tierForLevel(lvl()),equipped:g,glow:true}).replace(/, equipped: [^"]*/,', equipped: '+SLOTS.filter(function(s){return g[s];}).map(function(s){var r=state.equipped[s];return s+' '+rlabel(r.mythic?'mythic':r.rarity).toLowerCase();}).join(', '));} /* the drawing knows ids, the label says the names he knows */
function fzChip(q){if(q.kind!=='daily'||!q.fz||!q.fz.length)return '';var t=today(),z=q.fz.filter(function(x){return x.t>=t;}).sort(function(a,b){return a.f<b.f?-1:1;})[0];if(!z)return '';return z.f<=t?'<span class="stp s-wait">Frozen until '+dayLabel(z.t)+'</span>':'<span class="stp s-todo">Freeze from '+dayLabel(z.f)+'</span>';}
function freezeModal(m){var q=byId(m.id);if(!q)return '<div class="cap">Freeze</div><button class="btn full" data-act="close">Close</button>';var t=today(),e=FEAT.addDays(t,13);
  var ws=(q.fz||[]).map(function(z,i){return {z:z,i:i};}).filter(function(o){return o.z.t>=t;}).map(function(o){return '<li class="row sp"><span class="small">'+dayLabel(o.z.f)+' to '+dayLabel(o.z.t)+(o.z.f<=t?' <b>(active)</b>':'')+'</span><button class="btn sm" data-act="fz-end" data-id="'+q.id+'" data-i="'+o.i+'">'+(o.z.f<=t?'Unfreeze now':'Remove')+'</button></li>';}).join('');
  return '<div class="cap">Freeze habit</div><div class="disp" style="font-size:18px;margin:4px 0 2px">'+esc(q.title)+'</div><p class="small muted" style="margin:4px 0 10px">While frozen this habit is not due. It keeps your streak and does not count against perfect days.</p>'+
   '<form data-form="fz" data-id="'+q.id+'" style="margin-top:10px"><label class="f"><span class="cap">How many days?</span><input type="number" id="fz-days" name="days" min="1" max="365" inputmode="numeric" value="14" required></label>'+
   '<div class="stcs" style="margin:8px 0 10px">'+[[3,'3 days'],[7,'1 week'],[14,'2 weeks'],[21,'3 weeks'],[28,'4 weeks']].map(function(c){return '<button class="chip" type="button" data-act="fz-quick" data-n="'+c[0]+'">'+c[1]+'</button>';}).join('')+'</div>'+
   '<div class="row" style="gap:10px"><label class="f" style="flex:1"><span class="cap">From</span><input type="date" id="fz-from" name="from" value="'+t+'" required></label><label class="f" style="flex:1"><span class="cap">Until (including)</span><input type="date" id="fz-to" name="to" value="'+e+'" required></label></div>'+
   '<button class="btn pri full" type="submit" style="margin-top:10px">Freeze</button></form>'+(ws?'<div class="cap" style="margin-top:16px">Planned freezes</div><ul class="stt" style="max-height:none">'+ws+'</ul>':'')+
   '<button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
function recCard(q){var d=isDone(q),st=liveStreak(q),off=!dueToday(q);
  return '<div class="stack"><article class="q'+(d?' done':'')+(off?' off':'')+'"><button class="check"'+(off?' disabled':'')+(lockOn(q)?' aria-disabled="true"':'')+' data-act="toggle" data-id="'+q.id+'" aria-pressed="'+d+'" aria-label="Mark done: '+esc(q.title)+'">'+ic('check')+'</button>'+
   '<div>'+(q.anchor?'<div class="anc">'+esc(q.anchor)+' →</div>':'')+'<div class="qt">'+esc(q.title)+'</div><div class="qm"><span>'+statChips(q)+'</span>'+(advOf(q)?advMark():'')+foeTag(q)+'<span>+'+fxs(tickXp(q))+' XP</span>'+(q.kind==='daily'?'<span class="num">+'+(isDone(q)?q.lastSh|0:habSh(q))+' '+gemSvg(0,14)+'<span class="sr">basic shards</span></span>':'')+lockChip(q,true)+(q.time&&q.kind==='daily'?timeChip(q.time):'')+dayChip(q)+fzChip(q)+(off&&!frozenNow(q)?'<span>Not today</span>':'')+(st>=2?'<span>'+st+'-'+PER[q.kind]+' streak</span>':'')+'</div>'+timerHtml('q',q)+'</div>'+
   '<button class="more" data-act="menu" data-id="'+q.id+'" aria-label="Options">⋯</button></article>'+menuHtml(q)+lockBox(q)+'</div>';}
function menuHtml(q){if(q.aq)return advMenu(q);if(ui.menuId!==q.id)return '';
  if(ui.confirmId===q.id)return '<div class="row" style="padding:6px 2px"><span class="small muted">Delete this '+kNoun(q.kind)+'?</span><button class="btn sm dng" data-act="del" data-id="'+q.id+'">Delete</button><button class="btn sm" data-act="keep">Keep</button></div>';
  var ag=q.kind==='daily'?habitAge(q):null,ageH=ag?'<p class="small muted hage">Running <b>'+ag.days+'</b> day'+(ag.days===1?'':'s')+' · done '+ag.done+' time'+(ag.done===1?'':'s')+'. New habits take about '+HABIT_DAYS+' days on average to feel automatic.</p>':'';
  if(ag&&ui.masterAsk===q.id)return ageH+'<div class="row" style="padding:6px 2px;flex-wrap:wrap"><span class="small">Mark as automatic and retire it? You get <b>+'+fxs(potPeek(masterXp(q,ag),true))+' XP</b>.</span><button class="btn sm pri" data-act="master" data-id="'+q.id+'">Retire it</button><button class="btn sm" data-act="master-no">Keep it</button></div>';
  return ageH+'<div class="row" style="padding:6px 2px;flex-wrap:wrap"><button class="btn sm" data-act="edit" data-id="'+q.id+'">Edit</button>'+(ag&&ag.days>=MASTER_MIN?'<button class="btn sm" data-act="master-ask" data-id="'+q.id+'">It\'s automatic</button>':'')+(q.kind==='daily'?(frozenNow(q)?'<button class="btn sm pri" data-act="unfreeze" data-id="'+q.id+'">Unfreeze</button>':'<button class="btn sm" data-act="freeze" data-id="'+q.id+'">'+(q.fz&&q.fz.some(function(z){return z.f>today();})?'Freeze…':'Freeze')+'</button>'):'')+'<button class="btn sm dng" data-act="ask-del" data-id="'+q.id+'">Delete</button></div>';}
function dueChip(q){if(!q.due)return '';var d=new Date(q.due+'T00:00:00'),t=new Date(),n=Math.round((d-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);if(isNaN(n))return '';
  return n<0?'<span class="late">'+(-n)+'d overdue</span>':n===0?'<span>due today</span>':'<span>'+n+'d left</span>';}
var STAT_K={todo:'Not started',doing:'In progress',wait:'Waiting for reply',block:'Blocked'};
function cleanUps(a){return (Array.isArray(a)?a:[]).filter(function(u){return u&&+u.ts;}).map(function(u){return {ts:+u.ts,st:STAT_K[u.st]?u.st:'',txt:String(u.txt||'').slice(0,400)};}).slice(-40);}
function stTarget(m){if(m.pid){var pj=pjById(m.pid);if(!pj)return null;if(m.tid){var tt=pj.tasks.filter(function(x){return x.id===m.tid;})[0];return tt?{o:tt,q:pj,name:tt.title}:null;}return {o:pj,q:pj,name:pj.title};}
  var q=byId(m.qid);if(!q)return null;if(m.sid){var s=q.subs.filter(function(x){return x.id===m.sid;})[0];return s?{o:s,q:q,name:s.title}:null;}return {o:q,q:q,name:q.title};}
function stPill(o){return o.st?'<span class="stp s-'+o.st+'">'+STAT_K[o.st]+'</span>':'';}
function stLast(o){var u=o.ups&&o.ups.length?o.ups[o.ups.length-1]:null;return u&&u.txt?'<div class="small muted stl">'+esc(u.txt)+' <span>· '+fmtWhen(u.ts)+'</span></div>':'';}
function fmtWhen(ts){var d=new Date(ts),n=new Date(),dd=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5),t=d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});return (dd===0?'Today':dd===1?'Yesterday':d.toLocaleDateString(undefined,{day:'numeric',month:'short'}))+' '+t;}
function statusModal(m){var T=stTarget(m);if(!T)return '<div class="cap">Status</div><p class="small muted">This item no longer exists.</p><button class="btn full" data-act="close">Close</button>';
  var o=T.o,cur=o.st||'',chips=Object.keys(STAT_K).map(function(k){return '<label class="chip stc s-'+k+'"><input type="radio" name="st" value="'+k+'"'+(cur===k?' checked':'')+'><span>'+STAT_K[k]+'</span></label>';}).join('');
  var tl=(o.ups||[]).slice().reverse().map(function(u){return '<li><div class="small muted">'+fmtWhen(u.ts)+(u.st?' · '+STAT_K[u.st]:'')+'</div>'+(u.txt?'<div>'+esc(u.txt)+'</div>':'')+'</li>';}).join('');
  return '<div class="cap">'+(m.tid?'Task status':m.sid?'Step status':'Project status')+'</div><div class="disp" style="font-size:18px;margin:4px 0 2px">'+esc(T.name)+'</div>'+((m.sid||m.tid)?'<div class="small muted">In '+esc(T.q.title)+'</div>':'')+
   '<form data-form="stup" data-qid="'+(m.qid||'')+'" data-sid="'+(m.sid||'')+'" data-pid="'+(m.pid||'')+'" data-tid="'+(m.tid||'')+'" style="margin-top:10px"><div class="stcs" role="radiogroup" aria-label="Status">'+chips+'</div>'+
   '<textarea name="txt" id="st-txt" rows="3" maxlength="400" placeholder="What happened? e.g. Emailed them to renegotiate the terms" style="margin-top:10px;width:100%"></textarea>'+
   '<div class="row" style="gap:8px;margin-top:8px"><button class="btn pri" type="submit" style="flex:1">Save update</button>'+(cur?'<button class="btn ghost" type="button" data-act="st-clear" data-id="'+(m.qid||'')+'" data-sid="'+(m.sid||'')+'" data-pid="'+(m.pid||'')+'" data-tid="'+(m.tid||'')+'">Clear status</button>':'')+'</div></form>'+
   '<div class="cap" style="margin-top:16px">History</div>'+(tl?'<ul class="stt">'+tl+'</ul>':'<p class="small muted" style="margin:6px 0 0">No updates yet.</p>')+
   '<button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
/* A quest: closed it shows the title, how far it is and the one next step to tick; a tap on the title opens all steps and the rest. */
function qcTick(act,q,s,txt,xtra){return '<label class="qc-n"><input type="checkbox" class="qc-i" data-act="'+act+'" data-id="'+q.id+'" data-sid="'+s.id+'"'+(s.done?' checked':'')+'><span class="check" aria-pressed="'+!!s.done+'">'+ic('check')+'</span><span class="qc-nt">'+txt+'</span>'+(xtra||'')+'</label>';}
function questCard(q){var key='q:'+q.id,open=!!(ui.open&&ui.open[key]),tot=q.subs.length,dn=q.subs.filter(function(s){return s.done;}).length,ready=dn===tot,lk=lockOn(q),xp='+'+fxs(potPeek(unit(q),BIG[q.kind]))+' XP',
    nx=q.subs.filter(function(s){return !s.done;})[0],hop=ui.qHop===q.id,run=state.timers['q'+q.id];if(hop)ui.qHop=null;
  var meta=(tot?'<span class="num">'+dn+' of '+tot+(tot===1?' step':' steps')+'</span>':'')+dueChip(q)+(lk?'<span class="lockc">Locked \u00b7 '+esc(lockInfo(q).chip)+'</span>':'')+stPill(q),
    main=lk?'':!tot?'<button class="qc-n" data-act="claim" data-id="'+q.id+'"><span class="check" aria-pressed="false">'+ic('check')+'</span><span class="qc-nt">Mark as done</span><b class="qc-x num">'+xp+'</b></button>':
      ready?'<button class="btn pri full qc-c" data-act="claim" data-id="'+q.id+'">Claim '+xp+'</button>':
      open?'':qcTick('sub',q,nx,esc(nx.title)+(nx.st?' '+stPill(nx):''));
  var body=open?(tot?'<ul class="qc-l">'+q.subs.map(function(s){return '<li class="qc-s'+(s.done?' done':'')+'">'+qcTick('sub',q,s,esc(s.title))+'<button class="x stb" data-act="status" data-id="'+q.id+'" data-sid="'+s.id+'" aria-label="Status update for this step">\u270e</button><button class="x" data-act="del-sub" data-id="'+q.id+'" data-sid="'+s.id+'" aria-label="Remove step">\u00d7</button>'+((s.st||(s.ups&&s.ups.length))?'<div class="stx">'+stPill(s)+stLast(s)+'</div>':'')+'</li>';}).join('')+'</ul>':'')+
     '<form class="row" data-form="addsub" data-qid="'+q.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Add a step" aria-label="Add a step"><button class="btn" type="submit">Add</button></form>':'',
    foot=open?'<div class="qm qc-f"><span>'+statChips(q)+'</span>'+(tot&&!ready?'<span class="num">'+xp+' when it is done</span>':'')+lockChip(q,true)+'</div>'+timerHtml('q',q)+lockBox(q)+stLast(q)+
     (ui.confirmId===q.id?'<div class="qc-a"><span class="small muted">Delete this quest?</span><button class="linkb qc-del" data-act="del" data-id="'+q.id+'">Delete</button><button class="linkb" data-act="keep">Keep</button></div>':
      '<div class="qc-a"><button class="linkb" data-act="status" data-id="'+q.id+'" data-sid="">Status update'+(q.ups&&q.ups.length?' \u00b7 '+q.ups.length:'')+'</button><button class="linkb" data-act="edit" data-id="'+q.id+'">Edit</button><button class="linkb qc-del" data-act="ask-del" data-id="'+q.id+'">Delete</button></div>'):(run?timerHtml('q',q):'');
  return '<article class="q big qc'+(open?' open':'')+(hop?' hop':'')+'"><button class="qc-h" data-act="fold" data-id="'+key+'" aria-expanded="'+open+'"><span class="qc-t">'+esc(q.title)+'</span><span class="qc-ch">'+ic('chev')+'</span></button>'+
   (tot?'<div class="bar"><i style="width:'+(dn/tot*100)+'%"></i></div>':'')+(meta?'<div class="qm qc-m">'+meta+'</div>':'')+(ready&&tot?body+main:main+body)+foot+'</article>';}

function timeChip(t){return t?'<span class="tchip">'+esc(t)+'</span>':'';}
function cmpTime(a,b){var x=a.time||'99:99',y=b.time||'99:99';return x<y?-1:x>y?1:0;}
function dayLabel(d,long){return new Date(d+'T12:00:00').toLocaleDateString(undefined,long?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'});}
/* the player's own events plus the cached Google Calendar events of that day (app-gcal.js), merged and sorted */
function evsOn(d){return state.events.filter(function(e){return e.date===d;}).concat(gcalFor(d)).sort(cmpTime);}
function hasEv(d){return state.events.some(function(e){return e.date===d;})||gcalFor(d).length>0;}
function agenda(d){var out=[];
  if(d===today())state.quests.forEach(function(q){if(q.kind==='daily'&&dueToday(q))out.push({t:'h',time:q.time||'',q:q,done:isDone(q),title:q.title});});
  evsOn(d).forEach(function(e){out.push({t:'e',time:e.time||'',e:e,done:e.done,title:e.title});});
  var timed=out.filter(function(i){return i.time;}).sort(cmpTime),any=out.filter(function(i){return !i.time;});
  return {timed:timed,any:any,all:undoneFirst(timed.concat(any),function(i){return i.done;}),done:out.filter(function(i){return i.done;}).length,total:out.length};}
function shTag(o,kind){kind=kind||'Event';var nw=function(t){return '<span style="white-space:nowrap">'+t+'</span>';};return nw('+'+(o.done&&o.sh?o.sh:shFor(o,kind))+' shards')+' · '+nw('+'+fxs(o.done&&o.gxp?o.gxp:xpFor(o,kind))+' XP')+' · '+nw('+'+(o.done&&o.gold?o.gold:taskGold(shFor(o,kind)))+' gold');}
/* ---------- timers on habits, quests, events and tasks ---------- */
var TMS={au:null,urls:null,alarmT:0};
function wavUrl(samples,rate){var n=samples.length,b=new ArrayBuffer(44+n*2),v=new DataView(b),i;function w(o,t){for(var j=0;j<t.length;j++)v.setUint8(o+j,t.charCodeAt(j));}
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(i=0;i<n;i++)v.setInt16(44+i*2,samples[i],true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}));}
function tmUrls(){if(TMS.urls)return TMS.urls;var r=8000,q=[],i;for(i=0;i<r*2;i++)q.push(i%2?1:-1);   /* near silent, keeps the page awake while a timer runs */
  var R=22050,a=[],beep=function(ms){var m=Math.round(R*ms/1000),j;for(j=0;j<m;j++){var env=Math.min(1,j/200,(m-j)/200);a.push(Math.round(Math.sin(2*Math.PI*880*j/R)*20000*env));}},gap=function(ms){var m=Math.round(R*ms/1000);while(m-->0)a.push(0);};
  beep(220);gap(120);beep(220);gap(120);beep(220);gap(120);beep(500);gap(900);
  TMS.urls={keep:wavUrl(q,r),alarm:wavUrl(a,R)};return TMS.urls;}
function tmAudio(){if(!TMS.au){TMS.au=new Audio();TMS.au.loop=true;TMS.au.addEventListener('timeupdate',tmCheck);}return TMS.au;}
function tmRunKeys(){var o=[],k;for(k in state.timers)if(state.timers[k]&&state.timers[k].end)o.push(k);return o;}
/* the silent sound keeps a browser tab awake, but it also takes the speaker: Android then turns other music down. In the app the phone's own alarm rings, so no sound is needed */
function tmSilent(){return typeof isNative==='function'&&isNative()&&!!nPlug('LocalNotifications')&&!TA.denied;}
function tmKeepAlive(){var run=tmRunKeys().length&&!tmSilent(),au=TMS.au;
  if(run&&!ui.timerAlert.length){au=tmAudio();var u=tmUrls().keep;if(au.dataset.k!=='keep'){au.src=u;au.dataset.k='keep';}au.volume=1;var p=au.play();if(p&&p.catch)p.catch(function(){});tmMedia();}
  else if(au&&au.dataset.k==='keep'){au.pause();au.removeAttribute('src');au.dataset.k='';if('mediaSession' in navigator){try{navigator.mediaSession.metadata=null;}catch(x){}}}}
function tmMedia(){if(!('mediaSession' in navigator))return;var k=tmRunKeys()[0],it=k&&tmItem(k);try{navigator.mediaSession.metadata=new MediaMetadata({title:it?it.title:'Timer',artist:'Herobit timer'});
  navigator.mediaSession.setActionHandler('pause',function(){tmRunKeys().forEach(function(x){tmPause(x);});tmKeepAlive();commit();});navigator.mediaSession.setActionHandler('play',function(){});}catch(x){}}
function tmVal(f){var v=f.elements.tmin?Math.round(+f.elements.tmin.value):0;return v>=1?Math.min(600,v):0;}
function tmItem(key){var t=key.charAt(0),id=key.slice(1);return t==='q'?byId(id):t==='e'?evById(id):state.tasks.filter(function(x){return x.id===id;})[0];}
function tmTotal(key){var it=tmItem(key);return it?(it.tmin|0)*60000:0;}
function tmLeft(key){var r=state.timers[key],tot=tmTotal(key);if(!r)return tot;return r.end?Math.max(0,r.end-Date.now()):(r.left!=null?r.left:tot);}
function tmFmt(ms){var s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60,z=function(n){return n<10?'0'+n:''+n;};return h?h+':'+z(m)+':'+z(c):m+':'+z(c);}
function tmStart(key){var it=tmItem(key);if(!it||!it.tmin)return;var r=state.timers[key],left=r&&r.left!=null?r.left:tmTotal(key);if(left<=0)left=tmTotal(key);
  state.timers[key]={end:Date.now()+left,left:null};
  try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission();}catch(x){}
  tmUrls();if(!tmSilent())tmAudio().dataset.k='';tmKeepAlive();}
function tmPause(key){var r=state.timers[key];if(r&&r.end){state.timers[key]={end:0,left:Math.max(1000,r.end-Date.now())};}}
function tmStopAlarm(){if(TMS.alarmT){clearTimeout(TMS.alarmT);TMS.alarmT=0;}var au=TMS.au;if(au&&au.dataset.k==='alarm'){au.pause();au.removeAttribute('src');au.dataset.k='';}}
function tmFire(key){var it=tmItem(key),r0=state.timers[key],quiet=!!(r0&&typeof taRang==='function'&&taRang(key,r0.end));delete state.timers[key];if(!it)return;if(it.done||(key.charAt(0)==='q'&&isDone(it)))return;if(ui.timerAlert.indexOf(key)<0)ui.timerAlert.push(key);
  if(quiet){toast('Timer done: '+it.title);return;}   /* the Android alarm already rang while the app was closed */
  try{var au=tmAudio();au.src=tmUrls().alarm;au.dataset.k='alarm';au.volume=1;var p=au.play();if(p&&p.catch)p.catch(function(){});if(TMS.alarmT)clearTimeout(TMS.alarmT);TMS.alarmT=setTimeout(tmStopAlarm,45000);}catch(x){}
  try{if(navigator.vibrate)navigator.vibrate([400,200,400,200,800]);}catch(x){}
  try{if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification('Timer done',{body:it.title,tag:'ql-timer-'+key,vibrate:[400,200,400,200,800],requireInteraction:true,icon:'icon-192.png',badge:'icon-192.png'});});}catch(x){}
  toast('Timer done: '+it.title);}
function tmCheck(){if(!state)return;var now=Date.now(),fired=false,k;for(k in state.timers){var r=state.timers[k];if(!tmItem(k)){delete state.timers[k];continue;}if(r&&r.end&&now>=r.end){tmFire(k);fired=true;}}
  if(fired){save();render();return;}
  var els=document.querySelectorAll('[data-tm]'),i;for(i=0;i<els.length;i++){els[i].textContent=tmFmt(tmLeft(els[i].getAttribute('data-tm')));}}
function tmIcon(run){return run?'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>':'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';}
function timerHtml(t,it){if(!it||!it.tmin)return '';var key=t+it.id,r=state.timers[key],run=!!(r&&r.end),part=!!(r&&!r.end&&r.left!=null);
  return '<div class="tmr"><button class="tmb'+(run?' on':'')+'" data-act="tm-toggle" data-id="'+key+'" aria-label="'+(run?'Pause':'Start')+' timer">'+tmIcon(run)+'<span class="num" data-tm="'+key+'">'+tmFmt(tmLeft(key))+'</span></button>'+(run||part?'<button class="tmb ghost" data-act="tm-reset" data-id="'+key+'">Reset</button>':'')+'</div>';}
function timerBanner(){if(!ui.timerAlert.length)return '';
  return '<div class="tmalert" role="alert">'+ui.timerAlert.map(function(k){var it=tmItem(k);if(!it)return '';var t=k.charAt(0),act=t==='q'?'toggle':t==='e'?'ev-toggle':'task-toggle';
    return '<div class="card"><div class="row sp"><div><b>Timer done</b><div class="small muted">'+esc(it.title)+'</div></div><div class="row" style="gap:6px"><button class="btn sm pri" data-act="tm-done" data-id="'+k+'" data-to="'+act+'">Mark done</button><button class="btn sm ghost" data-act="tm-dismiss" data-id="'+k+'">Dismiss</button></div></div></div>';}).join('')+'</div>';}
/* one row of the Home list. */
function todoRow(it){var q=it.q,id=q.id,st=liveStreak(q),ss=q.kind==='daily'?streakState(q):{},lk=lockChip(q,true),box=lockBox(q)+menuHtml(q);
  return '<li class="todo'+(it.done?' done':'')+'"><button class="check" data-act="toggle" data-id="'+id+'" aria-pressed="'+it.done+'"'+(lockOn(q)?' aria-disabled="true"':'')+' aria-label="Mark done: '+esc(it.title)+'">'+ic('check')+'</button>'+
   '<div class="tt">'+(q.anchor?'<div class="anc">'+esc(q.anchor)+' →</div>':'')+'<div class="qt">'+esc(it.title)+'</div><div class="qm"><span class="qs">'+(it.time?'<span class="tm num">'+esc(it.time)+'</span><span>&nbsp;·&nbsp;</span>':'')+'<span class="qk">'+statChips(q)+'</span>'+(advOf(q)&&(!q.aq||!bkRowBtn(q))?advMark():'')+foeTag(q)+(st>=2?'<span class="stf num"><span aria-hidden="true">'+ic('flame')+st+'</span><span class="sr">'+st+'-'+PER[q.kind]+' streak</span></span>':'')+'</span></div>'+
   (lk?'<div class="qm">'+lk+'</div>':'')+(ss.grace&&!it.done?'<div class="qm qg">Missed '+(ss.missed===FEAT.addDays(today(),-1)?'yesterday':dayLabel(ss.missed,true))+'. Do it today to keep your streak.</div>':'')+(bkRowBtn(q)?'<div class="bk-row">'+bkRowBtn(q)+timerHtml('q',q)+'</div>':timerHtml('q',q))+'</div>'+
   '<span class="xp num">+'+fxs(tickXp(q))+'<span class="sr"> XP</span></span><button class="more" data-act="menu" data-id="'+id+'" aria-label="Options for '+esc(it.title)+'">⋯</button>'+(box?'<div class="tmenu">'+box+'</div>':'')+'</li>';}
/* a ticked row stays where it is for a moment, so the tick is seen and a double tap never hits the next habit; then it folds away */
var HOLD={ids:{},t:0,at:0};
function holdRow(id){var q=byId(id);if(!q||isDone(q)){delete HOLD.ids[id];return;}HOLD.ids[id]=1;HOLD.at=performance.now();clearTimeout(HOLD.t);
  HOLD.t=setTimeout(function(){var ids=HOLD.ids;HOLD.ids={};if(ui.tab!=='home'||ui.sub)return;
    Object.keys(ids).forEach(function(k){var b=document.querySelector('.todos.open .check[data-act="toggle"][data-id="'+k+'"]'),li=b&&b.closest('.todo');if(li&&li.classList.contains('done')){li.style.height=li.offsetHeight+'px';void li.offsetHeight;li.classList.add('gone');}});
    setTimeout(function(){if(ui.tab==='home'&&!ui.sub&&!ui.modal&&!Object.keys(HOLD.ids).length)softRender();},230);},900);}
/* habits or goals: the open ones, then one quiet line with the finished ones behind it */
function listRows(items,key,when){var op=items.filter(function(i){return !i.done||HOLD.ids[i.q.id];}),dn=items.filter(function(i){return i.done&&!HOLD.ids[i.q.id];}),f=foldList(op,key,todoRow);
  return (op.length?'<ul class="todos open">'+f.html+'</ul>'+f.btn:'<p class="alld">'+ic('check')+'<span><b>All done '+when+'.</b> Nice work.</span></p>')+
    (dn.length?'<details class="fmore donef"'+(ui.hdOpen?' open':'')+'><summary data-act="hdone">'+dn.length+' done '+when+'</summary><ul class="todos">'+dn.map(todoRow).join('')+'</ul></details>':'');}
/* the day in one bar: a piece per habit */
function segBar(d,n){if(!n)return '';var i,h='';if(n<=14)for(i=0;i<n;i++)h+='<i'+(i<d?' class="on"':'')+'></i>';else h='<i class="on" style="flex:'+d+'"></i><i style="flex:'+(n-d)+'"></i>';
  return '<div class="segs" role="img" aria-label="'+d+' of '+n+' done"><span class="sgs">'+h+'</span><b class="num">'+d+'/'+n+'</b></div>';}
var GNAMES={daily:'Today',weekly:'Week',monthly:'Month',yearly:'Year'};
function goalsCard(ag,t){var extra='',k=ui.hGoal||'daily',day=k==='daily',hs=ag.timed.concat(ag.any).filter(function(i){return i.t==='h';}),es=ag.all.filter(function(i){return i.t==='e';}),
    l=day?hs:state.quests.filter(function(q){return q.kind===k;}).map(function(q){return {t:'h',time:'',q:q,done:isDone(q),title:q.title};}),dn=l.filter(function(i){return i.done;}).length,
    tabs='<div class="hhd"><div class="seg2" role="group" aria-label="Goal period">'+CADENCE.map(function(c){return '<button class="sg2" data-act="hgoal" data-id="'+c[0]+'" aria-pressed="'+(k===c[0])+'">'+GNAMES[c[0]]+'</button>';}).join('')+'</div></div>',bar=day?dayBar(dn,l.length):segBar(dn,l.length),
    body='<div class="hbar"><div class="shd"><div class="shh" role="heading" aria-level="2">'+({daily:'Habits',weekly:'Weekly goals',monthly:'Monthly goals',yearly:'Yearly goals'})[k]+'</div><button class="addb" data-act="new" data-kind="'+k+'">+ '+(day?'Habit':'Goal')+'</button></div>'+bar+'</div>';
  if(day){
    var off=state.quests.filter(function(q){return q.kind==='daily'&&!dueToday(q);}),fe=foldList(es,'hev',function(it){var c=evCard(it.e);return it.time?'<div class="tl"><span class="tlt num">'+esc(tRange(it.e))+'</span><div>'+c+'</div></div>':c;});
    body+=(nbHide('bounty')?'':bountyLine())+(hs.length?listRows(hs,'habits','today'):off.length?'<p class="small muted" style="margin:12px 0">No habits due today. Rest counts too.</p>':
      '<div class="empty"><p>Start with one small habit, something that takes two minutes.</p><button class="btn pri" data-act="new" data-kind="daily">Add your first habit</button></div>')+
    (off.length?'<details class="fmore ndt"'+(ui.ndtOpen?' open':'')+'><summary data-act="ndt">'+off.length+' not due today</summary><div class="stack">'+off.map(recCard).join('')+'</div></details>':'');
    extra=nbHide('notes')?'':'<section class="card hbox"><div class="shd"><div class="shh" role="heading" aria-level="2">Events today</div><span class="row" style="gap:4px">'+gcalSyncBtn()+'<button class="addb" data-act="ev-new" data-date="'+t+'">+ Event</button></span></div>'+gcalNotice()+
    (es.length?'<div class="stack">'+fe.html+'</div>'+fe.btn:'<p class="small muted">Nothing planned.</p>')+gcalConnectBtn()+
    '</section><section class="card hbox">'+notepad()+'</section>';
  }else{
    var cs=k==='weekly'?FEAT.chestStatus(state,monday(),t):null,mcs=k==='monthly'?monthChest(t.slice(0,7)):null;
    body+=(l.length?listRows(l,'g-'+k,'this '+PER[k]):'<p class="small muted" style="margin:12px 0">No '+k+' goals yet. They reset every '+PER[k]+'.</p>')+
    (cs?'<p class="small muted num" style="margin-top:10px">Chest: weekly goals '+cs.weekliesDone+'/'+cs.weekliesTotal+' · perfect days (3+ habits) '+cs.dailyDaysFull+'/5</p>':'')+
    (mcs&&pwHas()?'<p class="small muted num pm-l" style="margin-top:10px">'+(monthUsed(t.slice(0,7))?'Next perfect month: '+perfRun().n+'/3 perfect weeks':'Perfect month: '+mcs.weeks+'/3 perfect weeks'+(mcs.tick?'. Tick off your goal to unlock the monthly chest.':mcs.miss?'. You missed last week. Miss another and it starts again.':''))+'</p>'
      :mcs&&mcs.weeks<3?'<button class="linkb pw-g" data-act="pw-goal">'+ic('plus')+'Add a goal: 3 perfect weeks</button>':'');}
  return '<section class="card today">'+(nbHide('tabs')?'':tabs)+body+'</section>'+extra+(k==='weekly'?calWeek():k==='monthly'?calMonth():k==='yearly'?calYear():'');}
function calWeek(){var t=today(),mon=FEAT.mondayOf(ui.pDate),DN=['MON','TUE','WED','THU','FRI','SAT','SUN'],days=[];for(var i=0;i<7;i++)days.push(FEAT.addDays(mon,i));
  var strip=days.map(function(d,i){return '<button class="wd'+(hasEv(d)?' has':'')+(d===t?' tod':'')+'" data-act="pdate" data-id="'+d+'" aria-pressed="'+(d===ui.pDate)+'" aria-label="'+dayLabel(d,true)+(hasEv(d)?', has events':'')+'"><span>'+DN[i]+'</span><b>'+Number(d.slice(8))+'</b></button>';}).join('');
  return '<div class="sech" style="margin-top:18px"><span class="cap">Calendar</span></div><div class="card">'+navRow(new Date(mon+'T12:00:00').toLocaleDateString(undefined,{month:'long',year:'numeric'}),'pweek',7)+'<div class="week" style="margin-top:10px">'+strip+'</div></div>'+evList(ui.pDate);}
function calMonth(){var t=today(),pm=ui.pMonth,y=+pm.slice(0,4),mo=+pm.slice(5)-1,lead=(new Date(y,mo,1).getDay()+6)%7,n=new Date(y,mo+1,0).getDate(),cells='';
  ['M','T','W','T','F','S','S'].forEach(function(h){cells+='<span class="mh">'+h+'</span>';});
  for(var i=0;i<lead;i++)cells+='<span></span>';
  for(var d=1;d<=n;d++){var k=pm+'-'+pad(d);cells+='<button class="md'+(hasEv(k)?' has':'')+(k===t?' tod':'')+'" data-act="pdate" data-id="'+k+'" aria-pressed="'+(k===ui.pDate)+'" aria-label="'+dayLabel(k,true)+(hasEv(k)?', has events':'')+'">'+d+'</button>';}
  return '<div class="sech" style="margin-top:18px"><span class="cap">Calendar</span></div><div class="card">'+navRow(new Date(y,mo,1).toLocaleDateString(undefined,{month:'long',year:'numeric'}),'pmonth',1)+'<div class="cal" style="margin-top:10px">'+cells+'</div></div>'+evList(ui.pDate);}
function calYear(){var t=today(),y=ui.pYear,MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  grid=MN.map(function(m,i){var k=y+'-'+pad(i+1),c=state.events.filter(function(e){return e.date.slice(0,7)===k;}).length+gcalMonth(k);return '<button class="mo'+(k===t.slice(0,7)?' tod':'')+'" data-act="pgoto" data-id="'+k+'" aria-label="'+m+' '+y+', '+c+' events"><span class="cap">'+m+'</span><b class="num">'+c+'</b><span class="small muted">event'+(c===1?'':'s')+'</span></button>';}).join('');
  return '<div class="sech" style="margin-top:18px"><span class="cap">Months at a glance</span></div><div class="card">'+navRow(String(y),'pyear',1)+'</div><div class="mgrid">'+grid+'</div>';}
/* the level as a ring that fills up */
function dayFull(){var c=dayCount();return c.n>0&&c.d>=c.n;}
function lvRing(L,pct,hot){return '<div class="lvr'+(hot?' hot':'')+'" role="img" aria-label="Level '+L+'"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle class="p" cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="'+Math.max(0,Math.min(100,pct||0))+' 100"/></svg><b class="num">'+L+'</b></div>';}
function homeView(){var L=lvl(),p=BOSS.progress(state.xp,lvlCap()),t=today(),ag=agenda(t);ui.pDate=ui.pDate||t;ui.pMonth=ui.pMonth||t.slice(0,7);ui.pYear=ui.pYear||+t.slice(0,4);
  var chest=FEAT.chestStatus(state,monday(),t).eligible||FEAT.chestStatus(state,FEAT.addDays(monday(),-7),t).eligible||chestList().some(function(x){return x.act==='open-mchest';});
  var left=p.need?'<span class="num">'+fxs(p.need-p.into)+'</span> XP to level '+(L+1):'Max level',day=loginDays();
  /* one slim line over the scene: level ring, name, streak (tap for the streak card), gold. Nothing else is written over the hero */
  var head='<section class="card hh"><div class="stage3d home3d'+moodClass()+'" data-bg="'+bgNow()+'" id="viewer3d" style="'+heroVarsStyle()+'">'+bgTrace()+'<div class="fb"><div class="fbh">'+heroSvg()+'</div><div class="fbp">'+COMP.render(state.companion)+'</div></div>'+
    '<div class="hud">'+lvRing(L,p.pct,dayFull())+'<div class="who"><div class="hname">'+esc(state.name)+'</div>'+(advTitle()?'<em class="hs-ttl">'+esc(advTitle())+'</em>':'')+'<div class="small">'+left+'</div></div>'+
    '<button class="hstk num'+(ui.stkBump?' bump':'')+'" data-act="streak" aria-label="'+day+' day'+(day===1?'':'s')+' in a row. Show your streak">'+ic('flame')+streakDay(day)+'</button><span class="gold num" aria-label="'+state.gold+' gold"><i class="coin"></i>'+fmtN(state.gold)+'</span></div></div></section>';
  var banner=comebackBanner()+cpCard()+(nbAge()<0?chestSlider():nxCards());
  var todayCard=goalsCard(ag,t);
  return updBanner()+(ui.form?formHtml():'')+(ui.evForm?eventForm():'')+head+banner+(typeof seaBanner==='function'?seaBanner():'')+todayCard+(nbHide('quote')?'':roadHome())+
   (nbHide('quote')?'':quoteHtml(FEAT.quoteOfDay(t),true,true)+quoteBook(FEAT.quoteOfDay(t)));}
/* a line about habits: the book behind it is one tap away, as a quest */
function quoteBook(q){return q.cat==='habits'&&!advRuns().some(function(c){return !!c.pg;})&&advRuns().length<ADV_MAX?'<button class="linkb qbook" data-act="aq-open" data-id="book1">Read the book as a quest</button>':'';}
function shopView(){shopSync();var stock=shopStock(),sold=state.shop.sold;
  return heroBar('Shop')+'<div class="shophero"><img src="icons3d/shop.webp" alt="" width="150" height="150" draggable="false"></div>'+'<div class="card"><div class="row sp"><span class="cap">Your gold</span><b class="num" style="font-size:20px">'+state.gold+' <i class="coin"></i></b></div><div class="row sp" style="margin-top:6px"><span class="cap">Shards</span><span class="shc">'+[0,1,2].map(function(k){return '<span aria-label="'+shHave(k)+' '+TIERN[k].toLowerCase()+'">'+gemSvg(k,18)+'<b class="num">'+shHave(k)+'</b></span>';}).join('')+'</span></div><p class="small muted" style="margin:6px 0 0">Earn gold from quests, chests and bosses. Gear changes every day. Shards restock every Monday.</p></div>'+
   '<div class="sech"><span class="cap">Potions</span><span class="cap">carry up to '+POTMAX+'</span></div><div class="stack">'+Object.keys(POTS).map(function(k){var P=POTS[k];return '<div class="card"><div class="row sp"><div class="row" style="gap:10px">'+(typeof ITEMART!=='undefined'?ITEMART.svg('potion-'+k,{size:40}):'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="color:var(--accent)"><path d="'+P.ic+'"/></svg>')+'<b>'+P.name+'</b></div><span class="small muted num">you have '+state.potions[k]+'</span></div><p class="small muted" style="margin:6px 0 10px">'+P.desc+'</p><button class="btn sm pri" data-act="buy-pot" data-id="'+k+'"'+(state.gold<potPrice(k)||state.potions[k]>=POTMAX?' disabled':'')+'>Buy for '+potPrice(k)+' gold</button></div>';}).join('')+'</div>'+
   shardShopHtml()+
   '<div class="sech"><span class="cap">Gear for sale</span><span class="cap">refreshes daily</span></div><div class="stack">'+stock.map(function(it){var p=shopPrice(it),gone=sold.indexOf(it.id)>=0;return gone?'<div class="card muted small">Sold out: '+esc(it.name)+'</div>':itemHtml(it,{vs:true,side:true,actions:'<div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="buy-gear" data-id="'+it.id+'"'+(state.gold<p?' disabled':'')+'>Buy for '+p+' gold</button></div>'});}).join('')+'</div>';}
/* The More menu: rows in two groups (your stuff, then help). Pages that were rows of their own now sit inside these:
   Tools (app-workout.js) holds Workouts, Journal, Projects, Quest ideas (suggest) and, while there are any, Old quests (oldq); Journal holds the Adventure log (weeklog) and Quotes; Progress (id ach) holds Trophies (troph) and Stats (stats); Customize (id pets) holds Backgrounds (bgs).
   The Shop also has a button on the Hero tab;  Old ids still open their page, see SUBTABS. */
ICONS.shop='M6 8h12l1 12H5zM9 8V6a3 3 0 0 1 6 0v2';
if(!ICONS.chat)ICONS.chat='M4 5h16v11H10l-4 4v-4H4z';
var MENU=[[['tools','tools','Tools','Workouts · Journal · Projects'],['pets','paw','Customize','Companions · Backgrounds'],['ach','trophy','Progress','Proof · Achievements · Stats']],
  [['guide','quests','Guide','How everything works'],['settings','gear','Settings','Account, reminders, look, backup'],['feedback','chat','Send feedback','Tell us what to fix or add']]];
function menuList(){return MENU.map(function(g){return '<div class="card" style="margin-top:12px"><ul class="menu">'+g.map(function(r){return '<li><button class="mrow" data-act="go" data-id="'+r[0]+'">'+ic(r[1])+'<span style="display:grid;gap:2px;min-width:0"><span>'+r[2]+'</span><span class="small muted">'+r[3]+'</span></span><span class="chev">'+ic('chev')+'</span></button></li>';}).join('')+'</ul></div>';}).join('');}

/* ---------- notepad (one-off tasks for the day) ---------- */
var FOLD=6; /* 6 = the most starter habits a new player gets, so none are folded away */
function undoneFirst(l,isD){var u=[],d=[];l.forEach(function(x){(isD(x)?d:u).push(x);});return u.concat(d);}
function foldList(items,key,render){var open=!!(ui.open&&ui.open[key]),more=items.length-FOLD,vis=(open||more<=0)?items:items.slice(0,FOLD);
  return {html:vis.map(render).join(''),btn:more>0?'<button class="foldb" data-act="fold" data-id="'+key+'" aria-expanded="'+open+'">'+(open?'Show less':'Show '+more+' more')+ic('chev')+'</button>':''};}
function openSubs(x){return (x.subs||[]).filter(function(u){return !u.done;}).length;}
function tasksToday(){var t=today();return undoneFirst(state.tasks.filter(function(x){return x.date===t||((!x.done||openSubs(x)>0)&&x.date<t);}),function(x){return x.done&&!openSubs(x);});}
function tSubs(x){var open=ui.tsOpen===x.id,l=(x.subs||[]).map(function(u){return '<li class="sub tsub'+(u.done?' done':'')+'"><label><input type="checkbox" data-act="tsub" data-id="'+x.id+'" data-sid="'+u.id+'"'+(u.done?' checked':'')+'><span>'+esc(u.title)+'</span></label><button class="x" data-act="tsub-del" data-id="'+x.id+'" data-sid="'+u.id+'" aria-label="Remove step">×</button></li>';}).join('');
  return (l?'<ul class="tsubs">'+l+'</ul>':'')+(open?'<form class="row tsf" data-form="tsub" data-id="'+x.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Follow-up step" aria-label="Follow-up step" id="tsub-in"><button class="btn sm" type="submit">Add</button></form>':'');}
function taskRow(x){if(x.go)return firstRow(x);var carried=x.date<today();
  return '<li class="todo'+(x.done?' done':'')+'"><button class="check" data-act="task-toggle" data-id="'+x.id+'" aria-pressed="'+x.done+'" aria-label="Mark done: '+esc(x.title)+'">'+ic('check')+'</button><div class="tt"><div class="qt">'+esc(x.title)+'</div>'+'<div class="qm"><span>'+(carried?'<span class="late">from '+dayLabel(x.date)+'</span> · ':'')+(x.done?'':'<button class="szb" data-act="task-size" data-id="'+x.id+'" aria-label="Task size: '+TSIZE[x.size||'n'].n+'. Tap to change">'+TSIZE[x.size||'n'].n+'</button> · ')+shTag(x,'Task')+((x.subs&&x.subs.length)?(x.done||true?' · <span class="stc2">'+(x.subs.length-openSubs(x))+'/'+x.subs.length+' steps</span>':''):'')+'</span></div>'+timerHtml('t',x)+tSubs(x)+'</div><button class="x" data-act="task-subs" data-id="'+x.id+'" aria-label="Follow-up steps" aria-expanded="'+(ui.tsOpen===x.id)+'">+</button><button class="x" data-act="task-del" data-id="'+x.id+'" aria-label="Delete task">×</button></li>';}
function infoBtn(k){var on=!!(ui.info&&ui.info[k]);return '<button class="infob" data-act="info" data-id="'+k+'" aria-expanded="'+on+'" aria-label="More information">i</button>';}
function infoNote(k,t){return (ui.info&&ui.info[k])?'<p class="small muted infon" role="note">'+esc(t)+'</p>':'';}
function notepad(){var l=tasksToday().filter(function(x){return !(x.go&&nbAge()>=0);}),dn=l.filter(function(x){return x.done;}).length;
  return '<div class="notepad"><div class="shd"><div class="shh" role="heading" aria-level="2">Notepad '+infoBtn('shards')+'</div>'+(l.length?'<span class="small muted num">'+dn+'/'+l.length+'</span>':'')+'</div>'+
   (l.length?(function(f){return '<ul class="todos">'+f.html+'</ul>'+f.btn;})(foldList(l,'notes',taskRow)):'<p class="small muted">One-off things for today, so you do not forget them.</p>')+infoNote('shards','Finished tasks and events give shards to upgrade gear. Tasks give shards by their size (Quick 1, Normal 2, Big 4). Events give shards by how long they last (30 min 1, 1 h 2, 2 h 3, 4 h 4, longer 5). They also give a little overall XP (about the same as a shard or two, more as you level). Max '+SH_CAP+' shards and '+fxs(GXP_CAP)+' XP a day. Unfinished tasks carry over to the next day.')+
   '<form class="row" data-form="task"><input type="text" name="title" maxlength="120" autocomplete="off" placeholder="Add a task" aria-label="New task for today"><select name="size" aria-label="Task size" class="szs"><option value="q">Quick</option><option value="n" selected>Normal</option><option value="b">Big</option></select><input type="number" name="tmin" class="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="Timer (min)" aria-label="Timer minutes (optional)"><button class="btn" type="submit">Add</button></form>'+
   (dn?'<div style="margin-top:8px"><button class="linkb" data-act="task-clear">Clear done</button></div>':'')+'</div>';}

/* ---------- calendar import / export (.ics) ---------- */
function icsDate(v){var m=/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(v);if(!m)return null;
  if(!m[4])return {date:m[1]+'-'+m[2]+'-'+m[3],time:''};
  if(m[7]){var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5]));return {date:d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),time:pad(d.getHours())+':'+pad(d.getMinutes())};}
  return {date:m[1]+'-'+m[2]+'-'+m[3],time:m[4]+':'+m[5]};}
function icsParse(txt){var out=[],cur=null;
  txt.replace(/\r?\n[ \t]/g,'').split(/\r?\n/).forEach(function(l){
    if(l==='BEGIN:VEVENT')cur={};
    else if(l==='END:VEVENT'){if(cur&&cur.start&&cur.title)out.push(cur);cur=null;}
    else if(cur){var i=l.indexOf(':');if(i<0)return;var key=l.slice(0,i).split(';')[0].toUpperCase(),val=l.slice(i+1);
      if(key==='SUMMARY')cur.title=val.replace(/\\n/gi,' ').replace(/\\,/g,',').replace(/\;/g,';').replace(/\\\\/g,'\\').trim();
      else if(key==='DTSTART')cur.start=icsDate(val.trim());
      else if(key==='DTEND')cur.end=icsDate(val.trim());
      else if(key==='UID')cur.uid=val.trim();
      else if(key==='RRULE')cur.rec=true;}});
  return out;}
function icsMins(e){if(!e.start||!e.end||!e.start.time||!e.end.time)return 0;var a=new Date(e.start.date+'T'+e.start.time),b=new Date(e.end.date+'T'+e.end.time),m=Math.round((b-a)/60000);return m>0?Math.min(1440,m):0;}
function icsImport(txt){var list=icsParse(txt),t=today(),from=FEAT.addDays(t,-7),to=FEAT.addDays(t,366),added=0,dup=0,out=0,rec=0;
  list.forEach(function(e){var d=e.start.date;if(d<from||d>to){out++;return;}
    var uid=(e.uid||e.title)+'@'+d;if(state.events.some(function(x){return x.uid===uid;})){dup++;return;}
    state.events.push({id:rid(),title:e.title.slice(0,80),date:d,time:e.start.time,done:false,note:'',uid:uid,mins:icsMins(e)});added++;if(e.rec)rec++;});
  return 'Imported '+added+' event'+(added===1?'':'s')+(dup?', '+dup+' already there':'')+(out?', '+out+' outside the next year skipped':'')+(rec?'. '+rec+' repeating: only the first date was imported':'')+'.';}
function icsEsc(v){return String(v).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');}
function icsExport(){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Herobit//EN'];
  state.events.forEach(function(e){var d=e.date.replace(/-/g,'');L.push('BEGIN:VEVENT','UID:'+(e.uid||e.id+'@questlog'),'SUMMARY:'+icsEsc(e.title));
    if(e.time){var et2=hm(e.time,e.mins||60);L.push('DTSTART:'+d+'T'+e.time.replace(':','')+'00','DTEND:'+d+'T'+et2.replace(':','')+'00');}
    else{L.push('DTSTART;VALUE=DATE:'+d);}
    L.push('END:VEVENT');});
  L.push('END:VCALENDAR');return L.join('\r\n');}

