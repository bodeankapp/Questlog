/* Herobit: constants, small helpers, saving and loading, hero stats, streaks, theme. Part 1 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
var KEY='life-questlog-v1',TKEY='ql-timer-v1';
var STATS=[['body','Body'],['mind','Mind'],['craft','Craft'],['career','Career'],['spirit','Spirit']];
var CADENCE=[['daily','Daily'],['weekly','Weekly'],['monthly','Monthly'],['yearly','Yearly']];
var CAD={daily:1,weekly:1,monthly:1,yearly:1};
var LOCKN={weekly:[5,'perfect days'],monthly:[3,'perfect weeks'],yearly:[12,'perfect months']}; /* hard-lock rules: a locked goal can only be ticked once its streak is earned */
var PER={daily:'day',weekly:'week',monthly:'month',yearly:'year'};
var UNIT={daily:10,weekly:25.5,monthly:80,yearly:300,side:20,main:100};
var EFFORT=[[1,'Easy'],[2,'Medium'],[3,'Hard'],[5,'Epic']];
var KINDS=[['daily','Daily habit'],['weekly','Weekly goal'],['monthly','Monthly goal'],['yearly','Yearly goal'],['main','Main quest'],['side','Side quest']];
var SUB_XP=5,MAXBAG=60,SLOTS=LOOT.SLOTS;
var SLOTNAME={weapon:'Weapon',helm:'Helm',chest:'Chest',legs:'Legs',boots:'Boots',trinket:'Trinket'};
var SK=['atk','spd','def','hp','crit','luck'],SKL={atk:'ATK',spd:'SPD',def:'DEF',hp:'HP',crit:'CRIT',luck:'LUCK'};
var MYTHIC_COLOR=MYTHIC.COLOR;
var ICONS={
  folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  flame:'M12 3c.6 3 4 5 4 9.2A4 4 0 0 1 8 13c0-1.8.8-3 2-4 0 1.6.7 2.6 1.6 2.9C12.2 9 11.6 6 12 3z',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',snow:'M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5',
 home:'M3 11l9-8 9 8v10H3z',plan:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',plus:'M12 5v14M5 12h14',quests:'M5 4h14v16H5zM9 10l2 2 4-4M9 16h6',dungeon:'M12 2l8 10-8 10-8-10zM12 8l3 4-3 4-3-4z',
 hero:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',more:'M4 6h16M4 12h16M4 18h16',
 journal:'M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM9 8h6',focus:'M12 21a8 8 0 100-16 8 8 0 000 16zM12 9v4l3 2',
 trophy:'M7 4h10v5a5 5 0 01-10 0zM5 5H3v2a3 3 0 003 3M19 5h2v2a3 3 0 01-3 3M10 15h4v4h-4zM8 21h8',
 paw:'M12 15c-3 0-5 2-5 4 0 1.5 1.5 2 3 2h4c1.5 0 3-.5 3-2 0-2-2-4-5-4zM6 11a1.5 2 0 100-4 1.5 2 0 000 4zM18 11a1.5 2 0 100-4 1.5 2 0 000 4zM10 8a1.5 2 0 100-4 1.5 2 0 000 4zM14 8a1.5 2 0 100-4 1.5 2 0 000 4z',
 quote:'M7 7h4v4H8c0 2 1 3 3 3M15 7h4v4h-3c0 2 1 3 3 3',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
 bulb:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z',chest:'M3 10h18v9H3zM3 10a9 6 0 0118 0M12 10v4',
 mic:'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4M9 21h6',check:'M4 10.5l4 4 8-9',sword:'M4 20l3-3M7 17l-2-2M7 17l2 2M9 15L19 5V3h-2L7 13',helm:'M5 14a7 7 0 0114 0v5h-4v-3H9v3H5z',armor:'M7 4L3 7l2 4h2v9h10v-9h2l2-4-4-3-2 2h-4z',legs:'M7 3h10l1 18h-5l-1-9-1 9H6z',boots:'M8 3h5v9l6 3v5H5v-5l3-2z',gem:'M12 3l3 6 6 1-4.500 4.500 1 6.500L12 18l-5.500 3 1-6.500L3 10l6-1z',sync:'M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4',chev:'M9 6l6 6-6 6'};
/* days in a row the app was opened; the flame in the top line of Home shows it */
function loginDays(){var t=today(),l=state.login||{};return (l.last===t||l.last===FEAT.addDays(t,-1))?(l.streak||0):0;}
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';}

var state=null,ui={timerAlert:[],timerEdit:null,arena:null,fighting:false,vRot:true,tab:'home',sub:null,seg:'today',hGoal:'daily',pDate:null,pMonth:null,pYear:null,evForm:null,evMenu:null,evConfirm:null,form:false,formKind:null,editId:null,menuId:null,confirmId:null,modal:null,cq:'all',jDate:null,jEdit:null,jDraft:'',jMood:3,jTags:'',fPreset:'pomodoro',fStat:'mind',fLabel:'',importMsg:'',report:'',flash:false,openDone:false};
var checking=false,toastTimer=null,tick=null,winCache={};

function $(s){return document.querySelector(s);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function rid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function today(){return FEAT.dateKey(Date.now());}
function monday(){return FEAT.mondayOf(today());}
function evById(id){return state.events.filter(function(e){return e.id===id;})[0];}
function byId(id){return state.quests.filter(function(q){return q.id===id;})[0];}
function statName(k){if(!k)return 'Overall';return (STATS.filter(function(s){return s[0]===k;})[0]||[0,k])[1];}
function compOpen(n){var r=COMP.unlocked(n),o=(state&&state.compOwned)||[];o.forEach(function(id){if(r.indexOf(id)<0)r.push(id);});if(state&&state.sea&&state.sea.won)COMP.LIST.forEach(function(c){if(c.sea&&state.sea.won[c.id])r.push(c.id);});return r;} /* unlocked now, plus any you already had before the unlock counts went up */
function cB(){try{var un=compOpen(achCount()),me=un.indexOf(state.companion)>=0?state.companion:'',b=me?petBoost(me):{};petBonds(un).forEach(function(id){if(id===me)return;var h=petBond(id);Object.keys(h).forEach(function(k){b[k]=Math.round(((b[k]||0)+h[k])*10)/10;});});return b;}catch(e){return {};}} /* the companion with you, plus half of every companion at the highest level */
function cbm(k){return 1+(cB()[k]||0)/100;} /* active companion boost as a multiplier */
function unit(q){return UNIT[q.kind]*q.effort*cbm('xp');}
function pad(n){return String(n).padStart(2,'0');}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function keyFor(kind,d){d=d||new Date();
  if(kind==='daily')return ymd(d);
  if(kind==='weekly'){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return ymd(x);}
  if(kind==='monthly')return d.getFullYear()+'-'+pad(d.getMonth()+1);
  return String(d.getFullYear());}
function prevKey(kind){var d=new Date();
  if(kind==='daily')return ymd(new Date(d.getFullYear(),d.getMonth(),d.getDate()-1));
  if(kind==='weekly')return keyFor('weekly',new Date(d.getFullYear(),d.getMonth(),d.getDate()-7));
  if(kind==='monthly')return keyFor('monthly',new Date(d.getFullYear(),d.getMonth()-1,1));
  return String(d.getFullYear()-1);}
function isDone(q){return q.lastDone===keyFor(q.kind);}
function dayStat(dk){var t=today(),h;if(dk>t)return null;
  if(dk===t){var dq=state.quests.filter(function(q){return q.kind==='daily'&&(FEAT.onDay(q,dk)||q.lastDone===dk);});return {done:dq.filter(function(q){return q.lastDone===dk;}).length,total:dq.length};}
  h=state.history&&state.history[dk];return h?{done:h.dailiesDone||0,total:h.dailiesTotal||0}:{done:0,total:0,none:true};}
function dayPerfect(dk){var t=today(),h;if(dk>t)return false;if(state.perfFix&&state.perfFix[dk])return true; /* 3+ dailies due that day and all done; today is read live; days you marked count too */
  h=dayStat(dk);return !!(h&&h.total>=FEAT.MIN_PERFECT&&h.done>=h.total);}
function perfDays(mon){var n=0,i;for(i=0;i<7;i++)if(dayPerfect(FEAT.addDays(mon,i)))n++;return n;}
/* perfect months do not follow the calendar: 3 perfect weeks make one, whenever he starts. One missed week is forgiven, two in a row put the count to the next one back to 0.
   Months he has earned stay for good and add up; 12 of them make a perfect year.
   m = the calendar months ('2027-01') in which he earned them, n = weeks towards the next, miss = the last full week was missed, w = the weeks that count now */
function firstDay(){var t=today();return Object.keys(state.history||{}).concat(Object.keys(state.perfFix||{})).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k)&&k<=t;}).sort()[0];}
function perfRun(){var f=firstDay(),now=FEAT.mondayOf(today()),o={m:[],n:0,miss:false,w:[]},k=0,mon,i,c,d;if(!f)return o;
  for(mon=FEAT.mondayOf(f);mon<=now&&k<1500;mon=FEAT.addDays(mon,7),k++){c=0;d='';for(i=0;i<7&&c<5;i++){d=FEAT.addDays(mon,i);if(dayPerfect(d))c++;}
    if(c>=5){o.n++;o.miss=false;o.w.push(mon);if(o.n===3){o.m.push(d.slice(0,7));o.n=0;o.w=[];}}
    else if(mon<now){if(o.miss||!o.n){o.n=0;o.w=[];o.miss=false;}else o.miss=true;}}
  return o;}
