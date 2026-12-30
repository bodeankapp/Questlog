/* Herobit: keeping track. Every own quest is one of four kinds (c.tr.k), so nobody has to think of every hobby. Loaded after app-book.js.
   reach: a number goes from where he is to where he wants to be, up or down. add: amounts add up to a total. keep: stay between a low and a high end for a number of days.
   do: parts he names himself. The number never gives XP and the app never says what it should be today: XP, chapters and chests come from the days he shows up.
   The quest is done when the goal is reached and at least half of the planned days are done (trHalf). All days done but not there yet: it simply goes on.
   c.tr: k, u unit, from, to, at, lo, hi, bw 1 = body weight (at most about 1 kg a week counts), any 1 = finish it anyway, log [[day, value]], parts [[name, day it was done]].
   One habit, not two: c.hb is the habit he already had. Then the quest makes no steps of its own and a tick of that habit is the step. c.hs: ticks count from this day, c.nj 1 = he said no to joining. */
'use strict';
var TRK={reach:['Reach','Bench 80 to 100 kg'],add:['Collect','50 hours of guitar'],keep:['Keep','Sleep 7 to 9 hours'],do:['Finish','Song: intro, solo']},TK={id:'',v:null};ICONS.trk='M4 19h16M6 15l4-4 3 3 6-7M15 7h4v4';
function trRun(id){return advRuns().filter(function(c){return c.id===id&&c.tr;})[0]||null;}
/* the running quest a habit belongs to: its own step, or a habit he already had */
function advOf(q){return advRuns().filter(function(c){return q.aq?c.id===q.aq:!!c.hb&&c.hb===q.id;})[0]||null;}
function trNum(s){s=String(s==null?'':s).replace(/\s/g,'');if(!/\d/.test(s))return NaN;if(/^[1-9]\d{0,2}([.,]\d{3})+$/.test(s))return +s.replace(/[.,]/g,'');s=Math.round(+s.replace(',','.')*100)/100;return isFinite(s)&&Math.abs(s)<1e7?s:NaN;}
function trF(n){var p=String(Math.round(n*100)/100).split('.');return p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(p[1]?','+p[1]:'');}
function trRaw(n){return n==null||n!==n?'':String(n).replace('.',',');}

/* ---------- reading what he typed ---------- */
var TR_R=/^(kgs?|kilos?|kilogram\w*|lbs?|pounds?|rating|elo|bpm|min|mins|minutes?|minuten|secs?|seconds?|seconden|wpm|cm|%)$/,TR_LIFT=/bench|squat|deadlift|press|lift|curl|row\b|bankdruk/,
  TR_N='(\\d(?:[\\d.,]*\\d)?)',TR_U='([\\u20ac$\\u00a3%]|[a-z\\u00e0-\\u00ff][a-z\\u00e0-\\u00ff\'-]*)',TR_P='([\\u20ac$\\u00a3])?\\s*'+TR_N+'\\s*(?:(?:new|more|different|good|full|nieuwe|goede)\\s+)?'+TR_U+'?',
  TR_T=/\b(in|within|for|binnen)\s+\d+\s*(days?|weeks?|months?|years?|dagen|weken|maanden|jaar)\b/gi;
function trUnit(u){return !u||/^(times?|x|keer|in|to|of|a|an|and|the|per|on|with|en|van)$/.test(u)?'times':/^(h|hrs?|hours?|uur|uren)$/.test(u)?'hours':/^(pages?|bladzijd\w*|pagina\S*)$/.test(u)?'pages':/^(\u20ac|eur|euros?)$/.test(u)?'euro':/^(kgs?|kilos?|kilogram\w*)$/.test(u)?'kg':/^(lbs?|pounds?)$/.test(u)?'lbs':/^min/.test(u)?'min':/^sec/.test(u)?'sec':u.slice(0,14);}
function trRead(t){var s=String(t||'').toLowerCase().replace(TR_T,' '),o={k:'do',u:'',parts:''},l=[],m,re=new RegExp(TR_P,'g'),r,w,two;
  while((m=re.exec(s)))l.push({n:trNum(m[2]),u:m[3]||m[1]||''});l=l.filter(function(x){return x.n===x.n;});o.n=l[0]&&l[0].n;
  two=new RegExp(TR_N+'\\s*'+TR_U+'?\\s*(?:-|\\u2013|to|and|naar|tot|en)\\s*'+TR_N).exec(s);
  if(/kcal|calor|sleep|slaap|slapen|protein|eiwit/.test(s)&&!/burn|verbrand/.test(s)){o.k='keep';o.u=/kcal|calor/.test(s)?'kcal':/sl/.test(s)?'hours':'g';
    if(two){o.lo=trNum(two[1]);o.hi=trNum(two[3]);}else if(l[0]){w=o.u==='hours'?1:Math.round(l[0].n*.05/5)*5||1;o.lo=l[0].n-w;o.hi=l[0].n+w;}return o;}
  if(!l.length){m=/:\s*(.+)$/.exec(String(t||''));if(m)o.parts=m[1];return o;}
  r=l.filter(function(x){return TR_R.test(x.u);}).pop();w=/\b(rating|elo|bpm|wpm)\b/.exec(s);if(!r&&w)r={n:l[l.length-1].n,u:w[1]};
  if(!r&&/in a row|without stopping|achter elkaar/.test(s))r=l[0];
  if(r){o.k='reach';o.u=trUnit(r.u);o.to=o.n=r.n;if(/^(kg|lbs)$/.test(o.u)&&!TR_LIFT.test(s)&&/\b(lose|losing|drop|gain\w*|weigh\w*|weight|body|afval\w*|aankom\w*|kwijt|gewicht|wegen)\b/.test(s))o.bw=1;
    if(two){o.from=trNum(two[1]);o.to=trNum(two[3]);}
    else if(/^(kg|lbs)$/.test(o.u)&&(m=/\b(lose|losing|drop|afval\w*|kwijt)\b|\b(gain\w*|aankom\w*)\b/.exec(s))){o.d=m[1]?-r.n:r.n;delete o.to;}return o;}
  r=l.filter(function(x){return x.u;})[0]||l[0];o.k='add';o.to=o.n=r.n;o.u=!r.u&&/save|saving|spaar|sparen/.test(s)?'euro':trUnit(r.u);return o;}
