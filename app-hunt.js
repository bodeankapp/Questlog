/* Herobit: how the six pieces of a set are won. Six pieces, six different adventures (SETS.LIST[].w says which slot is which):
     hunt    the mythic: beat the boss of the set
     find    in a daily, weekly or monthly chest (setSwap and setDay in app-sets.js)
     grow    the piece sleeps; every perfect day wakes it a little (GROW days)
     duel    his own best week of the last two is his Shadow: beat it twice, a week at a time
     riddle  a hint without an explanation; the right thing on RIDDLE days. The longer he looks, the more it tells
     path    three steps: a daily habit for some days, then one real deed. The deed opens after the days, the next step after the deed
   At most HMAX at a time. state.sets.a = running [{s set, w way, st first day that counts, b counted before it was put aside, ...}], pk = put aside, same shape.
   duel: base, days (best week, day by day). path: i step, dn = day of the last deed. rd 1 = told that it is ready.
   Everything is counted from the history, the activity log and the journal, so undoing a tick counts back too. */
'use strict';
var HMAX=2,HWAYS=['grow','duel','riddle','path'],HGROW=10,HWIN=2,HRID=7;
var HNAME={hunt:'Hunt it',find:'Find it',grow:'Bring it to life',duel:'Beat your Shadow',riddle:'Solve the riddle',path:'Walk the path'};
function hActs(d){return (state.activity||[]).filter(function(e){return e.d===d;});}
function hHour(e){var x=new Date(+e.t);return ymd(x)===e.d?x.getHours()+x.getMinutes()/60:24;}
function hSkills(l){var o={};l.forEach(function(e){(e.st||'').split(',').forEach(function(s){if(s)o[s]=1;});});return o;}
function hJour(d){return (state.journal||[]).filter(function(e){return e.date===d;});}
function hPerf(d){var h=(state.history||{})[d];return !!(h&&h.dailiesTotal>0&&h.dailiesDone>=h.dailiesTotal);}
/* q the riddle, h what it whispers later, a the answer, f(day) is the day right */
var HRIDDLE={
  snooze:{q:'The bird sings for those who were there before the day was.',h:'It has to do with the clock. Early.',a:'Tick off 2 things before 9 in the morning.',f:function(d){return hActs(d).filter(function(e){return hHour(e)<9;}).length>=2;}},
  drake:{q:'The dragon guards the evening. He never saw anyone come at noon.',h:'What if there was nothing left to do tonight?',a:'Have half of your daily habits done before 1 in the afternoon.',f:function(d){var n=((state.history||{})[d]||{}).dailiesTotal||0;return n>0&&hActs(d).filter(function(e){return e.k==='habit'&&hHour(e)<13;}).length>=Math.max(2,Math.ceil(n/2));}},
  hydra:{q:'The forest does not scroll. In the evening, it listens.',h:'Tell it something. On paper, or something like it.',a:'Write in your journal after 7 in the evening.',f:function(d){return hJour(d).some(function(e){return hHour({t:e.t,d:d})>=19;});}},
  golem:{q:'No key opens this door. It opens for people who said they would come.',h:'Look at your calendar.',a:'Plan an event and tick it off that day.',f:function(d){return hActs(d).some(function(e){return e.k==='event';});}},
  wraith:{q:'Three blades, one day. Body, mind, spirit.',h:'One of each, before the day is over.',a:'Do something for Body, Mind and Spirit on the same day.',f:function(d){var o=hSkills(hActs(d));return !!(o.body&&o.mind&&o.spirit);}},
  critic:{q:'He goes quiet when you talk longer than he does.',h:'Write to yourself. More than one line.',a:'Write at least 40 words in your journal.',f:function(d){return hJour(d).reduce(function(n,e){return n+(String(e.text||'').match(/\S+/g)||[]).length;},0)>=40;}},
  behemoth:{q:'The mountain is asleep before the moon is up. Are you done yet?',h:'Everything finished, and early enough to rest.',a:'Finish all your daily habits before 8 in the evening.',f:function(d){return hPerf(d)&&!hActs(d).some(function(e){return e.k==='habit'&&hHour(e)>=20;});}},
  sunk:{q:'The ship is not heavy. It is what you never put down.',h:'You wrote it on a list once.',a:'Finish a task or a quest from your list.',f:function(d){return hActs(d).some(function(e){return e.k==='task'||e.k==='quest';});}},
  oldself:{q:'Five stars in one sky, and the night begins to bend.',h:'You have five skills.',a:'Grow four of your five skills on the same day.',f:function(d){return Object.keys(hSkills(hActs(d))).length>=4;}}};