/* every perfect month is used once: for the goal and the monthly chest of one calendar month (state.mused, state.mchests), and 12 of them for a yearly goal (state.yused). What is left over waits */
function monthsFree(run){var used=Object.keys(state.mused||{}),op=Object.keys(state.mchests||{}).filter(function(k){return used.indexOf(k)<0;}),free=(run||perfRun()).m.slice();
  used.concat(op).sort().forEach(function(k){if(free.length&&free[0]<=k)free.shift();});return free.length;}
function monthUsed(ym){return !!((state.mused&&state.mused[ym])||(state.mchests&&state.mchests[ym]));}
function weeksNow(){var r=perfRun(),ym=today().slice(0,7);return monthUsed(ym)||monthsFree(r)>0?3:r.n;}
function yearNow(){var y=today().slice(0,4),u=Object.keys(state.yused||{}),n=perfRun().m.length;return u.indexOf(y)>=0?12:Math.min(12,Math.max(0,n-12*u.length));}
var REQT=[['none','No requirement'],['perfect','Perfect days, weeks or months (weekly, monthly, yearly goals)'],['count','Complete a habit a number of times'],['work','Finish workouts (Workouts tool)'],['after','Another quest is done first'],['date','Not before a date and time'],['streak','Keep a habit streak']];
var PTXT={daily:'today',weekly:'this week',monthly:'this month',yearly:'this year'};
function doneNow(q){return CAD[q.kind]?isDone(q):!!q.done;}
function actRange(q){var t=today(),m;if(q.kind==='daily')return [t,t];if(q.kind==='weekly'){m=FEAT.mondayOf(t);return [m,FEAT.addDays(m,6)];}if(q.kind==='monthly')return [t.slice(0,7)+'-01',t.slice(0,7)+'-31'];if(q.kind==='yearly')return [t.slice(0,4)+'-01-01',t.slice(0,4)+'-12-31'];return ['0000-00-00','9999-99-99'];}
function actCountFor(q,a){var r=actRange(q),n=0;(state.activity||[]).forEach(function(e){if(e.d<r[0]||e.d>r[1])return;if(a==='any'?e.k==='habit':e.key==='q'+a)n++;});return n;}
/* "workouts done" is kept as {t:'count',a:WOREQ,n}: a version from before it does not know that habit, so it leaves the goal open and keeps the rule. Every finished workout of the
   Workouts tool counts on the day it stands on, also two on one day. WOPLUS = the day of the workout that is being finished right now, to see what it would unlock */
var WOREQ='wo:done',WOPLUS='';
function woReq(q){return (q.req||[]).filter(function(r){return r.t==='count'&&r.a===WOREQ;})[0]||null;}
function woCountFor(q){var r=actRange(q);return ((state.wo&&state.wo.h)||[]).concat(WOPLUS?[{d:WOPLUS}]:[]).filter(function(h){return h.d>=r[0]&&h.d<=r[1];}).length;}
function reqItems(q){var out=[],t=today(),per=PTXT[q.kind]?' '+PTXT[q.kind]:'',need,have;
  if(q.lock&&LOCKN[q.kind]){need=LOCKN[q.kind][0];have=q.kind==='weekly'?perfDays(FEAT.mondayOf(t)):q.kind==='monthly'?weeksNow():yearNow();
    out.push({ok:have>=need,have:Math.min(have,need),need:need,chip:Math.min(have,need)+'/'+need+' '+LOCKN[q.kind][1],label:'Get '+need+' '+LOCKN[q.kind][1]+(q.kind==='weekly'?per:'')});}
  (q.req||[]).forEach(function(r){var tq,h,nm;
    if(r.t==='count'&&r.a===WOREQ){h=woCountFor(q);out.push({ok:h>=r.n,have:Math.min(h,r.n),need:r.n,chip:Math.min(h,r.n)+'/'+r.n+(r.n===1?' workout':' workouts'),label:'Finish '+r.n+(r.n===1?' workout':' workouts')+' in the Workouts tool'+per});}
    else if(r.t==='count'){tq=r.a==='any'?null:byId(r.a);if(r.a!=='any'&&!tq)return;h=actCountFor(q,r.a);
      out.push({ok:h>=r.n,have:Math.min(h,r.n),need:r.n,chip:Math.min(h,r.n)+'/'+r.n+(r.a==='any'?' habits done':' times'),label:(r.a==='any'?'Complete any daily habit ':'Complete "'+tq.title+'" ')+r.n+(r.n===1?' time':' times')+per});}
    else if(r.t==='after'){tq=byId(r.id);if(!tq)return;out.push({ok:doneNow(tq),chip:'finish "'+tq.title.slice(0,22)+'" first',label:'Finish "'+tq.title+'" first'});}
    else if(r.t==='date'){nm=new Date(r.ts).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});out.push({ok:Date.now()>=r.ts,chip:'opens '+nm,label:'Not before '+nm});}
    else if(r.t==='streak'){tq=byId(r.id);if(!tq||!CAD[tq.kind])return;h=liveStreak(tq);
      out.push({ok:h>=r.n,have:Math.min(h,r.n),need:r.n,chip:Math.min(h,r.n)+'/'+r.n+' '+PER[tq.kind]+' streak',label:'Reach a '+r.n+'-'+PER[tq.kind]+' streak on "'+tq.title+'"'});}
  });return out;}
function lockInfo(q){if(!q)return null;var it=reqItems(q);if(!it.length)return null;var un=it.filter(function(x){return !x.ok;});
  return {items:it,locked:un.length>0,chip:un.length?un[0].chip:'',msg:un.length?un[0].label:'',more:Math.max(0,un.length-1)};}
function lockChip(q,btn){var L=lockInfo(q);if(!L||!L.locked||doneNow(q))return '';return '<span class="lockc">Locked \u00b7 '+esc(L.chip)+(L.more?' +'+L.more+' more':'')+'</span>'+(btn?infoBtn('lk'+q.id):'');}
var WDN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function dayChips(mon){var t=today(),h='',i,dk,st,p,txt,d;for(i=0;i<7;i++){dk=FEAT.addDays(mon,i);d=FEAT.parseKey(dk);st=dayStat(dk);p=dayPerfect(dk);
  txt=!st?'\u2013':(state.perfFix&&state.perfFix[dk])?'\u2713*':p?'\u2713':(st.none?'no data':st.done+'/'+st.total);
  h+='<div class="pfd'+(p?' on':'')+(!st?' off':'')+'"><span>'+WDN[d.getDay()]+' '+d.getDate()+'</span><b>'+txt+'</b></div>';}return '<div class="pfg">'+h+'</div>';}
function lockBox(q){var L=lockInfo(q);if(!L||!(ui.info&&ui.info['lk'+q.id]))return '';var t=today(),h='',m,ym,i,mons,list='<div class="small muted">All of these must be met:</div>'+L.items.map(function(x){return '<div class="upi"><span>'+(x.ok?'\u2713 ':'\u2022 ')+esc(x.label)+'</span>'+(x.need?'<span class="num muted">'+x.have+'/'+x.need+'</span>':'')+'</div>';}).join('');
  if(!(q.lock&&LOCKN[q.kind]))return '<div class="infon upn" role="note">'+list+'</div>';
  var note='<div class="small muted" style="margin-top:6px">A perfect day: at least '+FEAT.MIN_PERFECT+' daily habits due and all done. A * marks a day that was set to perfect earlier.</div>';
  if(q.kind==='weekly'){h='<div class="small muted">This week</div>'+dayChips(FEAT.mondayOf(t));}
  else if(q.kind==='monthly'){h='<div class="small muted">Start any time. One missed week is fine, two in a row and the count starts again.</div>';m=FEAT.mondayOf(t);
    for(i=3;i>=0;i--){ym=FEAT.addDays(m,-7*i);if(FEAT.addDays(ym,6)<(firstDay()||t))continue;var pd=perfDays(ym);h+='<div class="small" style="margin-top:8px"><b>Week of '+FEAT.parseKey(ym).getDate()+' '+monthName(ym).split(' ')[0]+'</b> <span class="muted num">'+pd+'/5 perfect days'+(pd>=5?' \u00b7 perfect week':'')+'</span></div>'+dayChips(ym);}}
  else h='<div class="small muted">A perfect month is 3 perfect weeks. They add up and never reset, also not in the new year.</div><div class="upi"><b>Next month</b> <span class="num">'+perfRun().n+'/3 perfect weeks</span></div>';
  return '<div class="infon upn" role="note">'+list+h+(q.kind==='yearly'?'':note)+'</div>';}
function lockOn(q){var L=lockInfo(q);return !!(L&&L.locked&&!doneNow(q));}
var DAYN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DAYORD=[1,2,3,4,5,6,0];
function restricted(q){return q.kind==='daily'&&Array.isArray(q.days)&&q.days.length>0&&q.days.length<7;}
function frozenNow(q){return q.kind==='daily'&&FEAT.frozenOn(q,ymd(new Date()));}
function dueToday(q){if(frozenNow(q))return false;return !restricted(q)||q.days.indexOf(new Date().getDay())>=0;}
function prevOf(q){if(q.kind==='daily'&&q.fz&&q.fz.length){var d0=new Date();for(var j=1;j<=400;j++){var x0=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-j);if(FEAT.onDay(q,ymd(x0)))return ymd(x0);}return prevKey(q.kind);}
  if(!restricted(q))return prevKey(q.kind);var d=new Date();for(var i=1;i<=7;i++){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-i);if(q.days.indexOf(x.getDay())>=0)return ymd(x);}return prevKey(q.kind);}
function dayChip(q){if(!restricted(q))return '';var s=q.days.slice().sort(function(a,b){return DAYORD.indexOf(a)-DAYORD.indexOf(b);}),k=s.join();
  var t=k==='1,2,3,4,5'?'Weekdays':k==='6,0'?'Weekends':s.map(function(i){return DAYN[i];}).join(' ');return '<span class="tchip">'+t+'</span>';}
