/* Herobit: the Tools page (More > Tools) and the workout tracker on it. Loaded after app-quests.js, before app-boot.js; shares the global scope.

   state.wo = {u:'kg'|'lb', g:workouts a week, p:[own workouts], h:[finished workouts, oldest first], c:the one going on now or absent,
               b:{exercise:[weight,reps]} bests of workouts that fell off the list, r:rest in seconds (absent = 90), ro:1 = rest timer off, xd:day the XP was paid, pay:what was paid, to take it back}
   p: {id, n:name, d:[weekdays, 0 = Sunday], x:[[exercise, sets, reps], ..]}
   h: {id, d:day, n:name, p:id of the own workout, m:minutes, b:new bests, x:[[exercise, [weight,reps,weight,reps,..]], ..]}
   c: {id, d, n, p, t:started, e:last tick, x:[{n:exercise, s:[[weight or null, reps or null, 1 = done], ..]}, ..]}
   Weights are always kept in kg (2 decimals), so switching kg/lb changes nothing that was saved. state.wo only exists once the page was opened. */
'use strict';
var WO={MAXH:400,MAXP:20,MAXX:20,MAXS:15,LB:2.20462};
ICONS.tools='M14.700 6.300a4 4 0 0 0-5.200 5.200L4 17v3h3l5.500-5.500a4 4 0 0 0 5.200-5.200l-2.700 2.700-2.500-.5-.5-2.500z';
ICONS.dumb='M3 9.500v5M6 6.500v11M18 6.500v11M21 9.500v5M6 12h12';
ACTK.workout='Workout';ACTN.workout='workout';

/* ---------- exercises: name, kind ('' weight and reps, b own body with optional weight, t seconds, m minutes) ---------- */
var WOX=[['Chest',['Bench press','Incline bench press','Dumbbell bench press','Incline dumbbell press','Chest press machine','Cable fly','Dumbbell fly','Push-ups|b','Dips|b']],
 ['Back',['Deadlift','Barbell row','Dumbbell row','Seated cable row','Lat pulldown','T-bar row','Pull-ups|b','Chin-ups|b','Back extension|b','Shrugs']],
 ['Legs',['Squat','Front squat','Goblet squat','Leg press','Hack squat','Romanian deadlift','Leg extension','Leg curl','Bulgarian split squat','Hip thrust','Standing calf raise','Seated calf raise','Bodyweight squat|b','Lunges|b','Step-ups|b','Glute bridge|b']],
 ['Shoulders',['Overhead press','Dumbbell shoulder press','Arnold press','Lateral raise','Front raise','Reverse fly','Face pull','Upright row']],
 ['Arms',['Barbell curl','Dumbbell curl','Hammer curl','Preacher curl','Cable curl','Triceps pushdown','Skull crusher','Overhead triceps extension','Close-grip bench press','Wrist curl']],
 ['Core',['Plank|t','Side plank|t','Crunches|b','Sit-ups|b','Hanging leg raise|b','Russian twist|b','Cable crunch','Dead bug|b']],
 ['Cardio',['Treadmill|m','Rowing machine|m','Exercise bike|m','Cross trainer|m','Kettlebell swing','Jumping jacks|t','Burpees|b','Farmer\'s walk|t']]];
var WOK={};WOX=WOX.map(function(g){return [g[0],g[1].map(function(x){var a=x.split('|');WOK[a[0].toLowerCase()]=a[1]||'';return a[0];})];});
function woKind(n){return WOK[String(n).toLowerCase()]||'';}

/* ---------- data ---------- */
function woFresh(){return {u:'kg',g:3,h:[],p:[
  {id:'full',n:'Full body',d:[],x:[['Squat',3,8],['Bench press',3,8],['Barbell row',3,8],['Overhead press',3,10],['Plank',3,30]]},
  {id:'push',n:'Push',d:[],x:[['Bench press',3,8],['Overhead press',3,8],['Incline dumbbell press',3,10],['Lateral raise',3,12],['Triceps pushdown',3,12]]},
  {id:'pull',n:'Pull',d:[],x:[['Deadlift',3,5],['Lat pulldown',3,10],['Seated cable row',3,10],['Face pull',3,12],['Dumbbell curl',3,12]]},
  {id:'legs',n:'Legs',d:[],x:[['Squat',3,8],['Romanian deadlift',3,10],['Leg press',3,10],['Leg curl',3,12],['Standing calf raise',3,15]]},
  {id:'home',n:'At home',d:[],x:[['Push-ups',3,10],['Bodyweight squat',3,15],['Lunges',3,10],['Glute bridge',3,15],['Plank',3,30]]}]};}
function wo(){return state.wo||(state.wo=woFresh());}
function woW(v){v=+v;return v>0?Math.min(9999,Math.round(v*100)/100):0;}
function woR(v){v=Math.round(+v);return v>0?Math.min(9999,v):0;}
/* called by normalize(): keeps what is right, drops what is broken, and gives the same answer every time */
function woNorm(s){var w=s.wo;if(w===undefined)return;if(!w||typeof w!=='object'||Array.isArray(w)){delete s.wo;return;}
  var DK=/^\d{4}-\d{2}-\d{2}$/,arr=function(a){return Array.isArray(a)?a:[];},nm=function(x,n){return String(x==null?'':x).trim().slice(0,n||40);},o={u:w.u==='lb'?'lb':'kg',g:Math.max(1,Math.min(7,Math.round(+w.g)||3))},b={},ids={},one=function(x){if(!x||!x.id||ids[x.id])return false;ids[x.id]=1;return true;};
  o.p=arr(w.p).filter(one).slice(0,WO.MAXP).map(function(p){return {id:String(p.id),n:nm(p.n)||'Workout',d:[1,2,3,4,5,6,0].filter(function(d){return arr(p.d).indexOf(d)>=0;}),
    x:arr(p.x).filter(function(x){return Array.isArray(x)&&nm(x[0]);}).slice(0,WO.MAXX).map(function(x){return [nm(x[0]),Math.max(1,Math.min(WO.MAXS,Math.round(+x[1])||3)),woR(x[2])||10];})};});
  o.h=arr(w.h).filter(function(h){return h&&DK.test(h.d||'')&&one(h);}).map(function(h){var r={id:String(h.id),d:h.d,n:nm(h.n)||'Workout',p:nm(h.p),m:Math.min(600,woR(h.m)),x:arr(h.x).filter(function(x){return Array.isArray(x)&&nm(x[0])&&Array.isArray(x[1]);}).slice(0,WO.MAXX).map(function(x){return [nm(x[0]),x[1].slice(0,WO.MAXS*2-x[1].length%2).map(function(v,i){return i%2?woR(v):woW(v);})];})};if(+h.b>0)r.b=woR(h.b);return r;}).filter(function(h){return h.x.length;});
  if(w.b&&typeof w.b==='object'&&!Array.isArray(w.b))Object.keys(w.b).slice(0,200).forEach(function(k){if(Array.isArray(w.b[k]))b[nm(k)]=[woW(w.b[k][0]),woR(w.b[k][1])];});o.b=b;
  if(w.c&&Array.isArray(w.c.x)&&w.c.id)o.c={id:String(w.c.id),d:DK.test(w.c.d||'')?w.c.d:today(),n:nm(w.c.n)||'Workout',p:nm(w.c.p),t:+w.c.t||0,e:+w.c.e||0,x:w.c.x.filter(function(x){return x&&nm(x.n)&&Array.isArray(x.s);}).slice(0,WO.MAXX).map(function(x){return {n:nm(x.n),s:x.s.filter(Array.isArray).slice(0,WO.MAXS).map(function(t){return [t[0]==null?null:woW(t[0]),t[1]==null?null:woR(t[1]),t[2]?1:0];})};})};
  if(+w.r>0)o.r=rtClamp(w.r);if(w.ro)o.ro=1;if(DK.test(w.xd||''))o.xd=w.xd;if(w.pay&&typeof w.pay==='object'&&DK.test(w.pay.d||'')&&w.pay.id)o.pay=w.pay;
  s.wo=o;woTrim(o);}
