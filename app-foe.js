/* Herobit: the fight for a set piece. Every set but one has its own guardian; the Ronin keeps the Shadow (app-hunt.js). Loaded after app-hunt.js.
   A guardian has FOE_HP health and takes at most FOE_DAY damage a day, then nothing hurts him until tomorrow: a good week beats him, no single day does.
   Only ticking the daily habits a player already has hurts him: a fight never adds habits. How hard one hits follows its difficulty, just like its XP (easy 1, medium 2, hard 3, epic 5).
   All of today's habits together are always a full day; the one rule of a guardian gets you there with fewer.
   A missed day costs a day, never progress. c (in state.sets.a, way 'duel', v 2): dm damage per day, wk the marked habit or skill of today {d, id | s}, full = day he was told about the limit.
   Today is counted again from the activity log on every change, so undoing a tick gives him his health back. */
'use strict';
var FOE_HP=700,FOE_DAY=100,FOE_TIDE=[1,3,5],FOE_GAP=90;
var FOE={
  snooze:['Never Miss a Dawn','The longer your streak on a habit, the harder it hits.'],
  drake:['Hit the Weak Spot','His weak spot is the habit you skip most. It hits 3 times as hard.'],
  hydra:['Keep the Combo','Habits right after each other make a combo and hit double.'],
  golem:['Crack the Stone','The first two habits only scratch him. After that, everything hits double.'],
  critic:['The Comeback','Bad day yesterday? Then today everything hits double.'],
  behemoth:['All Day Long','The first habit of the morning, the afternoon and the evening hits double.'],
  sunk:['Ride the High Tide','Three days a week it is high tide. Then everything hits double.'],
  oldself:['Break the Star','Every day another skill hits double.']};
function foeRun(c){return !!c&&c.w==='duel'&&c.v===2;}
function hName(id,w,c){return w==='duel'&&FOE[id]&&(!c||foeRun(c))?FOE[id][0]:HNAME[w];}
function foeWho(id){return b1(BOSS.BOSSES[SETS.index(id)].name);}
/* today's daily habits, done ones first in the order they were done */
function foeHabits(){var t=today(),at={};hActs(t).forEach(function(e){if(e.k==='habit')at[e.key]=+e.t;});
  return state.quests.filter(function(q){return q.kind==='daily'&&!q.done&&(dueToday(q)||isDone(q))&&!(typeof frozenNow==='function'&&frozenNow(q));}).map(function(q){var d=isDone(q);return {q:q,done:d,t:d?at['q'+q.id]||+q.doneAt||0:0};})
    .sort(function(a,b){return a.done!==b.done?a.done?-1:1:a.t-b.t;});}
/* how often he skipped a habit in the last two weeks */
function foeSkips(q){var t=today(),n=0,i,d,o={};(state.activity||[]).forEach(function(e){if(e.key==='q'+q.id)o[e.d]=1;});for(i=1;i<=14;i++){d=FEAT.addDays(t,-i);if((+q.created&&ymd(new Date(+q.created))>d)||!dueOn(q,d))continue;if(!o[d])n++;}return n;}
/* the mark of today stays the same all day, also after a tick */
function foeMark(c,l){var t=today(),k=c.wk,s,n;if(c.s!=='drake'&&c.s!=='oldself')return null;
  if(k&&k.d===t&&l.some(function(x){return k.id?x.q.id===k.id:qStats(x.q).indexOf(k.s)>=0;}))return k;if(!l.length)return null;
  if(c.s==='drake'){n=l.map(function(x){return [foeSkips(x.q),-(x.q.streak|0),x.q.id];}).sort(function(a,b){return b[0]-a[0]||b[1]-a[1]||(a[2]<b[2]?-1:1);})[0];return (c.wk={d:t,id:n[2]});}
  s=STATS.map(function(x){return x[0];}).filter(function(x){return l.some(function(y){return qStats(y.q).indexOf(x)>=0;});});return s.length?(c.wk={d:t,s:s[Math.abs(daysApart('2026-01-01',t))%s.length]}):null;}
function foeW(q){return Math.max(1,Math.min(5,+q.effort||1));}
function foeLv(q){var w=foeW(q);return EFFORT.filter(function(e){return e[0]<=w;}).pop()[1];}
function foePart(ms){var h=new Date(ms).getHours();return h<12?0:h<18?1:2;}
function foeTide(c,off){return FOE_TIDE.indexOf(((daysApart(c.t0||c.st,today())+(off|0))%7+7)%7)>=0;}
/* every habit of today with what it does to him: x times, why, dmg. An open one shows what it would do now */
function foeHits(c){var l=foeHabits(),N=l.length,W=l.reduce(function(s,x){return s+foeW(x.q);},0),base=FOE_DAY/(N<2?2*W||1:W),mk=foeMark(c,l),now=Date.now(),chain=0,last=0,parts={},scr=Math.max(0,Math.min(2,N-2)),dn=l.filter(function(x){return x.done;}).length,
    y=(state.history||{})[FEAT.addDays(today(),-1)],bad=!!y&&y.dailiesTotal>0&&y.dailiesDone/y.dailiesTotal<.6,tide=foeTide(c);
  l.forEach(function(x,i){var m=1,why='',s,t=x.done?x.t||now:now,j=x.done?i:dn;
    if(c.s==='snooze'){s=x.q.streak|0;if(!x.done)s++;if(s>=3){m=s>=7?2:1.5;why='Streak of '+s;}}
    else if(c.s==='drake'){if(mk&&mk.id===x.q.id){m=3;why='Weak spot';}}
    else if(c.s==='hydra'){s=last&&t-last<=FOE_GAP*6e4;if(s){m=2;why=x.done?'Combo':'Combo, '+Math.max(1,Math.round(FOE_GAP-(t-last)/6e4))+' min left';}if(x.done)last=t;}
    else if(c.s==='golem'){if(j<scr){m=.5;why='Only a scratch';}else if(scr){m=2;why='Cracks the stone';}}
    else if(c.s==='critic'){if(bad){m=2;why='Comeback';}}
    else if(c.s==='behemoth'){s=foePart(t);if(!parts[s]){m=2;why='First of the '+['morning','afternoon','evening'][s];}if(x.done)parts[s]=1;}
    else if(c.s==='sunk'){if(tide){m=2;why='High tide';}}
    else if(mk&&qStats(x.q).indexOf(mk.s)>=0){m=2;why=STATS.filter(function(z){return z[0]===mk.s;})[0][1]+' day';}
    x.m=m;x.why=why;x.dmg=base*foeW(x.q)*m;});return l;}