function liveStreak(q){if(q.kind==='daily')return streakState(q).alive?q.streak:0;return (q.lastDone===keyFor(q.kind)||q.lastDone===prevOf(q))?q.streak:0;}
/* Streak rules for daily habits (research: one missed day does not undo a habit, a pattern of misses does):
   - a streak survives ONE missed due day (a free pass, usable once every 7 days); two missed due days in a row end it
   - streak freezes cover a whole missed day for every habit; earned 1 per 7 perfect days, hold up to SFZ_MAX
   - frozen periods (habit freeze), repeat days and freeze days are not "due", so they never count as missed */
var SFZ_MAX=2,SFZ_EVERY=7,GRACE_GAP=7,HABIT_DAYS=66,MASTER_MIN=18;
function dueOn(q,dk){if(q.aq)return advDue(q,dk);return FEAT.onDay(q,dk)&&!(state.sfzDays&&state.sfzDays[dk]);}
function missedBetween(q,a,b){var n=0,d=FEAT.addDays(a,1),i=0,last=null;for(;d<b&&i<400;d=FEAT.addDays(d,1),i++)if(dueOn(q,d)){n++;last=d;}return {n:n,last:last};}
function daysApart(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);}
function graceOk(q,dk){return !q.graceAt||daysApart(q.graceAt,dk)>=GRACE_GAP;}
function streakState(q,tk){tk=tk||today();if(!q.lastDone||!(q.streak>0))return {alive:false};if(q.lastDone>=tk)return {alive:true};
  var m=missedBetween(q,q.lastDone,tk);if(m.n===0)return {alive:true};if(m.n===1&&graceOk(q,m.last))return {alive:true,grace:true,missed:m.last};return {alive:false};}
/* runs once per new day (from checkAch): earns freezes for perfect days and spends one on a day that would end a streak */
function sfzProcess(){advSync();var t=today(),y=FEAT.addDays(t,-1),from=state.sfzSeen||y,ch=false,saved=[],earned=0;if(from>=y)return false;
  for(var d=FEAT.addDays(from,1),i=0;d<=y&&i<120;d=FEAT.addDays(d,1),i++){
    if(dayPerfect(d)){state.sfzProg=(state.sfzProg||0)+1;if(state.sfzProg>=SFZ_EVERY){state.sfzProg-=SFZ_EVERY;if(state.sfz<SFZ_MAX){state.sfz++;earned++;}}}
    else if(state.sfz>0){var dd=d,brk=state.quests.some(function(q){if(q.kind!=='daily'||!(q.streak>0)||!q.lastDone||q.lastDone>=dd||!dueOn(q,dd))return false;
        var m=missedBetween(q,q.lastDone,dd);if(m.n===0)return !graceOk(q,dd);return m.n===1&&graceOk(q,m.last);});
      if(brk){state.sfz--;state.sfzDays[d]=1;saved.push(d);}}
    ch=true;}
  state.sfzSeen=y;var keep={};Object.keys(state.sfzDays).filter(function(k){return k>=FEAT.addDays(t,-120);}).forEach(function(k){keep[k]=1;});state.sfzDays=keep;
  if(saved.length)setTimeout(function(){toast('A streak freeze protected your streaks on '+saved.map(function(k){return dayLabel(k,true);}).join(', ')+'.');},400);
  else if(earned)setTimeout(function(){toast('You earned a streak freeze for '+SFZ_EVERY+' perfect days.');},400);
  return ch;}
function habitAge(q){var c=+q.created>1e11?ymd(new Date(+q.created)):null,a=(state.activity||[]).filter(function(e){return e.key==='q'+q.id;}),f=a.length?a.reduce(function(m,e){return e.d<m?e.d:m;},a[0].d):null,s=(c&&f)?(c<f?c:f):(c||f||today());
  return {days:daysApart(s,today())+1,done:a.length};}

/* ---------- state ---------- */
function qStats(q){return (q.stats&&q.stats.length)?q.stats:[q.stat];}
function statChips(q){return qStats(q).map(function(k){return '<i class="dot" style="--c:var(--'+k+')"></i> '+statName(k);}).join(' \u00b7 ');}
function mk(kind,title,stat,effort){return {id:rid(),kind:kind,title:title,stat:stat,stats:[stat],effort:effort,due:'',created:Date.now(),lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0};}
function seed(){var big=mk('main','Choose one big goal for this year','mind',3);
  big.subs=[{id:rid(),title:'Write down why it matters to you',done:false}];
  return {v:2,curve:2,updatedAt:0,name:'Hero',xp:0,quests:[mk('daily','Read 10 pages','mind',1),mk('daily','Move for 20 minutes','body',1),mk('weekly','Weekly review: plan the next week','mind',2),big]};}
var RM_OLD=[1,1.2,1.5,1.9,2.5],RM_NEW=[0.62,0.97,1.5,2.33,3.6],RIDS=['common','uncommon','rare','ultra','legendary'];
function lfOld(l){return 1+3*(l-1)/98;}
function migrateItem(it,lv){ // old items: attack/defence/health x10 + new rarity steps (num 2), then the steeper item level curve (num 3)
  if(!it)return it;
  if(!it.mythic&&it.rarity==='mythic'&&MYTHIC.byId(it.id)){it.mythic=it.id;if(!it.il&&it.ilvl)it.il=it.ilvl|0;}  // old saved copy of a mythic: use the live definition (perks and stats)
  if(it.mythic){if(!it.il)it.il=MYTHIC.startLevel(it.mythic,lv||1);return it;}
  if(!it.stats||it.num===3)return it;
  if(it.num!==2){var ri=Math.max(0,RIDS.indexOf(it.rarity)),f=RM_NEW[ri]/RM_OLD[ri],ps={};
    (it.perks||[]).forEach(function(p){ps[p.stat]=(ps[p.stat]||0)+(+p.value||0);});
    ['atk','def','hp','spd','crit','luck'].forEach(function(k){var pk=ps[k]||0,bs=Math.max(0,(+it.stats[k]||0)-pk),v=bs*f+pk;
      it.stats[k]=k==='spd'?Math.round(v*100)/100:(k==='crit'||k==='luck')?Math.round(v*10)/10:Math.round(v*10);});
    (it.perks||[]).forEach(function(p){if(p.stat==='atk'||p.stat==='def'||p.stat==='hp')p.value=Math.round(p.value*10);});}
  var il=Math.max(1,Math.min(99,it.ilvl|0||1)),g=LOOT.levelFactor(il)/lfOld(il);
  ['atk','def','hp','spd','crit','luck'].forEach(function(k){var v=(+it.stats[k]||0)*g;it.stats[k]=k==='spd'?Math.round(v*100)/100:(k==='crit'||k==='luck')?Math.round(v*10)/10:Math.round(v);});
  (it.perks||[]).forEach(function(p){var v=(+p.value||0)*g;p.value=p.stat==='spd'?Math.round(v*100)/100:(p.stat==='crit'||p.stat==='luck')?Math.round(v*10)/10:Math.round(v);});
  it.num=3;return it;}