/* the goal without its number: "Bench press 100 kg" is called "Bench press" in the steps */
function trName(t){var n=String(t).replace(/:.*$/,'').replace(TR_T,' ').replace(new RegExp('(from\\s+|under\\s+|van\\s+)?('+TR_N+'\\s*'+TR_U+'?\\s*(-|to|naar)\\s*)?'+TR_P+'(\\s+of\\b)?','gi'),' ').replace(/\s+/g,' ').trim().replace(/\s(to|in|of|for|under|from|at|a|the|van|voor|naar)$/i,'');
  return n.length<3||/^(lose|gain|drop|weigh|save|read|keep|afvallen|aankomen)$/i.test(n)?String(t).replace(/:.*$/,'').trim():n;}
function trArea(t){t=String(t).toLowerCase();return /bench|squat|deadlift|\brun|weigh|weight|\bkg\b|\blbs\b|kcal|calor|sleep|protein|gym|push.?up|pull.?up|swim|cycl|\bkm\b|slaap|afval/.test(t)?'body':/read|book|page|chess|learn|study|elo\b|lezen|schaak|leren/.test(t)?'mind':/save|money|euro|\u20ac|client|job|course|spar/.test(t)?'career':/medit|pray|journal|gratitude/.test(t)?'spirit':'craft';}
/* everything about the goal as it stands in the sheet: what he typed, then what he tapped or changed himself */
function trOf(m){var r=trRead(m.t),f=m.f||{},g=function(k){return f[k]!=null?trNum(f[k]):r[k];},o={k:m.k||r.k};o.u=f.u!=null?String(f.u).trim().slice(0,14):r.u;o.bw=o.k==='reach'&&r.bw&&/^(kg|lbs)$/.test(o.u)?1:0;
  if(o.k==='reach'){o.from=g('from');o.d=r.d;o.to=f.to!=null?trNum(f.to):r.d!=null?o.from>=0?Math.max(0,Math.round((o.from+r.d)*100)/100):NaN:r.to!=null?r.to:r.n;}
  else if(o.k==='add')o.to=f.to!=null?trNum(f.to):r.to!=null?r.to:r.n;
  else if(o.k==='keep'){o.lo=g('lo');o.hi=g('hi');o.to=f.n!=null?Math.round(trNum(f.n)):Math.max(1,Math.round(m.w*4.9));}
  else o.parts=String(f.parts!=null?f.parts:r.parts||'').split(/[,;\n]/).map(function(x){return x.trim().slice(0,40);}).filter(Boolean).slice(0,12);
  return o;}
/* what is still missing: [field, what to say] */
function trBad(m){var o=trOf(m),ok=function(x){return x===x&&x!=null&&x>=0;};
  if(o.k==='reach'){if(!ok(o.from))return ['from','Where are you now? Fill that in first'];if(!ok(o.to))return ['to','What number do you want to reach?'];if(o.from===o.to)return ['to','Your goal is the same as where you are now'];}
  if(o.k==='add'&&!(o.to>0))return ['to','How much do you want to collect in all?'];
  if(o.k==='keep'){if(!ok(o.lo)||!(o.lo>0))return ['lo','Fill in the low end too'];if(!ok(o.hi))return ['hi','Fill in the high end too'];if(o.lo>=o.hi)return ['hi','The high end has to be more than the low end'];if(/kcal|calor/i.test(o.u)&&o.lo<1200)return ['lo','Pick at least 1.200 kcal. Too little does not count here'];if(!(o.to>0))return ['n','For how many days?'];}
  return null;}
function trNew(m){if(!String(m.t||'').trim()||trBad(m))return null;var o=trOf(m),t=today();if(o.k==='do')return o.parts.length?{k:'do',u:'',log:[],parts:o.parts.map(function(x){return [x,''];})}:null;
  return o.k==='reach'?{k:'reach',u:o.u,from:o.from,to:o.to,at:o.from,bw:o.bw,log:[[t,o.from]],parts:[]}:o.k==='add'?{k:'add',u:o.u,from:0,to:o.to,at:0,log:[],parts:[]}:{k:'keep',u:o.u,lo:o.lo,hi:o.hi,to:o.to,at:0,log:[],parts:[]};}
