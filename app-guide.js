/* Herobit: first-visit intros on every page, the Guide (everything in one place), and reminders switched on
   by default in the Android app. Loaded after app-native.js. */
'use strict';

/* What every page is for, as listed in More > Guide. The intros on the pages themselves are in TIPS, below. */
var INTRO={
  plan:{t:'Quests: the long game',b:[
    'The card on top knows one good next step. Keep a habit up and it offers a slightly harder one. Struggling? It makes it smaller. Tap the line below it to see your whole road.',
    'Pick one big goal. The app cuts it into chapters and puts small steps on your Home page, on days that suit you.',
    'Reading a book? Move your bookmark when you read more or less, and the page goal on Home moves along. A day counts twice what you planned at most, the rest counts next time.',
    'Missed a step? It moves to another day. Every chapter ends with a chest, and the finish gives a title and a world you can only get here.']},
  projects:{t:'Projects',b:[
    'For anything bigger than a to-do list: moving house, a renovation, launching something. You find them in More › Tools.',
    'Add tasks, then steps under each one. Waiting on someone? Drop a status update on the task.']},
  dungeon:{t:'Welcome to the Dungeon',b:[
    'A boss lives on every floor, and every boss is a bad habit. Tap one to see your win chance. Beat it and you climb one floor up. Losing costs nothing but a bit of pride.',
    'Your level, gear and skills set your attack, defence and health. Train a boss\'s weak skill for +10% attack. Potions are used automatically.',
    'Real life counts here: everything you finish today fires you up for +3% attack, up to +15%, until midnight.',
    'A first win pays XP, gold and a chest with gear. Each of the nine big bosses drops a key piece. The whole key wakes the Warden of the door on the roof, at level 99. Beat him and the next realm opens.']},
  hero:{t:'Your hero',b:[
    'Tap a gear slot to swap what you\'re wearing. When you compare, green is better and red is worse. A green level number means there is something better in Storage. Chests and boss wins drop loot into Storage. Level and Upgrade show what you gain before you pay.',
    'Skills grow from the habits you tag with them. Shards make your gear stronger: tap a piece you wear and put them in. You get them from habits, tasks, chests and from breaking gear you do not need. The better kinds come from Ultras, Mythics and the bigger chests, and in Storage you can change '+CONV[0]+' basic shards into 1 ultra, or '+CONV[1]+' ultra into 1 mythic. Your companion gives a bonus.']},
  shop:{t:'The Shop',b:[
    'Spend gold on gear, potions and shards. You earn gold with habits, quests, chests and bosses.',
    'Gear changes every day, shards restock every Monday.',
    'Short on gold? Sell gear you don\'t need from Storage on the Hero tab.']},
  journal:{t:'Journal',b:[
    'Write how your day went and rate your mood. Two sentences count.',
    'Writing on days in a row builds a journal streak, and there are achievements for it.',
    'The tabs at the top hold your Adventure log and the Quotes. You can\'t write in the future. We checked.']},
  weeklog:{t:'Adventure log',b:[
    'A full record of everything you\'ve done: habits, goals, quests, tasks and events, plus your journal.',
    'This month is open at the top. Earlier months and years fold away; tap one to open it.',
    'Copy a month and paste it into a chat with Claude for a proper review.']},
  quotes:{t:'Quotes',b:[
    'Something to read when your motivation is on a coffee break.',
    'Save the ones that hit. Five saves unlocks an achievement.']},
  suggest:{t:'Quest ideas',b:[
    'Suggestions based on the quests you keep and the skills you\'ve been ignoring.',
    'They refresh every day. Add one with a single tap.']},
  ach:{t:'Progress',b:[
    'Every achievement gives a small reward, and the bar shows how close you are.',
    'Many unlock something: a background or a companion. You find those under Customize.']},
  troph:{t:'Trophies',b:[
    'Every big boss you beat leaves a trophy here. The lore cards you find are below them.']},
  pets:{t:'Your companions',b:[
    'Bring one companion along. It gives a bonus, fights bosses next to you and levels up to '+PET_MAX+'. Every level makes it stronger.',
    'A companion rewards you at level '+PET_T+', '+PET_G+' and '+PET_MAX+': a title, a mythic piece of gear, and half of its bonus for good, even when another one walks with you.']},
  bgs:{t:'Backgrounds',b:[
    'Pick the world your hero stands in. You win new ones with achievements, big quests, sets and the boss of the month.']},
  proof:{t:'Proof',b:[
    'What you really did, counted from your own ticks. If a habit has a number in its name, like "Read 10 pages", the pages add up. Otherwise it counts the days.',
    'After 7, 30, 100, 200 and 365 days, and every year after that, one of these gets its own moment.']},
  stats:{t:'Stats',b:[
    'Your progress in numbers: this week\'s habits, skills, your roadmap, mood and all-time totals.',
    'If the line goes up, keep doing what you\'re doing.']}
};
/* rules worth knowing, shown in the Guide */
var GUIDE_RULES=[
  ['Where things are',[
    'Tools: your workouts, your Projects, quest ideas, and your Journal with the Adventure log and the Quotes.',
    'Customize: your companions and backgrounds. Progress: your achievements, trophies, lore cards and stats.',
    'The Shop is on the Hero tab, next to Storage. Quest ideas are in More › Tools.',
    'A small ! means something new: loot, a goal you can tick off, an unlock. Follow it and open the thing to clear it.',
    'Found a bug or have an idea? More › Send feedback. A real human reads every one.']],
  ['XP and difficulty',[
    'Every habit, goal and quest has a difficulty. Medium pays 2× an Easy one, Hard 3× and Epic 5×.',
    'Be honest about it. Nobody checks, but nobody else levels up either.',
    'Streaks pay extra: +10% XP for every day in a row, up to +50%.',
    'Everything you finish pays, always. On a monster day the extra XP counts for a little less, so marking it all Epic is no shortcut. Showing up tomorrow is.',
    'Three or more habits today? Finish them all for a perfect day, and the chest on your progress bar opens right away. One a day.',
    'The daily bounty on Home is one small goal from what you already planned. Finish it for a small chest with gold and shards, more as you level up. Miss it and nothing happens.',
    'Gold comes with every bit of XP. Habits give shards too: the harder the habit and the higher your level, the more, up to a limit a day. Tasks and events also drop some.']],
  ['Streaks',[
    'Your daily streak grows on the first open of each day. One missed day will not end it, once every '+GRACE_GAP+' days. Two becomes a habit.',
    'You get a small daily chest just for opening Herobit. After 7, 14 and 30 days in a row you get a special one, and they keep coming. The longer the streak, the better the chest.',
    'Miss one day of a habit and its streak survives, once every '+GRACE_GAP+' days.',
    'A second missed day would end it, unless you have a streak freeze. Freezes are used automatically and protect every habit for that day.',
    'You earn a freeze for every '+SFZ_EVERY+' perfect days and can hold '+SFZ_MAX+'.']],
  ['Reminders',[
    'In the Android app you get one reminder a day, and only when you still have habits open.',
    'Change the time or turn it off in Settings › Daily reminder.']],
  ['Workouts',[
    'Every month has its own boss, from level 20 on. Finished daily habits charge your attack. Go to his arena from Home and hit him. Beat him before the month ends and he joins you.',
    'Want a goal that only counts real training? Make a daily, weekly or monthly goal, open More options and pick "Finish workouts" under Hard lock. You can tick it once you finished that many.',
    'Every workout in your History counts on its own day, also two on one day. A goal you just tick by hand still works too.',
    'The rest timer starts each time you tick a set and beeps twice when it is over. Tick the next set and it starts again. Set it with the gear in Workouts, or change it during your workout.',
    'In the newest Android app it also beeps with the screen off, and your music goes down for a moment. On an iPhone it only beeps while Herobit is open on the screen, and not when the phone is on silent.']]
];

