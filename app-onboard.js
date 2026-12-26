/* Herobit: first start for a new player (3 quick multi-pick questions, then pre-ticked starter habits, then one
   pointer at the first checkbox) and the guided tour (replayable from Settings and the Guide). */
'use strict';
/* ---------- tune these ---------- */
var OB_HABIT_COUNT=[5,5,6]; /* starter habits for 1, 2 and 3 or more picked life areas: grows slowly, never more than the last number */
var OB_DAILY_MIN=60;        /* total minutes a day of the starter habits, the same whether you pick 1 area or 5 */

/* ---------- the three questions (pick one or more on each) ---------- */
var ONB_Q=[
  {k:'goal',q:'What brings you here, hero?',o:[['habits','Build habits that stick'],['goal','Crush one big goal'],['structure','Get my days in order'],['feel','Feel calmer and healthier']]},
  {k:'area',q:'Which part of you gets the first upgrade?',o:[['body','Body: move, sleep, eat'],['mind','Mind: read, learn, focus'],['craft','Craft: skills, hobbies, making stuff'],['career','Career: work, study, money'],['spirit','Spirit: calm, faith, your people']]},
  {k:'time',q:'When can you squeeze in a quick quest?',o:[['am','Mornings'],['mid','Lunch break'],['pm','Evenings'],['bed','Right before bed']]}
];
/* generic anchors, used when a habit moves to a time of day the player picked */
var OB_SLOTS={am:'After waking up',mid:'After lunch',pm:'After dinner',bed:'Before bed'};
/* starter habits per area: [habit ({m} = minutes), base minutes, time of day, anchor, flags]
   flags: f = fixed minutes (never scaled), l = stays at its own time of day. First entries are picked first. */
var ONB_LIB={
  body:[['Walk for {m} min',20,'mid','After lunch'],['Stretch for {m} min',5,'am','After brushing my teeth'],['Drink a glass of water',1,'am','After waking up','f'],['Get moving for {m} min',15,'pm','After work'],['Screens off, lights out',1,'bed','Before bed','fl']],
  mind:[['Read for {m} min',15,'pm','After dinner'],['Learn something for {m} min',15,'am','After my first coffee'],['Write down one thing I learned',2,'bed','Before bed','f'],['Puzzle or brain game for {m} min',10,'mid','During lunch'],['Podcast or audiobook for {m} min',15,'mid','On my way somewhere']],
  craft:[['Practice my skill for {m} min',20,'pm','After dinner'],['Make something small for {m} min',15,'pm','After work'],['Study one tutorial for {m} min',10,'mid','During lunch'],['Jot down one idea',2,'am','After my first coffee','f'],['Save or share today\'s work',2,'bed','Before bed','fl']],
  career:[['Focus block: {m} min, no distractions',25,'am','After my first coffee'],['Plan tomorrow\'s top 3 tasks',5,'pm','Before I finish work','fl'],['Inbox sweep for {m} min',10,'mid','After lunch'],['Learn one thing for my job for {m} min',10,'mid','During lunch'],['Write down today\'s spending',2,'bed','Before bed','f']],
  spirit:[['Quiet, prayer or meditation for {m} min',5,'am','After waking up'],['Write 3 things I\'m grateful for',3,'bed','Before bed','f'],['Message a friend or family member',2,'mid','During lunch','f'],['Walk without my phone for {m} min',15,'pm','After dinner'],['Read something that lifts me for {m} min',5,'am','After my first coffee']]
};
/* one habit that fits why they came (takes one of the slots, never adds one); the big-goal habit gets its own share of the minutes */
var ONB_GOAL={
  goal:['Work on my big goal for {m} min',15,'pm','After dinner','','career'],
  structure:['Plan tomorrow\'s top 3 tasks',5,'pm','Before I finish work','fl','career'],
  feel:['Write 3 things I\'m grateful for',3,'bed','Before bed','f','spirit']
};
function obArr(v,k){var Q=ONB_Q.filter(function(q){return q.k===k;})[0],ok=Q?Q.o.map(function(o){return o[0];}):[];
  v=Object.prototype.toString.call(v)==='[object Array]'?v:(v?[v]:[]);return ok.filter(function(id){return v.indexOf(id)>=0;});}