function normalize(r){var s=JSON.parse(JSON.stringify(r));
  ['favPets','favBgs'].forEach(function(k){if(!Array.isArray(s[k]))s[k]=[];});
  s.look=lookClean(s.look);if(!s.lookMid){s.lookMid=1;if(s.look.b==='bruiser')s.look.b='mid';} /* once: heroes that became a bruiser by default get the balanced build; choosing bruiser again stays */
  s.stats=Object.assign({body:0,mind:0,craft:0,career:0,spirit:0},s.stats||{});
  ['quests','log','inventory','bossesDefeated','savedQuotes','dismissedSuggestions','acceptedSuggestions'].forEach(function(k){if(!Array.isArray(s[k]))s[k]=[];});
  s.quests=s.quests.filter(function(q){return q&&typeof q==='object';});s.inventory=s.inventory.filter(function(x){return x&&typeof x==='object';});
  /* a set piece carries the name it has in sets.js, also when it was found under an older one */
  s.inventory.concat(Object.keys(s.equipped||{}).map(function(k){return s.equipped[k];})).forEach(function(x){var d=x&&x.set&&SETS.get(x.set),p=d&&d.p[x.slot];if(p){x.name=p[0];x.flavour=p[2];}});
  Object.keys(s.seen||{}).forEach(function(k){Object.keys(s.seen[k]||{}).forEach(function(i){var o=s.seen[k][i],d=o&&o.s&&SETS.get(o.s);if(d&&d.p[k])o.n=d.p[k][0];});});
  s.quests.forEach(function(q){q.days=Array.isArray(q.days)?q.days.filter(function(x){return x>=0&&x<=6&&x%1===0;}):[];q.subs=Array.isArray(q.subs)?q.subs:[];q.fz=(Array.isArray(q.fz)?q.fz:[]).filter(function(z){return z&&/^\d{4}-\d\d-\d\d$/.test(z.f)&&/^\d{4}-\d\d-\d\d$/.test(z.t)&&z.f<=z.t;}).map(function(z){return {f:z.f,t:z.t};}).slice(-12);q.st=STAT_K[q.st]?q.st:'';q.ups=cleanUps(q.ups);q.subs.forEach(function(x){x.st=STAT_K[x.st]?x.st:'';x.ups=cleanUps(x.ups);});q.effort=+q.effort||1;if(!Array.isArray(q.stats)||!q.stats.length)q.stats=[q.stat||'mind'];q.lock=!!q.lock&&!!LOCKN[q.kind];q.req=(Array.isArray(q.req)?q.req:[]).filter(function(r){return r&&({count:1,after:1,date:1,streak:1})[r.t];}).slice(0,3);});
  s.sfz=Number.isFinite(+s.sfz)&&s.sfz!==undefined&&s.sfz!==null?Math.max(0,Math.min(SFZ_MAX,Math.floor(+s.sfz))):1;s.sfzProg=Math.max(0,Math.floor(+s.sfzProg||0));s.sfzDays=(s.sfzDays&&typeof s.sfzDays==='object')?s.sfzDays:{};if(!/^\d{4}-\d{2}-\d{2}$/.test(s.sfzSeen||''))s.sfzSeen=FEAT.addDays(today(),-1);
  if(s.onb===undefined)s.onb=(+s.totalCompleted||(s.activity||[]).length)?1:0;
  s.mastered=Array.isArray(s.mastered)?s.mastered.slice(0,200):[];s.quests.forEach(function(q){q.anchor=String(q.anchor||'').slice(0,60);});
  s.login=(s.login&&typeof s.login==='object')?{last:String(s.login.last||''),streak:+s.login.streak||0,best:+s.login.best||0,graceAt:typeof s.login.graceAt==='string'?s.login.graceAt:undefined,bx:s.login.bx?String(s.login.bx):undefined,box:Array.isArray(s.login.box)?s.login.box.filter(function(x){return x&&typeof x.d==='string'&&+x.n>0;}).map(function(x){return {d:x.d,n:+x.n,s:x.s?1:0};}).slice(-20):[],show:s.login.show&&typeof s.login.show==='object'&&+s.login.show.to>0?{d:String(s.login.show.d||''),to:+s.login.show.to,kept:!!s.login.show.kept,lost:+s.login.show.lost||0}:undefined}:{last:'',streak:0,best:0};
  if(!Array.isArray(s.compOwned))s.compOwned=[];
  if(!s.compGrand){s.compGrand=true;COMP.oldUnlocked(Object.keys(s.achievements||{}).length).forEach(function(id){if(s.compOwned.indexOf(id)<0)s.compOwned.push(id);});}
  s.sbest=(s.sbest&&typeof s.sbest==='object'&&!Array.isArray(s.sbest))?s.sbest:{};
  ['mused','yused'].forEach(function(k){s[k]=(s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k]))?s[k]:{};});
  /* goals ticked before perfect months were counted this way */
  s.quests.forEach(function(q){if(q.lock&&q.lastDone){if(q.kind==='monthly')s.mused[q.lastDone]=1;if(q.kind==='yearly')s.yused[q.lastDone]=1;}});
  s.perfFix=(s.perfFix&&typeof s.perfFix==='object'&&!Array.isArray(s.perfFix))?s.perfFix:{};
  s.bossChests=Array.isArray(s.bossChests)?s.bossChests.filter(function(c){return c&&c.id&&BOSS.BOSSES[c.boss];}):[];
  s.equipped=s.equipped||{};if(!s.bossXpFix){var OLDX=[150,300,500,800,1200,1800,2600,3600,6000];(Array.isArray(s.bossesDefeated)?s.bossesDefeated:[]).forEach(function(bi){var bb=BOSS.BOSSES[bi],d=bb?OLDX[bi]-bb.reward.xp:0;if(d>0){s.xp=Math.max(0,(+s.xp||0)-d);if(s.stats&&bb.weakness in s.stats)s.stats[bb.weakness]=Math.max(0,(+s.stats[bb.weakness]||0)-d);}});s.bossXpFix=1;}
  if(!s.bossUndo30){ /* one-time: Comfort Zone Golem (level 30 boss) was beaten too early, so it counts as not cleared again */
    var gi=Array.isArray(s.bossesDefeated)?s.bossesDefeated.indexOf(3):-1;
    if(gi>=0){var gb=BOSS.BOSSES[3];s.bossesDefeated.splice(gi,1);s.xp=Math.max(0,(+s.xp||0)-gb.reward.xp);if(s.stats)s.stats[gb.weakness]=Math.max(0,(+s.stats[gb.weakness]||0)-gb.reward.xp);s.gold=Math.max(0,(+s.gold||0)-gb.reward.gold);
      s.inventory=(s.inventory||[]).filter(function(x){return x.mythic!=='m_golem';});Object.keys(s.equipped||{}).forEach(function(k){if(s.equipped[k]&&s.equipped[k].mythic==='m_golem')delete s.equipped[k];});}
    s.bossUndo30=1;}
  if(s.curve!==2){ /* one-time: the steeper level curve (v160). Everyone keeps the level, skill levels and progress they had */
    var n2=s.n2&&typeof s.n2==='object'?s.n2:null; /* n2: the exact numbers in an online copy, see clWire */
    if(!n2&&+s.xp>600)s.curveNote=1;
    Object.keys(s.stats).forEach(function(k){s.stats[k]=n2&&n2.os&&n2.stats&&n2.os[k]===s.stats[k]?+n2.stats[k]||0:BOSS.carryXp(s.stats[k],0.5);});
    s.xp=n2&&n2.ox===s.xp?+n2.xp||0:BOSS.carryXp(s.xp);s.curve=2;}
  delete s.n2;
  /* early rewards: people who already play keep their place (their active days count), new players start at 0 */
  if(!s.starter||typeof s.starter!=='object'||!Array.isArray(s.starter.open)){var ad={},al='';(Array.isArray(s.activity)?s.activity:[]).forEach(function(e){if(e&&e.d){ad[e.d]=1;if(e.d>al)al=e.d;}});s.starter={n:Object.keys(ad).length||(+s.totalCompleted?7:0),last:al,open:[]};}
  s.starter.n=Math.min(7,Math.max(0,+s.starter.n||0));if(!(+s.lvGift>=1))s.lvGift=Math.max(1,Math.min(10,BOSS.levelFor(s.xp,99)));
  advNorm(s);bountyNorm(s);woNorm(s); /* daily bounty, app-bounty.js */
  s.pots=(s.pots&&typeof s.pots==='object'&&!Array.isArray(s.pots))?s.pots:{};
  if(!s.slotFix1){ /* one-time: any empty gear slot gets the best piece from the bag (the Golem reset had emptied the chest slot) */
    ['weapon','helm','chest','legs','boots','trinket'].forEach(function(sl){if(s.equipped[sl])return;var best=-1,bs=-1;
      (s.inventory||[]).forEach(function(r,i){var rs=r.mythic?MYTHIC.byId(r.mythic).slot:r.slot;if(rs!==sl)return;var sc=LOOT.itemScore(r.mythic?MYTHIC.resolve(r,BOSS.levelFor(+s.xp||0,99)):r);if(sc>bs){bs=sc;best=i;}});
      if(best>=0){s.equipped[sl]=s.inventory.splice(best,1)[0];}});
    s.slotFix1=1;}
  if(!s.grantChest1){ /* one-time replacement chest piece (uncommon, shop rarity, at the player's level) */
    var gl=BOSS.levelFor(+s.xp||0,99),gi2=LOOT.makeItem('chest','uncommon',gl);gi2.id='gift'+Date.now().toString(36);
    if(!s.equipped.chest)s.equipped.chest=gi2;else s.inventory.push(gi2);
    s.grantChest1=1;}
  s.doorOpen=!!s.doorOpen&&s.bossesDefeated.filter(function(x){return x<9;}).length>=9;s.trophies=(Array.isArray(s.trophies)?s.trophies:[]).filter(function(t){return t&&Number.isInteger(t.boss)&&t.boss>=0&&(t.boss<9||t.boss===BOSS.GUARD)&&s.bossesDefeated.indexOf(t.boss)>=0;}).map(function(t){return {boss:t.boss,date:/^\d{4}-\d{2}-\d{2}$/.test(t.date||'')?t.date:'',level:+t.level||0,rounds:+t.rounds||0};});
  s.bossesDefeated.forEach(function(bi){if(Number.isInteger(bi)&&bi>=0&&(bi<9||bi===BOSS.GUARD)&&!s.trophies.some(function(t){return t.boss===bi;}))s.trophies.push({boss:bi,date:'',level:0,rounds:0});});
  var mlv=BOSS.levelFor(+s.xp||0,99);s.inventory.forEach(function(x){migrateItem(x,mlv);});Object.keys(s.equipped).forEach(function(k){migrateItem(s.equipped[k],mlv);});s.gold=+s.gold||0;s.shards=Math.max(0,Math.floor(+s.shards||0));s.gxp=(s.gxp&&typeof s.gxp==='object'&&s.gxp.day)?{day:String(s.gxp.day),xp:Math.max(0,+s.gxp.xp||0)}:{day:'',xp:0};s.shards2=Math.max(0,Math.floor(+s.shards2||0));s.shards3=Math.max(0,Math.floor(+s.shards3||0));s.shDay=(s.shDay&&typeof s.shDay==='object'&&s.shDay.day)?{day:String(s.shDay.day),n:Math.max(0,+s.shDay.n||0)}:{day:'',n:0};s.potions={heal:Math.max(0,Math.min(5,+(s.potions&&s.potions.heal)||0)),power:Math.max(0,Math.min(5,+(s.potions&&s.potions.power)||0))};s.dayChests=(s.dayChests&&typeof s.dayChests==='object')?s.dayChests:{};s.petGift=s.petGift&&typeof s.petGift==='object'&&!Array.isArray(s.petGift)?s.petGift:{};s.petTtl=typeof s.petTtl==='string'?s.petTtl:'';if(s.dayEarn&&(typeof s.dayEarn!=='object'||Array.isArray(s.dayEarn)))delete s.dayEarn;s.shop=(s.shop&&typeof s.shop==='object'&&Array.isArray(s.shop.sold))?{day:String(s.shop.day||''),sold:s.shop.sold.slice(0,40)}:{day:'',sold:[]};s.pity=s.pity||{chestsSinceRare:0};s.dayPity=Math.max(0,Math.floor(+s.dayPity||0));s.chestsOpened=+s.chestsOpened||0;if(!s.chFix){var bp=Array.isArray(s.bossPaid)?s.bossPaid:[];s.chestsOpened=Object.keys(s.chests||{}).filter(function(w){return s.chests[w]&&s.chests[w].opened;}).length+Object.keys(s.mchests||{}).filter(function(m){return s.mchests[m]&&s.mchests[m].opened;}).length+Math.max(0,(Array.isArray(s.bossesDefeated)?s.bossesDefeated:[]).filter(function(i){return bp.indexOf(i)<0;}).length-(Array.isArray(s.bossChests)?s.bossChests.length:0));s.chFix=1;} /* once: chests used to be counted per item */;
  s.totalCompleted=+s.totalCompleted||0;s.xp=+s.xp||0;s.name=s.name||'Hero';s.updatedAt=+s.updatedAt||0;
  /* the starting kit. The one-time gift chest piece above used to block it, so new players began with four empty slots */
  if(!s.inventory.length&&!s.chestsOpened&&Object.keys(s.equipped).every(function(k){return !s.equipped[k]||String(s.equipped[k].id||'').indexOf('gift')===0;})){
    ['weapon','helm','chest','legs','boots'].forEach(function(sl){if(s.equipped[sl])return;var it=LOOT.makeItem(sl,'common',5,function(){return 0.5;});it.flavour='Your starting kit. Better gear comes from weekly chests and bosses.';s.equipped[sl]=it;});}
  s.companion=s.companion||'chick';s.skin=COMP.SKINS[0].id;
  if(!Array.isArray(s.bossPaid))s.bossPaid=[];
  if(!s.bossReset1){s.bossReset1=true;s.bossesDefeated=s.bossesDefeated.filter(function(bi){var bb=BOSS.BOSSES[bi];if(bi>=9&&bb&&bb.recLevel>=23){if(s.bossPaid.indexOf(bi)<0)s.bossPaid.push(bi);return false;}return true;});if(typeof s.lightShown==='number')s.lightShown=Math.min(s.lightShown,s.bossesDefeated.length);}
  /* v216, once: the first big bosses moved up. Nobody loses a system, and nobody drops a floor: the small bosses that now stand below his highest one count as beaten, and their chests are his */
  if(!s.opn||typeof s.opn!=='object'){var ol=BOSS.levelFor(+s.xp||0,99);s.opn=ol>=8?{shop:1,forge:1}:ol>=5?{shop:1}:{};
    var od=BOSS.ORDER.filter(function(b){return !BOSS.BOSSES[b].beyond;}),hi=-1;od.forEach(function(b,k){if(s.bossesDefeated.indexOf(b)>=0)hi=k;});
    od.slice(0,Math.max(0,hi)).forEach(function(b){if(s.bossesDefeated.indexOf(b)>=0||s.bossPaid.indexOf(b)>=0||BOSS.BOSSES[b].tier!=='minor')return;s.bossesDefeated.push(b);if(!Array.isArray(s.bossChests))s.bossChests=[];s.bossChests.push({id:'bcm'+b,boss:b,kind:'minor',m:null});delete s.climb;});}
  bossGaps(s);
  if(typeof s.lightShown!=='number')s.lightShown=Array.isArray(s.bossesDefeated)?s.bossesDefeated.length:0;
  if(!(Number.isInteger(s.climb)&&s.climb>=0&&s.climb<=BOSS.BOSSES.length))delete s.climb; /* the floor where the hero was last seen, see app-tower.js. Older saves start on their own floor */
  if(!Array.isArray(s.events))s.events=[];s.events=s.events.filter(function(e){return e&&e.title&&/^\d{4}-\d{2}-\d{2}$/.test(e.date||'');}).map(function(e){return {id:e.id||rid(),title:String(e.title),date:e.date,time:/^\d{2}:\d{2}$/.test(e.time||'')?e.time:'',done:!!e.done,note:e.note||'',uid:e.uid||'',src:e.src==='google'?'google':'',sh:Math.max(0,+e.sh||0),shDay:e.shDay||'',gold:Math.max(0,+e.gold||0),gxp:Math.max(0,+e.gxp||0),gxpDay:e.gxpDay||'',mins:Math.min(1440,Math.max(0,Math.round(+e.mins||0))),tmin:Math.min(600,Math.max(0,Math.round(+e.tmin||0)))};});
  s.projects=(Array.isArray(s.projects)?s.projects:[]).filter(function(p){return p&&p.title;}).slice(0,60).map(function(p){var sub=function(a){return (Array.isArray(a)?a:[]).filter(function(u){return u&&u.title;}).slice(0,30).map(function(u){return {id:u.id||rid(),title:String(u.title).slice(0,80),done:!!u.done};});};
    return {id:p.id||rid(),title:String(p.title).slice(0,80),goal:String(p.goal||'').slice(0,600),status:PJST[p.status]?p.status:'active',due:/^\d{4}-\d{2}-\d{2}$/.test(p.due||'')?p.due:'',created:+p.created||Date.now(),stat:STATS.some(function(x){return x[0]===p.stat;})?p.stat:'mind',effort:[1,2,3,5].indexOf(+p.effort)>=0?+p.effort:3,doneAt:+p.doneAt||0,awarded:+p.awarded||0,px:p.px&&p.px.key?p.px:undefined,goldAwarded:+p.goldAwarded||0,ups:cleanUps(p.ups),
      tasks:(Array.isArray(p.tasks)?p.tasks:[]).filter(function(t){return t&&t.title;}).slice(0,200).map(function(t){return {id:t.id||rid(),title:String(t.title).slice(0,120),done:!!t.done,st:STAT_K[t.st]?t.st:'',due:/^\d{4}-\d{2}-\d{2}$/.test(t.due||'')?t.due:'',subs:sub(t.subs),ups:cleanUps(t.ups)};})};});
  s.tasks=(Array.isArray(s.tasks)?s.tasks:[]).filter(function(t){return t&&t.title&&/^\d{4}-\d{2}-\d{2}$/.test(t.date||'');}).map(function(t){return {id:t.id||rid(),go:t.go==='quest'||t.go==='boss'?t.go:undefined,title:String(t.title).slice(0,120),date:t.date,done:!!t.done,size:(t.size==='q'||t.size==='b')?t.size:'n',sh:Math.max(0,+t.sh||0),shDay:t.shDay||'',gold:Math.max(0,+t.gold||0),gxp:Math.max(0,+t.gxp||0),gxpDay:t.gxpDay||'',tmin:Math.min(600,Math.max(0,Math.round(+t.tmin||0))),subs:(Array.isArray(t.subs)?t.subs:[]).filter(function(u){return u&&u.title;}).slice(0,20).map(function(u){return {id:u.id||rid(),title:String(u.title).slice(0,80),done:!!u.done};})};});
  if(!s.timers||typeof s.timers!=='object'||Array.isArray(s.timers))s.timers={};
  s.activity=(Array.isArray(s.activity)?s.activity:[]).filter(function(e){return e&&e.title&&/^\d{4}-\d{2}-\d{2}$/.test(e.d||'');});
  if(!s.actBack2){s.actBack2=true;var attr={},hd=s.history&&typeof s.history==='object'?s.history:{},wk=s.weekly&&typeof s.weekly==='object'?s.weekly:{},tk=ymd(new Date());
    (s.quests||[]).forEach(function(q){if(q.kind!=='daily'||!q.lastDone||!(q.streak>0))return;var d=new Date(q.lastDone+'T12:00:00'),n=q.streak,ds=Array.isArray(q.days)?q.days:[],g;while(n>0&&!isNaN(d)){(attr[ymd(d)]=attr[ymd(d)]||[]).push(q);n--;g=0;do{d.setDate(d.getDate()-1);g++;}while(ds.length&&ds.indexOf(d.getDay())<0&&g<8);}});
    Object.keys(hd).forEach(function(dk){var n=(hd[dk]&&hd[dk].dailiesDone)|0;if(n<1||!/^\d{4}-\d{2}-\d{2}$/.test(dk))return;var have=s.activity.filter(function(e){return e.k==='habit'&&e.d===dk;}),names=(attr[dk]||[]).filter(function(q){return !have.some(function(e){return e.key==='q'+q.id;});}),need=n-have.length,t=new Date(dk+'T12:00:00').getTime();
      while(need>0){var q=names.shift();s.activity.push({d:dk,t:t,k:'habit',key:q?'q'+q.id:'',title:q?q.title:'Daily habit (name not saved)',xp:0,m:1,st:q?(q.stats&&q.stats.length?q.stats:[q.stat]).join(','):'',c:'daily'});need--;}});
    Object.keys(wk).forEach(function(mon){var n=(wk[mon]&&wk[mon].done)|0;if(n<1||!/^\d{4}-\d{2}-\d{2}$/.test(mon))return;var end=new Date(mon+'T12:00:00');end.setDate(end.getDate()+6);var dk=ymd(end)>tk?tk:ymd(end),have=s.activity.filter(function(e){return e.k==='goal'&&e.c==='weekly'&&e.d>=mon&&e.d<=ymd(end);}),names=(s.quests||[]).filter(function(q){return q.kind==='weekly'&&q.lastDone===mon&&!have.some(function(e){return e.key==='q'+q.id;});}),need=n-have.length;
      while(need>0){var q=names.shift();s.activity.push({d:dk,t:new Date(dk+'T12:00:00').getTime(),k:'goal',key:q?'q'+q.id:'',title:q?q.title:'Weekly goal (name not saved)',xp:0,m:1,st:q?(q.stats&&q.stats.length?q.stats:[q.stat]).join(','):'',c:'weekly'});need--;}});}
  if(!s.actBack){s.actBack=true;s.tasks.forEach(function(t){if(t.done)s.activity.push({d:t.date,t:new Date(t.date+'T12:00:00').getTime(),k:'task',key:'t'+t.id,title:t.title,xp:t.gxp||0,m:1,st:''});});s.events.forEach(function(e){if(e.done)s.activity.push({d:e.date,t:new Date(e.date+'T12:00:00').getTime(),k:'event',key:'e'+e.id,title:e.title,xp:e.gxp||0,m:1,st:''});});}
  if(UIOLD[s.ui])s.ui=UIOLD[s.ui];s.ui=UISTYLES.some(function(u){return u[0]===s.ui;})?s.ui:'classic';s.themeChosen=!!s.themeChosen;if(!s.theme||(s.theme==='system'&&!s.themeChosen))s.theme='light';
  seenAll(s);return s;}