/* newest last; past the limit the oldest go, but their bests stay known */
function woTrim(w){w.h=w.h.map(function(h,i){return [h,i];}).sort(function(a,b){return a[0].d<b[0].d?-1:a[0].d>b[0].d?1:a[1]-b[1];}).map(function(x){return x[0];});
  while(w.h.length>WO.MAXH){w.b=w.b||{};w.h.shift().x.forEach(function(x){var t=woTop(x[1]);if(woMore(t,w.b[x[0]]))w.b[x[0]]=t;});}}
function woSave(){state.updatedAt=Date.now();save();}
function woPreset(id){return wo().p.filter(function(p){return p.id===id;})[0];}

/* ---------- numbers ---------- */
function woU(){return wo().u;}
function woShow(kg){return woU()==='lb'?Math.round(kg*WO.LB*10)/10:kg;}
function woRead(t){t=String(t).replace(',','.').replace(/[^\d.]/g,'');if(t===''||t==='.')return null;var v=parseFloat(t)||0;return woW(woU()==='lb'?v/WO.LB:v);}
function woMore(a,b){return !b||a[0]>b[0]||(a[0]===b[0]&&a[1]>b[1]);} /* heavier wins, then more reps */
function woTop(f){var t=[0,0],i;for(i=0;i<f.length;i+=2)if(woMore([f[i],f[i+1]],t))t=[f[i],f[i+1]];return t;}
function woFind(h,n){var k=n.toLowerCase(),i;for(i=0;i<h.x.length;i++)if(h.x[i][0].toLowerCase()===k)return h.x[i][1];return null;}
/* the workouts before this one (all of them when it is not finished yet), so an old workout is compared with what came before it */
function woPrior(id){var h=wo().h,i;for(i=0;i<h.length;i++)if(h[i].id===id)return h.slice(0,i);return h;}
function woLast(n,id){var h=woPrior(id),i,f;for(i=h.length-1;i>=0;i--)if((f=woFind(h[i],n)))return f;return null;}
function woBest(n,id){var b=null,o=wo().b||{};Object.keys(o).forEach(function(k){if(k.toLowerCase()===n.toLowerCase())b=o[k];});woPrior(id).forEach(function(h){var f=woFind(h,n),t=f&&woTop(f);if(t&&woMore(t,b))b=t;});return b;}
function woVol(h){var v=0;h.x.forEach(function(x){var k=woKind(x[0]),i;if(k==='t'||k==='m')return;for(i=0;i<x[1].length;i+=2)v+=x[1][i]*x[1][i+1];});return v;}
function woSets(h){return h.x.reduce(function(n,x){return n+x[1].length/2;},0);}
function woSetT(n,w,r){var k=woKind(n);return k==='t'?r+' sec':k==='m'?r+' min':w>0?woShow(w)+' '+woU()+' × '+r:r+' reps';}
function woVolT(v){return fmtN(woShow(v))+' '+woU();}
function woPl(n,t){return n+' '+t+(n===1?'':'s');}
function woWeek(mon){var end=FEAT.addDays(mon,6);return wo().h.filter(function(h){return h.d>=mon&&h.d<=end;});}
function woTicks(c){var n=0,d=0;c.x.forEach(function(x){x.s.forEach(function(s){n++;if(s[2])d++;});});return [d,n];}

/* ---------- small parts ---------- */
function woHead(t,act,right){return '<div class="wo-hd"><button class="btn sm" data-act="'+act+'">‹ Back</button><h2 class="disp">'+esc(t)+'</h2>'+(right||'')+'</div>';}
function woShH(t,p){return '<div class="is-h"><div><h2>'+esc(t)+'</h2>'+(p?'<p>'+p+'</p>':'')+'</div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>';}
function woStep(act,id,val,lab){return '<div class="wo-stp"><button data-act="'+act+'" data-id="'+id+'" data-s="-1" aria-label="Less: '+esc(lab)+'">−</button><span><b class="num">'+val+'</b> '+esc(lab)+'</span><button data-act="'+act+'" data-id="'+id+'" data-s="1" aria-label="More: '+esc(lab)+'">+</button></div>';}
/* the points of one exercise: heaviest weight per workout, or most reps when there is no weight */
function woPts(n){var l=[],any=false;wo().h.forEach(function(h){var f=woFind(h,n);if(!f)return;var t=woTop(f),m=0,i;for(i=1;i<f.length;i+=2)m=Math.max(m,f[i]);if(t[0]>0)any=true;l.push([h.d,t[0],m]);});
  return {w:any,l:l.filter(function(p){return !any||p[1]>0;}).slice(-20).map(function(p){return [p[0],any?woShow(p[1]):p[2]];})};}
function woLine(P,W,H){var v=P.l.map(function(p){return p[1];}),lo=Math.min.apply(0,v),hi=Math.max.apply(0,v),n=v.length,pt=v.map(function(y,i){return [Math.round((6+(W-12)*(n>1?i/(n-1):1))*10)/10,Math.round((hi===lo?H/2:H-6-(H-12)*(y-lo)/(hi-lo))*10)/10];}),e=pt[n-1];
  return '<svg class="wo-ln" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true">'+(n>1?'<polyline points="'+pt.map(function(p){return p.join();}).join(' ')+'"/>':'')+'<circle cx="'+e[0]+'" cy="'+e[1]+'" r="4"/></svg>';}

/* ---------- Tools, and the bar that leads back to a workout that is going on ---------- */
function toolOf(id){return id==='workouts'||id==='projects'||id==='suggest'||id==='oldq'||subHome(id)==='journal'?'tools':null;}
function toolsView(){var c=state.wo&&state.wo.c,pj=state.projects.filter(function(p){return p.status!=='done';}).length,oq=oldQuests().length,row=function(id,i,t,s){return '<li><button class="mrow" data-act="go" data-id="'+id+'">'+ic(i)+'<span style="display:grid;gap:2px;min-width:0"><span>'+t+'</span><span class="small muted">'+s+'</span></span><span class="chev">'+ic('chev')+'</span></button></li>';};
  return backBar('Tools')+'<div class="card"><ul class="menu">'+row('workouts','dumb','Workouts',c?esc(c.n)+' is still open':'Plan your week · Log sets · Progress')+row('journal','journal','Journal','Write · Adventure log · Quotes')+row('projects','folder','Projects',pj?pj+' to finish':'Big jobs in small tasks')+row('suggest','bulb','Quest ideas','Habits and goals picked for you')+(oq?row('oldq','quests','Old quests',oq+' still open'):'')+'</ul></div>';}
function woBar(){var c=state.wo&&state.wo.c,t;if(!c||(ui.tab==='more'&&(ui.sub==='workouts'||ui.sub==='tools')))return '';t=woTicks(c);
  return '<button class="wo-bar" data-act="wo-open">'+ic('dumb')+'<span><b>'+esc(c.n)+'</b> '+t[0]+' of '+woPl(t[1],'set')+'</span><em>Continue</em></button>';}

