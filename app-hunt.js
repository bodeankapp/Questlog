/* Herobit: how the six pieces of a set are won. Six pieces, six different adventures (SETS.LIST[].w says which slot is which):
     hunt    the mythic: beat the boss of the set
     find    in a daily, weekly or monthly chest (setSwap and setDay in app-sets.js)
     grow    the piece sleeps; every perfect day wakes it a little (GROW days)
     duel    a guardian to fight (app-foe.js). Only for the Ronin, and for fights from before v213: his own best week of the last two is his Shadow: beat it twice, a week at a time
     riddle  a hint without an explanation; the right thing on RIDDLE days. The longer he looks, the more it tells
     path    three steps with a habit he already has: some days, and one perfect day opens the next step. Nothing asks for a new habit, there is only a tip
   At most HMAX at a time. state.sets.a = running [{s set, w way, st first day that counts, b counted before it was put aside, ...}], pk = put aside, same shape.
   duel: base, days (best week, day by day). path: i step, h the habit he walks with, pf where the search for the perfect day starts. rd 1 = told that it is ready.
   Everything is counted from the history, the activity log and the journal, so undoing a tick counts back too. */
'use strict';
var HMAX=2,HWAYS=['grow','duel','riddle','path'],HGROW=10,HWIN=2,HRID=7;
var HNAME={hunt:'Hunt it',find:'Find it',grow:'Bring it to life',duel:'Beat your Shadow',riddle:'Solve the riddle',path:'Walk the path'};
function hActs(d){return (state.activity||[]).filter(function(e){return e.d===d;});}
function hHour(e){var x=new Date(+e.t);return ymd(x)===e.d?x.getHours()+x.getMinutes()/60:24;}
function hSkills(l){var o={};l.forEach(function(e){(e.st||'').split(',').forEach(function(s){if(s)o[s]=1;});});return o;}
/* how many different skills his own daily habits train: a riddle never asks for more */
function hSkillN(){var o={};state.quests.forEach(function(q){if(q.kind==='daily'&&!q.done)qStats(q).forEach(function(x){o[x]=1;});});return Math.max(1,Object.keys(o).length);}
function hJour(d){return (state.journal||[]).filter(function(e){return e.date===d;});}
function hPerf(d){var h=(state.history||{})[d];return !!(h&&h.dailiesTotal>0&&h.dailiesDone>=h.dailiesTotal);}
/* q the riddle, h what it whispers later, a the answer, f(day) is the day right */
var HRIDDLE={
  snooze:{q:'The bird sings for those who were there before the day was.',h:'It has to do with the clock. Early.',a:'Tick off 2 things before 9 in the morning.',f:function(d){return hActs(d).filter(function(e){return hHour(e)<9;}).length>=Math.min(2,hPathL().length||1);}},
  drake:{q:'The dragon guards the evening. He never saw anyone come at noon.',h:'What if there was nothing left to do tonight?',a:'Have half of your daily habits done before 1 in the afternoon.',f:function(d){var n=((state.history||{})[d]||{}).dailiesTotal||0;return n>0&&hActs(d).filter(function(e){return e.k==='habit'&&hHour(e)<13;}).length>=Math.ceil(n/2);}},
  hydra:{q:'The forest does not scroll. In the evening, it listens.',h:'Save something for when the day gets quiet.',a:'Tick off a habit after 7 in the evening.',f:function(d){return hActs(d).some(function(e){return e.k==='habit'&&hHour(e)>=19;})||hJour(d).some(function(e){return hHour({t:e.t,d:d})>=19;});}},
  golem:{q:'No key opens this door. Knock on the heaviest side first.',h:'What is the hardest thing on your list?',a:'Start your day with your hardest habit.',f:function(d){var l=hActs(d).filter(function(e){return e.k==='habit';}),q=l.length?byId(String(l.reduce(function(a,b){return b.t<a.t?b:a;}).key).slice(1)):null,m=state.quests.reduce(function(n,x){return x.kind==='daily'&&!x.done&&(dueOn(x,d))?Math.max(n,+x.effort||1):n;},0);return !!q&&(+q.effort||1)>=m||hActs(d).some(function(e){return e.k==='event';});}},
  wraith:{q:'Three blades, one day. No two are the same.',h:'You have more than one skill. Use them.',a:'Grow three different skills on the same day.',f:function(d){var o=hSkills(hActs(d));return Object.keys(o).length>=Math.min(3,hSkillN());}},
  critic:{q:'He goes quiet when today talks louder than yesterday.',h:'Look at how much you did the day before.',a:'Do at least as much as the day before.',f:function(d){var a=(state.history||{})[d],b=(state.history||{})[FEAT.addDays(d,-1)];return !!a&&a.dailiesDone>0&&a.dailiesDone>=(b?b.dailiesDone|0:0)||hJour(d).reduce(function(n,e){return n+(String(e.text||'').match(/\S+/g)||[]).length;},0)>=40;}},
  behemoth:{q:'The mountain is asleep before the moon is up. Are you done yet?',h:'Everything finished, and early enough to rest.',a:'Finish all your daily habits before 8 in the evening.',f:function(d){return hPerf(d)&&!hActs(d).some(function(e){return e.k==='habit'&&hHour(e)>=20;});}},
  sunk:{q:'The ship is not heavy. It is what you left lying there.',h:'Did you skip something yesterday?',a:'Do a habit you skipped the day before. Skipped nothing? Then a perfect day.',f:function(d){var y=FEAT.addDays(d,-1),o={};hActs(y).forEach(function(e){o[e.key]=1;});return hActs(d).some(function(e){var q=e.k==='habit'&&byId(String(e.key).slice(1));return e.k==='task'||e.k==='quest'||!!q&&dueOn(q,y)&&!o[e.key];})||hPerf(y)&&hPerf(d);}},
  oldself:{q:'Every star in one sky, and the night begins to bend.',h:'You have more skills than you use on a normal day.',a:'Grow four different skills on the same day, or all that your habits have.',f:function(d){return Object.keys(hSkills(hActs(d))).length>=Math.min(4,hSkillN());}}};