/* Saving safely: a save the app cannot read is never replaced by a blank hero without a copy, a blank hero is never
   written over saved progress, and the last good save is kept under KEY+'-bak' to restore from when the main copy is missing or unreadable. */
var BAK=KEY+'-bak',SAVE={bakAt:0,restored:false};
/* v226: a small boss he beat before (bossPaid) that now stands below his highest beaten one is beaten. v216 moved the floors and left these out, so somebody on floor 17 fell back to 16. No second reward */
function bossGaps(s){var od=BOSS.ORDER.filter(function(b){return !BOSS.BOSSES[b].beyond;}),hi=-1,n=0;od.forEach(function(b,k){if(s.bossesDefeated.indexOf(b)>=0)hi=k;});
  od.slice(0,Math.max(0,hi)).forEach(function(b){if(s.bossesDefeated.indexOf(b)<0&&s.bossPaid.indexOf(b)>=0&&BOSS.BOSSES[b].tier==='minor'){s.bossesDefeated.push(b);n++;}});if(n)delete s.climb;return n;}
function saveBlank(s){return !s||typeof s!=='object'||(!(+s.totalCompleted)&&!((s.activity||[]).length)&&!s.onb&&!s.tourDone);}
function lsPut(k,t){try{localStorage.setItem(k,t);return true;}catch(e){return false;}}
function readSave(k){var t=null;try{t=localStorage.getItem(k);}catch(e){return {err:e};}if(!t)return {raw:null};
  try{var o=JSON.parse(t);if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('not a save');return {raw:t,s:normalize(o)};}catch(e){return {raw:t,err:e};}}