/* ---------- the Workouts page ---------- */
var WOD=['Su','Mo','Tu','We','Th','Fr','Sa'],WODL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function workoutsView(){var w=wo(),v=ui.wv||'home';
  if(v==='log'&&w.c)return woLog();if(v==='edit'&&woPreset(ui.woEd))return woEdit();if(v==='past'&&ui.woPast)return woPastV();if(v==='pick'&&woOwner())return woPick();
  ui.wv='home';var tb=ui.wt||'plan';
  return woHead('Workouts','wo-out','<button class="wo-gear" data-act="wo-set" aria-label="Weekly goal, rest timer and unit">'+ic('gear')+'</button>')+
   '<div class="seg" role="group" aria-label="Workouts sections">'+[['plan','This week'],['hist','History'],['prog','Progress']].map(function(x){return '<button class="sg" data-act="wo-tab" data-id="'+x[0]+'" aria-pressed="'+(x[0]===tb)+'">'+x[1]+'</button>';}).join('')+'</div>'+
   (tb==='hist'?woHist():tb==='prog'?woProg():woPlan());}
function woPlan(){var w=wo(),t=today(),mon=monday(),wk=woWeek(mon),n=wk.length,v=0,i,cells='',next=null,td=new Date().getDay(),any=w.p.some(function(p){return p.d.length;});wk.forEach(function(h){v+=woVol(h);});
  for(i=0;i<7;i++){var dk=FEAT.addDays(mon,i),wd=(i+1)%7,did=wk.filter(function(h){return h.d===dk;}),pl=w.p.filter(function(p){return p.d.indexOf(wd)>=0;}),open=pl.filter(function(p){return !did.some(function(h){return h.p===p.id;});}),nm=did.length?did.map(function(h){return h.n;}):pl.map(function(p){return p.n;});
    cells+='<button class="wo-d'+(did.length?' ok':pl.length?' pl':'')+(dk===t?' td':'')+(dk<t?' old':'')+'" data-act="wo-day" data-id="'+wd+'" aria-label="'+WODL[wd]+': '+(nm.length?esc(nm.join(', '))+(did.length?', done':', planned'):'nothing planned')+'"><span>'+WOD[wd]+'</span><i>'+(did.length?ic('check'):'')+'</i><em>'+(nm.length?esc(nm[0])+(nm.length>1?' +'+(nm.length-1):''):'')+'</em></button>';
    if(dk===t&&open.length)next=open[0];}
  var go=w.c?'<button class="btn pri full" data-act="wo-open">Continue '+esc(w.c.n)+'</button>':next?'<button class="btn pri full" data-act="wo-start" data-id="'+next.id+'">Start '+esc(next.n)+'</button>':'';
  if(!go&&any){var done=wk.some(function(h){return h.d===t;}),nx=null;for(i=1;i<=7&&!nx;i++)w.p.forEach(function(p){if(!nx&&p.d.indexOf((td+i)%7)>=0)nx=[p,(td+i)%7,i];});
    go='<p class="wo-rest">'+(done?'Done for today.':'Nothing planned today.')+(nx?' Next: <b>'+esc(nx[0].n)+'</b> '+(nx[2]===1?'tomorrow':'on '+WODL[nx[1]])+'.':'')+'</p>';}
  return '<div class="card wo-wk"><div class="wo-days">'+cells+'</div>'+(any||n?'':'<p class="small muted wo-tip">Tap a day to plan a workout on it.</p>')+
    '<button class="wo-goal" data-act="wo-set"><span class="row sp"><b>'+(n>=w.g?'Goal reached: '+woPl(n,'workout'):n+' of '+woPl(w.g,'workout'))+'</b><span class="small muted num">'+(v>0?woVolT(v)+' lifted':'')+'</span></span><span class="bar"><i style="width:'+Math.min(100,Math.round(100*n/w.g))+'%"></i></span></button>'+woGoals().map(woGoalRow).join('')+'</div>'+
   (go?'<div class="wo-go">'+go+'</div>':'')+
   '<div class="sech"><span class="cap">My workouts</span><button class="linkb" data-act="wo-new">+ New</button></div>'+
   (w.p.length?'<div class="card wo-ls">'+w.p.map(function(p){return '<div class="wo-p"><button data-act="wo-edit" data-id="'+p.id+'" aria-label="Change '+esc(p.n)+'"><b>'+esc(p.n)+'</b><span class="small muted">'+woPl(p.x.length,'exercise')+(p.d.length?' · '+p.d.map(function(d){return WOD[d];}).join(', '):'')+'</span></button>'+(w.c||!p.x.length?'':'<button class="btn sm" data-act="wo-start" data-id="'+p.id+'" aria-label="Start '+esc(p.n)+'">Start</button>')+'</div>';}).join('')+'</div>':'<p class="small muted">No workouts yet. Tap New to make one.</p>')+
   (w.c?'':'<button class="linkb wo-free" data-act="wo-start" data-id="">Start without a plan</button>');}
function woHist(){var h=wo().h.slice().reverse(),mon=monday(),out='',cur='',lim=ui.woAll?h.length:30;
  if(!h.length)return '<div class="empty">Your finished workouts will be here.</div>';
  h.slice(0,lim).forEach(function(x){var m=FEAT.mondayOf(x.d);if(m!==cur){if(cur)out+='</div>';cur=m;var wk=woWeek(m);
      out+='<div class="sech"><span class="cap">'+(m===mon?'This week':m===FEAT.addDays(mon,-7)?'Last week':'Week of '+dayLabel(m).replace(/^\S+\s/,''))+'</span><span class="small muted">'+woPl(wk.length,'workout')+'</span></div><div class="card wo-ls">';}
    var v=woVol(x);out+='<div class="wo-p"><button data-act="wo-past" data-id="'+x.id+'"><b>'+esc(x.n)+'</b><span class="small muted">'+[dayLabel(x.d),woPl(woSets(x),'set')].concat(v>0?[woVolT(v)]:[]).join(' · ')+'</span></button>'+(x.b?'<span class="wo-pr">'+ic('trophy')+x.b+'</span>':'')+'<span class="chev">'+ic('chev')+'</span></div>';});
  return out+'</div>'+(h.length>lim?'<button class="linkb wo-free" data-act="wo-all">Show all '+h.length+'</button>':'');}
function woNames(){var seen={},l=[];wo().h.slice().reverse().forEach(function(h){h.x.forEach(function(x){var k=x[0].toLowerCase();if(!seen[k]){seen[k]=1;l.push(x[0]);}});});return l;}
function woProg(){var l=woNames();if(!l.length)return '<div class="empty">Finish a workout and every exercise gets its own line here.</div>';
  return '<div class="card wo-ls">'+l.map(function(n){var b=woBest(n);var P=woPts(n);return '<div class="wo-p"><button data-act="wo-ex" data-n="'+esc(n)+'"><b>'+esc(n)+'</b><span class="small muted">Best '+woSetT(n,b[0],b[1])+'</span></button>'+(P.l.length>1?woLine(P,84,36):'')+'</div>';}).join('')+'</div>';}

/* ---------- logging: one card per exercise, one row per set ---------- */
function woOwner(){return ui.woBk==='edit'?woPreset(ui.woEd):ui.woBk==='past'?ui.woPast:wo().c;} /* what is being changed: an own workout, a past one, or the one going on */
function woC(){return ui.wv==='past'?ui.woPast:wo().c;}
function woAt(c){var a=ui.woAt,i,j;if(a&&c.x[a[0]]&&c.x[a[0]].s[a[1]])return a;if(ui.wv==='past')return null;for(i=0;i<c.x.length;i++)for(j=0;j<c.x[i].s.length;j++)if(!c.x[i].s[j][2])return [i,j];return null;}
function woVal(f,x,s){var id='wo-'+f+'-'+x+'-'+s,v=woC().x[x].s[s][f==='w'?0:1];if(ui.woRaw&&ui.woRaw[0]===id)return ui.woRaw[1];return v==null||(f==='w'&&v===0&&woKind(woC().x[x].n))?'':f==='w'?woShow(v):v;}
function woStrip(c,a){var k=woKind(c.x[a[0]].n),ws=woU()==='lb'?5:2.5,rs=k==='t'?5:1,B=function(f,s,t,l){return '<button data-act="wo-st" data-f="'+f+'" data-s="'+s+'" aria-label="'+l+'">'+t+'</button>';};
  return '<div class="wo-sp" id="wo-sp">'+(k==='t'||k==='m'?'':B('w',-ws,'−'+ws,'Less weight')+B('w',ws,'+'+ws,'More weight')+'<i></i>')+B('r',-rs,'−'+rs,'Fewer')+B('r',rs,'+'+rs,'More')+'</div>';}
