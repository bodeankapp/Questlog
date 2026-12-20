/* Life Questlog app: wires loot, mythic, boss, hero, features, companions and suggest into the UI. */
(function(){
'use strict';
var KEY='life-questlog-v1',TKEY='ql-timer-v1';
var STATS=[['body','Body'],['mind','Mind'],['craft','Craft'],['career','Career'],['spirit','Spirit']];
var CADENCE=[['daily','Daily'],['weekly','Weekly'],['monthly','Monthly'],['yearly','Yearly']];
var CAD={daily:1,weekly:1,monthly:1,yearly:1};
var LOCKN={weekly:[5,'perfect days'],monthly:[3,'perfect weeks'],yearly:[9,'perfect months']}; /* hard-lock rules: a locked goal can only be ticked once its streak is earned */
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
  flame:'M12 3c.6 3 4 5 4 9.2A4 4 0 0 1 8 13c0-1.8.8-3 2-4 0 1.6.7 2.6 1.6 2.9C12.2 9 11.6 6 12 3z',
 home:'M3 11l9-8 9 8v10H3z',plan:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',plus:'M12 5v14M5 12h14',quests:'M5 4h14v16H5zM9 10l2 2 4-4M9 16h6',dungeon:'M12 2l8 10-8 10-8-10zM12 8l3 4-3 4-3-4z',
 hero:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',more:'M4 6h16M4 12h16M4 18h16',
 journal:'M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM9 8h6',focus:'M12 21a8 8 0 100-16 8 8 0 000 16zM12 9v4l3 2',
 trophy:'M7 4h10v5a5 5 0 01-10 0zM5 5H3v2a3 3 0 003 3M19 5h2v2a3 3 0 01-3 3M10 15h4v4h-4zM8 21h8',
 paw:'M12 15c-3 0-5 2-5 4 0 1.5 1.5 2 3 2h4c1.5 0 3-.5 3-2 0-2-2-4-5-4zM6 11a1.5 2 0 100-4 1.5 2 0 000 4zM18 11a1.5 2 0 100-4 1.5 2 0 000 4zM10 8a1.5 2 0 100-4 1.5 2 0 000 4zM14 8a1.5 2 0 100-4 1.5 2 0 000 4z',
 quote:'M7 7h4v4H8c0 2 1 3 3 3M15 7h4v4h-3c0 2 1 3 3 3',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
 bulb:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z',chest:'M3 10h18v9H3zM3 10a9 6 0 0118 0M12 10v4',
 mic:'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4M9 21h6',check:'M4 10.5l4 4 8-9',sword:'M4 20l3-3M7 17l-2-2M7 17l2 2M9 15L19 5V3h-2L7 13',helm:'M5 14a7 7 0 0114 0v5h-4v-3H9v3H5z',armor:'M7 4L3 7l2 4h2v9h10v-9h2l2-4-4-3-2 2h-4z',legs:'M7 3h10l1 18h-5l-1-9-1 9H6z',boots:'M8 3h5v9l6 3v5H5v-5l3-2z',gem:'M12 3l3 6 6 1-4.500 4.500 1 6.500L12 18l-5.500 3 1-6.500L3 10l6-1z',sync:'M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4',chev:'M9 6l6 6-6 6'};
function loginStrip(){var t=today(),l=state.login||{last:'',streak:0,best:0},cur=(l.last===t||l.last===FEAT.addDays(t,-1))?(l.streak||0):0,
  cat=FEAT.STREAKCATS.filter(function(c){return c.id==='login';})[0],nx=null,i,dots='';
  if(cat)for(i=0;i<cat.steps.length;i++)if(cat.steps[i]>cur){nx=cat.steps[i];break;}
  var fill=cur>0?((cur-1)%7)+1:0;for(i=1;i<=7;i++){dots+='<i class="lgd'+(i<=fill?' on':'')+(i===fill?' now':'')+'"></i>';}
  return '<div class="lgs" role="img" aria-label="Daily log-in streak: '+cur+' '+(cur===1?'day':'days')+(nx?', next goal '+nx:'')+'"><span class="lgf">'+ic('flame')+'</span><span class="lgn num"><b>'+cur+'</b> <span class="muted">day'+(cur===1?'':'s')+'</span></span><span class="lgds">'+dots+'</span>'+(nx?'<span class="lgx small muted num">next '+nx+'</span>':'')+'</div>';}
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';}

var state=null,ui={timerAlert:[],timerEdit:null,arena:null,fighting:false,vRot:true,tab:'home',sub:null,seg:'today',hGoal:'daily',qtab:'main',pDate:null,pMonth:null,pYear:null,evForm:null,evMenu:null,evConfirm:null,form:false,formKind:null,editId:null,menuId:null,confirmId:null,modal:null,cq:'all',jDate:null,jEdit:null,jDraft:'',jMood:3,jTags:'',fPreset:'pomodoro',fStat:'mind',fLabel:'',importMsg:'',report:'',flash:false,openDone:false};
var checking=false,toastTimer=null,tick=null,winCache={};

function $(s){return document.querySelector(s);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function rid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function today(){return FEAT.dateKey(Date.now());}
function monday(){return FEAT.mondayOf(today());}
function evById(id){return state.events.filter(function(e){return e.id===id;})[0];}
function byId(id){return state.quests.filter(function(q){return q.id===id;})[0];}
function statName(k){if(!k)return 'Overall';return (STATS.filter(function(s){return s[0]===k;})[0]||[0,k])[1];}
function compOpen(n){var r=COMP.unlocked(n),o=(state&&state.compOwned)||[];o.forEach(function(id){if(r.indexOf(id)<0)r.push(id);});return r;} /* unlocked now, plus any you already had before the unlock counts went up */
function cB(){try{if(compOpen(achCount()).indexOf(state.companion)<0)return {};return COMP.boostOf(state&&state.companion)||{};}catch(e){return {};}}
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
function perfWeeks(ym){var first=ym+'-01',m=FEAT.mondayOf(first),n=0;if(m<first)m=FEAT.addDays(m,7);for(;m.slice(0,7)===ym;m=FEAT.addDays(m,7))if(perfDays(m)>=5)n++;return n;}
function perfMonths(y){var n=0,i;for(i=1;i<=12;i++)if(perfWeeks(y+'-'+pad(i))>=3)n++;return n;}
var REQT=[['none','No requirement'],['perfect','Perfect days, weeks or months (weekly, monthly, yearly goals)'],['count','Complete a habit a number of times'],['after','Another quest is done first'],['date','Not before a date and time'],['streak','Keep a habit streak']];
var PTXT={daily:'today',weekly:'this week',monthly:'this month',yearly:'this year'};
function doneNow(q){return CAD[q.kind]?isDone(q):!!q.done;}
function actRange(q){var t=today(),m;if(q.kind==='daily')return [t,t];if(q.kind==='weekly'){m=FEAT.mondayOf(t);return [m,FEAT.addDays(m,6)];}if(q.kind==='monthly')return [t.slice(0,7)+'-01',t.slice(0,7)+'-31'];if(q.kind==='yearly')return [t.slice(0,4)+'-01-01',t.slice(0,4)+'-12-31'];return ['0000-00-00','9999-99-99'];}
function actCountFor(q,a){var r=actRange(q),n=0;(state.activity||[]).forEach(function(e){if(e.d<r[0]||e.d>r[1])return;if(a==='any'?e.k==='habit':e.key==='q'+a)n++;});return n;}
function reqItems(q){var out=[],t=today(),per=PTXT[q.kind]?' '+PTXT[q.kind]:'',need,have;
  if(q.lock&&LOCKN[q.kind]){need=LOCKN[q.kind][0];have=q.kind==='weekly'?perfDays(FEAT.mondayOf(t)):q.kind==='monthly'?perfWeeks(t.slice(0,7)):perfMonths(t.slice(0,4));
    out.push({ok:have>=need,have:Math.min(have,need),need:need,chip:Math.min(have,need)+'/'+need+' '+LOCKN[q.kind][1],label:'Get '+need+' '+LOCKN[q.kind][1]+per});}
  (q.req||[]).forEach(function(r){var tq,h,nm;
    if(r.t==='count'){tq=r.a==='any'?null:byId(r.a);if(r.a!=='any'&&!tq)return;h=actCountFor(q,r.a);
      out.push({ok:h>=r.n,have:Math.min(h,r.n),need:r.n,chip:Math.min(h,r.n)+'/'+r.n+(r.a==='any'?' habits done':' times'),label:(r.a==='any'?'Complete any daily habit ':'Complete "'+tq.title+'" ')+r.n+(r.n===1?' time':' times')+per});}
    else if(r.t==='after'){tq=byId(r.id);if(!tq)return;out.push({ok:doneNow(tq),chip:'finish "'+tq.title.slice(0,22)+'" first',label:'Finish "'+tq.title+'" first'});}
    else if(r.t==='date'){nm=new Date(r.ts).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});out.push({ok:Date.now()>=r.ts,chip:'opens '+nm,label:'Not before '+nm});}
    else if(r.t==='streak'){tq=byId(r.id);if(!tq||!CAD[tq.kind])return;h=liveStreak(tq);
      out.push({ok:h>=r.n,have:Math.min(h,r.n),need:r.n,chip:Math.min(h,r.n)+'/'+r.n+' '+PER[tq.kind]+' streak',label:'Reach a '+r.n+'-'+PER[tq.kind]+' streak on "'+tq.title+'"'});}
  });return out;}
function lockInfo(q){if(!q)return null;var it=reqItems(q);if(!it.length)return null;var un=it.filter(function(x){return !x.ok;});
  return {items:it,locked:un.length>0,chip:un.length?un[0].chip:'',msg:un.length?un[0].label:'',more:Math.max(0,un.length-1)};}
function lockChip(q,btn){var L=lockInfo(q);if(!L||doneNow(q))return '';return '<span class="lockc">'+(L.locked?'Locked \u00b7 '+esc(L.chip)+(L.more?' +'+L.more+' more':''):'Unlocked \u00b7 requirements met')+'</span>'+(btn?infoBtn('lk'+q.id):'');}
var WDN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function dayChips(mon){var t=today(),h='',i,dk,st,p,txt,d;for(i=0;i<7;i++){dk=FEAT.addDays(mon,i);d=FEAT.parseKey(dk);st=dayStat(dk);p=dayPerfect(dk);
  txt=!st?'\u2013':(state.perfFix&&state.perfFix[dk])?'\u2713*':p?'\u2713':(st.none?'no data':st.done+'/'+st.total);
  h+='<div class="pfd'+(p?' on':'')+(!st?' off':'')+'"><span>'+WDN[d.getDay()]+' '+d.getDate()+'</span><b>'+txt+'</b></div>';}return '<div class="pfg">'+h+'</div>';}
function lockBox(q){var L=lockInfo(q);if(!L||!(ui.info&&ui.info['lk'+q.id]))return '';var t=today(),h='',m,ym,i,mons,list='<div class="small muted">All of these must be met:</div>'+L.items.map(function(x){return '<div class="upi"><span>'+(x.ok?'\u2713 ':'\u2022 ')+esc(x.label)+'</span>'+(x.need?'<span class="num muted">'+x.have+'/'+x.need+'</span>':'')+'</div>';}).join('');
  if(!(q.lock&&LOCKN[q.kind]))return '<div class="infon upn" role="note">'+list+'</div>';
  var note='<div class="small muted" style="margin-top:6px">A perfect day: at least '+FEAT.MIN_PERFECT+' daily habits due and all done. A * marks a day that was set to perfect earlier.</div>';
  if(q.kind==='weekly'){h='<div class="small muted">This week</div>'+dayChips(FEAT.mondayOf(t));}
  else if(q.kind==='monthly'){ym=t.slice(0,7);m=FEAT.mondayOf(ym+'-01');if(m<ym+'-01')m=FEAT.addDays(m,7);
    for(;m.slice(0,7)===ym;m=FEAT.addDays(m,7)){var pd=perfDays(m);h+='<div class="small" style="margin-top:8px"><b>Week of '+FEAT.parseKey(m).getDate()+' '+monthName(ym).split(' ')[0]+'</b> <span class="muted num">'+pd+'/5 perfect days'+(pd>=5?' \u00b7 perfect week':'')+'</span></div>'+dayChips(m);}}
  else{for(i=1;i<=12;i++){var pw=perfWeeks(t.slice(0,4)+'-'+pad(i));h+='<div class="upi"><b>'+monthName(t.slice(0,4)+'-'+pad(i)).split(' ')[0]+'</b> <span class="num">'+pw+'/3 perfect weeks'+(pw>=3?' \u00b7 perfect month':'')+'</span></div>';}}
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
function liveStreak(q){return (q.lastDone===keyFor(q.kind)||q.lastDone===prevOf(q))?q.streak:0;}

/* ---------- state ---------- */
function qStats(q){return (q.stats&&q.stats.length)?q.stats:[q.stat];}
function statChips(q){return qStats(q).map(function(k){return '<i class="dot" style="--c:var(--'+k+')"></i> '+statName(k);}).join(' \u00b7 ');}
function mk(kind,title,stat,effort){return {id:rid(),kind:kind,title:title,stat:stat,stats:[stat],effort:effort,due:'',created:Date.now(),lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0};}
function seed(){var big=mk('main','Choose one big goal for this year','mind',3);
  big.subs=[{id:rid(),title:'Write down why it matters to you',done:false}];
  return {v:2,updatedAt:0,name:'Hero',xp:0,quests:[mk('daily','Read 10 pages','mind',1),mk('daily','Move for 20 minutes','body',1),mk('weekly','Weekly review: plan the next week','mind',2),big]};}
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
  s.stats=Object.assign({body:0,mind:0,craft:0,career:0,spirit:0},s.stats||{});
  ['quests','log','inventory','bossesDefeated','savedQuotes','dismissedSuggestions','acceptedSuggestions'].forEach(function(k){if(!Array.isArray(s[k]))s[k]=[];});
  s.quests.forEach(function(q){q.days=Array.isArray(q.days)?q.days.filter(function(x){return x>=0&&x<=6&&x%1===0;}):[];q.subs=Array.isArray(q.subs)?q.subs:[];q.fz=(Array.isArray(q.fz)?q.fz:[]).filter(function(z){return z&&/^\d{4}-\d\d-\d\d$/.test(z.f)&&/^\d{4}-\d\d-\d\d$/.test(z.t)&&z.f<=z.t;}).map(function(z){return {f:z.f,t:z.t};}).slice(-12);q.st=STAT_K[q.st]?q.st:'';q.ups=cleanUps(q.ups);q.subs.forEach(function(x){x.st=STAT_K[x.st]?x.st:'';x.ups=cleanUps(x.ups);});q.effort=+q.effort||1;if(!Array.isArray(q.stats)||!q.stats.length)q.stats=[q.stat||'mind'];q.lock=!!q.lock&&!!LOCKN[q.kind];q.req=(Array.isArray(q.req)?q.req:[]).filter(function(r){return r&&({count:1,after:1,date:1,streak:1})[r.t];}).slice(0,3);});
  if(!s.lockPerfect1){s.lockPerfect1=true;s.quests.forEach(function(q){if(LOCKN[q.kind]&&/perfect/i.test(q.title||'')&&!q.lock){q.lock=true;q.effort=5;q.stats=STATS.map(function(x){return x[0];});q.stat=q.stats[0];}});}
  s.login=(s.login&&typeof s.login==='object')?{last:String(s.login.last||''),streak:+s.login.streak||0,best:+s.login.best||0}:{last:'',streak:0,best:0};
  if(!Array.isArray(s.compOwned))s.compOwned=[];
  if(!s.compGrand){s.compGrand=true;COMP.oldUnlocked(Object.keys(s.achievements||{}).length).forEach(function(id){if(s.compOwned.indexOf(id)<0)s.compOwned.push(id);});}
  s.sbest=(s.sbest&&typeof s.sbest==='object'&&!Array.isArray(s.sbest))?s.sbest:{};
  s.perfFix=(s.perfFix&&typeof s.perfFix==='object'&&!Array.isArray(s.perfFix))?s.perfFix:{};
  s.bossChests=Array.isArray(s.bossChests)?s.bossChests.filter(function(c){return c&&c.id&&BOSS.BOSSES[c.boss];}):[];
  s.equipped=s.equipped||{};if(!s.bossXpFix){var OLDX=[150,300,500,800,1200,1800,2600,3600,6000];(Array.isArray(s.bossesDefeated)?s.bossesDefeated:[]).forEach(function(bi){var bb=BOSS.BOSSES[bi],d=bb?OLDX[bi]-bb.reward.xp:0;if(d>0){s.xp=Math.max(0,(+s.xp||0)-d);if(s.stats&&bb.weakness in s.stats)s.stats[bb.weakness]=Math.max(0,(+s.stats[bb.weakness]||0)-d);}});s.bossXpFix=1;}
  if(!s.bossUndo30){ /* one-time: Comfort Zone Golem (level 30 boss) was beaten too early, so it counts as not cleared again */
    var gi=Array.isArray(s.bossesDefeated)?s.bossesDefeated.indexOf(3):-1;
    if(gi>=0){var gb=BOSS.BOSSES[3];s.bossesDefeated.splice(gi,1);s.xp=Math.max(0,(+s.xp||0)-gb.reward.xp);if(s.stats)s.stats[gb.weakness]=Math.max(0,(+s.stats[gb.weakness]||0)-gb.reward.xp);s.gold=Math.max(0,(+s.gold||0)-gb.reward.gold);
      s.inventory=(s.inventory||[]).filter(function(x){return x.mythic!=='m_golem';});Object.keys(s.equipped||{}).forEach(function(k){if(s.equipped[k]&&s.equipped[k].mythic==='m_golem')delete s.equipped[k];});}
    s.bossUndo30=1;}
  if(!s.slotFix1){ /* one-time: any empty gear slot gets the best piece from the bag (the Golem reset had emptied the chest slot) */
    ['weapon','helm','chest','legs','boots','trinket'].forEach(function(sl){if(s.equipped[sl])return;var best=-1,bs=-1;
      (s.inventory||[]).forEach(function(r,i){var rs=r.mythic?MYTHIC.byId(r.mythic).slot:r.slot;if(rs!==sl)return;var sc=LOOT.itemScore(r.mythic?MYTHIC.resolve(r,BOSS.levelFor(+s.xp||0,99)):r);if(sc>bs){bs=sc;best=i;}});
      if(best>=0){s.equipped[sl]=s.inventory.splice(best,1)[0];}});
    s.slotFix1=1;}
  if(!s.grantChest1){ /* one-time replacement chest piece (uncommon, shop rarity, at the player's level) */
    var gl=BOSS.levelFor(+s.xp||0,99),gi2=LOOT.makeItem('chest','uncommon',gl);gi2.id='gift'+Date.now().toString(36);
    if(!s.equipped.chest)s.equipped.chest=gi2;else s.inventory.push(gi2);
    s.grantChest1=1;}
  s.doorOpen=!!s.doorOpen&&s.bossesDefeated.filter(function(x){return x<9;}).length>=9;s.trophies=(Array.isArray(s.trophies)?s.trophies:[]).filter(function(t){return t&&Number.isInteger(t.boss)&&t.boss>=0&&t.boss<9&&s.bossesDefeated.indexOf(t.boss)>=0;}).map(function(t){return {boss:t.boss,date:/^\d{4}-\d{2}-\d{2}$/.test(t.date||'')?t.date:'',level:+t.level||0,rounds:+t.rounds||0};});
  s.bossesDefeated.forEach(function(bi){if(Number.isInteger(bi)&&bi>=0&&bi<9&&!s.trophies.some(function(t){return t.boss===bi;}))s.trophies.push({boss:bi,date:'',level:0,rounds:0});});
  var mlv=BOSS.levelFor(+s.xp||0,99);s.inventory.forEach(function(x){migrateItem(x,mlv);});Object.keys(s.equipped).forEach(function(k){migrateItem(s.equipped[k],mlv);});s.gold=+s.gold||0;s.shards=Math.max(0,Math.floor(+s.shards||0));s.gxp=(s.gxp&&typeof s.gxp==='object'&&s.gxp.day)?{day:String(s.gxp.day),xp:Math.max(0,+s.gxp.xp||0)}:{day:'',xp:0};s.shards2=Math.max(0,Math.floor(+s.shards2||0));s.shards3=Math.max(0,Math.floor(+s.shards3||0));s.shDay=(s.shDay&&typeof s.shDay==='object'&&s.shDay.day)?{day:String(s.shDay.day),n:Math.max(0,+s.shDay.n||0)}:{day:'',n:0};s.potions={heal:Math.max(0,Math.min(5,+(s.potions&&s.potions.heal)||0)),power:Math.max(0,Math.min(5,+(s.potions&&s.potions.power)||0))};s.dayChests=(s.dayChests&&typeof s.dayChests==='object')?s.dayChests:{};s.shop=(s.shop&&typeof s.shop==='object'&&Array.isArray(s.shop.sold))?{day:String(s.shop.day||''),sold:s.shop.sold.slice(0,40)}:{day:'',sold:[]};s.pity=s.pity||{chestsSinceRare:0};s.dayPity=Math.max(0,Math.floor(+s.dayPity||0));s.chestsOpened=+s.chestsOpened||0;
  s.totalCompleted=+s.totalCompleted||0;s.xp=+s.xp||0;s.name=s.name||'Hero';s.updatedAt=+s.updatedAt||0;
  if(!Object.keys(s.equipped).length&&!s.inventory.length&&!s.chestsOpened){
    ['weapon','helm','chest','legs','boots'].forEach(function(sl){var it=LOOT.makeItem(sl,'common',5,function(){return 0.5;});it.flavour='Your starting kit. Better gear comes from weekly chests and bosses.';s.equipped[sl]=it;});}
  s.companion=s.companion||'chick';s.skin=s.skin||COMP.SKINS[0].id;
  if(!Array.isArray(s.bossPaid))s.bossPaid=[];
  if(!s.bossReset1){s.bossReset1=true;s.bossesDefeated=s.bossesDefeated.filter(function(bi){var bb=BOSS.BOSSES[bi];if(bi>=9&&bb&&bb.recLevel>=23){if(s.bossPaid.indexOf(bi)<0)s.bossPaid.push(bi);return false;}return true;});if(typeof s.lightShown==='number')s.lightShown=Math.min(s.lightShown,s.bossesDefeated.length);}
  if(typeof s.lightShown!=='number')s.lightShown=Array.isArray(s.bossesDefeated)?s.bossesDefeated.length:0;
  if(!Array.isArray(s.events))s.events=[];s.events=s.events.filter(function(e){return e&&e.title&&/^\d{4}-\d{2}-\d{2}$/.test(e.date||'');}).map(function(e){return {id:e.id||rid(),title:String(e.title),date:e.date,time:/^\d{2}:\d{2}$/.test(e.time||'')?e.time:'',done:!!e.done,note:e.note||'',uid:e.uid||'',src:e.src==='google'?'google':'',sh:Math.max(0,+e.sh||0),shDay:e.shDay||'',gold:Math.max(0,+e.gold||0),gxp:Math.max(0,+e.gxp||0),gxpDay:e.gxpDay||'',mins:Math.min(1440,Math.max(0,Math.round(+e.mins||0))),tmin:Math.min(600,Math.max(0,Math.round(+e.tmin||0)))};});
  s.projects=(Array.isArray(s.projects)?s.projects:[]).filter(function(p){return p&&p.title;}).slice(0,60).map(function(p){var sub=function(a){return (Array.isArray(a)?a:[]).filter(function(u){return u&&u.title;}).slice(0,30).map(function(u){return {id:u.id||rid(),title:String(u.title).slice(0,80),done:!!u.done};});};
    return {id:p.id||rid(),title:String(p.title).slice(0,80),goal:String(p.goal||'').slice(0,600),status:PJST[p.status]?p.status:'active',due:/^\d{4}-\d{2}-\d{2}$/.test(p.due||'')?p.due:'',created:+p.created||Date.now(),stat:STATS.some(function(x){return x[0]===p.stat;})?p.stat:'mind',effort:[1,2,3,5].indexOf(+p.effort)>=0?+p.effort:3,doneAt:+p.doneAt||0,awarded:+p.awarded||0,goldAwarded:+p.goldAwarded||0,ups:cleanUps(p.ups),
      tasks:(Array.isArray(p.tasks)?p.tasks:[]).filter(function(t){return t&&t.title;}).slice(0,200).map(function(t){return {id:t.id||rid(),title:String(t.title).slice(0,120),done:!!t.done,st:STAT_K[t.st]?t.st:'',due:/^\d{4}-\d{2}-\d{2}$/.test(t.due||'')?t.due:'',subs:sub(t.subs),ups:cleanUps(t.ups)};})};});
  s.tasks=(Array.isArray(s.tasks)?s.tasks:[]).filter(function(t){return t&&t.title&&/^\d{4}-\d{2}-\d{2}$/.test(t.date||'');}).map(function(t){return {id:t.id||rid(),title:String(t.title).slice(0,120),date:t.date,done:!!t.done,size:(t.size==='q'||t.size==='b')?t.size:'n',sh:Math.max(0,+t.sh||0),shDay:t.shDay||'',gold:Math.max(0,+t.gold||0),gxp:Math.max(0,+t.gxp||0),gxpDay:t.gxpDay||'',tmin:Math.min(600,Math.max(0,Math.round(+t.tmin||0))),subs:(Array.isArray(t.subs)?t.subs:[]).filter(function(u){return u&&u.title;}).slice(0,20).map(function(u){return {id:u.id||rid(),title:String(u.title).slice(0,80),done:!!u.done};})};});
  if(!s.timers||typeof s.timers!=='object'||Array.isArray(s.timers))s.timers={};
  s.activity=(Array.isArray(s.activity)?s.activity:[]).filter(function(e){return e&&e.title&&/^\d{4}-\d{2}-\d{2}$/.test(e.d||'');});
  if(!s.actBack2){s.actBack2=true;var attr={},hd=s.history&&typeof s.history==='object'?s.history:{},wk=s.weekly&&typeof s.weekly==='object'?s.weekly:{},tk=ymd(new Date());
    (s.quests||[]).forEach(function(q){if(q.kind!=='daily'||!q.lastDone||!(q.streak>0))return;var d=new Date(q.lastDone+'T12:00:00'),n=q.streak,ds=Array.isArray(q.days)?q.days:[],g;while(n>0&&!isNaN(d)){(attr[ymd(d)]=attr[ymd(d)]||[]).push(q);n--;g=0;do{d.setDate(d.getDate()-1);g++;}while(ds.length&&ds.indexOf(d.getDay())<0&&g<8);}});
    Object.keys(hd).forEach(function(dk){var n=(hd[dk]&&hd[dk].dailiesDone)|0;if(n<1||!/^\d{4}-\d{2}-\d{2}$/.test(dk))return;var have=s.activity.filter(function(e){return e.k==='habit'&&e.d===dk;}),names=(attr[dk]||[]).filter(function(q){return !have.some(function(e){return e.key==='q'+q.id;});}),need=n-have.length,t=new Date(dk+'T12:00:00').getTime();
      while(need>0){var q=names.shift();s.activity.push({d:dk,t:t,k:'habit',key:q?'q'+q.id:'',title:q?q.title:'Daily habit (name not saved)',xp:0,m:1,st:q?(q.stats&&q.stats.length?q.stats:[q.stat]).join(','):'',c:'daily'});need--;}});
    Object.keys(wk).forEach(function(mon){var n=(wk[mon]&&wk[mon].done)|0;if(n<1||!/^\d{4}-\d{2}-\d{2}$/.test(mon))return;var end=new Date(mon+'T12:00:00');end.setDate(end.getDate()+6);var dk=ymd(end)>tk?tk:ymd(end),have=s.activity.filter(function(e){return e.k==='goal'&&e.c==='weekly'&&e.d>=mon&&e.d<=ymd(end);}),names=(s.quests||[]).filter(function(q){return q.kind==='weekly'&&q.lastDone===mon&&!have.some(function(e){return e.key==='q'+q.id;});}),need=n-have.length;
      while(need>0){var q=names.shift();s.activity.push({d:dk,t:new Date(dk+'T12:00:00').getTime(),k:'goal',key:q?'q'+q.id:'',title:q?q.title:'Weekly goal (name not saved)',xp:0,m:1,st:q?(q.stats&&q.stats.length?q.stats:[q.stat]).join(','):'',c:'weekly'});need--;}});}
  if(!s.actBack){s.actBack=true;s.tasks.forEach(function(t){if(t.done)s.activity.push({d:t.date,t:new Date(t.date+'T12:00:00').getTime(),k:'task',key:'t'+t.id,title:t.title,xp:t.gxp||0,m:1,st:''});});s.events.forEach(function(e){if(e.done)s.activity.push({d:e.date,t:new Date(e.date+'T12:00:00').getTime(),k:'event',key:'e'+e.id,title:e.title,xp:e.gxp||0,m:1,st:''});});}
  s.ui=UISTYLES.some(function(u){return u[0]===s.ui;})?s.ui:'classic';s.themeChosen=!!s.themeChosen;if(!s.theme||(s.theme==='system'&&!s.themeChosen))s.theme='light';
  return s;}
function load(){try{var t=localStorage.getItem(KEY);return t?normalize(JSON.parse(t)):null;}catch(e){return null;}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function capXp(){var c=BOSS.cumXp(lvlCap()),h=c*0.5;if(state.xp>c)state.xp=c;Object.keys(state.stats||{}).forEach(function(k){if(state.stats[k]>h)state.stats[k]=h;});}
function lvlRoll(from,to){var old=String(from),nw=String(to),n=Math.max(old.length,nw.length),o=old.padStart(n,' '),w=nw.padStart(n,' '),h='';
  for(var i=0;i<n;i++){var a=o[i].trim(),b=w[i].trim();h+=a===b?'<span class="lvd"><span class="lvs">'+esc(b)+'</span></span>':'<span class="lvd"><span class="lvo">'+esc(a)+'</span><span class="lvn">'+esc(b)+'</span></span>';}
  return h;}
var LVUP=null;
function showLevelUp(from,to){var old=document.getElementById('lvup');if(old)old.remove();clearTimeout(LVUP);
  var el=document.createElement('div');el.id='lvup';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  el.innerHTML='<div class="lvcard"><div class="lvcap">Level up</div><div class="lvnum disp" aria-label="Level '+to+'">'+lvlRoll(from,to)+'</div><div class="lvsub">You reached level '+to+'</div></div>';
  document.body.appendChild(el);
  var end=function(){clearTimeout(LVUP);el.classList.remove('on');el.classList.add('off');setTimeout(function(){if(el.parentNode)el.remove();},500);};
  requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on');});});
  el.addEventListener('click',end);LVUP=setTimeout(end,2600);}
function commit(){capXp();checkAch();capXp();state.updatedAt=Date.now();save();var L=lvl();if(ui.seenLv!=null&&L>ui.seenLv)showLevelUp(ui.seenLv,L);ui.seenLv=L;render();}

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
  c.up=n;c.name=it.name+' +'+n;return c;}