function load(){var m=readSave(KEY);if(m.s){if(!saveBlank(m.s)&&!lsPut(BAK,m.raw))try{localStorage.removeItem(BAK);}catch(e){}SAVE.bakAt=Date.now();return m.s;}
  if(m.raw)lsPut(KEY+'-broken',m.raw); /* keep the unreadable copy instead of losing it */
  var b=readSave(BAK);if(b.s){SAVE.restored=true;setTimeout(function(){if(typeof toast==='function')toast('Your progress was restored from the backup copy.');},1500);return b.s;}
  return null;}
function wipeSave(){try{localStorage.removeItem(KEY);localStorage.removeItem(BAK);localStorage.removeItem('ql-draft');}catch(e){}} /* signing out or deleting the account: no backup to come back from */
function save(force){if(typeof CL!=='undefined'&&CL.hold)return;var t;try{t=JSON.stringify(state);}catch(e){return;}
  if(!force&&saveBlank(state)){var cur=null;try{cur=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}if(cur&&!saveBlank(cur))t=null;} /* never a blank hero over saved progress */
  if(t){if(!lsPut(KEY,t)){try{localStorage.removeItem(BAK);}catch(e){}if(!lsPut(KEY,t)){try{localStorage.setItem('ql-snaps',JSON.stringify(JSON.parse(localStorage.getItem('ql-snaps')||'[]').slice(0,1)));}catch(e){}if(!lsPut(KEY,t)&&typeof toast==='function')toast('The phone storage is full: your latest change could not be saved.');}}
    else if(!saveBlank(state)&&Date.now()-SAVE.bakAt>60000){SAVE.bakAt=Date.now();if(!lsPut(BAK,t))try{localStorage.removeItem(BAK);}catch(e){}}}
  if(typeof clSoon==='function')clSoon();if(typeof nativeAfter==='function')nativeAfter();}
function capXp(){var c=BOSS.cumXp(lvlCap()),h=c*0.5;if(state.xp>c)state.xp=c;Object.keys(state.stats||{}).forEach(function(k){if(state.stats[k]>h)state.stats[k]=h;});}
function lvlRoll(from,to){var old=String(from),nw=String(to),n=Math.max(old.length,nw.length),o=old.padStart(n,' '),w=nw.padStart(n,' '),h='';
  for(var i=0;i<n;i++){var a=o[i].trim(),b=w[i].trim();h+=a===b?'<span class="lvd"><span class="lvs">'+esc(b)+'</span></span>':'<span class="lvd"><span class="lvo">'+esc(a)+'</span><span class="lvn">'+esc(b)+'</span></span>';}
  return h;}
var LVUP=null;
var LVHOLD=null; /* a level-up waits until an open chest, fight result or other window is closed, so nothing overlaps */
function lvHeld(){if(!LVHOLD||ui.modal||document.querySelector('#lvup.stk,#qfin'))return;var h=LVHOLD;LVHOLD=null;showLevelUp(h.from,h.to,h.gift);}
function showLevelUp(from,to,gift){if(typeof streakCheck==='function')streakCheck(); /* the streak card goes first */
  if(ui.modal||ui.fighting||document.querySelector('#lvup.stk,#qfin')){LVHOLD={from:LVHOLD?LVHOLD.from:from,to:to,gift:[LVHOLD&&LVHOLD.gift,gift].filter(Boolean).join('<br>')};return;}
  var old=document.getElementById('lvup');if(old)old.remove();clearTimeout(LVUP);
  var el=document.createElement('div');el.id='lvup';if(to<=10)el.className='fly'; /* the first levels come fast: shorter, and taps go straight through */el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  el.innerHTML='<div class="lvcard"><div class="lvcap">Level up</div><div class="lvnum disp" aria-label="Level '+to+'">'+lvlRoll(from,to)+'</div><div class="lvsub">You reached level '+to+(gift?'<br><b>'+gift+'</b>':'')+'</div></div>';
  document.body.appendChild(el);
  var end=function(){clearTimeout(LVUP);el.classList.add('off');setTimeout(function(){if(el.parentNode)el.remove();},500);};
  requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on');if(typeof juiceLevel==='function')juiceLevel(el,to<=10);});});
  el.addEventListener('click',end);LVUP=setTimeout(end,to<=10?1500:2600);}
/* New players meet the deeper systems one at a time, by level: a casual player is level 6 on day two, 10 on day five, and 13 (the first big boss, his mythic, the sets) after a week.
   Until then a system is not on the screen at all. Whoever had it open before v216 keeps it: state.opn */
var UNLOCK={dungeon:[1,'the Dungeon','Fight bosses that stand for bad habits, and earn chests and gear.'],shop:[6,'the Shop','Spend your gold on potions, shards and gear.'],forge:[10,'gear upgrades','Tap a piece of gear to make it stronger with your shards.']};
function unlocked(k){return lvl()>=UNLOCK[k][0]||!!(state.opn&&state.opn[k]);}
function lockedCard(k){var u=UNLOCK[k],L=lvl(),p=BOSS.progress(state.xp,lvlCap()),pct=Math.min(100,Math.round(100*(L-1+(p.pct||0)/100)/Math.max(1,u[0]-1)));
  return '<section class="card lockc"><div class="lockic">'+ic('lock')+'</div><div class="disp" style="font-size:22px">'+capF(u[1])+' opens at level '+u[0]+'</div><p class="small muted" style="margin:6px 0 10px">'+esc(u[2])+' You are level '+L+'. Complete habits and goals to get there.</p><div class="bar"><i style="width:'+pct+'%"></i></div></section>';}
function commit(){if(typeof firstSync==='function')firstSync();luckRoll(ui.modal);capXp();checkAch();capXp();var gift=levelGift();bountySync();if(typeof hSync==='function')hSync();if(typeof daySync==='function')daySync();if(typeof newCheck==='function')newCheck();state.updatedAt=Date.now();save();var L=lvl();if(ui.seenLv!=null&&L>ui.seenLv){showLevelUp(ui.seenLv,L,gift);var from=ui.seenLv,news=Object.keys(UNLOCK).filter(function(k){return from<UNLOCK[k][0]&&L>=UNLOCK[k][0]&&!(state.opn&&state.opn[k]);});if(news.length)setTimeout(function(){toast('New: '+news.map(function(k){return UNLOCK[k][1];}).join(' and ')+(news.length>1||news[0]==='forge'?' are':' is')+' open!');},3000);}ui.seenLv=L;render();}

/* ---------- derived hero ---------- */
function lvlCap(){return state.doorOpen?BOSS.MAX_LEVEL:BOSS.BASE_MAX;}
function lvl(){return BOSS.levelFor(state.xp,lvlCap());}
function baseDone(){return state.bossesDefeated.filter(function(x){return x<9;}).length;}
function skillLv(k){return BOSS.skillLevelFor(state.stats[k]||0,lvlCap());}
function skillLevels(){var o={};STATS.forEach(function(s){o[s[0]]=skillLv(s[0]);});return o;}
var UPG=[0,0.08,0.17,0.25];
function resolveItem(r,L){if(!r)return r;var it=r.mythic?MYTHIC.resolve(r,L):r,n=Math.min(3,r.up|0);if(!n||!it||!it.stats)return it;
  var c={},k,m=1+UPG[n];for(k in it)if(Object.prototype.hasOwnProperty.call(it,k))c[k]=it[k];c.stats={};
  for(k in it.stats)if(Object.prototype.hasOwnProperty.call(it.stats,k)){var v=it.stats[k]*m;c.stats[k]=k==='spd'?Math.round(v*1000)/1000:(k==='crit'||k==='luck')?Math.round(v*10)/10:Math.round(v);}
  c.up=n;c.name=r.mythic?upName(it.name,n):it.name+' +'+n;return c;}
