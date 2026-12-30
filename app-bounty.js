/* Herobit: real life meets the game. The daily bounty (one small goal from today's own plan, with a small chest),
   Fired up (things done today = attack in boss fights today) and the boss tip after a loss. Loaded after app-lore.js. */
'use strict';

/* ---------- what was done today ---------- */
/* every habit, goal, quest, project, task and event finished today, oldest first; undo takes it out again. Retiring a habit is not a thing you did. */
function doneToday(){var t=today(),seen={},out=[];(state.activity||[]).forEach(function(e,i){if(e.d!==t)return;var k=e.key||'x'+i;if(k.charAt(0)==='m'||seen[k])return;seen[k]=1;out.push({key:k,t:+e.t||0,k:e.k});});
  return out.sort(function(a,b){return a.t-b.t;});}
function dueHabits(){return state.quests.filter(function(q){return q.kind==='daily'&&dueToday(q)&&(isDone(q)||!lockOn(q));});}
function openHabits(){return dueHabits().filter(function(q){return !isDone(q);});}

/* ---------- daily bounty ----------
   state.bounty: seed (per player), day, t (type), q (habit id), s (skill), n (target, counted from b), b (already done when it was picked), by (deadline hour, 0 = none),
   keys (what completed it, so undo and redo gives it back), got (last day whose chest was opened: one chest a day, ever), open (days with a chest waiting), last (yesterday's type). */
function bountyNorm(s){var b=s.bounty&&typeof s.bounty==='object'&&!Array.isArray(s.bounty)?s.bounty:{},D=/^\d{4}-\d{2}-\d{2}$/,str=function(x){return typeof x==='string'?x:'';},q=s.quests[0];
  s.bounty={seed:(+b.seed>>>0)||hashStr(String(s.name||'')+(q&&q.id||''))||1,day:D.test(b.day||'')?b.day:'',t:BOUNTY_T[b.t]?b.t:'',q:str(b.q),s:str(b.s),n:Math.max(0,b.n|0),b:Math.max(0,b.b|0),by:Math.max(0,Math.min(23,b.by|0)),
    keys:(Array.isArray(b.keys)?b.keys:[]).map(String).slice(0,20),got:D.test(b.got||'')?b.got:'',open:(Array.isArray(b.open)?b.open:[]).filter(function(d,i,a){return D.test(d)&&a.indexOf(d)===i;}).slice(-14),last:str(b.last)};}
var BOUNTY_T={n:1,first:1,skill:1,again:1,journal:1,task:1};
/* where today's bounty stands. ok: it can still be done with what is due today; miss: too late, it leaves without a word */
function bountyEval(b){var a=doneToday(),ks=a.map(function(x){return x.key;}),qk='q'+b.q,q=byId(b.q),r={done:false,miss:false,ok:true,have:0,need:0,keys:[]},free=!!(q&&dueToday(q)&&!lockOn(q)),l;
  if(b.t==='n'){var end=b.by?new Date(b.day+'T'+pad(b.by)+':00:00').getTime():Infinity;l=a.filter(function(x){return x.t<end;});r.need=Math.max(1,b.n-b.b);r.have=Math.max(0,Math.min(r.need,l.length-b.b));r.done=l.length>=b.n;r.keys=l.slice(0,b.n).map(function(x){return x.key;});
    r.miss=!r.done&&Date.now()>=end;r.ok=openHabits().length>=r.need-r.have;}
  else if(b.t==='first'){r.done=ks[0]===qk;r.keys=[qk];r.miss=ks.length>0&&!r.done;r.ok=free;}
  else if(b.t==='again'){r.done=ks.indexOf(qk)>=0;r.keys=[qk];r.ok=free;}
  else if(b.t==='skill'){l=dueHabits().filter(function(x){return qStats(x).indexOf(b.s)>=0;});r.need=l.length;r.have=l.filter(isDone).length;r.done=l.length>0&&r.have===l.length;r.keys=l.map(function(x){return 'q'+x.id;});r.ok=l.length>0;}
  else if(b.t==='task'){l=a.filter(function(x){return x.k==='task';});r.done=l.length>b.b;r.keys=l.map(function(x){return x.key;});r.ok=tasksToday().some(function(x){return !x.done;});}
  else if(b.t==='journal')r.done=FEAT.journalOn(state,b.day).length>0;
  if(!r.done&&b.keys.length&&b.keys.every(function(k){return ks.indexOf(k)>=0;})){r.done=true;r.miss=false;} /* a mis-tap (undo, then tick again) never loses it */
  return r;}