/* [name, skill, [idea for a habit, days, minutes] three times]. A path is walked with a habit the player already has; the ideas are only a tip */
var HPATH={
  snooze:['The Dawn Road','body',[['Get up at my set time',4,0],['No phone in the first 30 minutes',4,0],['Live my perfect morning',3,0]]],
  drake:['The Dragon\u2019s Debt','craft',[['Do the hardest thing first',4,0],['Work 45 minutes without a break',4,45],['Finish one thing before noon',3,0]]],
  hydra:['The Silent Library','mind',[['Read for 25 minutes',5,25],['Read tonight instead of scrolling',4,25],['Live by one idea from my book',3,0]]],
  golem:['Past the Doorstep','spirit',[['Really talk to someone',4,0],['Say yes to something small',4,0],['Do something kind for someone',3,0]]],
  wraith:['The Way of the Ronin','body',[['Train or walk for 20 minutes',4,20],['Train or stretch for 20 minutes',4,20],['Move before anything else',3,10]]],
  critic:['Letters Home','spirit',[['Write five lines about today',4,0],['Write down three good things',4,0],['Answer one harsh thought kindly',3,0]]],
  behemoth:['The Quiet Mountain','body',[['In bed on time',4,0],['No screens in the last hour',4,0],['Sit quietly for 10 minutes',3,10]]],
  sunk:['Cut the Anchor','craft',[['Let go of 5 things I do not use',4,0],['Write down what I spend',4,0],['10 minutes on one loose end',3,10]]],
  oldself:['The Last Orbit','spirit',[['Move for 20 minutes',4,20],['Read for 25 minutes',4,25],['Write five lines about today',3,0]]]};

/* ---------- where he stands ---------- */
function hOk(c){return !!(c&&SETS.get(c.s)&&HWAYS.indexOf(c.w)>=0&&/^\d{4}-\d\d-\d\d$/.test(c.st||''));}
function hSt(){var s=setSt();['a','pk'].forEach(function(k){if(!s[k])return;s[k]=(Array.isArray(s[k])?s[k]:[]).filter(hOk);});return s;}
function hRuns(){return hSt().a||[];}
function hSlot(id,w){var d=SETS.get(id),k;if(w==='hunt')return d.crown;for(k in d.w)if(d.w[k]===w)return k;return '';}
function hWay(id,sl){var d=SETS.get(id);return sl===d.crown?'hunt':d.w[sl];}
function hOwn(id,w){return !!SETS.have(id,setRefs())[hSlot(id,w)];}
/* for the achievements. Set pieces are never sold or broken, so having the piece is the proof */
function hWon(){if(!setsOpen())return null;var any=function(w){return SETS.LIST.some(function(d){return hOwn(d.id,w);});};return {piece:any('find')||HWAYS.some(any),duel:any('duel'),riddle:any('riddle')};}
function hRun(id,w){return hRuns().filter(function(c){return c.s===id&&c.w===w;})[0]||null;}
function hDays(from,to,f){var n=0,d=from,i=0;for(;d<=to&&i<400;d=FEAT.addDays(d,1),i++)if(f(d))n++;return n;}
/* the best seven days in a row of the last two weeks, and never nothing */
function hShadow(){var t=today(),best=null,i,k,l,s;for(i=1;i<=8;i++){l=[];s=0;for(k=6;k>=0;k--){var h=(state.history||{})[FEAT.addDays(t,-i-k)],n=h?h.dailiesDone|0:0;l.push(n);s+=n;}if(!best||s>best.s)best={s:s,l:l};}
  if(best.s<7)best={s:7,l:[1,1,1,1,1,1,1]};return best;}
/* round r of a duel: his ticks, the Shadow's up to the same day, won */
function hRound(c,r){var a=FEAT.addDays(c.st,r*7),t=today(),i,me=0,sh=0,pf=0,d,h,over=FEAT.addDays(a,6)<t;for(i=0;i<7;i++){d=FEAT.addDays(a,i);if(d>t)break;h=(state.history||{})[d];me+=h?Math.min(h.dailiesDone|0,Math.ceil(c.base/7*1.5)+1):0;/* one mad day does not win a week */sh+=c.days[i]|0;if(hPerf(d))pf++;}
  return {me:me,sh:sh,left:over?0:7-i,day:i,over:over,won:me>c.base||pf>=6};} /* six perfect days beat any Shadow: more than everything is not possible */
function hNow(c){var t=today(),b=c.b|0,n,k,r,st;
  if(c.w==='grow'){n=b+hDays(c.st,t,hPerf);return {n:Math.min(HGROW,n),of:HGROW,ok:n>=HGROW};}
  if(c.w==='riddle'){n=b+hDays(c.st,t,HRIDDLE[c.s].f);return {n:Math.min(HRID,n),of:HRID,ok:n>=HRID};}
  if(foeRun(c))return foeNow(c);
  if(c.w==='duel'){n=b;for(k=0;k<60;k++){r=hRound(c,k);if(!r.over)break;if(r.won)n++;if(n>=HWIN)break;}return {n:Math.min(HWIN,n),of:HWIN,ok:n>=HWIN,r:r};}
  st=HPATH[c.s][2];if(c.i>=3)return {n:3,of:3,ok:true,i:3};n=b+hPathDays(c);k=hDays(c.pf||c.st,t,hPerf)>0;return {n:c.i,of:3,ok:false,i:c.i,d:Math.min(st[c.i][1],n),dof:st[c.i][1],perf:k,next:n>=st[c.i][1]&&k};}
/* the habit that walks the path: his own choice, and until he chooses the one with the longest streak, of the skill of this path if he has one */
function hPathL(){return state.quests.filter(function(q){return q.kind==='daily'&&!q.done&&!q.aq&&!q.sq&&!(typeof frozenNow==='function'&&frozenNow(q));});}
function hPathH(c){var l=hPathL(),q=l.filter(function(x){return x.id===c.h;})[0],k=HPATH[c.s][1];if(q)return q;
  q=l.slice().sort(function(a,b){return (qStats(b).indexOf(k)>=0)-(qStats(a).indexOf(k)>=0)||(b.streak|0)-(a.streak|0);})[0];if(!q)return null;hPathSet(c,q.id);return q;}
