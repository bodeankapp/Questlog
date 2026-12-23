/* Life Questlog: habit lore. At real habit moments the companion drops one short line of habit science in its floating box
   (once per tip, ever, and at most one tip a day). Every tip it has said unlocks a Lore card in More › Collection.
   Loaded after app-guide.js. Hooks: loreCheck() after bubCheck() in render(), loreSection() at the end of collView(). */
'use strict';

/* id, card title, card text (2-3 sentences + source), what the companion says, hint while locked.
   Order = priority when two moments land at once. */
var LORE=[
  {id:'back',t:'No guilt, just respawn',
   b:'Beating yourself up after a lapse tends to backfire. In experiments, people who met a failure with self-compassion were more motivated to improve and tried harder afterwards. Respawn, pick one easy habit, go. (Breines & Chen, 2012)',
   say:'Hey, you\'re back! No guilt. Being kind to yourself after a slip makes trying again easier.',hint:'Take a few days off, then come back.'},
  {id:'miss',t:'Don\'t miss twice',
   b:'In the big habit study, missing a single day didn\'t measurably hurt habit formation. What hurts is one missed day turning into a missed week. That\'s why your streak here survives one missed day: make the next one count, even a tiny version. (Lally et al., 2010)',
   say:'Missed a day? One miss barely dents a habit. The real rule: don\'t miss twice.',hint:'Everyone stumbles once.'},
  {id:'s66',t:'Day 66',
   b:'In Lally\'s study, a daily habit took a median of 66 days to become as automatic as it was going to get. The range was huge, from 18 to 254 days, depending on the person and the habit. If it runs on autopilot now, tap It\'s automatic in the habit\'s menu. (Lally et al., 2010)',
   say:'Day 66! That\'s the median time people needed to make a habit automatic. Legend.',hint:'The big one. Think two months.'},
  {id:'s21',t:'The 21-day myth',
   b:'"21 days to a habit" traces back to a 1960 self-help book by surgeon Maxwell Maltz, who wrote that people need at least about 21 days to adjust to a change. When researchers actually measured it, habits took a median of 66 days, anywhere from 18 to 254. Three weeks is a strong start, not the finish line. (Maltz, 1960; Lally et al., 2010)',
   say:'Day 21! Fun fact: "21 days to a habit" is a myth. You\'re not done. You\'re early.',hint:'Three weeks. You\'ve heard the number.'},
  {id:'s7',t:'Cues run the show',
   b:'A habit is a link between a context and an action: a place, a time, the thing you just did. Repeat the action in the same context and the context starts triggering it for you. That\'s why "same time, same place" works so well. (Wood & Neal, 2007; Wood & R\u00fcnger, 2016)',
   say:'A whole week! Keep it at the same time and place. Your brain is wiring cue to action.',hint:'One full week of the same habit.'},
  {id:'s3',t:'The steep part of the curve',
   b:'When researchers tracked people building a new habit, automaticity grew fastest in the early repetitions and then slowly levelled off. So these first days do the heavy lifting. Keep stacking them. (Lally et al., 2010)',
   say:'Day 3! Early reps build a habit fastest. You\'re on the steep part of the curve.',hint:'Keep a streak going for a few days.'},
  {id:'week',t:'Fun now beats fun later',
   b:'We expect future payoffs to keep us going, but studies found that how enjoyable a goal felt in the moment predicted sticking with it better than its long-term benefits. So make habits fun: music, a buddy, loot. Turning it into a game is a legit strategy. (Woolley & Fishbach, 2017)',
   say:'Perfect week! Enjoying it today matters: people stick with goals that feel good now.',hint:'String together a really good week.'},
  {id:'perfect',t:'Small wins',
   b:'In a study of thousands of daily work diaries, making progress on something meaningful was the biggest driver of a good day, even when the progress was small. A fully ticked list is exactly that kind of win. That\'s why the boxes feel so good. (Amabile & Kramer, 2011)',
   say:'Perfect day! Small wins you can see are top-tier fuel for motivation.',hint:'Finish every habit in one day.'},
  {id:'tiny',t:'Tiny beats heroic',
   b:'Motivation goes up and down, so habits that need big effort collapse on bad days. BJ Fogg\'s method: shrink the habit until it\'s almost too easy, like two push-ups or one line in a journal, and let it grow from there. Show up first, scale up later. (Fogg, Tiny Habits, 2019)',
   say:'Pro tip: tiny beats heroic. A habit small enough for your worst day is one that survives.',
   down:'Smart move. Tiny beats heroic: a habit small enough for your worst day survives.',hint:'Change how hard a habit is.'},
  {id:'anchor',t:'When X, I will Y',
   b:'Plans shaped like "When X happens, I will do Y" are called implementation intentions. A review of 94 studies found they had a medium-to-large effect on actually reaching goals. Hooking a new habit onto one you already do (habit stacking) uses the same trick. (Gollwitzer & Sheeran, 2006)',
   say:'Nice anchor! "When X, I will Y" plans make you much likelier to follow through.',hint:'Give a habit an "After..." anchor.'},
  {id:'chest',t:'Surprise loot',
   b:'Dopamine neurons fire hardest for rewards that are better than expected, and barely react to rewards you saw coming. Scientists call this a reward prediction error. It\'s why random loot feels more exciting than a fixed paycheck. (Schultz, Dayan & Montague, 1997)',
   say:'Loot! Surprise rewards spike dopamine more than ones you saw coming. Brains love a mystery box.',hint:'Open something shiny.'},
  {id:'master',t:'Autopilot',
   b:'Once something is a habit, the cue sets it off with little thought, so it keeps going even when motivation is low. People who look great at self-control often just lean on good habits. (Wood & R\u00fcnger, 2016; Galla & Duckworth, 2015)',
   say:'Automatic! Habits run on cues, not willpower. Your brain just freed up a slot.',hint:'Teach a habit to run on autopilot.'},
  {id:'fresh',t:'Fresh start effect',
   b:'People are more likely to start on their goals right after "fresh start" dates: a new week, month or year, a birthday. Gym visits and searches for "diet" both go up then. A new chapter makes old slip-ups feel like the old you. (Dai, Milkman & Riis, 2014)',
   say:'New week, clean slate! Fresh starts like Mondays give people an extra push. Use it.',
   month:'New month, clean slate! Fresh-start dates give people an extra push. Use it.',year:'New year, clean slate! Fresh-start dates give people an extra push. Use it.',hint:'Open the app on a fresh start.'},
  {id:'tick',t:'Every rep is a vote',
   b:'Habits stick better when they become part of who you are, not just what you do. Each tick is a small piece of evidence: "I\'m someone who does this." Enough votes and the new you wins. (Clear, Atomic Habits, 2018)',
   say:'Every tick is a vote for the person you\'re becoming. You just cast one.',hint:'Tick off any habit.'}
];
var LORE_SHOW=5500,LORE_TTL=120000,LORE_ORDER=['tick','s3','s7','s21','s66','miss','back','tiny','anchor','perfect','week','chest','fresh','master']; /* order in the Collection */
var LR={snap:null,pend:null,msg:'',until:0,after:null,t:0,ft:0,css:false};
function loreById(id){return LORE.filter(function(x){return x.id===id;})[0]||null;}
function loreSt(){var l=state.lore;if(!l||typeof l!=='object'||Array.isArray(l))l=state.lore={};if(!l.seen||typeof l.seen!=='object')l.seen={};return l;}
function loreOff(){var f='';try{f=localStorage.getItem('ql-lore')||'';}catch(e){}return f!=='1'&&typeof SKIP_INTRO!=='undefined'&&SKIP_INTRO;} /* tests that skip intros skip tips too */
function loreFound(){var s=loreSt().seen;return LORE.filter(function(x){return s[x.id];}).length;}