/* [name, skill, [daily habit, days, minutes], deed, ... three times] */
var HPATH={
  snooze:['The Dawn Road','body',[['Get up at my set time',4,0,'Watch one sunrise, from start to end'],['No phone in the first 30 minutes',4,0,'Write down your perfect morning'],['Live my perfect morning',3,0,'Before 8 in the morning, do something you always wanted to do']]],
  drake:['The Dragon\u2019s Debt','craft',[['Do the hardest thing first',4,0,'Finish what you have avoided the longest'],['Work 45 minutes without a break',4,45,'Clear your whole inbox, or that one pile'],['Finish one thing before noon',3,0,'Finish a project, from start to end']]],
  hydra:['The Silent Library','mind',[['Read for 25 minutes',5,25,'Finish a book'],['Read tonight instead of scrolling',4,25,'Finish a second book'],['Live by one idea from my book',3,0,'Tell someone what you learned']]],
  golem:['Past the Doorstep','spirit',[['Really talk to someone',4,0,'Go somewhere you have never been'],['Say yes to something small',4,0,'Do one thing you are a little afraid of'],['Do something kind for someone',3,0,'Bring people together for an evening']]],
  wraith:['The Way of the Ronin','body',[['Train or walk for 20 minutes',4,20,'Do a fitness test and write down the result'],['Train or stretch for 20 minutes',4,20,'Beat your own best on one exercise'],['Move before anything else',3,10,'Do the fitness test again, and beat it']]],
  critic:['Letters Home','spirit',[['Write five lines about today',4,0,'Write a letter to who you were five years ago'],['Write down three good things',4,0,'Tell someone what they mean to you'],['Answer one harsh thought kindly',3,0,'Write a letter to who you will be next year']]],
  behemoth:['The Quiet Mountain','body',[['In bed on time',4,0,'Make your bedroom dark, quiet and phone-free'],['No screens in the last hour',4,0,'Take one whole day off'],['Sit quietly for 10 minutes',3,10,'Spend half a day outside without a plan']]],
  sunk:['Cut the Anchor','craft',[['Let go of 5 things I do not use',4,0,'Clear out a whole closet or room'],['Write down what I spend',4,0,'Stop one thing that costs money for nothing'],['10 minutes on one loose end',3,10,'Let go of something you kept far too long']]],
  oldself:['The Last Orbit','spirit',[['Move for 20 minutes',4,20,'Beat your own best on one exercise'],['Read for 25 minutes',4,25,'Finish a book'],['Write five lines about today',3,0,'Write down how far you have come']]]};

/* ---------- where he stands ---------- */
function hOk(c){return !!(c&&SETS.get(c.s)&&HWAYS.indexOf(c.w)>=0&&/^\d{4}-\d\d-\d\d$/.test(c.st||''));}
function hSt(){var s=setSt();['a','pk'].forEach(function(k){if(!s[k])return;s[k]=(Array.isArray(s[k])?s[k]:[]).filter(hOk);});return s;}
function hRuns(){return hSt().a||[];}
function hSlot(id,w){var d=SETS.get(id),k;if(w==='hunt')return d.crown;for(k in d.w)if(d.w[k]===w)return k;return '';}
function hWay(id,sl){var d=SETS.get(id);return sl===d.crown?'hunt':d.w[sl];}
function hOwn(id,w){return !!SETS.have(id,setRefs())[hSlot(id,w)];}
function hRun(id,w){return hRuns().filter(function(c){return c.s===id&&c.w===w;})[0]||null;}
function hDays(from,to,f){var n=0,d=from,i=0;for(;d<=to&&i<400;d=FEAT.addDays(d,1),i++)if(f(d))n++;return n;}
/* the best seven days in a row of the last two weeks, and never nothing */
function hShadow(){var t=today(),best=null,i,k,l,s;for(i=1;i<=8;i++){l=[];s=0;for(k=6;k>=0;k--){var h=(state.history||{})[FEAT.addDays(t,-i-k)],n=h?h.dailiesDone|0:0;l.push(n);s+=n;}if(!best||s>best.s)best={s:s,l:l};}
  if(best.s<7)best={s:7,l:[1,1,1,1,1,1,1]};return best;}