function woTable(c,x,xi,at){var k=woKind(x.n),tm=k==='t'||k==='m',last=woLast(x.n,c.id),bst=woBest(x.n,c.id),pr=-1,top=bst;
  if(bst)x.s.forEach(function(s,i){if(s[2]&&s[1]>0&&woMore([s[0]||0,s[1]],top)){top=[s[0]||0,s[1]];pr=i;}});
  return '<div class="wo-t'+(tm?' tm':'')+'"><div class="wo-r wo-th"><span>Set</span><span>Last</span>'+(tm?'':'<span>'+(k==='b'?'+ ':'')+woU()+'</span>')+'<span>'+(k==='t'?'Seconds':k==='m'?'Minutes':'Reps')+'</span><span></span></div>'+
   x.s.map(function(s,i){var l=last&&last.length>i*2?[last[i*2],last[i*2+1]]:null,inp=function(f,lab){return '<input type="text" inputmode="'+(f==='w'?'decimal':'numeric')+'" id="wo-'+f+'-'+xi+'-'+i+'" class="wo-in num" value="'+woVal(f,xi,i)+'" placeholder="'+(f==='w'&&k==='b'?'0':'–')+'" maxlength="7" autocomplete="off" enterkeyhint="done" aria-label="'+lab+', set '+(i+1)+'">';},on=at&&at[0]===xi&&at[1]===i;
    return '<div class="wo-r'+(s[2]?' ok':'')+(on?' at':'')+'"><span class="num">'+(i===pr?'<i class="wo-prs" role="img" aria-label="New best">'+ic('trophy')+'</i>':i+1)+'</span><span class="num muted">'+(l?(tm||!l[0]?l[1]:woShow(l[0])+'×'+l[1]):'–')+'</span>'+(tm?'':inp('w','Weight'))+inp('r',tm?'Time':'Reps')+
     '<button class="check" data-act="wo-tick" data-x="'+xi+'" data-s="'+i+'" aria-pressed="'+!!s[2]+'" aria-label="Set '+(i+1)+' done">'+ic('check')+'</button></div>'+(on?woStrip(c,at):'');}).join('')+'</div>';}
function woCards(c){var at=woAt(c);return c.x.map(function(x,i){var all=x.s.length&&x.s.every(function(s){return s[2];});
  return '<section class="card wo-x'+(all&&ui.wv==='log'?' ok':'')+'"><button class="wo-xh" data-act="wo-ex" data-x="'+i+'" data-n="'+esc(x.n)+'" aria-label="'+esc(x.n)+': progress and options"><b>'+esc(x.n)+'</b><span aria-hidden="true">⋯</span></button>'+woTable(c,x,i,at)+
   (x.s.length<WO.MAXS?'<button class="btn full wo-add" data-act="wo-add" data-x="'+i+'">+ Add set</button>':'')+'</section>';}).join('');}
function woLog(){var c=wo().c,t=woTicks(c);
  return woHead(c.n,'wo-home','<span class="wo-ct num">'+t[0]+'/'+t[1]+' sets</span>')+(c.x.length?'':'<p class="muted wo-rest">Pick your first exercise.</p>')+'<div class="wo-xs">'+woCards(c)+'</div>'+(c.x.length?rtBar():'')+
   '<button class="btn '+(c.x.length?'':'pri ')+'full wo-more" data-act="wo-pick">+ Add exercise</button>'+
   (c.x.length?'<button class="btn '+(t[0]?'pri ':'')+'full wo-fin" data-act="wo-fin">Finish workout</button>':'')+
   (ui.woAsk==='drop'?'<div class="wo-ask"><p>Throw this workout away?</p><button class="btn dng" data-act="wo-drop">Throw away</button><button class="btn" data-act="wo-ask" data-id="">Keep it</button></div>':'<button class="linkb wo-free wo-q" data-act="wo-ask" data-id="drop">Cancel workout</button>');}
function woPastV(){var c=ui.woPast;
  return woHead(c.n,'wo-home')+'<div class="wo-two"><label class="f"><span class="cap">Name</span><input type="text" id="wo-pn" maxlength="40" autocomplete="off" value="'+esc(c.n)+'"></label><label class="f"><span class="cap">Day</span><input type="date" id="wo-pd" max="'+today()+'" value="'+c.d+'"></label></div><div class="wo-xs">'+woCards(c)+'</div>'+
   '<button class="btn full wo-more" data-act="wo-pick">+ Add exercise</button><button class="btn pri full wo-fin" data-act="wo-psave">Save changes</button>'+
   (ui.woAsk==='del'?'<div class="wo-ask"><p>Delete this workout?</p><button class="btn dng" data-act="wo-pdel">Delete</button><button class="btn" data-act="wo-ask" data-id="">Keep it</button></div>':'<button class="linkb wo-free wo-q" data-act="wo-ask" data-id="del">Delete workout</button>');}

/* ---------- making and changing your own workouts ---------- */
function woEdit(){var p=woPreset(ui.woEd);
  return woHead(ui.woNew?'New workout':'Change workout','wo-home')+'<label class="f"><span class="cap">Name</span><input type="text" id="wo-nm" maxlength="40" autocomplete="off" placeholder="Upper body" value="'+esc(ui.woNew&&p.n==='My workout'?'':p.n)+'"></label>'+
   '<div class="cap wo-lb">Every week on</div><div class="wo-wd" role="group" aria-label="Every week on">'+[1,2,3,4,5,6,0].map(function(d){return '<button data-act="wo-wd" data-id="'+d+'" aria-pressed="'+(p.d.indexOf(d)>=0)+'" aria-label="'+WODL[d]+'">'+WOD[d]+'</button>';}).join('')+'</div>'+
   (p.x.length?'<div class="cap wo-lb">Exercises</div><div class="card wo-ls">'+p.x.map(function(x,i){var k=woKind(x[0]);return '<div class="wo-e"><button class="wo-xh" data-act="wo-ex" data-x="'+i+'" data-n="'+esc(x[0])+'"><b>'+esc(x[0])+'</b><span aria-hidden="true">⋯</span></button><div>'+woStep('wo-es',i,x[1],x[1]===1?'set':'sets')+woStep('wo-er',i,x[2],k==='t'?'sec':k==='m'?'min':'reps')+'</div></div>';}).join('')+'</div>':'')+
   '<button class="btn '+(p.x.length?'':'pri ')+'full wo-more" data-act="wo-pick">+ Add exercise</button>'+(p.x.length?'<button class="btn pri full wo-fin" data-act="wo-home">Done</button>':'')+
   (ui.woAsk==='pre'?'<div class="wo-ask"><p>Delete '+esc(p.n)+'? Your history stays.</p><button class="btn dng" data-act="wo-del">Delete</button><button class="btn" data-act="wo-ask" data-id="">Keep it</button></div>':'<button class="linkb wo-free wo-q" data-act="wo-ask" data-id="pre">Delete workout</button>');}

