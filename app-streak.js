/* Herobit: the daily streak moment. On the first open of a new day the streak counter rolls up like a level-up. After one missed
   day the same card says that one day is fine and two becomes a habit, and the streak survives (once every GRACE_GAP days).
   The card also hands out the streak chest of the day. touchLogin() in app-state.js fills ui.streakNew; render() calls streakCheck(); the evening notification is in remPlan (app-native.js). */
'use strict';
var STK_LINES=['You showed up. That is most of the work.','Another day, another brick in the wall.','Your future self just did a tiny fist pump.','Look at you, being all consistent.','Showing up is the real boss fight. You won.','The habit monsters are getting nervous.','Still going. This is how it is done.'];
var STK_SKIP=(function(){try{return !!localStorage.getItem('ql-skip-intro')&&!localStorage.getItem('ql-streak');}catch(e){return false;}})();
/* yesterday had habits planned and nothing at all was done. Somebody who only started today missed nothing */
function idleYesterday(){var y=FEAT.addDays(today(),-1),a=state.activity||[],i;for(i=a.length-1;i>=0;i--)if(a[i].d===y)return false;return a.some(function(e){return e.d<y;})&&state.quests.some(function(q){return q.kind==='daily'&&dueOn(q,y);});}
function streakBlocked(){return STK_SKIP||!state||!state.onb||!!gateView()||TR.on||!!state.tickHint||SHEET.open||!!ui.modal||!!ui.form||!!ui.evForm||ui.fighting||!!document.getElementById('lvup');}
/* It comes when the app is up and in sight, not under the loading. Until it has been on screen for a moment it stays in the save */
var STK_T0=Date.now(),STK_T=0,STK_WAIT=900;
function streakSeen(){ui.streakNew=null;ui.stkHold=false;if(state&&state.login&&state.login.show)delete state.login.show;}
function streakLater(){if(!STK_T)STK_T=setTimeout(function(){STK_T=0;streakCheck();},500);}
function streakCheck(){var w=!STK_SKIP&&state&&state.login&&state.login.show,s;if(w&&w.d!==today()){delete state.login.show;w=null;}
  if(!ui.streakNew&&w&&!ui.stkHold)ui.streakNew={to:w.to,kept:!!w.kept,lost:+w.lost||0};
  s=ui.streakNew;if(!s)return;if(streakBlocked()||document.hidden||Date.now()-STK_T0<STK_WAIT){if(!STK_SKIP)streakLater();return;}
  var miss=s.kept||(!s.lost&&idleYesterday());if(s.to<2&&!s.lost&&!miss){streakSeen();save();return;} /* day one belongs to the intro */
  ui.streakNew=null;ui.stkHold=true;streakShow(s,miss);}
/* ---------- streak chests: a small one on every new day, a special one on the days in STKM and then every 30 days. The longer the streak, the better the chest.
   state.login.box = chests that wait [{d:day, n:streak, s:1 special}], bx = the last day that gave one. The odds are never shown ---------- */
var STKM=[7,14,30,60,90,100];
function stkSpec(n){return STKM.indexOf(n)>=0||(n>100&&n%30===0)||n===365||(n>100&&!!MILES[n]);}
function stkNext(n){do n++;while(!stkSpec(n));return n;}
function stkPrev(n){while(n>0&&!stkSpec(n))n--;return Math.max(0,n);}
/* gives today's chest, once. The very first day belongs to the starter chests; somebody with a running streak gets the last special chest he passed as well */
function stkBox(old){var t=today(),l=state.login,first=!l.bx,p;if(!state.onb||l.bx===t||l.last!==t)return false;l.bx=t;l.box=l.box||[];
  if(first&&!old&&(l.best||0)<2)return true;
  p=stkPrev(l.streak-1);if(first&&p)l.box.push({d:t+'+',n:p,s:1});
  l.box.push({d:t,n:l.streak,s:stkSpec(l.streak)?1:0});
  var small=l.box.filter(function(x){return !x.s;});if(small.length>7)l.box.splice(l.box.indexOf(small[0]),1);return true;}