/* round r of a duel: his ticks, the Shadow's up to the same day, won */
function hRound(c,r){var a=FEAT.addDays(c.st,r*7),t=today(),i,me=0,sh=0,pf=0,d,h,over=FEAT.addDays(a,6)<t;for(i=0;i<7;i++){d=FEAT.addDays(a,i);if(d>t)break;h=(state.history||{})[d];me+=h?h.dailiesDone|0:0;sh+=c.days[i]|0;if(hPerf(d))pf++;}
  return {me:me,sh:sh,left:over?0:7-i,day:i,over:over,won:me>c.base||pf>=6};} /* six perfect days beat any Shadow: more than everything is not possible */
function hNow(c){var t=today(),b=c.b|0,n,k,r,st;
  if(c.w==='grow'){n=b+hDays(c.st,t,hPerf);return {n:Math.min(HGROW,n),of:HGROW,ok:n>=HGROW};}
  if(c.w==='riddle'){n=b+hDays(c.st,t,HRIDDLE[c.s].f);return {n:Math.min(HRID,n),of:HRID,ok:n>=HRID};}
  if(c.w==='duel'){n=b;for(k=0;k<60;k++){r=hRound(c,k);if(!r.over)break;if(r.won)n++;if(n>=HWIN)break;}return {n:Math.min(HWIN,n),of:HWIN,ok:n>=HWIN,r:r};}
  st=HPATH[c.s][2];if(c.i>=3)return {n:3,of:3,ok:true,i:3};n=b+hPathDays(c);return {n:c.i,of:3,ok:false,i:c.i,d:Math.min(st[c.i][1],n),dof:st[c.i][1],deed:n>=st[c.i][1]};}
function hPathId(id){return 'sq_'+id;}
function hPathDays(c){var o={},k='q'+hPathId(c.s);(state.activity||[]).forEach(function(e){if(e.key===k&&e.d>=c.st)o[e.d]=1;});return Object.keys(o).length;}
/* one number for the bar */
function hPct(c){var x=hNow(c);if(x.ok)return 100;if(c.w==='path')return Math.round((x.i+(x.d/x.dof)*.8)/3*100);if(c.w==='duel')return Math.round((x.n+(x.r.won?1:Math.min(.95,x.r.me/(c.base+1))))/HWIN*100);return Math.round(x.n/x.of*100);}

/* ---------- starting, putting aside, winning ---------- */
function hStart(id,w){if(!setsOpen()||!setOpened(id)||HWAYS.indexOf(w)<0||hOwn(id,w)||hRun(id,w))return;var s=hSt(),t=today(),c,sh;s.a=s.a||[];s.pk=s.pk||[];
  if(s.a.length>=HMAX){toast('You have two adventures running. Finish one, or put one aside.');return;}
  c=s.pk.filter(function(x){return x.s===id&&x.w===w;})[0];
  if(c){s.pk=s.pk.filter(function(x){return x!==c;});c.st=c.off===t?FEAT.addDays(t,1):t;delete c.off;}else c={s:id,w:w,st:t,b:0};
  if(w==='duel'){sh=hShadow();if(!(c.base>0)){c.base=sh.s;c.days=sh.l;}}
  if(w==='path')c.i=c.i|0;
  s.a.push(c);hSync();commit();toast(w==='path'?'Your first step is on Home.':w==='duel'?'Your Shadow is awake. Seven days, starting now.':w==='riddle'?'Listen closely.':'It is with you now.');}
