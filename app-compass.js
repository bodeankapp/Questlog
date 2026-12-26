/* Herobit: the Compass. It notices when somebody leaves his own course and helps him back, one small thing at a time. The thinking is in compass.js.
   Channels: one question on Home, the companion, the reminder and the widget, the journal question, a short letter on Monday, and a line he once wrote to himself.
   Rules: never blame, never more than one question at a time, always ask before changing anything, quiet for a week after a change, and one switch turns it all off.
   state.cp = {off, note:{t,d}, log:[{d,k:park|rest|swap|remind|anchor|small, w:reason, b:rate before, a:rate after}], z:day the question may come back, lw:Monday of the last letter he closed, no:{trait:1}, sd:day the companion last spoke} */
'use strict';
var CPS={k:'',v:null,spoke:0},CP_REST=7;
var CP_WHY={busy:'Too much at once',energy:'No energy',fun:'Not fun anymore',forgot:'I just forgot'};
var CP_DID={park:'Fewer habits for a while',rest:'A few light days',swap:'Something new',remind:'A better reminder',anchor:'A fixed moment',small:'A smaller habit'};
function cpSt(){var c=state.cp;if(!c||typeof c!=='object'||Array.isArray(c))c=state.cp={};if(!Array.isArray(c.log))c.log=[];if(!c.no||typeof c.no!=='object'||Array.isArray(c.no))c.no={};if(c.note&&typeof c.note.t!=='string')delete c.note;return c;}
function cpNow(){var key=today()+'|'+(state.updatedAt||0)+'|'+(state.activity||[]).length+'|'+state.quests.length;if(CPS.k===key&&CPS.of===state)return CPS.v;
  var e=roadEnv(),did=ROAD.days(state),v,c=cpSt(),F={},G={};roadHabits().forEach(function(q){G[q.id]=habitAge(q).days;F[q.id]=q.grAt||FEAT.addDays(today(),1-G[q.id]);});e.first=function(q){return F[q.id]||today();};
  v=COMPASS.read(state,{today:today(),add:FEAT.addDays,wd:function(d){return FEAT.parseKey(d).getDay();},gap:daysApart,due:e.due,habits:roadHabits(),age:function(q,d){return d>=e.first(q);},ageDays:function(q){return G[q.id];},kept:function(q,n){return ROAD.kept(q,did,n,e);}});
  v.traits=v.traits.filter(function(t){return !c.no[t.k];});
  /* did the last change help? Looked at once, a week later */
  c.log.forEach(function(l){if(l.a==null&&daysApart(l.d,today())>=CP_REST){var r=COMPASS.rates(state,{today:FEAT.addDays(l.d,CP_REST+1),add:FEAT.addDays,wd:function(){return 0;}},CP_REST);l.a=Math.round(COMPASS.avg(r.map(function(x){return x.r;}))*100)/100;}});
  CPS.k=key;CPS.of=state;return CPS.v=v;}
function cpOn(){return !!state&&!!state.onb&&!cpSt().off&&typeof COMPASS!=='undefined';}
/* off his own course right now, and nothing is being tried yet */
function cpAsk(){if(!cpOn())return false;var c=cpSt(),l=c.log[c.log.length-1];if(c.z&&c.z>today()||l&&daysApart(l.d,today())<CP_REST||!roadHabits().length)return false;return cpNow().course.lv===2;}
function cpLv(){return cpOn()?cpNow().course.lv:0;}
/* the habit to start with: the one that brought him back before, else the one that pulls the rest along, else the one he did most */
function cpFirst(){var v=cpNow(),h=roadHabits(),ok=function(q){return q&&h.indexOf(q)>=0&&!isDone(q)&&dueToday(q);};if(ok(v.back))return v.back;if(ok(v.key))return v.key;RD.did=ROAD.days(state);return h.filter(ok).sort(function(a,b){return roadTotal(b)-roadTotal(a);})[0]||null;}