/* another habit: the days he has stay */
function hPathSet(c,id){var t=today(),n,had;if(c.h===id)return;if(c.h){n=hPathDays(c);had=(state.activity||[]).some(function(e){return e.key==='q'+c.h&&e.d===t;});c.b=(c.b|0)+n;c.pf=c.pf||c.st;if(c.st<=t)c.st=had?FEAT.addDays(t,1):t;}c.h=id;}
function hPathAdd(id){var c=hRun(id,'path'),x=c&&HPATH[id][2][Math.min(2,c.i)],q;if(!x)return;q=mk('daily',x[0],HPATH[id][1],x[2]>10?2:1);if(x[2])q.tmin=x[2];state.quests.push(q);hPathSet(c,q.id);commit();toast('Added to your habits. It is yours now.');}
function hPathDays(c){var o={},k='q'+(c.h||'');(state.activity||[]).forEach(function(e){if(e.key===k&&e.d>=c.st)o[e.d]=1;});return Object.keys(o).length;}
/* one number for the bar */
function hPct(c){var x=hNow(c);if(x.ok)return 100;if(x.foe)return Math.floor(x.n/x.of*100);if(c.w==='path')return Math.round((x.i+(x.d/x.dof)*.8)/3*100);if(c.w==='duel')return Math.round((x.n+(x.r.won?1:Math.min(.95,x.r.me/(c.base+1))))/HWIN*100);return Math.round(x.n/x.of*100);}

/* ---------- starting, putting aside, winning ---------- */
function hStart(id,w){if(!setsOpen()||!setOpened(id)||HWAYS.indexOf(w)<0||hOwn(id,w)||hRun(id,w))return;var s=hSt(),t=today(),c,sh;s.a=s.a||[];s.pk=s.pk||[];
  if(s.a.length>=HMAX){toast('You have two adventures running. Finish one, or put one aside.');return;}
  c=s.pk.filter(function(x){return x.s===id&&x.w===w;})[0];
  if(c){s.pk=s.pk.filter(function(x){return x!==c;});c.st=c.off===t?FEAT.addDays(t,1):t;delete c.off;}else{c={s:id,w:w,st:t,b:0};if(w==='duel'&&FOE[id])c.v=2;}
  if(w==='duel'&&!foeRun(c)){sh=hShadow();if(!(c.base>0)){c.base=sh.s;c.days=sh.l;}}
  if(w==='path'){c.i=c.i|0;c.v=2;}
  s.a.push(c);hSync();commit();toast(w==='path'?'You walk it with your own habit.':foeRun(c)?foeWho(id)+' is waiting. Every habit hurts him.':w==='duel'?'Your Shadow is awake. Seven days, starting now.':w==='riddle'?'Listen closely.':'It is with you now.');}
function hStop(id,w){var s=hSt(),c=hRun(id,w),x;if(!c)return;x=hNow(c);if(w==='path'){c.b=x.i>2?0:x.d;c.pf=c.pf||c.st;}else if(!x.foe)c.b=x.n;c.off=today();s.a=s.a.filter(function(y){return y!==c;});s.pk=(s.pk||[]).concat([c]);ui.hAsk='';hSync();commit();toast('Put aside. It remembers how far you were.');}
function hClaim(id,w){var s=hSt(),c=hRun(id,w),r;if(!c||!hNow(c).ok)return;r=setGive(id,hSlot(id,w));s.a=s.a.filter(function(x){return x!==c;});hSync();if(r)ui.modal={type:'loot',kind:'quest',ids:[itemId(r)],title:hName(id,w,c),note:SETS.get(id).name+' set '+setN(id)+' of 6',juiced:true};if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}
/* runs inside commit(): the habit of a path is on Home while it runs, and a finished adventure says so once */
function hSync(){if(typeof seaSync==='function')seaSync();if(!state||!state.sets||!Array.isArray(state.sets.a))return;var s=hSt(),t=today();s.a=s.a.filter(function(c){return !hOwn(c.s,c.w);});
  s.a.forEach(function(c){if(foeRun(c))foeSync(c);if(c.w!=='path')return;
    /* before v215 a path put its own habit on Home: that one is now simply his, with its streak and the days it counted */
    if(c.v!==2){var o=byId('sq_'+c.s);c.v=2;if(o){delete o.sq;delete o.sqi;c.h=o.id;}}
    if(c.i<3)hPathH(c);var x=hNow(c);if(!x.next)return;c.i++;c.b=0;delete c.pf;c.st=FEAT.addDays(t,1);if(typeof jBuzz==='function')jBuzz([18,50,34]);
    setTimeout(function(){if(!ui.modal)toast(c.i>=3?'The end of the path. Your piece is waiting.':'Step '+c.i+' done! The next one opens tomorrow.',true);},1100);});
  state.quests.forEach(function(q){if(q.sq){delete q.sq;delete q.sqi;}});
  s.a.forEach(function(c){var x=hNow(c),k=x.ok?'ok':'';if(k&&c.rd!==k){c.rd=k;setTimeout(function(){if(!ui.modal)toast(hItem(c).name+' is ready for you.',true);},1100);}else if(!k)delete c.rd;});}
function hItem(c){return setItem(c.s,hSlot(c.s,c.w));}
function hReady(){return hRuns().some(function(c){var x=hNow(c);return x.ok;});}