/* what the app looks like now, to spot what just changed */
function loreSnap(){var t=today(),o={day:t,q:{},perf:dayPerfect(t),week:perfDays(monday())>=5,chests:+state.chestsOpened||0,mastered:(state.mastered||[]).length};
  state.quests.forEach(function(q){if(q.kind==='daily')o.q[q.id]={s:q.streak|0,l:q.lastDone,e:q.effort,a:q.anchor||''};});return o;}
function loreLastActive(){var t=today(),m='';(state.activity||[]).forEach(function(a){if(a.d<t&&a.d>m)m=a.d;});return m;}
/* the moments that just happened, most important first */
function loreMoments(prev,now){var t=today(),out={},S=loreSt();
  if(!prev||prev.day!==t){ /* first look today */
    var last=S.last||loreLastActive();if(last&&last<t&&daysApart(last,t)>=3)out.back=1;
    state.quests.forEach(function(q){if(q.kind!=='daily'||!(q.streak>=2)||!q.lastDone||q.lastDone>=t||q.lastDone<FEAT.addDays(t,-8))return;if(missedBetween(q,q.lastDone,t).n===1)out.miss=1;});
    var d=FEAT.parseKey(t);if(loreLastActive()&&(d.getDay()===1||d.getDate()===1))out.fresh=t.slice(5)==='01-01'?'year':d.getDate()===1?'month':'say';}
  if(prev&&prev.day===t){
    state.quests.forEach(function(q){if(q.kind!=='daily')return;var p=prev.q[q.id];
      if(p&&q.lastDone===t&&p.l!==t){out.tick=1;[3,7,21,66].forEach(function(n){if((q.streak|0)===n)out['s'+n]=1;});}
      if(p&&p.e!==q.effort)out.tiny=q.effort<p.e?'down':'say';else if(!p&&q.effort>=3)out.tiny='say';
      if((p&&!p.a&&q.anchor)||(!p&&q.anchor))out.anchor=1;});
    if(now.perf&&!prev.perf)out.perfect=1;if(now.week&&!prev.week)out.week=1;
    if(now.chests>prev.chests)out.chest=1;if(now.mastered>prev.mastered)out.master=1;}
  return out;}