/* the bottom sheet used for notices and lore cards */
var SHEET={open:false,el:null};
function sheetShow(title,lines,btn){var e=SHEET.el;if(!e){e=document.createElement('div');e.id='sheet';e.className='sheet';e.hidden=true;
    e.addEventListener('click',function(ev){if(ev.target===e||ev.target.closest('[data-sheet="ok"]'))sheetHide();});document.body.appendChild(e);SHEET.el=e;}
  e.innerHTML='<div class="sheet-card" role="dialog" aria-modal="true" aria-labelledby="sheet-h"><h2 id="sheet-h" class="disp">'+esc(title)+'</h2><ul>'+lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>'+
    '<p class="small muted">You can read this again in More › Guide.</p><button class="btn pri full" data-sheet="ok">'+esc(btn||'Got it')+'</button></div>';
  e.hidden=false;SHEET.open=true;void e.offsetWidth;e.classList.add('in');setTimeout(function(){var b=e.querySelector('[data-sheet="ok"]');if(b)b.focus();},50);}
function sheetHide(){var e=SHEET.el;if(!e||!SHEET.open)return;SHEET.open=false;e.classList.remove('in');setTimeout(function(){if(!SHEET.open)e.hidden=true;if(state)introCheck();},260);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&SHEET.open)sheetHide();});