var UPB=[8,10,12,15,20,25],UPF=[1,0.4,0.25],TIERN=['Basic shards','Refined shards','Perfect shards'],TIERK=['shards','shards2','shards3'],CONV=[5,3];
function upCost(r){var ri=r.mythic?5:Math.max(0,LOOT.RARITIES.map(function(x){return x.id;}).indexOf(r.rarity));return Math.max(1,Math.round(UPB[ri]*UPF[Math.min(2,r.up|0)]));}
function upTier(r){return Math.min(2,r.up|0);}
function convertShards(n){var f=TIERK[n],t=TIERK[n+1],c=CONV[n];if(state[f]<c){toast('Need '+c+' '+TIERN[n].toLowerCase());return;}state[f]-=c;state[t]+=1;toast('1 '+TIERN[n+1].replace('shards','shard').toLowerCase()+' forged');commit();}
function forgeCard(){return '<div class="card forge"><div class="row sp"><span class="cap">Forge</span><span class="small muted">Upgrades use one shard type per step</span></div><div class="forge3">'+
  [0,1,2].map(function(i){return '<div class="fs t'+i+'"><b class="num">'+state[TIERK[i]]+'</b><span>'+TIERN[i]+'</span><small>Upgrade +'+(i+1)+'</small></div>';}).join('')+'</div><div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">'+
  [0,1].map(function(i){var ok=state[TIERK[i]]>=CONV[i];return '<button class="btn sm'+(ok?' pri':' ghost')+'" data-act="convert" data-id="'+i+'">'+CONV[i]+' '+TIERN[i].split(' ')[0].toLowerCase()+' → 1 '+TIERN[i+1].split(' ')[0].toLowerCase()+'</button>';}).join('')+'</div></div>';}
function upRef(id){if(id.indexOf('e:')===0)return state.equipped[id.slice(2)]||null;var i=findBag(id);return i>=0?state.inventory[i]:null;}
function upgradeItem(id){var r=upRef(id);if(!r||(r.up|0)>=3)return;var c=upCost(r);var tk=TIERK[upTier(r)];if(state[tk]<c){toast('Need '+c+' '+TIERN[upTier(r)].toLowerCase());return;}
  state[tk]-=c;r.up=(r.up|0)+1;toast('Upgraded to +'+r.up);commit();}
function upInfo(r,id){var n=Math.min(3,r.up|0),L=lvl(),cur=resolveItem(r,L),k,rows='',ik='u'+id;
  if(!(ui.info&&ui.info[ik]))return '';
  var fv=function(key,v){return key==='spd'?spdP(v):key==='crit'||key==='luck'?v.toFixed(1):fmtN(v);};
  for(k=n+1;k<=3;k++){var c={},p;for(p in r)if(Object.prototype.hasOwnProperty.call(r,p))c[p]=r[p];c.up=k;var nx=resolveItem(c,L),
    ch=SK.filter(function(x){return cur.stats[x];}).map(function(x){return SKL[x]+' '+fv(x,nx.stats[x]);}).join(' · '),cost=Math.max(1,Math.round(UPB[r.mythic?5:Math.max(0,LOOT.RARITIES.map(function(y){return y.id;}).indexOf(r.rarity))]*UPF[k-1]));
    rows+='<div class="upi"><b>+'+k+'</b> <span>'+ch+'</span><small>Costs '+cost+' '+TIERN[k-1].toLowerCase()+' · stats +'+Math.round(UPG[k]*100)+'% in total</small></div>';}
  return '<div class="infon upn" role="note">'+(n>=3?'This piece is fully upgraded. Stats are +'+Math.round(UPG[3]*100)+'% from the base.':'<div class="small muted">Stats after each upgrade (perks stay the same):</div><div class="upi"><b>Now</b> <span>'+SK.filter(function(x){return cur.stats[x];}).map(function(x){return SKL[x]+' '+fv(x,cur.stats[x]);}).join(' · ')+'</span></div>'+rows)+'<div class="small muted" style="margin-top:6px">Upgrades add to the base stats. Even a maxed piece stays weaker than the next rarity on average. Get Refined and Perfect shards in the Forge card on the Hero tab.</div>'+prestigeInfo(r)+'</div>';}
var PRESTIGE_COST=8;
function prestigeItem(id){var r=upRef(id);if(!r||!r.mythic||!MYTHIC.canPrestige(r))return;if(lvl()<99){toast('Prestige unlocks at level 99');return;}
  if(state.shards3<PRESTIGE_COST){toast('Need '+PRESTIGE_COST+' perfect shards');return;}
  state.shards3-=PRESTIGE_COST;r.il=MYTHIC.capIl();r.pr=1;toast('Prestiged: now at final-boss power');commit();}
function prestigeInfo(r){if(!r.mythic||!MYTHIC.canPrestige(r))return '';
  var c={},p;for(p in r)if(Object.prototype.hasOwnProperty.call(r,p))c[p]=r[p];c.il=MYTHIC.capIl();
  var L=lvl(),cur=resolveItem(r,L),nx=resolveItem(c,L),fv=function(key,v){return key==='spd'?spdP(v):key==='crit'||key==='luck'?v.toFixed(1):fmtN(v);},
    ch=SK.filter(function(x){return nx.stats[x];}).map(function(x){return SKL[x]+' '+fv(x,cur.stats[x])+' \u2192 '+fv(x,nx.stats[x]);}).join(' \u00b7 ');
  return '<div class="upi" style="margin-top:8px"><b>Prestige</b> <span>'+ch+'</span><small>Costs '+PRESTIGE_COST+' perfect shards at level 99. Brings this mythic up to the power of the final boss mythic, never beyond it. Upgrades are kept.</small></div>';}
function prestigeHtml(r,id){if(!r.mythic)return '';var d=MYTHIC.byId(r.mythic);if(!d||d.boss>=9)return '';
  if(!MYTHIC.canPrestige(r))return '<div class="small muted" style="margin-top:6px">Prestiged: this piece has the power of the final boss mythic.</div>';
  var ok=lvl()>=99;
  return '<button class="btn sm'+(ok&&state.shards3>=PRESTIGE_COST?' pri':' ghost')+'" data-act="prestige" data-id="'+id+'" style="margin-top:6px">'+(ok?'Prestige · '+PRESTIGE_COST+' perfect':'Prestige unlocks at level 99')+'</button>';}
function upHtml(r,id){var n=Math.min(3,r.up|0),pips='',i;for(i=0;i<3;i++)pips+='<i class="pip'+(i<n?' on':'')+'"></i>';
  return '<div class="row sp upr"><span class="pips" aria-label="Upgrade level '+n+' of 3">'+pips+infoBtn('u'+id)+'</span>'+(n>=3?'<span class="small muted">Max upgraded</span>':'<button class="btn sm'+(state[TIERK[n]]>=upCost(r)?'':' ghost')+'" data-act="upgrade" data-id="'+id+'">Upgrade +'+(n+1)+' · '+upCost(r)+' '+TIERN[n].split(' ')[0].toLowerCase()+'</button>')+'</div>'+upInfo(r,id)+prestigeHtml(r,id);}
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
    return '<div class="upi"><b>'+d.label+' '+sl[sk]+'</b> <span>'+(sl[sk]>1?parts.join(' · '):'No bonus yet')+'</span></div>';}).join('');
  return '<div class="card"><div class="row sp"><span class="cap">Skill bonuses '+infoBtn('skills')+'</span></div>'+((ui.info&&ui.info.skills)?'<div class="infon upn" role="note"><div class="small muted">Each skill level gives a permanent bonus. Body: more health and attack. Craft: crit. Mind: speed and luck. Spirit: defence. Career: luck. They add on top of your gear. The total from all skills is capped: +30% health, +15% attack, +30% defence, +5% crit, +8% speed, +15% luck. A boss weak to a skill still gives +10% attack as well.</div>'+rows+'<div class="cap" style="margin:14px 0 0">Skill XP</div>'+skillXpCard()+'</div>':'<p class="small muted" style="margin:6px 0 0">Train a skill to get stronger. Tap i for the bonuses and your skill XP.</p>')+'</div>';}
function heroObj(){return {level:lvl(),stats:heroStats(),skillLevels:skillLevels(),healPct:(cB().heal||0)/100};}
function achCount(){return Object.keys(state.achievements||{}).length;}
/* ---------- streaks: log-in days, perfect days / weeks / months / years ---------- */
function touchLogin(){var t=today(),l=state.login||(state.login={last:'',streak:0,best:0});if(l.last===t)return false;
  l.streak=(l.last===FEAT.addDays(t,-1))?(l.streak||0)+1:1;l.best=Math.max(l.best||0,l.streak);l.last=t;return true;}
function runStats(f){var best=0,run=0,i,cur=0;for(i=0;i<f.length;i++){if(f[i]){run++;if(run>best)best=run;}else run=0;}
  i=f.length-1;if(i>=0&&!f[i])i--;while(i>=0&&f[i]){cur++;i--;}return {cur:cur,best:best};} /* a period that is not perfect yet does not break the streak */
function nextMonth(ym){var y=+ym.slice(0,4),m=+ym.slice(5,7)+1;if(m>12){m=1;y++;}return y+'-'+pad(m);}
function streaks(){var t=today(),hk=Object.keys(state.history||{}).concat(Object.keys(state.perfFix||{})).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k)&&k<=t;}).sort(),first=hk[0],out={},l=state.login||{last:'',streak:0,best:0},sb=state.sbest||{},lc=(l.last===t||l.last===FEAT.addDays(t,-1))?(l.streak||0):0,c;
  out.login={cur:lc,best:Math.max(l.best||0,lc)};
  var d=[],w=[],m=[],y=[],dk,mon,ym,yr,n=0;
  if(first){
    for(dk=first,n=0;dk<=t&&n<4000;dk=FEAT.addDays(dk,1),n++)d.push(dayPerfect(dk));
    for(mon=FEAT.mondayOf(first),n=0;mon<=FEAT.mondayOf(t)&&n<700;mon=FEAT.addDays(mon,7),n++)w.push(perfDays(mon)>=5);
    for(ym=first.slice(0,7),n=0;ym<=t.slice(0,7)&&n<150;ym=nextMonth(ym),n++)m.push(perfWeeks(ym)>=3);
    for(yr=+first.slice(0,4),n=0;yr<=+t.slice(0,4)&&n<20;yr++,n++)y.push(perfMonths(String(yr))>=9);}
  out.pday=runStats(d);out.pweek=runStats(w);out.pmonth=runStats(m);out.pyear=runStats(y);
  for(c in out)out[c].best=Math.max(out[c].best,sb[c]||0);return out;}
function makeCtx(){var best=state.bestStreak||0;state.quests.forEach(function(q){best=Math.max(best,q.streak||0);});
  return {level:lvl(),skillLevels:skillLevels(),chestsOpened:state.chestsOpened,bossesDefeated:state.bossesDefeated.length,legendaryFound:!!state.legendaryFound,totalCompleted:state.totalCompleted,bestStreak:best,streaks:streaks()};}

/* ---------- theme ---------- */
var skinKeys=[];
function themeName(){return document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';}
var UISTYLES=[['classic','Classic','Soft cards, bottom bar'],['arcade','Arcade','Pixel 8-bit game menu'],['zen','Zen','Calm, minimal, lots of air'],['system','System','Cold HUD, like a hunter terminal'],['tavern','Tavern','Parchment and wood RPG']];
function applyTheme(){var p=state?state.theme:'light',light=p==='light'||(p==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.setAttribute('data-theme',light?'light':'dark');
  document.documentElement.setAttribute('data-ui',(state&&UISTYLES.some(function(u){return u[0]===state.ui;}))?state.ui:'classic');
  var mc=document.querySelector('meta[name=theme-color]');if(mc)mc.setAttribute('content',light?'#f3f2fb':'#0a0a0d');
  skinKeys.forEach(function(k){document.documentElement.style.removeProperty(k);});skinKeys=[];
  if(state){var v=COMP.skinVars(state.skin,themeName())||{};Object.keys(v).forEach(function(k){document.documentElement.style.setProperty(k,v[k]);skinKeys.push(k);});}}
if(window.matchMedia)matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){applyTheme();if(state)render();});

/* ---------- toast, log, xp ---------- */
function saveFile(name,text,mime){var C=window.Capacitor,P=C&&C.Plugins;
  if(C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.Filesystem&&P.Share){
    P.Filesystem.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'}).then(function(r){return P.Share.share({title:name,url:r.uri,dialogTitle:'Save or send this file'});}).catch(function(){toast('Could not share the file');});
    return;}
  var el=document.createElement('a');el.href=URL.createObjectURL(new Blob([text],{type:mime}));el.download=name;document.body.appendChild(el);el.click();el.remove();}
function toast(msg,big){var t=$('#toast');t.textContent=msg;t.className='toast show';clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.className='toast';},big?4200:2200);}
function fx(n,L){return Math.round(n*BOSS.xm(L||lvl()));}
function fxs(n,L){var v=fx(n,L);return fmtN(v);}
function logPush(text,amount,stat){state.log.unshift({t:Date.now(),text:text,amount:amount,stat:stat,m:BOSS.xm(lvl())});if(state.log.length>60)state.log.length=60;}
function award(stat,amount,text){var sts=Array.isArray(stat)?stat:[stat],bL=lvl(),bS=sts.map(skillLv);
  state.xp=Math.max(0,state.xp+amount);sts.forEach(function(k){state.stats[k]=Math.max(0,(state.stats[k]||0)+amount);});logPush(text,amount,sts[0]);
  var aL=lvl(),ups=[];sts.forEach(function(k,i){if(skillLv(k)>bS[i])ups.push(statName(k)+' Lv '+skillLv(k));});
  if(amount>0){if(aL>bL){ui.flash=true;toast('Level up! You are Lv '+aL,true);}else toast('+'+fxs(amount,bL)+' XP \u00b7 '+sts.map(statName).join(' + ')+(ups.length?' \u00b7 '+ups.join(', '):''));}
  else if(amount<0)toast('-'+fxs(-amount,bL)+' XP');}
function afterApply(oldXp,oldLv,text,amount,stat){if(amount>0)logPush(text,amount,stat);if(lvl()>oldLv){ui.flash=true;toast('Level up! You are Lv '+lvl(),true);}else if(amount>0)toast('+'+fxs(amount,oldLv)+' XP · '+text);}
function checkAch(){if(checking||!state)return;checking=true;
  try{touchLogin();var bL=lvl(),bc=compOpen(achCount()).length,bs=COMP.unlockedSkins(achCount()).length;
    var cx=makeCtx();state.sbest=state.sbest||{};Object.keys(cx.streaks).forEach(function(k){state.sbest[k]=cx.streaks[k].best;});
    var r=FEAT.applyAchievements(state,cx,Date.now());state=r.state;
    if(r.newlyEarned.length){var sum=0;r.newlyEarned.forEach(function(a){sum+=a.xp;logPush('Achievement: '+a.name,a.xp,a.stat||'spirit');});
      var extra='',n=achCount(),nc=compOpen(n),ns=COMP.unlockedSkins(n);
      if(nc.length>bc){var c=COMP.LIST.filter(function(x){return x.id===nc[nc.length-1];})[0];extra+=' · New companion: '+(c?c.name:'');}
      if(ns.length>bs)extra+=' · New armor skin';
      if(lvl()>bL){ui.flash=true;extra+=' · Level up!';}
      toast('Achievement: '+r.newlyEarned.map(function(a){return a.name;}).join(', ')+' (+'+fxs(sum)+' XP)'+extra,true);}
  }finally{checking=false;}}

/* ---------- quest actions ---------- */
function toggleRec(id){var q=byId(id);if(!q)return;
  if(lockOn(q)){toast('Locked: '+lockInfo(q).msg);return;}
  if(isDone(q)){award(qStats(q),-q.lastXp,'Undid: '+q.title);state.gold=Math.max(0,state.gold-(q.lastGold||0));q.lastGold=0;q.streak=Math.max(0,q.streak-1);q.lastDone=q.streak>0?prevOf(q):null;q.lastXp=0;state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('q'+q.id);}
  else{var ns=(q.lastDone===prevOf(q)?q.streak:0)+1,xp=Math.round(unit(q)*(1+Math.min(ns-1,5)*0.1)*100)/100;
    q.streak=ns;q.lastDone=keyFor(q.kind);q.lastXp=xp;q.lastGold=goldFor(xp);state.gold+=q.lastGold;state.totalCompleted++;state.bestStreak=Math.max(state.bestStreak||0,ns);award(qStats(q),xp,q.title);actAdd(q.kind==='daily'?'habit':'goal','q'+q.id,q.title,xp,qStats(q).join(','),q.kind);}
  state=FEAT.recordDay(state,today());commit();}
function toggleSub(id,sid,on){var q=byId(id);if(!q)return;var s=q.subs.filter(function(x){return x.id===sid;})[0];if(!s)return;
  s.done=!!on;award(qStats(q),s.done?SUB_XP:-SUB_XP,(s.done?'Step: ':'Undid step: ')+s.title);commit();}
function claim(id){var q=byId(id);if(!q||q.done||q.subs.some(function(s){return !s.done;}))return;
  if(lockOn(q)){toast('Locked: '+lockInfo(q).msg);return;}
  q.done=true;q.doneAt=Date.now();q.awarded=unit(q);q.goldAwarded=goldFor(q.awarded);state.gold+=q.goldAwarded;state.totalCompleted++;award(qStats(q),q.awarded,'Quest complete: '+q.title);actAdd('quest','q'+q.id,q.title,q.awarded,qStats(q).join(','));commit();}
function reopen(id){var q=byId(id);if(!q||!q.done)return;award(qStats(q),-q.awarded,'Reopened: '+q.title);state.gold=Math.max(0,state.gold-(q.goldAwarded||0));q.goldAwarded=0;q.done=false;q.doneAt=null;q.awarded=0;state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('q'+q.id);commit();}