function hStop(id,w){var s=hSt(),c=hRun(id,w),x;if(!c)return;x=hNow(c);if(w==='path')c.b=x.i>2?0:x.d;else c.b=x.n;c.off=today();s.a=s.a.filter(function(y){return y!==c;});s.pk=(s.pk||[]).concat([c]);ui.hAsk='';hSync();commit();toast('Put aside. It remembers how far you were.');}
function hDeed(id){var c=hRun(id,'path'),x;if(!c)return;x=hNow(c);if(!x.deed)return;c.i++;c.b=0;c.st=FEAT.addDays(today(),1);ui.hAsk='';hSync();if(typeof jBuzz==='function')jBuzz([18,50,34]);commit();toast(c.i>=3?'The end of the path. Your piece is waiting.':'Well done. The next step opens tomorrow.',true);}
function hClaim(id,w){var s=hSt(),c=hRun(id,w),r;if(!c||!hNow(c).ok)return;r=setGive(id,hSlot(id,w));s.a=s.a.filter(function(x){return x!==c;});hSync();if(r)ui.modal={type:'loot',kind:'quest',ids:[itemId(r)],title:HNAME[w],note:SETS.get(id).name+' set '+setN(id)+' of 6',juiced:true};if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}
/* runs inside commit(): the habit of a path is on Home while it runs, and a finished adventure says so once */
function hSync(){if(!state||!state.sets||!Array.isArray(state.sets.a))return;var s=hSt(),t=today();s.a=s.a.filter(function(c){return !hOwn(c.s,c.w);});
  s.a.forEach(function(c){if(c.w!=='path')return;var q=byId(hPathId(c.s)),x=HPATH[c.s][2][c.i],fresh=c.st<=t;
    if(!x||hNow(c).deed||!fresh){if(q&&!isDone(q))state.quests=state.quests.filter(function(y){return y!==q;});return;}
    if(q&&q.sqi!==c.i&&!isDone(q)){state.quests=state.quests.filter(function(y){return y!==q;});q=null;}
    if(!q){q=mk('daily',x[0],HPATH[c.s][1],x[2]>10?2:1);q.id=hPathId(c.s);q.sq=c.s;q.sqi=c.i;q.fz=[];q.req=[];q.anchor='';if(x[2])q.tmin=x[2];state.quests.push(q);}});
  state.quests=state.quests.filter(function(q){return !q.sq||isDone(q)||s.a.some(function(c){return c.w==='path'&&c.s===q.sq;});});
  s.a.forEach(function(c){var x=hNow(c),k=x.ok?'ok':x.deed?'d'+x.i:'';if(k&&c.rd!==k){c.rd=k;setTimeout(function(){if(!ui.modal)toast(x.ok?hItem(c).name+' is ready for you.':'Now the real test: '+HPATH[c.s][2][c.i][3]+'.',true);},1100);}else if(!k)delete c.rd;});}
function hItem(c){return setItem(c.s,hSlot(c.s,c.w));}
function hReady(){return hRuns().some(function(c){var x=hNow(c);return x.ok||x.deed;});}