/* the steps of an own quest with a number: they only ask him to show up, never how much */
function trStages(m,t){var x=trOf(m),n=trName(t);if(x.k==='do'&&!x.parts.length)return advOwnStages(m.a,n);var s=x.k==='keep'?['Look after yourself today',0]:x.bw?['One good thing for your body',0]:[n.slice(0,80),20];return QB_OWN[m.a].map(function(st){return [st[0],s];});}
function trNorm(c){var x=c.tr,num=function(k){return typeof x[k]==='number'&&isFinite(x[k]);},ok;if(c.hb!==undefined&&(typeof c.hb!=='string'||!c.hb))delete c.hb;if(x===undefined)return;
  ok=x&&typeof x==='object'&&TRK.hasOwnProperty(x.k);if(ok){x.u=String(x.u==null?'':x.u).slice(0,14);x.log=(Array.isArray(x.log)?x.log:[]).filter(function(l){return Array.isArray(l)&&/^\d{4}-\d\d-\d\d$/.test(l[0])&&typeof l[1]==='number'&&isFinite(l[1]);}).slice(-800);
    x.parts=(Array.isArray(x.parts)?x.parts:[]).filter(function(p){return Array.isArray(p)&&p[0];}).map(function(p){return [String(p[0]).slice(0,40),p[1]?String(p[1]):''];}).slice(0,12);if(!num('at'))x.at=x.log.length?x.log[x.log.length-1][1]:num('from')?x.from:0;
    ok=x.k==='do'?x.parts.length>0:x.k==='keep'?num('lo')&&num('hi')&&x.lo<x.hi&&num('to')&&x.to>0:x.k==='add'?num('to')&&x.to>0:num('from')&&num('to')&&x.from!==x.to;}
  if(!ok)delete c.tr;}

/* ---------- how far ---------- */
function trIn(x,v){return v>=x.lo&&v<=x.hi;}
function trN(x){return x.k==='do'?x.parts.filter(function(p){return p[1];}).length:x.log.filter(function(l){return trIn(x,l[1]);}).length;}
/* the number that counts: his best one, and for body weight never faster than about 1 kg a week */
function trCnt(c){var x=c.tr,up=x.to>x.from,a;if(!x.bw)return x.log.reduce(function(b,l){return up?Math.max(b,l[1]):Math.min(b,l[1]);},x.at);a=Math.max(1,daysApart(c.st,today())/7)*(x.u==='lbs'?2.2:1);return up?Math.min(x.at,x.from+a):Math.max(x.at,x.from-a);}
function trThere(x,v){return x.to>x.from?v>=x.to:v<=x.to;}
function trOk(c){var x=c.tr;return !!x.any||(x.k==='reach'?trThere(x,trCnt(c)):x.k==='add'?x.at>=x.to:x.k==='keep'?trN(x)>=x.to:trN(x)>=x.parts.length);}
function trHalf(c){return Math.ceil(advTotal(c)/2);}
/* done: the goal and enough days. Without a number the last chapter decides, as always */
function trEnd(c,full){return c.tr?trOk(c)&&c.log.length>=trHalf(c):full&&c.ci===c.ch.length-1;}
function trPct(c){var x=c&&c.tr,p;if(!x)return 0;p=x.k==='reach'?(trCnt(c)-x.from)/(x.to-x.from):x.k==='add'?x.at/x.to:trN(x)/(x.k==='do'?x.parts.length:x.to);return Math.round(Math.max(0,Math.min(1,p))*100);}
function trLine(c){var x=c&&c.tr;if(!x)return '';var u=x.u?' '+x.u:'';return x.k==='reach'?x.to>x.from?trF(x.at)+' of '+trF(x.to)+u:trF(x.at)+' now, goal '+trF(x.to)+u:x.k==='add'?trF(x.at)+' of '+trF(x.to)+u:x.k==='keep'?trN(x)+' of '+trF(x.to)+' days in your range':trN(x)+' of '+x.parts.length+' parts';}
function trToday(x){var t=today(),l=x.log.filter(function(y){return y[0]===t;})[0];return l?l[1]:null;}
/* a calm word when the goal and the days are not at the same place */
function trSay(c){var x=c.tr,n;if(!x||c.fin)return '';if(trOk(c)){n=trHalf(c)-c.log.length;return n>0?'You are there! '+n+' more '+(n===1?'day opens':'days open')+' the final chest.':'';}
  if(x.k==='reach'&&x.bw&&trThere(x,x.at))return 'You are at your number. About 1 kg a week counts here, the rest waits for you.';
  return c.log.length>=advTotal(c)?'All your days are done. No rush: the quest stays open until you are there.':'';}
function trBtn(c){var x=c&&c.tr,l,v;if(!x)return '';v=x.k==='keep'?trToday(x):0;l=x.k==='reach'?trF(x.at)+' '+x.u:x.k==='add'?trF(x.at)+' of '+trF(x.to)+' '+x.u:x.k==='keep'?v==null?'Fill in '+(x.u||'today'):trF(v)+' '+x.u:trN(x)+' of '+x.parts.length+' parts';
  return '<button class="bkb tkb" data-act="tk-open" data-id="'+c.id+'" aria-label="Keep track, now '+esc(trLine(c))+'">'+ic('trk')+'<span class="num">'+esc(l.trim())+'</span></button>';}