/* ---------- the rest timer ----------
   Ticking a set starts it, the next one starts it again from full; there is only one. RT.r = {w:id of the workout, e:when it is over, t:how long it was} lives in this phone's own
   storage and not in the save: only the phone in his hand beeps. It is a moment and not a countdown, so a locked screen or a reload changes nothing.
   Android: the RestTimer plugin beeps, in front and in the background. Everywhere else, and in an app from before that plugin, the page beeps while it is on screen */
var RT={r:null,over:'',no:false,ok:false};
try{RT.r=JSON.parse(localStorage.getItem('ql-rest')||'null');}catch(e){}
function rtClamp(s){return Math.max(15,Math.min(600,Math.round(+s/15)*15||90));}
function rtLen(){return wo().r||90;}
function rtT(s){return Math.floor(s/60)+':'+pad(s%60);}
function rtP(){var P=RT.no?null:nPlug('RestTimer');return P&&typeof P.start==='function'?P:null;}
function rtCall(m,o){var P=rtP();if(P)try{Promise.resolve(P[m](o)).catch(function(){RT.no=true;});}catch(e){RT.no=true;}return !!P;}
function rtRun(){var c=state&&state.wo&&state.wo.c,r=RT.r;return r&&r.e>0&&c&&r.w===c.id?r:null;}
function rtKeep(r){RT.r=r;try{if(r)localStorage.setItem('ql-rest',JSON.stringify(r));else localStorage.removeItem('ql-rest');}catch(e){}}
function rtSet(e,t){rtKeep({w:wo().c.id,e:e,t:t});RT.over='';RT.ok=true;rtCall('start',{at:e});SND.hold(rtP()?0:e);}
function rtStart(){if(!wo().ro)rtSet(Date.now()+rtLen()*1000,rtLen()*1000);}
function rtStop(){if(RT.r){rtKeep(null);rtCall('cancel');SND.hold(0);}RT.over='';}
/* 15 seconds more or less: for the rest that is running and for every one after it */
function rtMore(d){var w=wo(),was=rtLen(),r=rtRun(),e;w.r=rtClamp(was+d*15);d=(w.r-was)*1000;woSave();if(!r||!d)return;e=r.e+d;if(e<=Date.now())rtStop();else rtSet(e,Math.max(r.t+d,e-Date.now()));}
function rtTick(){var r=RT.r,n=Date.now();if(!r||!state)return;
  if(!rtRun()){rtStop();return;} /* that workout is gone, for example finished on another phone */
  if(r.e>n){if(!RT.ok){RT.ok=true;rtCall('start',{at:r.e});}rtDraw();return;}
  rtKeep(null);SND.hold(0);if(n-r.e<60e3)RT.over=r.w;if(!rtP()&&n-r.e<2500)SND.beep();rtDraw(true);}
function rtBar(){var r=rtRun(),off=!!wo().ro,over=!r&&RT.over===wo().c.id,s=r?Math.max(0,Math.ceil((r.e-Date.now())/1000)):rtLen(),B=function(d,t){return '<button data-act="wo-rt" data-s="'+d+'" aria-label="'+t+'">'+(d<0?'\u2212':'+')+'15</button>';};
  return '<div class="wo-rt'+(r?' on':over?' over':'')+'" id="wo-rt" role="group" aria-label="Rest timer">'+(r?'<i id="wo-rtf" style="width:'+rtPct(r)+'%"></i>':'')+
    '<span><small'+(over?' role="status"':'')+'>'+(r?'Rest':over?'Rest is over':'Rest timer')+'</small><b class="num" id="wo-rtt">'+(over?'Next set!':off&&!r?'Off':rtT(s))+'</b></span>'+(off&&!r?'':B(-1,'15 seconds less')+B(1,'15 seconds more'))+
    (r?'<button data-act="wo-rx0">Stop</button>':'<button class="jsw" role="switch" data-act="wo-ro" aria-checked="'+!off+'" aria-label="Rest timer after every set"><i></i></button>')+'</div>';}
function rtPct(r){return Math.max(0,Math.min(100,Math.round(1000*(r.e-Date.now())/r.t)/10));}
/* only the bar, never the whole page: the keyboard may be open */
function rtDraw(all){var e=document.getElementById('wo-rt'),r=rtRun(),t,s;if(!e||!wo().c)return;if(all||!r||!document.getElementById('wo-rtf')){t=document.createElement('div');t.innerHTML=rtBar();e.replaceWith(t.firstChild);return;}
  s=rtT(Math.max(0,Math.ceil((r.e-Date.now())/1000)));t=document.getElementById('wo-rtt');if(t.textContent!==s){t.textContent=s;document.getElementById('wo-rtf').style.width=rtPct(r)+'%';}}
setInterval(rtTick,200);document.addEventListener('visibilitychange',function(){if(!document.hidden)rtTick();});

/* ---------- picking exercises ---------- */
function woPickList(){var q=String(ui.woQ||'').trim(),k=q.toLowerCase(),pk=ui.woPk||[],mine=woNames(),custom=mine.filter(function(n){return !(n.toLowerCase() in WOK);}),all=0,ex=false,
    hit=function(n){return !k||k.split(/\s+/).every(function(w){return n.toLowerCase().replace(/-/g,' ').indexOf(w.replace(/-/g,' '))>=0;});},
    row=function(n){all++;if(n.toLowerCase()===k)ex=true;var on=pk.indexOf(n)>=0;return '<button class="wo-pk" data-act="wo-pk" data-n="'+esc(n)+'" aria-pressed="'+on+'"><span>'+esc(n)+'</span><i>'+(on?ic('check'):'+')+'</i></button>';},
    grp=function(t,l){l=l.filter(hit);return l.length?'<div class="cap wo-lb">'+t+'</div><div class="card wo-ls">'+l.map(row).join('')+'</div>':'';};
  var h=grp('My own',custom.concat(pk.filter(function(n){return !(n.toLowerCase() in WOK)&&custom.indexOf(n)<0;})))+WOX.map(function(g){return grp(g[0],g[1]);}).join('');
  return (k&&!ex?'<button class="btn full wo-own" data-act="wo-pk" data-own="1" data-n="'+esc(q.slice(0,40))+'">+ Add “'+esc(q.slice(0,40))+'”</button>':'')+h;}
function woPickBtn(){var n=(ui.woPk||[]).length;return n?'<button class="btn pri full" data-act="wo-pok">Add '+woPl(n,'exercise')+'</button>':'';}
function woPick(){return woHead(ui.woSwap!=null?'Swap exercise':'Add exercise','wo-pno')+'<input type="text" id="wo-q" maxlength="40" autocomplete="off" enterkeyhint="search" placeholder="Search or type your own" aria-label="Search exercises" value="'+esc(ui.woQ||'')+'"><div id="wo-list">'+woPickList()+'</div><div class="wo-pb" id="wo-pb">'+woPickBtn()+'</div>';}
function woMk(n,sets,reps){var l=woLast(n),s=[],i;for(i=0;i<sets;i++){var j=l?Math.min(i,l.length/2-1):0;s.push(l?[l[j*2],l[j*2+1],0]:[null,reps||null,0]);}return {n:n,s:s};} /* sets filled in with last time's numbers */
function woPut(names){var o=woOwner(),ed=ui.woBk==='edit',mk=function(n){var k=woKind(n),r=k==='t'?30:k==='m'?10:10;return ed?[n,k==='m'?1:3,r]:woMk(n,k==='m'?1:3,r);};
  if(ui.woSwap!=null&&names[0]){var was=o.x[ui.woSwap],nw=mk(names[0]);if(ed){nw[1]=was[1];}o.x[ui.woSwap]=nw;}else names.forEach(function(n){if(o.x.length<WO.MAXX)o.x.push(mk(n));});
  ui.wv=ui.woBk;ui.woAt=null;if(ui.wv!=='past')woSave();}