/* ---------- on the screen ---------- */
function hRidText(c){var R=HRIDDLE[c.s],n=hNow(c).n,d=daysApart(c.st,today());return '<q>'+esc(R.q)+'</q>'+(n>0?'<small class="ok">You found it. '+esc(R.a)+'</small>':d>=6?'<small>'+esc(R.a)+'</small>':d>=3?'<small>'+esc(R.h)+'</small>':'');}
function hDots(n,of){var h='',i;for(i=0;i<of;i++)h+='<i'+(i<n?' class="on"':'')+'></i>';return '<span class="hu-d" role="img" aria-label="'+n+' of '+of+'">'+h+'</span>';}
function hBody(c){var x=hNow(c),P,h,r;
  if(x.ok)return '';
  if(c.w==='grow')return '<p>'+(x.n?'It is waking up. ':'It sleeps. ')+(hPerf(today())?'Today was perfect, and it felt that.':'Finish all your daily habits today and it wakes a little more.')+'</p>'+hDots(x.n,x.of);
  if(c.w==='riddle')return hRidText(c)+hDots(x.n,x.of);
  if(c.w==='duel'){r=x.r;if(r.day<1)return '<p>He starts tomorrow.</p>';var m=Math.max(c.base+1,r.me,1);
    return '<div class="hu-v"><span>You</span><b class="bar"><i style="width:'+Math.round(r.me/m*100)+'%"></i></b><em class="num">'+r.me+'</em><span>Shadow</span><b class="bar sh"><i style="width:'+Math.round(r.sh/m*100)+'%"></i><u style="left:'+Math.round(c.base/m*100)+'%"></u></b><em class="num">'+r.sh+'</em></div><p>'+(r.won?'This week is yours.':'Your best week was '+c.base+' habits. Do one more than that.')+' '+(r.left?r.left+(r.left===1?' day':' days')+' left.':'Last day.')+'</p>'+hDots(x.n,x.of);}
  P=HPATH[c.s][2][x.i];return '<p class="hu-s"><b>Step '+(x.i+1)+' of 3</b> '+(c.st>today()?'Opens tomorrow: '+esc(P[0])+'.':x.deed?'':esc(P[0])+', '+P[1]+' days.')+'</p>'+(x.deed?'':hDots(x.d,x.dof))+'<p class="hu-t'+(x.deed?' on':'')+'">'+ic(x.deed?'flag':'lock')+'<span>'+esc(P[3])+'</span></p>'+
     (x.deed?(ui.hAsk==='d'+c.s?'<div class="hu-b"><button class="btn pri" data-act="h-deed" data-id="'+c.s+'">Yes, really done</button><button class="btn" data-act="h-ask" data-id="">Not yet</button></div>':'<button class="btn pri full" data-act="h-ask" data-id="d'+c.s+'">I did it</button>'):'');}
/* what a way is, before it starts */
function hPitch(id,w){return w==='grow'?'It is grey and cold. Carry it with you: every perfect day brings some of it back.':w==='duel'?'Your own best week comes to life as a rival. Beat him twice and he hands it over.':w==='riddle'?'One hint. No explanation. It glows when you get it right.':HPATH[id][0]+'. Three steps, and each one ends with something real.';}
/* the piece itself: grey, and lit from below as far as he is */
function hPic(id,w,p){var g=gearPic(setItem(id,hSlot(id,w)));return '<span class="hu-p'+(p>=100?' ok':'')+'" style="--p:'+p+'%"><span class="g">'+g+'</span><span class="l">'+g+'</span></span>';}
function hCard(id,w,name){var d=SETS.get(id),c=hRun(id,w),k=id+':'+w,p=c?hPct(c):0,ok=c&&hNow(c).ok,it=setItem(id,hSlot(id,w)),wait=(hSt().pk||[]).some(function(x){return x.s===id&&x.w===w;}),full=!c&&hRuns().length>=HMAX;
  return '<div class="hu'+(c?' run':'')+(ok?' ok':'')+'" style="--sc:'+d.color+'"><div class="hu-h">'+hPic(id,w,p)+'<div><small>'+(name?esc(d.name)+' \u00b7 ':'')+HNAME[w]+'</small><b>'+esc(it.name)+'</b></div>'+(c&&!ok?'<button class="hu-x" data-act="h-ask" data-id="x'+k+'" aria-label="Put aside">'+ic('dots')+'</button>':'')+'</div>'+
    (c?ui.hAsk==='x'+k?'<p>Put it aside? You keep how far you are.</p><div class="hu-b"><button class="btn" data-act="h-stop" data-id="'+k+'">Put aside</button><button class="btn" data-act="h-ask" data-id="">Keep going</button></div>':ok?'<button class="btn pri full" data-act="h-claim" data-id="'+k+'">'+(w==='grow'?'It is awake. Take it':w==='duel'?'He gives up. Take it':'Take it')+'</button>':hBody(c)
      :'<p>'+esc(hPitch(id,w))+'</p>'+(full?'<small class="hu-n">Two at a time. Finish one or put one aside first.</small>':'<button class="btn full" data-act="h-go" data-id="'+k+'">'+(wait?'Pick it up again':'Start')+'</button>'))+'</div>';}