/* on the quest itself: the number, a calm line, and the question about a double habit */
function trBox(c){var s=trSay(c),d=!c.fin&&trDouble(c);return (c.tr?'<div class="aq-bk tk-row">'+trBtn(c)+'<small>'+(c.tr.k==='add'?'Did some? Add it here.':c.tr.k==='do'?'Tick a part when it is done.':c.tr.k==='keep'?'Tap to fill in today.':'Changed? Tap it.')+'</small></div>':'')+(s?'<p class="tk-say">'+esc(s)+(c.log.length>=advTotal(c)&&!trOk(c)?' <button class="linkb" data-act="tk-any" data-id="'+c.id+'">Finish it anyway</button>':'')+'</p>':'')+
  (d?'<div class="tk-dbl"><span>Same as your habit <b>'+esc(d.title)+'</b>?</span><button class="btn sm pri" data-act="tk-join" data-id="'+c.id+'">Make it one</button><button class="btn sm" data-act="tk-nojoin" data-id="'+c.id+'">No</button></div>':'');}

/* ---------- one habit, not two ---------- */
function trFree(){return state.quests.filter(function(q){return q.kind==='daily'&&!q.aq&&!q.sq&&!q.done&&!advRuns().some(function(c){return c.hb===q.id;});});}
var TR_STOP=/^(play|make|want|more|every|each|day|days|daily|hour|hours|minute|minutes|week|times|with|from|less|lose|gain|time|the|and|for|get|out|per|new|kcal|page|pages|practi[cs]e|learn|start|finish|reach|keep|good|better|today)$/;
function trWords(t){return String(t).toLowerCase().split(/[^a-z\u00e0-\u00ff]+/).filter(function(w){return w.length>2&&!TR_STOP.test(w);}).map(function(w){return w.length>5?w.replace(/([a-z])\1ing$/,'$1').replace(/ing$/,''):w;});}
/* different words for the same thing: a bench press goal belongs to the habit "Gym" */
var TR_KIN=[/\b(gym|work ?outs?|weights?( ?lift\w*)?|weight ?train\w*|strength|lift\w*|fitness|bench\w*|squats?|dead ?lifts?|overhead press|barbell|dumb ?bells?|pull ?-?ups?|push ?-?ups?|muscles?|sportschool|krachttraining|train(ing)?|trainen|sporten)\b/i,
  /\b(run|runs|running|jog\w*|marathon|[0-9]+ ?k|5 ?km|10 ?km|hardlopen|rennen)\b/i,/\b(read\w*|books?|pages|lezen|boek\w*)\b/i,
  /\b(guitar|piano|drums?|violin|bass|ukulele|sing\w*|songs?|music|instrument|gitaar|muziek)\b/i,/\b(draw\w*|sketch\w*|paint\w*|art|illustrat\w*|tekenen|schilderen)\b/i,
  /\b(kcal|calories?|diet|eat\w*|meals?|protein|nutrition|food|eten|dieet)\b/i,/\b(sleep\w*|bed|bedtime|slapen)\b/i,/\b(film\w*|cinematograph\w*|video\w*|camera|edit(ing)?)\b/i,/\b(chess|schaken|elo)\b/i,
  /\b(walk\w*|steps|wandelen|stappen)\b/i,/\b(cycl\w*|bike|biking|fietsen)\b/i,/\b(swim\w*|zwemmen)\b/i,/\b(meditat\w*|mindful\w*|breath\w*)\b/i,/\b(writ(e|ing)|novel|blog|schrijven)\b/i,/\b(cod(e|ing)|program\w*)\b/i];
function trKin(t){return TR_KIN.filter(function(r){return r.test(t);});}
function trFit(bp,t){var b=qbById(bp),l=trFree(),r,A;if(b){try{r=new RegExp(b.k,'i');}catch(e){return null;}return l.filter(function(q){return r.test(q.title);})[0]||null;}
  A=trWords(t);r=trKin(t);return l.filter(function(q){return trWords(q.title).some(function(w){return A.some(function(a){return a===w||a.length>3&&w.length>3&&(a.indexOf(w)===0||w.indexOf(a)===0);});});})[0]||l.filter(function(q){return r.some(function(x){return x.test(q.title);});})[0]||null;}