function obHas(h,f){return (h[4]||'').indexOf(f)>=0;}
/* the starter habits for a set of answers: OB_HABIT_COUNT habits, about OB_DAILY_MIN minutes a day in total */
/* o (optional) = {n: number of habits, min: minutes a day, skip: function(title) that leaves a habit out} */
function onbSuggest(a,o){o=o||{};var areas=obArr(a.area,'area'),goals=obArr(a.goal,'goal'),slots=obArr(a.time,'time');if(!areas.length)areas=['mind'];
  var n=o.n||OB_HABIT_COUNT[Math.min(areas.length,OB_HABIT_COUNT.length)-1],out=[],seen={},r,k;
  function fits(h){return !slots.length||slots.indexOf(h[2])>=0?0:(obHas(h,'l')?2:1);} /* real-minute habits first, then the tiny ones; each at a picked time of day before the rest */
  var pools=areas.map(function(ar){return ONB_LIB[ar].filter(function(h){return !o.skip||!o.skip(h[0]);}).map(function(h,i){return {h:h,i:i,s:fits(h),stat:ar,o:fits(h)+(obHas(h,'f')?1.5:0)};}).sort(function(x,y){return x.o-y.o||x.i-y.i;});});
  function add(e){if(out.length>=n||seen[e.h[0]])return false;seen[e.h[0]]=1;out.push(e);return true;}
  for(r=0;r<5&&out.length<n;r++){areas.forEach(function(ar,ai){if(pools[ai][r])add(pools[ai][r]);});
    if(r===0)goals.some(function(g){var f=ONB_GOAL[g];return f&&add({h:f,s:fits(f),stat:f[5],grp:g==='goal'?'goal':''});});}
  k=0;out.forEach(function(e){e.anchor=(e.s===1)?OB_SLOTS[slots[k++%slots.length]]:e.h[3];});
  obMinutes(out,areas,o.min||OB_DAILY_MIN);
  return out.map(function(e){return {kind:'daily',title:e.h[0].replace('{m}',e.m),anchor:e.anchor,stat:e.stat,on:true,effort:1,min:e.m};});}
/* spread OB_DAILY_MIN over the picked areas: fixed habits keep their minutes, the rest share what is left in steps of 5 */
function obMinutes(list,areas,total){var fixed=0,groups={},flex=[],left;
  list.forEach(function(e){if(obHas(e.h,'f')){e.m=e.h[1];fixed+=e.m;return;}var g=e.grp||(areas.indexOf(e.stat)>=0?e.stat:areas[0]);(groups[g]=groups[g]||[]).push(e);flex.push(e);});
  var gk=Object.keys(groups),share=Math.max(0,total-fixed)/(gk.length||1);
  gk.forEach(function(g){var sb=groups[g].reduce(function(s,e){return s+e.h[1];},0);
    groups[g].forEach(function(e){e.t=share*e.h[1]/sb;e.hi=Math.min(45,Math.max(15,Math.ceil(e.h[1]*3/5)*5));e.m=Math.min(e.hi,Math.max(5,Math.floor(e.t/5)*5));});});
  left=Math.round((total-fixed)/5)*5-flex.reduce(function(s,e){return s+e.m;},0);
  for(var guard=0;guard<40&&left;guard++){var up=left>0,c=flex.filter(function(e){return up?e.m<e.hi:e.m>5;}).sort(function(x,y){return up?(y.t-y.m)-(x.t-x.m):(x.t-x.m)-(y.t-y.m);})[0];
    if(!c)break;c.m+=up?5:-5;left+=up?-5:5;}
  return list.reduce(function(s,e){return s+e.m;},0);}