/* ---------- one answer, one proposal ---------- */
function cpPlan(why){var v=cpNow(),h=roadHabits().slice(),n=h.length,t=today(),keep,x,idea;RD.did=ROAD.days(state);
  var worth=function(q){return (q===v.key?1e4:0)+(q===v.back?5e3:0)+roadTotal(q);},low=h.slice().sort(function(a,b){return ROAD.kept(a,RD.did,14,roadEnv()).r-ROAD.kept(b,RD.did,14,roadEnv()).r;})[0];
  var small=function(q){var to=roadTo(q,-1);return to?{k:'small',q:q,to:to,T:to.show,s:'A smaller version of "'+q.title+'". You can always grow it back.',B:'Make it smaller'}:null;};
  if(why==='forgot'){var hr=v.peak==null?19:v.peak,tm=(hr<10?'0':'')+hr+':00',r=remCfg(),q=h.filter(function(y){return !y.anchor;}).sort(function(a,b){return worth(b)-worth(a);})[0];
    if(nPlug('LocalNotifications')&&(!r.on||r.time!==tm))return {k:'remind',tm:tm,T:'One reminder at '+tm,s:v.peak==null?'At most one a day, only when something is still open.':'That is when you usually get things done. At most one a day.',B:'Remind me then'};
    if(q)return {k:'anchor',q:q,T:'Give "'+q.title+'" a fixed moment',s:'Right after something you do every day anyway. Then you do not have to remember it.',B:'Pick a moment'};}
  if(why==='fun'&&low){idea=roadIdea(roadNow(),roadSt());if(idea&&n>1&&!h.some(function(y){return y.title.toLowerCase().split(/\W+/).some(function(w){return w.length>4&&idea.s.title.toLowerCase().indexOf(w)>=0;});}))return {k:'swap',q:low,i:idea.s,T:idea.s.title,s:'Instead of "'+low.title+'". That one takes a break for a month, nothing is lost.',B:'Swap them'};x=small(low);if(x)return x;}
  if(n>1){keep=why==='energy'?h.slice().sort(function(a,b){return a.effort-b.effort||worth(b)-worth(a);}).slice(0,Math.min(2,n-1)):h.slice().sort(function(a,b){return worth(b)-worth(a);}).slice(0,Math.min(3,Math.ceil(n/2)));
    var d=why==='energy'?3:7;return {k:why==='energy'?'rest':'park',keep:keep,d:d,T:keep.length===1?'Only "'+keep[0].title+'"':'Only these '+keep.length,l:keep.length>1?keep.map(function(q){return q.title;}):[],s:'The other '+(n-keep.length===1?'habit sleeps':n-keep.length+' habits sleep')+' until '+COMPASS.WD[FEAT.parseKey(FEAT.addDays(t,d)).getDay()]+'. Your streaks stay safe.',B:'Yes, do that'};}
  return small(h[0])||{k:'anchor',q:h[0],T:'Give "'+h[0].title+'" a fixed moment',s:'Right after something you do every day anyway.',B:'Pick a moment'};}
/* what helped this person before comes first, then the most likely reason */
function cpOrder(v){var good={},c=cpSt();c.log.forEach(function(l){if(l.a!=null)good[l.w]=(good[l.w]||0)+(l.a>=l.b+.15?1:-1);});
  return Object.keys(CP_WHY).sort(function(a,b){return ((good[b]||0)+(b===v.course.why?1.5:0))-((good[a]||0)+(a===v.course.why?1.5:0));});}