/* a mythic grows a name with every upgrade; other gear keeps its number */
var UPNAME=['','Greater','Ultra','Supreme'];
function upName(s,n){return n?UPNAME[n]+' '+s.replace(/^The /,''):s;}
/* prices are set against what somebody who plays every day finds in a month: about 400 basic, 75 ultra and 20 legendary shards (tests/_setsim.js).
   +1 is a week of tasks for a mythic, +2 five Ultras, +3 more than two Legendaries. Melting helps out, it never replaces finding the real thing */
var UPB=[16,20,24,30,40,50],UPF=[1,0.5,0.24],TIERN=['Basic shards','Ultra shards','Mythic shards'],TIERK=['shards','shards2','shards3'],CONV=[10,5];
function upCost(r){var ri=r.mythic?5:Math.max(0,LOOT.RARITIES.map(function(x){return x.id;}).indexOf(r.rarity));return Math.max(1,Math.round(UPB[ri]*UPF[Math.min(2,r.up|0)]));}
function upTier(r){return Math.min(2,r.up|0);}
function convertShards(id){var x=String(id).split(':'),n=+x[0],c=Math.max(1,x[1]|0);if(!CONV[n]||!shPay(n,CONV[n]*c))return;state[TIERK[n+1]]+=c;ui.hAsk='';toast('+'+c+' '+(c===1?TIERN[n+1].replace('shards','shard'):TIERN[n+1]).toLowerCase());commit();}
function upRef(id){if(id.indexOf('e:')===0)return state.equipped[id.slice(2)]||null;var i=findBag(id);return i>=0?state.inventory[i]:null;}
/* what an upgrade takes out of his shards, [basic, ultra, legendary]: the right kind first, and what is missing from the kind below, swapped on the way. null = not enough */
function upPlan(r){var k=upTier(r),need=upCost(r),o=[0,0,0],n;for(;k>=0&&need>0;k--){n=Math.min(shHave(k),need);o[k]=n;need-=n;if(need>0){if(!k)return null;need*=CONV[k-1];}}return o;}
function upgradeItem(id){var r=upRef(id);if(!r||(r.up|0)>=3)return;var p=upPlan(r),c=upCost(r),k;if(!p)return;for(k=0;k<3;k++)if(p[k])state[TIERK[k]]=shHave(k)-p[k];shPut(r,upTier(r),c);
  r.up=(r.up|0)+1;toast(r.mythic?'It is now the '+resolveItem(r,lvl()).name:'Upgraded to +'+r.up);commit();}
var PRESTIGE_COST=20;
function prestigeItem(id){var r=upRef(id);if(!r||!r.mythic||!MYTHIC.canPrestige(r))return;if(lvl()<99){toast('Prestige unlocks at level 99');return;}
  if(!shPay(2,PRESTIGE_COST))return;
  r.il=MYTHIC.capIl();r.pr=1;toast('Prestiged: now at final-boss power');commit();}
function prestigeInfo(r){if(!r.mythic||!MYTHIC.canPrestige(r))return '';
  var c={},p;for(p in r)if(Object.prototype.hasOwnProperty.call(r,p))c[p]=r[p];c.il=MYTHIC.capIl();
  var L=lvl(),cur=resolveItem(r,L),nx=resolveItem(c,L),fv=function(key,v){return key==='spd'?spdP(v):key==='crit'||key==='luck'?v.toFixed(1):fmtN(v);},
    ch=SK.filter(function(x){return nx.stats[x];}).map(function(x){return SKL[x]+' '+fv(x,cur.stats[x])+' \u2192 '+fv(x,nx.stats[x]);}).join(' \u00b7 ');
  return '<div class="upi" style="margin-top:8px"><b>Prestige</b> <span>'+ch+'</span><small>Costs '+PRESTIGE_COST+' mythic shards at level 99. Brings this legendary item up to the power of the last boss\'s one, never beyond it. Upgrades are kept.</small></div>';}
function prestigeHtml(r,id){if(!r.mythic)return '';var d=MYTHIC.byId(r.mythic);if(!d||d.boss>=9)return '';
  if(!MYTHIC.canPrestige(r))return '<div class="small muted" style="margin-top:6px">Prestiged: this piece has the power of the last boss\'s legendary item.</div>';
  var ok=lvl()>=99;
  if(!ok)return ''; /* not before level 99 */
  return '<button class="btn sm'+(state.shards3>=PRESTIGE_COST?' pri':' ghost')+'" data-act="prestige" data-id="'+id+'" style="margin-top:10px">'+'Prestige · '+PRESTIGE_COST+' mythic'+'</button>'+prestigeInfo(r);}
/* what the next upgrade changes: [[stat, now, then], ..], biggest first */
function upSteps(r){var n=Math.min(3,r.up|0),L=lvl(),c={},p,a,b;if(n>=3)return [];for(p in r)if(Object.prototype.hasOwnProperty.call(r,p))c[p]=r[p];c.up=n+1;a=resolveItem(r,L).stats;b=resolveItem(c,L).stats;
  return ['atk','def','hp','spd','crit','luck'].filter(function(k){return (b[k]||0)>(a[k]||0)&&statV(k,a[k])!==statV(k,b[k]);}).map(function(k){return [k,a[k],b[k]];});}
/* the same for one more level */
function lvSteps(r){var L=lvl(),lv=meltLv(r),a,b;if(lv>=upCap(r))return [];a=resolveItem(r,L).stats;b=resolveItem(lupMade(r,lv+1),L).stats;return SK.filter(function(k){return (b[k]||0)>(a[k]||0);}).map(function(k){return [k,a[k],b[k]];});}
/* what he gets, before he pays: Attack 120 -> 134 +14, one line per stat. Small steps in crit and luck get a decimal more, so they never look like nothing */
function gainHtml(t,l){if(!l.length)return '';var f=function(k,v,fine){return fine?(k==='spd'?Math.round(v*10000)/100:Math.round(v*100)/100)+'%':statV(k,v);};
  return '<div class="gn"><p>'+t+'</p>'+l.map(function(x){var k=x[0],d=x[2]-x[1],fine=!/^(atk|def|hp)$/.test(k)&&(statV(k,x[1])===statV(k,x[2])||statV(k,d)==='0%');return '<div>'+stI(k)+'<span>'+STN[k]+'</span><b class="num">'+f(k,x[1],fine)+' \u2192 '+f(k,x[2],fine)+'</b><em class="num">+'+f(k,d,fine)+'</em></div>';}).join('')+'</div>';}
/* TWO MENUS under the stats of a piece: Level and Upgrade, one open at a time. Each says first what it gives (gainHtml) */
function upHtml(r,id){var n=Math.min(3,r.up|0),p=n<3?upPlan(r):null;
  return (n>=3?'<p class="sk-d">Fully upgraded.</p>':gainHtml('This upgrade gives',upSteps(r))+'<button class="btn full sk-u'+(p?' pri':'')+'" data-act="upgrade" data-id="'+id+'"'+(p?'':' disabled')+'>Upgrade <span class="sk-c num">'+(p?[2,1,0].filter(function(k){return p[k];}).map(function(k){return gemSvg(k,16)+p[k];}).join('<i>+</i>'):gemSvg(n,16)+shHave(n)+' / '+upCost(r))+'</span></button>')+prestigeHtml(r,id);}
function skHtml(r,id){if(!unlocked('forge'))return '';var n=Math.min(3,r.up|0),pips='',i,b=function(k,t){var on=ui.sk===k;return '<button class="sk-h'+(on?' on':'')+'" data-act="sk" data-id="'+k+'" aria-expanded="'+on+'">'+t+pdIcon('M6 9l6 6 6-6',2.4)+'</button>';};for(i=0;i<3;i++)pips+='<i class="pip'+(i<n?' on':'')+'"></i>';
  return '<div class="sk"><div class="sk-two">'+b('lv','<b class="num">Level '+meltLv(r)+'</b>')+b('up','<b>Upgrade</b><span class="pips" aria-label="'+n+' of 3">'+pips+'</span>')+'</div>'+(ui.sk==='lv'?'<div class="sk-p">'+meltHtml(r,id)+'</div>':ui.sk==='up'?'<div class="sk-p">'+upHtml(r,id)+'</div>':'')+'</div>';}
function slotOf(r){return r.mythic?MYTHIC.byId(r.mythic).slot:r.slot;}
function gearMap(){var L=lvl(),m={};SLOTS.forEach(function(sl){m[sl]=resolveItem(state.equipped[sl],L)||null;});return m;}
/* Skill bonuses: pct = percent of your total per skill level, abs = flat points per skill level */
var SKB={body:{label:'Body',pct:{hp:0.3,atk:0.15}},craft:{label:'Craft',abs:{crit:0.05}},mind:{label:'Mind',abs:{spd:0.0008,luck:0.1}},spirit:{label:'Spirit',pct:{def:0.3}},career:{label:'Career',abs:{luck:0.1}}};
var SKCAP={hp:{pct:30},atk:{pct:15},def:{pct:30},crit:{abs:5},spd:{abs:0.08},luck:{abs:15}}; /* max total bonus from all skills together */
for(var _k in {atk:1,def:1,hp:1,spd:1,crit:1,luck:1})SKCAP[_k]=SKCAP[_k]||{};
function skillBonus(){var o={},k,sl=skillLevels();SK.forEach(function(x){o[x]={pct:0,abs:0};});
  Object.keys(SKB).forEach(function(sk){var L=sl[sk]||1,d=SKB[sk],st;if(L<=1)return;L-=1;
    for(st in (d.pct||{}))o[st].pct+=d.pct[st]*L;for(st in (d.abs||{}))o[st].abs+=d.abs[st]*L;});
  SK.forEach(function(x){o[x].pct=Math.min(SKCAP[x].pct||0,o[x].pct);o[x].abs=Math.min(SKCAP[x].abs||0,o[x].abs);});return o;}
