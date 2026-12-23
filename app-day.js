/* Life Questlog: small things that make a day feel like a game. Loaded after app-streak.js; all parts share one global scope.
   - the daily chest on the day bar, and the companion that goes to fetch it
   - the boss's weak spot on its card
   - how often a habit was done, a number that never goes down
   - the big show on streak milestones
   - habits ticked on the Android widget */
'use strict';
/* ---------- the daily chest: earned at DAY_CHEST_PCT of at least DAY_CHEST_MIN habits, opens the next day ---------- */
function dayGoal(n){return n>=FEAT.DAY_CHEST_MIN?Math.ceil(n*FEAT.DAY_CHEST_PCT-1e-9):0;}
function dayCount(){var l=agenda(today()).all.filter(function(i){return i.t==='h';});return {d:l.filter(function(i){return i.done;}).length,n:l.length};}
function dayWon(){var c=dayCount(),g=dayGoal(c.n);return !!g&&c.d>=g;}
/* the companion is away from the moment the chest is earned until the next day */
function petAway(){return !!petObj()&&dayWon();}
function dayBar(d,n){var g=dayGoal(n),won=!!g&&d>=g,full=n>0&&d>=n,b=segBar(d,n),p=petObj();if(!n)return '';
  if(g)b=b.replace('<span class="sgs">','<span class="sgw"><span class="sgs">').replace('</span><b class="num">','</span><button class="dch'+(won?' won':'')+'" style="left:'+(g/n*100).toFixed(1)+'%" data-act="info" data-id="dchest" aria-expanded="'+!!(ui.info&&ui.info.dchest)+'" aria-label="Daily chest: '+(won?'earned, opens tomorrow':'at '+g+' of '+n+' habits')+'">'+iaArt('chest-wood',{size:30},ic('chest'))+'</button></span><b class="num">').replace('role="img" ','');
  if(full)b=b.replace('class="segs','class="segs fire');if(g)b=b.replace('class="segs','class="segs hasch');
  return b+(ui.info&&ui.info.dchest?'<p class="small muted infon" role="note">Do '+g+' of your '+n+' habits today and you earn a daily chest. It opens tomorrow. Any day with '+FEAT.DAY_CHEST_MIN+' habits or more counts.</p>':'')+
    (won&&!Object.keys(HOLD.ids).length?'<p class="dcl">'+(p?esc(p.name)+' is off to fetch your chest. Back tomorrow!':'Chest earned! It opens tomorrow.')+'</p>':'');}
/* called after every commit: the companion says goodbye once, at the moment the chest is earned */
function daySync(){if(!state)return;var t=today(),w=dayWon();if(DAY.day===t&&w&&!DAY.won&&petObj()&&DAY.said!==t){DAY.said=t;setTimeout(function(){bubSay('Chest earned! I\'ll go and get it for you.');},1500);}DAY.day=t;DAY.won=w;}
var DAY={day:'',won:false,said:''};

/* ---------- the boss's weak spot ---------- */
function weakNeed(b){return Math.ceil(b.recLevel*0.5);} /* same rule as BOSS.fight: +10% attack from half the boss level */
function weakHtml(b){if(!b.weakness)return '';var n=weakNeed(b),l=skillLv(b.weakness),ok=l>=n,s=statName(b.weakness),h=ok?null:tipHabit(b),go=h&&qStats(h).indexOf(b.weakness)>=0,
  x='<i class="dot" style="--c:var(--'+b.weakness+')"></i><span><b>Weak to '+s+'.</b> '+(ok?'Your '+s+' is high enough: +10% attack.':'Reach '+s+' level '+n+' for +10% attack. You are at '+l+'.')+'</span>';
  return go?'<button class="weak" data-act="go-habit" data-id="'+h.id+'">'+x+'<em>Train'+ic('chev')+'</em></button>':'<div class="weak'+(ok?' ok':'')+'">'+x+(ok?ic('check'):'')+'</div>';}