function obTotal(list){var m=list.reduce(function(s,h){return s+(h.on?h.min||0:0);},0);return m>=10?Math.round(m/5)*5:m;}
/* the first bigger goal, offered on day one: something small once a week, in the skill he picked first */
var WK_LIB={body:'Take one long walk',mind:'Read for a whole hour',craft:'Spend an hour making something',career:'Plan the week ahead',spirit:'Meet up with someone'};
function wkArea(){var a=obArr((state.onbAnswers||{}).area,'area')[0];return WK_LIB[a]?a:'mind';}
function wkHas(){return state.quests.some(function(q){return q.kind==='weekly';});}
function wkAdd(){if(wkHas())return false;var a=wkArea();state.quests.push(mk('weekly',WK_LIB[a],a,2));return true;}
/* the goal "3 perfect weeks": only ever offered (Home from day 3, Month tab), never set for him. Ticking it opens the monthly chest */
var PW_SAY='Finish all your habits on 5 days a week, 3 weeks in a month.';
function pwHas(){return state.quests.some(function(q){return q.kind==='monthly'&&q.lock;});}
function pwAdd(){if(pwHas())return false;var q=mk('monthly','3 perfect weeks',STATS[0][0],5);q.stats=STATS.map(function(x){return x[0];});q.lock=true;state.quests.push(q);return true;}
function obTotTxt(list){var m=obTotal(list);return m?'About '+m+' min a day':'Nothing ticked. That\'s allowed too.';}
/* the card on Home asks only what the first minute did not */
function obQs(){return ui.onbTune?ONB_Q.filter(function(q){return q.k!=='area';}):ONB_Q;}
function onbView(){var ONB_Q=obQs();var st=Math.max(1,ui.onbStep||1),a=ui.onbA||(ui.onbA={}),steps=ONB_Q.length+1,dots='<div class="onbdots" aria-hidden="true">',i;
  for(i=1;i<=steps;i++)dots+='<i class="'+(i<=st?'on':'')+'"></i>';dots+='</div>';
  var qi=st-1;if(qi<ONB_Q.length){var Q=ONB_Q[qi],sel=obArr(a[Q.k],Q.k);
    return '<div class="authw"><section class="card authc">'+dots+
     (qi===0?'<div class="authl">'+ic('hero')+'<span>Herobit</span></div><p class="small muted onbhi">'+(ui.onbTune?'Two quick questions, then your plan fits you better.':'Three quick questions, then your quest log is ready.')+'</p>':'')+
     '<p class="cap">Question '+(qi+1)+' of '+ONB_Q.length+' · pick one or more</p><h1 class="disp onbq">'+esc(Q.q)+'</h1>'+
     '<div class="onbchips" role="group" aria-label="'+esc(Q.q)+'">'+Q.o.map(function(o){return '<button class="chip onbchip" data-act="onb-pick" data-k="'+Q.k+'" data-id="'+o[0]+'" aria-pressed="'+(sel.indexOf(o[0])>=0)+'"><span class="onbck">'+ic('check')+'</span><span>'+esc(o[1])+'</span></button>';}).join('')+'</div>'+
     '<button class="btn pri full onbnext" data-act="onb-next"'+(sel.length?'':' disabled')+'>Next</button>'+
     (qi>0?'<button class="linkb" data-act="onb-back" style="margin-top:12px">Back</button>':state.onbAnswers?'<button class="linkb" data-act="onb-cancel" style="margin-top:12px">Never mind</button>':'')+'</section></div>';}
  var list=ui.onbList||(ui.onbList=onbSuggest(a));
  return '<div class="authw"><section class="card authc">'+dots+'<h1 class="disp">Your starter loadout</h1><p class="small muted">'+list.length+' small habits, already ticked. Tap one to drop it. You can change anything later.</p>'+
   '<p class="onbtot" id="onbtot">'+obTotTxt(list)+'</p>'+
   '<div class="stack onbs">'+list.map(function(h,i){return '<button class="onbh" data-act="onb-tog" data-id="'+i+'" aria-pressed="'+!!h.on+'"><span class="onbck">'+ic('check')+'</span><span class="onbt">'+(h.anchor?'<span class="anc">'+esc(h.anchor)+' →</span>':'')+'<b>'+esc(h.title)+'</b><span class="small muted">'+statName(h.stat)+'</span></span></button>';}).join('')+'</div>'+
   (wkHas()?'':'<h2 class="onbmore">Want something for the week too?</h2><button class="onbh onbpw" data-act="onb-pw" aria-pressed="'+!!ui.onbPw+'"><span class="onbck">'+ic('check')+'</span><span class="onbt"><b>'+WK_LIB[wkArea()]+'</b><span class="small muted">Once a week, on a day you like.</span></span></button>')+
   '<button class="linkb" data-act="onb-back" style="margin-top:12px">Back</button><div class="onbbar"><button class="btn pri full onbgo" data-act="onb-done">Start</button></div></section></div>';}