/* runs after every screen update (from render) */
function loreCheck(){if(!state||loreOff())return;var S=loreSt(),t=today(),prev=LR.snap,now=loreSnap(),m;LR.snap=now;
  m=loreMoments(prev,now);if(S.last!==t){S.last=t;save();}
  if(S.day!==t)for(var i=0;i<LORE.length;i++){var L=LORE[i];if(!m[L.id]||S.seen[L.id])continue;
    if(!LR.pend||LORE.indexOf(loreById(LR.pend.id))>i||Date.now()-LR.pend.at>LORE_TTL)LR.pend={id:L.id,v:m[L.id],at:Date.now()};break;}
  loreTry();}
function loreBusy(){return bubBlocked()||!!ui.modal||!!ui.form||!!ui.evForm||!!ui.fighting||(typeof CEL!=='undefined'&&CEL.on)||document.hidden;}
/* show the waiting tip once the box is free: nothing on top, and the last message had its full 3 seconds */
function loreTry(){clearTimeout(LR.t);var p=LR.pend;if(!p||!state)return;var S=loreSt(),t=today();
  if(S.day===t||S.seen[p.id]||Date.now()-p.at>LORE_TTL){LR.pend=null;return;}
  var wait=(+bubGet('ql-bub')||0)+BUB_SHOW+400-Date.now(),vis=BUB.el&&!BUB.el.hidden&&BUB.el.classList.contains('in');
  if(loreBusy()||vis||wait>0||LR.until>Date.now()){LR.t=setTimeout(loreTry,Math.max(800,wait));return;}
  var L=loreById(p.id);LR.pend=null;S.seen[p.id]=t;S.day=t;if(typeof newCheck==='function'){newCheck();newPaint();}save();
  LR.msg=(p.v&&p.v!==1&&L[p.v])||L.say;bubSay(LR.msg);}

