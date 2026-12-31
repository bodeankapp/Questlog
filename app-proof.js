/* Herobit: proof. The Why of the app: "You are capable of more than you think. Small things, done every day, prove it."
   1. The Proof page (Progress, first tab): what somebody really did, in real numbers, counted from his own ticks (state.activity). Never game numbers.
   2. The proof moment: where one habit began next to what it became, over the whole screen. It counts from his first day in the app (PF_DAYS, then every year),
      comes right after ticking a habit, one at a time, and waits until there is enough to be proud of (PF_MIN).
   state.pf = the last mark that was shown, pfAt = the day it was shown. Loaded after app-start.js.
   Everything here is true: a number is counted from the title a habit had on that day, so 10 pages that became 15 add up right, and rounding goes down. */
'use strict';
var PF_DAYS=[7,30,100,200,365],PF_MIN={7:4,30:10,100:30,200:50,365:80},PF_GAP=10; /* PF_GAP: days between two moments at least */
var PF={want:0,t:0,on:false,row:null};
/* what can be counted in a title: [word in the app, one of them, how people write it] */
var PF_UNITS=[['pages','page','pages?|pagina.?s?'],['minutes','minute','min(?:ute)?s?|minuten'],['hours','hour','hours?|hrs?|uur'],['seconds','second','sec(?:ond)?s?'],['push-ups','push-up','push[ -]?ups?|opdrukken'],['pull-ups','pull-up','pull[ -]?ups?|chin[ -]?ups?'],['sit-ups','sit-up','sit[ -]?ups?|crunches'],
  ['squats','squat','squats?'],['burpees','burpee','burpees?'],['lunges','lunge','lunges?'],['jumping jacks','jumping jack','jumping jacks?'],['reps','rep','reps?'],['steps','step','steps|stappen'],['km','km','km|kilometers?|kilometres?'],['miles','mile','miles?'],['laps','lap','laps?'],
  ['glasses','glass','glass(?:es)?|glazen'],['liters','liter','l|lit(?:er|re)s?'],['words','word','words?|woorden'],['chapters','chapter','chapters?|hoofdstuk(?:ken)?'],['verses','verse','verses?'],['emails','email','e-?mails?']];
var PF_WORD={one:1,a:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20,thirty:30},
  PF_RE=new RegExp('(?:^|[^\\w.,])(\\d+(?:[.,]\\d+)?|'+Object.keys(PF_WORD).join('|')+')(?:\\s*[x\\u00d7]\\s*(\\d+))?(?:\\s*(?:-|\\u2013|to)\\s*\\d+)?\\s*(?:(?:slow|more|new|short|deep|full|quick)\\s+)?('+PF_UNITS.map(function(u){return u[2];}).join('|')+')(?![\\w])','i'),
  PF_NOT=/\b(max|maximum|less|under|below|limit|no more|at most|without|no|not|before|within|every)\b/i; /* "less than 2 hours of screen" is not something he did 2 hours of */
/* {n, u} from a title, or null when it only counts per day */
function pfNum(t){t=String(t||'');if(PF_NOT.test(t))return null;var m=PF_RE.exec(t.replace(/(\d)[.,](\d{3})(?!\d)/g,'$1$2')),n,i;if(!m)return null;
  n=PF_WORD[m[1].toLowerCase()]||parseFloat(m[1].replace(',','.'));if(m[2])n*=+m[2];if(!(n>0)||n>1e5)return null;
  for(i=0;i<PF_UNITS.length;i++)if(new RegExp('^(?:'+PF_UNITS[i][2]+')$','i').test(m[3]))return {n:n,u:i};return null;}
function pfUnit(u,n){return PF_UNITS[u][n===1?1:0];}
/* minutes and seconds become hours once there are two of them; always rounded down */
function pfTot(n,u){var k=PF_UNITS[u][0];if(k==='seconds'&&n>=120){n/=60;u=1;k='minutes';}if(k==='minutes'&&n>=120){n/=60;u=2;}n=n<10&&n%1?Math.floor(n*10)/10:Math.floor(n);return {n:n,t:n<10&&n%1?String(n).replace('.',','):fmtN(n),u:pfUnit(u,n)};}
/* one row per habit he ever ticked: id, title, d days, f first day, l last day; with a number in it also n0 the first time, n in total, u unit */
function pfRows(){var by={},out=[],k;(state.activity||[]).forEach(function(e){if(e.k!=='habit'||!e.key||/\(name not saved\)/.test(e.title))return;var r=by[e.key]||(by[e.key]={id:e.key,e:[]});r.e.push(e);});
  for(k in by){(function(r){var q=byId(k.slice(1)),us={},days={},u=-1,num=0;r.e.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0;});r.t=q?q.title:r.e[r.e.length-1].title;r.f=r.e[0].d;r.l=r.e[r.e.length-1].d;r.on=!!q;
    r.e.forEach(function(e){days[e.d]=1;var x=pfNum(e.title);e=x;if(x){num++;us[x.u]=(us[x.u]||0)+x.n;if(u<0)u=x.u;}});
    r.d=Object.keys(days).length;if(u>=0&&num===r.e.length&&Object.keys(us).length===1){r.u=u;r.n0=pfNum(r.e[0].title).n;r.n=us[u];}
    delete r.e;out.push(r);})(by[k]);}
  return out.sort(function(a,b){return b.d-a.d||(a.f<b.f?-1:1);});}