function cpCard(){if(!cpOn()||comeback())return '';if(cpAsk()){var v=cpNow(),c=cpSt(),p=ui.cpW?cpPlan(ui.cpW):null;
    if(p)return '<section class="card cpc"><div class="cap">Shall we do this?</div><b class="cp-t">'+esc(p.T)+'</b>'+(p.l&&p.l.length?'<ul class="cp-l">'+p.l.map(function(x){return '<li>'+ic('check')+esc(x)+'</li>';}).join('')+'</ul>':'')+'<p class="small muted">'+esc(p.s)+'</p>'+(ui.cpW==='energy'&&v.heavy?'<p class="small cp-h">Your last days look heavy. Tell someone you trust how you really are. If it stays this way, your doctor is a good person to talk to.</p>':'')+'<div class="rd-b"><button class="btn pri" data-act="cp-yes">'+p.B+'</button><button class="btn" data-act="cp-back">Back</button></div></section>';
    return '<section class="card cpc"><div class="cp-q"><span class="cp-av" aria-hidden="true">'+petPic(state.companion)+'</span><div><b class="cp-t">This week is different. What is up?</b>'+(c.note?'<p class="small cp-n">You once wrote to yourself: \u201c'+esc(c.note.t)+'\u201d</p>':'')+'</div></div><div class="cp-o">'+cpOrder(v).map(function(k){return '<button class="btn" data-act="cp-why" data-id="'+k+'">'+CP_WHY[k]+'</button>';}).join('')+'</div><button class="linkb" data-act="cp-ok">All good, leave it</button></section>';}
  return cpLetter();}

/* ---------- the letter on Monday: one thing that went well, one thing the app learned, one thing to hold on to ---------- */
function cpWeek(){var m=monday(),l=FEAT.addDays(m,-7),r=COMPASS.rates(state,{today:m,add:FEAT.addDays,wd:function(){return 0;}},14),a=r.filter(function(x){return x.d>=l;}),b=r.filter(function(x){return x.d<l;}),v=cpNow(),per={},best=null;
  if(a.length<4)return null;(state.activity||[]).forEach(function(e){if(e.k==='habit'&&e.d>=l&&e.d<m)per[e.key]=(per[e.key]||0)+1;});state.quests.forEach(function(q){var n=per['q'+q.id]||0;if(n&&(!best||n>best.n))best={q:q,n:n};});if(!best)return null;
  var now=COMPASS.avg(a.map(function(x){return x.r;})),was=b.length>=4?COMPASS.avg(b.map(function(x){return x.r;})):null,T=v.traits,t=T.length?T[Math.floor(daysApart('2026-01-05',m)/7)%T.length]:null;
  return {now:now,was:was,best:best,t:t,go:now>=.75};}
function cpLetter(){var c=cpSt(),v;if(c.lw===monday()||daysApart(monday(),today())>2||(state.activity||[]).length<30)return '';v=cpNow();if(!v.ready)return '';var w=cpWeek();if(!w)return '';
  var top=w.was!=null&&w.now>=w.was+.1?'You did more than the week before.':w.go?'A strong week. This suits you.':w.was!=null&&w.now<w.was-.15?'A quieter week. That happens, and this one is new.':'Another week on your road.',ask=w.go&&(!c.note||daysApart(c.note.d,today())>60);
  return '<section class="card cpc cpl"><button class="x" data-act="cp-close" aria-label="Close">\u00d7</button><div class="cp-q"><span class="cp-av" aria-hidden="true">'+petPic(state.companion)+'</span><div><div class="cap">Last week</div><b class="cp-t">'+top+'</b></div></div><p class="small">Most done: <b>'+esc(w.best.q.title)+'</b>, '+(w.best.n===1?'once':w.best.n+' times')+'.'+(w.t?' And I noticed: '+esc(w.t.t.charAt(0)==='"'?w.t.t:w.t.t.charAt(0).toLowerCase()+w.t.t.slice(1))+'.':'')+'</p>'+(ask?cpNoteForm('You are doing well. Leave one line for yourself, for a day that goes badly.'):'')+'<button class="linkb" data-act="go" data-id="compass">What I know about you</button></section>';}
function cpNoteForm(l){var n=cpSt().note;return '<form data-form="cpnote" class="cp-f"><label class="small" for="cp-note">'+l+'</label><div class="row"><input type="text" id="cp-note" name="t" maxlength="120" autocomplete="off" placeholder="You always feel better after a walk" value="'+esc(n?n.t:'')+'"><button class="btn sm pri" type="submit">Save</button></div><span class="small muted">It can come back in a reminder on your phone.</span></form>';}