/* ---------- repetitions: they only go up ---------- */
function repsHtml(q){if(q.kind!=='daily')return '';var n=habitAge(q).done;if(!n)return '';
  return '<span class="reps num" style="--r:'+Math.min(100,n/HABIT_DAYS*100).toFixed(0)+'%" title="Times done. A missed day never lowers it."><i aria-hidden="true"></i>'+(n>=HABIT_DAYS?n+' times':n+' of '+HABIT_DAYS)+'<span class="sr"> times done</span></span>';}

/* ---------- streak milestones: quiet days, big parties ---------- */
var MILES={7:'One whole week',14:'Two weeks strong',30:'One month',60:'Two months',90:'Ninety days',100:'Triple digits',180:'Half a year',365:'One full year',500:'Five hundred',630:'Unstoppable',730:'Two full years',1000:'One thousand'};
var MILEX={7:'Most people quit before this. You did not.',14:'This is starting to look like a habit.',30:'Thirty days ago this was just a plan.',60:'You are past the hard part.',90:'A quarter of a year of showing up.',100:'Not many people ever see this number.',180:'Half a year, day after day.',365:'A whole year. Take a bow.'};
function mileHtml(n){var pic='';try{if(V.inst&&viewerDrew(V.inst))pic=V.inst.snapshot();}catch(e){}
  return {pic:/^data:image\/png/.test(pic)?'<img class="mlp" src="'+pic+'" alt="">':'',t:MILES[n],x:MILEX[n]||'Keep the fire going.'};}
function mileConfetti(el){if(typeof jReduced==='function'&&jReduced())return;var C=['#ffb432','#55aaff','#58d68d','#c486ff','#ff5c7a'],i,h='';
  for(i=0;i<36;i++)h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+C[i%5]+';animation-delay:'+(Math.random()*1.4).toFixed(2)+'s;animation-duration:'+(2.2+Math.random()*1.6).toFixed(2)+'s"></i>';
  var c=document.createElement('div');c.className='mlc';c.setAttribute('aria-hidden','true');c.innerHTML=h;el.insertBefore(c,el.firstChild);}

/* ---------- ticks made on the Android widget ----------
   The widget keeps them until the app is opened (or comes back on screen); here they count as if they were ticked on that day. */
var WT={busy:false};
function widgetTicks(){var W=nPlug('WidgetBridge');if(!W||!state||WT.busy||typeof W.ticks!=='function')return;WT.busy=true;
  Promise.resolve(W.ticks()).then(function(r){var l=[];try{l=JSON.parse((r&&r.json)||'[]');}catch(e){}if(!l.length){WT.busy=false;return;}
    widgetApply(l);Promise.resolve(W.clearTicks({count:l.length})).then(function(){WT.busy=false;},function(){WT.busy=false;});},function(){WT.busy=false;});}
function widgetApply(l){var n=0,t=today(),min=FEAT.addDays(t,-7),keep={today:window.today,keyFor:window.keyFor,commit:window.commit,juice:window.juiceTick};
  l.filter(function(x){return x&&typeof x.d==='string';}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0;}).forEach(function(x){if(!x||!/^\d{4}-\d{2}-\d{2}$/.test(x.d)||x.d>t||x.d<min)return;var q=byId(x.id);if(!q||q.kind!=='daily'||(q.lastDone&&q.lastDone>=x.d))return;
    var h0=(state.history||{})[x.d];
    try{window.today=function(){return x.d;};window.keyFor=function(k,d){return keep.keyFor(k,d||new Date(x.d+'T12:00:00'));};window.commit=function(){};window.juiceTick=null;toggleRec(x.id);if((byId(x.id)||{}).lastDone===x.d){n++;var h1=state.history[x.d];if(h0&&h1)h1.dailiesDone=Math.min(h1.dailiesTotal,Math.max(h1.dailiesDone,h0.dailiesDone+1));}}finally{window.today=keep.today;window.keyFor=keep.keyFor;window.commit=keep.commit;window.juiceTick=keep.juice;}});
  if(n){commit();toast(n===1?'1 habit from your widget counted':n+' habits from your widget counted');}return n;}