function stkBoxes(){return ((state.login||{}).box||[]).slice().sort(function(a,b){return b.s-a.s||b.n-a.n;});}
function stkTitle(x){return x.s?x.n+'-day streak chest':'Streak chest';}
function stkTier(n){return n<14?1:n<30?2:n<100?3:4;}
/* items, odds and extra shards per tier; small = no Legendary or Mythic, those stay with the chest you earn with your habits */
var STKG=[{n:1,mods:[1,0.9,0.5,0.12,0]},{n:2,mods:[0,0,1.2,1.6,2],sh:15},{n:3,mods:[0,0,1.2,2,2.5],sh:30},{n:4,mods:null,sh:50},{n:4,mods:null,sh:100,set:1}];
CHEST_GOLD.stk=[6,18,0.065];CHEST_GOLD.stk1=[60,150,0.045];CHEST_GOLD.stk2=[100,240,0.045];CHEST_GOLD.stk3=[200,420,0.045];CHEST_GOLD.stk4=[300,600,0.045];
function openStk(d,quick){var l=state.login||{},x=(l.box||[]).filter(function(b){return b.d===d;})[0];if(!x)return;l.box.splice(l.box.indexOf(x),1);state.chestsOpened++;
  var k=x.s?stkTier(x.n):0,g=STKG[k],L=lvl(),lk=heroStats().luck,its=[],i,gold=chestGold('stk'+(k||'')),it,sp=null;
  for(i=0;i<g.n;i++){it=k?LOOT.rollChest(L,lk,null,null,g.mods||LOOT.MONTHLY_MODS):LOOT.makeItem(SLOTS[Math.floor(Math.random()*SLOTS.length)],LOOT.RARITIES[Math.min(3,LOOT.rollRarityIndex(L,lk,Math.random,null,g.mods))].id,L);if(it.rarity==='legendary')state.legendaryFound=true;its.push(it);}
  if(k)sp=setSwap(its,!!g.set);its.forEach(function(q){bagAdd(q);});state.gold+=gold;state.shards+=g.sh||0;
  ui.modal={type:'loot',ids:(sp?[itemId(sp)]:[]).concat(its.map(itemId)),title:stkTitle(x),ck:[0,1,2,3,4][k],quick:!!quick,note:'+'+gold+' gold'+(g.sh?', +'+g.sh+' shards':'')+setSay(sp)};commit();}
/* how far to the next special chest: a bar with the chest at its end */
function stkBar(n){var sp=stkSpec(n),a=sp?stkPrev(n-1):stkPrev(n),b=sp?n:stkNext(n),k=['iron','iron','gold','legend','mythic'][stkTier(b)];
  return '<div class="stkp'+(sp?' won':'')+'" role="img" aria-label="'+(sp?'You reached the '+b+'-day chest':'The next special chest comes at '+b+' days')+'"><span class="stkp-t"><i style="width:'+Math.max(4,(n-a)/(b-a)*100).toFixed(1)+'%"></i></span><span class="stkp-c"><img src="icons3d/coffer-'+k+'-0.webp" alt="" width="54" height="54"><b class="num">'+b+'</b></span></div>';}