/* ---------- the page: everything it thinks it knows, with the proof, and he can take any of it away ---------- */
function cpView(){var v=cpNow(),c=cpSt(),k=v.course,lg=c.log.slice(-5).reverse(),L=['On your own course','Drifting a little','Off your own course'][k.lv],P=COMPASS.pc;
  if(!v.ready)return subBar('compass')+roadCard()+'<div class="card"><h3 style="margin:0 0 6px">Still getting to know you</h3><p class="small muted">The app needs about '+COMPASS.MIN+' days of ticks before it can say something true. '+(v.days?v.days+' so far.':'It starts with your first tick.')+'</p></div>';
  return subBar('compass')+'<section class="card cp-hd"><span class="cp-av big" aria-hidden="true">'+petPic(state.companion)+'</span><div><div class="cap">How you work</div><h3 class="cp-nm">'+esc(v.name||'Still finding your rhythm')+'</h3></div></section>'+
   (k.base?'<section class="card"><div class="row sp"><b>'+L+'</b><span class="small muted num">'+P(k.now)+' this week</span></div><div class="cp-bar" role="img" aria-label="This week '+P(k.now)+', normally '+P(k.base)+'"><i style="width:'+Math.max(2,Math.round(k.now*100))+'%"></i><em style="left:'+Math.min(99,Math.round(k.base*100))+'%"></em></div><p class="small muted" style="margin:0">The line is your own normal: '+P(k.base)+' of your habits.</p></section>':'')+
   '<section class="card"><span class="cap">What the app noticed</span>'+(v.traits.length?'<ul class="cp-tr">'+v.traits.map(function(t){return '<li><div><b>'+esc(t.t)+'</b><span class="small muted">'+esc(t.p)+'</span></div><button class="x" data-act="cp-no" data-id="'+t.k+'" aria-label="Not true, remove this">\u00d7</button></li>';}).join('')+'</ul>':'<p class="small muted">No clear pattern yet. That is fine.</p>')+(Object.keys(c.no).length?'<button class="linkb" data-act="cp-all">Bring back what I removed</button>':'')+'</section>'+
   roadCard()+(lg.length?'<section class="card"><span class="cap">What you tried</span><ul class="cp-tr">'+lg.map(function(l){return '<li><div><b>'+CP_DID[l.k]+'</b><span class="small muted">'+dayLabel(l.d,true)+(l.a==null?', still running':l.a>=l.b+.15?', it helped: from '+P(l.b)+' to '+P(l.a)+(l.k==='park'||l.k==='rest'?' of a shorter list':''):', it did not change much')+'</span></div></li>';}).join('')+'</ul></section>':'')+
   '<section class="card">'+cpNoteForm('A line to yourself, for a day that goes badly')+'</section>'+
   '<section class="card">'+setRow('Help me back on course',c.off?'Off. The app says nothing when you drift.':'When you drift from your own normal, the app asks what is going on and offers one small change.','<button class="btn sm'+(c.off?' pri':'')+'" data-act="cp-off">'+(c.off?'Turn on':'Turn off')+'</button>')+'<p class="small muted" style="margin:8px 0 0">Worked out on your phone from your own ticks and journal moods.</p></section>';}
SUBTABS.ach.tabs.push(['compass','Compass']);

/* ---------- the other channels ---------- */
/* reminders: his own words and his own way back instead of the standard lines. m = {day:[title, text]}, still at most one a day */
function cpRem(m){if(!cpOn())return m;var v=cpNow(),c=cpSt(),f=v.back||v.key,q=function(s){return '\u201c'+s+'\u201d';};if(!v.ready)return m;
  if(f&&m[2])m[2]=['Start with '+q(f.title),v.back?'That is how you came back before.':'When that is done, the rest follows.'];
  if(c.note&&m[4])m[4]=['You once wrote to yourself',q(c.note.t)];
  if(v.weak!=null&&m[1]&&FEAT.parseKey(FEAT.addDays(today(),1)).getDay()===v.weak&&!/streak/.test(m[1][0]))m[1]=[COMPASS.WD[v.weak]+' is your hard day','So one small thing is a win today.'];
  if(v.heavy){m[1]=['No pressure today','One small thing is enough. Nothing is fine too.'];m[7]=['Your hero is ready when you are','Take the time you need.'];}return m;}