/* ---------- on the screen ---------- */
function hRidText(c){var R=HRIDDLE[c.s],n=hNow(c).n,d=daysApart(c.st,today());return '<q>'+esc(R.q)+'</q>'+(n>0?'<small class="ok">You found it. '+esc(R.a)+'</small>':d>=6?'<small>'+esc(R.a)+'</small>':d>=3?'<small>'+esc(R.h)+'</small>':'');}
function hDots(n,of){var h='',i;for(i=0;i<of;i++)h+='<i'+(i<n?' class="on"':'')+'></i>';return '<span class="hu-d" role="img" aria-label="'+n+' of '+of+'">'+h+'</span>';}
function hBody(c){var x=hNow(c),P,h,r;
  if(x.ok)return '';
  if(c.w==='grow')return '<p>'+(x.n?'It is waking up. ':'It sleeps. ')+(hPerf(today())?'Today was perfect, and it felt that.':'Finish all your daily habits today and it wakes a little more.')+'</p>'+hDots(x.n,x.of);
  if(c.w==='riddle')return hRidText(c)+hDots(x.n,x.of);
  if(x.foe)return foeBody(c);
  if(c.w==='duel'){r=x.r;if(r.day<1)return '<p>He starts tomorrow.</p>';var m=Math.max(c.base+1,r.me,1);
    return '<div class="hu-v"><span>You</span><b class="bar"><i style="width:'+Math.round(r.me/m*100)+'%"></i></b><em class="num">'+r.me+'</em><span>Shadow</span><b class="bar sh"><i style="width:'+Math.round(r.sh/m*100)+'%"></i><u style="left:'+Math.round(c.base/m*100)+'%"></u></b><em class="num">'+r.sh+'</em></div><p>'+(r.won?'This week is yours.':'Your best week was '+c.base+' habits. Do one more than that.')+' '+(r.left?r.left+(r.left===1?' day':' days')+' left.':'Last day.')+'</p>'+hDots(x.n,x.of);}
  P=HPATH[c.s][2][x.i];r=hPathH(c);if(!r)return '<p>Add a habit on Home first. Then you can walk this path with it.</p>';
  return '<p class="hu-s"><b>Step '+(x.i+1)+' of 3</b> '+(c.st>today()&&!x.d?'Opens tomorrow.':'Do it on '+P[1]+' days, and have one perfect day.')+'</p>'+
    '<label class="hu-pk"><span>Your habit</span><select data-path="'+c.s+'">'+hPathL().map(function(q){return '<option value="'+esc(q.id)+'"'+(q.id===r.id?' selected':'')+'>'+esc(q.title)+'</option>';}).join('')+'</select></label>'+hDots(x.d,x.dof)+
    '<p class="hu-t'+(x.perf?' on':'')+'">'+ic(x.perf?'check':'lock')+'<span>One perfect day</span></p>'+
    (hPathL().some(function(q){return q.title===P[0];})?'':'<p class="hu-tip">Looking for something new? <button class="linkb" data-act="h-tip" data-id="'+c.s+'">'+esc(P[0])+'</button></p>');}
/* what a way is, before it starts */
function hPitch(id,w){return w==='grow'?'It is grey and cold. Carry it with you: every perfect day brings some of it back.':w==='duel'&&FOE[id]?FOE[id][1]+' He has '+FOE_HP+' health, and you can do '+FOE_DAY+' damage a day.':w==='duel'?'Your own best week comes to life as a rival. Beat him twice and he hands it over.':w==='riddle'?'One hint. No explanation. It glows when you get it right.':HPATH[id][0]+'. Three steps with a habit you already have. A perfect day opens the next one.';}
/* the piece itself: grey, and lit from below as far as he is */
function hPic(id,w,p){var g=gearPic(setItem(id,hSlot(id,w)));return '<span class="hu-p'+(p>=100?' ok':'')+'" style="--p:'+p+'%"><span class="g">'+g+'</span><span class="l">'+g+'</span></span>';}
function hCard(id,w,name){var d=SETS.get(id),c=hRun(id,w),k=id+':'+w,p=c?hPct(c):0,ok=c&&hNow(c).ok,it=setItem(id,hSlot(id,w)),wait=(hSt().pk||[]).some(function(x){return x.s===id&&x.w===w;}),full=!c&&hRuns().length>=HMAX;
  return '<div class="hu'+(c?' run':'')+(ok?' ok':'')+'" style="--sc:'+d.color+'"><div class="hu-h">'+hPic(id,w,p)+'<div><small>'+(name?esc(d.name)+' \u00b7 ':'')+hName(id,w,c)+'</small><b>'+esc(it.name)+'</b></div>'+(c&&!ok?'<button class="hu-x" data-act="h-ask" data-id="x'+k+'" aria-label="Put aside">'+ic('dots')+'</button>':'')+'</div>'+
    (c?ui.hAsk==='x'+k?'<p>Put it aside? You keep how far you are.</p><div class="hu-b"><button class="btn" data-act="h-stop" data-id="'+k+'">Put aside</button><button class="btn" data-act="h-ask" data-id="">Keep going</button></div>':ok?'<button class="btn pri full" data-act="h-claim" data-id="'+k+'">'+(w==='grow'?'It is awake. Take it':w==='duel'?'He is beaten. Take it':'Take it')+'</button>':hBody(c)
      :'<p>'+esc(hPitch(id,w))+'</p>'+(full?'<small class="hu-n">Two at a time. Finish one or put one aside first.</small>':'<button class="btn full" data-act="h-go" data-id="'+k+'">'+(wait?'Pick it up again':'Start')+'</button>'))+'</div>';}