function pfFirst(){var a=state.activity||[],i,f='';for(i=0;i<a.length;i++)if(!f||a[i].d<f)f=a[i].d;return f;}
function pfAge(){var f=pfFirst();return f?Math.max(0,daysApart(f,today())):0;}
/* the last mark he has passed */
function pfMark(n){var m=0;PF_DAYS.forEach(function(d){if(n>=d)m=d;});return n>=730?Math.floor(n/365)*365:m;}
/* the strongest habit he still has: most days, and one with a number in it counts a bit more */
function pfBest(){var b=null,s=0;pfRows().forEach(function(r){var v=r.d*(r.n?1.5:1);if(r.on&&r.d>1&&r.f<r.l&&v>s){s=v;b=r;}});return b;}
function pfDue(){var m=pfMark(pfAge()),b;if(!m||m<=(state.pf||0)||(state.pfAt&&daysApart(state.pfAt,today())<PF_GAP))return null;b=pfBest();return b&&b.d>=(PF_MIN[m]||80)?{m:m,r:b}:null;}
/* called by toggleRec when a habit is ticked: waits for its turn, after the XP, the level-up and the end of the day */
function proofTick(){if(PF.on||!pfDue())return;PF.want=Date.now();clearTimeout(PF.t);PF.t=setTimeout(pfTry,1600);}
function pfTry(){if(!PF.want)return;if(Date.now()-PF.want>60000){PF.want=0;return;} /* too late for this tick, the next one asks again */
  if(gateView()||jBusy()||JT.q.length||JT.t||TP.on||(ui.tab!=='home'&&ui.tab!=='quests')||ui.form){PF.t=setTimeout(pfTry,400);return;}
  var d=pfDue();PF.want=0;if(!d)return;state.pf=d.m;state.pfAt=today();save();pfOpen(d.r,true);}

/* ---------- the moment ---------- */
function pfAgo(d){var n=daysApart(d,today());return n===1?'Yesterday':n<1?'Today':n+' days ago';}
function pfOpen(r,big){pfClose(true);PF.home=document.getElementById('viewer3d');if(PF.home)PF.home.removeAttribute('id');/* the 3D hero steps over to this stage */PF.on=true;PF.row=r;var T=r.n?pfTot(r.n,r.u):{t:fmtN(r.d),u:r.d===1?'day':'days'},n0=r.n?pfTot(r.n0,r.u):{t:'1',u:'day'},span=daysApart(r.f,today())+1,e=document.createElement('div'),one=r.d<2;
  e.id='pf';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','pf-h');
  e.innerHTML='<div class="stage3d s3stage" data-bg="'+bgNow()+'" id="viewer3d" style="'+heroVarsStyle()+'"><div class="fb"><div class="fbh"></div></div></div><div class="pfsh"></div>'+
   '<div class="pfui"><h1 id="pf-h" tabindex="-1"><span>'+pfAgo(r.f)+'</span>It started with '+(r.n?n0.t+' '+n0.u:'one day')+'.</h1>'+
   '<section class="pfc"><div class="pft">'+esc(r.t)+'</div><div class="pfr"><span>Your first time</span><b>'+n0.t+' <small>'+n0.u+'</small></b></div><div class="pfb"><i style="width:'+Math.max(3,Math.min(100,(r.n?r.n0/r.n:1/r.d)*100)).toFixed(1)+'%"></i></div>'+
   '<div class="pfr"><span>In total</span><b class="pfbig"><span class="pfn">'+T.t+'</span> <small>'+T.u+'</small></b></div><div class="pfb pffull"><i></i></div><p>'+(one?'The first one is the hardest. You have done it.':'<b>'+(r.n?T.t+' '+T.u+'</b>, on ':'You did this</b> on ')+r.d+' of '+span+' days. You are capable of more than you think.')+'</p></section>'+
   '<button type="button" class="s3go" data-pf="ok">Keep going</button><div class="s3links"><button type="button" data-pf="share">Share this</button>'+(big?'<button type="button" data-pf="all">See all your proof</button>':'')+'</div></div>';
  document.body.appendChild(e);document.body.classList.add('s3-on');PF.ret=document.activeElement;e.querySelector('h1').focus({preventScroll:true});
  requestAnimationFrame(function(){if(!PF.on)return;e.classList.add('in');setTimeout(function(){var f=e.querySelector('.fbh');if(!PF.on||!e.isConnected||!f)return;if(viewerOk()&&e.querySelector('#viewer3d')){viewerSync();if(V.inst&&e.contains(V.host)){if(V.inst.setAutoRotate)V.inst.setAutoRotate(false);if(V.inst.resetView)V.inst.resetView();}}f.innerHTML=heroSvg();/* hidden while the 3D one is there, ready when the phone takes that away */},30);});
  if(big&&juiceOn()&&jCan()){jSnd('motif',{r:0});jBuzz([16,40,34]);}
  if(big&&T.t.indexOf(',')<0&&!jReduced()){var el=e.querySelector('.pfn'),to=+T.t.replace(/\./g,''),t0=0;requestAnimationFrame(function f(t){if(!PF.on||!el.isConnected)return;t0=t0||t;var k=Math.min(1,(t-t0)/1100);el.textContent=fmtN(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);else el.textContent=T.t;});}}
