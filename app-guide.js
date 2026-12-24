/* Life Questlog: first-visit intros for every page, the Guide (everything in one place), and reminders switched on
   by default in the Android app. Loaded after app-native.js. */
'use strict';

/* One short intro per page, shown the first time you open it. Also listed in More > Guide. */
var INTRO={
  plan:{t:'Quests: the long game',b:[
    'Pick one big goal. The app cuts it into chapters and puts small steps on your Home page, on days that suit you.',
    'Missed a step? It moves to another day. Every chapter ends with a chest, and the finish gives a title and a world you can only get here.',
    'Your projects and older quests are behind the small button at the bottom.']},
  projects:{t:'Projects',b:[
    'For anything bigger than a to-do list: moving house, a renovation, launching something.',
    'Add tasks, then steps under each one. Waiting on someone? Drop a status update on the task.']},
  dungeon:{t:'Welcome to the Dungeon',b:[
    'A boss lives on every floor, and every boss is a bad habit. Tap one to see your win chance. Beat it and you climb one floor up. Losing costs nothing but a bit of pride.',
    'Your level, gear and skills set your attack, defence and health. Train a boss\'s weak skill for +10% attack. Potions are used automatically.',
    'Real life counts here: everything you finish today fires you up for +3% attack, up to +15%, until midnight.',
    'A first win pays XP, gold and a chest with gear. Each of the nine bosses drops a key piece; all nine open the door beyond level 99.']},
  hero:{t:'Your hero',b:[
    'Tap a gear slot to swap what you\'re wearing, or put on everything better with one button. Chests and boss wins drop loot into Storage.',
    'Skills grow from the habits you tag with them. Forge shards upgrade your gear: the Forge lives at the top of Storage, and you upgrade an item after tapping it. Your companion gives a bonus.']},
  shop:{t:'The Shop',b:[
    'Spend gold on gear, potions and forge shards. You earn gold from quests, chests and bosses.',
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
    'Every achievement gives XP, and the bar shows how close you are.',
    'Many unlock something: a background or a companion. You find those under Customize.']},
  troph:{t:'Trophies',b:[
    'Every big boss you beat leaves a trophy here. The lore cards you find are below them.']},
  pets:{t:'Your companions',b:[
    'Bring one companion along. It gives a bonus, fights bosses next to you and levels up to '+PET_MAX+'. Every level makes it stronger.']},
  bgs:{t:'Backgrounds',b:[
    'Pick the world your hero stands in. Each one unlocks with an achievement.']},
  stats:{t:'Stats',b:[
    'Your progress in numbers: this week\'s habits, skills, your roadmap, mood and all-time totals.',
    'If the line goes up, keep doing what you\'re doing.']}
};
/* rules worth knowing, shown in the Guide */
var GUIDE_RULES=[
  ['Where things are',[
    'Journal: write today\'s entry, read your Adventure log and browse the Quotes.',
    'Customize: your companions and backgrounds. Progress: your achievements, trophies, lore cards and stats.',
    'The Shop is in More, and behind the Shop button on the Hero tab. Quest ideas are behind the Ideas button on the Quests tab.',
    'A small ! means something new: loot, a skill bonus, an unlock. Follow it and open the thing to clear it.',
    'Found a bug or have an idea? More › Send feedback. A real human reads every one.']],
  ['XP and difficulty',[
    'Every habit, goal and quest has a difficulty. Medium pays 2× an Easy one, Hard 3× and Epic 5×.',
    'Be honest about it. Nobody checks, but nobody else levels up either.',
    'Streaks pay extra: +10% XP for every day in a row, up to +50%.',
    'Everything you finish pays, always. On a monster day the extra XP counts for a little less, so marking it all Epic is no shortcut. Showing up tomorrow is.',
    'Three or more habits today? Do four out of five (or all of a short list) and the daily chest on your progress bar opens right away. One a day.',
    'The daily bounty on Home is one small goal from what you already planned. Finish it for a small chest. Miss it and nothing happens.',
    'Gold comes with every bit of XP. Tasks and events also drop forge shards, with a daily limit.']],
  ['Streaks',[
    'Your daily streak grows on the first open of each day. One missed day will not end it, once every '+GRACE_GAP+' days. Two becomes a habit.',
    'Miss one day of a habit and its streak survives, once every '+GRACE_GAP+' days.',
    'A second missed day would end it, unless you have a streak freeze. Freezes are used automatically and protect every habit for that day.',
    'You earn a freeze for every '+SFZ_EVERY+' perfect days and can hold '+SFZ_MAX+'.']],
  ['Reminders',[
    'In the Android app you get one reminder a day, and only when you still have habits open.',
    'Change the time or turn it off in Settings › Daily reminder.']]
];