/* the missing pieces in the window of a set, what runs first */
function hList(id){var d=SETS.get(id),z=SETS.index(id),b=BOSS.BOSSES[z],f=setFloors(id),have=SETS.have(id,setRefs()),h='',plain=function(w,t,btn){var it=setItem(id,hSlot(id,w));return '<div class="hu" style="--sc:'+d.color+'"><div class="hu-h">'+hPic(id,w,0)+'<div><small>'+HNAME[w]+'</small><b>'+esc(it.name)+'</b><p>'+t+'</p></div>'+(btn||'')+'</div></div>';};
  HWAYS.filter(function(w){return !have[hSlot(id,w)];}).sort(function(a,b){return !!hRun(id,b)-!!hRun(id,a);}).forEach(function(w){h+=hCard(id,w);});
  if(!have[hSlot(id,'find')])h+=plain('find','It lies in a daily, weekly or monthly chest somewhere.')+(unlocked('forge')?'<button class="btn'+(shHave(2)>=HBUY?' pri':'')+' full hu-buy"'+(shHave(2)>=HBUY?'':' disabled')+' data-act="'+(ui.hAsk==='f'+id?'h-buy':'h-ask')+'" data-id="'+(ui.hAsk==='f'+id?'':'f')+id+'">'+(ui.hAsk==='f'+id?'Yes, use them':'Or forge it')+' <span class="num">'+(shHave(2)>=HBUY?HBUY:shHave(2)+'/'+HBUY)+'</span>'+gemSvg(2,16)+'</button>':'');
  if(!have[d.crown])h=plain('hunt','Beat '+esc(b1(b.name))+' on floor '+f[f.length-1]+'.',bUnlocked(z)?'<button class="btn sm" data-act="enter" data-id="'+z+'">Go</button>':'')+h;
  return h?'<div class="hus">'+h+'</div>':'';}
/* ---------- shards and gear XP ----------
   Every shard is worth XP for gear: a basic one 100, an ultra one 1,000, a legendary one 6,000 (GXP). Any shard goes into any piece.
   From one level to the next a piece needs GXN times what the hero himself needs for that level (boss.js), so gear costs grow exactly like his own levels do.
   A piece never passes his level. What the last shard gives too much is not lost: it stays in the piece (r.gx) and counts when he is a level further.
   Where they come from: 0 basic from tasks, events and common gear, 1 ultra from Ultra gear and weekly chests, 2 legendary from Legendary gear, monthly and boss chests.
   They also pay for upgrades (+1 basic, +2 ultra, +3 legendary), Prestige and the hidden piece of a set (HBUY). CONV of one kind melt into 1 of the next.
   Most of what went into a piece comes back when he breaks it. r.iv = shards in it. */
var BRK={common:[1,0],uncommon:[2,0],rare:[4,0],ultra:[5,1],legendary:[5,2]},GXP=[100,1000,6000],GXN=20,HBUY=15,REFUND=.8,CHSH={week:[1,5],month:[2,5],major:[2,2],echo:[2,2],guard:[2,5]};
function shHave(k){return state[TIERK[k]]|0;}
function shPay(k,n){if(shHave(k)<n){toast('You need '+n+' '+TIERN[k].toLowerCase()+'.');return false;}state[TIERK[k]]-=n;return true;}
function shPut(r,k,n){var v=r.iv||[r.inv|0,0,0];delete r.inv;v[k]+=n;r.iv=v;}
function shTxt(o){return o.map(function(n,k){return n?'+'+n+' '+TIERN[k].split(' ')[0].toLowerCase():'';}).filter(Boolean).join(', ')+' shards';}
function shHtml(o){return o.map(function(n,k){return n?'<span class="shn num">'+gemSvg(k,16)+'+'+n+'</span>':'';}).join('');}
/* chests bring some too: ultra in the weekly one, legendary in the monthly one and from big bosses */
function chestSh(kind){var c=CHSH[kind];if(!c||!unlocked('forge'))return '';state[TIERK[c[0]]]=shHave(c[0])+c[1];return ', +'+c[1]+' '+TIERN[c[0]].toLowerCase();}
function brkOk(r){return !!(r&&!r.mythic&&!r.fav&&!r.set&&BRK[r.rarity]);}
function brkVal(r){var o=[0,0,0],b=BRK[r.rarity],v=r.iv||[r.inv|0,0,0];o[b[1]]+=b[0];return o.map(function(n,k){return n+Math.floor(v[k]*REFUND);});}
function brkSum(l){return l.reduce(function(o,r){if(brkOk(r))brkVal(r).forEach(function(n,k){o[k]+=n;});return o;},[0,0,0]);}
function brkDo(l){l=l.filter(brkOk);var o=brkSum(l);if(!l.length)return;state.inventory=state.inventory.filter(function(x){return l.indexOf(x)<0;});o.forEach(function(n,k){state[TIERK[k]]=shHave(k)+n;});state.gearBrk=1;ui.junk=false;ui.hAsk='';sheetShut();toast(shTxt(o));commit();}
function brkOne(id){var i=findBag(id);if(i>=0)brkDo([state.inventory[i]]);}
/* several at once in Storage: hold one item to start choosing, tap the others, then sell or break them together */
function selOk(r){return !!r&&!r.mythic&&!r.set&&!r.fav;}
function selList(){var o=ui.sel||{};return state.inventory.filter(function(r){return o[itemId(r)]&&selOk(r);});}
function selBar(){var l=selList(),n=l.length,gold=l.reduce(function(a,r){return a+salvageValue(r);},0),ask=ui.selAsk;
  return '<div class="selbar"><div class="selb-t"><button class="sel-x" data-act="sel-on" aria-label="Stop choosing">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button><b class="num">'+n+' chosen</b><button class="linkb" data-act="sel-all">'+(n?'None':'All')+'</button></div><div class="hu-b">'+
    '<button class="btn'+(ask==='s'?' dng':'')+'" data-act="sel-sell"'+(n?'':' disabled')+'><span>'+(ask==='s'?'Tap again':'Sell')+'</span><span class="num">+'+fmtN(gold)+'<i class="coin"></i></span></button>'+
    (unlocked('forge')?'<button class="btn'+(ask==='b'?' dng':' pri')+'" data-act="sel-brk"'+(n?'':' disabled')+'><span>'+(ask==='b'?'Tap again':'Break')+'</span><span>'+(n?shHtml(brkSum(l)):'')+'</span></button>':'')+'</div></div>';}