/* the flame on Home still shows yesterday's number until the card has gone, then it turns over too */
function streakDay(day){var up=(ui.stkHold||ui.streakNew)&&day>1&&!(ui.streakNew&&ui.streakNew.lost);if(ui.stkBump&&day>1)return '<span class="stkr" aria-hidden="true">'+lvlRoll(day-1,day)+'</span>';return up?day-1:day;}
/* info: opened by tapping the flame on Home, with the streak freezes; it waits to be closed */
function streakShow(s,miss,info){var n=s.to,cb=comeback(),back=s.lost>0,bx=info?null:stkBoxes()[0],nx=stkNext(n);
  var stay=miss||back||info||!!bx,left=SFZ_EVERY-(state.sfzProg||0),line=miss?'One missed day is fine.<br>Two becomes a habit.':back?'A new streak starts today.':esc(STK_LINES[n%STK_LINES.length]),
    sub=miss?(s.kept?'Your '+n+'-day streak is still alive. ':'')+(cb?'Tick one thing today for your comeback bonus.':'Tick one thing today and you are right back on track.'):back?'Your best is '+Math.max(state.login.best||0,s.lost)+' days. '+(cb?'Tick one thing for your comeback bonus.':'Let\'s go beat it.'):info||!stkSpec(n)?'Special chest '+(nx-n===1?'tomorrow':'in '+(nx-n)+' days'):'';
  var ml=!miss&&!back&&!info&&MILES[n]?mileHtml(n):null;if(ml){stay=true;line=ml.t;sub=ml.x;}
  var old=document.getElementById('lvup');if(old)old.remove();clearTimeout(LVUP);
  var el=document.createElement('div');el.id='lvup';el.className='stk'+(stay?' stay':'')+(ml?' mile':'');el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  el.innerHTML='<div class="lvcard">'+(ml&&ml.pic?ml.pic:'')+'<div class="stkf" aria-hidden="true">'+ic('flame')+'</div><div class="lvnum disp" aria-label="'+n+' day streak">'+(n>1&&!back&&!info?lvlRoll(n-1,n):lvlRoll(n,n))+'</div><div class="lvcap">day'+(n===1?'':'s')+' in a row</div>'+stkBar(n)+'<div class="stkl'+(miss||ml?' big':'')+'">'+line+'</div>'+(sub?'<div class="stks">'+sub+'</div>':'')+(info?'<div class="sfzl"><span class="sfzi">'+ic('snow')+'<b>'+state.sfz+' of '+SFZ_MAX+'</b> streak freeze'+(SFZ_MAX===1?'':'s')+'</span><span>'+(state.sfz>=SFZ_MAX?'full':'next in '+left+' perfect day'+(left===1?'':'s'))+'</span></div><p class="sfzx">Miss one day of a habit and its streak stays alive, once every '+GRACE_GAP+' days. A freeze saves you from a second miss.</p>':'')+(stay?'<button class="btn pri stkb" type="button">'+(info?'Got it':bx?(bx.s?'Open your '+bx.n+'-day chest':'Open today\'s chest'):ml?'Keep it burning':'Let\'s go')+'</button>'+(ml?'<button class="linkb stkh" type="button" data-act="share" data-id="streak">Share it</button>':''):'')+'</div>';
  document.body.appendChild(el);if(ml){mileConfetti(el);if(typeof jBuzz==='function')jBuzz([20,60,20,60,20,60,60]);}
  var done=false,roll=n>1&&!back&&!info,seen=info?0:setTimeout(function(){if(!document.hidden&&el.parentNode&&state.login){delete state.login.show;save();}},1700),end=function(){if(done)return;done=true;clearTimeout(LVUP);clearTimeout(seen);if(!info){streakSeen();save();}el.classList.add('off');setTimeout(function(){if(el.parentNode)el.remove();if(roll){ui.stkBump=1;setTimeout(function(){ui.stkBump=0;var h=document.querySelector(".hstk .stkr");if(h)h.outerHTML=String(n);},1500);}render();},450);};
  requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on');if(roll&&!ml&&typeof juiceLevel==='function')juiceLevel(el,false);});});
  /* the button opens the chest straight away; a tap next to it keeps the chest for later on Home */
  el.addEventListener('click',function(e){if(bx&&!done&&e.target.closest&&e.target.closest('.stkb')){done=true;clearTimeout(LVUP);clearTimeout(seen);streakSeen();el.remove();openStk(bx.d,true);return;}end();});if(!stay)LVUP=setTimeout(end,3600);}