function heroStats(){var b=BOSS.baseStats(lvl()),g=LOOT.totalStats(gearMap()),t={},sb=skillBonus();SK.forEach(function(k){t[k]=((b[k]||0)+(g[k]||0))*(1+sb[k].pct/100)+sb[k].abs;});
  var cb=cB();t.atk*=1+(cb.atk||0)/100;t.def*=1+(cb.def||0)/100;t.hp*=1+(cb.hp||0)/100;t.spd*=1+(cb.spd||0)/100;t.crit+=(cb.crit||0);
  var fs=SETS.bonus(state.equipped);t.atk*=1+fs.atk/100;t.def*=1+fs.def/100;t.hp*=1+fs.hp/100;t.crit+=fs.crit;t.luck+=fs.luck; /* full sets, sets.js */
  t.atk=Math.round(t.atk);t.def=Math.round(t.def);t.hp=Math.round(t.hp);t.spd=Math.round(t.spd*1000)/1000;t.crit=Math.min(75,Math.round(t.crit*10)/10);t.luck=Math.min(30,Math.round(t.luck*10)/10);return t;}
function skillGain(k,from){var t=0;(state.activity||[]).forEach(function(a){if(a.d>=from&&a.st&&(','+a.st+',').indexOf(','+k+',')>=0)t+=(a.xp||0)*(a.m||1);});return Math.round(t);}
function skillXpCard(){var cap=lvlCap(),mon=monday(),L=lvl(),rows=STATS.map(function(x){var k=x[0],xp=state.stats[k]||0,sl=skillLv(k),f=0.5,top=sl>=cap,cur=BOSS.cumXp(sl)*f,nxt=top?cur:BOSS.cumXp(sl+1)*f,into=Math.max(0,xp-cur),need=Math.max(1,nxt-cur),pct=top?100:Math.min(100,Math.floor(100*into/need)),wk=skillGain(k,mon),td=skillGain(k,today());
    return '<div class="skx"><div class="row sp"><span class="small"><i class="dot" style="--c:var(--'+k+')"></i> <b>'+x[1]+'</b> <span class="muted">Lv '+sl+'</span></span><span class="small num muted">'+(top?'Max level':fxs(into,L)+' / '+fxs(need,L)+' XP')+'</span></div>'+
     '<div class="bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="'+x[1]+' progress to next level"><i style="width:'+pct+'%;background:var(--'+k+')"></i></div>'+
     '<div class="small muted num">'+(td?'+'+fmtN(td)+' today · ':'')+'+'+fmtN(wk)+' this week · '+fxs(xp,L)+' total</div></div>';}).join('');
  return '<div class="skxl">'+rows+'</div>';}
function skillInfo(){var sl=skillLevels(),sb=skillBonus(),rows=Object.keys(SKB).map(function(sk){var d=SKB[sk],parts=[],st;
    for(st in (d.pct||{}))parts.push('+'+(d.pct[st]*(sl[sk]-1)).toFixed(1)+'% '+SKL[st]);
    for(st in (d.abs||{}))parts.push('+'+(st==='spd'?spdP(d.abs[st]*(sl[sk]-1)):(d.abs[st]*(sl[sk]-1)).toFixed(1)+'%')+' '+SKL[st]);
    return '<div class="upi" data-sk="'+sk+'"><b>'+d.label+' '+sl[sk]+'</b> <span>'+(sl[sk]>1?parts.join(' · '):'No bonus yet')+'</span></div>';}).join('');
  return '<div class="card"><div class="row sp"><span class="cap">Skill bonuses '+infoBtn('skills')+'</span></div>'+((ui.info&&ui.info.skills)?'<div class="infon upn" role="note"><div class="small muted">Each skill level gives a permanent bonus. Body: more health and attack. Craft: crit. Mind: speed and luck. Spirit: defence. Career: luck. They add on top of your gear. The total from all skills is capped: +30% health, +15% attack, +30% defence, +5% crit, +8% speed, +15% luck. A boss weak to a skill still gives +10% attack as well.</div>'+rows+'<div class="cap" style="margin:14px 0 0">Skill XP</div>'+skillXpCard()+'</div>':'<p class="small muted" style="margin:6px 0 0">Train a skill to get stronger. Tap i for the bonuses and your skill XP.</p>')+'</div>';}
function heroObj(){return {level:lvl(),stats:heroStats(),skillLevels:skillLevels(),healPct:(cB().heal||0)/100,pet:typeof petObj==='function'?petObj():null};}
function achCount(){return Object.keys(state.achievements||{}).length;}
/* ---------- streaks: log-in days, perfect days / weeks / months / years ---------- */
function touchLogin(){var t=today(),l=state.login||(state.login={last:'',streak:0,best:0});if(l.last===t)return stkBox();
  /* one missed day keeps the streak alive, once every GRACE_GAP days (the missed day itself does not count) */
  var was=l.last?(l.streak||0):0,next=l.last===FEAT.addDays(t,-1),mis=FEAT.addDays(t,-1),kept=!next&&was>1&&l.last===FEAT.addDays(t,-2)&&(!l.graceAt||daysApart(l.graceAt,mis)>=GRACE_GAP);
  if(kept)l.graceAt=mis;l.streak=next||kept?was+1:1;l.best=Math.max(l.best||0,l.streak);l.last=t;
  ui.streakNew={to:l.streak,kept:kept,lost:!next&&!kept&&was>1?was:0};l.show={d:t,to:l.streak,kept:kept,lost:ui.streakNew.lost}; /* kept in the save until he has really seen it: a reload or an update must not swallow it */
  stkBox(was>0);return true;}
function runStats(f){var best=0,run=0,i,cur=0;for(i=0;i<f.length;i++){if(f[i]){run++;if(run>best)best=run;}else run=0;}
  i=f.length-1;if(i>=0&&!f[i])i--;while(i>=0&&f[i]){cur++;i--;}return {cur:cur,best:best};} /* a period that is not perfect yet does not break the streak */
function streaks(){var t=today(),first=firstDay(),out={},l=state.login||{last:'',streak:0,best:0},sb=state.sbest||{},lc=(l.last===t||l.last===FEAT.addDays(t,-1))?(l.streak||0):0,c;
  out.login={cur:lc,best:Math.max(l.best||0,lc)};
  var d=[],w=[],dk,mon,n=0;
  if(first){
    for(dk=first,n=0;dk<=t&&n<4000;dk=FEAT.addDays(dk,1),n++)d.push(dayPerfect(dk));
    for(mon=FEAT.mondayOf(first),n=0;mon<=FEAT.mondayOf(t)&&n<700;mon=FEAT.addDays(mon,7),n++)w.push(perfDays(mon)>=5);
  }
  n=perfRun().m.length;out.pday=runStats(d);out.pweek=runStats(w);out.pmonth={cur:n,best:n};out.pyear={cur:Math.floor(n/12),best:Math.floor(n/12)}; /* months and years add up, they are never lost */
  for(c in out)out[c].best=Math.max(out[c].best,sb[c]||0);return out;}
function makeCtx(){var best=state.bestStreak||0,L=lvl();state.quests.forEach(function(q){if(q.kind==='daily')best=Math.max(best,q.streak||0);});
  return {level:lvl(),skillLevels:skillLevels(),chestsOpened:state.chestsOpened,bossesDefeated:state.bossesDefeated.length,legendaryFound:!!state.legendaryFound,totalCompleted:state.totalCompleted,bestStreak:best,streaks:streaks(),sets:setCounts(),won:hWon(),need:BOSS.cumXp(L+1)-BOSS.cumXp(L),lf:goldLf(),
    book:!!(state.adv&&Array.isArray(state.adv.done)&&state.adv.done.some(function(d){var b=qbById(d.bp);return b&&b.pg;}))};}

/* ---------- theme ---------- */
var skinKeys=[];
function themeName(){return document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';}
/* styles that were replaced: whoever had one gets its successor */
var UIOLD={blocky:'neon',pixelrpg:'comic',ronin:'comic',console:'astral'};
var UISTYLES=[['classic','Classic','Soft cards, bottom bar'],['arcade','Arcade','Pixel 8-bit game menu'],['bloom','Bloom','Cozy and soft, like a farming game'],['comic','Comic','Bold panels, thick lines and big colours'],['neon','Neon','Clean cyberpunk, dark with neon light'],['astral','Astral','Deep space, stars and a ringed planet']];
function applyTheme(){var p=state?state.theme:'light',light=p==='light'||(p==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.setAttribute('data-theme',light?'light':'dark');
  if(state&&UIOLD[state.ui])state.ui=UIOLD[state.ui];
  document.documentElement.setAttribute('data-ui',(state&&UISTYLES.some(function(u){return u[0]===state.ui;}))?state.ui:'classic');
  var mc=document.querySelector('meta[name=theme-color]');if(mc)mc.setAttribute('content',getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||(light?'#f3f2fb':'#18181f'));
  if(typeof barsStyle==='function')barsStyle(light);
  skinKeys.forEach(function(k){document.documentElement.style.removeProperty(k);});skinKeys=[];
  if(state){var v=COMP.skinVars(state.skin,themeName())||{};Object.keys(v).forEach(function(k){document.documentElement.style.setProperty(k,v[k]);skinKeys.push(k);});}}
if(window.matchMedia)matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){applyTheme();if(state)render();});