/* ---------- page intros: the first time you open a page, one to three steps point at the real thing on it ----------
   One plain table. page: [[what to point at, title, one short sentence], ...]. The first match that is on screen counts, a step
   without one is skipped, and at most TIP_MAX steps are shown. A page of which nothing matches stays quiet and unseen.
   Seen pages are in state.tips, set when an intro is really on screen (the old state.intro was set before, so a level-up could eat
   one). A step can carry a fourth word, its key: a really NEW function, or something that is not on the page at the first visit. Who saw the page already gets to see just
   that step, once, the first time it is on screen (state.tips['+key']). A new player gets it in the normal introduction and never again. Home has the tour (app-onboard.js):
   put a new function there in TIPS.home too, with a key; for new players the tour counts as having seen it. Never use a key twice. r counts the replays from Settings. Looking is not progress: clHash leaves tips out and clAdopt joins them (app-cloud.js). */
var TIP_MAX=3,TIPS={
  home:[['.pm-l','Perfect months','3 perfect weeks make one, whenever you start. One missed week is fine.','pmrun']],
  /* the first habit he makes himself: the whole form, one thing at a time */
  habit:[
    ['#f-title','Name it','Say exactly what you will do. Not "Get fit", but "Walk for 10 min".'],
    ['#f-eff','How hard is it?','Harder habits give more XP and shards. Start easy, you can always go up.','habsh'],
    ['#days-wrap','Pick your days','Tap the days it should come back. Tap none and it comes back every day. A time is up to you.'],
    ['#f-sk','What does it train?','These skills grow each time you tick it. Pick up to three.'],
    ['#f-sub','Add it, done!','Tick it on Home for XP and gold. Want a timer or a lock on it? Look in More options.']],
  dungeon:[
    ['.fl.now','The tower','This one is next. Tap it to see your odds, then fight. Losing costs you nothing.'],
    ['.tw-o','The map','See the whole tower, look back at bosses you beat and jump to any floor.'],
    ['.fl.door.now .fl-p','The Warden','He guards the door to the next realm. Beat him and it opens.'],
    ['.tw-k','The key','Each big boss drops a piece. Nine pieces wake the Warden of the door.']],
  plan:[
    ['.aq-fin','You made it','Every step is done. Claim your big reward!'],
    ['.aq-po.big','One big goal','Pick a quest. The app turns it into small steps in your week.'],
    ['[data-act="aq-own"]','Your own idea','Not in the list? Make your own quest.'],
    ['.qp-r','Your next step','Tick it here or on Home, it is the same step.'],
    ['.qp-f','Open a quest','See your map and chests. The dots on it change the days or pause it, nothing gets lost.','qopen'],
    ['.qp-q.on .bkb','Your bookmark','Read more or less? Move it. Your next page goal moves along, here and on Home.','bookmark'],
    ['.qp-ban','The set you chase','Tap it to start adventures that win the pieces. Two can run at a time.','chase']],
  projects:[['[data-act="pj-new"]','Projects','For big jobs, like moving house. Say what done looks like and pick a reward.']],
  project:[
    ['[data-form="pjtask"]','Cut it into tasks','Add tasks, with a date if you like. Each one can have steps and its own status.'],
    ['[data-form="pjup"]','Keep track','Write down what changed, so you know where you were.'],
    ['[data-act="pj-finish"]','The finish','All tasks done? Finish it here for your XP and gold.']],
  hero:[
    ['.hstage .hs-l','Your gear','Legendary is the best grade, then Mythic. Tap a slot to swap, upgrade or restyle a piece.','grades'],
    ['.hs-pow','Gear power','Higher is stronger. Tap it for all your stats and skills. Look, on the left, changes your hero.'],
    ['.hd-store','Storage','Everything you win lands here. The doors next to it open as you level up.']],
  store:[
    ['.stfl','Your loot','Tap a piece to wear, sell or break it. A green number beats what you wear now.'],
    ['.shb','Your shards','Tap to change basic ones into ultra, and ultra into mythic.','shardbox'],
    ['.sel-h','Spring cleaning','Hold an item, tap the others, then sell or break them together.']],
  sets:[
    ['.st-c','Full sets','Six pieces that belong together. Wear 2, 4 or 6 for a bonus. Tap one to see how to win them.']],
  shop:[
    ['.stack .card','Potions','Used by themselves in a boss fight. Handy for the big ones.'],
    ['[data-act="buy-shard"]','Shards','They make your gear stronger. New ones every Monday.'],
    ['[data-act="buy-gear"]','Gear for sale','New gear every day. Gold comes from habits, bosses and chests.']],
  more:[
    ['.mrow[data-id="tools"]','Your tools','Workouts, your journal, projects for big jobs and fresh quest ideas.'],
    ['.mrow[data-id="ach"]','Your progress','Proof of what you really did, achievements, trophies, stats and your Compass.','proofin'],
    ['.mrow[data-id="guide"]','Lost?','The Guide explains everything. Settings has the look, reminders and backups.']],
  tools:[
    ['.mrow[data-id="workouts"]','Workouts','Plan your training and log every set.'],
    ['.mrow[data-id="journal"]','Journal','Two sentences about your day is plenty. Your Adventure log and quotes are in here too.'],
    ['.mrow[data-id="projects"]','Projects and ideas','Projects are for big jobs, like moving house. Quest ideas has new habits for you.']],
  workouts:[
    ['.wo-days','Your week','Tap a day to plan a workout on it. It comes back every week.'],
    ['.seg .sg[data-id="hist"]','Look back','History keeps every workout, Progress shows your best sets. Make your own with + New.'],
    ['.wo-gear','Goal and rest timer','Set your weekly goal and your rest. A goal on Home can count workouts, with Hard lock.','wolock']],
  woedit:[
    ['.wo-wd','Pick the days','It is planned on these days every week.'],
    ['[data-act="wo-pick"]','Add exercises','Pick from the list or type your own. Then set how many sets and reps.']],
  wolog:[
    ['.wo-r .check','Tick every set','Done with a set? Tick it, and your rest starts by itself.'],
    ['#wo-rt','Rest timer','Beeps twice when your rest is over. Make it longer or shorter, or turn it off.','restTimer'],
    ['.wo-fin','All done?','Finish it. It counts for your week and for goals behind a Hard lock.']],
  journal:[
    ['#j-text','Today\'s entry','Write a few words, or let your voice do the typing. Tap a day on top to read it back.'],
    ['.mood','Your mood','Pick the face that fits today. A tag, like work or sport, helps to look back later.'],
    ['.sg[data-id="weeklog"]','More in here','The Adventure log keeps all you did. Quotes are for a slow day.']],
  weeklog:[
    ['.fmore','Your adventure so far','Everything you finished, month by month. Tap one to open it.'],
    ['[data-act="wlcopy"]','Take it with you','Copy a month and paste it in a chat with Claude for a good look back.']],
  quotes:[['.save','Quotes','A little push for slow days. Tap the star to keep one, it goes under saved on top.']],
  suggest:[
    ['.sugc','Quest ideas','Picked for you, new every day. One tap adds one. Not for me brings another.'],
    ['[data-act="report"]','Want real advice?','Copy your progress and paste it in a chat with Claude.']],
  pets:[
    ['.petc','Your companions','Tap one to bring it along and see what it earns you as it levels up. The star keeps it on top.'],
    ['.sg[data-id="bgs"]','Backgrounds','Give your hero a new place to stand.']],
  bgs:[['.bgc','Backgrounds','Tap one to move there, the star keeps it on top. Achievements, quests and sets win you more.']],
  ach:[
    ['.ach','Almost there','The closest achievement is on top. Harder ones give more.'],
    ['.sg[data-id="troph"]','Trophies and more','Your boss trophies and lore cards. Stats has your numbers, Compass shows how you work.']],
  troph:[
    ['.tshelf','Trophy shelf','Every big boss you beat leaves one here.'],
    ['.lore-c','Lore cards','You find them by doing what is on the card. Tap one you found to read it.']],
  proof:[
    ['.pfgrid','What you really did','Counted from your own ticks. Put a number in a habit, like "Read 10 pages", and it adds up.'],
    ['.pfcard','Where it began','Tap one to see your first time next to your total, and to share it.']],
  stats:[
    ['.seg+.card','This week','How many of your habits you did each day. Your skills and all your totals are below.'],
    ['[data-act="share"]','Show it off','Makes a picture of your level, streak or year to send to a friend.']],
  compass:[
    ['.sg[data-id="compass"]','Your Compass','It learns how you work from your own ticks, and says so when you drift.'],
    ['[data-act="cp-no"]','Not true?','Take away what does not fit you.','cpno'],
    ['#cp-note','A line to yourself','Write it on a good day. You get it back on a bad one.','cpnote']],
  settings:[
    ['.set-ui','Your style','Pick a look, light or dark. Your name, your hero and the sounds are here too.'],
    ['[data-form="rem"]','One reminder a day','Only when habits are still open. Pick the time, or turn it off.'],
    ['[data-act="export"]','Keep a copy','The app keeps a copy a day. Export saves one yourself, Import brings it back.']]
};
var TP={on:false,k:'',l:[],i:0,el:null,vis:'',t:0,till:0,y:0,sy:null};
function tipsSeen(){var x=state.tips;return x&&typeof x==='object'&&!Array.isArray(x)?x:(state.tips={r:0});}
function tipsReset(){state.tips={r:((+tipsSeen().r)||0)+1};TP.vis='';}
/* two phones: seen on one is seen on both, unless the intros were replayed since */
function tipsJoin(a,b){a=a||{};b=b||{};var ra=+a.r||0,rb=+b.r||0;return ra!==rb?(ra>rb?a:b):Object.assign({},a,b);}
document.addEventListener('click',function(e){if(state&&e.target.closest&&e.target.closest('[data-act="tour-again"]')){tipsReset();save();}},true);