/* ---------- loot ---------- */
function rc(r){return r==='mythic'?MYTHIC_COLOR:'var(--rarity-'+r+')';}
function rlabel(r){if(r==='mythic')return 'Mythic';var x=LOOT.RARITIES.filter(function(a){return a.id===r;})[0];return x?x.label:r;}
function spdP(v){return (Math.round(v*1000)/10)+'%';}
function fmtN(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
var PSTAT={atk:'attack',def:'defence',hp:'health',spd:'speed',crit:'crit chance',luck:'luck'};
function fmtP(k,v){return fmtS(k,v)+' '+(PSTAT[k]||k);} /* perk value with the stat it boosts, e.g. +0.7% luck */
function fmtS(k,v){return k==='spd'?'+'+spdP(Number(v)):(k==='crit'||k==='luck')?'+'+Number(v).toFixed(1)+'%':'+'+fmtN(v);}
function salvageValue(it){return Math.max(1,Math.round(LOOT.itemScore(resolveItem(it,lvl()))*0.6));}
function bagAdd(ref){state.inventory.push(ref);
  while(state.inventory.length>MAXBAG){var worst=-1,ws=1e9;state.inventory.forEach(function(r,i){if(r.mythic||r.fav)return;var s=LOOT.itemScore(r);if(s<ws){ws=s;worst=i;}});
    if(worst<0)break;state.gold+=salvageValue(state.inventory[worst]);state.inventory.splice(worst,1);}}
function itemId(r){return r.mythic||r.id;}
function findBag(id){for(var i=0;i<state.inventory.length;i++)if(itemId(state.inventory[i])===id)return i;return -1;}
function equip(id){var i=findBag(id);if(i<0)return;var ref=state.inventory[i],sl=slotOf(ref),cur=state.equipped[sl];
  state.inventory.splice(i,1);if(cur)state.inventory.push(cur);state.equipped[sl]=ref;if(!ui.modal||ui.modal.type!=='loot')ui.modal=null;commit();}
function unequip(sl){var cur=state.equipped[sl];if(!cur)return;delete state.equipped[sl];state.inventory.push(cur);commit();}
function betterFor(sl){var L=lvl(),cur=state.equipped[sl],cs=cur?LOOT.itemScore(resolveItem(cur,L)):-1;
  return state.inventory.filter(function(r){return slotOf(r)===sl&&LOOT.itemScore(resolveItem(r,L))>cs;}).sort(function(a,b){return LOOT.itemScore(resolveItem(b,L))-LOOT.itemScore(resolveItem(a,L));});}
function betterBtn(sl){var n=betterFor(sl).length;return n?'<button class="btn sm pri betb" data-act="better" data-id="'+sl+'">▲ Better gear ('+n+')</button>':'';}
function favToggle(id){var r=upRef(id);if(!r)return;r.fav=!r.fav;toast(r.fav?'Favourite: it will not be sold':'Removed from favourites');commit();}
function favBtn(r,id){return '<button class="favb'+(r.fav?' on':'')+'" data-act="fav" data-id="'+id+'" aria-pressed="'+!!r.fav+'" aria-label="'+(r.fav?'Remove from favourites':'Favourite this gear')+'">'+(r.fav?'★':'☆')+'</button>';}
function salvage(id){var i=findBag(id);if(i<0)return;var r=state.inventory[i];if(r.mythic||r.fav){if(r.fav)toast('Favourite gear is not sold');return;}state.gold+=salvageValue(r);state.inventory.splice(i,1);toast('Sold for '+salvageValue(r)+' gold');commit();}
function junkList(){return state.inventory.filter(function(r){return !r.mythic&&!r.fav&&(r.rarity==='common'||r.rarity==='uncommon');});}
function sellJunk(){var l=junkList(),sum=0;if(!l.length)return;l.forEach(function(r){sum+=salvageValue(r);});state.inventory=state.inventory.filter(function(r){return r.mythic||r.fav||!(r.rarity==='common'||r.rarity==='uncommon');});state.gold+=sum;ui.junk=false;toast('Sold '+l.length+' items for '+sum+' gold');commit();}
function lowR(it){return it.rarity==='common'||it.rarity==='uncommon';}
/* Pity counts whole chests: after PITY_WEEK chests with no Rare or better, the next weekly chest is guaranteed one. */
function rollSet(n,weekly,mods,force){var items=[],i,L=lvl(),lk=heroStats().luck,wm=mods||(weekly?LOOT.WEEKLY_MODS:null);
  for(i=0;i<n;i++)items.push(LOOT.rollChest(L,lk,null,null,wm));
  var good=items.some(function(x){return !lowR(x);});
  if(!good&&(force||state.pity.chestsSinceRare>=PITY_WEEK))items[n-1]=LOOT.rollChest(L,lk,null,{chestsSinceRare:99,need:1},wm);
  state.pity.chestsSinceRare=items.some(function(x){return !lowR(x);})?0:state.pity.chestsSinceRare+1;
  items.forEach(function(it){if(it.rarity==='legendary')state.legendaryFound=true;state.chestsOpened++;});return items;}
function rollOne(){return rollSet(1)[0];}
function bossChestKind(b){return b.tier==='minor'?'minor':(b.tier==='echo'?'echo':'major');}
function oddsRows(mods){var L=lvl(),lk=heroStats().luck,R=['common','uncommon','rare','ultra','legendary'],rows=[],k,o,my;
  if(mods&&mods.monthly){rows=[['ultra',100-mods.odds.mythic-mods.odds.legendary],['legendary',mods.odds.legendary],['mythic',mods.odds.mythic]];}
  else{o=LOOT.odds(L,lk,mods);my=LOOT.mythicOdds(L,lk,mods);for(k=0;k<5;k++)rows.push([R[k],o[k]*(1-my/100)]);rows.push(['mythic',my]);}
  return rows.filter(function(r){return r[1]>=0.05;});}
function oddsBox(key,mods,head,note){if(!(ui.info&&ui.info[key]))return '';
  return '<div class="infon upn" role="note"><div class="small muted">'+head+' Chance per item at level '+lvl()+(mods&&mods.monthly?':':', with your luck:')+'</div>'+oddsRows(mods).map(function(r){return '<div class="upi"><b style="color:'+rc(r[0])+'">'+rlabel(r[0])+'</b> <span class="num">'+r[1].toFixed(1)+'%</span></div>';}).join('')+(note?'<div class="small muted" style="margin-top:6px">'+note+'</div>':'')+'</div>';}
function chestTier(c){var b=BOSS.BOSSES[c.boss],rl=b?b.recLevel:1; /* minor bosses: harder ones give more items and better odds */
  if(c.kind!=='minor')return {n:3,mods:LOOT.BOSS_MODS};return rl>=100?{n:3,mods:LOOT.MINOR_HIGH}:rl>=50?{n:2,mods:LOOT.MINOR_MID}:{n:1,mods:LOOT.MINOR_MODS};}
function chestList(){var t=today(),L=[],mon=monday(),cym=t.slice(0,7);
  [cym,prevMonth(cym)].forEach(function(ym,i){if(monthChest(ym).eligible)L.push({key:'ch-m'+ym,act:'open-mchest',id:ym,title:'Monthly chest',sub:(i?'Last month':monthName(ym).split(' ')[0])+' \u00b7 4 items, the best odds',mods:LOOT.MONTHLY_MODS,head:'4 items, plus gold.',note:'Fixed odds: your level and luck do not change them. No Common, Uncommon or Rare.'});});
  [mon,FEAT.addDays(mon,-7)].forEach(function(wk,i){if(FEAT.chestStatus(state,wk,t).eligible)L.push({key:'ch-w'+wk,act:'open-chest',id:wk,title:'Weekly chest',sub:(i?'Last week':'This week')+' \u00b7 3 items',mods:LOOT.WEEKLY_MODS,head:'3 items.',note:'If 3 weekly chests in a row have nothing Rare or better, the next one guarantees a Rare or better.'});});
  dayChestList().forEach(function(dk){L.push({key:'ch-d'+dk,act:'open-day',id:dk,title:'Daily chest',sub:'For '+dayLabel(dk)+' \u00b7 1 item and gold',mods:DAYMODS,head:'1 item and gold.',note:'If 5 daily chests in a row have nothing Rare or better, the next one guarantees a Rare or better.'});});
  return L;}
function chestSlider(){var L=chestList();if(!L.length)return '';
  return '<div class="cs'+(L.length>1?' multi':'')+'" role="group" aria-label="Chests ready">'+L.map(function(c){return '<div class="cs-i"><button class="banner" data-act="'+c.act+'" data-id="'+c.id+'">'+ic('chest')+'<span><b>'+esc(c.title)+' ready</b><br><span class="small">'+esc(c.sub)+'. Tap to open</span></span><span class="chev">'+ic('chev')+'</span></button>'+infoBtn(c.key)+'</div>';}).join('')+'</div>'+
    (L.length>1?'<div class="small muted" style="text-align:center;margin:-4px 0 10px">'+L.length+' chests ready. Swipe to choose which one to open</div>':'')+L.map(function(c){return oddsBox(c.key,c.mods,c.head,c.note);}).join('');}
var SLOTIC={weapon:'M21 3l-1.5 5.5L11 17l-4-4 8.5-8.5zM5.5 11.5l7 7M9 15l-5 5',helm:'M5 15v-4a7 7 0 0114 0v4M5 15l2 4h10l2-4M8 12h8M12 12v7',chest:'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4z',legs:'M7 3h10l1 18h-5l-1-10-1 10H6z',boots:'M8 3h6v9l6 3v4H6v-5l2-1z',trinket:'M7 3c0 6 2 8 5 8s5-2 5-8M12 11v2M12 13a4 4 0 100 8 4 4 0 000-8z'};
function pdIcon(d,sw){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
function pdCell(g,sl){var it=g[sl],on=ui.eqSel===sl;return '<button class="pd-c'+(it?' has':'')+(on?' on':'')+'" data-act="eqsel" data-id="'+sl+'" style="--rc:'+(it?rc(it.rarity):'var(--line)')+'" aria-pressed="'+on+'" aria-label="'+SLOTNAME[sl]+': '+(it?esc(it.name):'empty')+'">'+pdIcon(SLOTIC[sl])+(it?'<span class="pd-l">'+(it.ilvl||'')+'</span>':'<span class="pd-e">'+SLOTNAME[sl]+'</span>')+'</button>';}
function pdInfo(ic2,txt,act){return '<'+(act?'button data-act="'+act+'"':'div')+' class="pd-c pd-x">'+pdIcon(ic2,1.5)+'<span class="pd-l">'+txt+'</span></'+(act?'button':'div')+'>';}
function pdHtml(g){var pots=state.potions||{heal:0,power:0};
  return '<div class="pd" role="group" aria-label="Equipment">'+pdCell(g,'trinket')+pdCell(g,'helm')+pdInfo('M6 8h12l1 12H5zM9 8V6a3 3 0 016 0v2',state.inventory.length+'/'+MAXBAG,'bag-jump')+
    pdCell(g,'weapon')+pdCell(g,'chest')+pdInfo(POTS.heal.ic,pots.heal||0)+
    '<div class="pd-g"></div>'+pdCell(g,'legs')+pdInfo(POTS.power.ic,pots.power||0)+
    '<div class="pd-g"></div>'+pdCell(g,'boots')+'<div class="pd-g"></div></div>';}
function bcName(k){return k==='minor'?'Small chest':(k==='echo'?'Echo chest':'Boss chest');}
function bcDesc(c){var t=chestTier(c);return t.n+(t.n===1?' item: Rare or better':' items: Rare or better, with more Ultra and Legendary')+(c.m?', plus a guaranteed mythic':'');}
function bchestInfo(){var L=lvl(),lk=heroStats().luck,N=['Common','Uncommon','Rare','Ultra','Legendary'];
  function f(m){return LOOT.odds(L,lk,m).map(function(x,k){return N[k]+' '+x.toFixed(1)+'%';}).join(', ');}
  return 'Small chest (minor boss): 1 item, Rare or better. '+f(LOOT.MINOR_MODS)+'. Boss chest (big boss): 3 items, Rare or better with a better Ultra and Legendary share, and the boss mythic. '+f(LOOT.BOSS_MODS)+'. Each item also has a small chance to be a mythic ('+LOOT.mythicOdds(L,lk,null).toFixed(2)+'%). Odds at your level '+L+' with your Luck.';}
function bchestCard(c){return '<div class="card" style="margin-top:10px"><div class="row sp"><div><b>'+bcName(c.kind)+' earned</b><div class="small muted">'+bcDesc(c)+'</div></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div></div>';}
function openBossChest(id){var ix=-1,k;for(k=0;k<state.bossChests.length;k++)if(state.bossChests[k].id===id){ix=k;break;}if(ix<0)return;
  var c=state.bossChests.splice(ix,1)[0],L=lvl(),lk=heroStats().luck,ct=chestTier(c),n=ct.n,mods=ct.mods,items=[],ids=[],j;
  if(c.m){bagAdd(c.m);ids.push(itemId(c.m));}
  for(j=0;j<n;j++){var it=LOOT.rollChest(L,lk,null,null,mods);if(it.rarity==='legendary')state.legendaryFound=true;state.chestsOpened++;bagAdd(it);ids.push(itemId(it));}
  ui.modal={type:'loot',ids:ids,title:bcName(c.kind),note:''};commit();}
var PITY_WEEK=3,PITY_DAY=5;
var DAYMODS='daily',POTMAX=5,POTS={heal:{name:'Health potion',price:40,desc:'Auto-drunk in a boss fight when your HP drops below 35%. Heals 30% of your max HP, once per fight.',ic:'M9 3h6M10 3v5l-4 9a3 3 0 003 4h6a3 3 0 003-4l-4-9V3'},power:{name:'Power elixir',price:60,desc:'+20% attack for one boss fight. Used up when you fight.',ic:'M13 2L4 14h7l-1 8 9-12h-7z'}};
function xpToggle(o,label){var t=today(),g=state.gxp&&state.gxp.day===t?state.gxp:{day:t,xp:0};
  if(o.done){var give=Math.min(xpFor(o,label),Math.max(0,GXP_CAP-g.xp)),bL=lvl();if(give>0){state.xp+=give;g.xp+=give;state.gxp=g;o.gxp=give;o.gxpDay=t;logPush(label+': '+o.title,give,'');if(lvl()>bL){ui.flash=true;toast('Level up! You are Lv '+lvl(),true);}}}
  else if(o.gxp){state.xp=Math.max(0,state.xp-o.gxp);if(o.gxpDay===g.day){g.xp=Math.max(0,g.xp-o.gxp);state.gxp=g;}o.gxp=0;o.gxpDay='';}}
var SH_CAP=20,SH_EACH=2,TSIZE={q:{n:'Quick',v:1},n:{n:'Normal',v:2},b:{n:'Big',v:4}};
function shFor(o,kind){if(kind==='Task')return TSIZE[o.size||'n'].v;var m=o.mins|0;return !m?2:m<=30?1:m<=60?2:m<=120?3:m<=240?4:5;}
var GXP_CAP=30;
function xpFor(o,kind){var band=Math.min(9,Math.floor((lvl()-1)/10));return Math.max(1,Math.round(shFor(o,kind)*(1.5+band*0.28)*cbm('xp')*100)/100);}
function hm(t,m){var h=+t.slice(0,2)*60+ +t.slice(3,5)+m;h=Math.min(h,1439);return pad(Math.floor(h/60))+':'+pad(h%60);}
function durTxt(m){return m<60?m+' min':(m%60?Math.floor(m/60)+' h '+(m%60)+' min':(m/60)+' h');}
function shardToggle(o,label){ // tasks and events give Forge shards plus a little overall XP (no skill XP)
  xpToggle(o,label);
  var t=today(),g=state.shDay&&state.shDay.day===t?state.shDay:{day:t,n:0};
  if(o.done){var give=Math.min(shFor(o,label),Math.max(0,SH_CAP-g.n));if(give>0){var gg=taskGold(give);state.shards+=give;g.n+=give;state.shDay=g;o.sh=give;o.shDay=t;o.gold=gg;state.gold+=gg;toast('+'+give+' Forge shards, +'+gg+' gold'+(o.gxp?'':' · daily XP limit reached'));}else toast('Daily shard limit reached ('+SH_CAP+')');}
  else if(o.sh){state.shards=Math.max(0,state.shards-o.sh);state.gold=Math.max(0,state.gold-(o.gold||0));o.gold=0;if(o.shDay===g.day){g.n=Math.max(0,g.n-o.sh);state.shDay=g;}o.sh=0;o.shDay='';}}
function goldLf(){return LOOT.levelFactor(lvl());} /* gold grows with level like gear prices do */
function goldFor(xp){return Math.max(2,Math.round(Math.max(2,xp*0.3)*goldLf()*cbm('gold')));}
function taskGold(units){return Math.max(1,Math.round(units*0.5*goldLf()*cbm('gold')));}
function potPrice(k){return Math.round(POTS[k].price*(1+(goldLf()-1)*0.5));}
function dayChestList(){return FEAT.dayChests(state,today());}
function openDayChest(dk){if(dayChestList().indexOf(dk)<0)return;var it=LOOT.rollChest(lvl(),heroStats().luck,null,{chestsSinceRare:state.dayPity|0,need:PITY_DAY},DAYMODS),gold=15+Math.round(lvl()*1.2);state.dayPity=lowR(it)?(state.dayPity|0)+1:0;
  bagAdd(it);state.gold+=gold;state=FEAT.openDayMark(state,dk,Date.now());ui.modal={type:'loot',ids:[itemId(it)],title:'Daily chest · '+dayLabel(dk),note:'+'+gold+' gold'};commit();}
function hashStr(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function shopPrice(it){return Math.max(12,Math.round(LOOT.itemScore(it)*2.4));}
function shopStock(){var t=today(),rng=BOSS.makeRng(hashStr('shop'+t)),L=lvl(),mods=[1,0.8,0.3,0.06,0],sl=SLOTS.slice(),out=[],i;
  for(i=0;i<5;i++){var si=Math.floor(rng()*sl.length),slot=sl.splice(si,1)[0],ri=Math.min(3,LOOT.rollRarityIndex(L,0,rng,null,mods));var it=LOOT.makeItem(slot,LOOT.RARITIES[ri].id,L,rng);it.id='sh'+t.replace(/-/g,'')+i;out.push(it);}
  return out;}
function shopSync(){var t=today();if(!state.shop||state.shop.day!==t)state.shop={day:t,sold:[]};}
/* shard shop: limited stock that restocks every Monday */
var SHSTOCK=[{k:0,n:5,max:6,lv:1},{k:1,n:1,max:3,lv:40},{k:2,n:1,max:1,lv:80}];
function weekMon(k){var d=new Date(k+'T12:00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function shardSync(){var w=weekMon(today());if(!state.shardShop||state.shardShop.wk!==w)state.shardShop={wk:w,b:[0,0,0]};}
function shardUnit(){return Math.max(6,Math.round(7*goldLf()));}
function shardPrice(i){var u=shardUnit(),p=i===0?5*u:i===1?Math.round(u*CONV[0]*1.2):Math.round(u*CONV[0]*CONV[1]*1.3);return Math.max(1,Math.round(p*(1-(cB().shop||0)/100)));}
function buyShard(i){shardSync();var d=SHSTOCK[i];if(!d)return;if(lvl()<d.lv){toast('Unlocks at level '+d.lv);return;}if(state.shardShop.b[i]>=d.max){toast('Sold out until Monday');return;}var p=shardPrice(i);if(state.gold<p){toast('Not enough gold');return;}
  state.gold-=p;state.shardShop.b[i]++;state[TIERK[i]]+=d.n;toast('+'+d.n+' '+TIERN[i].toLowerCase());commit();}
function shardShopHtml(){shardSync();var mon=new Date(weekMon(today())+'T12:00:00');mon.setDate(mon.getDate()+7);var left=Math.max(1,Math.round((mon-new Date())/864e5));
  return '<div class="sech"><span class="cap">Forge shards</span><span class="cap">restocks Monday, in '+left+(left===1?' day':' days')+'</span></div><div class="stack">'+SHSTOCK.map(function(d,i){var rest=d.max-state.shardShop.b[i],p=shardPrice(i),out=rest<=0,lock=lvl()<d.lv;
    if(lock)return '<div class="card muted"><div class="row sp"><b>'+d.n+' '+(d.n===1?TIERN[i].toLowerCase().replace('shards','shard'):TIERN[i].toLowerCase())+'</b><span class="small num">Unlocks at level '+d.lv+'</span></div></div>';
    return '<div class="card"><div class="row sp"><b>'+d.n+' '+(d.n===1?TIERN[i].toLowerCase().replace('shards','shard'):TIERN[i].toLowerCase())+'</b><span class="small muted num">'+(out?'sold out':rest+' left this week')+'</span></div><div class="row" style="margin-top:8px"><button class="btn sm'+(out||state.gold<p?' ghost':' pri')+'" data-act="buy-shard" data-id="'+i+'"'+(out||state.gold<p?' disabled':'')+'>Buy for '+p+' gold</button></div></div>';}).join('')+'</div>';}
function buyGear(id){shopSync();var it=shopStock().filter(function(x){return x.id===id;})[0];if(!it||state.shop.sold.indexOf(id)>=0)return;var p=shopPrice(it);
  if(state.gold<p){toast('Not enough gold');return;}if(state.inventory.length>=MAXBAG){toast('Bag is full. Sell something first.');return;}
  state.gold-=p;state.shop.sold.push(id);bagAdd(it);toast('Bought '+it.name);commit();}
function buyPot(k){var P=POTS[k];if(!P)return;if(state.potions[k]>=POTMAX){toast('You can carry '+POTMAX);return;}if(state.gold<potPrice(k)){toast('Not enough gold');return;}
  state.gold-=potPrice(k);state.potions[k]++;toast('Bought '+P.name);commit();}
function monthChest(ym){var w=perfWeeks(ym),opened=!!(state.mchests&&state.mchests[ym]);return {ym:ym,weeks:Math.min(w,3),opened:opened,eligible:w>=3&&!opened,reason:opened?'Opened':w>=3?'Ready to open!':'Earn 3 perfect weeks ('+w+'/3). A perfect week has 5 perfect days.'};}
function prevMonth(ym){var y=+ym.slice(0,4),m=+ym.slice(5,7)-1;if(m<1){m=12;y--;}return y+'-'+pad(m);}
function monthName(ym){return ['January','February','March','April','May','June','July','August','September','October','November','December'][+ym.slice(5,7)-1]+' '+ym.slice(0,4);}
function openMonthChest(ym){var st=monthChest(ym);if(!st.eligible)return;
  var items=rollSet(4,false,LOOT.MONTHLY_MODS,true),gold=250+lvl()*12;state.mchests=state.mchests||{};state.mchests[ym]={opened:true,t:Date.now()};state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:items.map(itemId),title:'Monthly chest',note:'+'+gold+' gold'};commit();}
function openWeekChest(wk){var st=FEAT.chestStatus(state,wk,today());if(!st.eligible)return;
  var items=rollSet(3,true),gold=80+lvl()*4;state=FEAT.openChestMark(state,wk,Date.now());state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:items.map(itemId),title:'Weekly chest',note:'+'+gold+' gold'};commit();}

/* ---------- item html ---------- */
function sideHtml(it,cur){function v(k,x){x=x||0;return k==='spd'?spdP(x):(k==='crit'||k==='luck')?(Math.round(x*10)/10)+'%':fmtN(Math.round(x));}
  var rows=SK.filter(function(k){return (it.stats[k]||0)||(cur&&(cur.stats[k]||0));}).map(function(k){var a=cur?(cur.stats[k]||0):0,n=it.stats[k]||0,d=n-a,cl=d>0?'up':(d<0?'dn':'');
    return '<tr><td>'+SKL[k]+'</td><td class="num">'+(cur?v(k,a):'-')+'</td><td class="num"><b>'+v(k,n)+'</b></td><td class="num '+cl+'">'+(d===0?'=':(d>0?'▲ ':'▼ ')+v(k,Math.abs(d)))+'</td></tr>';}).join('');
  var pc=function(x){return x?'<span style="color:'+rc(x.rarity)+'">'+esc(x.name)+'</span>':'<span class="muted">Empty slot</span>';};
  return '<table class="cmpt"><thead><tr><th></th><th>Equipped</th><th>New</th><th>Change</th></tr><tr class="nm"><td></td><td>'+pc(cur)+'</td><td>'+pc(it)+'</td><td></td></tr></thead><tbody>'+rows+'</tbody></table>';}
function gearRow(slot,cards){var eq=state.equipped[slot],h='';if(eq)h='<div class="gr-i gr-eq"><div class="cap gr-t">Equipped</div>'+itemHtml(eq,{})+'</div>';
  return '<div class="gr" role="group" aria-label="Compare gear">'+h+cards.map(function(c,k){return '<div class="gr-i"><div class="cap gr-t">Option '+(k+1)+' of '+cards.length+'</div>'+c+'</div>';}).join('')+'</div>';}
function itemHtml(ref,opt){opt=opt||{};var L=lvl(),it=resolveItem(ref,L);if(!it)return '';
  var st=SK.filter(function(k){return it.stats[k];}).map(function(k){return '<span>'+SKL[k]+' <b>'+fmtS(k,it.stats[k]).replace('+','')+'</b></span>';}).join('');
  var cur=opt.vs?resolveItem(state.equipped[slotOf(ref)],L):null,cmp='';
  if(opt.side)cmp=sideHtml(it,cur);else
  if(opt.vs){var base=cur?cur.stats:{};cmp='<div class="stt">'+SK.filter(function(k){return (it.stats[k]||0)!==(base[k]||0);}).map(function(k){var d=(it.stats[k]||0)-(base[k]||0);return '<span class="'+(d>0?'up':'dn')+'">'+SKL[k]+' '+(d>0?'▲':'▼')+' '+(k==='spd'?spdP(Math.abs(d)):Math.abs(Math.round(d*10)/10))+'</span>';}).join('')+(cur?'':'<span class="muted">Empty slot</span>')+'</div>';}
  var perks=it.perks.map(function(p){return '<div class="perk"><b>'+esc(p.name)+'</b> '+fmtP(p.stat,p.value)+' · '+esc(p.desc)+'</div>';}).join('');
  var leg=(it.rarity==='legendary'||it.rarity==='mythic')?' leg':'';
  return '<div class="item'+leg+'" style="--rc:'+rc(it.rarity)+'"><div class="row sp"><span class="rar">'+rlabel(it.rarity)+' · '+SLOTNAME[it.slot]+'</span><span class="small muted num">'+'ilvl '+it.ilvl+'</span></div>'+
    '<div class="iname">'+esc(it.name)+'</div><div class="stt">'+st+'</div>'+cmp+perks+(it.flavour?'<div class="perk"><i>“'+esc(it.flavour)+'”</i></div>':'')+(opt.actions||'')+'</div>';}

/* ---------- boss ---------- */
function winFor(i){var h=heroObj(),k=JSON.stringify([h.level,h.stats,h.skillLevels,h.healPct,i]);if(!winCache[k]){winCache={};}return winCache[k]||(winCache[k]=BOSS.winChance(h,i));}
function fightBoss(i){var preL=lvl(),b=BOSS.BOSSES[i],hero=heroObj(),useH=state.potions.heal>0&&!ui.noHeal,useP=state.potions.power>0&&!ui.noPower,res=BOSS.fight(hero,i,null,{heal:useH,power:useP}),first=state.bossesDefeated.indexOf(i)<0,rew=null,chest=null;
  var paid=state.bossPaid.indexOf(i)>=0;
  if(res.win&&first&&paid)state.bossesDefeated.push(i);
  if(res.win&&first&&!paid){rew=b.reward;state.bossesDefeated.push(i);if(i<9)state.trophies.push({boss:i,date:today(),level:lvl(),rounds:res.rounds});award(b.weakness,rew.xp,'Defeated '+b.name);state.gold+=rew.gold;
    var m=MYTHIC.forBoss(i);chest={id:'bc'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36),boss:i,kind:bossChestKind(b),m:m?{mythic:m.id,il:MYTHIC.dropLevel(i)}:null};state.bossChests.push(chest);}
  if(useP)state.potions.power--;if(res.usedHeal)state.potions.heal--;
  var modal={type:'fight',lv:preL,i:i,res:res,first:first&&!paid,rew:rew,chest:chest},ar=$('#arena');
  if(window.BATTLE&&ar&&res.frames&&res.frames.length){state.updatedAt=Date.now();save();ui.fighting=true;
    var inst=BATTLE.play(ar,res.frames,{win:res.win,bossName:b.name,onDone:function(){ui.fighting=false;try{if(inst)inst.destroy();}catch(e){}ui.modal=modal;commit();}});return;}
  ui.modal=modal;commit();}

/* ---------- views ---------- */
function quoteBy(q){return '— '+esc(q.by)+(q.from?', '+esc(q.from):'');}
function quoteHtml(q,withBtn,small){var w=q.text.trim().split(' '),last=w.pop();
  var on=state.savedQuotes.indexOf(q.id)>=0;
  return '<div class="quote'+(q.text.length>95?' long':'')+(small?' qsm':'')+'" style="position:relative">'+(withBtn&&q.id?'<button class="save qfav" data-act="saveq" data-id="'+q.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Remove from favourites':'Add to favourites')+'">'+(on?'★':'☆')+'</button>':'')+'<p>'+esc(w.join(' '))+' <em>'+esc(last)+'</em></p><span class="tag">'+quoteBy(q)+'</span>'+(withBtn?'<div style="margin-top:14px"><button class="btn pri" data-act="go" data-id="focus">Lock in: focus mode</button></div>':'')+'</div>';}
function heroSvg(){var g={};SLOTS.forEach(function(s){var r=state.equipped[s];g[s]=r?((r.mythic||r.rarity==='mythic')?'legendary':r.rarity):null;});return HERO.render({tier:HERO.tierForLevel(lvl()),equipped:g,glow:true});}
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
   '<div><div class="qt">'+esc(q.title)+'</div><div class="qm"><span>'+statChips(q)+'</span><span>+'+fxs(unit(q))+' XP</span>'+lockChip(q,true)+(q.time&&q.kind==='daily'?timeChip(q.time):'')+dayChip(q)+fzChip(q)+(off&&!frozenNow(q)?'<span>Not today</span>':'')+(st>=2?'<span>'+st+'-'+PER[q.kind]+' streak</span>':'')+'</div>'+timerHtml('q',q)+'</div>'+
   '<button class="more" data-act="menu" data-id="'+q.id+'" aria-label="Options">⋯</button></article>'+menuHtml(q)+lockBox(q)+'</div>';}
function menuHtml(q){if(ui.menuId!==q.id)return '';
  if(ui.confirmId===q.id)return '<div class="row" style="padding:6px 2px"><span class="small muted">Delete this '+kNoun(q.kind)+'?</span><button class="btn sm dng" data-act="del" data-id="'+q.id+'">Delete</button><button class="btn sm" data-act="keep">Keep</button></div>';
  return '<div class="row" style="padding:6px 2px"><button class="btn sm" data-act="edit" data-id="'+q.id+'">Edit</button>'+(q.kind==='daily'?(frozenNow(q)?'<button class="btn sm pri" data-act="unfreeze" data-id="'+q.id+'">Unfreeze</button>':'<button class="btn sm" data-act="freeze" data-id="'+q.id+'">'+(q.fz&&q.fz.some(function(z){return z.f>today();})?'Freeze…':'Freeze')+'</button>'):'')+'<button class="btn sm dng" data-act="ask-del" data-id="'+q.id+'">Delete</button></div>';}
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
function questCard(q){var tot=q.subs.length,dn=q.subs.filter(function(s){return s.done;}).length,ready=dn===tot,xp=unit(q);
  var subs=q.subs.map(function(s){return '<li class="sub"><label><input type="checkbox" data-act="sub" data-id="'+q.id+'" data-sid="'+s.id+'"'+(s.done?' checked':'')+'><span>'+esc(s.title)+'</span></label><button class="x stb" data-act="status" data-id="'+q.id+'" data-sid="'+s.id+'" aria-label="Status update for this step">\u270e</button><button class="x" data-act="del-sub" data-id="'+q.id+'" data-sid="'+s.id+'" aria-label="Remove step">×</button>'+((s.st||(s.ups&&s.ups.length))?'<div class="stx">'+stPill(s)+stLast(s)+'</div>':'')+'</li>';}).join('');
  return '<div class="stack"><article class="q big"><div class="row sp" style="align-items:flex-start"><div><div class="qt">'+esc(q.title)+'</div><div class="qm"><span>'+statChips(q)+'</span><span>+'+fxs(xp)+' XP</span>'+dueChip(q)+lockChip(q,true)+(tot?'<span>'+dn+'/'+tot+' steps</span>':'')+stPill(q)+'</div>'+stLast(q)+timerHtml('q',q)+'</div><button class="more" data-act="menu" data-id="'+q.id+'" aria-label="Options">⋯</button></div>'+
   (tot?'<div class="bar"><i style="width:'+(dn/tot*100)+'%"></i></div><ul>'+subs+'</ul>':'')+
   '<form class="row" data-form="addsub" data-qid="'+q.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Add a step" aria-label="Add a step"><button class="btn" type="submit">Add</button></form>'+
   '<button class="btn full stbtn" data-act="status" data-id="'+q.id+'" data-sid="">Status update'+(q.ups&&q.ups.length?' · '+q.ups.length:'')+'</button>'+
   '<button class="btn pri full" data-act="claim" data-id="'+q.id+'"'+(ready&&!lockOn(q)?'':' disabled')+'>'+(lockOn(q)?'Locked: '+esc(lockInfo(q).chip):ready?'Claim reward +'+fxs(xp)+' XP':'Finish all steps to claim +'+fxs(xp)+' XP')+'</button></article>'+menuHtml(q)+lockBox(q)+'</div>';}
function emptyBox(t,l){return '<div class="empty"><p>'+t+'</p><button class="btn pri" data-act="new">'+l+'</button></div>';}

function timeChip(t){return t?'<span class="tchip">'+esc(t)+'</span>':'';}
function cmpTime(a,b){var x=a.time||'99:99',y=b.time||'99:99';return x<y?-1:x>y?1:0;}
function dayLabel(d,long){return new Date(d+'T12:00:00').toLocaleDateString(undefined,long?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'});}
function evsOn(d){return state.events.filter(function(e){return e.date===d;}).sort(cmpTime);}
function hasEv(d){return state.events.some(function(e){return e.date===d;});}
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
function tmKeepAlive(){var run=tmRunKeys().length,au=TMS.au;
  if(run&&!ui.timerAlert.length){au=tmAudio();var u=tmUrls().keep;if(au.dataset.k!=='keep'){au.src=u;au.dataset.k='keep';}au.volume=1;var p=au.play();if(p&&p.catch)p.catch(function(){});tmMedia();}
  else if(au&&au.dataset.k==='keep'){au.pause();au.removeAttribute('src');au.dataset.k='';if('mediaSession' in navigator){try{navigator.mediaSession.metadata=null;}catch(x){}}}}
function tmMedia(){if(!('mediaSession' in navigator))return;var k=tmRunKeys()[0],it=k&&tmItem(k);try{navigator.mediaSession.metadata=new MediaMetadata({title:it?it.title:'Timer',artist:'Life Questlog timer'});
  navigator.mediaSession.setActionHandler('pause',function(){tmRunKeys().forEach(function(x){tmPause(x);});tmKeepAlive();commit();});navigator.mediaSession.setActionHandler('play',function(){});}catch(x){}}
function tmVal(f){var v=f.elements.tmin?Math.round(+f.elements.tmin.value):0;return v>=1?Math.min(600,v):0;}
function tmItem(key){var t=key.charAt(0),id=key.slice(1);return t==='q'?byId(id):t==='e'?evById(id):state.tasks.filter(function(x){return x.id===id;})[0];}
function tmTotal(key){var it=tmItem(key);return it?(it.tmin|0)*60000:0;}
function tmLeft(key){var r=state.timers[key],tot=tmTotal(key);if(!r)return tot;return r.end?Math.max(0,r.end-Date.now()):(r.left!=null?r.left:tot);}
function tmFmt(ms){var s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60,z=function(n){return n<10?'0'+n:''+n;};return h?h+':'+z(m)+':'+z(c):m+':'+z(c);}
function tmStart(key){var it=tmItem(key);if(!it||!it.tmin)return;var r=state.timers[key],left=r&&r.left!=null?r.left:tmTotal(key);if(left<=0)left=tmTotal(key);
  state.timers[key]={end:Date.now()+left,left:null};
  try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission();}catch(x){}
  tmUrls();tmAudio().dataset.k='';tmKeepAlive();}
function tmPause(key){var r=state.timers[key];if(r&&r.end){state.timers[key]={end:0,left:Math.max(1000,r.end-Date.now())};}}
function tmStopAlarm(){if(TMS.alarmT){clearTimeout(TMS.alarmT);TMS.alarmT=0;}var au=TMS.au;if(au&&au.dataset.k==='alarm'){au.pause();au.removeAttribute('src');au.dataset.k='';}}
function tmFire(key){var it=tmItem(key);delete state.timers[key];if(!it)return;if(it.done)return;if(ui.timerAlert.indexOf(key)<0)ui.timerAlert.push(key);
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
function todoRow(it){var h=it.t==='h',id=h?it.q.id:it.e.id,xtra=h?'+'+fxs(unit(it.q))+' XP'+(liveStreak(it.q)>=2?' · '+liveStreak(it.q)+'-day streak':''):'',meta=h?statChips(it.q):'Event · '+(it.e.mins?durTxt(it.e.mins)+' · ':'')+shTag(it.e);
  return '<li class="todo'+(it.done?' done':'')+'"><button class="check" data-act="'+(h?'toggle':'ev-toggle')+'" data-id="'+id+'" aria-pressed="'+it.done+'"'+((!h&&it.e.date>today()&&!it.done)||(h&&lockOn(it.q))?' aria-disabled="true"':'')+' aria-label="Mark done: '+esc(it.title)+'">'+ic('check')+'</button><div class="tt"><div class="qtr"><div class="qt">'+esc(it.title)+'</div>'+(it.time?'<span class="tm num">'+esc(it.time)+(!h&&it.e.mins?'–'+hm(it.time,it.e.mins):'')+'</span>':'')+'</div><div class="qm"><span>'+meta+'</span>'+(h?lockChip(it.q,true):'')+'</div>'+(xtra?'<div class="qm qx">'+xtra+'</div>':'')+timerHtml(h?'q':'e',h?it.q:it.e)+(h?lockBox(it.q)+menuHtml(it.q):'')+'</div>'+(h?'<button class="more" data-act="menu" data-id="'+id+'" aria-label="Options for '+esc(it.title)+'">⋯</button>':'')+'</li>';}
function planBtn(){return '<button class="btn sm" data-act="tab" data-id="plan">Open plan</button>';}
var GNAMES={daily:'Day',weekly:'Week',monthly:'Month',yearly:'Year'};
function goalsCard(ag,t){var k=ui.hGoal||'daily',hs=ag.all.filter(function(i){return i.t==='h';}),es=ag.all.filter(function(i){return i.t==='e';}),hd=hs.filter(function(i){return i.done;}).length,ed=es.filter(function(i){return i.done;}).length;
  var tabs='<div class="seg2" role="group" aria-label="Goal period">'+CADENCE.map(function(c){var key=c[0],l=state.quests.filter(function(q){return q.kind===key;}),dn=key==='daily'?hd:l.filter(isDone).length,tt=key==='daily'?hs.length:l.length;
    return '<button class="sg2" data-act="hgoal" data-id="'+key+'" aria-pressed="'+(k===key)+'"><span>'+GNAMES[key]+'</span><b class="num">'+dn+'/'+tt+'</b></button>';}).join('')+'</div>',body;
  if(k==='daily'){
    var off=state.quests.filter(function(q){return q.kind==='daily'&&!dueToday(q);}),nx=es.filter(function(i){return !i.done;})[0];
    body='<div class="sech" style="margin:0 0 8px"><span class="cap">Daily habits</span><span class="small num"><b>'+hd+'</b> of '+hs.length+' done</span></div><div class="bar" style="margin:8px 0 6px"><i style="width:'+(hs.length?hd/hs.length*100:0)+'%"></i></div>'+
    (hs.length?(function(f){return '<ul class="todos">'+f.html+'</ul>'+f.btn;})(foldList(hs,'habits',todoRow)):'<p class="small muted" style="margin:10px 0">No daily habits due today.</p>')+
    (off.length?'<details class="fmore ndt"'+(ui.ndtOpen?' open':'')+'><summary data-act="ndt">Not due today ('+off.length+')</summary><div class="stack">'+off.map(recCard).join('')+'</div></details>':'')+
    '<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="new" data-kind="daily">+ Habit</button></div>'+
    (es.length?'<button class="evline" data-act="agenda"><span class="small"><b>'+es.length+' event'+(es.length>1?'s':'')+' today</b>'+(nx?' · next: '+(nx.time?'<span class="num">'+esc(nx.time)+'</span> ':'')+esc(nx.title):' · all done')+'</span><span class="small muted">Plan ›</span></button>':'')+
    '<div style="margin-top:22px">'+notepad()+'</div>';
  }else{
    var l=state.quests.filter(function(q){return q.kind===k;}),dn=l.filter(isDone).length,cs=k==='weekly'?FEAT.chestStatus(state,monday(),t):null,mcs=k==='monthly'?monthChest(t.slice(0,7)):null;
    body='<div class="row sp"><span class="cap">This '+PER[k]+'</span><span class="small num"><b>'+dn+'</b> of '+l.length+' done</span></div><div class="bar" style="margin:8px 0 10px"><i style="width:'+(l.length?dn/l.length*100:0)+'%"></i></div>'+
    (l.length?(function(f){return '<div class="stack">'+f.html+'</div>'+f.btn;})(foldList(undoneFirst(l,isDone),'g-'+k,recCard)):'<p class="small muted" style="margin:10px 0">No '+k+' goals yet. They reset every '+PER[k]+'.</p>')+
    (cs?'<p class="small muted num" style="margin-top:10px">Chest: weekly goals '+cs.weekliesDone+'/'+cs.weekliesTotal+' · perfect days (3+ habits) '+cs.dailyDaysFull+'/5</p>':'')+
    (mcs?'<p class="small muted num" style="margin-top:10px">Monthly chest: perfect weeks '+mcs.weeks+'/3'+(mcs.opened?' \u00b7 opened':'')+'</p>':'')+
    '<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="new" data-kind="'+k+'">+ '+capF(PER[k]==='day'?'daily':k)+' goal</button></div>';}
  return '<section class="card today">'+tabs+body+'</section>';}
function homeView(){var L=lvl(),p=BOSS.progress(state.xp,lvlCap()),t=today(),ag=agenda(t);
  var chest=FEAT.chestStatus(state,monday(),t).eligible||FEAT.chestStatus(state,FEAT.addDays(monday(),-7),t).eligible||monthChest(t.slice(0,7)).eligible||monthChest(prevMonth(t.slice(0,7))).eligible;
  var head='<section class="card hh"><div class="stage3d home3d" id="viewer3d" style="'+heroVarsStyle()+'"><div class="fb"><div class="fbh">'+heroSvg()+'</div><div class="fbp">'+COMP.render(state.companion)+'</div></div>'+
    '<div class="hud"><div class="hid"><div class="hname">'+esc(state.name)+'</div><div class="row" style="gap:8px"><span class="pill">Lv '+L+'</span><span class="small">'+heroTitle()+'</span></div></div><span class="gold num" aria-label="'+state.gold+' gold"><i class="coin"></i>'+state.gold+'</span></div></div>'+
    '<div class="xpl"><div class="row sp small muted num"><span>XP</span><span>'+fxs(p.into)+' / '+(p.need?fxs(p.need):'max')+'</span></div><div class="bar"><i style="width:'+p.pct+'%"></i></div></div>'+
    '<div class="row sp" style="margin-top:10px">'+loginStrip()+'</div></section>';
  var banner=chestSlider();
  var todayCard=goalsCard(ag,t);
  return (ui.form?formHtml():'')+(ui.evForm?eventForm():'')+head+banner+todayCard+
   quoteHtml(FEAT.quoteOfDay(t),true,true);}
function shopView(){shopSync();var stock=shopStock(),sold=state.shop.sold;
  return backBar('Shop')+'<div class="card"><div class="row sp"><span class="cap">Your gold</span><b class="num" style="font-size:20px">'+state.gold+' <i class="coin"></i></b></div><div class="row sp" style="margin-top:6px"><span class="cap">Forge shards</span><b class="num" style="color:var(--accent-text)">'+state.shards+' · '+state.shards2+' · '+state.shards3+'</b></div><p class="small muted" style="margin:6px 0 0">Earn gold from quests, chests and bosses. Sell gear from your bag on the Hero tab. Gear changes every day. Forge shards restock every Monday.</p></div>'+
   '<div class="sech"><span class="cap">Potions</span><span class="cap">carry up to '+POTMAX+'</span></div><div class="stack">'+Object.keys(POTS).map(function(k){var P=POTS[k];return '<div class="card"><div class="row sp"><div class="row" style="gap:10px"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="color:var(--accent)"><path d="'+P.ic+'"/></svg><b>'+P.name+'</b></div><span class="small muted num">you have '+state.potions[k]+'</span></div><p class="small muted" style="margin:6px 0 10px">'+P.desc+'</p><button class="btn sm pri" data-act="buy-pot" data-id="'+k+'"'+(state.gold<potPrice(k)||state.potions[k]>=POTMAX?' disabled':'')+'>Buy for '+potPrice(k)+' gold</button></div>';}).join('')+'</div>'+
   shardShopHtml()+
   '<div class="sech"><span class="cap">Gear for sale</span><span class="cap">refreshes daily</span></div><div class="stack">'+stock.map(function(it){var p=shopPrice(it),gone=sold.indexOf(it.id)>=0;return gone?'<div class="card muted small">Sold out: '+esc(it.name)+'</div>':itemHtml(it,{vs:true,side:true,actions:'<div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="buy-gear" data-id="'+it.id+'"'+(state.gold<p?' disabled':'')+'>Buy for '+p+' gold</button></div>'});}).join('')+'</div>';}
function menuList(){var rows=[['projects','folder','Projects'],['shop','chest','Shop'],['journal','journal','Journal'],['weeklog','plan','Weekly log'],['focus','focus','Focus mode'],['suggest','bulb','Quest suggestions'],['ach','trophy','Achievements'],['coll','paw','Companions and skins'],['quotes','quote','Quotes'],['stats','chart','Analytics'],['settings','gear','Settings']];
  return '<div class="card" style="margin-top:12px"><ul class="menu">'+rows.map(function(r){return '<li><button class="mrow" data-act="go" data-id="'+r[0]+'">'+ic(r[1])+'<span>'+r[2]+'</span><span class="chev">'+ic('chev')+'</span></button></li>';}).join('')+'</ul></div>';}

/* ---------- notepad (one-off tasks for the day) ---------- */
var FOLD=5;
function undoneFirst(l,isD){var u=[],d=[];l.forEach(function(x){(isD(x)?d:u).push(x);});return u.concat(d);}
function foldList(items,key,render){var open=!!(ui.open&&ui.open[key]),more=items.length-FOLD,vis=(open||more<=0)?items:items.slice(0,FOLD);
  return {html:vis.map(render).join(''),btn:more>0?'<button class="foldb" data-act="fold" data-id="'+key+'" aria-expanded="'+open+'">'+(open?'Show less':'Show '+more+' more')+ic('chev')+'</button>':''};}
function openSubs(x){return (x.subs||[]).filter(function(u){return !u.done;}).length;}
function tasksToday(){var t=today();return undoneFirst(state.tasks.filter(function(x){return x.date===t||((!x.done||openSubs(x)>0)&&x.date<t);}),function(x){return x.done&&!openSubs(x);});}
function tSubs(x){var open=ui.tsOpen===x.id,l=(x.subs||[]).map(function(u){return '<li class="sub tsub'+(u.done?' done':'')+'"><label><input type="checkbox" data-act="tsub" data-id="'+x.id+'" data-sid="'+u.id+'"'+(u.done?' checked':'')+'><span>'+esc(u.title)+'</span></label><button class="x" data-act="tsub-del" data-id="'+x.id+'" data-sid="'+u.id+'" aria-label="Remove step">×</button></li>';}).join('');
  return (l?'<ul class="tsubs">'+l+'</ul>':'')+(open?'<form class="row tsf" data-form="tsub" data-id="'+x.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Follow-up step" aria-label="Follow-up step" id="tsub-in"><button class="btn sm" type="submit">Add</button></form>':'');}
function taskRow(x){var carried=x.date<today();
  return '<li class="todo'+(x.done?' done':'')+'"><button class="check" data-act="task-toggle" data-id="'+x.id+'" aria-pressed="'+x.done+'" aria-label="Mark done: '+esc(x.title)+'">'+ic('check')+'</button><div class="tt"><div class="qt">'+esc(x.title)+'</div>'+'<div class="qm"><span>'+(carried?'<span class="late">from '+dayLabel(x.date)+'</span> · ':'')+(x.done?'':'<button class="szb" data-act="task-size" data-id="'+x.id+'" aria-label="Task size: '+TSIZE[x.size||'n'].n+'. Tap to change">'+TSIZE[x.size||'n'].n+'</button> · ')+shTag(x,'Task')+((x.subs&&x.subs.length)?(x.done||true?' · <span class="stc2">'+(x.subs.length-openSubs(x))+'/'+x.subs.length+' steps</span>':''):'')+'</span></div>'+timerHtml('t',x)+tSubs(x)+'</div><button class="x" data-act="task-subs" data-id="'+x.id+'" aria-label="Follow-up steps" aria-expanded="'+(ui.tsOpen===x.id)+'">+</button><button class="x" data-act="task-del" data-id="'+x.id+'" aria-label="Delete task">×</button></li>';}
function infoBtn(k){var on=!!(ui.info&&ui.info[k]);return '<button class="infob" data-act="info" data-id="'+k+'" aria-expanded="'+on+'" aria-label="More information">i</button>';}
function infoNote(k,t){return (ui.info&&ui.info[k])?'<p class="small muted infon" role="note">'+esc(t)+'</p>':'';}
function notepad(){var l=tasksToday(),dn=l.filter(function(x){return x.done;}).length;
  return '<div class="notepad"><div class="row sp"><span class="cap">Notepad: to do today '+infoBtn('shards')+'</span><span class="small num"><b>'+dn+'</b> of '+l.length+'</span></div>'+
   (l.length?(function(f){return '<ul class="todos">'+f.html+'</ul>'+f.btn;})(foldList(l,'notes',taskRow)):'<p class="small muted" style="margin:8px 0">Nothing on the list. Add what has to get done today so you do not forget it.</p>')+infoNote('shards','Finished tasks and events give Forge shards to upgrade gear. Tasks give shards by their size (Quick 1, Normal 2, Big 4). Events give shards by how long they last (30 min 1, 1 h 2, 2 h 3, 4 h 4, longer 5). They also give a little overall XP (about the same as a shard or two, more as you level). Max '+SH_CAP+' shards and '+fxs(GXP_CAP)+' XP a day. Unfinished tasks carry over to the next day.')+
   '<form class="row" data-form="task" style="margin-top:8px"><input type="text" name="title" maxlength="120" autocomplete="off" placeholder="Add a task" aria-label="New task for today"><select name="size" aria-label="Task size" class="szs"><option value="q">Quick</option><option value="n" selected>Normal</option><option value="b">Big</option></select><input type="number" name="tmin" class="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="min" aria-label="Timer minutes (optional)"><button class="btn pri" type="submit">Add</button></form>'+
   (dn?'<div style="margin-top:8px"><button class="btn sm ghost" data-act="task-clear">Clear done</button></div>':'')+'</div>';}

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
function icsExport(){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Life Questlog//EN'];
  state.events.forEach(function(e){var d=e.date.replace(/-/g,'');L.push('BEGIN:VEVENT','UID:'+(e.uid||e.id+'@questlog'),'SUMMARY:'+icsEsc(e.title));
    if(e.time){var et2=hm(e.time,e.mins||60);L.push('DTSTART:'+d+'T'+e.time.replace(':','')+'00','DTEND:'+d+'T'+et2.replace(':','')+'00');}
    else{L.push('DTSTART;VALUE=DATE:'+d);}
    L.push('END:VEVENT');});
  L.push('END:VCALENDAR');return L.join('\r\n');}

/* ---------- plan ---------- */
var SEGS=[['today','Agenda'],['week','Week'],['month','Month'],['year','Year'],['quests','Quests']];
function evMenuHtml(e){if(ui.evMenu!==e.id)return '';
  if(ui.evConfirm===e.id)return '<div class="row" style="padding:6px 2px"><span class="small muted">Delete this event?</span><button class="btn sm dng" data-act="ev-del" data-id="'+e.id+'">Delete</button><button class="btn sm" data-act="ev-keep">Keep</button></div>';
  return '<div class="row" style="padding:6px 2px"><button class="btn sm" data-act="ev-edit" data-id="'+e.id+'">Edit</button><button class="btn sm dng" data-act="ev-ask-del" data-id="'+e.id+'">Delete</button></div>';}
function tRange(e){return e.time?e.time+(e.mins?'–'+hm(e.time,e.mins):''):'';}
function evCard(e,showDate){return '<div class="stack"><article class="q ev'+(e.done?' done':'')+'"><button class="check" data-act="ev-toggle" data-id="'+e.id+'" aria-pressed="'+e.done+'"'+(e.date>today()&&!e.done?' aria-disabled="true"':'')+' aria-label="Mark done: '+esc(e.title)+'">'+ic('check')+'</button>'+
   '<div><div class="qt">'+esc(e.title)+'</div><div class="qm"><span>Event'+(e.mins?' · '+durTxt(e.mins):'')+'</span>'+(showDate?'<span>'+dayLabel(e.date)+'</span>':'')+timeChip(tRange(e))+'</div><div class="qm"><span>'+shTag(e)+'</span></div>'+timerHtml('e',e)+'</div>'+
   '<button class="more" data-act="ev-menu" data-id="'+e.id+'" aria-label="Event options">⋯</button></article>'+evMenuHtml(e)+'</div>';}
function miniRec(q){var d=isDone(q);return '<article class="q mini'+(d?' done':'')+'"><button class="check"'+(lockOn(q)?' aria-disabled="true"':'')+' data-act="toggle" data-id="'+q.id+'" aria-pressed="'+d+'" aria-label="Mark done: '+esc(q.title)+'">'+ic('check')+'</button><div><div class="qt">'+esc(q.title)+'</div><div class="qm"><span>+'+fxs(unit(q))+' XP</span>'+lockChip(q)+'</div></div><span></span></article>';}
function goalBlock(kind,title,current,full){var l=state.quests.filter(function(q){return q.kind===kind;});
  if(!l.length)return '<div class="sech"><span class="cap">'+title+'</span></div><p class="small muted">No '+kind+' goals yet. <button class="linkb" data-act="new" data-kind="'+kind+'">Add one</button></p>';
  return '<div class="sech"><span class="cap">'+title+'</span>'+(current?'<span class="cap">'+l.filter(isDone).length+'/'+l.length+' done</span>':'<span class="cap">repeats</span>')+'</div>'+
   (current?'<div class="stack">'+l.map(full?recCard:miniRec).join('')+'</div>':'<ul class="plainl">'+l.map(function(q){return '<li>'+esc(q.title)+'</li>';}).join('')+'</ul>');}
function evList(d){var l=evsOn(d);return '<div class="sech"><span class="cap">'+dayLabel(d,true)+'</span><button class="btn sm" data-act="ev-new" data-date="'+d+'">+ Event</button></div>'+(l.length?'<div class="stack">'+l.map(function(e){return evCard(e);}).join('')+'</div>':'<p class="small muted">No events on this day.</p>');}
function navRow(label,act,step){return '<div class="row sp"><button class="btn sm" data-act="'+act+'" data-id="-'+step+'" aria-label="Previous">‹</button><span class="cap">'+label+'</span><button class="btn sm" data-act="'+act+'" data-id="'+step+'" aria-label="Next">›</button></div>';}
function segToday(){var t=today(),ag=agenda(t),hs=ag.all.filter(function(i){return i.t==='h';}),es=ag.all.filter(function(i){return i.t==='e';}),hd=hs.filter(function(i){return i.done;}).length,ed=es.filter(function(i){return i.done;}).length;
  var fe=foldList(es,'plan',function(it){var c=evCard(it.e);return it.time?'<div class="tl"><span class="tlt num">'+esc(tRange(it.e))+'</span><div>'+c+'</div></div>':c;}),fh=foldList(hs,'planh',function(it){return recCard(it.q);});
  return '<div class="card"><div class="row sp"><div><div class="cap">'+dayLabel(t)+'</div><div class="disp" style="font-size:26px">Today</div></div><span class="small num">Agenda <b>'+ed+'</b>/'+es.length+'</span></div></div>'+
   '<div class="sech"><span class="cap">Agenda</span>'+gcBtn()+'</div>'+(es.length?'<div class="stack">'+fe.html+'</div>'+fe.btn:'<div class="empty"><p>No events today.</p><button class="btn pri" data-act="ev-new" data-date="'+t+'">Add an event</button></div>')+
   '<p class="small muted" style="margin-top:18px">Daily habits and today\'s notepad are on Home.</p>';}
function goalsSec(kind,label,when){var l=undoneFirst(state.quests.filter(function(q){return q.kind===kind;}),isDone),dn=l.filter(isDone).length,f=foldList(l,'pg-'+kind,recCard);
  return '<div class="sech" style="margin-top:22px"><span class="cap">'+label+'</span><span class="cap">'+(l.length?dn+'/'+l.length+' done '+when:when)+'</span></div>'+(l.length?'<div class="stack">'+f.html+'</div>'+f.btn:'<div class="empty"><p>No '+label.toLowerCase()+' yet.</p></div>')+'<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="new" data-kind="'+kind+'">+ '+label.replace(/s$/,'')+'</button></div>';}
function segGoals(){var rec=state.quests.filter(function(q){return CAD[q.kind];});
  return rec.length?CADENCE.map(function(c){var l=rec.filter(function(q){return q.kind===c[0];});if(!l.length)return '';var lt=l.filter(dueToday);return '<div class="sech"><span class="cap">'+c[1]+'</span><span class="cap">'+lt.filter(isDone).length+'/'+lt.length+' done</span></div><div class="stack">'+l.map(recCard).join('')+'</div>';}).join(''):emptyBox('No goals yet. Daily, weekly, monthly and yearly goals reset each period.','Add a goal');}
function segWeek(){var t=today(),mon=FEAT.mondayOf(ui.pDate),DN=['MON','TUE','WED','THU','FRI','SAT','SUN'],days=[];for(var i=0;i<7;i++)days.push(FEAT.addDays(mon,i));
  var strip=days.map(function(d,i){return '<button class="wd'+(hasEv(d)?' has':'')+(d===t?' tod':'')+'" data-act="pdate" data-id="'+d+'" aria-pressed="'+(d===ui.pDate)+'" aria-label="'+dayLabel(d,true)+(hasEv(d)?', has events':'')+'"><span>'+DN[i]+'</span><b>'+Number(d.slice(8))+'</b></button>';}).join('');
  return '<div class="card">'+navRow(new Date(mon+'T12:00:00').toLocaleDateString(undefined,{month:'long',year:'numeric'}),'pweek',7)+'<div class="week" style="margin-top:10px">'+strip+'</div></div>'+evList(ui.pDate)+goalsSec('weekly','Weekly goals','this week');}
function segMonth(){var t=today(),pm=ui.pMonth,y=+pm.slice(0,4),mo=+pm.slice(5)-1,lead=(new Date(y,mo,1).getDay()+6)%7,n=new Date(y,mo+1,0).getDate(),cells='';
  ['M','T','W','T','F','S','S'].forEach(function(h){cells+='<span class="mh">'+h+'</span>';});
  for(var i=0;i<lead;i++)cells+='<span></span>';
  for(var d=1;d<=n;d++){var k=pm+'-'+pad(d);cells+='<button class="md'+(hasEv(k)?' has':'')+(k===t?' tod':'')+'" data-act="pdate" data-id="'+k+'" aria-pressed="'+(k===ui.pDate)+'" aria-label="'+dayLabel(k,true)+(hasEv(k)?', has events':'')+'">'+d+'</button>';}
  return '<div class="card">'+navRow(new Date(y,mo,1).toLocaleDateString(undefined,{month:'long',year:'numeric'}),'pmonth',1)+'<div class="cal" style="margin-top:10px">'+cells+'</div></div>'+evList(ui.pDate)+goalsSec('monthly','Monthly goals','this month');}
function segYear(){var t=today(),y=ui.pYear,MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],cur=y===+t.slice(0,4),
  grid=MN.map(function(m,i){var k=y+'-'+pad(i+1),c=state.events.filter(function(e){return e.date.slice(0,7)===k;}).length;return '<button class="mo'+(k===t.slice(0,7)?' tod':'')+'" data-act="pgoto" data-id="'+k+'" aria-label="'+m+' '+y+', '+c+' events"><span class="cap">'+m+'</span><b class="num">'+c+'</b><span class="small muted">event'+(c===1?'':'s')+'</span></button>';}).join('');
  return '<div class="card">'+navRow(String(y),'pyear',1)+'</div>'+'<div class="sech"><span class="cap">Months at a glance</span></div><div class="mgrid">'+grid+'</div>'+goalsSec('yearly','Yearly goals','this year');}
function segQuests(){var tabs=[['main','Main'],['side','Side'],['log','Log']],body='';
  var head='<div class="chips" style="margin-bottom:12px">'+tabs.map(function(t){return '<button class="chip" data-act="qtab" data-id="'+t[0]+'" aria-pressed="'+(ui.qtab===t[0])+'">'+t[1]+'</button>';}).join('')+'</div>';
  if(ui.qtab==='log'){body=state.log.length?'<ul>'+state.log.slice(0,40).map(function(e){return '<li class="row sp" style="padding:10px 0;border-bottom:1px solid var(--line)"><span style="min-width:0;overflow-wrap:anywhere">'+esc(e.text)+'<br><span class="small muted">'+new Date(e.t).toLocaleString(undefined,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+statName(e.stat)+'</span></span><b class="num '+(e.amount>=0?'up':'dn')+'">'+(e.amount>=0?'+':'-')+fmtN(Math.abs(e.amount)*(e.m||1))+'</b></li>';}).join('')+'</ul>':'<div class="empty"><p>Nothing yet. Tick a goal to earn XP.</p></div>';}
  else{var kind=ui.qtab,all=state.quests.filter(function(q){return q.kind===kind;}),act=all.filter(function(q){return !q.done;}),dn=all.filter(function(q){return q.done;});
    body=act.length?'<div class="stack">'+act.map(questCard).join('')+'</div>':emptyBox(kind==='main'?'A main quest is one big goal with steps, like a promotion or a course.':'A side quest is a one-off task.',kind==='main'?'Add a main quest':'Add a side quest');
    if(dn.length)body+='<div class="sech"><span class="cap">Completed ('+dn.length+')</span></div><div class="stack">'+dn.map(function(q){return '<div class="card row sp"><span class="muted" style="overflow-wrap:anywhere">'+esc(q.title)+'</span><span class="row"><span class="small num">+'+q.awarded+'</span><button class="btn sm" data-act="reopen" data-id="'+q.id+'">Reopen</button><button class="btn sm dng" data-act="del" data-id="'+q.id+'">Delete</button></span></div>';}).join('')+'</div>';}
  return head+body;}
function eventForm(){var f=ui.evForm,e=f.id?state.events.filter(function(x){return x.id===f.id;})[0]:null;
  return '<form class="card" data-form="event" style="margin-bottom:12px"><label class="f"><span class="cap">Event title</span><input type="text" id="e-title" name="title" maxlength="80" autocomplete="off" placeholder="Dentist appointment" value="'+(e?esc(e.title):'')+'"></label>'+
   '<div class="grid2" style="margin:12px 0"><label class="f"><span class="cap">Date</span><input type="date" name="date" required value="'+esc(f.date)+'"></label><label class="f"><span class="cap">Time (optional)</span><input type="time" name="time" value="'+(e?esc(e.time):'')+'"></label></div><label class="f" style="margin:0 0 12px"><span class="cap">Ends at (optional, sets the shards)</span><input type="time" name="end" value="'+(e&&e.time&&e.mins?hm(e.time,e.mins):'')+'"></label><label class="f" style="margin:0 0 12px"><span class="cap">Timer (optional, minutes)</span><input type="number" name="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="e.g. 17" value="'+(e&&e.tmin?e.tmin:'')+'"></label>'+
   '<div class="row"><button class="btn pri" type="submit">'+(e?'Save':'Add event')+'</button><button class="btn" type="button" data-act="ev-cancel">Cancel</button></div></form>';}
function planView(){var t=today();ui.pDate=ui.pDate||t;ui.pMonth=ui.pMonth||t.slice(0,7);ui.pYear=ui.pYear||+t.slice(0,4);var ideas=SUGGEST.suggest(state,Date.now(),6).length;
  var head='<div class="row sp phead"><h2 class="disp">Plan</h2><button class="idea" data-act="go" data-id="suggest" aria-label="Ideas: '+ideas+' quest suggestions">'+ic('bulb')+'Ideas'+(ideas?' <b>'+ideas+'</b>':'')+'</button></div>'+
   '<div class="seg" role="group" aria-label="Plan sections">'+SEGS.map(function(g){return '<button class="sg" data-act="seg" data-id="'+g[0]+'" aria-pressed="'+(ui.seg===g[0])+'">'+g[1]+'</button>';}).join('')+'</div>'+
   (true?'<div class="row" style="margin-bottom:12px"><button class="btn pri sm" data-act="new" data-kind="'+(ui.seg==='quests'&&(ui.qtab==='side'||ui.qtab==='log')?'side':'main')+'">+ Quest</button><button class="btn sm" data-act="ev-new" data-date="'+(ui.seg==='week'||ui.seg==='month'?ui.pDate:t)+'">+ Event</button></div>':'');
  var forms=(ui.form?formHtml():'')+(ui.evForm?eventForm():'');
  var body={today:segToday,week:segWeek,month:segMonth,year:segYear,quests:segQuests}[ui.seg]();
  return head+forms+body;}

function selO(l,v){return l.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?' selected':'')+'>'+o[1]+'</option>';}).join('');}
function daysPick(q,kind){var cur=q&&Array.isArray(q.days)?q.days:[];return '<div class="f" id="days-wrap" style="margin-bottom:12px"'+(kind==='daily'?'':' hidden')+'><span class="cap">Repeat on (none = every day)</span><div class="chips" style="flex-wrap:wrap" role="group" aria-label="Days">'+DAYORD.map(function(i){return '<label class="skillpick"><input type="checkbox" name="days" value="'+i+'"'+(cur.indexOf(i)>=0?' checked':'')+'><span>'+DAYN[i]+'</span></label>';}).join('')+'</div></div>';}
function skillPick(q){var cur=q?qStats(q):['mind'];return '<div class="f" style="margin-bottom:12px"><span class="cap">Skills (pick one or more)</span><div class="chips" style="flex-wrap:wrap" role="group" aria-label="Skills">'+STATS.map(function(t){return '<label class="skillpick"><input type="checkbox" name="stats" value="'+t[0]+'"'+(cur.indexOf(t[0])>=0?' checked':'')+'><span>'+t[1]+'</span></label>';}).join('')+'</div></div>';}
function reqHtml(q,kind){var all=((q&&q.lock&&LOCKN[q.kind])?[{t:'perfect'}]:[]).concat((q&&q.req)||[]),i,h='',hab=state.quests.filter(function(x){return CAD[x.kind]&&(!q||x.id!==q.id);}).map(function(x){return [x.id,x.title+' ('+x.kind+')'];}),
    oth=state.quests.filter(function(x){return !q||x.id!==q.id;}).map(function(x){return [x.id,x.title+' ('+x.kind+')'];});
  function dv(ts){if(!ts)return '';var d=new Date(ts-new Date(ts).getTimezoneOffset()*60000);return d.toISOString().slice(0,16);}
  for(i=0;i<3;i++){var r=all[i]||{t:'none'};
    h+='<div class="req" data-i="'+i+'"><select name="rt'+i+'" data-req="'+i+'" aria-label="Requirement '+(i+1)+'">'+selO(REQT,r.t)+'</select>'+
     '<div class="rp small muted" data-t="perfect" hidden></div>'+
     '<div class="rp" data-t="count" hidden><select name="ra'+i+'" aria-label="Which habit">'+selO([['any','Any daily habit']].concat(hab),r.a||'any')+'</select><input type="number" name="rn'+i+'" min="1" max="999" value="'+(r.n||3)+'" aria-label="How many times"></div>'+
     '<div class="rp" data-t="after" hidden><select name="rq'+i+'" aria-label="Which quest">'+selO(oth,r.id)+'</select></div>'+
     '<div class="rp" data-t="date" hidden><input type="datetime-local" name="rd'+i+'" value="'+dv(r.ts)+'" aria-label="Not before"></div>'+
     '<div class="rp" data-t="streak" hidden><select name="rh'+i+'" aria-label="Which habit">'+selO(hab,r.id)+'</select><input type="number" name="rk'+i+'" min="1" max="999" value="'+(r.t==='streak'?r.n:7)+'" aria-label="Streak length"></div></div>';}
  return '<div class="f" id="req-wrap"><span class="cap">Hard lock</span><p class="small muted" style="margin:2px 0 8px">It cannot be ticked or claimed until every requirement you pick is met. Up to 3.</p>'+h+'</div>';}
function reqVis(f,kind){var i,t;for(i=0;i<3;i++){var sel=f.elements['rt'+i];if(!sel)continue;t=sel.value;[].slice.call(f.querySelectorAll('.req[data-i="'+i+'"] .rp')).forEach(function(p){p.hidden=p.dataset.t!==t;if(p.dataset.t==='perfect')p.textContent=LOCKN[kind]?'Locked until '+LOCKN[kind][0]+' '+LOCKN[kind][1]+' '+PTXT[kind]+'.':'Only works for weekly, monthly and yearly goals.';});}}
function readReq(f,kind){var out={lock:false,req:[]},i,t,v=function(n){return f.elements[n]?f.elements[n].value:'';};
  for(i=0;i<3;i++){t=v('rt'+i);
    if(t==='perfect'){if(LOCKN[kind])out.lock=true;}
    else if(t==='count')out.req.push({t:'count',a:v('ra'+i)||'any',n:Math.max(1,Math.min(999,+v('rn'+i)||1))});
    else if(t==='after'&&v('rq'+i))out.req.push({t:'after',id:v('rq'+i)});
    else if(t==='date'&&v('rd'+i)){var ts=new Date(v('rd'+i)).getTime();if(ts)out.req.push({t:'date',ts:ts});}
    else if(t==='streak'&&v('rh'+i))out.req.push({t:'streak',id:v('rh'+i),n:Math.max(1,Math.min(999,+v('rk'+i)||1))});}
  return out;}
function kNoun(k){return k==='daily'?'habit':CAD[k]?'goal':'quest';}
function capF(x){return x.charAt(0).toUpperCase()+x.slice(1);}
function formHtml(){var q=ui.editId?byId(ui.editId):null,kind=q?q.kind:(ui.formKind||'daily');
  return '<form class="card" data-form="quest" style="margin-bottom:12px"><label class="f"><span class="cap" id="f-ncap">'+capF(kNoun(kind))+' name</span><input type="text" id="f-title" name="title" maxlength="80" autocomplete="off" placeholder="Read 10 pages" value="'+(q?esc(q.title):'')+'"></label>'+
   '<div class="grid2" style="margin:12px 0"><label class="f"><span class="cap">Type</span><select name="kind" id="f-kind"'+(q?' disabled':'')+'>'+selO(KINDS,kind)+'</select></label><label class="f"><span class="cap">Effort</span><select name="effort" id="f-effort">'+selO(EFFORT,q?q.effort:1)+'</select></label><label class="f" id="due-wrap"'+(CAD[kind]?' hidden':'')+'><span class="cap">Deadline</span><input type="date" name="due" value="'+(q?esc(q.due||''):'')+'"></label><label class="f" id="time-wrap"'+(kind==='daily'?'':' hidden')+'><span class="cap">Time (optional)</span><input type="time" name="time" value="'+(q?esc(q.time||''):'')+'"></label></div>'+daysPick(q,kind)+'<details class="fmore" id="f-more"'+(q&&(q.tmin||q.lock||(q.req&&q.req.length))?' open':'')+'><summary>More options: timer and hard lock</summary><label class="f" style="margin:4px 0 12px"><span class="cap">Timer (optional, minutes)</span><input type="number" name="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="e.g. 17" value="'+(q&&q.tmin?q.tmin:'')+'"></label>'+reqHtml(q,kind)+'</details>'+
   ''+skillPick(q)+'<p class="small muted" id="f-prev" style="margin-bottom:12px"></p><div class="row"><button class="btn pri" type="submit" id="f-sub">'+(q?'Save':'Add '+kNoun(kind))+'</button><button class="btn" type="button" data-act="cancel-form">Cancel</button></div></form>';}

function realmOrder(beyond){return BOSS.ORDER.filter(function(i){return !!BOSS.BOSSES[i].beyond===beyond;});}
function bDead(i){return state.bossesDefeated.indexOf(i)>=0;}
function bUnlocked(i){var b=BOSS.BOSSES[i];if(bDead(i))return true;var o=realmOrder(!!b.beyond),p=o.indexOf(i);if(b.beyond&&!state.doorOpen)return false;return p===0||(p>0&&bDead(o[p-1]));}
function bnum(i){return realmOrder(!!BOSS.BOSSES[i].beyond).indexOf(i)+1;}
function bkind(b){return b.tier==='minor'?'Minor':(b.beyond?'Beyond':'Boss');}
function bform(b){var p=(b.phases||[]).length;return b.duo?(p?'Duo, '+(p+1)+' phases':'Duo fight'):(p?(p+1)+' phases':'');}
function brankTxt(i){var b=BOSS.BOSSES[i];return b.tier==='minor'?'Minor':'Rank '+(b.rank||BRANK[i]);}
function bacc(i){var b=BOSS.BOSSES[i];return b.acc||BOSSART.ACC[b.art!=null?b.art:i%9];}
function bart(i){var b=BOSS.BOSSES[i];if((b.tier==='minor'||b.tier==='echo')&&window.BOSSART2)return BOSSART2.draw(b,i);var a=BOSSART.draw(b.art!=null?b.art:i%9);return a;}
var BKEY=['SNOOZE','DRAKE','HYDRA','GOLEM','WRAITH','CRITIC','BURNOUT','SUNK','OLD SELF'];
var BRANK=['E','D','C','B','A','A+','S','S+','SS'];
function bossWords(b){return b.name.replace(/^The /,'').replace(/,/g,'').replace(/ the /i,' ').split(' ');}
function bossFont(b){var n=Math.max.apply(null,bossWords(b).map(function(x){return x.length;}));return Math.max(19,Math.min(36,Math.floor(165/(n*.6))));}
function bossTitle(b){var w=bossWords(b);return w.map(function(x,k){return k===w.length-1?'<em>'+esc(x)+'</em>':esc(x);}).join('<br>');}
function towerAnim(){var bc=$('#beacon');if(!bc)return;var x=bc.dataset.x,y=bc.dataset.y;requestAnimationFrame(function(){requestAnimationFrame(function(){bc.style.transform='translate('+x+'px,'+y+'px)';});});}
function dungeonView(){if(ui.arena!=null)return arenaView(ui.arena);
  var baseOrd=realmOrder(false),next=-1,done=Math.min(9,baseDone()),from=typeof state.lightShown==='number'?state.lightShown:done;state.lightShown=done;
  baseOrd.some(function(i){if(!bDead(i)&&bUnlocked(i)){next=i;return true;}return false;});
  var tw='<section class="towercard"><div class="tower" id="tower">'+DUNGEON.tower({done:done,from:from})+'</div><div class="tinfo"><div><span class="cap">Your climb</span><div class="disp" style="font-size:28px;line-height:1.05;white-space:nowrap">Floor '+done+' <span class="muted" style="font-size:16px">of 9</span></div></div><div style="text-align:right"><span class="cap">'+(next<0?'Summit reached':'Next boss')+'</span><div style="font-weight:700">'+(next<0?'All bosses defeated':esc(bossWords(BOSS.BOSSES[next]).join(' ')))+'</div></div></div></section>';
  var pw=Math.round(BOSS.power(heroObj().stats));
  function lcard(i){return '';}
  function bcard(i,isNext){var b=BOSS.BOSSES[i],dead=bDead(i),hint=BOSS.canFightHint(winFor(i)),fm=bform(b);
    return '<article class="bcard'+(isNext?' next':'')+(dead?' dead':'')+(b.beyond?' echo':'')+(b.tier==='minor'?' minor':'')+'" style="--acc:'+bacc(i)+'"><div class="bc-art">'+bart(i)+'</div><div class="bc-txt"><span class="bc-k">'+bkind(b)+' '+pad(bnum(i))+' · Lv '+b.recLevel+(fm?' · '+fm:'')+'</span><h3 class="bc-t" style="font-size:'+bossFont(b)+'px">'+bossTitle(b)+'</h3>'+
      '<div class="bc-meta"><b>'+brankTxt(i)+'</b><span style="color:'+(dead?'var(--good)':hint.color)+'">'+(dead?'Cleared':hint.label)+'</span></div><p class="bc-p">'+esc(b.lore)+'</p>'+
      '<button class="bc-go" data-act="enter" data-id="'+i+'">'+(dead?'Revisit':'Enter dungeon')+'</button></div>'+(isNext?'<span class="bc-flag">Next</span>':'')+'</article>';}
  function bossList(beyond,key){var ord=realmOrder(beyond),av=[],cl=[],lk=0;
    ord.forEach(function(i){if(bDead(i))cl.push(i);else if(bUnlocked(i))av.push(i);else lk++;});
    var open=!!(ui.open&&ui.open[key]),h='<div class="sech"><span class="cap">'+(beyond?'Beyond the door · levels 100 to '+BOSS.MAX_LEVEL:'Choose your dungeon')+'</span><span class="small muted num">'+cl.length+' / '+ord.length+' cleared</span></div>';
    h+='<div class="stack">'+av.map(function(i,k){return bcard(i,k===0);}).join('')+'</div>';
    if(lk)h+='<p class="small muted" style="margin:10px 2px">'+lk+' more '+(lk===1?'boss waits':'bosses wait')+' ahead. Each one stays hidden until the boss before it falls.</p>';
    if(cl.length)h+='<div class="card trophyc" style="margin-top:10px"><button class="trhd" data-act="fold" data-id="'+key+'" aria-expanded="'+open+'"><span class="cap">Cleared bosses</span><span class="small muted num">'+cl.length+'</span><span class="trch'+(open?' up':'')+'" aria-hidden="true">\u25BE</span></button>'+(open?'<div class="stack" style="margin-top:10px">'+cl.slice().reverse().map(function(i){return bcard(i,false);}).join('')+'</div>':'')+'</div>';
    return h;}
  var beyond=state.doorOpen?'<div style="margin-top:18px"></div><p class="small muted" style="margin:0 2px 8px">Echoes of the nine, stronger and wearing new masks. Their gear and levels go past 99.</p>'+bossList(true,'clearedB'):'';
  var bcs=state.bossChests.length?'<div class="card" style="margin-top:12px"><span class="cap">Boss chests ('+state.bossChests.length+')</span>'+state.bossChests.map(function(c){return '<div class="row sp" style="margin-top:8px"><div><b>'+bcName(c.kind)+'</b> '+infoBtn('ch-b'+c.id)+'<div class="small muted">'+bcDesc(c)+'</div></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div>'+oddsBox('ch-b'+c.id,chestTier(c).mods,chestTier(c).n+(chestTier(c).n===1?' item.':' items.')+(c.m?' Plus the boss\'s mythic item.':''),'')}).join('')+'</div>':'';
  return tw+bcs+doorCard()+trophyShelf()+'<p class="small muted" style="margin:10px 2px 4px">Your power <b class="num">'+pw+'</b> · Level '+lvl()+'. Any unlocked dungeon is open to you. A loss costs nothing, and the first win of each boss gives a chest. '+infoBtn('bchest')+'</p>'+infoNote('bchest',bchestInfo())+bossList(false,'clearedA')+beyond;}
function arenaView(i){var b=BOSS.BOSSES[i],acc=bacc(i),dead=state.bossesDefeated.indexOf(i)>=0,wc=winFor(i),hint=BOSS.canFightHint(wc),m=MYTHIC.forBoss(i),k=b.key||BKEY[i]||bossWords(b).slice(0,2).join(' ').toUpperCase(),rw=b.reward||{};
  var size=Math.min(88,Math.round(400/k.length*1.1));
  return '<div class="row sp" style="margin-bottom:10px"><button class="btn sm" data-act="arena-back">‹ Tower</button><span class="cap">'+bkind(b)+' '+bnum(i)+' of '+realmOrder(!!b.beyond).length+' · '+brankTxt(i)+'</span></div>'+
   '<div class="arena" id="arena" style="--acc:'+acc+'"><canvas id="arena-bg" aria-hidden="true"></canvas><div class="a-fog"></div>'+
   '<div class="a-top"><span>'+bkind(b)+' '+pad(bnum(i))+'</span><span>System: online</span></div><div class="a-key" style="font-size:'+size+'px" aria-hidden="true">'+esc(k)+'</div>'+
   '<div class="a-boss">'+bart(i)+'</div><div class="a-hero" style="'+heroVarsStyle()+'">'+heroSvg()+'</div><div class="a-shadow"></div>'+
   '<div class="a-name"><b>'+esc(b.name)+'</b><i>'+esc(b.title)+'</i></div>'+
   '<div class="a-act"><button class="btn pri fightbtn" data-act="fight" data-id="'+i+'">'+(dead?'Fight again':'Fight')+'</button></div></div>'+
   '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">Loadout</span><button class="small" data-act="go" data-id="shop" style="background:none;border:0;color:var(--accent-text);font:inherit;cursor:pointer">Shop</button></div><div class="chips" style="margin-top:8px">'+Object.keys(POTS).map(function(k){var off=k==='heal'?ui.noHeal:ui.noPower,has=state.potions[k]>0;return '<button class="chip'+(has&&!off?' on':'')+'" data-act="lo-'+k+'"'+(has?'':' disabled')+' aria-pressed="'+(has&&!off)+'">'+POTS[k].name+' ×'+state.potions[k]+'</button>';}).join('')+'</div><p class="small muted" style="margin:8px 0 0">Potions you bring are used automatically in the fight.</p></div>'+
   '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">'+bkind(b)+' '+bnum(i)+' · recommended Lv '+b.recLevel+'</span><b style="color:'+(dead?'var(--good)':hint.color)+'">'+(dead?'Cleared':hint.label)+'</b></div>'+
   '<p style="margin:8px 0">'+esc(b.lore)+'</p>'+(BOSS.pressure(lvl(),b)<1?'<div class="small" style="margin:6px 0;color:var(--bad,#e5484d)"><b>Level pressure</b> <span class="muted">You are '+(b.recLevel-lvl())+' levels under this boss. Your attack, defence and health are cut to '+Math.round(BOSS.pressure(lvl(),b)*100)+'%.</span></div>':'')+b.mechanics.map(function(x){return '<div class="small" style="margin:4px 0"><b>'+esc(x.name)+'</b> <span class="muted">'+esc(x.desc)+'</span></div>';}).join('')+(b.duo?'<div class="small" style="margin:4px 0"><b>'+esc(b.duo.name)+'</b> <span class="muted">Fights at its side and hits you every round. Strike it first.</span></div>':'')+(b.phases&&b.phases.length?'<div class="small" style="margin:4px 0"><b>'+(b.phases.length+1)+' phases</b> <span class="muted">It changes form as its health drops, and gets more dangerous.</span></div>':'')+
   '<div class="small muted num" style="margin-top:8px">First win: '+fxs(rw.xp||0)+' XP · '+(rw.gold||0)+' gold · '+bcName(bossChestKind(b)).toLowerCase()+'</div>'+
   (m?'<div class="small" style="margin-top:6px;color:'+MYTHIC_COLOR+'">Drops mythic: '+esc(m.name)+'</div>':'')+'</div>';}

function heroView(){var L=lvl(),g=gearMap(),st=heroStats(),ci=FEAT.chestStatus(state,monday(),today()),lastM=FEAT.addDays(monday(),-7),cl=FEAT.chestStatus(state,lastM,today());
  function eqCard(sl){var it=g[sl];return it?'<div class="slotbtn has" style="--rc:'+rc(it.rarity)+'"><span class="s"><span>'+SLOTNAME[sl]+' · <b class="rl">'+rlabel(it.rarity)+'</b></span>'+favBtn(state.equipped[sl],'e:'+sl)+'</span><span class="n">'+esc(it.name)+'</span><span class="ilv">ilvl '+(it.ilvl||'?')+'</span><span class="small muted">'+SK.filter(function(k){return it.stats[k];}).map(function(k){return SKL[k]+' '+fmtS(k,it.stats[k]).replace('+','');}).join(' · ')+'</span><span class="small muted"><b>'+(it.perks||[]).length+((it.perks||[]).length===1?' perk':' perks')+'</b></span>'+(it.perks||[]).map(function(p){return '<span class="small muted pk">• '+esc(p.name)+' '+fmtP(p.stat,p.value)+'</span>';}).join('')+'<button class="btn sm ghost" data-act="unequip" data-id="'+sl+'" style="justify-self:start;margin-top:4px">Unequip</button>'+betterBtn(sl)+upHtml(state.equipped[sl],'e:'+sl)+'</div>':'<div class="slotbtn"><span class="s">'+SLOTNAME[sl]+'</span><span class="n muted">Empty</span>'+betterBtn(sl)+'</div>';}
  function paperdoll(){return pdHtml(g);}
  var bagAll=state.inventory.length,bagSl=ui.bagF?(SLOTNAME[ui.bagF]?ui.bagF:null):(ui.eqSel&&SLOTNAME[ui.eqSel]?ui.eqSel:null),bagCnt={};state.inventory.forEach(function(r){var k=slotOf(r);bagCnt[k]=(bagCnt[k]||0)+1;});
  var bag=state.inventory.slice().sort(function(a,b){return SLOTS.indexOf(slotOf(a))-SLOTS.indexOf(slotOf(b))||LOOT.itemScore(resolveItem(b,L))-LOOT.itemScore(resolveItem(a,L));});
  if(bagSl)bag=bag.filter(function(r){return slotOf(r)===bagSl;});
  var pr=BOSS.progress(state.xp,lvlCap()),gs=0,SLI={weapon:'sword',helm:'helm',chest:'armor',legs:'legs',boots:'boots',trinket:'gem'};
  SLOTS.forEach(function(sl){if(g[sl])gs+=LOOT.itemScore(g[sl]);});gs=Math.round(gs);
  var tiles=SLOTS.map(function(sl){var it=g[sl];return '<button class="tile'+(it?' has':'')+'" data-act="gear-jump"'+(it?' style="--rc:'+rc(it.rarity)+'"':'')+' aria-label="'+SLOTNAME[sl]+': '+(it?esc(it.name):'empty')+'">'+ic(SLI[sl]||'gem')+'</button>';}).join('');
  var attrs=STATS.map(function(x){return '<div class="hrow"><span><i class="dot" style="--c:var(--'+x[0]+')"></i>'+x[1]+'</span><b class="num">'+skillLv(x[0])+'</b></div>';}).join('');
  var comb=SK.map(function(k){return '<div class="hrow"><span>'+SKL[k]+'</span><b class="num">'+(k==='spd'?spdP(st[k]):k==='crit'||k==='luck'?st[k].toFixed(1)+'%':fmtN(st[k]))+'</b></div>';}).join('');
  return '<div class="stage3d hero3d" id="viewer3d" style="'+heroVarsStyle()+'"><div class="fb"><div class="fbh">'+heroSvg()+'</div></div>'+
   '<div class="hp hp-id"><div class="hname">'+esc(state.name)+'</div><div class="row" style="gap:6px"><span class="pill">Lv '+L+'</span><span class="small">'+heroTitle()+'</span></div><div class="hxp"><i style="width:'+pr.pct+'%"></i></div><div class="small num hxpt">'+fxs(pr.into)+' / '+(pr.need?fxs(pr.need):'max')+' XP</div></div>'+
   '<span class="gold num hgold" aria-label="'+state.gold+' gold, '+state.shards+' basic, '+state.shards2+' refined and '+state.shards3+' perfect shards"><i class="coin"></i>'+state.gold+' <span style="opacity:.5">·</span> '+[0,1,2].map(function(n){return '<span class="hsh t'+n+'" title="'+TIERN[n]+'"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="'+ICONS.gem+'"/></svg>'+state[TIERK[n]]+'</span>';}).join('')+'</span>'+
   '<div class="hp hp-l"><div class="hh2">Attributes</div>'+attrs+'<div class="hh2" style="margin-top:8px">Combat</div>'+comb+'</div>'+
   '<div class="hp hp-r"><div class="hh2">Gear level</div><div class="glv num">'+gs+'</div><div class="tiles">'+tiles+'</div></div>'+
   '<button class="hshop" data-act="go" data-id="shop">'+ic('gem')+'Shop</button><button class="hadj" data-act="gear-jump">Adjust gear'+ic('chev')+'</button></div>'+
   '<div class="row v3ctl" id="v3ctl" hidden><button class="btn sm" data-act="v-reset">Reset view</button><button class="btn sm" data-act="v-rot" id="v-rot" aria-pressed="'+ui.vRot+'">Auto-rotate</button></div>'+
   skillInfo()+forgeCard()+'<div class="sech" id="gear-sec"><span class="cap">Equipment</span></div>'+paperdoll()+'<div class="pd-d">'+(ui.eqSel?eqCard(ui.eqSel):'<p class="small muted" style="margin:0">Tap a slot to see the item, its stats and perks.</p>')+'</div>'+
   '<div class="sech" id="bag-sec"><span class="cap">Bag ('+(bagSl?bag.length+' '+SLOTNAME[bagSl].toLowerCase()+' of '+bagAll:bag.length)+'/'+MAXBAG+')</span>'+(junkList().length?'<button class="btn sm'+(ui.junk?' pri':'')+'" data-act="sell-junk">'+(ui.junk?'Tap again: sell '+junkList().length+' for '+junkList().reduce(function(a,r){return a+salvageValue(r);},0)+'g':'Sell common and uncommon')+'</button>':'')+'</div>'+(bagAll?'<div class="bagf">'+[['all','All',bagAll]].concat(SLOTS.filter(function(k){return bagCnt[k];}).map(function(k){return [k,SLOTNAME[k],bagCnt[k]];})).map(function(c){var on=(c[0]==='all'&&!bagSl)||c[0]===bagSl;return '<button class="chip'+(on?' on':'')+'" data-act="bagf" data-id="'+c[0]+'" aria-pressed="'+on+'">'+c[1]+' <b>'+c[2]+'</b></button>';}).join('')+'</div>':'')+(bag.length?(function(cs){return bagSl?gearRow(bagSl,cs):'<div class="stack">'+cs.join('')+'</div>';})(bag.map(function(r){var id=itemId(r);return itemHtml(r,{vs:true,actions:upHtml(r,id)+'<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="equip" data-id="'+id+'">Equip</button>'+favBtn(r,id)+(r.mythic?'<span class="small muted">Mythic items cannot be sold</span>':r.fav?'<span class="small muted">Favourite: not sold</span>':'<button class="btn sm" data-act="salvage" data-id="'+id+'">Sell +'+salvageValue(r)+'g</button>')+'</div>'});})):'<div class="empty"><p>'+(bagSl&&bagAll?'No spare '+SLOTNAME[bagSl].toLowerCase()+' in your bag.':'The bag is empty. Complete your weekly goals and perfect dailies to earn a chest, or defeat a boss.')+'</p></div>');}
var HERO_TITLES=['Novice','Early Riser','Deadline Dasher','Focus Keeper','Zone Breaker','Finisher','Kind Voice','Rested Warrior','Free Spirit','The Becoming']; /* one per boss defeated, 0 to 9 */
var TROPHY=[{name:'The Snooze Button, still ringing',q:'It never saw you coming.'},{name:'Procrastination Drake, a head of ash',q:'Dealt with. Today, not tomorrow.'},{name:'Doomscroll Hydra, one screen dark',q:'Every feed ends somewhere.'},{name:'Comfort Zone Golem, cracked stone',q:'You walked right out the door.'},{name:'Perfectionism Wraith, a good-enough mask',q:'Done beats perfect.'},{name:'Inner Critic, finally quiet',q:'Said something kind for once.'},{name:'Burnout Behemoth, resting at last',q:'Rest was part of the climb.'},{name:'Sunk-Cost Leviathan, anchor cut loose',q:'Letting go was the heaviest lift.'},{name:'Mediocrity, the Old Self',q:'Every version of you that kept going.'}];
function trophyMedal(i,got,big){var svg=BOSSART.draw(i).replace(/viewBox="[^"]*"/,'viewBox="45 5 210 210"').replace(/<svg /,'<svg width="100%" height="100%" ');
  return '<div class="tmedal'+(got?'':' lock')+(big?' big':'')+'" style="--acc:'+BOSSART.ACC[i]+'">'+(got?svg:'<span>?</span>')+'</div>';}
/* The key: one piece per boss. All nine open the door beyond level 99. */
function keySvg(){var n=baseDone(),full=n>=9,W=40,x0=12,i,parts='',
  sil='<circle cx="56" cy="60" r="27"/><circle cx="56" cy="32" r="19"/><circle cx="56" cy="88" r="19"/><circle cx="28" cy="60" r="19"/><circle cx="84" cy="60" r="19"/>'+
   '<rect x="96" y="42" width="12" height="36" rx="3"/><rect x="118" y="47" width="8" height="26" rx="2"/><rect x="84" y="54" width="272" height="12" rx="2"/>'+
   '<polygon points="168,60 188,40 208,60 188,80"/><polygon points="228,60 240,48 252,60 240,72"/>'+
   '<rect x="286" y="64" width="14" height="32" rx="2"/><rect x="308" y="64" width="14" height="20" rx="2"/><rect x="330" y="64" width="14" height="38" rx="2"/><polygon points="350,52 376,60 350,68"/>',
  holes='<circle cx="56" cy="60" r="13" fill="#000"/><circle cx="188" cy="60" r="6" fill="#000"/><circle cx="240" cy="60" r="3" fill="#000"/><circle cx="293" cy="86" r="3" fill="#000"/><circle cx="337" cy="90" r="3" fill="#000"/>',
  eng='<path d="M56 36v-6M56 84v6M32 60h-6M80 60h6M112 60h170M196 60h28M259 60h22" stroke="rgba(0,0,0,.32)" stroke-width="1.4" fill="none"/>';
  var defs='<defs><mask id="khole"><rect width="380" height="120" fill="#fff"/>'+holes+'</mask><linearGradient id="ksh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>';
  for(i=0;i<9;i++)defs+='<clipPath id="kc'+i+'"><rect x="'+(x0+i*W)+'" y="0" width="'+W+'" height="120"/></clipPath>';defs+='</defs>';
  for(i=0;i<9;i++){var got=state.bossesDefeated.indexOf(i)>=0;
    parts+='<g clip-path="url(#kc'+i+')"><g mask="url(#khole)"><g fill="'+(got?BOSSART.ACC[i]:'rgba(128,128,128,.22)')+'" stroke="'+(got?'rgba(255,255,255,.7)':'rgba(128,128,128,.55)')+'" stroke-width="1.5"'+(got?'':' stroke-dasharray="4 3"')+'>'+sil+'</g>'+(got?'<g fill="url(#ksh)">'+sil+'</g>'+eng:'')+'</g></g>';}
  if(full)parts+='<circle cx="56" cy="60" r="7" class="kgem"/><path d="M56 53l5 7-5 7-5-7z" fill="#fff" opacity=".85"/>';
  return '<svg viewBox="0 0 380 120" class="keysvg'+(full?' full':'')+'" role="img" aria-label="Key: '+n+' of 9 pieces">'+defs+parts+'</svg>';}
function doorCard(){var n=baseDone(),full=n>=9;
  return '<section class="card doorc"><div class="row sp"><span class="cap">The door beyond '+infoBtn('door')+'</span><span class="small muted num">Key '+n+'/9</span></div>'+keySvg()+
   (full?(state.doorOpen?'<p class="small" style="margin:8px 0">The door stands open. Something waits beyond level 99.</p><button class="btn pri" data-act="door">Step through</button>':'<p class="small" style="margin:8px 0">The key is whole. Turn it in the lock.</p><button class="btn pri" data-act="door">Assemble and open the door</button>'):'<p class="small muted" style="margin:8px 0 0">Every boss you defeat leaves a piece of the key.</p>')+
   infoNote('door','Each of the nine bosses drops one piece of a key the first time you defeat it. With all nine, the key opens a door that leads beyond level 99. Until it is open, XP stops at level 99. The pieces add no stats.')+'</section>';}
function trophyShelf(){var n=state.trophies.length,cells=BOSS.BOSSES.slice(0,9).map(function(b,i){var got=state.trophies.some(function(t){return t.boss===i;});
  return '<button class="tcell" data-act="trophy" data-id="'+i+'"'+(got?'':' disabled')+' aria-label="'+(got?esc(b.name)+' trophy':'Locked trophy')+'">'+trophyMedal(i,got)+'<span class="small'+(got?'':' muted')+'">'+(got?esc(b.name.replace(/^The /,'').split(/[ ,]/).slice(0,2).join(' ')):'Locked')+'</span></button>';}).join('');
  var open=!!(ui.open&&ui.open.trophies);
  return '<div class="card trophyc" style="margin-top:12px"><button class="trhd" data-act="fold" data-id="trophies" aria-expanded="'+open+'"><span class="cap">Trophy shelf</span><span class="small muted num">'+n+'/9</span><span class="trch'+(open?' up':'')+'" aria-hidden="true">\u25BE</span></button>'+(open?'<div class="tshelf" style="margin-top:10px">'+cells+'</div>':'')+'</div>';}
function heroTitle(){return HERO_TITLES[Math.min(9,baseDone())];}
function skillPct(xp){var L=BOSS.skillLevelFor(xp,lvlCap()),lo=0,hi=0,i;
  /* find xp range of the current skill level by scanning the main curve at half XP */
  var a=BOSS.cumXp(L)/2,b=BOSS.cumXp(Math.min(lvlCap(),L+1))/2;if(L>=lvlCap()||b<=a)return 100;return Math.max(0,Math.min(100,(xp-a)/(b-a)*100));}


/* ---------- projects ---------- */
var PJST={idea:'Idea',active:'Active',paused:'On hold',done:'Done'};
function pjById(id){return (state.projects||[]).filter(function(p){return p.id===id;})[0];}
function pjProg(p){var n=p.tasks.length,d=p.tasks.filter(function(t){return t.done;}).length;return {n:n,d:d,open:n-d,pct:n?Math.round(100*d/n):0};}
function pjDue(d,done){if(!d)return '';var over=!done&&d<today();return '<span'+(over?' class="late"':'')+'>'+(over?'Overdue \u00b7 ':'Due ')+dayLabel(d)+'</span>';}
function pjNext(p){var o=p.tasks.filter(function(t){return !t.done;});return o.filter(function(t){return t.st==='doing';})[0]||o[0]||null;}
function pjLog(p,txt){p.ups=(p.ups||[]).concat([{ts:Date.now(),st:'',txt:txt}]).slice(-40);}
function pjFinish(id){var p=pjById(id);if(!p||p.status==='done')return;var o=pjProg(p).open;if(o>0){toast(o+' open '+(o===1?'task':'tasks')+' left. Finish or remove '+(o===1?'it':'them')+' first');return;}
  p.status='done';p.doneAt=Date.now();p.awarded=unit({kind:'main',effort:p.effort});p.goldAwarded=goldFor(p.awarded);state.gold+=p.goldAwarded;pjLog(p,'Project finished');
  award([p.stat],p.awarded,'Project complete: '+p.title);actAdd('quest','p'+p.id,p.title,p.awarded,p.stat);commit();}
function pjReopen(p,st){if(p.status!=='done')return;award([p.stat],-p.awarded,'Reopened: '+p.title);state.gold=Math.max(0,state.gold-(p.goldAwarded||0));p.goldAwarded=0;p.awarded=0;p.doneAt=0;actRemove('p'+p.id);p.status=st;pjLog(p,'Reopened as '+PJST[st]);commit();}
function projectsView(){var p=ui.projId?pjById(ui.projId):null;return p?pjDetail(p):pjList();}
function pjCard(p){var g=pjProg(p),nx=pjNext(p),lu=p.ups&&p.ups.length?p.ups[p.ups.length-1]:null;
  return '<button class="card pjc" data-act="pj-open" data-id="'+p.id+'"><div class="row sp"><b class="pjn">'+esc(p.title)+'</b><span class="stp s-'+(p.status==='active'?'doing':p.status==='paused'?'wait':'todo')+'">'+PJST[p.status]+'</span></div>'+
   '<div class="bar" style="margin:8px 0 6px"><i style="width:'+g.pct+'%"></i></div><div class="small muted num">'+(g.n?g.d+' of '+g.n+' tasks':'No tasks yet')+(p.due?' \u00b7 '+pjDue(p.due,p.status==='done'):'')+'</div>'+
   (p.status!=='done'&&nx?'<div class="small" style="margin-top:4px">Next: '+esc(nx.title)+'</div>':'')+(lu&&lu.txt&&p.status!=='done'?'<div class="small muted pjl">'+esc(lu.txt)+' \u00b7 '+fmtWhen(lu.ts)+'</div>':'')+'</button>';}
function pjList(){var l=state.projects,act=l.filter(function(p){return p.status!=='done';}),dn=l.filter(function(p){return p.status==='done';});
  var form='<form class="card" data-form="pjnew"><span class="cap">New project</span>'+
   '<label class="f"><span class="small muted">Name</span><input type="text" name="title" maxlength="80" required autocomplete="off" placeholder="e.g. Launch my channel" id="pj-title"></label>'+
   '<label class="f"><span class="small muted">What does done look like?</span><textarea name="goal" rows="3" maxlength="600" placeholder="The outcome you want and why it matters"></textarea></label>'+
   '<div class="row" style="gap:10px"><label class="f" style="flex:1"><span class="small muted">Due date (optional)</span><input type="date" name="due"></label>'+
   '<label class="f" style="flex:1"><span class="small muted">Trains skill</span><select name="stat">'+STATS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select></label></div>'+
   '<label class="f"><span class="small muted">Reward when finished</span><select name="effort">'+EFFORT.map(function(e){return '<option value="'+e[0]+'"'+(e[0]===3?' selected':'')+'>'+e[1]+'</option>';}).join('')+'</select></label>'+
   '<div class="row" style="gap:8px;margin-top:6px"><button class="btn pri" type="submit" style="flex:1">Create project</button><button class="btn ghost" type="button" data-act="pj-new">Cancel</button></div></form>';
  return backBar('Projects')+(ui.pjNew?form:'<button class="btn pri full" data-act="pj-new">+ New project</button>')+
   (act.length?'<div class="stack" style="margin-top:12px">'+act.map(pjCard).join('')+'</div>':(!ui.pjNew?'<div class="empty"><p>Projects are big goals with many parts. Add tasks, steps and status updates, and track them to the finish.</p></div>':''))+
   (dn.length?'<div class="sech" style="margin-top:20px"><span class="cap">Finished</span><button class="small linkb" data-act="pj-showdone">'+(ui.pjDone?'Hide':'Show '+dn.length)+'</button></div>'+(ui.pjDone?'<div class="stack">'+dn.map(pjCard).join('')+'</div>':''):'');}
function pjTask(p,t){var open=ui.pjOpen===t.id,n=(t.subs||[]).length,sd=(t.subs||[]).filter(function(u){return u.done;}).length,lu=t.ups&&t.ups.length?t.ups[t.ups.length-1]:null,
  subs=(t.subs||[]).map(function(u){return '<li class="sub tsub'+(u.done?' done':'')+'"><label><input type="checkbox" data-act="psub" data-pid="'+p.id+'" data-tid="'+t.id+'" data-sid="'+u.id+'"'+(u.done?' checked':'')+'><span>'+esc(u.title)+'</span></label><button class="x" data-act="psub-del" data-pid="'+p.id+'" data-tid="'+t.id+'" data-sid="'+u.id+'" aria-label="Remove step">\u00d7</button></li>';}).join('');
  return '<li class="todo'+(t.done?' done':'')+'"><button class="check" data-act="pj-tt" data-pid="'+p.id+'" data-tid="'+t.id+'" aria-pressed="'+t.done+'" aria-label="Mark done: '+esc(t.title)+'">'+ic('check')+'</button><div class="tt"><div class="qt">'+esc(t.title)+'</div>'+
   '<div class="qm">'+(t.st&&!t.done?stPill(t)+' ':'')+(t.due?pjDue(t.due,t.done)+' ':'')+(n?'<span class="stc2">'+sd+'/'+n+' steps</span>':'')+'</div>'+(lu&&lu.txt&&!t.done?'<div class="small muted stl">'+esc(lu.txt)+' <span>\u00b7 '+fmtWhen(lu.ts)+'</span></div>':'')+
   (subs?'<ul class="tsubs">'+subs+'</ul>':'')+(open?'<form class="row tsf" data-form="pjsub" data-pid="'+p.id+'" data-tid="'+t.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Add a step" aria-label="Add a step" id="pjsub-in"><button class="btn sm" type="submit">Add</button></form>':'')+'<div class="pja"><button class="linkb" data-act="status" data-pid="'+p.id+'" data-tid="'+t.id+'" data-id="">Update status</button><button class="linkb" data-act="pj-sub" data-pid="'+p.id+'" data-tid="'+t.id+'" aria-expanded="'+open+'">+ Step</button><button class="linkb" data-act="pj-td" data-pid="'+p.id+'" data-tid="'+t.id+'">Delete</button></div></div></li>';}
function pjDetail(p){var g=pjProg(p),done=p.status==='done',tasks=p.tasks.filter(function(t){return !t.done;}).concat(p.tasks.filter(function(t){return t.done;})),
  chips='<div class="chips">'+Object.keys(PJST).map(function(k){return '<button class="chip" data-act="pj-st" data-id="'+p.id+'" data-v="'+k+'" aria-pressed="'+(p.status===k)+'">'+PJST[k]+'</button>';}).join('')+'</div>',
  det=ui.pjDet?'<div class="pjd"><label class="f"><span class="small muted">Name</span><input type="text" data-pf="title" data-id="'+p.id+'" maxlength="80" value="'+esc(p.title)+'"></label>'+
   '<label class="f"><span class="small muted">What does done look like?</span><textarea data-pf="goal" data-id="'+p.id+'" rows="3" maxlength="600">'+esc(p.goal)+'</textarea></label>'+
   '<div class="row" style="gap:10px"><label class="f" style="flex:1"><span class="small muted">Due date</span><input type="date" data-pf="due" data-id="'+p.id+'" value="'+p.due+'"></label>'+
   '<label class="f" style="flex:1"><span class="small muted">Trains skill</span><select data-pf="stat" data-id="'+p.id+'"'+(done?' disabled':'')+'>'+STATS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===p.stat?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select></label></div>'+
   '<label class="f"><span class="small muted">Reward when finished</span><select data-pf="effort" data-id="'+p.id+'"'+(done?' disabled':'')+'>'+EFFORT.map(function(e){return '<option value="'+e[0]+'"'+(e[0]===p.effort?' selected':'')+'>'+e[1]+'</option>';}).join('')+'</select></label></div>':'',
  tl=(p.ups||[]).slice().reverse().map(function(u){return '<li><div class="small muted">'+fmtWhen(u.ts)+'</div><div>'+esc(u.txt)+'</div></li>';}).join('');
  return '<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="pj-back">\u2039 Projects</button></div>'+
   '<div class="card"><div class="disp" style="font-size:24px;overflow-wrap:anywhere">'+esc(p.title)+'</div>'+(p.goal?'<p class="small muted" style="margin:6px 0 0;white-space:pre-wrap">'+esc(p.goal)+'</p>':'')+
   '<div style="margin-top:12px">'+chips+'</div><div class="bar" style="margin:12px 0 6px"><i style="width:'+g.pct+'%"></i></div>'+
   '<div class="row sp small muted num"><span>'+(g.n?g.d+' of '+g.n+' tasks done':'No tasks yet')+'</span><span>'+(p.due?pjDue(p.due,done):'')+'</span></div>'+
   (done?'<p class="small" style="margin:10px 0 0">Finished '+dayLabel(new Date(p.doneAt).toISOString().slice(0,10))+' \u00b7 +'+fxs(p.awarded)+' XP</p>':'<button class="btn pri full" data-act="pj-finish" data-id="'+p.id+'" style="margin-top:12px"'+(g.n&&!g.open?'':' disabled')+'>'+(g.open?'Finish project (open tasks: '+g.open+')':g.n?'Finish project +'+fxs(unit({kind:'main',effort:p.effort}))+' XP':'Add tasks to finish')+'</button>')+
   '<button class="small linkb" data-act="pj-det" style="margin-top:10px">'+(ui.pjDet?'Hide details':'Edit details')+'</button>'+det+'</div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Tasks</span>'+
   '<form class="row" data-form="pjtask" data-pid="'+p.id+'" style="margin:10px 0 4px;gap:6px"><input type="text" name="title" maxlength="120" autocomplete="off" placeholder="Add a task" aria-label="Add a task" id="pjt-in" style="flex:1;min-width:0"><input type="date" name="due" aria-label="Due date" style="width:128px"><button class="btn" type="submit">Add</button></form>'+
   (tasks.length?'<ul class="todos">'+tasks.map(function(t){return pjTask(p,t);}).join('')+'</ul>':'<p class="small muted" style="margin:8px 0 0">Break the project into tasks. Tap the pencil on a task to log its status, and + to add steps.</p>')+'</div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Updates</span><form data-form="pjup" data-pid="'+p.id+'" style="margin-top:8px"><textarea name="txt" rows="2" maxlength="400" placeholder="Post an update. What changed, what is next?" style="width:100%"></textarea><button class="btn full" type="submit" style="margin-top:6px">Post update</button></form>'+
   (tl?'<ul class="stt" style="max-height:none;margin-top:12px">'+tl+'</ul>':'<p class="small muted" style="margin:10px 0 0">No updates yet.</p>')+'</div>'+
   '<div style="margin-top:14px">'+(ui.pjDel===p.id?'<div class="row" style="padding:6px 2px"><span class="small muted">Delete this project and its tasks?</span><button class="btn sm dng" data-act="pj-del" data-id="'+p.id+'">Delete</button><button class="btn sm" data-act="pj-delask" data-id="">Keep</button></div>':'<button class="btn sm ghost" data-act="pj-delask" data-id="'+p.id+'">Delete project</button>')+'</div>';}
function moreView(){return '<div class="top"><h1>More</h1></div>'+menuList();}
function backBar(t){return '<div class="row" style="margin-bottom:14px"><button class="btn sm" data-act="go" data-id="">‹ Back</button><h2 class="disp" style="font-size:26px">'+t+'</h2></div>';}

/* ---------- weekly log: every completed habit, goal, quest, task and event, plus the journal ---------- */
var ACTK={habit:'Daily',goal:'Goal',quest:'Quest',task:'Task',event:'Event'},ACTN={habit:'daily habit',goal:'longer goal',quest:'quest',task:'task',event:'event'};
function actLbl(e){return e.k==='goal'&&e.c?({weekly:'Weekly',monthly:'Monthly',yearly:'Yearly'}[e.c]||'Goal'):ACTK[e.k];}
function actAdd(kind,key,title,xp,stat,c){if(!Array.isArray(state.activity))state.activity=[];state.activity.push({d:today(),t:Date.now(),k:kind,key:key,title:String(title||'').slice(0,120),xp:Math.max(0,Math.round(+xp||0)),m:BOSS.xm(lvl()),st:stat||'',c:c||''});if(state.activity.length>6000)state.activity.splice(0,state.activity.length-6000);}
function actRemove(key){var a=state.activity||[],i;for(i=a.length-1;i>=0;i--)if(a[i].key===key){a.splice(i,1);return;}}
function wlDays(mon){var o=[],i;for(i=0;i<7;i++)o.push(FEAT.addDays(mon,i));return o;}
function wlRange(mon){var a=new Date(mon+'T12:00:00'),b=new Date(FEAT.addDays(mon,6)+'T12:00:00'),f=function(d,y){return d.toLocaleDateString(undefined,{day:'numeric',month:'short'});};return f(a)+' to '+f(b)+', '+b.getFullYear();}
function wlData(mon){var days=wlDays(mon),acts=(state.activity||[]).filter(function(e){return days.indexOf(e.d)>=0;}),jr=(state.journal||[]).filter(function(e){return days.indexOf(e.date)>=0;}).sort(function(a,b){return a.t-b.t;}),
  by={habit:0,goal:0,quest:0,task:0,event:0},perDay={},sk={},xp=0,tags={},mood=0;
  acts.forEach(function(e){by[e.k]=(by[e.k]||0)+1;perDay[e.d]=(perDay[e.d]||0)+1;xp+=Math.round((e.xp||0)*(e.m||1));(e.st||'').split(',').filter(Boolean).forEach(function(s){sk[s]=(sk[s]||0)+1;});});
  jr.forEach(function(e){mood+=e.mood||3;(e.tags||[]).forEach(function(t){tags[t]=(tags[t]||0)+1;});});
  var best=null,bi;for(bi in perDay)if(!best||perDay[bi]>perDay[best])best=bi;
  var topSk=Object.keys(sk).sort(function(a,b){return sk[b]-sk[a];})[0],topTags=Object.keys(tags).sort(function(a,b){return tags[b]-tags[a];}).slice(0,4);
  return {mon:mon,days:days,acts:acts,jr:jr,by:by,perDay:perDay,total:acts.length,xp:xp,best:best,topSk:topSk,skN:topSk?sk[topSk]:0,active:Object.keys(perDay).length,avgMood:jr.length?mood/jr.length:0,topTags:topTags};}
function wlPoint(e){var t=String(e.text||'').replace(/\s+/g,' ').trim(),m=t.match(/^(.{20,160}?[.!?])(\s|$)/),p=m?m[1]:t.slice(0,140)+(t.length>140?'...':'');return p;}
function wlSummary(d){var L=[],dn=function(k){return new Date(k+'T12:00:00').toLocaleDateString(undefined,{weekday:'long'});},prev=wlData(FEAT.addDays(d.mon,-7));
  if(!d.total)L.push('Nothing was ticked off this week.');
  else{var parts=[];['habit','goal','quest','task','event'].forEach(function(k){if(d.by[k])parts.push(d.by[k]+' '+ACTN[k]+(d.by[k]===1?'':'s'));});
    L.push('You completed '+d.total+(d.total===1?' thing: ':' things: ')+parts.join(', ')+'.');
    L.push('You were active on '+d.active+' of 7 days. Busiest day: '+dn(d.best)+' ('+d.perDay[d.best]+').');
    if(d.topSk)L.push('Most trained skill: '+statName(d.topSk)+' ('+d.skN+').');
    L.push('XP earned: '+fmtN(d.xp)+'.');
    if(prev.total)L.push(d.total>prev.total?'That is '+(d.total-prev.total)+' more than the week before ('+prev.total+').':d.total<prev.total?'That is '+(prev.total-d.total)+' fewer than the week before ('+prev.total+').':'Same as the week before.');}
  return L;}
function wlWeeks(){var set={},cur=FEAT.mondayOf(today());set[cur]=1;(state.activity||[]).forEach(function(e){set[FEAT.mondayOf(e.d)]=1;});(state.journal||[]).forEach(function(e){set[FEAT.mondayOf(e.date)]=1;});return Object.keys(set).sort().reverse();}
function wlText(d){var out=['Week '+wlRange(d.mon)],dn=function(k){return new Date(k+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});};
  out.push('');wlSummary(d).forEach(function(l){out.push(l);});out.push('');
  d.days.forEach(function(k){var l=d.acts.filter(function(e){return e.d===k;});if(l.length){out.push(dn(k));l.forEach(function(e){out.push('- ['+actLbl(e)+'] '+e.title);});}});
  if(d.jr.length){out.push('');out.push('Journal ('+d.jr.length+' entries, average mood '+d.avgMood.toFixed(1)+'/5)');d.jr.forEach(function(e){out.push('- '+dn(e.date)+' (mood '+e.mood+'/5): '+String(e.text||'').replace(/\s+/g,' ').trim());});}
  return out.join('\n');}
function weeklogView(){var mon=ui.wl||FEAT.mondayOf(today()),d=wlData(mon),thisW=FEAT.mondayOf(today()),
  tile=function(n,l){return '<div class="wlt"><b class="num">'+n+'</b><span>'+l+'</span></div>';},
  sum=wlSummary(d).map(function(l){return '<li>'+esc(l)+'</li>';}).join('');
  var days=d.days.map(function(k){var l=d.acts.filter(function(e){return e.d===k;});if(!l.length)return '';
    return '<div class="card" style="margin-top:10px"><div class="row sp"><b>'+dayLabel(k,true)+'</b><span class="small muted num">'+l.length+' done</span></div><ul class="wll">'+l.map(function(e){return '<li><span class="wlk">'+actLbl(e)+'</span><span>'+esc(e.title)+'</span></li>';}).join('')+'</ul></div>';}).join('');
  var jr=d.jr.length?'<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">Journal</span><span class="small muted">'+d.jr.length+(d.jr.length===1?' entry':' entries')+' · mood '+d.avgMood.toFixed(1)+'/5</span></div>'+(d.topTags.length?'<p class="small muted" style="margin:6px 0 0">Themes: '+d.topTags.map(esc).join(', ')+'</p>':'')+
    '<div class="cap" style="margin-top:10px">Key points</div><ul class="wll">'+d.jr.map(function(e){return '<li><span class="wlk">'+new Date(e.date+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'})+'</span><span>'+esc(wlPoint(e))+'</span></li>';}).join('')+'</ul></div>':'<div class="card muted small" style="margin-top:12px">No journal entries this week.</div>';
  var weeks=wlWeeks().map(function(w){var x=wlData(w);return '<button class="wlw'+(w===mon?' on':'')+'" data-act="wlopen" data-id="'+w+'"><span>'+wlRange(w)+(w===thisW?' (this week)':'')+'</span><b class="num">'+x.total+' done'+(x.jr.length?' · '+x.jr.length+' journal':'')+'</b></button>';}).join('');
  return backBar('Weekly log')+'<div class="card"><div class="row sp"><button class="btn sm" data-act="wlweek" data-id="-7" aria-label="Previous week">‹</button><span class="cap" style="text-align:center">'+wlRange(mon)+(mon===thisW?'<br>this week':'')+'</span><button class="btn sm" data-act="wlweek" data-id="7" aria-label="Next week"'+(mon>=thisW?' disabled':'')+'>›</button></div>'+
   '<div class="wlts">'+tile(d.by.habit,'daily habits')+tile(d.by.goal,'weekly and longer goals')+tile(d.by.task+d.by.quest,'tasks and quests')+tile(d.by.event,'events')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Summary</span><ul class="wll" style="margin-top:6px">'+sum+'</ul><div class="row" style="margin-top:10px"><button class="btn sm" data-act="wlcopy">Copy this week</button><span class="small muted">Paste it into a chat with Claude for a deeper summary.</span></div></div>'+
   jr+(days?'<div class="sech"><span class="cap">Day by day</span></div>'+days:'')+
   '<div class="sech"><span class="cap">All weeks</span></div><div class="stack">'+weeks+'</div><p class="small muted" style="margin-top:10px">Goals are logged from the day this log was added. Earlier tasks and events were filled in from your checklist.</p>';}
function journalView(){var t=today();ui.jDate=ui.jDate||t;var mon=FEAT.mondayOf(ui.jDate),days=[];for(var i=0;i<7;i++)days.push(FEAT.addDays(mon,i));
  var DN=['MON','TUE','WED','THU','FRI','SAT','SUN'],st=FEAT.journalStreak(state,t),ent=FEAT.journalOn(state,ui.jDate),ed=ui.jEdit?state.journal.filter(function(e){return e.id===ui.jEdit;})[0]:null;
  var week=days.map(function(d,i){var has=FEAT.journalOn(state,d).length>0;return '<button class="wd'+(has?' has':'')+'" data-act="jdate" data-id="'+d+'" aria-pressed="'+(d===ui.jDate)+'"><span>'+DN[i]+'</span><b>'+Number(d.slice(8))+'</b></button>';}).join('');
  var canWrite=ui.jDate<=t;
  return backBar('Journal')+'<div class="card"><div class="row sp"><button class="btn sm" data-act="jweek" data-id="-7" aria-label="Previous week">‹</button><span class="cap">'+new Date(mon+'T12:00:00').toLocaleDateString(undefined,{month:'long',year:'numeric'})+'</span><button class="btn sm" data-act="jweek" data-id="7" aria-label="Next week">›</button></div><div class="week" style="margin-top:10px">'+week+'</div></div>'+
   '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">'+(ui.jDate===t?'Today\'s entry':ui.jDate)+'</span><span class="small muted">Streak '+st.current+' · best '+st.best+'</span></div>'+
   (canWrite?'<p class="small" style="margin:8px 0;color:var(--accent-text)">'+esc(FEAT.journalPrompt(ui.jDate))+'</p><form data-form="journal">'+micBtn('j-text')+'<textarea id="j-text" name="text" placeholder="Write freely. 20+ characters on the first entry of the day earns XP." aria-label="Journal entry">'+esc(ed?ed.text:ui.jDraft)+'</textarea>'+
   '<div class="mood" style="margin:10px 0" role="group" aria-label="Mood">'+['😞','😕','😐','🙂','😄'].map(function(m,i){return '<button type="button" data-act="mood" data-id="'+(i+1)+'" aria-pressed="'+((ed?ed.mood:ui.jMood)===i+1)+'" aria-label="Mood '+(i+1)+'">'+m+'</button>';}).join('')+'</div>'+
   '<input type="text" id="j-tags" name="tags" placeholder="Tags, comma separated (guitar, work, family)" value="'+esc(ed?(ed.tags||[]).join(', '):ui.jTags)+'" aria-label="Tags"><div class="row" style="margin-top:10px"><button class="btn pri" type="submit">'+(ed?'Save changes':'Save entry')+'</button>'+(ed?'<button class="btn" type="button" data-act="jcancel">Cancel</button>':'')+'</div></form>':'<p class="small muted" style="margin-top:8px">You cannot write in the future.</p>')+'</div>'+
   (ent.length?'<div class="stack" style="margin-top:12px">'+ent.map(function(e){return '<div class="card"><div class="row sp"><span class="small muted">'+new Date(e.t).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})+' · mood '+e.mood+'/5'+((e.tags&&e.tags.length)?' · '+esc(e.tags.join(', ')):'')+'</span><span class="row"><button class="btn sm" data-act="jedit" data-id="'+e.id+'">Edit</button><button class="btn sm dng" data-act="jdel" data-id="'+e.id+'">Delete</button></span></div><p style="margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere">'+esc(e.text)+'</p></div>';}).join('')+'</div>':'');}

function readTimer(){try{var t=localStorage.getItem(TKEY);return t?JSON.parse(t):null;}catch(e){return null;}}
function writeTimer(t){try{if(t)localStorage.setItem(TKEY,JSON.stringify(t));else localStorage.removeItem(TKEY);}catch(e){}}
function pausedMs(t,now){return (t.paused||0)+(t.pausedAt?now-t.pausedAt:0);}
function focusView(){var tm=readTimer(),tot=FEAT.focusTotals(state),cfg=FEAT.focusConfig,pre=cfg.filter(function(p){return p.id===ui.fPreset;})[0]||cfg[0];
  var stats='<div class="stat3" style="margin-bottom:12px"><div><span class="cap">Today</span><b>'+tot.todayMinutes+'m</b></div><div><span class="cap">This week</span><b>'+tot.weekMinutes+'m</b></div><div><span class="cap">Sessions</span><b>'+tot.sessions+'</b></div></div>';
  if(tm){var now=Date.now(),rem=FEAT.remaining(tm.start,tm.minutes,now,pausedMs(tm,now));
    return backBar('Focus mode')+'<div class="card" style="text-align:center"><span class="cap">'+esc(tm.label||statName(tm.stat))+' · '+tm.minutes+' min</span><div class="timer" id="clock" style="margin:14px 0">'+FEAT.fmtClock(rem)+'</div><div class="row" style="justify-content:center">'+
     (tm.pausedAt?'<button class="btn pri" data-act="f-resume">Resume</button>':'<button class="btn" data-act="f-pause">Pause</button>')+'<button class="btn" data-act="f-finish">Finish early</button><button class="btn dng" data-act="f-cancel">Cancel</button></div><p class="small muted" style="margin-top:12px">The timer keeps counting while the phone sleeps. Under 5 minutes earns no XP.</p></div>';}
  return backBar('Focus mode')+stats+'<div class="card"><span class="cap">Preset</span><div class="chips" style="margin:8px 0 12px">'+cfg.map(function(p){return '<button class="chip" data-act="fpre" data-id="'+p.id+'" aria-pressed="'+(ui.fPreset===p.id)+'">'+p.work+' min</button>';}).join('')+'</div>'+
   '<div class="grid2"><label class="f"><span class="cap">Skill</span><select id="f-stat">'+selO(STATS,ui.fStat)+'</select></label><label class="f"><span class="cap">Label</span><input type="text" id="f-label" maxlength="40" placeholder="Deep work" value="'+esc(ui.fLabel)+'"></label></div>'+
   '<button class="btn pri full" data-act="f-start" style="margin-top:14px">Start '+pre.work+' minutes</button><p class="small muted" style="margin-top:10px">XP per minute (it grows with your level), +25% on sessions of 45+ minutes, capped at '+fxs(FEAT.FOCUS_DAILY_CAP)+' XP a day.</p></div>';}
function fStart(){var pre=FEAT.focusConfig.filter(function(p){return p.id===ui.fPreset;})[0]||FEAT.focusConfig[0];
  writeTimer({start:Date.now(),minutes:pre.work,paused:0,pausedAt:null,stat:ui.fStat,label:ui.fLabel.trim()});render();}
function fFinish(full){var tm=readTimer();if(!tm)return;var now=Date.now(),m=full?tm.minutes:Math.floor((now-tm.start-pausedMs(tm,now))/60000);m=Math.min(m,tm.minutes);writeTimer(null);
  if(m<5){toast('Under 5 minutes: no XP');render();return;}
  var oL=lvl(),oX=state.xp,r=FEAT.applyFocusSession(state,{minutes:m,stat:tm.stat,label:tm.label||'Focus'},now);state=r.state;
  afterApply(oX,oL,m+' min focus'+(r.capped?' (daily cap)':''),r.xp,tm.stat);commit();}

function streakCard(got){var S=streaks();
  return '<div class="card" style="margin-bottom:12px"><span class="cap">Streaks</span>'+FEAT.STREAKCATS.map(function(c){var nx=null,i;for(i=0;i<c.steps.length;i++)if(!got['sk_'+c.id+'_'+c.steps[i]]){nx=c.steps[i];break;}var cur=S[c.id].cur;
    return '<div class="sk"><div class="row sp"><span class="small">'+c.label+'</span><span class="small num muted">'+(nx===null?'All earned':cur+' / '+nx+' '+c.unit+(nx===1?'':'s'))+'</span></div>'+(nx===null?'':'<div class="sbar"><i style="width:'+Math.min(100,Math.round(cur/nx*100))+'%"></i></div>')+'</div>';}).join('')+'</div>';}
function achView(){var got=state.achievements||{},n=achCount();
  return backBar('Achievements')+'<div class="card row sp"><span class="cap">Earned</span><b class="disp" style="font-size:30px">'+n+' / '+FEAT.ACHIEVEMENTS.length+'</b></div><div class="bar" style="margin:10px 0 14px"><i style="width:'+(n/FEAT.ACHIEVEMENTS.length*100)+'%"></i></div>'+
   streakCard(got)+'<p class="small muted" style="margin-bottom:12px">Achievements give XP and unlock companions and armor skins.</p><div class="stack">'+FEAT.ACHIEVEMENTS.slice().sort(function(a,b){return (got[b.id]?1:0)-(got[a.id]?1:0);}).map(function(a){return '<div class="ach'+(got[a.id]?'':' lock')+'">'+ic('trophy')+'<div><div style="font-weight:600">'+esc(a.name)+'</div><div class="small muted">'+esc(a.desc)+'</div><div class="small num" style="color:var(--accent-text)">+'+fxs(a.xp)+' XP'+(got[a.id]?' · earned '+new Date(got[a.id]).toLocaleDateString():'')+'</div></div></div>';}).join('')+'</div>';}
function collView(){var n=achCount(),un=compOpen(n),us=COMP.unlockedSkins(n).map(function(s){return s.id||s;});
  return backBar('Companions')+'<p class="small muted" style="margin-bottom:12px">Earn achievements to unlock companions and armor skins. '+n+' earned so far. Your active companion gives its boost. Later companions are stronger, and the Void Kraken is the best.</p>'+
   '<div class="grid2">'+COMP.LIST.map(function(c){var ok=un.indexOf(c.id)>=0;return '<button class="card" data-act="pet" data-id="'+c.id+'" '+(ok?'':'disabled')+' style="text-align:center;cursor:'+(ok?'pointer':'default')+';border-color:'+(state.companion===c.id?'var(--accent)':'var(--line)')+'"><div style="width:96px;margin:0 auto;'+(ok?'':'filter:grayscale(1) brightness(.5);opacity:.6')+'">'+COMP.render(c.id)+'</div><div style="font-weight:700;margin-top:6px">'+(ok?esc(c.name):'???')+'</div><div class="small muted">'+(ok?esc(c.title):esc(c.hint))+'</div><div class="small" style="margin-top:6px;font-weight:600">'+esc(COMP.boostParts(c.boost).join(' · '))+'</div></button>';}).join('')+'</div>'+
   '<div class="sech"><span class="cap">Armor skins</span></div><div class="grid2">'+COMP.SKINS.map(function(s){var ok=us.indexOf(s.id)>=0||s.unlockAt<=n;return '<button class="card" data-act="skin" data-id="'+s.id+'" '+(ok?'':'disabled')+' style="text-align:left;border-color:'+(state.skin===s.id?'var(--accent)':'var(--line)')+';opacity:'+(ok?1:.5)+'"><div class="row"><span style="width:22px;height:22px;border-radius:50%;background:'+(s[themeName()]||s.dark)['--hero-accent']+';flex:none"></span><b>'+esc(s.name)+'</b></div><div class="small muted" style="margin-top:4px">'+(ok?'Unlocked':esc(s.hint))+'</div></button>';}).join('')+'</div>';}
function quotesView(){var cats=['all','people','anime','movies','books'],saved=state.savedQuotes;
  var list=FEAT.QUOTES.filter(function(q){return ui.cq==='all'||q.cat===ui.cq||(ui.cq==='saved'&&saved.indexOf(q.id)>=0);});
  return backBar('Quotes')+'<div class="chips" style="margin-bottom:12px">'+cats.concat(['saved']).map(function(c){return '<button class="chip" data-act="cq" data-id="'+c+'" aria-pressed="'+(ui.cq===c)+'">'+c+'</button>';}).join('')+'</div><div class="stack">'+
   (list.length?list.map(function(q){var on=saved.indexOf(q.id)>=0;return '<div class="card row sp"><div><div class="cap">'+esc(q.cat)+'</div><p style="margin-top:4px;font-weight:600">'+esc(q.text)+'</p><div class="small muted" style="margin-top:4px">'+quoteBy(q)+'</div></div><button class="save" data-act="saveq" data-id="'+q.id+'" aria-pressed="'+on+'" aria-label="Save quote">'+(on?'★':'☆')+'</button></div>';}).join(''):'<div class="empty"><p>Nothing saved yet.</p></div>')+'</div>';}
function skills30(){var from=FEAT.addDays(today(),-29),rows=STATS.map(function(x){return {k:x[0],n:x[1],xp:skillGain(x[0],from),lv:skillLv(x[0])};}),tot=rows.reduce(function(a,r){return a+r.xp;},0),mx=Math.max.apply(null,rows.map(function(r){return r.xp;}).concat([1]));
  return '<div class="card" style="margin-top:12px"><span class="cap">Skills, last 30 days</span><div class="stack" style="margin-top:8px">'+rows.map(function(r){var sh=tot?Math.round(r.xp/tot*100):0;return '<div><div class="row sp"><span><i class="dot" style="--c:var(--'+r.k+')"></i> '+r.n+' <span class="small muted">Lv '+r.lv+'</span></span><span class="small num"><b>'+fmtN(r.xp)+' XP</b> <span class="muted">'+sh+'%</span></span></div><div class="bar" style="margin-top:4px"><i style="width:'+Math.round(r.xp/mx*100)+'%;background:var(--'+r.k+')"></i></div></div>';}).join('')+'</div>'+(tot?'':'<p class="small muted" style="margin-top:8px">Complete habits and quests to see where your XP goes.</p>')+'</div>';}
function roadmapCard(){var mp=FEAT.missionProgress(state,makeCtx()),best=0;state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var road=FEAT.ROADMAP.map(function(r,i){return '<div class="rs'+(i+1<=mp.stage?' on':'')+(i+1===mp.stage?' cur':'')+'"><i>'+(i+1)+'</i><span>'+esc(r.name)+'</span></div>';}).join('');
  return '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">Roadmap</span><span class="small num">Best streak right now <b>'+best+'</b> days</span></div><div class="disp" style="font-size:22px;margin:4px 0 8px">'+esc(FEAT.ROADMAP[mp.stage-1].name)+'</div><div class="bar"><i style="width:'+mp.pct+'%"></i></div><div class="road">'+road+'</div><p class="small muted">'+esc(mp.next)+'</p></div>';}
function statsView(){var w=FEAT.weekStats(state,monday()),mood=FEAT.weekMoodSummary(state,monday()),DN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var bars=w.days.map(function(d,i){var tot=Array.isArray(w.dailyTotal)?w.dailyTotal[i]:w.dailyTotal,dn=w.dailyDone[i],h=tot?Math.round(dn/tot*100):0;return '<div style="display:grid;gap:4px;justify-items:center"><div style="height:90px;width:100%;display:flex;align-items:flex-end"><div style="width:100%;height:'+Math.max(h,3)+'%;background:var(--accent);border-radius:6px;opacity:'+(tot?1:.25)+'"></div></div><span class="small muted">'+DN[i]+'</span></div>';}).join('');
  return backBar('Analytics')+'<div class="card"><div class="row sp"><span class="cap">Daily habits this week</span><b class="num">'+w.completionPct+'%</b></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:12px">'+bars+'</div></div>'+
   skills30()+roadmapCard()+
   '<div class="card" style="margin-top:12px"><span class="cap">Mood this week</span><p style="margin-top:6px">'+(mood.count?'Average '+Number(mood.avg).toFixed(1)+'/5 over '+mood.count+' entries.'+((mood.topTags&&mood.topTags.length)?' Top tags: '+esc(mood.topTags.map(function(t){return t.tag||t;}).join(', ')):''):'No journal entries yet this week.')+'</p></div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">All time</span><div class="stat3"><div><span class="cap">Quests done</span><b>'+state.totalCompleted+'</b></div><div><span class="cap">Chests</span><b>'+state.chestsOpened+'</b></div><div><span class="cap">Bosses</span><b>'+state.bossesDefeated.length+'/9</b></div></div></div>';}
function sugView(){var list=SUGGEST.suggest(state,Date.now(),6),an=SUGGEST.analyze(state,Date.now());
  return backBar('Suggestions')+'<p class="small muted" style="margin-bottom:12px">Based on the quests you keep and the skills you neglect. Suggestions refresh daily.</p>'+(list.note?'<div class="tip">'+esc(list.note)+'</div>':'')+
   '<div class="stack">'+(list.length?list.map(function(s){return '<div class="card sugc"><div class="row sp"><span class="cap">'+KINDS.filter(function(k){return k[0]===s.kind;})[0][1]+' · '+statName(s.stat)+'</span><span class="small muted">+'+fxs(UNIT[s.kind]*s.effort)+' XP</span></div><div class="clamp1" style="font-weight:700;margin-top:2px">'+esc(s.title)+'</div><p class="small muted clamp2" style="margin:2px 0 8px">'+esc(s.why)+'</p><div class="row"><button class="btn sm pri" data-act="add-sug" data-id="'+s.id+'">Add quest</button><button class="btn sm ghost" data-act="dis-sug" data-id="'+s.id+'">Not for me</button></div></div>';}).join(''):'<div class="empty"><p>No new suggestions right now. Keep going and check back tomorrow.</p></div>')+'</div>'+
   '<div class="card" style="margin-top:14px"><span class="cap">Get deeper advice from Claude</span><p class="small muted" style="margin:6px 0 10px">The app suggests from rules and a library. For advice that really understands you, copy your progress report and paste it into a chat with Claude.</p><button class="btn full" data-act="report">Copy progress report</button>'+(ui.report?'<textarea readonly id="rep" style="margin-top:10px;min-height:160px">'+esc(ui.report)+'</textarea>':'')+'</div>';}
function settingsView(){return backBar('Settings')+'<div class="card"><span class="cap">Theme</span><div class="chips" style="margin-top:8px">'+[['system','System'],['dark','Dark gold'],['light','Light violet']].map(function(t){return '<button class="chip" data-act="theme" data-id="'+t[0]+'" aria-pressed="'+(state.theme===t[0])+'">'+t[1]+'</button>';}).join('')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Interface style</span><div class="uigrid" style="margin-top:8px">'+UISTYLES.map(function(u){return '<button class="uichoice" data-act="uistyle" data-id="'+u[0]+'" aria-pressed="'+(state.ui===u[0])+'"><b>'+u[1]+'</b><span class="small muted">'+u[2]+'</span></button>';}).join('')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><label class="f"><span class="cap">Hero name</span><input type="text" id="s-name" maxlength="16" value="'+esc(state.name)+'"></label></div>'+
   gcCard()+'<div class="card" style="margin-top:12px"><span class="cap">Calendar file (.ics)</span><p class="small muted" style="margin:6px 0 10px">A web app cannot read your phone calendar directly. Export your calendar as an .ics file (Google Calendar: Settings, Import and export, Export) and import it here. Use Export to take your events the other way.</p><div class="row"><label class="btn" for="ics-in" style="cursor:pointer">Import .ics</label><input id="ics-in" type="file" accept=".ics,text/calendar" hidden><button class="btn" data-act="ics-export">Export events</button></div><p class="small" role="status" style="margin-top:8px">'+esc(ui.icsMsg||'')+'</p></div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Backup</span><p class="small muted" style="margin:6px 0 10px">Your progress lives on this phone only. Export a backup now and then.</p><div class="row"><button class="btn" data-act="export">Export backup</button><label class="btn" for="bk-in" style="cursor:pointer">Import backup</label><input id="bk-in" type="file" accept="application/json,.json" hidden></div><p class="small" role="status" style="margin-top:8px">'+esc(ui.importMsg)+'</p></div>';}

/* ---------- modal ---------- */
function modalView(){var m=ui.modal;if(!m)return '';var body='';
  if(m.type==='status'){body=statusModal(m);}
  else if(m.type==='freeze'){body=freezeModal(m);}
  else if(m.type==='loot'){
    body='<div class="cap" style="text-align:center;margin-bottom:10px">'+esc(m.title||'Chest opened')+' · '+m.ids.length+' item'+(m.ids.length>1?'s':'')+(m.note?' · '+esc(m.note):'')+'</div><div class="stack">'+m.ids.map(function(id,k){var i=findBag(id),ref=i>=0?state.inventory[i]:null;
      return '<div class="reveal" style="animation-delay:'+(k*0.25)+'s">'+(ref?itemHtml(ref,{vs:true,side:true,actions:'<div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="equip" data-id="'+id+'">Equip</button></div>'}):'<p class="small muted">Already moved or equipped.</p>')+'</div>';}).join('')+'</div><button class="btn full" data-act="close" style="margin-top:12px">Keep all in bag</button>';}
  else if(m.type==='door'){
    body='<div style="display:grid;place-items:center;gap:8px;text-align:center"><div class="cap">'+(m.first?'The key turns':'The door beyond')+'</div><div class="disp" style="font-size:24px">Beyond level 99</div><div class="small muted">The lock gives way and the door swings open. The road does not end at the top of the tower. Levels 100 to 149 are open, and nine Echoes wait in the dungeon list below. Your key stays with you.</div></div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='trophy'){var tr=state.trophies.filter(function(t){return t.boss===m.i;})[0],tb=BOSS.BOSSES[m.i];
    body='<div style="display:grid;place-items:center;gap:8px;text-align:center">'+trophyMedal(m.i,true,true)+'<div class="cap">Trophy</div><div class="disp" style="font-size:22px">'+esc(TROPHY[m.i].name)+'</div><div class="small muted">'+esc(TROPHY[m.i].q)+'</div><div class="small num">'+(tr&&tr.date?'Slain on '+esc(tr.date)+' at level '+tr.level+' in '+tr.rounds+' rounds':'Slain earlier')+'</div><div class="small muted">Just for fun. It adds no stats.</div></div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='better'){var bl=betterFor(m.slot);
    body='<div class="cap" style="text-align:center">Better '+SLOTNAME[m.slot].toLowerCase()+' in your bag</div><div style="margin-top:10px">'+(bl.length?gearRow(m.slot,bl.map(function(r){var id=itemId(r);return itemHtml(r,{vs:true,actions:'<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="equip" data-id="'+id+'">Equip</button></div>'});})):'<div class="empty"><p>Nothing better in your bag for this slot.</p></div>')+'</div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='odds'){var dk2=m.kind==='day',cur=Math.min(9,Math.floor((lvl()-1)/10)),lk=heroStats().luck,wmod=dk2?'daily':LOOT.WEEKLY_MODS,mine=LOOT.odds(lvl(),lk,wmod),rows='',bi;
    for(bi=0;bi<10;bi++){var lo=bi*10+1,o=LOOT.odds(lo,0,wmod);rows+='<tr'+(bi===cur?' class="me"':'')+'><td>'+lo+'–'+(bi===9?99:lo+9)+'</td>'+o.map(function(x){return '<td class="num">'+x.toFixed(1)+'%</td>';}).join('')+'<td class="num" style="color:'+MYTHIC_COLOR+'">'+LOOT.mythicOdds(lo,0,dk2?'daily':null).toFixed(2)+'%</td></tr>';}
    body='<div class="cap" style="text-align:center">Loot odds per item</div><div class="chips" style="margin:10px 0;justify-content:center"><button class="chip" data-act="odds" data-id="week" aria-pressed="'+!dk2+'">Weekly · 3 items</button><button class="chip" data-act="odds" data-id="day" aria-pressed="'+dk2+'">Daily · 1 item</button></div>'+
     '<table class="odds"><thead><tr><th>Level</th>'+LOOT.RARITIES.map(function(r){return '<th style="color:'+r.color+'">'+esc(['Cmn','Unc','Rare','Ultra','Legend'][LOOT.RARITIES.indexOf(r)])+'</th>';}).filter(function(h,i){return i<5;}).join('')+'<th style="color:'+MYTHIC_COLOR+'">Myth</th></tr></thead><tbody>'+rows+'</tbody></table>'+
     '<p class="small muted" style="margin:10px 0 4px">Your row (level '+lvl()+') is highlighted. With your Luck of '+(Math.round(lk*10)/10)+'% the real odds for you are: '+mine.map(function(x,k){return LOOT.RARITIES[k].label+' '+x.toFixed(1)+'%';}).join(', ')+'. Mythic '+LOOT.mythicOdds(lvl(),lk,dk2?'daily':null).toFixed(2)+'%.</p><p class="small muted">Mythic is rolled first. The other columns share what is left.'+(dk2?'':' Weekly chests never hold Common gear and lean toward Rare and better.')+'</p>'+
     (dk2?'<p class="small muted" style="margin:4px 0">Daily chests have their own pity: after '+PITY_DAY+' daily chests without a Rare or better, the next one is guaranteed ('+Math.min(PITY_DAY,state.dayPity|0)+'/'+PITY_DAY+').</p>':'<p class="small muted" style="margin:4px 0">Pity: after '+PITY_WEEK+' weekly chests without a Rare or better, the next weekly chest is guaranteed one ('+Math.min(PITY_WEEK,state.pity.chestsSinceRare)+'/'+PITY_WEEK+').</p>')+
     '<button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='fight'){var b=BOSS.BOSSES[m.i],r=m.res,d=0;
    body='<div class="cap">'+(r.win?'Victory':'Defeat')+' · '+r.rounds+' rounds</div><div class="bn">'+esc(b.name)+'</div><div class="flog">'+r.log.map(function(l,k){return '<p style="animation:pop .25s both;animation-delay:'+(k*0.28).toFixed(2)+'s">'+esc(l)+'</p>';}).join('')+'</div>'+
     '<div style="animation:pop .4s both;animation-delay:'+(r.log.length*0.28+0.2).toFixed(2)+'s;margin-top:12px">'+
     (r.win?(m.first?'<div class="card"><b>First victory rewards</b><div class="small muted">+'+fxs(m.rew.xp,m.lv)+' XP · +'+m.rew.gold+' gold'+'</div></div>'+(m.i<9?'<div class="card" style="margin-top:10px"><div class="row" style="gap:12px">'+trophyMedal(m.i,true)+'<div><b>Trophy earned</b><div class="small muted">'+esc(TROPHY[m.i].name)+'. See it on your shelf on the Dungeon tab.</div></div></div></div>':'')+
       (m.chest?bchestCard(m.chest):''):'<p class="small muted">Already defeated: no new rewards.</p>'):'<p class="small muted">It was too strong this time. Level up, earn better gear, and come back.</p>')+
     '<button class="btn full" data-act="close" style="margin-top:12px">Close</button></div>';}
  return '<div class="modal" data-act="close-bg"><div role="dialog" aria-modal="true">'+body+'</div></div>';}

/* ---------- dictation (speech to text) ---------- */
var DICT={rec:null,on:false,base:'',target:'',fails:0};
function dictSR(){return window.SpeechRecognition||window.webkitSpeechRecognition||null;}
function dictLang(){var l='';try{l=localStorage.getItem('ql-speech-lang')||'';}catch(e){}return l||navigator.language||'en-US';}
function dictSync(){var on=DICT.on;[].forEach.call(document.querySelectorAll('[data-act=dict]'),function(b){var mine=b.dataset.id===DICT.target;b.setAttribute('aria-pressed',String(on&&mine));var l=b.querySelector('.dl');if(l)l.textContent=on&&mine?'Listening... tap to stop':'Speak';});}
function dictSet(txt){var ta=$('#'+DICT.target);if(ta)ta.value=txt;if(DICT.target==='j-text')ui.jDraft=txt;}
function dictStop(){DICT.on=false;try{if(DICT.rec){DICT.rec.onend=null;DICT.rec.stop();}}catch(e){}DICT.rec=null;dictSync();}
function dictRun(){var SR=dictSR(),ta=$('#'+DICT.target);if(!SR||!ta||!DICT.on)return;
  var r=new SR();r.lang=dictLang();r.interimResults=true;r.continuous=false;DICT.base=ta.value;DICT.rec=r;
  r.onresult=function(e){DICT.fails=0;var fin='',tmp='';for(var i=e.resultIndex;i<e.results.length;i++){var t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t;}
    var sep=DICT.base&&!/\s$/.test(DICT.base)?' ':'';
    if(fin){DICT.base=DICT.base+sep+fin.trim();dictSet(DICT.base);}else if(tmp)dictSet(DICT.base+sep+tmp.trim());};
  r.onerror=function(e){var c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed'){toast('Microphone is blocked. Allow it in the browser site settings.');dictStop();}else if(c==='network'){toast('Speech needs an internet connection.');dictStop();}else if(c==='language-not-supported'){toast('That language is not supported here.');dictStop();}};
  r.onend=function(){if(!DICT.on)return;if(++DICT.fails>40){dictStop();return;}setTimeout(function(){if(DICT.on&&!DICT.rec||DICT.on)dictRun();},150);};
  try{r.start();}catch(x){dictStop();}}
function dictToggle(target){if(!dictSR()){toast('Speech input is not supported in this browser. Try the microphone key on your keyboard.');return;}
  if(DICT.on&&DICT.target===target){dictStop();return;}dictStop();DICT.target=target;DICT.on=true;DICT.fails=0;dictSync();dictRun();}
function micBtn(target){if(!dictSR())return '<p class="small muted" style="margin:6px 0">Voice input is not available in this browser. Use the microphone key on your phone keyboard instead.</p>';
  var l=dictLang(),opts=[['en-US','English (US)'],['en-GB','English (UK)'],['nl-NL','Nederlands']];if(!opts.some(function(o){return o[0]===l;}))opts.unshift([l,l]);
  return '<div class="row mic"><button type="button" class="btn sm" data-act="dict" data-id="'+target+'" aria-pressed="false">'+ic('mic')+'<span class="dl">Speak</span></button><select id="s-lang" aria-label="Speech language">'+selO(opts,l)+'</select></div>';}

/* ---------- 3D viewer (optional, guarded) ---------- */
var V={inst:null,host:null};
function viewerOk(){try{return !!(window.VIEWER&&typeof VIEWER.supported==='function'&&VIEWER.supported()&&typeof VIEWER.create==='function'&&typeof HERO.tierForLevel==='function');}catch(e){return false;}}
function viewerDetach(){if(V.host&&V.host.parentNode)V.host.parentNode.removeChild(V.host);}
function viewerDestroy(){try{if(V.inst&&V.inst.destroy)V.inst.destroy();}catch(e){}viewerDetach();V.inst=null;V.host=null;}
function heroFixed(){var v=(COMP.skinVars(state.skin,'dark'))||{};return {accent:v['--hero-accent']||'#e7b33f',cloth:v['--hero-cloth']||'#14161d',cloth2:v['--hero-cloth-2']||'#262b3a',metal:v['--hero-metal']||'#aab3c2',bg:'#0c0c10'};}
function heroVarsStyle(){var c=heroFixed();return '--hero-accent:'+c.accent+';--hero-cloth:'+c.cloth+';--hero-cloth-2:'+c.cloth2+';--hero-metal:'+c.metal+';';}
function cssVar(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}
function viewerSync(){var stage=$('#viewer3d');if(!stage||!viewerOk()){viewerDestroy();return;}
  try{
    if(!V.inst){var host=document.createElement('div');host.className='v3host';stage.appendChild(host);
      var inst=VIEWER.create(host,{theme:'dark'});
      if(!inst){host.parentNode&&host.parentNode.removeChild(host);return;}
      V.inst=inst;V.host=host;if(inst.setAutoRotate)inst.setAutoRotate(ui.vRot);}
    else stage.appendChild(V.host);
    var g={};SLOTS.forEach(function(s){var r=state.equipped[s];g[s]=r?(r.mythic?'mythic':r.rarity):null;});
    V.inst.set({tier:HERO.tierForLevel(lvl()),equipped:g,companion:state.companion,theme:'dark',colors:heroFixed()});
    stage.classList.add('live');var c=$('#v3ctl');if(c)c.hidden=false;
  }catch(e){viewerDestroy();stage.classList.remove('live');}}

/* ---------- render ---------- */
function render(){
  if(!state){$('#app').innerHTML='<p class="muted">Loading your hero...</p>';return;}
  var t=ui.tab,sub=ui.sub,html='';
  if(t==='more'&&sub){html={journal:journalView,weeklog:weeklogView,focus:focusView,ach:achView,coll:collView,quotes:quotesView,stats:statsView,suggest:sugView,settings:settingsView,shop:shopView,projects:projectsView}[sub]();}
  else html={home:homeView,plan:planView,dungeon:dungeonView,hero:heroView,more:moreView}[t]();
  var navs=[['dungeon','Dungeon'],['plan','Plan'],['home','Home'],['hero','Hero'],['more','More']];
  viewerDetach();
  $('#app').innerHTML=timerBanner()+html+
   '<nav class="nav" aria-label="Main"><div>'+navs.map(function(n){var mid=n[0]==='home';return '<button class="nb'+(mid?' mid':'')+'" data-act="tab" data-id="'+n[0]+'"'+(ui.tab===n[0]?' aria-current="page"':'')+' aria-label="'+n[1]+'">'+ic(n[0])+(mid?'':'<span>'+n[1]+'</span>')+'</button>';}).join('')+'</div></nav>'+modalView();
  ui.flash=false;
  if(ui.focusPj){var fp=document.getElementById(ui.focusPj);if(fp)fp.focus();ui.focusPj=null;}
  if(ui.focusTsub){var ti2=document.getElementById('tsub-in');if(ti2)ti2.focus();ui.focusTsub=null;}
  if(ui.focusTask){var ti=document.querySelector('[data-form=task] input');if(ti)ti.focus();ui.focusTask=false;}
  if(ui.tab==='dungeon'&&!ui.sub){if(ui.arena!=null)DUNGEON.paint($('#arena-bg'),ui.arena);else towerAnim();}
  if(DICT.on){if(!$('#'+DICT.target))dictStop();else dictSync();}
  if((ui.tab==='hero'||ui.tab==='home')&&!ui.sub)viewerSync();else viewerDestroy();
  var sg=document.querySelector('.sg[aria-pressed=true]'),sc=document.querySelector('.seg');if(sg&&sc)sc.scrollLeft=Math.max(0,sg.offsetLeft-(sc.clientWidth-sg.offsetWidth)/2);
  if(ui.evForm){var ef=$('#e-title');if(ef&&!ef.dataset.focused){ef.focus();ef.dataset.focused=1;}}
  if(ui.form){var f=$('#f-title');if(f&&!f.dataset.focused){f.focus();f.dataset.focused=1;}updatePrev();}
  clearInterval(tick);var tm=(sub==='focus'&&t==='more')?readTimer():null;
  if(tm)tick=setInterval(function(){var now=Date.now(),x=readTimer();if(!x){clearInterval(tick);return;}var rem=FEAT.remaining(x.start,x.minutes,now,pausedMs(x,now)),c=$('#clock');if(c)c.textContent=FEAT.fmtClock(rem);if(rem<=0&&!x.pausedAt){clearInterval(tick);fFinish(true);}},1000);
}
function updatePrev(){var f=$('[data-form=quest]');if(!f)return;var kind=f.elements.kind.value,xp=UNIT[kind]*(+f.elements.effort.value),p=$('#f-prev');
  if(p)p.textContent=CAD[kind]?'Reward: '+fxs(xp)+' XP each '+PER[kind]+' (every chosen skill gets the full amount), up to +50% with a streak.':'Reward: '+fxs(xp)+' XP when you claim it, plus '+fxs(SUB_XP)+' XP per step.';
  var nc=$('#f-ncap');if(nc)nc.textContent=capF(kNoun(kind))+' name';var fsb=$('#f-sub');if(fsb&&!ui.editId)fsb.textContent='Add '+kNoun(kind);var dw=$('#due-wrap');if(dw)dw.hidden=!!CAD[kind];var tw=$('#time-wrap');if(tw)tw.hidden=kind!=='daily';var yw=$('#days-wrap');if(yw)yw.hidden=kind!=='daily';reqVis(f,kind);}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  if(state&&state.timers&&tmRunKeys().length&&(!TMS.au||TMS.au.paused)&&!ui.timerAlert.length){try{tmKeepAlive();}catch(x){}}
  var b=e.target.closest('[data-act]');if(!b||!state||b.tagName==='INPUT')return;
  var a=b.dataset.act,id=b.dataset.id,q;
  if(a==='close-bg'){if(e.target!==b)return;ui.modal=null;render();return;}
  if(a==='tab'){ui.tab=id;ui.arena=null;ui.sub=null;ui.menuId=null;ui.confirmId=null;ui.form=false;ui.evForm=null;ui.evMenu=null;ui.evConfirm=null;window.scrollTo(0,0);render();}
  else if(a==='go'){if(id==='projects')ui.projId=null;if(id===''){ui.sub=null;ui.tab='more';}else{ui.tab='more';ui.sub=id;}window.scrollTo(0,0);render();}
  else if(a==='qtab'){ui.qtab=id;ui.form=false;ui.menuId=null;render();}
  else if(a==='seg'){ui.seg=id;ui.form=false;ui.evForm=null;ui.menuId=null;ui.evMenu=null;ui.confirmId=null;ui.evConfirm=null;if(id==='month')ui.pMonth=(ui.pDate||today()).slice(0,7);if(id==='week'||id==='month')ui.pDate=ui.pDate||today();render();}
  else if(a==='new'){if(ui.tab!=='plan'&&ui.tab!=='home'){ui.tab='plan';ui.sub=null;ui.seg='today';}
    ui.formKind=b.dataset.kind||(ui.tab==='home'?ui.hGoal:null)||({today:'daily',week:'weekly',month:'monthly',year:'yearly'}[ui.seg])||(ui.qtab==='side'||ui.qtab==='log'?'side':'main');
    ui.form=true;ui.editId=null;ui.evForm=null;window.scrollTo(0,0);render();}
  else if(a==='cancel-form'){ui.form=false;ui.editId=null;render();}
  else if(a==='ev-new'){if(ui.tab!=='plan'&&ui.tab!=='home'){ui.tab='plan';ui.sub=null;ui.seg='today';}ui.evForm={id:null,date:b.dataset.date||today()};ui.form=false;window.scrollTo(0,0);render();}
  else if(a==='ev-cancel'){ui.evForm=null;render();}
  else if(a==='ev-toggle'){var ev=evById(id);if(ev&&ev.date>today()&&!ev.done){toast('Not yet: this event is on '+dayLabel(ev.date)+'. You can complete it on the day.');return;}if(ev){ev.done=!ev.done;shardToggle(ev,'Event');if(ev.done)actAdd('event','e'+ev.id,ev.title,ev.gxp||0,'');else actRemove('e'+ev.id);commit();}}
  else if(a==='ev-menu'){ui.evMenu=ui.evMenu===id?null:id;ui.evConfirm=null;render();}
  else if(a==='ev-edit'){var ev2=evById(id);if(ev2){ui.evMenu=null;ui.evForm={id:id,date:ev2.date};ui.form=false;window.scrollTo(0,0);render();}}
  else if(a==='ev-ask-del'){ui.evConfirm=id;render();}
  else if(a==='ev-keep'){ui.evConfirm=null;ui.evMenu=null;render();}
  else if(a==='ev-del'){state.events=state.events.filter(function(x){return x.id!==id;});ui.evMenu=null;ui.evConfirm=null;commit();}
  else if(a==='pdate'){ui.pDate=id;ui.evMenu=null;ui.evConfirm=null;render();}
  else if(a==='pweek'){ui.pDate=FEAT.addDays(ui.pDate||today(),+id);ui.evMenu=null;render();}
  else if(a==='pmonth'){var pm=ui.pMonth||today().slice(0,7),dd=new Date(+pm.slice(0,4),+pm.slice(5)-1+(+id),1);ui.pMonth=dd.getFullYear()+'-'+pad(dd.getMonth()+1);ui.pDate=ui.pMonth===today().slice(0,7)?today():ui.pMonth+'-01';ui.evMenu=null;render();}
  else if(a==='pyear'){ui.pYear=(ui.pYear||+today().slice(0,4))+(+id);render();}
  else if(a==='pgoto'){ui.seg='month';ui.pMonth=id;ui.pDate=id===today().slice(0,7)?today():id+'-01';render();}
  else if(a==='dict'){dictToggle(id);}
  else if(a==='task-toggle'){var tk=state.tasks.filter(function(x){return x.id===id;})[0];if(tk){tk.done=!tk.done;shardToggle(tk,'Task');if(tk.done)actAdd('task','t'+tk.id,tk.title,tk.gxp||0,'');else actRemove('t'+tk.id);if(tk.done&&openSubs(tk)>0)toast('Done. '+openSubs(tk)+' follow-up '+(openSubs(tk)===1?'step stays':'steps stay')+' on your list');commit();}}
  else if(a==='task-subs'){ui.tsOpen=ui.tsOpen===id?null:id;ui.focusTsub=ui.tsOpen;render();}
  else if(a==='tsub-del'){var tk3=state.tasks.filter(function(x){return x.id===id;})[0];if(tk3){tk3.subs=(tk3.subs||[]).filter(function(u){return u.id!==b.dataset.sid;});commit();}}
  else if(a==='task-del'){state.tasks=state.tasks.filter(function(x){return x.id!==id;});commit();}
  else if(a==='task-clear'){state.tasks=state.tasks.filter(function(x){return !x.done||openSubs(x)>0;});commit();}
  else if(a==='gc-sync'){if(!/\.apps\.googleusercontent\.com$/.test(GC.cid)){ui.gMsg='Paste your Google client ID first.';render();return;}gcSync(true);}
  else if(a==='open-day')openDayChest(id);
  else if(a==='open-bchest')openBossChest(id);
  else if(a==='upgrade')upgradeItem(id);
  else if(a==='prestige')prestigeItem(id);
  else if(a==='info'){ui.info=ui.info||{};ui.info[id]=!ui.info[id];render();}
  else if(a==='convert')convertShards(+id);
  else if(a==='task-size'){var tz=state.tasks.filter(function(x){return x.id===id;})[0];if(tz&&!tz.done){tz.size=tz.size==='q'?'n':tz.size==='n'?'b':'q';commit();}}
  else if(a==='odds'){ui.modal={type:'odds',kind:id};render();}
  else if(a==='tm-toggle'){var tr=state.timers[id];if(tr&&tr.end)tmPause(id);else tmStart(id);tmKeepAlive();commit();}
  else if(a==='tm-reset'){delete state.timers[id];tmKeepAlive();commit();}
  else if(a==='tm-dismiss'){ui.timerAlert=ui.timerAlert.filter(function(x){return x!==id;});tmStopAlarm();render();}
  else if(a==='tm-done'){ui.timerAlert=ui.timerAlert.filter(function(x){return x!==id;});tmStopAlarm();var sb=document.createElement('button');sb.dataset.act=b.dataset.to;sb.dataset.id=id.slice(1);sb.style.display='none';document.body.appendChild(sb);sb.click();document.body.removeChild(sb);}
  else if(a==='wlweek'){var wm=FEAT.addDays(ui.wl||FEAT.mondayOf(today()),+id);if(wm<=FEAT.mondayOf(today())){ui.wl=wm;render();}}
  else if(a==='wlopen'){ui.wl=id;window.scrollTo(0,0);render();}
  else if(a==='wlcopy'){var wt=wlText(wlData(ui.wl||FEAT.mondayOf(today())));try{navigator.clipboard.writeText(wt).then(function(){toast('Week copied');},function(){toast('Could not copy');});}catch(x){toast('Could not copy');}}
  else if(a==='buy-gear')buyGear(id);
  else if(a==='buy-shard')buyShard(+id);
  else if(a==='buy-pot')buyPot(id);
  else if(a==='sell-junk'){if(ui.junk)sellJunk();else{ui.junk=true;render();setTimeout(function(){if(ui.junk){ui.junk=false;softRender();}},4000);}}
  else if(a==='lo-heal'){ui.noHeal=!ui.noHeal;render();}
  else if(a==='lo-power'){ui.noPower=!ui.noPower;render();}
  else if(a==='bagf'){ui.bagF=id;render();}else if(a==='eqsel'){ui.eqSel=(ui.eqSel===id)?null:id;ui.bagF=null;render();}else if(a==='bag-jump'){var bs2=document.getElementById('bag-sec');if(bs2)bs2.scrollIntoView({behavior:'smooth',block:'start'});}else if(a==='gear-jump'){var gs2=document.getElementById('gear-sec');if(gs2)gs2.scrollIntoView({behavior:'smooth',block:'start'});}
  else if(a==='fold'){ui.open=ui.open||{};ui.open[id]=!ui.open[id];render();}
  else if(a==='gc-off'){gcOff();}
  else if(a==='ics-export'){saveFile('questlog-events.ics',icsExport(),'text/calendar');ui.icsMsg='Calendar file saved to your downloads.';render();}
  else if(a==='hgoal'){ui.hGoal=id;ui.menuId=null;ui.confirmId=null;render();}
  else if(a==='v-reset'){if(V.inst&&V.inst.resetView)V.inst.resetView();ui.vRot=true;var vr=$('#v-rot');if(vr)vr.setAttribute('aria-pressed','true');}
  else if(a==='v-rot'){ui.vRot=!ui.vRot;if(V.inst&&V.inst.setAutoRotate)V.inst.setAutoRotate(ui.vRot);b.setAttribute('aria-pressed',String(ui.vRot));}
  else if(a==='toggle')toggleRec(id);
  else if(a==='claim')claim(id);
  else if(a==='reopen')reopen(id);
  else if(a==='ndt'){ui.ndtOpen=!ui.ndtOpen;}
  else if(a==='agenda'){ui.tab='plan';ui.seg='today';ui.sub=null;ui.form=false;ui.menuId=null;window.scrollTo(0,0);render();}
  else if(a==='menu'){ui.menuId=ui.menuId===id?null:id;ui.confirmId=null;render();}
  else if(a==='edit'){ui.menuId=null;ui.form=true;ui.editId=id;ui.evForm=null;if(ui.tab!=='home'){ui.tab='plan';}ui.sub=null;window.scrollTo(0,0);render();}
  else if(a==='ask-del'){ui.confirmId=id;render();}
  else if(a==='keep'){ui.confirmId=null;ui.menuId=null;render();}
  else if(a==='del'){state.quests=state.quests.filter(function(x){return x.id!==id;});ui.menuId=null;ui.confirmId=null;commit();}
  else if(a==='del-sub'){q=byId(id);if(q){q.subs=q.subs.filter(function(s){return s.id!==b.dataset.sid;});commit();}}
  else if(a==='add-sug'){var s=SUGGEST.suggest(state,Date.now(),12).filter(function(x){return x.id===id;})[0];if(s){state.quests.push(mk(s.kind,s.title,s.stat,s.effort));state=SUGGEST.accept(state,id);toast('Quest added');commit();}}
  else if(a==='dis-sug'){state=SUGGEST.dismiss(state,id);commit();}
  else if(a==='report'){ui.report=SUGGEST.report(state,Date.now());if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ui.report).then(function(){toast('Report copied');},function(){});render();}
  else if(a==='open-chest')openWeekChest(id);else if(a==='open-mchest')openMonthChest(id);
  else if(a==='equip')equip(id);
  else if(a==='unequip')unequip(id);
  else if(a==='salvage')salvage(id);
  else if(a==='fav')favToggle(id);
  else if(a==='door'){if(baseDone()>=9){var firstOpen=!state.doorOpen;state.doorOpen=true;ui.modal={type:'door',first:firstOpen};commit();}}
  else if(a==='trophy'){ui.modal={type:'trophy',i:+id};render();}
  else if(a==='better'){ui.modal={type:'better',slot:id};render();}
  else if(a==='pj-open'){ui.projId=id;window.scrollTo(0,0);render();}
  else if(a==='pj-back'){ui.projId=null;ui.pjDel=null;window.scrollTo(0,0);render();}
  else if(a==='pj-new'){ui.pjNew=!ui.pjNew;ui.focusPj=ui.pjNew?'pj-title':null;render();}
  else if(a==='pj-showdone'){ui.pjDone=!ui.pjDone;render();}
  else if(a==='pj-det'){ui.pjDet=!ui.pjDet;render();}
  else if(a==='pj-delask'){ui.pjDel=id||null;render();}
  else if(a==='pj-del'){state.projects=state.projects.filter(function(x){return x.id!==id;});actRemove('p'+id);ui.projId=null;ui.pjDel=null;commit();}
  else if(a==='pj-finish'){pjFinish(id);}
  else if(a==='pj-st'){var pj=pjById(id),v=b.dataset.v;if(pj&&pj.status!==v){if(v==='done')pjFinish(id);else if(pj.status==='done')pjReopen(pj,v);else{pj.status=v;pjLog(pj,'Status: '+PJST[v]);commit();}}}
  else if(a==='pj-tt'){var pp=pjById(b.dataset.pid),tt=pp&&pp.tasks.filter(function(x){return x.id===b.dataset.tid;})[0];if(tt){if(pp.status==='done'){toast('Reopen the project to change its tasks');return;}tt.done=!tt.done;if(tt.done)tt.st='';tt.ups=(tt.ups||[]).concat([{ts:Date.now(),st:'',txt:tt.done?'Done':'Reopened'}]).slice(-40);if(tt.done&&(tt.subs||[]).some(function(u){return !u.done;}))toast('Done. Some steps are still open');commit();}}
  else if(a==='pj-sub'){ui.pjOpen=ui.pjOpen===b.dataset.tid?null:b.dataset.tid;ui.focusPj=ui.pjOpen?'pjsub-in':null;render();}
  else if(a==='pj-td'){var p3=pjById(b.dataset.pid);if(p3){p3.tasks=p3.tasks.filter(function(x){return x.id!==b.dataset.tid;});commit();}}
  else if(a==='psub-del'){var p4=pjById(b.dataset.pid),t4=p4&&p4.tasks.filter(function(x){return x.id===b.dataset.tid;})[0];if(t4){t4.subs=t4.subs.filter(function(u){return u.id!==b.dataset.sid;});commit();}}
  else if(a==='freeze'){ui.modal={type:'freeze',id:id};ui.menuId=null;render();}
  else if(a==='fz-quick'){var fr=$('#fz-from'),to=$('#fz-to');var dn=$('#fz-days');if(dn)dn.value=b.dataset.n;if(fr&&to&&fr.value)to.value=FEAT.addDays(fr.value,(+b.dataset.n)-1);}
  else if(a==='unfreeze'){q=byId(id);if(q&&q.fz){var t1=today(),y1=FEAT.addDays(t1,-1);q.fz=q.fz.map(function(z){return z.f<=t1&&z.t>=t1?{f:z.f,t:y1}:z;}).filter(function(z){return z.f<=z.t;});ui.menuId=null;toast('Unfrozen: due again today');commit();}}
  else if(a==='fz-end'){q=byId(id);if(q&&q.fz&&q.fz[+b.dataset.i]){var z=q.fz[+b.dataset.i],t0=today();if(z.f<=t0){var y0=FEAT.addDays(t0,-1);if(z.f<=y0)z.t=y0;else q.fz.splice(+b.dataset.i,1);}else q.fz.splice(+b.dataset.i,1);ui.modal={type:'freeze',id:id};toast('Freeze ended');commit();}}
  else if(a==='status'){ui.modal={type:'status',qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''};render();}
  else if(a==='st-clear'){var T=stTarget({qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''});if(T){T.o.st='';T.o.ups=(T.o.ups||[]).concat([{ts:Date.now(),st:'',txt:'Status cleared'}]).slice(-40);ui.modal={type:'status',qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''};commit();}}
  else if(a==='close'){ui.modal=null;render();}
  else if(a==='enter'){if(!bUnlocked(+id))return;ui.arena=+id;window.scrollTo(0,0);render();}
  else if(a==='arena-back'){ui.arena=null;window.scrollTo(0,0);render();}
  else if(a==='fight'){if(ui.fighting)return;var ar=$('#arena');if(ar&&window.BATTLE){fightBoss(+id);}else if(ar){ui.fighting=true;ar.classList.add('clash');setTimeout(function(){ui.fighting=false;fightBoss(+id);},750);}else fightBoss(+id);}
  else if(a==='pet'){state.companion=id;toast(COMP.boostParts(COMP.boostOf(id)).join(' · '));commit();}
  else if(a==='skin'){state.skin=id;applyTheme();commit();}
  else if(a==='cq'){ui.cq=id;render();}
  else if(a==='saveq'){state=FEAT.toggleSaveQuote(state,id);commit();}
  else if(a==='uistyle'){state.ui=id;applyTheme();commit();}
  else if(a==='theme'){state.theme=id;state.themeChosen=true;applyTheme();commit();}
  else if(a==='jdate'){ui.jDate=id;ui.jEdit=null;ui.jDraft='';render();}
  else if(a==='jweek'){ui.jDate=FEAT.addDays(ui.jDate||today(),+id);ui.jEdit=null;render();}
  else if(a==='mood'){ui.jMood=+id;var ta=$('#j-text'),tg=$('#j-tags');if(ta)ui.jDraft=ta.value;if(tg)ui.jTags=tg.value;if(ui.jEdit){var en=state.journal.filter(function(x){return x.id===ui.jEdit;})[0];if(en)en.mood=+id;}render();}
  else if(a==='jedit'){ui.jEdit=id;render();}
  else if(a==='jcancel'){ui.jEdit=null;render();}
  else if(a==='jdel'){state=FEAT.journalDelete(state,id);ui.jEdit=null;commit();}
  else if(a==='fpre'){ui.fPreset=id;render();}
  else if(a==='f-start')fStart();
  else if(a==='f-pause'){var t=readTimer();if(t&&!t.pausedAt){t.pausedAt=Date.now();writeTimer(t);render();}}
  else if(a==='f-resume'){var t2=readTimer();if(t2&&t2.pausedAt){t2.paused=(t2.paused||0)+(Date.now()-t2.pausedAt);t2.pausedAt=null;writeTimer(t2);render();}}
  else if(a==='f-finish')fFinish(false);
  else if(a==='f-cancel'){writeTimer(null);render();}
  else if(a==='export'){saveFile('questlog-backup-'+today()+'.json',JSON.stringify(state),'application/json');ui.importMsg='Backup saved to your downloads.';render();}
});
document.addEventListener('change',function(e){var t=e.target;if(!state)return;
  if(t.id==='s-name'){state.name=t.value.trim().slice(0,16)||'Hero';commit();}
  else if(t.matches('input[data-act="sub"]'))toggleSub(t.dataset.id,t.dataset.sid,t.checked);
  else if(t.dataset&&t.dataset.pf){var pf=pjById(t.dataset.id);if(pf){var k=t.dataset.pf,v=t.value;if(k==='title'){v=v.trim().slice(0,80);if(!v)return;pf.title=v;}else if(k==='goal')pf.goal=v.trim().slice(0,600);else if(k==='due')pf.due=v||'';else if(k==='stat')pf.stat=v;else if(k==='effort')pf.effort=+v||3;commit();}}
  else if(t.matches('input[data-act="psub"]')){var p8=pjById(t.dataset.pid),t8=p8&&p8.tasks.filter(function(x){return x.id===t.dataset.tid;})[0],u8=t8&&(t8.subs||[]).filter(function(u){return u.id===t.dataset.sid;})[0];if(u8){u8.done=t.checked;commit();}}
  else if(t.matches('input[data-act="tsub"]')){var tk2=state.tasks.filter(function(x){return x.id===t.dataset.id;})[0],u2=tk2&&(tk2.subs||[]).filter(function(u){return u.id===t.dataset.sid;})[0];if(u2){u2.done=t.checked;commit();}}
  else if(t.id==='f-kind'||t.id==='f-effort'||(t.dataset&&t.dataset.req!==undefined))updatePrev();
  else if(t.id==='f-stat')ui.fStat=t.value;
  else if(t.id==='s-lang'){try{localStorage.setItem('ql-speech-lang',t.value);}catch(x){}if(DICT.on){var tg=DICT.target;dictStop();dictToggle(tg);}}
  else if(t.id==='ics-in'){var f2=t.files[0];if(!f2)return;var r2=new FileReader();r2.onload=function(){try{ui.icsMsg=icsImport(String(r2.result));commit();}catch(x){ui.icsMsg='That file could not be read as a calendar.';render();}};r2.readAsText(f2);}
  else if(t.id==='bk-in'){var f=t.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||!Array.isArray(o.quests))throw 0;state=normalize(o);state.updatedAt=Date.now();save();applyTheme();ui.importMsg='Backup restored.';render();}catch(x){ui.importMsg='That file is not a Questlog backup.';render();}};r.readAsText(f);}});
document.addEventListener('input',function(e){var t=e.target;if(t.id==='gcid'){GC.cid=t.value.trim();try{localStorage.setItem('ql-gcid',GC.cid);}catch(x){}}if(t.id==='f-label')ui.fLabel=t.value;if(t.id==='j-text'){ui.jDraft=t.value;if(DICT.on&&DICT.target==='j-text')DICT.base=t.value;}if(t.id==='j-tags')ui.jTags=t.value;});
document.addEventListener('submit',function(e){var f=e.target;e.preventDefault();if(!state)return;var kind=f.dataset.form;
  if(kind==='quest'){var title=f.elements.title.value.trim();if(!title){f.elements.title.focus();return;}
    var picked=[].slice.call(f.querySelectorAll('input[name=stats]:checked')).map(function(i){return i.value;});if(!picked.length){toast('Pick at least one skill');return;}
    var k=f.elements.kind.value,stat=picked[0],eff=+f.elements.effort.value,due=CAD[k]?'':f.elements.due.value,tm=k==='daily'&&f.elements.time?f.elements.time.value:'',dys=k==='daily'?[].slice.call(f.querySelectorAll('input[name=days]:checked')).map(function(i){return +i.value;}):[];if(dys.length>=7)dys=[];
    if(ui.editId){var q=byId(ui.editId);if(q){q.title=title;q.stat=stat;q.stats=picked;q.effort=eff;q.due=due;q.time=tm;var rq=readReq(f,q.kind);q.lock=rq.lock;q.req=rq.req;if(q.kind==='daily')q.days=dys;var ntm=tmVal(f);if((q.tmin|0)!==ntm){q.tmin=ntm;delete state.timers['q'+q.id];}}}
    else{var n=mk(k,title,stat,eff);n.stats=picked;n.due=due;n.time=tm;n.days=dys;var rq=readReq(f,k);n.lock=rq.lock;n.req=rq.req;n.tmin=tmVal(f);state.quests.push(n);if(CAD[k]){ui.hGoal=k;}else{ui.seg='quests';ui.qtab=k;if(ui.tab==='home')ui.tab='plan';}}
    ui.form=false;ui.editId=null;commit();}
  else if(kind==='event'){var et=f.elements.title.value.trim();if(!et){f.elements.title.focus();return;}var ed=f.elements.date.value;if(!ed){f.elements.date.focus();return;}
    var etm=f.elements.time.value||'',eend=f.elements.end?f.elements.end.value:'',emin=0;if(etm&&eend){var dm=(+eend.slice(0,2)*60+ +eend.slice(3,5))-(+etm.slice(0,2)*60+ +etm.slice(3,5));if(dm<=0)dm+=1440;emin=Math.min(1440,dm);}var ef=ui.evForm&&ui.evForm.id?evById(ui.evForm.id):null;
    var etmin=tmVal(f);if(ef){ef.title=et;ef.date=ed;ef.time=etm;ef.mins=emin;if((ef.tmin|0)!==etmin){ef.tmin=etmin;delete state.timers['e'+ef.id];}}else state.events.push({id:rid(),title:et,date:ed,time:etm,done:false,note:'',mins:emin,tmin:etmin});
    ui.pDate=ed;ui.pMonth=ed.slice(0,7);ui.evForm=null;commit();}
  else if(kind==='task'){var tt0=(f.elements.title.value||'').trim();if(!tt0){f.elements.title.focus();return;}state.tasks.push({id:rid(),title:tt0.slice(0,120),date:today(),done:false,size:f.elements.size?f.elements.size.value:'n',tmin:tmVal(f)});ui.focusTask=true;commit();}
  else if(kind==='tsub'){var tk4=state.tasks.filter(function(x){return x.id===f.dataset.id;})[0],v4=(f.elements.sub.value||'').trim();if(!tk4||!v4)return;tk4.subs=(tk4.subs||[]).concat([{id:rid(),title:v4.slice(0,80),done:false}]).slice(0,20);ui.tsOpen=tk4.id;ui.focusTsub=tk4.id;commit();}
  else if(kind==='pjnew'){var pt=(f.elements.title.value||'').trim();if(!pt){f.elements.title.focus();return;}var np={id:rid(),title:pt.slice(0,80),goal:(f.elements.goal.value||'').trim().slice(0,600),status:'active',due:f.elements.due.value||'',created:Date.now(),stat:f.elements.stat.value,effort:+f.elements.effort.value||3,doneAt:0,awarded:0,goldAwarded:0,ups:[],tasks:[]};pjLog(np,'Project started');state.projects.unshift(np);ui.pjNew=false;ui.projId=np.id;ui.focusPj='pjt-in';commit();}
  else if(kind==='pjtask'){var p5=pjById(f.dataset.pid),tv=(f.elements.title.value||'').trim();if(!p5||!tv)return;p5.tasks.push({id:rid(),title:tv.slice(0,120),done:false,st:'',due:f.elements.due.value||'',subs:[],ups:[]});ui.focusPj='pjt-in';commit();}
  else if(kind==='pjsub'){var p6=pjById(f.dataset.pid),t6=p6&&p6.tasks.filter(function(x){return x.id===f.dataset.tid;})[0],sv6=(f.elements.sub.value||'').trim();if(!t6||!sv6)return;t6.subs=(t6.subs||[]).concat([{id:rid(),title:sv6.slice(0,80),done:false}]).slice(0,30);ui.pjOpen=t6.id;ui.focusPj='pjsub-in';commit();}
  else if(kind==='pjup'){var p7=pjById(f.dataset.pid),tx7=(f.elements.txt.value||'').trim();if(!p7||!tx7){f.elements.txt.focus();return;}pjLog(p7,tx7.slice(0,400));toast('Update posted');commit();}
  else if(kind==='fz'){var qf=byId(f.dataset.id);if(!qf)return;var ff=f.elements.from.value,tt=f.elements.to.value;if(!ff||!tt||tt<ff){toast('Pick an end date after the start date');return;}
    qf.fz=(qf.fz||[]).concat([{f:ff,t:tt}]).slice(-12);ui.modal=null;toast('Frozen until '+dayLabel(tt));commit();}
  else if(kind==='stup'){var T2=stTarget({qid:f.dataset.qid,sid:f.dataset.sid||'',pid:f.dataset.pid||'',tid:f.dataset.tid||''});if(!T2)return;var rs=f.querySelector('input[name=st]:checked'),sv=rs?rs.value:'',tx=(f.elements.txt.value||'').trim();if(!sv&&!tx){f.elements.txt.focus();return;}
    if(sv===(T2.o.st||'')&&!tx){f.elements.txt.focus();return;}
    T2.o.ups=(T2.o.ups||[]).concat([{ts:Date.now(),st:sv,txt:tx.slice(0,400)}]).slice(-40);if(sv)T2.o.st=sv;toast('Status saved');commit();}
  else if(kind==='addsub'){var qq=byId(f.dataset.qid),v=f.elements.sub.value.trim();if(!qq||!v)return;qq.subs.push({id:rid(),title:v.slice(0,80),done:false});commit();}
  else if(kind==='journal'){var text=f.elements.text.value.trim();if(!text){f.elements.text.focus();return;}
    var tags=f.elements.tags.value.split(',').map(function(s){return s.trim();}).filter(Boolean),dk=ui.jDate||today(),mood=ui.jEdit?((state.journal.filter(function(x){return x.id===ui.jEdit;})[0]||{}).mood||ui.jMood):ui.jMood;
    if(ui.jEdit){state=FEAT.journalEdit(state,ui.jEdit,{text:text,mood:mood,tags:tags});ui.jEdit=null;}
    else{var at=dk===today()?Date.now():new Date(dk+'T12:00:00').getTime();state=FEAT.journalAdd(state,text,mood,tags,at);
      var oL=lvl(),oX=state.xp,r=FEAT.applyJournalXp(state,dk,Date.now());state=r.state;if(r.award)afterApply(oX,oL,'Journal entry',r.award.xp,r.award.stat);ui.jDraft='';ui.jTags='';}
    commit();}});

document.addEventListener('visibilitychange',function(){if(!V.inst)return;try{if(document.hidden){if(V.inst.pause)V.inst.pause();}else if(V.inst.resume)V.inst.resume();}catch(e){}});

/* ---------- Google Calendar sync (read-only, token stays on this device) ---------- */
var GC={cid:'',tok:null,exp:0,busy:false,last:0};
function gcLoad(){try{GC.cid=localStorage.getItem('ql-gcid')||'';var t=JSON.parse(localStorage.getItem('ql-gtok')||'null');if(t&&t.exp>Date.now()){GC.tok=t.tok;GC.exp=t.exp;}}catch(e){}}
function gcDropTok(){GC.tok=null;GC.exp=0;try{localStorage.removeItem('ql-gtok');}catch(e){}}
function gcScript(cb){if(window.google&&google.accounts&&google.accounts.oauth2)return cb(true);var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=function(){cb(true);};s.onerror=function(){cb(false);};document.head.appendChild(s);}
function softRender(){var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;render();}
function gcAuth(cb){gcScript(function(ok){if(!ok)return cb(false,'Could not load Google sign-in. Check your connection.');
  try{var c=google.accounts.oauth2.initTokenClient({client_id:GC.cid,scope:'https://www.googleapis.com/auth/calendar.readonly',
    callback:function(r){if(r&&r.access_token){GC.tok=r.access_token;GC.exp=Date.now()+((+r.expires_in||3600)-60)*1000;try{localStorage.setItem('ql-gtok',JSON.stringify({tok:GC.tok,exp:GC.exp}));}catch(e){}cb(true);}else cb(false,'Sign-in failed'+(r&&r.error?': '+r.error:'')+'.');},
    error_callback:function(){cb(false,'Sign-in was cancelled or the pop-up was blocked.');}});
   c.requestAccessToken({prompt:''});}catch(e){cb(false,'Google sign-in failed.');}});}
function gcSync(interactive){if(!GC.cid||GC.busy||!state)return;
  if(GC.tok&&GC.exp>Date.now())return gcFetch();
  if(!interactive){ui.gMsg='Google sign-in expired. Tap the sync button to reconnect.';softRender();return;}
  GC.busy=true;ui.gMsg='Opening Google sign-in…';render();
  gcAuth(function(ok,err){GC.busy=false;if(ok)gcFetch();else{ui.gMsg=err;render();gcDone();}});}
function gcFetch(){GC.busy=true;ui.gMsg='Syncing…';softRender();var t=today(),min=new Date(FEAT.addDays(t,-7)+'T00:00:00').toISOString(),max=new Date(FEAT.addDays(t,181)+'T00:00:00').toISOString(),all=[];
  function page(pt){var u='https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&orderBy=startTime&maxResults=250&timeMin='+encodeURIComponent(min)+'&timeMax='+encodeURIComponent(max)+(pt?'&pageToken='+encodeURIComponent(pt):'');
    fetch(u,{headers:{Authorization:'Bearer '+GC.tok}}).then(function(r){if(r.status===401||r.status===403){gcDropTok();throw new Error('auth'+r.status);}if(!r.ok)throw new Error('http');return r.json();})
    .then(function(j){all=all.concat(j.items||[]);if(j.nextPageToken&&all.length<2500)page(j.nextPageToken);else gcApply(all);})
    .catch(function(e){GC.busy=false;ui.gMsg=/^auth401/.test(e.message)?'Google sign-in expired. Tap Sync to reconnect.':/^auth403/.test(e.message)?'Google refused access. Check that the Calendar API is enabled and your account is a test user.':'Could not reach Google Calendar. It will retry.';softRender();gcDone();});}
  page();}
function gcApply(items){var prev={},from=FEAT.addDays(today(),-7),out=[];state.events.forEach(function(e){if(e.src==='google')prev[e.uid]=e;});
  function ev(it,title,d,time,mins){var uid='g:'+it.id+'@'+d,old=prev[uid];return {id:old?old.id:rid(),title:title,date:d,time:time,done:old?old.done:false,note:old?old.note:'',uid:uid,src:'google',sh:old?old.sh||0:0,shDay:old?old.shDay||'':'',gold:old?old.gold||0:0,gxp:old?old.gxp||0:0,gxpDay:old?old.gxpDay||'':'',mins:mins||0,tmin:old?old.tmin||0:0};}
  items.forEach(function(it){if(it.status==='cancelled')return;var title=(it.summary||'(No title)').slice(0,80),s=it.start||{},e=it.end||{};
    if(s.date){var d=s.date,end=e.date||FEAT.addDays(d,1),n=0;while(d<end&&n<14){out.push(ev(it,title,d,''));d=FEAT.addDays(d,1);n++;}}
    else if(s.dateTime){var dt=new Date(s.dateTime);var en=e.dateTime?new Date(e.dateTime):null,mn=en?Math.round((en-dt)/60000):0;out.push(ev(it,title,ymd(dt),pad(dt.getHours())+':'+pad(dt.getMinutes()),mn>0?Math.min(1440,mn):0));}});
  var key=function(e){return e.date+'|'+e.time+'|'+e.title;},gk={};out.forEach(function(e){gk[key(e)]=1;});
  state.events=state.events.filter(function(e){if(e.src==='google')return e.date<from;return !(e.uid&&e.date>=from&&gk[key(e)]);}).concat(out);
  GC.busy=false;GC.last=Date.now();state.updatedAt=Date.now();save();var d2=new Date();ui.gMsg='Synced '+out.length+' event'+(out.length===1?'':'s')+' at '+pad(d2.getHours())+':'+pad(d2.getMinutes())+'.';softRender();gcDone();}
function gcOff(){try{if(GC.tok&&window.google&&google.accounts&&google.accounts.oauth2)google.accounts.oauth2.revoke(GC.tok,function(){});}catch(e){}
  gcDropTok();state.events=state.events.filter(function(e){return e.src!=='google';});ui.gMsg='Disconnected. Synced events were removed.';commit();}
function gcCard(){var n=state.events.filter(function(e){return e.src==='google';}).length,on=GC.tok&&GC.exp>Date.now();
  return '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">Google Calendar sync</span><span class="small muted">'+(on?'connected':GC.cid?'needs sign-in':'not set up')+'</span></div>'+
   '<p class="small muted" style="margin:6px 0 10px">Reads your primary calendar (read-only) every time you open the app and every few minutes while it is open. Your calendar goes straight from Google to this device. Changes to events in this app are overwritten by the next sync.</p>'+
   '<label class="f"><span class="cap">Google client ID</span><input type="text" id="gcid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="123456-abc.apps.googleusercontent.com" value="'+esc(GC.cid)+'"></label>'+
   '<div class="row" style="margin-top:10px"><button class="btn pri" data-act="gc-sync">'+(on?'Sync now':'Connect and sync')+'</button>'+((GC.cid||n)?'<button class="btn" data-act="gc-off">Disconnect</button>':'')+'</div>'+
   '<p class="small" role="status" style="margin-top:8px">'+esc(ui.gMsg||(n?n+' synced events':''))+'</p>'+
   '<details style="margin-top:6px"><summary class="small">How to get a client ID (about 10 minutes, once)</summary><ol class="small muted" style="padding-left:18px;margin:8px 0;display:grid;gap:6px">'+
   '<li>Open console.cloud.google.com and create a project.</li><li>APIs and Services, Library: enable <b>Google Calendar API</b>.</li><li>OAuth consent screen (Google Auth Platform): type External. Add your own Google account as a test user. Add the scope <b>calendar.readonly</b>.</li><li>Credentials, Create credentials, OAuth client ID, type <b>Web application</b>.</li><li>Under Authorized JavaScript origins add <b>https://bodeankapp.github.io</b> (no slash at the end).</li><li>Copy the client ID, paste it above and tap Connect. Pick your account and allow read-only access.</li></ol></details></div>';}
function gcBtn(){if(!GC.cid)return '';var need=!(GC.tok&&GC.exp>Date.now());return '<button class="syncb'+(GC.busy?' spin':'')+(need?' need':'')+'" data-act="gc-sync" aria-label="'+(need?'Reconnect and sync Google Calendar':'Sync Google Calendar')+'"'+(GC.busy?' disabled':'')+'>'+ic('sync')+'</button>';}
function gcDone(){if(ui.tab!=='more'&&ui.gMsg)toast(ui.gMsg);}
function gcBar(){if(!GC.cid)return '';var on=GC.tok&&GC.exp>Date.now();
  return '<div class="row sp" style="margin:4px 0 8px"><span class="small muted">Google Calendar '+(on?(GC.last?'synced '+pad(new Date(GC.last).getHours())+':'+pad(new Date(GC.last).getMinutes()):'connected'):'needs sign-in')+'</span><button class="btn sm" data-act="gc-sync">'+(on?'Sync':'Reconnect')+'</button></div>';}
gcLoad();
/* ---------- boot ---------- */
state=load();if(!state)state=normalize(seed());ui.seenLv=lvl();
applyTheme();try{commit();}catch(e){render();} /* check achievements against the saved history on every start */
if(GC.cid){gcScript(function(){});gcSync(false);setInterval(function(){if(!document.hidden)gcSync(false);},300000);document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-GC.last>60000)gcSync(false);});}
document.addEventListener('input',function(e){var t=e.target;if(!t||!t.id||t.id.indexOf('fz-')!==0)return;var dn=$('#fz-days'),fr=$('#fz-from'),to=$('#fz-to');if(!dn||!fr||!to||!fr.value)return;if(t.id==='fz-days'){var n=Math.max(1,Math.min(365,+dn.value||0));if(dn.value!=='')to.value=FEAT.addDays(fr.value,n-1);}else if(to.value&&to.value>=fr.value){dn.value=Math.round((new Date(to.value+'T12:00:00')-new Date(fr.value+'T12:00:00'))/864e5)+1;}});
setInterval(tmCheck,1000);document.addEventListener('visibilitychange',function(){tmCheck();if(!document.hidden&&state&&touchLogin())commit();});tmCheck();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
window.__ql={get state(){return state;},set state(v){state=v;},render:render,commit:commit};
})();
