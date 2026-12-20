/* Life Questlog: first start for a new player (3 quick questions and suggested starter habits) and the guided tour. */
'use strict';
/* ---------- the three questions ---------- */
var ONB_Q=[
  {k:'goal',q:'Why do you want to use Life Questlog?',o:[['habits','Build better daily habits'],['goal','Reach one big goal'],['structure','Get more structure in my days'],['feel','Feel calmer and healthier']]},
  {k:'area',q:'Which part of your life do you want to start with?',o:[['body','Body: movement, sleep, food'],['mind','Mind: reading, learning, focus'],['craft','Craft: a skill, hobby or creative work'],['career','Career: work, study, money'],['spirit','Spirit: calm, faith, the people around you']]},
  {k:'time',q:'How much time can you give it on a normal day?',o:[['2','5 to 10 minutes'],['3','15 to 30 minutes'],['4','An hour or more']]}
];
/* starter habits per area: [habit, anchor]; small on purpose, so the first weeks are easy to keep */
var ONB_LIB={
  body:[['Drink a glass of water','After waking up'],['Walk for 20 minutes','After lunch'],['Stretch for 5 minutes','After brushing my teeth'],['Phone away by 22:30','After setting my alarm']],
  mind:[['Read 10 pages','After dinner'],['Learn something for 15 minutes','After my first coffee'],['No phone for the first 30 minutes','After waking up'],['Write down one thing I learned','Before bed']],
  craft:[['Practice my skill for 15 minutes','After dinner'],['Make something small','After work'],['Study one lesson or tutorial','During lunch'],['Save or share today\'s work','Before bed']],
  career:[['Plan tomorrow\'s top 3 tasks','Before I finish work'],['45 minutes of focused work','After my first coffee'],['Clear my inbox once','After lunch'],['Write down today\'s spending','Before bed']],
  spirit:[['Write 3 things I\'m grateful for','Before bed'],['5 minutes of quiet, prayer or meditation','After waking up'],['Message a friend or family member','During lunch'],['Walk without my phone','After dinner']]
};
function onbSuggest(a){var area=a.area||'mind',n=+a.time||3,out=[],seen={};
  function add(kind,title,anchor,stat,on,effort,sub){if(seen[title])return;seen[title]=1;out.push({kind:kind,title:title,anchor:anchor||'',stat:stat,on:on,effort:effort||1,sub:sub});}
  ONB_LIB[area].forEach(function(h,i){add('daily',h[0],h[1],area,i<n);});
  if(a.goal==='goal'){add('main','Choose one big goal for this year','', 'mind',true,3,'Write down why it matters to you');add('weekly','Weekly review: one step closer to my big goal','Sunday evening','mind',true,2);}
  if(a.goal==='structure'){add('weekly','Plan next week','Sunday evening','career',true,2);add('daily','Plan tomorrow\'s top 3 tasks','Before I finish work','career',n>=3);}
  if(a.goal==='feel'){add('daily','Write 3 things I\'m grateful for','Before bed','spirit',n>=3);add('daily','Walk for 20 minutes','After lunch','body',n>=4);}
  if(a.goal==='habits'){add('weekly','Weekly review: what worked this week','Sunday evening','mind',n>=3,2);}
  return out;}