function pfClose(quiet){var e=document.getElementById('pf');if(!e)return false;PF.on=false;var s=e.querySelector('#viewer3d');if(s){s.removeAttribute('id');}document.body.classList.remove('s3-on');e.id='';e.className='pfout';e.remove();if(PF.home&&PF.home.isConnected&&!document.getElementById('viewer3d'))PF.home.id='viewer3d';PF.home=null;viewerSync();if(V.inst&&V.inst.setAutoRotate)V.inst.setAutoRotate(vSpin());if(!quiet&&PF.ret&&PF.ret.isConnected)try{PF.ret.focus({preventScroll:true});}catch(x){}return true;}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pf]'),a,r;if(!b||!state)return;a=b.dataset.pf;
  if(a==='ok')pfClose();
  else if(a==='share')shareCard('proof',PF.row);
  else if(a==='all'){pfClose(true);ui.tab='more';ui.sub='proof';ui.form=false;ui.editId=null;render();window.scrollTo(0,0);}
  else if(a==='row'){r=pfRows().filter(function(x){return x.id===b.dataset.id;})[0];if(r)pfOpen(r,false);}});
document.addEventListener('keydown',function(e){if(PF.on&&e.key==='Escape')pfClose();});
/* the picture he can share */
function pfShare(r){var T=r.n?pfTot(r.n,r.u):{t:fmtN(r.d),u:r.d===1?'day':'days'},n0=r.n?pfTot(r.n0,r.u):{t:'1',u:'day'};return {top:'It started with '+n0.t+' '+n0.u,big:T.t,sub:T.u,rows:[['Days done',fmtN(r.d)],['Started',new Date(r.f+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})]]};}

/* ---------- the page: the first tab of Progress ---------- */
var PF_REST=21; /* a habit he has not ticked for three weeks is not something he does now: it leaves the page, and comes back with its whole total at the next tick */
function pfNow(){return pfRows().filter(function(r){return r.on&&daysApart(r.l,today())<=PF_REST;});}
/* the last four weeks, a dot for every day: filled = done */
function pfDots(r){var t=today(),d={},o='',i;(state.activity||[]).forEach(function(e){if(e.k==='habit'&&e.key===r.id)d[e.d]=1;});for(i=27;i>=0;i--)o+='<i'+(d[FEAT.addDays(t,-i)]?' class="y"':'')+'></i>';return '<span class="pfdots" aria-hidden="true">'+o+'</span>';}
function pfCard(r,big){var q=byId(r.id.slice(1)),T=r.n?pfTot(r.n,r.u):{t:fmtN(r.d),u:r.d===1?'day':'days'},n0=r.n?pfTot(r.n0,r.u):null;
  return '<button type="button" class="card pfcard'+(big?' big':'')+'" style="--c:var(--'+q.stat+')" data-pf="row" data-id="'+esc(r.id)+'"><span class="pfct">'+esc(r.t)+'</span><span class="pfcn"><b>'+T.t+'</b> <span>'+T.u+'</span></span>'+
   (big?'<span class="pfcs">Started with '+(n0?n0.t+' '+n0.u:'one day')+', '+pfAgo(r.f).toLowerCase()+'</span>':'')+pfDots(r)+'</button>';}
function proofView(){var l=pfNow(),b=pfBest(),act=state.activity||[],c=function(k){return act.filter(function(e){return e.k===k;}).length;},
   more=[['Workouts',c('workout')],['Goals',c('goal')],['Quests',c('quest')],['Tasks',c('task')],['Journal pages',(state.journal||[]).length]].filter(function(x){return x[1]>0;});
  if(b){b=l.filter(function(r){return r.id===b.id;})[0];if(b)l=[b].concat(l.filter(function(r){return r!==b;}));}
  return subBar('proof')+(l.length?'<div class="pfgrid">'+l.map(function(r,i){return pfCard(r,!i);}).join('')+'</div><p class="small muted pfkey"><i></i>Each dot is a day you did it, over the last 4 weeks.</p>'
    :'<div class="empty"><p>Nothing here yet. Tick your first habit and it starts counting.</p></div>')+
   (more.length?'<div class="card"><span class="cap">Also done</span><div class="pfalso">'+more.map(function(x){return '<div><b>'+fmtN(x[1])+'</b><span>'+x[0]+'</span></div>';}).join('')+'</div></div>':'');}
SUBTABS.ach.tabs.unshift(['proof','Proof']);