function onbFinish(){var list=(ui.onbList||[]).filter(function(h){return h.on;}),A=ui.onbA||{};
  if(clFreshState(state))state.quests=[];
  state.quests=state.quests.filter(function(q){return !(q.sp&&q.sp===q.title&&!q.lastDone);}); /* the first plan makes room, unless you used or changed it */
  var have={};state.quests.forEach(function(q){have[String(q.title).toLowerCase()]=1;});
  list.forEach(function(h){if(have[h.title.toLowerCase()])return;var q=mk(h.kind,h.title,h.stat,h.effort);q.anchor=h.anchor;state.quests.push(q);});
    state.onb=1;state.onbAnswers={goal:obArr(A.goal,'goal'),area:obArr(A.area,'area'),time:obArr(A.time,'time')};
  if(ui.onbPw)wkAdd();ui.onbPw=0;
  /* one pointer at the first checkbox; the tour comes with the first minute, or from Settings and the Guide */
  state.tourDone=1;if(list.length&&!(+state.totalCompleted))state.tickHint=1;
  state.s3p=0;ui.onbTune=0;ui.onbStep=0;ui.onbList=null;ui.tab='home';ui.sub=null;ui.hGoal='daily';commit();window.scrollTo(0,0);}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;
  if(a==='onb-pick'){var A=ui.onbA=ui.onbA||{},k=b.dataset.k,v=obArr(A[k],k),id=b.dataset.id,j=v.indexOf(id);if(j>=0)v.splice(j,1);else v.push(id);A[k]=obArr(v,k);ui.onbList=null;
    b.setAttribute('aria-pressed',String(j<0));var nx=document.querySelector('[data-act="onb-next"]');if(nx)nx.disabled=!A[k].length;}
  else if(a==='onb-next'){var Q=obQs()[(ui.onbStep||1)-1];if(!Q||!obArr((ui.onbA||{})[Q.k],Q.k).length)return;ui.onbStep=(ui.onbStep||1)+1;render();window.scrollTo(0,0);}
  else if(a==='onb-back'){ui.onbStep=Math.max(1,(ui.onbStep||1)-1);render();}
  else if(a==='onb-tog'){var h=ui.onbList[+b.dataset.id];h.on=!h.on;b.setAttribute('aria-pressed',String(h.on));var t=document.getElementById('onbtot');if(t)t.textContent=obTotTxt(ui.onbList);}
  else if(a==='onb-pw'){ui.onbPw=ui.onbPw?0:1;b.setAttribute('aria-pressed',String(!!ui.onbPw));}
  else if(a==='onb-done'){onbFinish();}
  else if(a==='tour-again'){hintOff();state.tour=1;tourEnd(true);ui.tab='home';ui.sub=null;ui.hGoal='daily';save();render();window.scrollTo(0,0);}
  else if(a==='onb-again'){state.onb=0;ui.onbTune=0;ui.onbStep=1;ui.onbA={};ui.onbList=null;save();render();window.scrollTo(0,0);}
  else if(a==='toggle'&&state.tickHint&&b.closest('li.todo,article.q')){hintOff();}});
function gateView(){if(S3.on||s3Want())return '<i></i>';if(cloudOn()&&!CL.session&&!SKIP_INTRO&&(ui.auth||!s3Guest()))return authView();if(ui.addAcc&&CL.session)return authView();if(CL.choice)return choiceView();
  if(!state.onb&&!SKIP_INTRO){if(!ui.onbStep)ui.onbStep=1;return onbView();}return '';}