/* ---------- windows ---------- */
SHEETS.wo=function(m){var w=wo(),k=m.k;
  if(k==='day'){var d=m.d;return woShH('Every '+WODL[d],'Pick what you train. It repeats every week.')+'<div class="wo-ck">'+w.p.map(function(p){return '<button data-act="wo-dp" data-id="'+p.id+'" aria-pressed="'+(p.d.indexOf(d)>=0)+'"><span>'+esc(p.n)+'</span><i>'+ic('check')+'</i></button>';}).join('')+'</div>'+(w.p.length?'':'<p class="is-n">Make a workout first.</p>')+'<button class="btn pri full" data-act="close">Done</button>';}
  if(k==='set')return woShH('Workout settings')+'<h3>Weekly goal</h3>'+woStep('wo-g','',w.g,w.g===1?'workout a week':'workouts a week')+'<h3>Rest timer</h3><p class="is-n">Starts when you tick a set. Beeps twice when it is over.</p><div class="wo-un wo-ru"><button data-act="wo-ro" data-id="1" aria-pressed="'+!w.ro+'">On</button><button data-act="wo-ro" data-id="0" aria-pressed="'+!!w.ro+'">Off</button></div>'+(w.ro?'':woStep('wo-rt','',rtT(rtLen()),'rest'))+'<h3>Weight in</h3><div class="wo-un"><button data-act="wo-u" data-id="kg" aria-pressed="'+(w.u==='kg')+'">kg</button><button data-act="wo-u" data-id="lb" aria-pressed="'+(w.u==='lb')+'">lb</button></div><button class="btn pri full" data-act="close">Done</button>';
  if(k==='ex'){var P=woPts(m.n),b=woBest(m.n),l=P.l.length,o=m.x!=null&&ui.wv!=='home'?(ui.wv==='edit'?woPreset(ui.woEd):woC()):null,A=function(a,t,off){return '<button class="btn" data-act="'+a+'" data-x="'+m.x+'"'+(off?' disabled':'')+'>'+t+'</button>';};
    return woShH(m.n,b?'Best: '+woSetT(m.n,b[0],b[1]):'')+(l>1?'<div class="wo-ch">'+woLine(P,320,96)+'<div class="row sp small muted num"><span>'+dayLabel(P.l[0][0]).replace(/^\S+\s/,'')+': '+P.l[0][1]+(P.w?' '+woU():'')+'</span><span>'+dayLabel(P.l[l-1][0]).replace(/^\S+\s/,'')+': '+P.l[l-1][1]+(P.w?' '+woU():'')+'</span></div></div>':'<p class="is-n">'+(l?'One workout so far. The line starts at two.':'No finished workout with this yet.')+'</p>')+
     (o?'<div class="wo-ac">'+A('wo-up','Move up',m.x<1)+A('wo-dn','Move down',m.x>=o.x.length-1)+A('wo-sw','Swap exercise')+(ui.wv==='edit'?'':A('wo-rs','Remove last set',o.x[m.x]&&o.x[m.x].s.length<2))+'<button class="btn dng" data-act="wo-rx" data-x="'+m.x+'">Remove exercise</button></div>':'');}
  if(k==='fin'){var t=woTicks(w.c||{x:[]}),q=m.q&&byId(m.q),left=t[1]-t[0];if(!w.c)return '';
    return woShH('Finish workout?')+(left?'<p class="is-n">'+(left===1?'1 set is not ticked. It':left+' sets are not ticked. They')+' will not be saved.</p>':'')+
     (q&&woReq(q)?'<p class="wo-hq">With this workout you can tick off <b>'+esc(q.title)+'</b>.</p><button class="btn pri full" data-act="wo-end" data-id="'+q.id+'">Finish and tick it</button><button class="btn full" data-act="wo-end" data-id="">Only finish</button>':q?'<p class="wo-hq"><b>'+esc(q.title)+'</b> is on your list today. Was this it?</p><button class="btn pri full" data-act="wo-end" data-id="'+q.id+'">Yes, tick it too</button><button class="btn full" data-act="wo-end" data-id="">No, that is something else</button>':'<button class="btn pri full" data-act="wo-end" data-id="">Finish</button><button class="btn full" data-act="close">Keep going</button>');}
  if(k==='sum'){var s=m.s,h=w.h.filter(function(x){return x.id===s.id;})[0];if(!h)return '';var v=woVol(h),n=woWeek(FEAT.mondayOf(h.d)).length;
    return woShH(h.n+' done')+'<div class="wo-sm">'+[[woSets(h),woSets(h)===1?'set':'sets']].concat(v>0?[[fmtN(woShow(v)),woU()+' lifted']]:[]).concat(h.m?[[h.m,'min']]:[]).map(function(x){return '<div><b class="num">'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div>'+
     (s.pr.length?'<h3>New best</h3><ul class="wo-pl">'+s.pr.map(function(p){return '<li>'+ic('trophy')+'<span><b>'+esc(p[0])+'</b><br>'+woSetT(p[0],p[1],p[2])+'</span></li>';}).join('')+'</ul>':'')+
     '<p class="wo-xp">'+s.xp+'</p><p class="is-n">'+(n>=w.g?'Weekly goal reached: '+n+' of '+w.g+'.':n+' of '+woPl(w.g,'workout')+' this week.')+'</p>'+woGoals().map(woGoalRow).join('')+'<button class="btn pri full" data-act="close">Done</button>';}
  return '';};

/* ---------- start, finish, XP ---------- */
function woStart(id){var w=wo(),p=id?woPreset(id):null;ui.wt='plan';if(w.c){ui.wv='log';return;}
  w.c={id:'w'+rid(),d:today(),n:p?p.n:'Workout',p:p?p.id:'',t:Date.now(),e:0,x:p?p.x.map(function(x){return woMk(x[0],x[1],x[2]);}):[]};ui.wv='log';ui.woAt=null;woSave();}
/* a habit or quest step for training on today's list: ticking that is the reward then, so nothing is paid twice */
var WOH=/\b(gym|train(ing|en)?|work ?-?outs?|lift(ing)?|weights|strength|exercise|sports?|fitness|crossfit|sporten|sportschool|krachttraining|move for|get moving)\b/i;
function woHabits(){var c=advRuns().filter(function(x){return /^(strong|train12|pullup)$/.test(x.bp);})[0],tr=!!c;return state.quests.filter(function(q){return q.kind==='daily'&&(dueToday(q)||isDone(q))&&(!!woReq(q)||qStats(q).indexOf('body')>=0&&(WOH.test(q.title)||(tr&&advOf(q)===c)));});}
/* habits and goals that count workouts (Hard lock, app-state.js). While such a habit is open today the workout itself pays nothing: the habit does, once */
function woOpenHab(){return state.quests.filter(function(q){return q.kind==='daily'&&woReq(q)&&dueToday(q)&&!isDone(q);})[0];}
function woGoals(){return state.quests.filter(function(q){return CAD[q.kind]&&q.kind!=='daily'&&woReq(q);});}
function woGoalRow(q){var r=woReq(q),n=Math.min(woCountFor(q),r.n),ok=!isDone(q)&&!lockOn(q);
  return '<div class="wo-gl"><span><b>'+esc(q.title)+'</b><span class="small muted">'+(isDone(q)?'Ticked off':n+' of '+r.n+' '+PTXT[q.kind])+'</span></span>'+(ok?'<button class="btn sm" data-act="wo-gt" data-id="'+q.id+'" aria-label="Tick off '+esc(q.title)+'">Tick it off</button>':isDone(q)?ic('check'):'')+'</div>';}
function woFinAsk(){var c=wo().c,t=woTicks(c),h=woHabits(),paid=wo().xd===today(),q=null;
  WOPLUS=c.d;try{if(!paid&&!h.some(isDone)){q=h.filter(function(x){return !isDone(x)&&!lockOn(x);});q=q.filter(woReq)[0]||q[0];}}finally{WOPLUS='';}
  if(!t[0]){toast('Tick a set first.');return;}
  if(q||t[1]>t[0]){ui.modal={type:'wo',k:'fin',id:'fin',q:q?q.id:null};render();}else woEnd('');}
function woFlat(x){var f=[];x.s.forEach(function(s){if(s[2]&&s[1]>0)f.push(s[0]||0,s[1]);});return [x.n,f];}
function woPrs(h){var out=[];h.x.forEach(function(x){var b=woBest(x[0],h.id),t=woTop(x[1]);if(b&&woMore(t,b))out.push([x[0],t[0],t[1]]);});return out;}
/* the same exercise twice in one workout becomes one, so "last time" and bests see all of it */
function woJoin(l){var o=[],at={};l.forEach(function(x){var k=x[0].toLowerCase();if(!x[1].length)return;if(k in at)o[at[k]][1]=o[at[k]][1].concat(x[1]).slice(0,WO.MAXS*2);else{at[k]=o.length;o.push(x);}});return o;}
function woEnd(qid){var w=wo(),c=w.c;if(!c)return;var h={id:c.id,d:c.d,n:c.n,p:c.p,m:Math.min(600,Math.max(1,Math.round(((c.e||Date.now())-c.t)/6e4))),x:woJoin(c.x.map(woFlat))};if(!h.x.length){toast('Fill in the reps of a set first.');return;}
  var pr=woPrs(h),n=woSets(h),t=today(),q=qid&&byId(qid),dn=woHabits().filter(isDone)[0],s={id:h.id,pr:pr,xp:''};if(pr.length)h.b=pr.length;
  rtStop();w.h.push(h);woTrim(w);delete w.c;ui.wv='home';ui.wt='plan';ui.woAt=null;ui.modal={type:'wo',k:'sum',id:h.id,s:s};window.scrollTo(0,0);
  if(q&&!isDone(q)&&!lockOn(q)){s.xp='<b>'+esc(q.title)+'</b> is ticked too.';w.xd=t;toggleRec(q.id);return;} /* pays, saves and draws */
  if(w.xd===t)s.xp='You already got your workout XP today.';
  else if(dn)s.xp='<b>'+esc(dn.title)+'</b> already paid the XP today.';
  else if((dn=woOpenHab()))s.xp='<b>'+esc(dn.title)+'</b> gives the XP today, once you tick it.';
  else if(n<3)s.xp='A workout gives XP from 3 sets.';
  else{ /* like a habit of that length: up to 10 minutes Easy, longer Medium (about 3 minutes a set) */
    var o={},L=lvl(),xp=potTake(o,UNIT.daily*(n<4?1:2)*cbm('xp'),false,['body']),g=goldFor(xp);state.gold+=g;state.totalCompleted++;w.xd=t;w.pay={d:t,id:h.id,px:o.px,xp:xp,g:g};
    award('body',xp,h.n);actAdd('workout','w'+h.id,h.n,xp,'body');s.xp='+'+fxs(xp,L)+' XP for Body';}
  commit();}
function woUnpay(id){var w=wo(),p=w.pay;if(!p||p.id!==id||p.d!==today())return;award('body',-potBack(p,p.xp),'Undid: workout');state.gold=Math.max(0,state.gold-(p.g||0));state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('w'+id);delete w.pay;w.xd='';}

/* ---------- taps ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(b&&b.dataset.act==='go'&&b.dataset.id==='workouts'){if(state)woLeave();ui.wv='home';ui.wt='plan';ui.woAsk='';}},true); /* before app-input.js draws the page */
function woTo(v){ui.wv=v;ui.woAsk='';ui.woAt=null;ui.woRaw=null;ui.modal=null;window.scrollTo(0,0);render();}
function woLeave(){var p=state.wo&&ui.wv==='edit'&&woPreset(ui.woEd);if(p&&ui.woNew&&!p.x.length&&p.n==='My workout'){wo().p=wo().p.filter(function(x){return x!==p;});woSave();}ui.woNew=false;}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;if(a.indexOf('wo-')!==0)return;
  var id=b.dataset.id,xi=+b.dataset.x,si=+b.dataset.s,w=wo(),c,o,p,t;
  if(a==='wo-out'){ui.sub='tools';if(ui.backTab){ui.tab=ui.backTab;ui.sub=null;ui.backTab=null;}window.scrollTo(0,0);render();}
  else if(a==='wo-open'){if(ui.tab!=='more')ui.backTab=ui.tab;ui.tab='more';ui.sub='workouts';woTo('log');}
  else if(a==='wo-home'){woLeave();woTo('home');}
  else if(a==='wo-tab'){ui.wt=id;window.scrollTo(0,0);render();}
  else if(a==='wo-all'){ui.woAll=1;render();}
  else if(a==='wo-day'){ui.modal={type:'wo',k:'day',d:+id,id:'d'+id};render();}
  else if(a==='wo-dp'){p=woPreset(id);t=ui.modal.d;if(p){p.d=p.d.indexOf(t)>=0?p.d.filter(function(x){return x!==t;}):p.d.concat([t]);woOrd(p);woSave();render();}}
  else if(a==='wo-set'){ui.modal={type:'wo',k:'set',id:'set'};render();}
  else if(a==='wo-g'){w.g=Math.max(1,Math.min(7,w.g+si));woSave();render();}
  else if(a==='wo-u'){w.u=id==='lb'?'lb':'kg';woSave();render();}
  else if(a==='wo-start'){woStart(id);woTo('log');}
  /* own workouts */
  else if(a==='wo-new'){if(w.p.length>=WO.MAXP){toast('You can keep '+WO.MAXP+' workouts. Delete one first.');return;}p={id:'p'+rid(),n:'My workout',d:[],x:[]};w.p.push(p);ui.woEd=p.id;ui.woNew=true;woSave();woTo('edit');}
  else if(a==='wo-edit'){ui.woEd=id;ui.woNew=false;woTo('edit');}
  else if(a==='wo-wd'){p=woPreset(ui.woEd);t=+id;p.d=p.d.indexOf(t)>=0?p.d.filter(function(x){return x!==t;}):p.d.concat([t]);woOrd(p);woSave();render();}
  else if(a==='wo-es'){p=woPreset(ui.woEd).x[+id];p[1]=Math.max(1,Math.min(WO.MAXS,p[1]+si));woSave();render();}
  else if(a==='wo-er'){p=woPreset(ui.woEd).x[+id];t=woKind(p[0])==='t'?5:1;p[2]=Math.max(t,Math.min(999,p[2]+si*t));woSave();render();}
  else if(a==='wo-del'){w.p=w.p.filter(function(x){return x.id!==ui.woEd;});woSave();woTo('home');}
  else if(a==='wo-ask'){ui.woAsk=id;render();if(id)window.scrollTo(0,document.body.scrollHeight);}
  /* picking */
  else if(a==='wo-pick'||a==='wo-sw'){ui.woBk=ui.wv;ui.woSwap=a==='wo-sw'?xi:null;ui.woPk=[];ui.woQ='';ui.woY=window.scrollY;woTo('pick');}
  else if(a==='wo-pno'){woTo(ui.woBk);window.scrollTo(0,ui.woY||0);}
  else if(a==='wo-pk'){t=b.dataset.n;if(ui.woSwap!=null){woPut([t]);woTo(ui.wv);window.scrollTo(0,ui.woY||0);return;}
    p=ui.woPk;if(p.indexOf(t)>=0)ui.woPk=p.filter(function(x){return x!==t;});else p.push(t);if(b.dataset.own){ui.woQ='';render();}else{$('#wo-list').innerHTML=woPickList();$('#wo-pb').innerHTML=woPickBtn();}}
  else if(a==='wo-pok'){woPut(ui.woPk);woTo(ui.wv);window.scrollTo(0,ui.woBk==='edit'?document.body.scrollHeight:ui.woY||0);}
  /* sets */
  else if(a==='wo-tick'){c=woC();t=c.x[xi].s[si];ui.woRaw=null;
    if(!t[2]){var f=!t[1]?'r':t[0]==null&&woKind(c.x[xi].n)===''?'w':'';if(f){toast(f==='r'?'Fill in the reps first.':'Fill in the weight first. 0 is fine too.');t=$('#wo-'+f+'-'+xi+'-'+si);if(t)t.focus();return;}
      t[2]=1;c.e=Date.now();c.x[xi].s.forEach(function(s,i){if(i>si&&!s[2]&&s[0]==null)s[0]=t[0];}); /* the first time: carry the weight on to the next sets */
      if(ui.wv==='log')rtStart();if(typeof jBuzz==='function')jBuzz(12);}
    else t[2]=0;ui.woAt=null;if(ui.wv==='log')woSave();render();}
  else if(a==='wo-add'){c=woC();o=c.x[xi].s;t=o[o.length-1];o.push(t?[t[0],t[1],ui.wv==='past'?1:0]:[null,null,ui.wv==='past'?1:0]);ui.woAt=ui.wv==='past'?[xi,o.length-1]:null;if(ui.wv==='log')woSave();render();}
  else if(a==='wo-st'){c=woC();t=woAt(c);if(!t)return;o=c.x[t[0]].s[t[1]];ui.woRaw=null;var fl=b.dataset.f,v;
    if(fl==='w'){v=Math.max(0,Math.round((woShow(o[0]||0)+si)*100)/100);o[0]=woRead(String(v));}else o[1]=Math.max(1,woR((o[1]||0)+si));
    v=$('#wo-'+fl+'-'+t[0]+'-'+t[1]);if(v)v.value=woVal(fl,t[0],t[1]);if(ui.wv==='log')woSave();}
  else if(a==='wo-rt'){rtMore(si);if(ui.modal)render();else rtDraw(true);}
  else if(a==='wo-rx0'){rtStop();rtDraw(true);}
  else if(a==='wo-ro'){if(id?id==='0':!w.ro)w.ro=1;else delete w.ro;RT.over='';woSave();if(ui.modal)render();else rtDraw(true);}
  /* one exercise */
  else if(a==='wo-ex'){ui.modal={type:'wo',k:'ex',n:b.dataset.n,x:b.dataset.x==null?null:xi,id:b.dataset.n};render();}
  else if(a==='wo-up'||a==='wo-dn'||a==='wo-rx'||a==='wo-rs'){o=ui.wv==='edit'?woPreset(ui.woEd):woC();t=o.x[xi];ui.woAt=null;
    if(a==='wo-rx')o.x.splice(xi,1);else if(a==='wo-rs')t.s.pop();else{o.x.splice(xi,1);o.x.splice(xi+(a==='wo-up'?-1:1),0,t);}
    ui.modal=null;if(ui.wv!=='past')woSave();render();}
  /* the end */
  else if(a==='wo-fin')woFinAsk();
  else if(a==='wo-end')woEnd(id);
  else if(a==='wo-gt'){o=byId(id);if(o&&!isDone(o))toggleRec(id);}
  else if(a==='wo-drop'){rtStop();delete w.c;woSave();woTo('home');}
  /* a finished workout */
  else if(a==='wo-past'){t=w.h.filter(function(x){return x.id===id;})[0];if(!t)return;ui.woPast={id:t.id,d:t.d,n:t.n,x:t.x.map(function(x){var s=[],i;for(i=0;i<x[1].length;i+=2)s.push([x[1][i],x[1][i+1],1]);return {n:x[0],s:s};})};woTo('past');}
  else if(a==='wo-psave'){c=ui.woPast;t=w.h.filter(function(x){return x.id===c.id;})[0];o=woJoin(c.x.map(woFlat));if(!o.length){toast('Nothing is ticked. Delete the workout instead.');return;}
    if(t){t.x=o;t.n=c.n.trim().slice(0,40)||t.n;if(/^\d{4}-\d{2}-\d{2}$/.test(c.d)&&c.d<=today())t.d=c.d;woTrim(w);}woSave();ui.woPast=null;ui.wt='hist';woTo('home');toast('Saved');}
  else if(a==='wo-pdel'){id=ui.woPast.id;w.h=w.h.filter(function(x){return x.id!==id;});woUnpay(id);ui.woPast=null;ui.wt='hist';ui.wv='home';ui.woAsk='';window.scrollTo(0,0);commit();}
});
function woOrd(p){p.d=[1,2,3,4,5,6,0].filter(function(d){return p.d.indexOf(d)>=0;});}