/* the missing pieces in the window of a set, what runs first */
function hList(id){var d=SETS.get(id),z=SETS.index(id),b=BOSS.BOSSES[z],f=setFloors(id),have=SETS.have(id,setRefs()),h='',plain=function(w,t,btn){var it=setItem(id,hSlot(id,w));return '<div class="hu" style="--sc:'+d.color+'"><div class="hu-h">'+hPic(id,w,0)+'<div><small>'+HNAME[w]+'</small><b>'+esc(it.name)+'</b><p>'+t+'</p></div>'+(btn||'')+'</div></div>';};
  HWAYS.filter(function(w){return !have[hSlot(id,w)];}).sort(function(a,b){return !!hRun(id,b)-!!hRun(id,a);}).forEach(function(w){h+=hCard(id,w);});
  if(!have[hSlot(id,'find')])h+=plain('find','It lies in a daily, weekly or monthly chest somewhere.')+(unlocked('forge')?'<button class="btn'+(state.shards>=HBUY?' pri':'')+' full hu-buy"'+(state.shards>=HBUY?'':' disabled')+' data-act="'+(ui.hAsk==='f'+id?'h-buy':'h-ask')+'" data-id="'+(ui.hAsk==='f'+id?'':'f')+id+'">'+(ui.hAsk==='f'+id?'Yes, use them':'Or forge it')+' <span class="num">'+(state.shards>=HBUY?HBUY:state.shards+'/'+HBUY)+'</span>'+gemSvg(0,16)+'</button>':'');
  if(!have[d.crown])h=plain('hunt','Beat '+esc(b1(b.name))+' on floor '+f[f.length-1]+'.',bUnlocked(z)?'<button class="btn sm" data-act="enter" data-id="'+z+'">Go</button>':'')+h;
  return h?'<div class="hus">'+h+'</div>':'';}
/* Quests page: what runs now, or a push to start */
function setHunts(){if(!setsOpen())return '';var l=hRuns(),t=setNextId(),d=t&&SETS.get(t),n;if(!l.length&&!d)return '';n=l.length<HMAX&&d;
  return '<section class="shq"><div class="cap">Set adventures</div>'+l.map(function(c){return hCard(c.s,c.w,true);}).join('')+(n?'<button class="card shq-c shq-o" style="--sc:'+d.color+'" data-act="set-open" data-id="'+t+'">'+setImg(t)+'<span><b>'+(l.length?'You can run one more':'Pick your next adventure')+'</b><small>'+esc(d.name)+', '+setN(t)+' of 6</small>'+setPips(setN(t))+'</span>'+ic('chev')+'</button>':'')+'</section>';}
/* the set closest to full that still has an adventure to start */
function setNextId(){return SETS.LIST.map(function(d){return d.id;}).filter(function(id){return setOpened(id)&&HWAYS.some(function(w){return !hOwn(id,w)&&!hRun(id,w);});}).sort(function(a,b){return setN(b)-setN(a)||SETS.index(b)-SETS.index(a);})[0]||'';}

/* ---------- shards ----------
   One kind of shard for everything. In: tasks, events, chests, the shop, and gear he breaks (a Legendary is worth five Ultras).
   Out: levels, upgrades, Prestige, and the hidden piece of a set (HBUY).
   The rules behind it: one price at every level, never a chance to fail, never above his own level, and what went into a piece mostly comes back
   (REFUND) when he breaks it, so putting shards into gear he may replace is never a mistake. r.inv = shards in it. */
