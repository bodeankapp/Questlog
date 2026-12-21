/* Life Questlog: first-visit intros for every page, the Guide (everything in one place), and reminders switched on
   by default in the Android app. Loaded after app-native.js. */
'use strict';

/* One short intro per page, shown the first time you open it. Also listed in More > Guide. */
var INTRO={
  plan:{t:'Quests: the long game',b:[
    'Main quests are your big goals. Break them into steps; every step you tick gives XP.',
    'Side quests are smaller one-offs that don\'t need a whole plan.',
    'Projects are for the big stuff with tasks, steps and status updates. Think "emailed the landlord, waiting for a reply".',
    'Log shows everything you\'ve finished. Scroll it when you need a little self-flex.']},
  projects:{t:'Projects',b:[
    'Make a project for anything bigger than a to-do list: moving house, a renovation, launching something.',
    'Add tasks, then steps under each task. Tick them off as you go.',
    'Stuck on someone else? Add a status update to the task so you know where it stands next week.',
    'Finished tasks and steps count toward the Taskmaster achievement.']},
  dungeon:{t:'Welcome to the Dungeon',b:[
    'Every boss is a bad habit with a recommended level. Check the win chance before you charge in.',
    'Your attack, defence and health come from your level, gear and skills. Train a boss\'s weak skill for +10% attack.',
    'Your first win against a boss pays XP, gold and a boss chest with gear. Losing costs nothing except a bit of pride.',
    'Potions get used automatically when you have them, unless you switch them off.',
    'Each of the nine bosses drops a key piece. Collect all nine to open the door beyond level 99.']},
  hero:{t:'Your hero',b:[
    'Tap a gear slot to see what you\'re wearing and swap it for something from your bag.',
    'Chests come from finishing your weekly goals, perfect days and boss wins. Loot lands in your bag.',
    'Forge shards from tasks and events upgrade your gear.',
    'Skills (Body, Mind, Craft, Career, Spirit) grow from the habits you tag with them.',
    'Your companion gives a bonus. More companions unlock as you earn achievements.']},
  shop:{t:'The Shop',b:[
    'Spend gold on gear, potions and forge shards. You earn gold from quests, chests and bosses.',
    'Gear changes every day, shards restock every Monday.',
    'Short on gold? Sell gear you don\'t need from your bag on the Hero tab.']},
  journal:{t:'Journal',b:[
    'Write how your day went and rate your mood. Two sentences count.',
    'Writing on days in a row builds a journal streak, and there are achievements for it.',
    'You can\'t write in the future. We checked.']},
  weeklog:{t:'Weekly log',b:[
    'Everything you finished this week in one place: habits, goals, quests, tasks and events, plus your journal.',
    'Copy the report and paste it into a chat with Claude for a proper weekly review.']},
  focus:{t:'Focus mode',b:[
    'Pick a timer, pick the skill you\'re training, and go. XP per minute, and sessions of 45 minutes or more pay 25% extra.',
    'The timer keeps running while your phone sleeps. Under 5 minutes earns nothing, so no speedruns.',
    'Focus XP has a daily cap, so leaving the timer running all night won\'t work either.']},
  suggest:{t:'Quest ideas',b:[
    'Suggestions based on the quests you keep and the skills you\'ve been ignoring.',
    'They refresh every day. Add one with a single tap.']},
  ach:{t:'Achievements',b:[
    'Each achievement gives XP, and the bar shows how close you are.',
    'Some unlock a background for your hero. The more you earn in total, the more companions and armor skins you get.']},
  coll:{t:'Your collection',b:[
    'Bring one companion along. It gives its bonus, earns XP with you and levels up to '+PET_MAX+'. Every level makes its bonus a bit bigger.',
    'Your companion also fights next to you against bosses, and hits harder as it levels.',
    'Pick a background for your hero and a colour for your armor. Both unlock with achievements.']},
  quotes:{t:'Quotes',b:[
    'Something to read when your motivation is on a coffee break.',
    'Save the ones that hit. Five saves unlocks an achievement.']},
  stats:{t:'Analytics',b:[
    'Your progress in numbers: XP over time, streaks, skills and mood.',
    'If the line goes up, keep doing what you\'re doing.']}
};
/* rules worth knowing, shown in the Guide */
var GUIDE_RULES=[
  ['XP and difficulty',[
    'Every habit, goal and quest has a difficulty. Medium pays 2× an Easy one, Hard 3× and Epic 5×.',
    'Be honest about it. Nobody checks, but nobody else levels up either.',
    'Streaks pay extra: +10% XP for every day in a row, up to +50%.',
    'Gold comes with every bit of XP. Tasks and events also drop forge shards, with a daily limit.']],
  ['Streaks',[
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
function remAutoDue(){return isNative()&&!state.remAuto&&state.tourDone&&ui.tab==='home'&&!!nPlug('LocalNotifications');}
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
  return backBar('Guide')+'<div class="card"><span class="cap">Home screen</span><p class="small muted" style="margin:6px 0 10px">The walk-through of the Home screen and the menu at the bottom.</p><button class="btn sm pri" data-act="tour-again">Replay the tour</button></div>'+
   '<div class="stack">'+GUIDE_RULES.map(function(r){return sec(r[0],r[1]);}).join('')+
   Object.keys(INTRO).map(function(k){return sec(INTRO[k].t,INTRO[k].b);}).join('')+'</div>';}