function onbView(){var st=ui.onbStep||0,a=ui.onbA||(ui.onbA={}),steps=ONB_Q.length+(cloudOn()?1:2),pos=cloudOn()?st-1:st,dots='<div class="onbdots" aria-hidden="true">',i;
  for(i=0;i<steps;i++)dots+='<i class="'+(i<=pos?'on':'')+'"></i>';dots+='</div>';
  if(st===0&&!cloudOn())return '<div class="authw"><section class="card authc">'+dots+'<div class="authl">'+ic('hero')+'<span>Life Questlog</span></div><h1 class="disp">Welcome, hero</h1><p class="small muted">Turn your habits and goals into a game. Every habit you do makes your hero stronger.</p>'+
    '<form data-form="onbname" class="authf"><label class="f"><span class="cap">What should we call you?</span><input type="text" name="name" maxlength="16" autocomplete="nickname" placeholder="Your name" value="'+esc(state.name&&state.name!=='Hero'?state.name:'')+'"></label><button class="btn pri full" type="submit">Continue</button></form></section></div>';
  var qi=st-1;if(qi<ONB_Q.length&&qi>=0){var Q=ONB_Q[qi];
    return '<div class="authw"><section class="card authc">'+dots+'<p class="cap">Question '+(qi+1)+' of '+ONB_Q.length+'</p><h1 class="disp onbq">'+esc(Q.q)+'</h1><div class="stack onbo">'+Q.o.map(function(o,i){return '<button class="btn full onbopt" data-act="onb-pick" data-k="'+Q.k+'" data-id="'+o[0]+'" aria-pressed="'+(a[Q.k]===o[0])+'"><span class="onbl">'+'ABCDE'.charAt(i)+'</span><span>'+esc(o[1])+'</span></button>';}).join('')+'</div>'+
     (qi>0||!cloudOn()?'<button class="linkb" data-act="onb-back" style="margin-top:12px">Back</button>':'')+'</section></div>';}
  var list=ui.onbList||(ui.onbList=onbSuggest(a));
  return '<div class="authw"><section class="card authc">'+dots+'<h1 class="disp">Your starter plan</h1><p class="small muted">Based on your answers. Tick what you want to start with; you can change everything later. Starting small works best.</p>'+
   '<div class="stack onbs">'+list.map(function(h,i){return '<button class="onbh" data-act="onb-tog" data-id="'+i+'" aria-pressed="'+!!h.on+'"><span class="onbck">'+ic('check')+'</span><span class="onbt">'+(h.anchor?'<span class="anc">'+esc(h.anchor)+' →</span>':'')+'<b>'+esc(h.title)+'</b><span class="small muted">'+({daily:'Daily habit',weekly:'Weekly goal',main:'Main quest'}[h.kind])+' · '+statName(h.stat)+'</span></span></button>';}).join('')+'</div>'+
   '<button class="btn pri full" data-act="onb-done" style="margin-top:14px">Start my adventure</button><button class="linkb" data-act="onb-back" style="margin-top:10px">Back</button></section></div>';}
function onbFinish(){var list=(ui.onbList||[]).filter(function(h){return h.on;});
  if(clFreshState(state))state.quests=[];
  list.forEach(function(h){var q=mk(h.kind,h.title,h.stat,h.effort);q.anchor=h.anchor;if(h.sub)q.subs=[{id:rid(),title:h.sub,done:false}];state.quests.push(q);});
  state.onb=1;state.onbAnswers={goal:ui.onbA.goal||'',area:ui.onbA.area||'',time:ui.onbA.time||''};ui.onbStep=0;ui.onbList=null;ui.tab='home';ui.hGoal='daily';
  commit();if(list.length)toast('Your starter plan is ready. Tick a habit when you have done it.');}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;
  if(a==='onb-pick'){ui.onbA=ui.onbA||{};ui.onbA[b.dataset.k]=b.dataset.id;ui.onbList=null;ui.onbStep=(ui.onbStep||0)+1;render();window.scrollTo(0,0);}
  else if(a==='onb-back'){ui.onbStep=Math.max(cloudOn()?1:0,(ui.onbStep||0)-1);render();}
  else if(a==='onb-tog'){var h=ui.onbList[+b.dataset.id];h.on=!h.on;b.setAttribute('aria-pressed',String(h.on));}
  else if(a==='onb-done'){onbFinish();}
  else if(a==='tour-again'){state.tourDone=0;ui.tab='home';ui.sub=null;ui.hGoal='daily';save();render();window.scrollTo(0,0);}
  else if(a==='onb-again'){state.onb=0;ui.onbStep=cloudOn()?1:0;ui.onbA={};ui.onbList=null;save();render();window.scrollTo(0,0);}});
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.dataset.form!=='onbname')return;e.preventDefault();var n=(f.elements.name.value||'').trim();state.name=(n||'Hero').slice(0,16);ui.onbStep=1;save();render();},true);
function gateView(){if(cloudOn()&&!CL.session&&!SKIP_INTRO)return authView();if(CL.choice)return choiceView();
  if(!state.onb&&!SKIP_INTRO){if(cloudOn()&&!ui.onbStep)ui.onbStep=1;return onbView();}return '';}