function foeToday(l){if(l.length>1&&l.every(function(x){return x.done;}))return FOE_DAY;return Math.min(FOE_DAY,Math.round(l.reduce(function(s,x){return s+(x.done?x.dmg:0);},0)));}
/* what hNow() gives for a guardian */
function foeNow(c){var t=today(),on=c.st<=t,l=on?foeHits(c):[],d=on?foeToday(l):0,n=d,k;for(k in c.dm||{})if(k!==t||!on)n+=+c.dm[k]||0;n=Math.min(FOE_HP,n);return {n:n,of:FOE_HP,ok:n>=FOE_HP,foe:1,hp:FOE_HP-n,day:d,l:l,wait:!on};}
/* runs in hSync(), so inside every commit: today's damage is written down, for tomorrow */
function foeSync(c){var t=today(),x;if(c.st>t)return;c.dm=c.dm&&typeof c.dm==='object'?c.dm:{};c.t0=c.t0||c.st;x=foeNow(c);c.dm[t]=x.day;
  if(x.day>=FOE_DAY&&c.full!==t&&!x.ok){c.full=t;setTimeout(function(){if(!ui.modal&&!ui.fighting)toast('Full damage! '+foeWho(c.s)+' is safe until tomorrow.',true);},1200);}}
/* the small mark on Home: only where it changes what you would do first */
function foeTag(q){if(!state.sets||isDone(q))return '';var c=hRuns().filter(function(r){return foeRun(r)&&r.wk&&r.wk.d===today()&&r.st<=today()&&(r.wk.id===q.id||r.wk.s&&qStats(q).indexOf(r.wk.s)>=0);})[0];return c&&(c.dm||{})[today()]<FOE_DAY?'<span class="foe-tg">'+(c.wk.id?'3x':'2x')+' damage</span>':'';}

/* ---------- on the screen ---------- */
function foeState(c,x){if(x.wait)return 'The fight starts tomorrow.';if(x.day>=FOE_DAY)return 'He is safe until tomorrow. Well fought!';
  if(c.s==='sunk')return foeTide(c)?'High tide today!':foeTide(c,1)?'High tide comes tomorrow.':'Low tide. High tide in 2 days.';
  if(c.s==='oldself'&&c.wk&&c.wk.s)return 'Today: '+STATS.filter(function(z){return z[0]===c.wk.s;})[0][1]+'.';return '';}
function foeBody(c){var x=hNow(c),s=foeState(c,x),op=x.l.filter(function(y){return !y.done;}).sort(function(a,b){return b.dmg-a.dmg;}),safe=x.day>=FOE_DAY,show=safe?[]:op.slice(0,3);
  return '<div class="foe"><div class="foe-s">'+bart(SETS.index(c.s),true)+(safe?'<span class="foe-sh" aria-hidden="true"></span>':'')+'</div>'+
   '<div class="foe-h"><span>'+esc(foeWho(c.s))+'</span><b class="num">'+x.hp+' / '+FOE_HP+'</b></div><span class="bar foe-b" role="img" aria-label="His health: '+x.hp+' of '+FOE_HP+'"><i style="width:'+(x.hp/FOE_HP*100)+'%"></i></span>'+
   '<div class="foe-h sm"><span>Your damage today</span><b class="num">'+x.day+' / '+FOE_DAY+'</b></div><span class="bar" aria-hidden="true"><i style="width:'+x.day+'%"></i></span>'+
   '<p>'+FOE[c.s][1]+'</p>'+(s?'<p class="foe-t">'+esc(s)+'</p>':'')+
   (show.length?'<ul class="foe-l">'+show.map(function(y){return '<li><button class="check" data-act="toggle" data-id="'+y.q.id+'" aria-pressed="false" aria-label="Mark done: '+esc(y.q.title)+'">'+ic('check')+'</button><span><b>'+esc(y.q.title)+'</b>'+'<small>'+foeLv(y.q)+(y.why?' \u00b7 '+esc(y.why):'')+'</small>'+'</span><em class="num">'+Math.min(FOE_DAY-x.day,Math.round(y.dmg))+'</em></li>';}).join('')+'</ul>':'')+'</div>';}