/* the same day, player and plan always give the same bounty. Only things that are due, unlocked and still open can be asked for */
function bountyPick(b){var hs=openHabits(),done=doneToday().length,rng=BOSS.makeRng(hashStr('bounty'+b.day+b.seed)),h=new Date().getHours(),by=h<10?12:h<15?18:0,c=[],y=FEAT.addDays(b.day,-1),l,tm,
    one=function(a){return a[Math.floor(rng()*a.length)];};
  l=hs.filter(function(q){return !by||!q.time||q.time<pad(by)+':00';});if(l.length>=2)c.push({t:'n',n:done+(l.length>=5?3:2),b:done,by:by});
  if(!done&&hs.length>=2){tm=hs.map(function(q){return q.time||'99';}).sort()[0];c.push({t:'first',q:one(hs.filter(function(q){return !q.time||(q.time===tm&&(tm<'11:00'||hs.every(function(x){return x.time;})));})).id});} /* never asks for the evening habit first */
  l=STATS.map(function(s){return s[0];}).filter(function(s){var o=hs.filter(function(q){return qStats(q).indexOf(s)>=0;}).length;return o>=2&&o<=3;});if(l.length)c.push({t:'skill',s:one(l)});
  l=hs.filter(function(q){var cr=+q.created>1e11?ymd(new Date(+q.created)):q.lastDone||b.day;return cr<y&&dueOn(q,y)&&(!q.lastDone||q.lastDone<y);});if(l.length)c.push({t:'again',q:one(l).id});
  if((state.journal||[]).some(function(e){return e.date<b.day&&e.date>=FEAT.addDays(b.day,-14);})&&!FEAT.journalOn(state,b.day).length)c.push({t:'journal'});
  if(!hs.length&&tasksToday().some(function(x){return !x.done;}))c.push({t:'task',b:doneToday().filter(function(x){return x.k==='task';}).length});
  if(c.length>1)c=c.filter(function(x){return x.t!==b.last;}); /* not the same kind two days in a row */
  var p=c.length?one(c):{};b.t=p.t||'';b.q=p.q||'';b.s=p.s||'';b.n=p.n||0;b.b=p.b||0;b.by=p.by||0;b.keys=[];}
/* runs in every commit(): a new day, a new bounty; done adds the chest, undo takes an unopened chest back */
function bountySync(quiet){var b=state.bounty,t=today(),ev,ix;if(!b)return;
  if(b.day!==t){b.last=b.t;b.day=t;b.t='';b.keys=[];}
  if(b.got>=t)return;
  if(!b.t&&!(+state.totalCompleted))return; /* a brand-new player ticks something first */
  if(b.t){ev=bountyEval(b);if(!ev.done&&!ev.miss&&!ev.ok)b.t='';} /* its habit was frozen, moved or deleted: quietly ask something else */
  if(!b.t){bountyPick(b);if(!b.t)ev={done:false};else ev=bountyEval(b);}
  ix=b.open.indexOf(t);
  if(ev.done&&ix<0){b.open.push(t);b.keys=ev.keys;if(!quiet){var el=$('#toast'),was=el&&el.className.indexOf('show')>=0?el.textContent+' \u00b7 ':'';toast(was+'Bounty done!');}bountyHold();}
  else if(!ev.done&&ix>=0){b.open.splice(ix,1);bountyHold();}}
/* the chest banner comes and goes above the habits: keep the list where the thumb is */
function bountyHold(){var top=function(){var e=document.querySelector('.card.today');return e?e.getBoundingClientRect().top:null;},a=top();if(a===null)return;Promise.resolve().then(function(){var z=top();if(z!==null&&z!==a)window.scrollBy(0,z-a);});}
function bountyText(b,ev){var q=byId(b.q),nm=q?'<b>'+esc(q.title)+'</b>':'';
  if(b.t==='n')return 'Tick '+(b.b?ev.need+' more':'any '+ev.need)+' things '+(b.by?'before '+pad(b.by)+':00':'today');
  if(b.t==='first')return 'Finish '+nm+' first';
  if(b.t==='again')return 'Give '+nm+' another go';
  if(b.t==='skill')return 'Clear all your '+statName(b.s)+' habits';
  if(b.t==='task')return 'Tick a task off your notepad';
  return 'Write a line in your journal';}
/* the one slim line on Home, under the day's progress */
function bountyLine(){var b=state.bounty,t=today(),ev,tx;if(!b)return '';if(b.day!==t)bountySync(true);
  if(b.got>=t)return '<div class="bty got">'+ic('check')+'<span class="bty-t">Bounty: done. A new one tomorrow</span></div>';
  if(b.open.indexOf(t)>=0)return '<button class="bty ok" data-act="open-bounty" data-id="'+t+'">'+iaArt('chest-wood',{size:26,cls:'ia-bob'},ic('chest'))+'<span class="bty-t">Bounty: done, chest waiting</span>'+ic('chev')+'</button>';
  if(!b.t)return '';ev=bountyEval(b);if(ev.miss||!ev.ok)return '';
  tx=ic('chest')+'<span class="bty-k">Bounty:</span><span class="bty-t'+(b.q?' cut':'')+'">'+bountyText(b,ev)+'</span>'+(ev.need>1?'<span class="bty-n num">'+ev.have+'/'+ev.need+'</span>':'');
  return b.t==='journal'?'<button class="bty" data-act="go" data-id="journal">'+tx+ic('chev')+'</button>':'<div class="bty">'+tx+'</div>';}