/* which page is on screen */
function introKey(){if(ui.tab==='home')return ui.form&&!ui.editId&&!ui.sub&&(ui.formKind||'daily')==='daily'?'habit':ui.sub||ui.form?'':'home';if(ui.tab==='more')return ui.sub==='projects'&&ui.projId?'project':ui.sub==='workouts'&&ui.wv&&ui.wv!=='home'?{log:'wolog',edit:'woedit'}[ui.wv]||'':ui.sub==='workouts'&&ui.wv==='log'?'wolog':ui.sub||'more';if(ui.tab==='plan')return 'plan';
  if(ui.tab==='dungeon')return unlocked('dungeon')&&ui.arena==null?'dungeon':'';if(ui.tab==='hero')return ui.sub||'hero';return '';}
/* an intro never lands on top of a chest, a level-up, a card or any window */
function introBlocked(){return SKIP_INTRO||PF.on||!state||!state.onb||!!gateView()||TR.on||!!state.tour&&ui.tab==='home'||SHEET.open||!!document.getElementById('lvup')||!!LVHOLD||!!ui.modal||!!ui.form&&introKey()!=='habit'||!!ui.evForm||!!ui.fighting||!!ui.streakNew&&!STK_SKIP||
  (typeof CEL!=='undefined'&&(CEL.on||CEL.q.length>0&&!state.tickHint))||(typeof JC!=='undefined'&&!!JC.el)||(typeof JT!=='undefined'&&JT.q.length>0)||(typeof TW!=='undefined'&&TW.on&&(TW.busy||state.climb<towerPos()))||!!document.querySelector('.modal,#updp,#toast.show,#jfx .j-crit');}