/* ---------- guided tour: a box around each button with a short explanation ---------- */
var TOUR=[
  ['.card.hh','This is your hero','Every habit, goal and quest you finish gives XP. Your hero levels up with you, and gear and bosses open up as you grow.'],
  ['.seg2','Day, week, month and year','Switch between today\'s habits and your weekly, monthly and yearly goals. Each period also shows its calendar.'],
  ['li.todo .check','Tick it when it\'s done','Tap the box when you have done a habit. You earn XP and gold, and the streak grows by a day.'],
  ['li.todo .more','Options for a habit','Edit it, freeze it during a holiday without losing the streak, or retire it once it runs on its own.'],
  ['[data-act="new"][data-kind="daily"]','Add a habit','Keep it small. Give it an anchor, like "After morning coffee", so it is tied to something you already do.'],
  ['.sfzl','Streak freezes','Missing one day keeps your streak. A freeze protects a second missed day. You earn one for every 7 perfect days. Tap i to read more.'],
  ['.hbox [data-act="ev-new"]','Events today','Add appointments and plans for today. Tick them off when they are done; they give XP too.'],
  ['.notepad','Notepad','One-off to-dos for today. Finished tasks give forge shards to upgrade your gear.'],
  ['.nb[data-id="plan"]','Quests','Big goals with steps, small side quests, and projects with tasks and status updates.'],
  ['.nb[data-id="hero"]','Hero','Your gear, stats and skills. Chests give new gear; equip what makes you stronger.'],
  ['.nb[data-id="dungeon"]','Dungeon','Fight bosses that stand for bad habits, with the strength you build. It opens at level 3.'],
  ['.nb[data-id="more"]','More','Journal, weekly log, achievements, analytics and settings. You can replay this tour in Settings.']
];
var TR={on:false,i:0,el:null};
function tourMaybe(){if(TR.on){setTimeout(tourPlace,30);return;}
  if(SKIP_INTRO||!state||!state.onb||state.tourDone||ui.tab!=='home'||ui.sub||ui.form||ui.evForm||ui.modal||gateView())return;
  clearTimeout(TR.wait);TR.wait=setTimeout(function(){if(TR.on||state.tourDone||ui.tab!=='home'||ui.form||ui.modal)return;if(document.getElementById('lvup')){TR.wait=setTimeout(tourMaybe,1500);return;}tourStart();},700);}
function tourStart(){TR.on=true;TR.i=0;if(!TR.el){TR.el=document.createElement('div');TR.el.id='tour';TR.el.className='tour';TR.el.innerHTML='<div class="tour-hole"></div><div class="tour-tip" role="dialog" aria-modal="true" aria-labelledby="tour-h"></div>';document.body.appendChild(TR.el);
    TR.el.addEventListener('click',function(e){var t=e.target.closest('[data-tour]');if(!t)return;var a=t.dataset.tour;if(a==='next')tourGo(1);else if(a==='back')tourGo(-1);else tourEnd();});
    window.addEventListener('resize',function(){if(TR.on)tourPlace();});}
  TR.el.hidden=false;tourShow(0,1);}
function tourGo(d){tourShow(TR.i+d,d);}
function tourShow(i,dir){while(i>=0&&i<TOUR.length&&!document.querySelector(TOUR[i][0]))i+=dir||1;if(i<0)i=0;if(i>=TOUR.length)return tourEnd();
  TR.i=i;var s=TOUR[i],t=document.querySelector(s[0]);if(t&&!t.closest('.nav'))t.scrollIntoView({block:'center'});
  var tip=TR.el.querySelector('.tour-tip'),last=!TOUR.slice(i+1).some(function(x){return document.querySelector(x[0]);});
  tip.innerHTML='<div class="tour-n small">'+(i+1)+' of '+TOUR.length+'</div><h2 id="tour-h">'+esc(s[1])+'</h2><p>'+esc(s[2])+'</p><div class="row"><button class="linkb" data-tour="skip">Skip tour</button><span style="flex:1"></span>'+(i>0?'<button class="btn sm" data-tour="back">Back</button>':'')+'<button class="btn sm pri" data-tour="next">'+(last?'Done':'Next')+'</button></div>';
  setTimeout(tourPlace,60);}
function tourPlace(){if(!TR.on||!TR.el)return;var s=TOUR[TR.i],t=document.querySelector(s[0]),hole=TR.el.querySelector('.tour-hole'),tip=TR.el.querySelector('.tour-tip');if(!t)return;
  var r=t.getBoundingClientRect(),pad=6,vw=window.innerWidth,vh=window.innerHeight;
  hole.style.left=(r.left-pad)+'px';hole.style.top=(r.top-pad)+'px';hole.style.width=(r.width+pad*2)+'px';hole.style.height=(r.height+pad*2)+'px';
  var tw=Math.min(320,vw-24),th=tip.offsetHeight||140,below=r.bottom+pad+12,above=r.top-pad-12-th;
  tip.style.width=tw+'px';tip.style.left=Math.max(12,Math.min(vw-tw-12,r.left+r.width/2-tw/2))+'px';
  tip.style.top=((below+th<vh-8||above<8)?Math.min(below,vh-th-8):above)+'px';}
function tourEnd(silent){if(!TR.on)return;TR.on=false;if(TR.el)TR.el.hidden=true;if(!silent&&state){state.tourDone=1;save();}}
window.addEventListener('scroll',function(){if(TR.on)tourPlace();},{passive:true});