function trDouble(c){return c.hb||c.nj?null:trFit(c.bp,c.t);}
function trDays(h){return restricted(h)?h.days.length:7;}
/* the habit of a linked quest. Is it gone? Then the quest quietly goes back to its own steps */
function trHab(c){if(!c.hb)return null;var h=byId(c.hb),t=today();if(h&&h.kind==='daily'&&!h.done)return h;delete c.hb;delete c.hs;c.nj=1;c.log.forEach(function(l){if(l[0]===t)l[1]=9;});if(!c.fin)advWeek(c);return null;}
/* the week of a linked quest is simply the days of the habit */
function trWeek(c,days){var h=byId(c.hb),S=c.ch[c.ci].s.length,k=c.log.length;return (h?days.filter(function(d){return FEAT.onDay(h,d);}):[]).map(function(d){return {d:d,a:(k++)%S};});}
function trPlan(c){var t=today(),old=c.plan.filter(function(p){return p.d<t||advIsDone(c,p);}),had=c.log.some(function(l){return l[0]===t;});c.plan=old.concat(c.fin?[]:trWeek(c,advDays(had?FEAT.addDays(t,1):t,FEAT.addDays(c.wk,6))));}
function trA(c,d){var p=c.plan.filter(function(x){return x.d===d;})[0];return p?p.a:c.log.length%c.ch[c.ci].s.length;}
/* the habit he ticks for this quest today, or null when today is free */
function stepHabit(c){var t=today(),h,p,l;if(!c)return null;l=c.log.filter(function(x){return x[0]===t;})[0];if(c.hb){h=byId(c.hb);return h&&(isDone(h)||dueToday(h))?h:null;}p=advOpenPlan(c).filter(function(x){return x.d===t;})[0];return p||l?byId(advStepId(c,p?p.a:l[1]))||null:null;}
function trStep(c){if(c.pg)return bkGoal(c);var t=today(),l=c.log.filter(function(x){return x[0]===t;})[0],S=c.ch[c.ci].s;return S[(l?l[1]:trA(c,t))%S.length][0];}
/* start: what the sheet chose goes into the new quest */
function trStart(c,m){var x=m.bp?null:trNew(m),h=m.hb&&byId(m.hb);if(x)c.tr=x;if(h){c.hb=h.id;c.hs=today();}else if(m.hbt)c.nj=1;}
/* a quest that ran next to the same habit: one habit from now on, with the longest streak. Nothing he earned goes away */
function trJoin(c,h){var t=today(),own=state.quests.filter(function(q){return q.aq===c.id;}).concat(c.park),best=own.reduce(function(b,q){return Math.max(b,liveStreak(q));},0),hs=liveStreak(h),last=own.reduce(function(b,q){return q.lastDone&&q.lastDone>b?q.lastDone:b;},''),now=own.filter(function(q){return q.lastDone===t;})[0],top=Math.max(best,hs);
  if(now&&h.lastDone!==t){h.undo={day:t,streak:Math.max(hs,best-1),lastDone:now.undo&&now.undo.lastDone>(h.lastDone||'')?now.undo.lastDone:h.lastDone,graceAt:h.graceAt||null};h.lastDone=t;h.lastXp=now.lastXp;h.lastGold=now.lastGold;h.lastSh=now.lastSh|0;if(now.px)h.px=now.px;top=Math.max(best,hs+1);
    (state.activity||[]).forEach(function(e){if(e.d===t&&e.key==='q'+now.id)e.key='q'+h.id;});}
  else if(best>hs&&last>(h.lastDone||'')){h.lastDone=last;h.lastXp=0;h.lastGold=0;h.lastSh=0;h.undo=null;delete h.px;}
  if(top>hs)h.streak=top;own.forEach(function(q){delete state.timers['q'+q.id];});state.quests=state.quests.filter(function(q){return q.aq!==c.id;});c.park=[];c.hb=h.id;c.hs=t;
  if(c.dpw!==trDays(h))advDpw(c,trDays(h));else trPlan(c);state=FEAT.recordDay(state,t);commit();}

/* ---------- the start sheet ---------- */
/* "You already do X" with a switch, and a plain list to pick from. Sets m.hb and the days that go with it */
function trHabBox(m){var l=trFree(),h;if(!l.length){m.hb='';return '';}if(!m.hbt){h=trFit(m.bp,m.t);m.hb=h?h.id:'';}h=m.hb&&byId(m.hb);if(m.hb&&!h)m.hb='';
  if(h){if(m.d0==null)m.d0=m.d;m.d=trDays(h);}else if(m.d0!=null){m.d=m.d0;delete m.d0;}
  if(m.pk)return '<div class="tk-hb"><b>Which habit?</b><div class="tk-pk">'+l.map(function(q){return '<button class="chip" data-act="tk-hb" data-id="'+q.id+'" aria-pressed="'+(q.id===m.hb)+'">'+esc(q.title)+'</button>';}).join('')+'</div><button class="linkb" data-act="tk-hb" data-id="">None of these</button></div>';
  h=h||m.hbo&&byId(m.hbo);return h?'<div class="tk-hb"><button class="tk-sw" role="switch" aria-checked="'+!!m.hb+'" data-act="tk-hb" data-id="'+(m.hb?'':h.id)+'"><span>You already do <b>'+esc(h.title)+'</b>.<small>'+(m.hb?'This quest uses it. One tick, one streak.':'The quest gets its own steps.')+'</small></span><i aria-hidden="true"></i></button><button class="linkb" data-act="tk-pk">Use another habit</button></div>':
    '<button class="linkb tk-pb" data-act="tk-pk">Use a habit I already have</button>';}