function tipEl(sel){var l=document.querySelectorAll(sel),i,r;for(i=0;i<l.length;i++){r=l[i].getBoundingClientRect();if(!l[i].closest('[hidden]')&&r.width>8&&r.height>8)return l[i];}return null;}
/* what this page still has to tell: all of it the first time, later only the steps with a key he has not seen. Home was told by the tour */
function tipsDue(k){var x=tipsSeen(),l=TIPS[k]||[];return x[k]||k==='home'?l.filter(function(s){return s[3]&&!x['+'+s[3]];}):l;}
function tipsKeep(l){var x=tipsSeen();l.forEach(function(s){if(s[3])x['+'+s[3]]=1;});}
function tipSteps(k){return tipsDue(k).filter(function(s){return !!tipEl(s[0]);}).slice(0,k==='habit'?5:TIP_MAX);}
/* runs after every screen update */
function introCheck(){if(!state)return;var k=introKey(),old=TP.vis;
  if(TP.on){if(k!==TP.k||ui.modal||ui.fighting||gateView())tipsEnd();else setTimeout(tipPlace,30);}
  if(!SKIP_INTRO&&remAutoDue()){if(!introBlocked()){remAuto();return;}clearTimeout(TP.rt);TP.rt=setTimeout(introCheck,1000);} /* the card or window that is up goes first */
  if(!SKIP_INTRO&&setsOpen()&&state.sets.on===1){if(!introBlocked()){setIntro();return;}clearTimeout(TP.st);TP.st=setTimeout(introCheck,1000);} /* the first mythic opens the sets */
  if(k===old)return;TP.vis=k;clearTimeout(TP.t); /* a page counts as opened once; one intro each time at most */
  if(!k||SKIP_INTRO||!tipsDue(k).length)return;TP.till=Date.now()+6000;TP.t=setTimeout(introTry,450);}