/* the bottom sheet used for intros and notices */
var SHEET={open:false,el:null};
function sheetShow(title,lines,btn){var e=SHEET.el;if(!e){e=document.createElement('div');e.id='sheet';e.className='sheet';e.hidden=true;
    e.addEventListener('click',function(ev){if(ev.target===e||ev.target.closest('[data-sheet="ok"]'))sheetHide();});document.body.appendChild(e);SHEET.el=e;}
  e.innerHTML='<div class="sheet-card" role="dialog" aria-modal="true" aria-labelledby="sheet-h"><h2 id="sheet-h" class="disp">'+esc(title)+'</h2><ul>'+lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>'+
    '<p class="small muted">You can read this again in More › Guide.</p><button class="btn pri full" data-sheet="ok">'+esc(btn||'Got it')+'</button></div>';
  e.hidden=false;SHEET.open=true;void e.offsetWidth;e.classList.add('in');setTimeout(function(){var b=e.querySelector('[data-sheet="ok"]');if(b)b.focus();},50);}
function sheetHide(){var e=SHEET.el;if(!e||!SHEET.open)return;SHEET.open=false;e.classList.remove('in');setTimeout(function(){if(!SHEET.open)e.hidden=true;if(state)introCheck();},260);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&SHEET.open)sheetHide();});

/* which page is on screen */
function introKey(){if(ui.tab==='more'&&ui.sub)return ui.sub;if(ui.tab==='plan')return ui.qtab==='projects'?'projects':'plan';if(ui.tab==='dungeon')return unlocked('dungeon')?'dungeon':'';return ui.tab==='hero'?'hero':'';}
function introBlocked(){return SKIP_INTRO||!state||!state.onb||!!gateView()||TR.on||SHEET.open||!!document.getElementById('lvup')||ui.modal||ui.form||ui.evForm||ui.fighting;}
/* runs after every screen update */
function introCheck(){if(introBlocked())return;
  if(remAutoDue()){remAuto();return;}
  var k=introKey(),seen=state.intro||(state.intro={});if(!k||!INTRO[k]||seen[k])return;
  seen[k]=1;save();var it=INTRO[k];setTimeout(function(){if(!SHEET.open&&!introBlocked2())sheetShow(it.t,it.b);},250);}
function introBlocked2(){return !state||TR.on||!!document.getElementById('lvup')||ui.modal||ui.fighting;}

/* reminders: on by default in the Android app, once, with a heads-up */
function remAutoDue(){return isNative()&&!state.remAuto&&state.tourDone&&!state.tickHint&&ui.tab==='home'&&!!nPlug('LocalNotifications');} /* not before the first tick */
function remAuto(){var L=nPlug('LocalNotifications'),r=remCfg();state.remAuto=1;save();
  if(r.on)return;
  L.requestPermissions().then(function(p){var ok=p&&p.display==='granted';
    if(ok){r.on=true;NV.lastRem='';save();remPlan();}
    sheetShow(ok?'Reminders are on':'Reminders are blocked',ok?
      ['You get one nudge a day at '+r.time+', and only if you still have habits open. No spam, promise.','Want a different time, or none at all? Settings › Daily reminder.']:
      ['Your phone is blocking notifications for Life Questlog, so no reminders for now.','To get them, allow notifications for Life Questlog in your phone\'s settings, then turn on Settings › Daily reminder.']);
    if(ok)render();}).catch(function(){});}

/* More > Guide */
function guideView(){var sec=function(t,lines){return '<div class="card"><span class="cap">'+esc(t)+'</span><ul class="gl">'+lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';};
  return backBar('Guide')+'<div class="stack"><div class="card"><span class="cap">Home screen</span><p class="small muted" style="margin:6px 0 10px">The walk-through of the Home screen and the menu at the bottom.</p><button class="btn sm pri" data-act="tour-again">Replay the tour</button></div>'+
   GUIDE_RULES.map(function(r){return sec(r[0],r[1]);}).join('')+
   Object.keys(INTRO).map(function(k){return sec(INTRO[k].t,INTRO[k].b);}).join('')+'</div>';}