/* ---------- first-tick pointer: a ring around the first habit's checkbox and one line of text ---------- */
var HINT={el:null,shown:false};
function hintOff(){if(state&&state.tickHint){state.tickHint=0;save();}if(HINT.el)HINT.el.hidden=true;HINT.shown=false;}
function hintTarget(){return document.querySelector('#app li.todo .check[data-act="toggle"][aria-pressed="false"]:not([aria-disabled="true"])');}
function hintMaybe(){var ok=state&&state.tickHint&&!state.tour&&!SKIP_INTRO&&ui.tab==='home'&&ui.hGoal==='daily'&&!ui.sub&&!ui.form&&!ui.evForm&&!ui.modal&&!TR.on&&!gateView()&&!(typeof SHEET!=='undefined'&&SHEET.open)&&!document.getElementById('lvup');
  if(ok&&+state.totalCompleted){hintOff();return;}
  var t=ok&&hintTarget();if(!t){if(HINT.el)HINT.el.hidden=true;return;}
  if(!HINT.el){HINT.el=document.createElement('div');HINT.el.id='tickhint';HINT.el.className='thint';HINT.el.innerHTML='<div class="thint-ring"></div><div class="thint-tip" role="note"><b>Your first quest</b><span>Did it? Tap the box. XP, gold and a streak, instantly. That\'s the whole game.</span><button class="linkb" data-hint="ok">Got it</button></div>';
    document.body.appendChild(HINT.el);HINT.el.addEventListener('click',function(e){if(e.target.closest('[data-hint="ok"]'))hintOff();});}
  HINT.el.hidden=false;if(!HINT.shown){HINT.shown=true;var r0=t.getBoundingClientRect();if(r0.top<70||r0.bottom>window.innerHeight*.55)window.scrollBy(0,r0.top-window.innerHeight*.3);}
  hintPlace();}
function hintPlace(){if(!HINT.el||HINT.el.hidden)return;var t=hintTarget();if(!t){HINT.el.hidden=true;return;}
  var r=t.getBoundingClientRect(),ring=HINT.el.firstChild,tip=HINT.el.lastChild,vw=window.innerWidth,pad=5,tw=Math.min(300,vw-24);
  ring.style.left=(r.left-pad)+'px';ring.style.top=(r.top-pad)+'px';ring.style.width=(r.width+pad*2)+'px';ring.style.height=(r.height+pad*2)+'px';
  var nav=document.querySelector('.nav'),floor=(nav?nav.getBoundingClientRect().top:window.innerHeight)-8,th=tip.offsetHeight||110,up=r.bottom+pad+10+th>floor&&r.top-pad-10-th>8;
  tip.classList.toggle('up',up);tip.style.width=tw+'px';tip.style.left=Math.max(12,Math.min(vw-tw-12,r.left-8))+'px';tip.style.top=(up?r.top-pad-10-th:r.bottom+pad+10)+'px';
  tip.style.setProperty('--ax',Math.max(14,r.left+r.width/2-parseFloat(tip.style.left))+'px');}
window.addEventListener('scroll',hintPlace,{passive:true});window.addEventListener('resize',hintPlace);

/* ---------- two first jobs on the Notepad of a new player ----------
   They lead to the Quests page and the Dungeon and tick themselves once it really happened, with some gold and shards (together enough for the first upgrade +1 when gear upgrades open). An ordinary task with go = quest | boss */
var FIRST_GOLD=25,FIRST_SH=10,FIRST=[['quest','Start your first quest','plan'],['boss','Beat the first boss','dungeon']];
function firstDone(k){return k==='boss'?state.bossesDefeated.length>0:advRuns().length>0||adv().done.length>0;}
function firstJobs(){FIRST.forEach(function(f){if(!firstDone(f[0])&&!state.tasks.some(function(x){return x.go===f[0];}))state.tasks.push({id:rid(),title:f[1],date:today(),done:false,size:'q',tmin:0,subs:[],go:f[0]});});}
function firstOpen(){return state.tasks.some(function(x){return x.go&&!x.done;});}
/* runs inside commit() */
function firstSync(){state.tasks.forEach(function(x){if(!x.go||x.done||!firstDone(x.go))return;x.done=true;state.gold+=FIRST_GOLD;state.shards+=FIRST_SH;actAdd('task','t'+x.id,x.title,x.gxp||0,'');toast(x.title+': done! +'+FIRST_GOLD+' gold, +'+FIRST_SH+' basic shards',true);});}
function firstRow(x){var on=x.done,t='<div class="tt"><div class="qt">'+esc(x.title)+'</div><div class="qm"><span>+'+FIRST_GOLD+' gold</span><span class="fj-s">+'+FIRST_SH+gemSvg(0,15)+'<span class="sr">basic shards</span></span></div></div>';
  return '<li class="todo first'+(on?' done':'')+'">'+(on?'<span class="check" aria-pressed="true">'+ic('check')+'</span>'+t:'<button class="fj" data-act="first-go" data-id="'+x.go+'"><span class="check" aria-hidden="true"></span>'+t+ic('chev')+'</button>')+'<button class="x" data-act="task-del" data-id="'+x.id+'" aria-label="Delete task">\u00d7</button></li>';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="first-go"]'),f;if(!b||!state)return;f=FIRST.filter(function(y){return y[0]===b.dataset.id;})[0];if(!f)return;ui.tab=f[2];ui.sub=null;ui.arena=null;ui.menuId=null;ui.form=false;ui.evForm=null;window.scrollTo(0,0);render();});