function trSeg(l,cur,act,f){return '<div class="aq-seg" role="group">'+l.map(function(x){return '<button data-act="'+act+'" data-id="'+x+'" aria-pressed="'+(x===cur)+'">'+f(x)+'</button>';}).join('')+'</div>';}
function trFields(m){var o=trOf(m),f=m.f||{},I=function(k,lb,v,ph,txt){return '<label class="f"><span class="cap">'+lb+'</span><input type="text" id="tk-'+k+'" data-tk="'+k+'" maxlength="'+(k==='parts'?300:14)+'" autocomplete="off"'+(txt?'':' inputmode="decimal"')+' placeholder="'+(ph||'')+'" value="'+esc(f[k]!=null?f[k]:txt?v||'':trRaw(v))+'"></label>';},U=I('u','Unit',o.u,o.k==='add'?'hours':'kg',1);
  return '<div class="tk-f k-'+o.k+'">'+(o.k==='reach'?I('from','Now',o.from,'0')+I('to','Goal',o.to,o.d?(o.d<0?'\u2212':'+')+trF(Math.abs(o.d)):'0')+U:o.k==='add'?I('to','How much in all?',o.to,'50')+U:o.k==='keep'?I('lo','At least',o.lo,'0')+I('hi','At most',o.hi,'0')+U+I('n','Days in your range',o.to,'20'):I('parts','Name the parts, if you like',o.parts.join(', '),'Intro, verse, solo',1))+'</div>';}
function trLoad(m){var n=advSum(advBuild(m),m.d).n,x=trNew(m);return n+' days to show up'+(x?', and your goal at the end. Half of the days is enough if you get there sooner.':'.');}
function trBody(m){if(!m.sk&&m.t&&!m.ed)m.a=trArea(m.t);var o=trOf(m),ws=[2,4,8,12,26],keep=o.k==='keep',ds=keep?[3,4,5,6,7]:m.a==='body'?[1,2,3,4]:[1,2,3,4,5,6,7],kg=o.bw?Math.abs(o.d||o.from-o.to)/(o.u==='lbs'?2.2:1)||8:8,w=o.k==='reach'?ws.filter(function(x){return x>=Math.max(8,kg);})[0]||26:4,d=keep?7:3,full=advRuns().length>=ADV_MAX,hb;
  if(m.wa==null){m.wa=m.w;m.da=m.d;}if(m.w===m.wa)m.w=m.wa=w;if(m.d0==null&&m.d===m.da)m.d=m.da=d;hb=trHabBox(m);if(!m.hb&&ds.indexOf(m.d)<0)m.d=ds[ds.length-1];
  return '<div class="tk-ks" role="group" aria-label="What kind of goal is it?">'+Object.keys(TRK).map(function(k){return '<button data-act="tk-k" data-id="'+k+'" aria-pressed="'+(k===o.k)+'"><b>'+TRK[k][0]+'</b><small>'+TRK[k][1]+'</small></button>';}).join('')+'</div>'+trFields(m)+hb+
   '<div class="cap">How long?</div>'+trSeg(ws,m.w,'aq-w',function(x){return advLen(x).replace(' weeks',' wk').replace(' months',' mo');})+(m.hb?'':'<div class="cap">Days a week</div>'+trSeg(ds,m.d,'aq-d',function(x){return x;}))+
   '<p class="small aq-ld" id="aq-ld">'+trLoad(m)+'</p>'+(full?'<p class="small muted">You have '+ADV_MAX+' quests running. Pause one to start this.</p>':'')+'<button class="btn pri full" data-act="aq-accept"'+(full?' disabled':'')+'>Start</button>'+
   '<button class="linkb tk-mo" data-act="tk-more" aria-expanded="'+!!m.more+'">Skills and picture'+ic('chev')+'</button>'+(m.more?'<div class="cap">What does it grow? Up to '+SK_MAX+'</div><div class="aq-seg" role="group">'+STATS.map(function(s){return '<button data-act="aq-area" data-id="'+s[0]+'" aria-pressed="'+(advSk(m).indexOf(s[0])>=0)+'">'+s[1]+'</button>';}).join('')+'</div><div class="cap">Your picture</div><div class="aq-bgs" role="group">'+ADV_BGS.map(function(x){return '<button data-act="aq-bg" data-id="'+x+'" aria-label="'+esc((bgById(x)||{}).name||x)+'" aria-pressed="'+(x===(m.bg||ADV_AREA[m.a]))+'" style="background-image:url('+advPic(x+'-s')+')"></button>';}).join('')+'</div>':'')+
   '<div class="aq-hd"><div class="cap">Your road</div><button class="linkb" data-act="aq-edit">'+(m.edit?'Done':'Change steps')+'</button></div><ol class="aq-road" id="aq-prev">'+advPrev(m)+'</ol>'+advPrize(m.a,advOwnWin(m.a));}
function trSheet(m){return '<div class="aq-sheet"><div class="is-h"><div><h2>Your own quest</h2></div><button class="x" data-act="close" aria-label="Close">\u00d7</button></div><label class="f"><span class="cap">What do you want to achieve?</span><input type="text" id="aq-t" maxlength="60" autocomplete="off" placeholder="Bench press 100 kg" value="'+esc(m.t||'')+'"></label><div id="tk-b">'+trBody(m)+'</div></div>';}