var BRK={common:1,uncommon:2,rare:4,ultra:10,legendary:50},LUPN=5,LUPC=50,LUPC0=25,HBUY=250,REFUND=.8;
function brkOk(r){return !!(r&&!r.mythic&&!r.fav&&!r.set&&BRK[r.rarity]);}
function brkVal(r){return BRK[r.rarity]+Math.floor((r.inv|0)*REFUND);}
function brkSum(l){return l.reduce(function(n,r){return n+(brkOk(r)?brkVal(r):0);},0);}
function brkDo(l){l=l.filter(brkOk);var n=brkSum(l);if(!l.length)return;state.inventory=state.inventory.filter(function(x){return l.indexOf(x)<0;});state.shards+=n;ui.junk=false;ui.hAsk='';sheetShut();toast('+'+n+(n===1?' shard':' shards'));commit();}
function brkOne(id){var i=findBag(id);if(i>=0)brkDo([state.inventory[i]]);}
function brkBtn(r,id){if(!brkOk(r)||!unlocked('forge'))return '';var ask=BRK[r.rarity]>=10,on=ui.hAsk==='b'+id;return '<button class="btn'+(on?' dng':'')+'" data-act="'+(on||!ask?'brk':'h-ask')+'" data-id="'+(on||!ask?'':'b')+esc(id)+'">'+(on?'Really?':'Break <span class="num">+'+brkVal(r)+'</span>'+gemSvg(0,15))+'</button>';}
function meltLv(r){var it=resolveItem(r,lvl());return it?it.ilvl|0:0;}
/* a mythic below the last boss's power stays below it: the last step is Prestige */
function upCap(r){return Math.min(lvl(),r.mythic&&MYTHIC.canPrestige(r)?MYTHIC.capIl()-1:149);}
function lupC(r){return r.mythic||r.rarity==='legendary'?LUPC:LUPC0;}
function lupTo(r){var lv=meltLv(r);return Math.max(lv,Math.min(upCap(r),lv+LUPN));}
function lup(id){var r=upRef(id),c,to,lv,f,k,s;if(!r||!unlocked('forge'))return;c=lupC(r);lv=meltLv(r);to=lupTo(r);if(to<=lv)return;if(state.shards<c){toast('You need '+c+' shards.');return;}
  state.shards-=c;r.inv=(r.inv|0)+c;if(r.mythic)r.il=to;
  else{f=LOOT.levelFactor(to)/LOOT.levelFactor(lv);s={};for(k in r.stats)s[k]=k==='atk'||k==='def'||k==='hp'?Math.round(r.stats[k]*f):k==='spd'?Math.min(.4,Math.round(r.stats[k]*f*100)/100):Math.round(r.stats[k]*f*10)/10;r.stats=s;r.perks=(r.perks||[]).map(function(p){var q={},z;for(z in p)q[z]=p[z];q.value=p.value*f;return q;});r.ilvl=to;}
  if(typeof jBuzz==='function')jBuzz([20,40,60]);commit();toast('Level '+to+'!',true);}
function meltHtml(r,id){if(!unlocked('forge'))return '';var c=lupC(r),lv=meltLv(r),to=lupTo(r),have=state.shards;
  return '<div class="hu-m"><span><b>Level '+lv+(to>lv?' \u2192 '+to:'')+'</b><small>'+(to>lv?'You have '+fmtN(have)+(have===1?' shard':' shards'):lv>=lvl()?'As high as you are':'Prestige takes it further')+'</small></span>'+(to>lv?'<button class="btn'+(have>=c?' pri':'')+'" data-act="lup" data-id="'+esc(id)+'">Level up <span class="num">'+c+'</span>'+gemSvg(0,16)+'</button>':'')+'</div>';}
function hBuy(id){var r;if(!setsOpen()||!setOpened(id)||hOwn(id,'find')||state.shards<HBUY)return;state.shards-=HBUY;ui.hAsk='';r=setGive(id,hSlot(id,'find'));if(r)ui.modal={type:'loot',kind:'quest',ids:[itemId(r)],title:'Forged',note:SETS.get(id).name+' set '+setN(id)+' of 6',juiced:true};if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}

document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act,k=String(b.dataset.id||'').split(':');
  if(a==='h-go')hStart(k[0],k[1]);else if(a==='h-stop')hStop(k[0],k[1]);else if(a==='h-claim')hClaim(k[0],k[1]);else if(a==='h-deed')hDeed(k[0]);
  else if(a==='h-ask'){ui.hAsk=b.dataset.id;render();}else if(a==='lup')lup(b.dataset.id);else if(a==='brk')brkOne(b.dataset.id);else if(a==='h-buy')hBuy(k[0]);
  else if(a==='brk-junk'){if(ui.junk===2)brkDo(junkList());else{ui.junk=2;render();}}});