function bountyChests(){var b=state.bounty,t=today();return (b?b.open:[]).map(function(d){return {key:'ch-y'+d,act:'open-bounty',id:d,title:'Bounty chest',sub:d===t?'Small, but it rattles':'From '+dayLabel(d),mods:null,head:'Small but cheerful. It grows with your level.',note:'You get one for finishing the daily bounty on Home.'};});}
/* what is in it: always gold and always shards, worth more with his level, now and then a potion. A better kind of shard joins in at the level where the Shop starts to sell it (SHSTOCK).
   Balanced against the perfect day chest: worth it at every level, never worth more. tests/bounty.test.js keeps it there */
function bountySh(L){if(!unlocked('forge'))return null;var u=L>=SHSTOCK[1].lv,m=L>=SHSTOCK[2].lv,x=Math.random;
  return [(L<25?2:3)+Math.floor(x()*3),u&&x()<0.28+(L-SHSTOCK[1].lv)*0.006?1:0,m&&x()<0.03?1:0];}
function openBounty(d){var b=state.bounty,ix=b?b.open.indexOf(d):-1;if(ix<0)return;b.open.splice(ix,1);if(d>b.got)b.got=d;bountyHold();$('#toast').className='toast'; /* nothing over the open chest */
  var L=lvl(),g=chestGold('bounty'),r=Math.random(),ex=[],P=state.potions,k=r<0.1?'heal':r<0.15?'power':'',sh=bountySh(L);if(!sh)g=Math.round(g*1.5); /* no use for shards yet: gold instead */
  state.gold+=g;ex.push('+'+g+' gold');
  if(sh)sh.forEach(function(n,i){if(!n)return;state[TIERK[i]]=shHave(i)+n;ex.push('+'+n+' '+TIERN[i].toLowerCase().replace(n===1?'shards':'-','shard'));});
  if(k&&(P[k]|0)<POTMAX){P[k]=(P[k]|0)+1;ex.push('+1 '+POTS[k].name.toLowerCase());}
  ui.modal={type:'loot',ids:[],title:'Bounty chest',note:ex.join(', ')};commit();}

/* ---------- fired up: +3% attack per thing done today, until midnight. Only in boss fights: the Hero page shows the plain stats ---------- */
var FIRED={each:3,max:15};
function firedUp(){var n=doneToday().length;return {n:n,pct:Math.min(FIRED.max,n*FIRED.each)};}
function fightHero(){var h=heroObj(),f=firedUp();h.fired=f.pct;if(f.pct)h.stats.atk=Math.round(h.stats.atk*(1+f.pct/100));return h;}
function firedHtml(){var f=firedUp();return '<div class="fired'+(f.n?' on':'')+'">'+ic('flame')+'<span>'+(f.n?'<b>Fired up: +'+f.pct+'% attack</b> from '+f.n+' thing'+(f.n===1?'':'s')+' done today'+(f.pct>=FIRED.max?' (max)':''):
  'Psst: every habit you tick adds +'+FIRED.each+'% attack')+'</span></div>';}

/* ---------- boss tip: after a loss, one real thing from today's plan that helps ---------- */
function tipHabit(boss){var w=function(q){return qStats(q).indexOf(boss.weakness)>=0?0:1;};return openHabits().sort(function(a,b){return w(a)-w(b)||a.effort-b.effort;})[0]||null;} /* its weak skill first, then the easiest */
function bossTip(i){var b=BOSS.BOSSES[i],q=tipHabit(b),full=firedUp().pct>=FIRED.max;
  if(!q)return '<p class="small muted">'+(dueHabits().length?'It was too strong this time, but you did everything you planned today. Tomorrow you come back stronger.':'It was too strong this time. Level up, earn better gear, and come back.')+'</p>';
  return '<div class="card btip"><span class="cap">Rematch plan</span><p>'+(qStats(q).indexOf(b.weakness)>=0?'This one is weak to <b><i class="dot" style="--c:var(--'+b.weakness+')"></i> '+statName(b.weakness)+'</b>, and <b>'+esc(q.title)+'</b> trains exactly that.':'<b>'+esc(q.title)+'</b> is still open today.')+
    (full?' It gets you closer to the next level.':' It also fires you up: +'+Math.min(FIRED.each,FIRED.max-firedUp().pct)+'% attack today.')+'</p><button class="btn pri full" data-act="go-habit" data-id="'+q.id+'">Take me there</button></div>';}
function goHabit(id){ui.modal=null;ui.arena=null;ui.tab='home';ui.sub=null;ui.backTab=null;ui.hGoal='daily';ui.form=false;ui.evForm=null;ui.menuId=null;render();
  var f=function(){return document.querySelector('.todo [data-act="toggle"][data-id="'+id+'"]');},el=f();
  if(!el){ui.open=ui.open||{};ui.open.habits=true;render();el=f();} /* it was folded away under "Show more" */
  if(!el)return;el=el.closest('.todo');el.scrollIntoView({block:'center'});el.classList.add('here');setTimeout(function(){el.classList.remove('here');},2600);}
