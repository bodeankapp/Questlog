/* Life Questlog: the daily streak moment. On the first open of a new day the streak counter rolls up like a level-up. After one missed
   day the same card says that one day is fine and two becomes a habit, and the streak survives (once every GRACE_GAP days).
   touchLogin() in app-state.js fills ui.streakNew; render() calls streakCheck(); the evening notification is in remPlan (app-native.js). */
'use strict';
var STK_LINES=['You showed up. That is most of the work.','Another day, another brick in the wall.','Your future self just did a tiny fist pump.','Look at you, being all consistent.','Showing up is the real boss fight. You won.','The habit monsters are getting nervous.','Still going. This is how it is done.'];
var STK_SKIP=(function(){try{return !!localStorage.getItem('ql-skip-intro')&&!localStorage.getItem('ql-streak');}catch(e){return false;}})();
/* yesterday had habits planned and nothing at all was done */
function idleYesterday(){var y=FEAT.addDays(today(),-1),a=state.activity||[],i;for(i=a.length-1;i>=0;i--)if(a[i].d===y)return false;return a.length>0&&state.quests.some(function(q){return q.kind==='daily'&&dueOn(q,y);});}
function streakBlocked(){return STK_SKIP||!state||!state.onb||!!gateView()||TR.on||!!state.tickHint||SHEET.open||!!ui.modal||!!ui.form||!!ui.evForm||ui.fighting||!!document.getElementById('lvup');}
function streakCheck(){var s=ui.streakNew;if(!s||streakBlocked())return;ui.streakNew=null;
  var miss=s.kept||(!s.lost&&idleYesterday());if(s.to<2&&!s.lost&&!miss)return; /* day one belongs to the intro */
  streakShow(s,miss);}
/* info: opened by tapping the flame on Home, with the streak freezes; it waits to be closed */
function streakShow(s,miss,info){var n=s.to,cat=FEAT.STREAKCATS.filter(function(c){return c.id==='login';})[0],nx=cat?cat.steps.filter(function(x){return x>n;})[0]:null,cb=comeback(),fill=(n-1)%7+1,dots='',i,back=s.lost>0;
  for(i=1;i<=7;i++)dots+='<i class="'+(i<fill?'on':i===fill?'on now':'')+'"></i>';
  var stay=miss||back||info,left=SFZ_EVERY-(state.sfzProg||0),line=miss?'One missed day is fine.<br>Two becomes a habit.':back?'A new streak starts today.':esc(STK_LINES[n%STK_LINES.length]),
    sub=miss?(s.kept?'Your '+n+'-day streak is still alive. ':'')+(cb?'Tick one thing today for your comeback bonus.':'Tick one thing today and you are right back on track.'):back?'Your best is '+Math.max(state.login.best||0,s.lost)+' days. '+(cb?'Tick one thing for your comeback bonus.':'Let\'s go beat it.'):(nx?(nx-n===1?'Tomorrow':'In '+(nx-n)+' days')+' you hit '+nx+' and unlock an achievement':'');
  var ml=!miss&&!back&&!info&&MILES[n]?mileHtml(n):null;if(ml){stay=true;line=ml.t;sub=ml.x;}
  var old=document.getElementById('lvup');if(old)old.remove();clearTimeout(LVUP);
  var el=document.createElement('div');el.id='lvup';el.className='stk'+(stay?' stay':'')+(ml?' mile':'');el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  el.innerHTML='<div class="lvcard">'+(ml&&ml.pic?ml.pic:'')+'<div class="stkf" aria-hidden="true">'+ic('flame')+'</div><div class="lvnum disp" aria-label="'+n+' day streak">'+(n>1&&!back&&!info?lvlRoll(n-1,n):lvlRoll(n,n))+'</div><div class="lvcap">day'+(n===1?'':'s')+' in a row</div><div class="stkd" aria-hidden="true">'+dots+'</div><div class="stkl'+(miss||ml?' big':'')+'">'+line+'</div>'+(sub?'<div class="stks">'+sub+'</div>':'')+(info?'<div class="sfzl"><span class="sfzi">'+ic('snow')+'<b>'+state.sfz+' of '+SFZ_MAX+'</b> streak freeze'+(SFZ_MAX===1?'':'s')+'</span><span>'+(state.sfz>=SFZ_MAX?'full':'next in '+left+' perfect day'+(left===1?'':'s'))+'</span></div><p class="sfzx">Miss one day of a habit and its streak stays alive, once every '+GRACE_GAP+' days. A freeze saves you from a second miss.</p>':'')+(stay?'<button class="btn pri stkb" type="button">'+(info?'Got it':ml?'Keep it burning':'Let\'s go')+'</button>'+(ml?'<button class="linkb stkh" type="button" data-act="share" data-id="streak">Share it</button>':''):'')+'</div>';
  document.body.appendChild(el);if(ml){mileConfetti(el);if(typeof jBuzz==='function')jBuzz([20,60,20,60,20,60,60]);}
  var done=false,end=function(){if(done)return;done=true;clearTimeout(LVUP);el.classList.add('off');setTimeout(function(){if(el.parentNode)el.remove();render();},450);};
  requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on');});});
  el.addEventListener('click',end);if(!stay)LVUP=setTimeout(end,2800);}