/* ---------- filling in a number ---------- */
function trStepBy(x){return /kcal|calor/i.test(x.u)?50:x.k==='reach'&&/^(kg|km)$/i.test(x.u)||/^(hours?|h)$/i.test(x.u)?.5:1;}
function trScale(x){var g=(x.hi-x.lo);return [Math.max(0,x.lo-g),x.hi+g];}
function trPos(c,v){var x=c.tr,s,p;if(x.k==='keep'){s=trScale(x);p=v==null?null:(v-s[0])/(s[1]-s[0]);}else p=x.k==='add'?(x.at+(v||0))/x.to:((v==null?x.at:v)-x.from)/(x.to-x.from);return p==null?null:Math.max(0,Math.min(1,p))*100;}
function trText(c,v){var x=c.tr,u=x.u?' '+x.u:'';if(x.k==='keep')return v==null?'The green part is your own range: '+trF(x.lo)+' to '+trF(x.hi)+u+'.':trIn(x,v)?'In your range. This day counts.':(v<x.lo?'Under':'Over')+' your range, so this day does not count. No harm done.';
  if(x.k==='add')return v?trF(Math.max(0,x.at+v))+' of '+trF(x.to)+u+(x.at+v>=x.to?'. That is your goal!':'.'):(trToday(x)?'Today: '+trF(trToday(x))+u+'. ':'')+trF(x.at)+' of '+trF(x.to)+u+' so far.';
  if(v==null)return '';if(x.bw)return 'Weight goes up and down a little every day. That is normal.';return trThere(x,v)?'That is your goal!':trF(Math.abs(x.to-v))+u+' to go.';}
/* the last numbers as one small line */
function trChart(x){var l=x.log.slice(-14),v=l.map(function(y){return y[1];}),a,b,P;if(l.length<2)return '';a=Math.min.apply(null,v);b=Math.max.apply(null,v);if(x.k==='keep'){a=Math.min(a,x.lo);b=Math.max(b,x.hi);}if(a===b){a--;b++;}
  P=v.map(function(y,i){return [(6+i*288/(v.length-1)).toFixed(1),(46-(y-a)/(b-a)*38).toFixed(1)];});var Y=function(y){return 46-(y-a)/(b-a)*38;};
  return '<div class="tk-h"><svg viewBox="0 0 300 54" role="img" aria-label="Your last '+l.length+' numbers, from '+trF(v[0])+' to '+trF(v[v.length-1])+'">'+(x.k==='keep'?'<rect class="z" x="0" width="300" y="'+Y(x.hi).toFixed(1)+'" height="'+(Y(x.lo)-Y(x.hi)).toFixed(1)+'"/>':'')+'<polyline points="'+P.map(function(p){return p.join();}).join(' ')+'"/><circle cx="'+P[P.length-1][0]+'" cy="'+P[P.length-1][1]+'" r="4.5"/></svg><div><span class="num">'+dayLabel(l[0][0])+': '+trF(v[0])+'</span><span class="num">'+dayLabel(l[l.length-1][0])+': '+trF(v[v.length-1])+'</span></div></div>';}
SHEETS.track=function(m){var c=trRun(m.id),x,s,z,B;if(!c)return '';x=c.tr;
  var head='<div class="is-h"><div><h2>'+(x.k==='do'?'What is done?':x.k==='add'?'How much today?':x.k==='keep'?'How much today?':'Where are you now?')+'</h2><p>'+esc(c.t)+'</p></div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>';
  if(x.k==='do')return head+'<div class="tk-ps">'+x.parts.map(function(p,i){return '<button data-act="tk-part" data-id="'+i+'" aria-pressed="'+!!p[1]+'"><span class="check" aria-pressed="'+!!p[1]+'">'+ic('check')+'</span><b>'+esc(p[0])+'</b></button>';}).join('')+'</div><button class="btn pri full" data-act="close">Done</button>';
  z=x.k==='keep'?trScale(x):0;s=trPos(c,TK.v);B=function(d,t){return '<button class="btn" data-act="tk-add" data-id="'+d+'" aria-label="'+t+'">'+(d<0?'\u2212':'+')+'</button>';};
  return head+'<div class="bk tk"><div class="bk-n">'+B(-1,'Less')+'<label><span class="sr">'+esc(x.u||'Number')+'</span><input id="tk-in" class="num" type="text" inputmode="decimal" autocomplete="off" maxlength="9" placeholder="0" value="'+trRaw(TK.v)+'"></label>'+B(1,'More')+'</div><div class="bk-of">'+esc(x.u)+'</div>'+
   '<div class="tk-bar'+(x.k==='keep'?' zone':'')+(s==null?' none':'')+'" style="--p:'+(s||0).toFixed(1)+'%'+(z?';--a:'+((x.lo-z[0])/(z[1]-z[0])*100).toFixed(1)+'%;--b:'+((x.hi-z[0])/(z[1]-z[0])*100).toFixed(1)+'%':'')+'" aria-hidden="true"><i></i><u></u></div>'+
   '<div class="tk-e num'+(z?' zone':'')+'"'+(z?' style="--a:'+((x.lo-z[0])/(z[1]-z[0])*100).toFixed(1)+'%;--b:'+((x.hi-z[0])/(z[1]-z[0])*100).toFixed(1)+'%"':'')+'><span>'+trF(z?x.lo:x.k==='add'?0:x.from)+'</span><span>'+trF(z?x.hi:x.to)+'</span></div>'+
   '<p class="bk-t" aria-live="polite">'+esc(trText(c,TK.v))+'</p>'+(x.k==='add'?'':trChart(x))+(x.log.length>(x.k==='reach'?1:0)?'<button class="linkb tk-un" data-act="tk-un">Remove the last one</button>':'')+'</div><button class="btn pri full" data-act="tk-save">Save</button>';};