function selEnd(){ui.sel=null;ui.selAsk='';}
var SH={t:0,x:0,y:0,eat:false};
function selHold(id){var r=upRef(id),e,b,d;clearTimeout(SH.t);SH.t=0;if(ui.sel||!r)return;if(ui.modal){ui.modal=null;ui.tab='hero';ui.sub='store';ui.stSlot=slotOf(r);window.scrollTo(0,0);}ui.sel={};ui.selAsk='';state.selOnce=1;if(selOk(r))ui.sel[id]=1;else toast(r.fav?'That is a favourite. It stays.':'Mythics and set pieces always stay.');
  if(typeof jBuzz==='function')jBuzz(25);render();e=[].filter.call(document.querySelectorAll('.store .srh'),function(q){return q.dataset.id===id;})[0];b=document.querySelector('.selbar');
  if(e&&b){d=e.getBoundingClientRect().bottom+14-b.getBoundingClientRect().top;if(d>0)window.scrollBy(0,d);}}
document.addEventListener('pointerdown',function(e){SH.eat=false;clearTimeout(SH.t);SH.t=0;var b=e.target.closest&&e.target.closest('.store .srh[data-act="sopen"],.bsheet .srh[data-act="sopen"]');if(!b||!e.isPrimary||e.button>0||!state)return;
  SH.x=e.clientX;SH.y=e.clientY;SH.t=setTimeout(function(){SH.eat=true;selHold(b.dataset.id);},420);},true);
document.addEventListener('pointermove',function(e){if(SH.t&&Math.abs(e.clientX-SH.x)+Math.abs(e.clientY-SH.y)>12){clearTimeout(SH.t);SH.t=0;}},true);
['pointerup','pointercancel','blur'].forEach(function(n){window.addEventListener(n,function(){clearTimeout(SH.t);SH.t=0;},true);});
document.addEventListener('click',function(e){if(SH.eat){SH.eat=false;if(e.detail){e.stopPropagation();e.preventDefault();}}},true); /* letting go after a hold is not a tap */
document.addEventListener('contextmenu',function(e){var b=e.target.closest&&e.target.closest('.store .srh,.bsheet .srh');if(!b)return;e.preventDefault();if(!ui.sel){SH.eat=true;selHold(b.dataset.id);}}); /* right click and the menu key do the same */
function brkBtn(r,id){if(!brkOk(r)||!unlocked('forge'))return '';var ask=BRK[r.rarity][1]>0,on=ui.hAsk==='b'+id;return '<button class="btn'+(on?' dng':'')+'" data-act="'+(on||!ask?'brk':'h-ask')+'" data-id="'+(on||!ask?'':'b')+esc(id)+'">'+(on?'Really?':'Break '+shHtml(brkVal(r)))+'</button>';}
function meltLv(r){var it=resolveItem(r,lvl());return it?it.ilvl|0:0;}
/* a mythic below the last boss's power stays below it: the last step is Prestige */
function upCap(r){return Math.min(lvl(),r.mythic&&MYTHIC.canPrestige(r)?MYTHIC.capIl()-1:149);}
function gNeed(L){return Math.round((BOSS.cumXp(L+1)-BOSS.cumXp(L))*GXN);}
function gCan(r){return meltLv(r)<upCap(r);}
/* the same piece at another level */
function lupMade(r,to){var c={},k,f,lv=meltLv(r),s;for(k in r)c[k]=r[k];if(r.mythic){c.il=to;return c;}
  f=LOOT.levelFactor(to)/LOOT.levelFactor(lv);s={};for(k in r.stats)s[k]=k==='atk'||k==='def'||k==='hp'?Math.round(r.stats[k]*f):k==='spd'?Math.min(.4,Math.round(r.stats[k]*f*100)/100):Math.round(r.stats[k]*f*10)/10;
  c.stats=s;c.perks=(r.perks||[]).map(function(p){var q={},z;for(z in p)q[z]=p[z];q.value=p.value*f;return q;});c.ilvl=to;return c;}
/* n shards of kind k into a piece; returns how many levels it gained, -1 when nothing went in */
function gFeed(r,k,n){var lv=meltLv(r),cap=upCap(r),to=lv,x=r.gx|0,used=0,c,z;if(!r||lv>=cap)return -1;
  while(x>=gNeed(to)&&to<cap){x-=gNeed(to);to++;} /* what waited in it */
  while(used<n&&shHave(k)>used&&to<cap){used++;x+=GXP[k];while(to<cap&&x>=gNeed(to)){x-=gNeed(to);to++;}}
  if(!used&&to===lv)return -1;state[TIERK[k]]=shHave(k)-used;if(used)shPut(r,k,used);if(to>lv){c=lupMade(r,to);for(z in c)r[z]=c[z];}r.gx=x;return to-lv;}
/* the next level with the smallest shards that do it, and nothing bigger than needed */
function gPlan(r){var lv=meltLv(r),left,o=[0,0,0],k,m;if(lv>=upCap(r))return null;left=gNeed(lv)-(r.gx|0);if(left<=0)return o;
  for(k=0;k<3&&left>0;k++){m=Math.min(shHave(k),Math.ceil(left/GXP[k]));o[k]=m;left-=m*GXP[k];}if(left>0)return null;
  for(k=0;k<3;k++)while(o[k]>0&&left+GXP[k]<=0){o[k]--;left+=GXP[k];}return o;}
function gXp(n){return fmtN(Math.round(n));}
/* the bar and the three shards: tap for one, hold for more */
function gHtml(r,id){if(!unlocked('forge'))return '';var lv=meltLv(r),can=gCan(r),need=gNeed(lv),x=r.gx|0,p=can?gPlan(r):null,full=lv>=lvl();
  return '<div class="gx" data-g="'+esc(id)+'"><div class="gx-t"><b class="num">Level '+lv+'</b><span class="num gx-n">'+(can?gXp(x)+' / '+gXp(need)+' XP':full?'As high as you are':'Prestige takes it further')+'</span></div><div class="gx-b'+(can?'':' max')+'"><i style="width:'+(can?Math.min(100,x/need*100):100)+'%"></i></div>'+
   (can?'<div class="gx-s">'+[0,1,2].map(function(k){return '<button data-act="gx" data-k="'+k+'"'+(shHave(k)?'':' disabled')+' aria-label="Put in one '+TIERN[k].toLowerCase().replace('shards','shard')+', '+gXp(GXP[k])+' XP. You have '+shHave(k)+'">'+gemSvg(k,30)+'<b class="num">+'+gXp(GXP[k])+' XP</b><small class="num">'+shHave(k)+' left</small></button>';}).join('')+'</div>'+
     (p?'<button class="btn full gx-f" data-act="gx-fill">To level '+(lv+1)+' '+(p[0]+p[1]+p[2]?p.map(function(n,k){return n?'<span class="shn num">'+gemSvg(k,16)+n+'</span>':'';}).join(''):'')+'</button>':'')
    :x>0&&full?'<p class="gx-w">'+gXp(x)+' XP waits in it for your next level.</p>':'')+'</div>';}