/* ---------- typing ---------- */
var WOT=null;
document.addEventListener('input',function(e){var t=e.target,m;if(!state||!t.id||t.id.indexOf('wo-')!==0)return;
  if(t.id==='wo-q'){ui.woQ=t.value;$('#wo-list').innerHTML=woPickList();return;}
  if(t.id==='wo-pn'){ui.woPast.n=t.value;return;}if(t.id==='wo-pd'){ui.woPast.d=t.value;return;}
  if(t.id==='wo-nm'){m=woPreset(ui.woEd);if(m)m.n=t.value.trim().slice(0,40)||'My workout';}
  else if((m=/^wo-([wr])-(\d+)-(\d+)$/.exec(t.id))){var s=woC().x[+m[2]].s[+m[3]],v=woRead(t.value);ui.woRaw=[t.id,t.value];if(m[1]==='w')s[0]=v;else{v=String(t.value).replace(',','.').replace(/[^\d.]/g,'');s[1]=v===''?null:woR(v);}if(!s[1]&&s[2]&&m[1]==='r'&&ui.wv==='log')s[2]=0;}
  else return;
  if(ui.wv!=='past'){clearTimeout(WOT);WOT=setTimeout(woSave,300);}});
/* leaving a field shows the number as it was understood; Enter puts the keyboard away */
document.addEventListener('focusout',function(e){var m=/^wo-([wr])-(\d+)-(\d+)$/.exec(e.target.id||'');if(!m)return;ui.woRaw=null;var c=state&&woC();if(c&&c.x[+m[2]]&&c.x[+m[2]].s[+m[3]]){e.target.value=woVal(m[1],+m[2],+m[3]);if(ui.wv==='log'){clearTimeout(WOT);woSave();}}});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&/^wo-/.test(e.target.id||''))e.target.blur();});
/* the plus and minus buttons follow the row you tap, without drawing the page again (that would close the keyboard) */
document.addEventListener('focusin',function(e){var t=e.target,m=/^wo-[wr]-(\d+)-(\d+)$/.exec(t.id||'');if(!m)return;setTimeout(function(){try{t.select();}catch(x){}},0);
  var c=woC(),a=[+m[1],+m[2]],r=t.closest('.wo-r'),old=$('#wo-sp');if(ui.woAt&&ui.woAt[0]===a[0]&&ui.woAt[1]===a[1]&&old)return;ui.woAt=a;if(old)old.remove();
  [].forEach.call(document.querySelectorAll('.wo-r.at'),function(x){x.classList.remove('at');});r.classList.add('at');r.insertAdjacentHTML('afterend',woStrip(c,a));});
window.addEventListener('pagehide',function(){if(WOT&&state&&state.wo&&state.wo.c)save();});