/* something else is on screen: wait for it a moment, and otherwise leave it for the next visit */
function introTry(){var k=TP.vis;if(!state||TP.on||introKey()!==k)return;
  if(document.hidden||introBlocked()){if(Date.now()<TP.till)TP.t=setTimeout(introTry,500);return;}
  var l=tipSteps(k);if(l.length)tipsStart(k,l);}
function tipsStart(k,l){var e=TP.el;
  if(!e){e=TP.el=document.createElement('div');e.id='tips';e.className='tour tips';document.body.appendChild(e);
    e.addEventListener('click',function(ev){var b=ev.target.closest('[data-tip]'),h=e.firstChild.getBoundingClientRect(),x=ev.clientX,y=ev.clientY;if(!TP.on)return;
      if(b?b.dataset.tip==='next':!ev.target.closest('.tour-tip')&&x>=h.left&&x<=h.right&&y>=h.top&&y<=h.bottom)tipShow(TP.i+1);
      else if(b||!ev.target.closest('.tour-tip'))tipsEnd();});
    window.addEventListener('resize',tipPlace);window.addEventListener('scroll',tipPlace,{passive:true});}
  e.innerHTML='<div class="tour-hole"></div><div class="tour-tip" role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="tip-h" aria-describedby="tip-p"></div>';
  TP.on=SHEET.open=true;TP.k=k;TP.l=l;TP.sy=null;TP.y=window.scrollY;if(k!=='home')tipsSeen()[k]=1;tipsKeep(l);save();e.hidden=false;e.classList.remove('in');tipShow(0);
  requestAnimationFrame(function(){requestAnimationFrame(function(){e.classList.add('in');});});} /* SHEET.open keeps every other card, message and climb waiting */
function tipShow(i){while(i<TP.l.length&&!tipEl(TP.l[i][0]))i++;if(i>=TP.l.length)return tipsEnd();TP.i=i;
  var s=TP.l[i],n=TP.l.length,last=i===n-1,tip=TP.el.querySelector('.tour-tip'),t=tipEl(s[0]),r=t.getBoundingClientRect(),nav=document.querySelector('.nav'),low=nav?nav.getBoundingClientRect().top:innerHeight;
  if(!t.closest('.nav')&&(r.top<56||r.bottom>low-12)){TP.sy=1;window.scrollBy(0,r.height>low*.55?r.top-70:r.top+r.height/2-low*.4);}
  tip.innerHTML=(n>1?'<div class="tour-n small">'+(i+1)+' of '+n+'</div>':'')+'<h2 id="tip-h">'+esc(s[1])+'</h2><p id="tip-p">'+esc(s[2])+'</p><div class="row">'+(last?'':'<button class="linkb" data-tip="skip">Skip</button>')+'<span style="flex:1"></span><button class="btn sm pri" data-tip="next">'+(last?'Got it':'Next')+'</button></div>';
  tipPlace();try{tip.focus({preventScroll:true});}catch(x){}}