/* ---------- the guided start on Home: six short steps, each with a box around the real thing ----------
   state.tour = the step (from 1) a player is at; missing = no tour. Only the first minute (s3Plan) and "Replay the tour" set it, so
   players from before never get it. It waits until nothing else is on screen, and while it is up the cards and messages wait for it.
   [what to point at, title, text, 1 = goes on by itself when the player ticks a habit] */
var TOUR=[
  ['#app li.todo .check[data-act="toggle"][aria-pressed="false"]:not([aria-disabled="true"])','Did one? Tick it!','Tap the box and grab your XP. Not done yet? Tap Next, it will wait for you.',1],
  ['.hbar .segs','Fill the bar','Every tick fills a piece. Get to the chest and it is yours. There is a new one every day.'],
  ['.hbar [data-act="new"]','Add your own','Something you want to do more often? Add it here. Start so small that it feels silly.'],
  ['.seg2','Think bigger','Week, Month and Year hold your bigger goals, each with a calendar.'],
  ['.hbox','Plans and loose ends','Dentist at three? Put it in Events. The Notepad below is for small one-off jobs.'],
  ['.nav>div','Off you go!','Dungeon: beat bosses. Quests: chase one big goal. Hero: wear your loot. More: tools, settings and the Guide, where you can replay this.']
];
var TR={on:false,i:0,el:null,hold:0,wait:0,calm:0,l:[]};
function tourDue(){return !!state&&+state.tour>0&&!SKIP_INTRO&&!!state.onb&&!gateView();}
function tourHere(){return ui.tab==='home'&&!ui.sub&&(ui.hGoal||'daily')==='daily';}
/* nothing else is on screen. Cards that still wait in line (achievements, the streak) come after the tour */
function tourClear(){return !(document.hidden||ui.modal||ui.form||ui.evForm||ui.fighting||ui.streakNew&&!STK_SKIP&&!TR.on||LVHOLD||CEL.on||JC.el||SHEET.open||BUB.el&&!BUB.el.hidden||document.querySelector('#lvup,.modal,#updp,#toast.show,#jfx .j-crit'));}
function tourAsk(ms){clearTimeout(TR.wait);TR.wait=setTimeout(tourTry,ms);}
/* runs after every screen update */
function tourMaybe(){hintMaybe();
  if(TR.on&&!tourHere())tourEnd(true);
  if(TR.on){if(!TR.hold){if(tourClear())setTimeout(tourPlace,30);else tourHold(400);}return;}
  if(tourDue()&&tourHere())tourAsk(700);}
function tourTry(){if(!tourDue()||!tourHere())return TR.on?tourEnd(true):undefined;if(TR.on&&!TR.hold)return;
  if(!tourClear()){TR.calm=0;return tourAsk(300);}
  if(!TR.calm){TR.calm=1;return tourAsk(300);} /* clear twice in a row: the next window may be right behind the first */
  TR.calm=0;tourOpen();}