function meltHtml(r,id){return gHtml(r,id);}
/* after a shard: the bar slides, a new level flashes */
function gShow(id,was,up){var e=document.querySelector('.gx[data-g="'+id+'"]'),i=e&&e.querySelector('.gx-b i');if(!i)return;if(!up){i.style.transition='none';i.style.width=was+'%';void i.offsetWidth;i.style.transition='';var r=upRef(id);i.style.width=Math.min(100,(r.gx|0)/gNeed(meltLv(r))*100)+'%';return;}
  e.classList.add('up');}
function gTop(r,g){if(g>0&&meltLv(r)>=lvl())state.gearTop=1;} /* for the achievement: he brought it there himself */
function gPut(id,k,n,quiet){var r=upRef(id),was,g,lv;if(!r)return -1;lv=meltLv(r);was=gCan(r)?(r.gx|0)/gNeed(lv)*100:100;g=gFeed(r,k,n);if(g<0)return g;gTop(r,g);
  if(typeof jBuzz==='function')jBuzz(g?[20,40,60]:8);if(quiet){state.updatedAt=Date.now();render();}else commit();gShow(id,was,g>0);if(g>0)toast('Level '+meltLv(upRef(id))+'!',true);return g;}
function gFill(id){var r=upRef(id),p=r&&gPlan(r),k,g=0,was;if(!p)return;was=meltLv(r);if(!(p[0]+p[1]+p[2]))g=gFeed(r,0,0);for(k=0;k<3;k++)if(p[k])g=Math.max(g,gFeed(r,k,p[k]));gTop(r,g);if(typeof jBuzz==='function')jBuzz([20,40,60]);commit();gShow(id,0,true);toast('Level '+meltLv(upRef(id))+'!',true);}
var GH={t:0,id:'',k:0,n:0};
function gHold(){var v=GH.n<8?1:GH.n<20?2:GH.n<40?5:10,g;GH.n++;g=gPut(GH.id,GH.k,v,true);if(g<0||g>0||!GH.id){gEnd();return;}GH.t=setTimeout(gHold,GH.n<4?170:90);} /* stops at every new level, so nobody pours in too much */
function gEnd(){clearTimeout(GH.t);if(GH.n)commit();GH.t=0;GH.id='';setTimeout(function(){GH.n=0;},30);}
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('[data-act="gx"]');if(!b||b.disabled)return;GH.id=b.closest('.gx').dataset.g;GH.k=+b.dataset.k;GH.n=0;clearTimeout(GH.t);GH.t=setTimeout(gHold,380);});
['pointerup','pointercancel','blur'].forEach(function(n){window.addEventListener(n,function(){if(GH.t)gEnd();});});
window.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.gx-s'))e.preventDefault();});
function hBuy(id){var r;if(!setsOpen()||!setOpened(id)||hOwn(id,'find')||shHave(2)<HBUY)return;state.shards3-=HBUY;ui.hAsk='';r=setGive(id,hSlot(id,'find'));if(r)ui.modal={type:'loot',kind:'quest',ids:[itemId(r)],title:'Forged',note:SETS.get(id).name+' set '+setN(id)+' of 6',juiced:true};if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}

/* ---------- the Forge: the shards, one piece on the anvil with two things to do, and what can be broken ---------- */
var FGSL=['weapon','helm','chest','legs','boots','trinket'],FGFROM=['Tasks, common gear','Ultras, weekly chests','Legendaries, monthly and boss chests'],FGFOR=['100 XP for your gear, and upgrade +1','1,000 XP, and upgrade +2','6,000 XP, and upgrade +3'];
function fgCan(sl){var r=state.equipped[sl];return !!r&&(!!gPlan(r)||(r.up|0)<3&&shHave(upTier(r))>=upCost(r));}
function fgSlot(){var w=FGSL.filter(function(s){return state.equipped[s];});return w.indexOf(ui.fgSel)>=0?ui.fgSel:w.filter(fgCan)[0]||w[0]||'';}
function fgGains(r,c){var L=lvl(),a=resolveItem(r,L).stats,b=resolveItem(c,L).stats;return ['atk','def','hp','spd','crit','luck'].filter(function(k){return (b[k]||0)>(a[k]||0)&&statV(k,a[k])!==statV(k,b[k]);}).slice(0,3).map(function(k){return '<span>'+stI(k)+'<b class="num">+'+statV(k,b[k]-a[k])+'</b></span>';}).join('');}
function fgAnvil(sl){var r=state.equipped[sl],L=lvl(),it=resolveItem(r,L),n=Math.min(3,r.up|0),k=upTier(r),c=n<3?upCost(r):0,ok=shHave(k)>=c,u,x,nm=['','Greater','Ultra','Supreme'];if(n<3){u={};for(x in r)u[x]=r[x];u.up=n+1;}
  return '<section class="fg-a" style="--rc:'+rc(it.rarity)+'"><button class="fg-p" data-act="eqsel" data-id="'+sl+'" aria-label="'+esc(it.name)+'">'+gearPic(it)+'</button><h3>'+esc(it.name)+'</h3><p><span class="is-r">'+rlabel(it.rarity)+'</span><span class="fg-st">'+['atk','def','hp'].filter(function(q){return it.stats[q];}).map(function(q){return '<span>'+stI(q)+'<b class="num">'+statV(q,it.stats[q])+'</b></span>';}).join('')+'</span></p>'+
   gHtml(r,'e:'+sl)+
   '<div class="fa-u"><div><b>'+(n<3?(r.mythic?'Make it '+nm[n+1]:'Upgrade +'+(n+1)):r.mythic?'Supreme':'Upgraded +3')+'</b><span class="pips" aria-label="Upgrade '+n+' of 3">'+[0,1,2].map(function(i){return '<i class="pip'+(i<n?' on':'')+'"></i>';}).join('')+'</span>'+(n<3?'<span class="fa-g">'+fgGains(r,u)+'</span>':'<small>It does not get better than this</small>')+'</div>'+
    (n<3?'<button class="btn'+(ok?' pri':'')+'" data-act="upgrade" data-id="e:'+sl+'" aria-label="'+c+' '+TIERN[k].toLowerCase()+(ok?'':', you have '+shHave(k))+'">'+gemSvg(k,19)+'<span class="num">'+(ok?c:shHave(k)+' / '+c)+'</span></button>':'')+'</div>'+(r.mythic&&L>=99?prestigeHtml(r,'e:'+sl):'')+'</section>';}