/* the companion's box shows a tip longer (LORE_SHOW, or until tapped) with a "New lore card!" tag; messages that come
   in while a tip is up wait for it to finish */
(function(){var say=bubSay;
  bubSay=function(msg){var now=Date.now();
    if(msg!==LR.msg&&LR.until>now&&!bubBlocked()){LR.after=msg;clearTimeout(LR.ft);LR.ft=setTimeout(loreFlush,LR.until-now+400);return;}
    say(msg);if(msg!==LR.msg||!BUB.el||BUB.el.hidden)return;loreCss();
    var tx=BUB.el.querySelector('.cbub-t');if(tx&&!tx.querySelector('.cbub-lore'))tx.insertAdjacentHTML('afterbegin','<span class="cbub-lore">New lore card!</span>');
    BUB.el.setAttribute('aria-label','New lore card! '+msg+' Tap to close.');document.body.style.setProperty('--bubh',BUB.el.offsetHeight+'px');
    clearTimeout(BUB.t);BUB.t=setTimeout(function(){bubHide();LR.msg='';},LORE_SHOW);LR.until=now+LORE_SHOW;
    if(!BUB.el.__lore){BUB.el.__lore=1;BUB.el.addEventListener('click',function(){if(LR.until>Date.now()){LR.until=0;LR.msg='';clearTimeout(LR.ft);LR.ft=setTimeout(loreFlush,400);}});}};})();
function loreFlush(){LR.until=0;var m=LR.after;LR.after=null;if(m)bubSay(m);}

/* More › Collection: Habit lore */
function loreCss(){if(LR.css)return;LR.css=true;var s=document.createElement('style');s.textContent=
  '.cbub-lore{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--accent-text,var(--accent));margin-bottom:2px}'+
  '.lore-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:stretch}.lore-g>.lore-c{margin:0}'+
  '.lore-c{display:flex;align-items:flex-start;gap:8px;text-align:left;padding:9px 10px;min-height:0;font:inherit;color:inherit;cursor:pointer}'+
  '.lore-c b{display:block;font-size:13px;line-height:1.25}.lore-c .small{display:block;margin-top:2px;line-height:1.3}'+
  '.lore-i{flex:0 0 auto;width:24px;height:24px;border-radius:6px;display:grid;place-items:center;font-weight:800;font-size:13px;background:var(--panel2);color:var(--accent-text,var(--accent))}'+
  '.lore-c.lk{opacity:.7;cursor:default}.lore-c.lk .lore-i{color:var(--muted,inherit)}';document.head.appendChild(s);}
function loreSection(){if(!state)return '';loreCss();var s=loreSt().seen;
  return '<div class="sech"><span class="cap">Habit lore</span><span class="small muted lore-n">'+loreFound()+'/'+LORE.length+' found</span></div><div class="lore-g">'+
   LORE_ORDER.map(loreById).map(function(L){var ok=!!s[L.id];return ok?'<button type="button" class="card lore-c" data-lore="'+L.id+'"><span class="lore-i" aria-hidden="true">\u2605</span><span><b>'+esc(L.t)+'</b><span class="small muted">Tap to read</span></span></button>':
     '<div class="card lore-c lk" aria-label="Locked lore card. '+esc(L.hint)+'"><span class="lore-i" aria-hidden="true">?</span><span><b>???</b><span class="small muted">'+esc(L.hint)+'</span></span></div>';}).join('')+'</div>';}
function loreOpen(id){var L=loreById(id);if(!L||!loreSt().seen[id])return;sheetShow(L.t,[L.b],'Nice');
  var n=SHEET.el&&SHEET.el.querySelector('.sheet-card>p.small');if(n)n.textContent='Lore card found '+dayLabel(loreSt().seen[id],true)+'. All of them live in More \u203a Trophies \u203a Collection.';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lore]');if(b&&state)loreOpen(b.getAttribute('data-lore'));});