function trOpen(id){var c=trRun(id),x;if(!c)return;x=c.tr;TK.id=id;TK.v=x.k==='reach'?x.at:x.k==='keep'?trToday(x):null;ui.modal={type:'track',id:id};render();}
function trPut(v,from){var c=trRun(TK.id),el,s,x;if(!c)return;x=c.tr;if(v!=null){v=Math.round(v*100)/100;v=Math.max(x.k==='add'?-(trToday(x)||0):0,Math.min(1e6,v));}TK.v=v;el=document.getElementById('tk-in');if(el&&!from)el.value=trRaw(v);
  s=trPos(c,v);el=document.querySelector('.tk-bar');if(el){el.classList.toggle('none',s==null);el.style.setProperty('--p',(s||0).toFixed(1)+'%');}el=document.querySelector('.tk .bk-t');if(el)el.textContent=trText(c,v);}
function trSave(id,v){var c=trRun(id),x,t=today(),l;if(!c||v==null||v!==v)return;x=c.tr;l=x.log.filter(function(y){return y[0]===t;})[0];
  if(x.k==='add'){v=Math.max(-(l?l[1]:0),v);x.at=Math.max(0,Math.round((x.at+v)*100)/100);v=Math.round(((l?l[1]:0)+v)*100)/100;}else x.at=v;
  if(l)l[1]=v;else x.log.push([t,v]);if(x.log.length>800)x.log.shift();commit();}
/* a wrong number: take the last one out again */
function trUndo(c){var x=c.tr,l;if(x.log.length<=(x.k==='reach'?1:0))return;l=x.log.pop();x.at=x.k==='add'?Math.max(0,Math.round((x.at-l[1])*100)/100):x.log.length?x.log[x.log.length-1][1]:0;commit();}

/* ---------- taps ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="tk-"]');if(!b||!state||b.disabled)return;var k=b.dataset.act.slice(3),id=b.dataset.id,m=ui.modal,c,x,h;
  if(k==='open')trOpen(id);
  else if(k==='add'&&(c=trRun(TK.id))){x=c.tr;trPut((TK.v!=null?TK.v:x.k==='keep'?x.log.length?x.log[x.log.length-1][1]:x.lo:0)+ +id*trStepBy(x));if(typeof jBuzz==='function')jBuzz(8);}
  else if(k==='save'&&(c=trRun(TK.id))){if(TK.v==null){var f=document.getElementById('tk-in');if(f)f.focus();return;}ui.modal=null;trSave(c.id,TK.v);c=trRun(TK.id);if(c&&!c.fin&&!ui.modal)toast('Saved. '+(trSay(c)||trLine(c)));}
  else if(k==='un'&&(c=trRun(TK.id))){trUndo(c);trOpen(c.id);}
  else if(k==='part'&&(c=trRun(TK.id))&&(x=c.tr.parts[+id])){x[1]=x[1]?'':today();commit();}
  else if(k==='any'&&(c=trRun(id))){c.tr.any=1;commit();}
  else if(k==='join'&&(c=advRuns().filter(function(y){return y.id===id;})[0])&&(h=trDouble(c))){trJoin(c,h);toast('One habit now. Your streak is safe.');}
  else if(k==='nojoin'&&(c=advRuns().filter(function(y){return y.id===id;})[0])){c.nj=1;commit();}
  else if(m&&m.type==='advq'){if(k==='k'){m.k=id;m.ed=null;}else if(k==='more')m.more=!m.more;else if(k==='pk')m.pk=!m.pk;else if(k==='hb'){m.hbo=id||m.pk?id:m.hb;m.hb=id;m.hbt=1;m.pk=false;if(m.p&&qbById(m.bp)){trHabBox(m);m.w=advPBest(advPages(qbById(m.bp),m),m.d);}}render();}});
document.addEventListener('input',function(e){var t=e.target,m=ui.modal,b,o,el;if(t.id==='tk-in'){o=trNum(t.value);trPut(o===o?o:null,1);return;}if(!m||m.type!=='advq'||m.bp)return;
  if(t.id==='aq-t'){m.t=t.value;if(!m.edit){b=document.getElementById('tk-b');if(b)b.innerHTML=trBody(m);}return;}
  if(t.dataset.tk){(m.f=m.f||{})[t.dataset.tk]=t.value;if(!t.value&&t.dataset.tk!=='parts'&&t.dataset.tk!=='u')m.f[t.dataset.tk]='';o=trOf(m);if(t.dataset.tk==='from'&&m.f.to==null&&(el=document.getElementById('tk-to')))el.value=trRaw(o.to);el=document.getElementById('aq-ld');if(el)el.textContent=trLoad(m);}});