function forgeView(){if(!unlocked('forge'))return heroBar('Forge')+'<div class="card fg-lk">'+ANVIL+'<b>Opens at level '+UNLOCK.forge[0]+'</b><p class="muted small">Shards you earn until then are kept.</p></div>';
  var sel=fgSlot(),how=ui.info&&ui.info.forgehow,
    melt=function(i){var ok=shHave(i)>=CONV[i];return '<button class="fg-m'+(ok?' ok':'')+'" data-act="convert" data-id="'+i+'" aria-label="Melt '+CONV[i]+' '+TIERN[i].toLowerCase()+' into 1 '+TIERN[i+1].toLowerCase()+(ok?'':', you have '+shHave(i))+'">'+pdIcon('M5 12h13M12.5 6l6 6-6 6',2.6)+'<span class="num">'+CONV[i]+' : 1</span></button>';};
  return '<div class="fg">'+heroBar('Forge',infoBtn('forgehow'))+
   '<div class="fg-g">'+[0,1,2].map(function(i){return '<div class="fg-s" aria-label="'+shHave(i)+' '+TIERN[i].toLowerCase()+'">'+gemSvg(i,40)+'<b class="num">'+shHave(i)+'</b><span>'+TIERN[i].split(' ')[0]+'</span></div>'+(i<2?melt(i):'');}).join('')+'</div>'+
   (how?'<ul class="fg-how">'+[0,1,2].map(function(i){return '<li>'+gemSvg(i,20)+'<span><b>'+TIERN[i]+'</b><small>'+FGFOR[i]+'</small><small>From: '+FGFROM[i]+'</small></span></li>';}).join('')+'</ul>':'')+
   (sel?'<div class="fg-t6" role="group" aria-label="What you wear">'+FGSL.map(function(sl){var r=state.equipped[sl],it=r&&resolveItem(r,lvl());return it?'<button class="gt" data-act="fg-sel" data-id="'+sl+'" aria-pressed="'+(sl===sel)+'" style="--rc:'+rc(it.rarity)+'" aria-label="'+esc(it.name)+'">'+gearPic(it)+'<span class="gt-l num">'+it.ilvl+'</span>'+'</button>':'<span class="gt none">'+pdIcon(SLOTIC[sl])+'</span>';}).join('')+'</div>'+fgAnvil(sel):'<p class="muted st-no">Wear something first, then it goes on the anvil.</p>')+
   ''+'</div>';}

document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act,k=String(b.dataset.id||'').split(':');
  if(a==='h-go')hStart(k[0],k[1]);else if(a==='h-stop')hStop(k[0],k[1]);else if(a==='h-claim')hClaim(k[0],k[1]);else if(a==='h-tip')hPathAdd(k[0]);
  else if(a==='h-ask'){ui.hAsk=b.dataset.id;render();}else if(a==='gx'){if(!GH.n)gPut(b.closest('.gx').dataset.g,+b.dataset.k,1);}else if(a==='gx-fill')gFill(b.closest('.gx').dataset.g);else if(a==='brk')brkOne(b.dataset.id);else if(a==='h-buy')hBuy(k[0]);
  else if(a==='sel-on'){if(ui.sel)selEnd();else{ui.sel={};ui.selAsk='';}render();}
  else if(a==='sel-t'&&ui.sel){var sid=b.dataset.id,sr=upRef(sid);if(!selOk(sr)){toast(sr&&sr.fav?'That is a favourite. It stays.':'Mythics and set pieces always stay.');return;}if(ui.sel[sid])delete ui.sel[sid];else ui.sel[sid]=1;ui.selAsk='';if(typeof jBuzz==='function')jBuzz(8);render();}
  else if(a==='sel-all'){var had=selList().length;ui.sel={};if(!had)state.inventory.filter(function(r){return selOk(r)&&(!ui.stSlot||slotOf(r)===ui.stSlot);}).forEach(function(r){ui.sel[itemId(r)]=1;});ui.selAsk='';render();}
  else if(a==='sel-sell'||a==='sel-brk'){var sk=a==='sel-sell'?'s':'b',sl=selList();if(!sl.length)return;if(ui.selAsk!==sk){ui.selAsk=sk;render();return;}selEnd();
    if(sk==='b')brkDo(sl);else{var sg=sl.reduce(function(t,r){return t+salvageValue(r);},0);state.inventory=state.inventory.filter(function(r){return sl.indexOf(r)<0;});state.gold+=sg;toast('Sold '+sl.length+(sl.length===1?' item':' items')+' for '+fmtN(sg)+' gold');commit();}}
  else if(a==='fg-sel'){ui.fgSel=b.dataset.id;ui.hAsk='';render();}});
document.addEventListener('change',function(e){var t=e.target,c=t&&t.dataset&&t.dataset.path&&state&&hRun(t.dataset.path,'path');if(!c)return;hPathSet(c,t.value);commit();});