/* out of sight while something else has the screen; it goes on with state.tour */
function tourHold(ms){TR.hold=1;TR.calm=0;TR.el.hidden=true;tourAsk(ms);}
function tourEl(i){return TOUR[i]?tipEl(TOUR[i][0]):null;}
function tourOpen(){var fresh=!TR.on,i=Math.min(TOUR.length,+state.tour)-1;TR.on=true;TR.hold=0;
  if(!TR.el){var e=TR.el=document.createElement('div');e.id='tour';e.className='tour tips';e.innerHTML='<div class="tour-hole"></div><div class="tour-tip" role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="tour-h" aria-describedby="tour-p"></div>';document.body.appendChild(e);
    e.addEventListener('click',function(ev){var b=ev.target.closest('[data-tour]'),h=e.firstChild.getBoundingClientRect(),x=ev.clientX,y=ev.clientY,a=b&&b.dataset.tour,t;if(!TR.on||TR.hold)return;
      if(a==='next')tourGo(1);else if(a==='back')tourGo(-1);else if(a)tourEnd();
      else if(!ev.target.closest('.tour-tip')&&x>=h.left&&x<=h.right&&y>=h.top&&y<=h.bottom){t=tourEl(TR.i);if(TOUR[TR.i][3]&&t)t.click();else tourGo(1);}});
    window.addEventListener('resize',tourPlace);window.addEventListener('scroll',tourPlace,{passive:true});}
  if(fresh)TR.l=TOUR.map(function(s,k){return k;}).filter(function(k){return k<i||tourEl(k);}); /* what is on this Home: that many steps */
  TR.el.classList.remove('in');TR.el.hidden=false;tourShow(i,1);if(TR.on)requestAnimationFrame(function(){requestAnimationFrame(function(){TR.el.classList.add('in');});});}
function tourGo(d){tourShow(TR.i+d,d);}
function tourShow(i,dir){while(TOUR[i]&&!tourEl(i))i+=dir;if(i<0)return;if(i>=TOUR.length)return tourEnd();
  TR.i=i;if(+state.tour!==i+1){state.tour=i+1;save();}
  var s=TOUR[i],n=TR.l.indexOf(i)+1,last=i===TOUR.length-1,tip=TR.el.lastChild;
  tip.innerHTML='<div class="tour-n small">'+(n||i+1)+' of '+(n?TR.l.length:TOUR.length)+'</div><h2 id="tour-h">'+esc(s[1])+'</h2><p id="tour-p">'+esc(s[1]==='Plans and loose ends'&&firstOpen()?'Dentist at three? Put it in Events. In the Notepad below, two first jobs are waiting, with gold and shards for both.':s[2])+'</p><div class="row">'+(last?'':'<button class="linkb" data-tour="skip">Skip</button>')+'<span style="flex:1"></span>'+(TR.l.some(function(k){return k<i&&tourEl(k);})?'<button class="btn sm" data-tour="back">Back</button>':'')+'<button class="btn sm pri" data-tour="next">'+(last?'Let\'s go':'Next')+'</button></div>';
  /* scroll until the card fits below or above the thing itself */
  var t=tourEl(i),r=t.getBoundingClientRect(),low=document.querySelector('.nav').getBoundingClientRect().top-8,th=(tip.style.width=Math.min(320,innerWidth-24)+'px',tip.offsetHeight)+22;
  if(!t.closest('.nav')&&(r.top<56||r.bottom+th>low))window.scrollBy(0,r.top-Math.max(64,Math.min(low*.35,low-th-r.height)));
  tourPlace();try{tip.focus({preventScroll:true});}catch(x){}}
function tourPlace(){if(TR.on&&!TR.hold)spotPlace(TR.el,tourEl(TR.i));}
/* silent = the screen went away, not the player: the tour comes back at the same step */
function tourEnd(silent){clearTimeout(TR.wait);if(TR.on){TR.on=false;TR.hold=0;TR.el.hidden=true;}else if(silent)return;
  if(silent||!state)return;delete state.tour;state.tourDone=1;state.tickHint=0;save();window.scrollTo(0,0);render();}
/* a tick, by finger or by keyboard: show the XP and whatever it wins first, then go on */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('li.todo .check[data-act="toggle"]');if(!b||!TR.on||!TOUR[TR.i][3])return;var id=b.dataset.id;
  setTimeout(function(){var q=byId(id);if(!TR.on||!q||!isDone(q))return;state.tour=TR.i+2;save();tourHold(1100);},0);});
document.addEventListener('keydown',function(e){if(TR.on&&!TR.hold&&e.key==='Escape'){e.stopImmediatePropagation();tourEnd();}},true);