/* widget: off course, the habit that gets him going stands on top */
function cpTop(l){if(cpLv()<1)return l;var f=cpFirst();return f?l.filter(function(i){return i.q&&i.q.id===f.id;}).concat(l.filter(function(i){return !i.q||i.q.id!==f.id;})):l;}
function cpPrompt(d){if(d===today()&&cpOn()){var v=cpNow(),k=v.course;if(k.lv)return {energy:'What took your energy this week, and what gave you some?',busy:'What can wait this week, and what cannot?',fun:'Which habit feels like a chore, and why did you start it?',forgot:'What was different in your days this week?'}[k.why];if(k.base&&k.now>=k.base+.12)return 'This week goes better than usual. What did you do differently?';}return FEAT.journalPrompt(d);}
function cpHint(){if(!cpOn()||ui.tab!=='home'||STK_SKIP||!petObj()||cpLv()!==1||comeback())return;var c=cpSt(),q=cpFirst();if(!q||c.sd&&daysApart(c.sd,today())<4)return;c.sd=today();CPS.spoke=1;save();bubSay('Start with "'+q.title+'"? That one gets you going.');}
setTimeout(cpHint,8000);

/* ---------- taps ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="cp-"]');if(!b||!state||b.disabled)return;var a=b.dataset.act.slice(3),c=cpSt(),t=today(),p,l,v;
  if(a==='why'){ui.cpW=b.dataset.id;render();}
  else if(a==='back'){ui.cpW=null;render();}
  else if(a==='ok'){c.z=FEAT.addDays(t,10);ui.cpW=null;commit();}
  else if(a==='close'){c.lw=monday();commit();}
  else if(a==='no'){c.no[b.dataset.id]=1;CPS.k='';commit();}
  else if(a==='all'){c.no={};CPS.k='';commit();}
  else if(a==='off'){c.off=c.off?0:1;NV.lastRem='';commit();}
  else if(a==='yes'&&ui.cpW){v=cpNow();p=cpPlan(ui.cpW);l={d:t,k:p.k,w:ui.cpW,b:Math.round(v.course.now*100)/100,a:null};
    if(p.keep){roadHabits().forEach(function(q){if(p.keep.indexOf(q)<0){var f=isDone(q)?FEAT.addDays(t,1):t;q.fz=(q.fz||[]).concat([{f:f,t:FEAT.addDays(t,p.d-1)}]).slice(-12);}});toast('Done. The rest can wait.');}
    else if(p.k==='swap'){p.q.fz=(p.q.fz||[]).concat([{f:isDone(p.q)?FEAT.addDays(t,1):t,t:FEAT.addDays(t,29)}]).slice(-12);state.quests.push(mk('daily',p.i.title,p.i.stat,p.i.effort));state=SUGGEST.accept(state,p.i.id);c=cpSt();toast('Swapped. It starts today.');}
    else if(p.k==='small'){roadChange(p.q,p.to,-1);toast('Lighter now. See you there.');}
    else if(p.k==='remind')remSet(true,p.tm);
    c.log.push(l);c.log=c.log.slice(-20);ui.cpW=null;if(typeof jBuzz==='function')jBuzz([18,50,34]);
    if(p.k==='anchor'){save();ui.menuId=null;ui.form=true;ui.editId=p.q.id;ui.formMore=p.q.id;ui.evForm=null;ui.tab='home';ui.sub=null;window.scrollTo(0,0);render();}else commit();}});
document.addEventListener('submit',function(e){var f=e.target,v;if(f.dataset.form!=='cpnote'||!state)return;e.preventDefault();v=f.elements.t.value.trim().slice(0,120);if(v)cpSt().note={t:v,d:today()};else delete cpSt().note;cpSt().lw=ui.tab==='home'?monday():cpSt().lw;NV.lastRem='';toast(v?'Saved for a bad day.':'Removed.');commit();});