function tipPlace(){if(TP.on)spotPlace(TP.el,tipEl(TP.l[TP.i][0]));}
/* the box around t and the card below it, or above it; the tour (app-onboard.js) uses it too */
function spotPlace(el,t){if(!t)return;
  var r=t.getBoundingClientRect(),hole=el.firstChild,tip=el.lastChild,pad=6,vw=innerWidth,vh=innerHeight,nav=document.querySelector('.nav'),low=(nav?nav.getBoundingClientRect().top:vh)-8,
    x1=Math.max(6,r.left-pad),x2=Math.min(vw-6,r.right+pad),y1=Math.max(6,r.top-pad),y2=Math.min(vh-6,r.bottom+pad),tw=Math.min(320,vw-24),th,rad=parseFloat(getComputedStyle(t).borderTopLeftRadius)||0;
  hole.style.left=x1+'px';hole.style.top=y1+'px';hole.style.width=(x2-x1)+'px';hole.style.height=(y2-y1)+'px';hole.style.borderRadius=Math.min(rad?rad+pad:10,(y2-y1)/2)+'px';
  tip.style.width=tw+'px';th=tip.offsetHeight;tip.style.left=Math.max(12,Math.min(vw-tw-12,(x1+x2)/2-tw/2))+'px';
  tip.style.top=(y2+14+th<=low?y2+14:y1-14-th>=10?y1-14-th:Math.max(10,low-th))+'px';}
function tipsEnd(){if(!TP.on)return;TP.on=SHEET.open=false;TP.el.hidden=true;if(TP.k==='habit'&&introKey()==='habit'){var ft=$('#f-title');TP.sy=null;window.scrollTo(0,0);if(ft)ft.focus({preventScroll:true});return;}if(TP.sy&&introKey()===TP.k)window.scrollTo(0,TP.y);} /* back to where the page was */
document.addEventListener('keydown',function(e){if(TP.on&&e.key==='Escape'){e.stopImmediatePropagation();tipsEnd();}},true);

/* reminders: on by default in the Android app, once, with a heads-up */
function remAutoDue(){return isNative()&&!state.remAuto&&!state.tour&&!state.tickHint&&!s3Quiet('rem')&&ui.tab==='home'&&!!nPlug('LocalNotifications');} /* not before the first tick */
function remAuto(){var L=nPlug('LocalNotifications'),r=remCfg();state.remAuto=1;save();
  if(r.on)return;
  L.requestPermissions().then(function(p){var ok=p&&p.display==='granted';
    if(ok){r.on=true;NV.lastRem='';save();remPlan();}
    sheetShow(ok?'Reminders are on':'Reminders are blocked',ok?
      ['You get one nudge a day at '+r.time+', and only if you still have habits open. No spam, promise.','Want a different time, or none at all? Settings › Daily reminder.']:
      ['Your phone is blocking notifications for Herobit, so no reminders for now.','To get them, allow notifications for Herobit in your phone\'s settings, then turn on Settings › Daily reminder.']);
    if(ok)render();}).catch(function(){});}

/* More > Guide */
function guideView(){var sec=function(t,lines){return '<div class="card"><span class="cap">'+esc(t)+'</span><ul class="gl">'+lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';};
  return backBar('Guide')+'<div class="stack"><div class="card"><span class="cap">Home screen</span><p class="small muted" style="margin:6px 0 10px">A quick walk around Home and the menu at the bottom.</p><button class="btn sm pri" data-act="tour-again">Replay the tour</button></div>'+
   GUIDE_RULES.map(function(r){return sec(r[0],r[1]);}).join('')+
   Object.keys(INTRO).map(function(k){return sec(INTRO[k].t,INTRO[k].b);}).join('')+'</div>';}
