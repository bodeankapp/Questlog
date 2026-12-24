/* Herobit: the Quests page. Up to ADV_MAX big quests side by side, each a journey of 2 weeks to 6 months with chapters, built from questbook.js.
   The app fills the week with small steps. A step is a normal daily habit object in state.quests with aq (id of the journey), so XP, streak, sync,
   reminders and widgets work by themselves; which weekday it is due comes from the plan below. Missed steps move on, and the plan gets lighter when a
   week was too full: nothing is ever taken away. advSync() runs inside sfzProcess(), so on every start and after every change.
   state.adv: cur the running journey you look at, more the others that run too, done finished ones, shelf paused ones, next saved for later, tip the small suggestion of now, title the title he wears.
   cur: ch chapters {n name, s [[step, minutes]], need, wk weeks}, ci current chapter, plan this week's steps {d day, a which step, o first day, x skipped},
   log done steps [day, step, chapter], box chapters whose chest is still closed, last the title of the very last step,
   fin 1 = all done, the reward waits. */
'use strict';
var ADV_AREA={body:'dawn',mind:'stars',craft:'forge',career:'hall',spirit:'whisperwood'},ADV_TIP=[5,7],ADV_TIP_TTL=3;
var ADV_MAX=3,ADV_BGS=['dawn','stars','forge','hall','whisperwood','ocean','frostspire','valley','crystal','aurora','blossom','ember'];
CHEST_GOLD.quest=[30,90,0.045];
ICONS.rest='M20 14.500A8 8 0 019.500 4 8 8 0 1020 14.500z';ICONS.flag='M6 21V4M6 5h11l-2.500 3.500L17 12H6';ICONS.dots='M5 12h.01M12 12h.01M19 12h.01';
function qbById(id){return QUESTBOOK.filter(function(b){return b.id===id;})[0]||null;}
function adv(){if(!state.adv||typeof state.adv!=='object'||Array.isArray(state.adv))state.adv={};var a=state.adv;['done','shelf','more'].forEach(function(k){if(!Array.isArray(a[k]))a[k]=[];});return a;}
/* everything that runs now, the one you look at first */
function advRuns(){var a=state&&state.adv;return a&&typeof a==='object'?(a.cur?[a.cur]:[]).concat(Array.isArray(a.more)?a.more:[]):[];}
function advFront(id){var a=adv(),c=a.more.filter(function(x){return x.id===id;})[0];if(!c)return;var i=a.more.indexOf(c);if(a.cur)a.more[i]=a.cur;else a.more.splice(i,1);a.cur=c;ui.advMenu=ui.advAsk=false;}
function advDrop(a){a.cur=a.more.shift();if(!a.cur)delete a.cur;}
function advCurOk(c){return !!(c&&typeof c==='object'&&c.id&&c.t&&Array.isArray(c.ch)&&c.ch.length&&c.ch.every(function(h){return h&&Array.isArray(h.s)&&h.s.length&&h.need>=1;})&&/^\d{4}-\d\d-\d\d$/.test(c.st||''));}
/* called from normalize(): a damaged journey may never stop the app; the rest of the save stays as it is */
function advNorm(s){var a=s.adv;if(a===undefined)return;if(!a||typeof a!=='object'||Array.isArray(a)){delete s.adv;return;}
  ['done','shelf','more'].forEach(function(k){a[k]=(Array.isArray(a[k])?a[k]:[]).filter(function(x){return k==='done'?x&&x.id&&x.t:advCurOk(x);});});
  if(a.cur&&!advCurOk(a.cur))delete a.cur;if(!a.cur&&a.more.length)a.cur=a.more.shift();
  [a.cur].concat(a.more,a.shelf).forEach(function(c){if(!c)return;['plan','log','box','park'].forEach(function(k){if(!Array.isArray(c[k]))c[k]=[];});c.ci=Math.max(0,Math.min(c.ch.length-1,c.ci|0));c.dpw=Math.max(1,Math.min(7,c.dpw|0||3));if(!STATS.some(function(x){return x[0]===c.a;}))c.a='mind';if(c.sk)c.sk=advSk(c);});
  s.quests=s.quests.filter(function(q){return !q.aq||q.aend||[a.cur].concat(a.more).some(function(c){return c&&c.id===q.aq;});});}

/* ---------- building a journey ---------- */
function advChN(w){return w<=2?1:w<=4?2:w<=6?3:w<=8?4:w<=12?5:w<=16?6:8;}
function advLen(w){return w===8?'2 months':w===12?'3 months':w===16?'4 months':w===26?'6 months':w+' weeks';}
function advChapters(stages,w,dpw,hard){var n=advChN(w),S=stages.length,seen={},out=[],i,ix,st,wk,left=w,nm;
  for(i=0;i<n;i++){ix=n===1?0:hard&&n<S-1?i:n===2?i*Math.ceil((S-1)/2):Math.round(i*(S-1)/(n-1));st=stages[ix];seen[ix]=(seen[ix]||0)+1;nm=st[0]+(seen[ix]>1?' '+['','','II','III'][seen[ix]]:'');wk=Math.round(left/(n-i));left-=wk;
    out.push({n:nm,s:st.slice(1).map(function(x){return [x[0],x[1]|0];}),need:Math.max(1,wk*dpw),wk:wk});}
  if(n===1&&S>1&&!hard){out[0].s=[stages[0][1],stages[Math.min(1,S-1)][1]].map(function(x){return [x[0],x[1]|0];});if(out[0].s[0][0]===out[0].s[1][0])out[0].s.pop();}
  return out;}
function advOwnStages(a,t){return QB_OWN[a].map(function(st){return st.map(function(x,i){return i?[x[0].replace('%t',t).slice(0,80),x[1]]:x;});});}
/* reading: how long it takes depends on the book. About 1.5 minutes a page, never more than ADV_PMAX pages at a time. b.pg = how many books */
var ADV_PMIN=1.5,ADV_PMAX=22,ADV_PW=[2,3,4,6,8,12,16,26];
function advPps(n,w,d){return Math.max(1,Math.ceil(n/(w*d)));}
function advPMin(p){return Math.max(5,Math.ceil(p*ADV_PMIN/5)*5);}
function advPWeeks(n,d){var l=ADV_PW.filter(function(w){var p=advPps(n,w,d);return p<=ADV_PMAX&&p>=4;});return l.length?l:[n>200?26:2];}
/* the calm choice: about a quarter of an hour at a time */
function advPBest(n,d){var l=advPWeeks(n,d);return l.filter(function(w){return advPps(n,w,d)<=14;})[0]||l[l.length-1];}
function advPages(b,m){return Math.max(20,Math.min(3000,m.p|0||250))*(b.pg||1);}
/* the skills a quest grows: 1 to 3, the first one leads (it picks the kind of road and the picture) */
var SK_MAX=3;
function advSk(c){var l=[c.a];(Array.isArray(c.sk)?c.sk:[]).forEach(function(s){if(l.indexOf(s)<0&&l.length<SK_MAX&&STATS.some(function(x){return x[0]===s;}))l.push(s);});return l;}
function advBuild(m){var b=qbById(m.bp),t=(b?b.t:String(m.t||'').trim()).slice(0,60),ch=advChapters(b?b.s:advOwnStages(m.a,t||'Your goal'),m.w,m.d,b&&b.hard),p;
  if(b&&b.pg){p=advPps(advPages(b,m),m.w,m.d);ch.forEach(function(h){h.s=h.s.slice(0,1).map(function(s){return [s[0]+', '+p+' pages',advPMin(p)];});});}return ch;}
function advSum(ch,d){var n=0,m=0;ch.forEach(function(h){n+=h.need;m+=h.need*h.s.reduce(function(s,x){return s+x[1];},0)/h.s.length;});return {n:n,h:m/60,wk:m/Math.max(1,n)*d};}
function advHrs(h){return h<1?Math.round(h*60/5)*5+' minutes':h<9.5?String(Math.round(h*2)/2).replace('.5','\u00bd').replace(/^0/,'')+(h<1.25?' hour':' hours'):Math.round(h)+' hours';}
/* m: what the sheet or the one-tap button chose */
function advAccept(m){var a=adv(),b=qbById(m.bp),t=(b?b.t:String(m.t||'').trim()).slice(0,60),area=b?b.a:m.a;if(!t)return;if(a.pass&&b)delete a.pass[b.id];if(advRuns().length>=ADV_MAX){toast('You have '+ADV_MAX+' quests running. Pause one first.');return;}
  var ch=advBuild(m),c={id:'v'+rid(),bp:b?b.id:'',t:t,a:area,bg:b?b.bg:ADV_BGS.indexOf(m.bg)>=0?m.bg:ADV_AREA[area],win:b?b.win:'',last:b?b.fin:'',fin:0,hard:b&&b.hard?1:0,st:today(),w:m.w,dpw:m.d,ch:ch,ci:0,plan:[],log:[],box:[],park:[],wk:'',ease:0};
  if(m.ed)Object.keys(m.ed).forEach(function(k){var p=k.split('.'),h=ch[+p[0]],v=String(m.ed[k]).trim().slice(0,80);if(h&&h.s[+p[1]]&&v)h.s[+p[1]][0]=v;});
  if(!c.win)c.win=advOwnWin(area);if(!b)c.sk=advSk(m);if(b&&b.pg)c.pg={n:advPages(b,m),p:advPps(advPages(b,m),m.w,m.d),from:0,at:0};
  if(a.cur)a.more.unshift(a.cur);a.cur=c;ui.advAdd=0;ui.advMenu=ui.advAsk=false;if(a.next===c.bp)delete a.next;delete a.tip;delete a.keep;delete a.gift;a.tipAt=today();advWeek(c,true);advObjs(c);
  ui.modal=null;ui.qtab='quest';ui.advNew=1;window.scrollTo(0,0);commit();toast('Quest accepted! Your first step is on Home today.');}
function advOwnWin(a){return {body:'The Unstoppable',mind:'The Curious',craft:'The Self-Made',career:'The Climber',spirit:'The Kindled'}[a];}

/* ---------- the week ---------- */
function advLoad(c,d){var n=0,wd=FEAT.parseKey(d).getDay(),m=0;state.quests.forEach(function(q){if(q.kind==='daily'&&!q.aq&&restricted(q)&&FEAT.onDay(q,d))n++;});
  advRuns().forEach(function(o){if(o.id!==c.id&&o.plan.some(function(p){return p.d===d&&!p.x&&!advIsDone(o,p);}))n+=1.5;}); /* two quests like different days */
  evsOn(d).forEach(function(e){m+=30+(e.mins||30);});return n+Math.min(4,m/60)-((c.wds||[]).indexOf(wd)>=0?0.7:0);} /* the same days as last week are easier to remember */
/* n days out of the free ones: quiet days first, well spread, and for training a rest day in between when that fits */
function advPick(c,n,free,taken,must){var best=null,bs=1e9,N=free.length,i,k,set,all,sc,load=free.map(function(d){return advLoad(c,d);}),lastD=c.log.length?c.log[c.log.length-1][0]:'';n=Math.min(n,N);
  for(i=0;i<(1<<N);i++){set=[];sc=0;for(k=0;k<N;k++)if(i&(1<<k)){set.push(free[k]);sc+=load[k];}if(set.length!==n||must&&set.indexOf(must)<0)continue;
    all=set.concat(taken);if(lastD&&all.indexOf(lastD)<0)all.push(lastD);all.sort();for(k=1;k<all.length;k++){var g=daysApart(all[k-1],all[k]);if(g<=1)sc+=c.hard?6:0.9;else if(g===2)sc+=0.25;}
    if(sc<bs-1e-9){bs=sc;best=set;}}
  return best||[];}
function advRate(c){return Math.max(1,c.dpw-(c.ease|0));}
function advDoneIn(c,i){return c.log.filter(function(l){return l[2]===i;}).length;}
function advTotal(c){return c.ch.reduce(function(s,h){return s+h.need;},0);}
function advDays(from,to){var o=[],d=from;while(d<=to&&o.length<8){o.push(d);d=FEAT.addDays(d,1);}return o;}
function advWeek(c,first){var t=today(),mon=monday(),end=FEAT.addDays(mon,6),free=advDays(t,end),had=c.log.filter(function(l){return l[0]>=mon;}).map(function(l){return l[0];}),n=advRate(c)-had.length,S=c.ch[c.ci].s.length;
  if(free.length<7)n=Math.min(n,Math.max(1,Math.round(advRate(c)*free.length/7)));if(had.indexOf(t)>=0)free.shift();
  c.wk=mon;c.plan=(c.fin||n<1?[]:advPick(c,n,free,had,first?t:null)).map(function(d,i){return {d:d,a:(i+c.log.length)%S};});c.wds=c.plan.map(function(p){return FEAT.parseKey(p.d).getDay();});}
function advIsDone(c,p){return c.log.some(function(l){return l[0]===p.d&&l[1]===p.a;});}
function advOpenPlan(c){return c.plan.filter(function(p){return !p.x&&!advIsDone(c,p);}).sort(function(a,b){return a.d<b.d?-1:1;});}
/* a step finds a new day later this week, or rests */
function advMove(c,p,from){var end=FEAT.addDays(c.wk,6),busy=c.plan.filter(function(x){return x!==p&&!x.x;}).map(function(x){return x.d;}),free=from>end?[]:advDays(from,end).filter(function(d){return busy.indexOf(d)<0;}),
    d=null;if(c.hard){var calm=free.filter(function(x){return busy.indexOf(FEAT.addDays(x,1))<0&&busy.indexOf(FEAT.addDays(x,-1))<0;});if(calm.length)free=calm;}
  if(free.length)d=advPick(c,1,free,busy)[0];p.o=p.o||p.d;if(d){p.d=d;return d;}p.x=1;return null;}
/* a week is over: some missed steps are simply let go, and after a hard week the next one is lighter */
function advClose(c){var pl=c.plan.length,dn=c.plan.filter(function(p){return advIsDone(c,p);}).length,miss=pl-dn,h=c.ch[c.ci],base=h.wk*c.dpw;c.note='';
  if(miss>0&&dn>0&&!c.fin&&!c.pg){var give=Math.min(Math.ceil(miss/2),h.need-advDoneIn(c,c.ci)-1,Math.floor(base/4)-(h.off|0));if(give>0){h.need-=give;h.off=(h.off|0)+give;}}
  if(pl&&dn<pl/2){if(advRate(c)>Math.min(2,c.dpw)){c.ease=(c.ease|0)+1;c.note='A lighter week, to find your rhythm again.';}}else if(pl&&!miss&&c.ease)c.ease--;}
function advStepId(c,i){return c.id+'_'+i;}
/* the habit objects behind the steps. A step without a day this week waits in park, so its streak is kept */
function advObjs(c){var t=today(),s=c.ch[c.ci].s,open=advOpenPlan(c),left=c.ch[c.ci].need-advDoneIn(c,c.ci),k,last=c.ci===c.ch.length-1&&left===1&&open[0];
  for(k=0;k<4;k++){var id=advStepId(c,k),q=byId(id),ds=c.plan.filter(function(p){return p.a===k&&!p.x;}),pk=c.park.filter(function(x){return x.id===id;})[0],now=q&&q.lastDone===t;
    if(!ds.length&&!now){if(q){state.quests=state.quests.filter(function(x){return x.id!==id;});c.park=c.park.filter(function(x){return x.id!==id;}).concat([q]);}continue;}
    if(!q){if(!s[k])continue;q=pk||mk('daily',s[k][0],c.a,1);q.id=id;q.aq=c.id;q.fz=[];q.req=q.req||[];q.anchor='';state.quests.push(q);c.park=c.park.filter(function(x){return x.id!==id;});}
    if(s[k]&&!now){var nt=last&&last.a===k&&c.last||s[k][0];q.title=nt;q.stat=c.a;q.stats=advSk(c);q.effort=s[k][1]>10?2:1;if((q.tmin|0)!==s[k][1]){q.tmin=s[k][1];delete state.timers['q'+id];}}
    q.days=ds.map(function(p){return FEAT.parseKey(p.d).getDay();}).concat(now?[FEAT.parseKey(t).getDay()]:[]).filter(function(x,i,l){return l.indexOf(x)===i;}).sort();}}
/* app-state.js asks this for streaks and freezes: a step only counts as missed when its day in this week's plan is still open */
function advDue(q,dk){var c=advRuns().filter(function(x){return x.id===q.aq;})[0];return !!c&&c.plan.some(function(p){return p.d===dk&&!p.x&&advStepId(c,p.a)===q.id;});}

function advSync(){var a=state&&state.adv,t=today();if(!a||typeof a!=='object')return;
  if(state.quests.some(function(x){return x.aend&&x.aend<t;}))state.quests=state.quests.filter(function(x){return !(x.aend&&x.aend<t);});
  if(!a.cur&&Array.isArray(a.more)&&a.more.length)a.cur=a.more.shift();
  advRuns().forEach(advSync1);advTip(a);}
function advSync1(c){var t=today(),mon=monday(),i,q;
  /* ticks in and out */
  for(i=0;i<4;i++){q=byId(advStepId(c,i));if(!q)continue;
    if(q.lastDone&&q.lastDone>=c.st&&!c.log.some(function(l){return l[0]===q.lastDone&&l[1]===i;})){var p=c.plan.filter(function(x){return x.a===i&&x.o===q.lastDone;})[0];if(p&&!advIsDone(c,p)){p.d=q.lastDone;delete p.x;}if(!c.fin)c.log.push([q.lastDone,i,c.ci]);}
    if(q.lastDone!==t){var li=-1;c.log.forEach(function(l,k){if(l[0]===t&&l[1]===i)li=k;});if(li>=0){var was=c.log[li][2],ok=was===c.ci;
      if(c.fin||was<c.ci&&c.box.indexOf(was)>=0&&!advDoneIn(c,c.ci)){ok=true;c.fin=0;c.ci=was;c.box=c.box.filter(function(b){return b!==was;});if(c.was){c.plan=c.was;c.was=null;}}
      if(ok)c.log.splice(li,1);}}}
  /* a chapter is full */
  if(!c.fin&&advDoneIn(c,c.ci)>=c.ch[c.ci].need){c.was=JSON.parse(JSON.stringify(c.plan));
    if(c.ci===c.ch.length-1){c.fin=1;c.plan=c.plan.filter(function(p){return advIsDone(c,p);});setTimeout(function(){if(advRuns().some(function(x){return x.id===c.id&&x.fin;})&&!ui.modal)toast('Quest complete! Your reward is waiting.',true);},900);}
    else{c.box.push(c.ci);c.ci++;var S=c.ch[c.ci].s.length,k=0;c.plan.forEach(function(p){if(!advIsDone(c,p)&&!p.x)p.a=(k++)%S;});setTimeout(function(){toast('Chapter done! A chest is waiting for you.',true);},900);}}
  if(mon>c.wk){if(c.wk)advClose(c);advWeek(c);c.was=null;}
  c.plan.forEach(function(p){if(!p.x&&p.d<t&&!advIsDone(c,p))advMove(c,p,t);});
  advObjs(c);}

/* ---------- suggestions ---------- */
function advFit(b){var r=new RegExp(b.k,'i');return state.quests.filter(function(q){return CAD[q.kind]&&!q.aq&&r.test(q.title);})[0]||null;}
/* three quests: two that fit what he likes (road.js learns that from his habits, goals and finished quests), and one from another corner, his weakest skill first.
   A harder one (af) shows up once the one before it is finished, and then goes first. New ones every week, after a finish, and when he asks */
function advSug(n){var a=adv(),seed=monday()+'|'+(a.roll|0)+'|'+a.done.length,L=ROAD.likes(state,Date.now(),QUESTBOOK),low=STATS.map(function(s){return s[0];}).sort(function(x,y){return (state.stats[x]||0)-(state.stats[y]||0)||hashStr(seed+x)%7-hashStr(seed+y)%7;}),
    new_=lvl()<6,ds=a.done.map(function(d){return d.bp;}),out=[],pool=QUESTBOOK.filter(function(b){return (!b.af||ds.indexOf(b.af)>=0)&&ds.slice(-12).indexOf(b.id)<0&&!advRuns().some(function(c){return c.bp===b.id;})&&!a.shelf.some(function(s){return s.bp===b.id;});}),
    rnd=function(b){return hashStr(seed+b.id)%100/50-(new_&&b.dw>8?1.5:0)-.5*Math.min(3,(a.pass||{})[b.id]|0);},sc={},
    add=function(l,score,why){l=l.filter(function(b){return !out.some(function(o){return o.b===b;});}).sort(function(x,y){return score(y)-score(x);});if(l[0])out.push({b:l[0],why:why(l[0])});},
    fit=function(b){return (sc[b.id]=sc[b.id]||ROAD.fit(b,L));},like=function(b){return fit(b).s*3+(b.af?1.2:0)+rnd(b)*.3;},
    because=function(b){var d=b.af&&a.done.filter(function(x){return x.bp===b.af;})[0],w=fit(b).why;return d?'After "'+d.t+'"':w?'Fits you: '+w:'Something different';};
  if(a.next&&qbById(a.next))add([qbById(a.next)],rnd,function(){return 'You saved this one';});
  add(pool.filter(function(b){return fit(b).s>=.25||b.af;}),like,because);
  add(pool.filter(function(b){return (fit(b).s>=.25||b.af)&&!out.some(function(o){return o.b.a===b.a&&(fit(b).s<.45||fit(o.b).tag===fit(b).tag);});}),like,because);
  low.some(function(s){if(out.some(function(o){return o.b.a===s;}))return false;add(pool.filter(function(b){return b.a===s;}),rnd,function(){return 'Grows your lowest skill';});return true;});
  while(out.length<3&&out.length<pool.length){var o=out.length;add(pool.filter(function(b){return !out.some(function(x){return x.b.a===b.a;});}),rnd,function(){return 'Something different';});if(out.length===o){add(pool,rnd,function(){return 'Something different';});if(out.length===o)break;}}
  return out.slice(0,n||3);}
function advDefault(b){var many=state.quests.filter(function(q){return q.kind==='daily'&&!q.aq;}).length>=7;var d=Math.max(b.d[0],b.dd-(many&&b.dd>2&&b.dd<7?1:0));return b.pg?{bp:b.id,p:250,d:d,w:advPBest(250*b.pg,d)}:{bp:b.id,w:b.dw,d:d};}
/* while a quest runs: one small idea every 5 to 7 days, gone again after 3. In turns a small extra for this quest and a next adventure */
function advTip(a){var t=today(),c=a.cur,gap;if(!c||c.fin){delete a.tip;return;}
  if(a.tip){if(daysApart(a.tip.d,t)>=ADV_TIP_TTL){a.tipAt=t;delete a.tip;}return;}
  if(!a.tipAt||a.tipAt>t)a.tipAt=t;gap=ADV_TIP[0]+hashStr(c.id+(a.tipN|0))%(ADV_TIP[1]-ADV_TIP[0]+1);if(daysApart(a.tipAt,t)<gap)return;
  var n=a.tipN|0,b=qbById(c.bp),l=b&&b.b;a.tipN=n+1;
  if(l&&n%2===0)a.tip={k:'b',x:l[(n>>1)%l.length],d:t};else{var s=advSug(3).filter(function(x){return x.b.id!==a.next;})[0];if(s)a.tip={k:'n',x:s.b.id,d:t};}}

/* ---------- chests and the finish ---------- */
function advChests(){return advRuns().reduce(function(l,c){return l.concat(advChests1(c));},[]);}
function advChests1(c){return (c.fin?[{key:'ch-qf'+c.id,act:'aq-finish',id:c.id,title:'Quest complete',sub:c.t,mods:LOOT.MONTHLY_MODS,head:'The big one: gear, gold and something only quests give.',note:'Longer quests hold more items.'}]:[]).concat(
  c.box.map(function(i){return {key:'ch-q'+c.id+i,act:'aq-chest',id:c.id+':'+i,title:'Chapter chest',sub:'Chapter '+(i+1)+': '+c.ch[i].n,mods:LOOT.WEEKLY_MODS,head:'1 item and gold.',note:'You get one at the end of every chapter.'};}));}
function advOpenChest(i){i=String(i).split(':');if(i[1]!=null){advFront(i[0]);i=i[1];}else i=i[0];var c=adv().cur,x=c?c.box.indexOf(+i):-1;if(x<0)return;c.box.splice(x,1);c.was=null;var its=rollSet(1,true),sp=setSwap(its),it=sp||its[0],gd=chestGold('quest');state.chestsOpened++;state.gold+=gd;if(!sp)bagAdd(it); /* a Legendary in it is a set piece */
  ui.modal={type:'loot',kind:'quest',ids:[itemId(it)],title:'Chapter chest',note:'+'+gd+' gold'+setSay(sp)};commit();}
function advWorld(area){return BGS.filter(function(b){return b.adv===area;})[0];}
function advFinish(id){advFront(id);var a=adv(),c=a.cur;if(!c||!c.fin)return;while(c.box.length){var bx=rollSet(1,true)[0];c.box.pop();bagAdd(bx);state.chestsOpened++;state.gold+=chestGold('quest');}
  var W=advWorld(c.a),newW=!bgOpen(W),n=c.w<=3?2:c.w<=8?3:4,items=rollSet(n,false,LOOT.MONTHLY_MODS,true),gd=chestGold('month'),tot=c.log.length,t=today(),days=daysApart(c.st,t)+1,sp=setSwap(items,true),held=null,sl=showLevelUp,mq;
  items.forEach(function(it){bagAdd(it);});state.gold+=gd;state.chestsOpened++;
  a.done.push({id:c.id,bp:c.bp,t:c.t,a:c.a,win:c.win,st:c.st,end:t,n:tot,ch:c.ch.length,w:c.w});if(a.done.length>200)a.done.shift();a.title=c.id;state.petTtl='';advDrop(a);delete a.tip;a.roll=0;
  var st0=c.ch[c.ch.length-1].s[0];a.keep={t:st0[0],m:st0[1],a:c.a,wd:c.log.slice(-c.dpw).map(function(l){return FEAT.parseKey(l[0]).getDay();})};if(newW)a.gift=W.id;
  state.quests=state.quests.filter(function(q){if(q.aq!==c.id)return true;q.aend=t;return q.lastDone===t;}); /* what he ticked today stays in the list until midnight */
  mq=mk('main',c.t,c.a,c.w>=8?2:1);mq.adv=c.id;mq.stats=advSk(c);state.quests.push(mq);
  var ids=(sp?[itemId(sp)]:[]).concat(items.map(itemId)),fin=typeof questFinale==='function';
  if(!fin)ui.modal={type:'loot',kind:'quest',ids:ids,title:'Quest complete',note:'+'+gd+' gold',tip:'You are now "'+c.win+'"'+(newW?', and the world '+W.name+' is yours.':'.')};
  else showLevelUp=function(x,y,g){held=[x,y,g];};
  ui.tab='plan';ui.sub=null;ui.qtab='quest';
  try{claim(mq.id);}finally{showLevelUp=sl;}
  window.scrollTo(0,0);
  if(fin)questFinale({title:c.t,area:c.a,days:days,done:tot,total:advTotal(c),chapters:c.ch.length,items:ids,unique:{name:c.win,kind:'title',world:newW?W.name:'',bg:W.id,img:W.img},onEnd:function(){render();if(held)showLevelUp.apply(null,held);}});}
/* pausing keeps everything: the journey waits on the shelf */
function advStop(quiet){var a=adv(),c=a.cur,t=today();if(!c)return;state.quests=state.quests.filter(function(q){if(q.aq!==c.id)return true;c.park=c.park.filter(function(x){return x.id!==q.id;}).concat([JSON.parse(JSON.stringify(q))]);if(q.lastDone===t){q.aend=t;return true;}return false;});
  c.off=t;a.shelf=[c].concat(a.shelf).slice(0,12);advDrop(a);delete a.tip;ui.advAsk=ui.advMenu=false;if(!quiet){toast('Paused. It waits for you right here.');commit();}}
function advResume(id){var a=adv(),c=a.shelf.filter(function(x){return x.id===id;})[0];if(!c)return;if(advRuns().length>=ADV_MAX){toast('You have '+ADV_MAX+' quests running. Pause one first.');return;}if(a.cur)a.more.unshift(a.cur);a.shelf=a.shelf.filter(function(x){return x!==c;});
  state.quests=state.quests.filter(function(q){return q.aq!==c.id;});a.cur=c;delete c.off;a.tipAt=today();if(!c.fin){advWeek(c);}advObjs(c);commit();}
/* the title under his name on the Hero page */
function advTitle(){var pt=petTitle();if(pt)return pt;var a=state.adv;if(!a||!a.title||!Array.isArray(a.done))return '';var d=a.done.filter(function(x){return x.id===a.title;})[0];return d?d.win:'';}

/* ---------- the page ---------- */
function advDay(d){var t=today();return d===t?'Today':d===FEAT.addDays(t,1)?'Tomorrow':new Date(d+'T12:00:00').toLocaleDateString(undefined,{weekday:'long'});}
function advMin(m){return m?m+' min':'';}
function advFace(){var p=typeof petObj==='function'&&petObj();return p?petPic(state.companion):'<span class="aq-star">'+ic('flag')+'</span>';}
function advPic(id){return 'bg/w-'+id+'.webp';}
/* the road: from the front of the picture to the horizon, smaller as it goes. Returns points at equal steps along the road */
var MAPW=368,MAPH=330;
function advRoad(n){var P=[],i,t,k,sw=n<=2?1.25:n<=4?1.9:n<=6?2.6:3.2,len=[0];for(i=0;i<=160;i++){t=i/160;k=1-t;var y=302-184*(1-Math.pow(k,1.45)),A=36+88*Math.pow(k,1.05);P.push([184+A*Math.sin(-.9+t*Math.PI*sw*(1+.12*t)),y,k]);if(i)len.push(len[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));}
  return {P:P,at:function(f){var L=Math.max(0,Math.min(1,f))*len[160],j=1;while(j<160&&len[j]<L)j++;var q=(L-len[j-1])/((len[j]-len[j-1])||1),a=P[j-1],b=P[j];return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];}};}
function advMap(c){var n=c.ch.length,R=advRoad(n),tot=0,sum=0,i,f,h='',base='',gold='',dn=c.fin?1:0,at,cum=c.ch.map(function(x){tot+=x.need;return tot;});
  if(!dn)dn=((c.ci?cum[c.ci-1]:0)+Math.min(advDoneIn(c,c.ci),c.ch[c.ci].need))/tot;
  var seg=function(f0,f1,cls,w){var o='',m=Math.max(1,Math.round((f1-f0)*44)),j,a,b;for(j=0;j<m;j++){a=R.at(f0+(f1-f0)*j/m);b=R.at(f0+(f1-f0)*(j+1)/m);o+='<path class="'+cls+'" d="M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+'L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+'" stroke-width="'+(w*(.42+.58*a[2])).toFixed(1)+'"/>';}return o;};
  base=seg(0,1,'mr-e',24)+seg(0,1,'mr-b',18);if(dn>0)gold=seg(0,dn,'mr-g',9);
  /* one stone per step still to go, so every tick visibly moves him */
  if(tot<=70)for(i=1;i<tot;i++){f=i/tot;if(f<=dn+.001||cum.indexOf(i)>=0)continue;at=R.at(f);h+='<circle class="mr-s" cx="'+at[0].toFixed(1)+'" cy="'+at[1].toFixed(1)+'" r="'+(1.3+2*at[2]).toFixed(1)+'"/>';}
  var pos=function(p,s){return 'left:'+(p[0]/MAPW*100).toFixed(2)+'%;top:'+(p[1]/MAPH*100).toFixed(2)+'%;--s:'+s;},nodes='';
  c.ch.forEach(function(x,j){var p=R.at(cum[j]/tot),last=j===n-1,box=c.box.indexOf(j)>=0||last&&c.fin,done=j<c.ci||c.fin,s=(.72+.4*p[2]).toFixed(2);
    nodes+=box?'<button class="aq-n box'+(last?' last':'')+'" style="'+pos(p,s)+'" data-act="'+(last?'aq-finish':'aq-chest')+'" data-id="'+(last?c.id:c.id+':'+j)+'" aria-label="Open the '+(last?'reward':'chest of chapter '+(j+1))+'">'+iaArt(last?'chest-gold':'chest-wood',{size:46},ic('chest'))+'</button>':
      '<span class="aq-n'+(done?' done':'')+(last?' last':'')+'" style="'+pos(p,s)+'">'+(done?ic('check'):last?ic('trophy'):iaArt('chest-wood',{size:26},ic('chest')))+'</span>';});
  var me=R.at(dn);
  return '<div class="aq-map" style="background-image:url('+advPic(c.bg)+')" role="img" aria-label="Your journey: chapter '+(c.ci+1)+' of '+n+', '+Math.round(dn*100)+' percent of the road"><svg viewBox="0 0 '+MAPW+' '+MAPH+'" preserveAspectRatio="none" aria-hidden="true">'+base+gold+h+'</svg>'+nodes+
    (c.fin?'':'<span class="aq-me" style="'+pos(me,(.8+.3*me[2]).toFixed(2))+'"><i>'+advFace()+'</i></span>')+'</div>';}
function advWeekN(c){return Math.max(1,Math.floor(daysApart(FEAT.mondayOf(c.st),monday())/7)+1);}
/* this week in seven days: where the steps are */
function advStrip(c){var t=today(),h='';advDays(c.wk,FEAT.addDays(c.wk,6)).forEach(function(d){var p=c.plan.filter(function(x){return x.d===d&&!x.x;})[0],l=c.log.some(function(x){return x[0]===d;}),lb=new Date(d+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'});
    h+='<span class="aq-d'+(d===t?' tod':'')+(l?' on':p?' st':'')+'" aria-label="'+dayLabel(d,true)+(l?', done':p?', a step':', free')+'"><span>'+lb.slice(0,2)+'</span><i>'+(l?ic('check'):'')+'</i></span>';});
  return '<div class="aq-wk">'+h+'</div>';}
function advNow(c){var t=today(),open=advOpenPlan(c),q0=c.log.filter(function(l){return l[0]===t;})[0],s=c.ch[c.ci].s,p=open.filter(function(x){return x.d===t;})[0],nx=open.filter(function(x){return x.d>t;})[0],q=byId(advStepId(c,p?p.a:q0?q0[1]:0));
  if(c.fin)return '<button class="btn pri full aq-fin" data-act="aq-finish" data-id="'+c.id+'">Claim your reward</button>';
  if((p||q0)&&q){var d=isDone(q);return '<div class="aq-st todo'+(d?' done':'')+'"><button class="check" data-act="toggle" data-id="'+q.id+'" aria-pressed="'+d+'" aria-label="Mark done: '+esc(q.title)+'">'+ic('check')+'</button><div class="tt"><div class="cap">'+(d?'Done today':'Today')+'</div><div class="qt">'+esc(q.title)+'</div>'+
      (d?'<div class="small muted">'+(nx?'Next step: '+advDay(nx.d).toLowerCase().replace(/^\w/,function(x){return x==='t'?x:x.toUpperCase();})+'. Enjoy the rest.':'That was the last one this week. Enjoy the rest.')+'</div>':timerHtml('q',q))+'</div>'+(d?'':'<span class="xp num">+'+fxs(tickXp(q))+'<span class="sr"> XP</span></span>')+'</div>';}
  if(nx){var nq=byId(advStepId(c,nx.a));return '<div class="aq-st rest"><span class="aq-ri">'+ic('rest')+'</span><div class="tt"><div class="cap">'+advDay(nx.d)+'</div><div class="qt">'+esc(nq?nq.title:s[nx.a%s.length][0])+'</div><button class="linkb" data-act="aq-today">Do it today instead</button></div></div>';}
  return '<div class="aq-st rest"><span class="aq-ri">'+ic('check')+'</span><div class="tt"><div class="cap">This week</div><div class="qt">All steps done</div><div class="small muted">New ones arrive on Monday.</div></div></div>';}
function advTipHtml(a){var x=a.tip;if(!x)return '';var b=x.k==='n'&&qbById(x.x);if(x.k==='n'&&!b)return '';
  return '<section class="card aq-tip"><span class="aq-tp"'+(b?' style="background-image:url('+advPic(b.bg+'-s')+')"':'')+'>'+(b?'':ic('bulb'))+'</span><div><div class="cap">'+(b?'Your next adventure?':'A little extra')+'</div><b>'+esc(b?b.t:x.x)+'</b></div><button class="btn sm" data-act="aq-tip-ok">'+(b?'Save it':'Add today')+'</button><button class="x" data-act="aq-tip-no" aria-label="No thanks">\u00d7</button></section>';}
function advPrize(area,win){var W=advWorld(area),nw=!bgOpen(W);return '<div class="aq-prize"><span class="aq-tp" style="background-image:url('+advPic(W.id+'-s')+')"></span><div><div class="cap">Waiting at the end</div><b>'+esc(win)+'</b><div class="small muted">'+(nw?'Your new title, the '+esc(W.name)+' world and a big chest':'Your new title and a big chest')+'</div></div></div>';}
function advPage(c){return Math.min(c.pg.n,c.pg.from+Math.max(0,c.log.length-c.pg.at)*c.pg.p);}
/* he is further or not as far as planned, or the book is thicker: spread what is left again */
function advRepage(c,at,n){n=Math.max(20,Math.min(9999,n|0));at=Math.max(0,Math.min(n,at|0));var left=Math.max(1,n-at),w=advPBest(left,c.dpw),p=advPps(left,w,c.dpw),steps=Math.ceil(left/p),rest=c.ch.slice(c.ci),k=rest.length,dn=advDoneIn(c,c.ci),i;
  c.pg={n:n,p:p,from:at,at:c.log.length};c.w=advWeekN(c)-1+Math.max(1,Math.ceil(steps/c.dpw));
  if(steps<k){c.ch=c.ch.slice(0,c.ci+steps);rest=c.ch.slice(c.ci);k=steps;}
  for(i=0;i<k;i++){var s=Math.max(1,Math.round(steps/(k-i)));steps-=s;rest[i].need=s+(i?0:dn);rest[i].wk=Math.max(1,Math.round(s/c.dpw));}
  c.ch.forEach(function(h,j){if(j>=c.ci)h.s=h.s.slice(0,1).map(function(x){return [x[0].replace(/, \d+ pages$/,'')+', '+p+' pages',advPMin(p)];});});c.plan.forEach(function(x){if(!advIsDone(c,x))x.a=0;});}
/* one round picture per quest: tap to look at it. The dot says there is a step today */
function advTabs(a){var l=advRuns();if(l.length<2)return '';l=l.slice().sort(function(x,y){return x.st<y.st?-1:x.st>y.st?1:x.id<y.id?-1:1;});var t=today();
  return '<div class="aq-tabs" role="tablist">'+l.map(function(c){var s=advOpenPlan(c).some(function(p){return p.d===t;}),d=c.log.some(function(x){return x[0]===t;}),box=c.fin||c.box.length;return '<button role="tab" aria-selected="'+(c===a.cur)+'" data-act="aq-front" data-id="'+c.id+'" aria-label="'+esc(c.t)+(box?', a chest is waiting':s?', a step today':d?', done today':'')+'"><span class="aq-tp" style="background-image:url('+advPic(c.bg+'-s')+')">'+(box?'<i class="bx">'+ic('chest')+'</i>':s?'<i></i>':d?'<i class="ok">'+ic('check')+'</i>':'')+'</span><b>'+esc(c.t)+'</b></button>';}).join('')+'</div>';}
function advRun(a){var c=a.cur,h=c.ch[c.ci],n=c.ch.length,dn=Math.min(h.need,advDoneIn(c,c.ci)),late=advLen(c.w);
  return '<section class="card aq'+(ui.advNew?' new':'')+'"><div class="aq-top"><div><h3 class="disp">'+esc(c.t)+'</h3><span>'+(c.fin?'You made it. All '+c.log.length+' steps.':'Week '+advWeekN(c)+(advWeekN(c)<=c.w?' of '+c.w:'')+' \u00b7 '+(c.pg?'Page '+advPage(c)+' of '+c.pg.n:n>1?'Chapter '+(c.ci+1)+' of '+n:late))+'</span></div><button class="aq-more" data-act="aq-menu" aria-expanded="'+!!ui.advMenu+'" aria-label="Quest options">'+ic('dots')+'</button></div>'+advMap(c)+
   '<div class="aq-b">'+(ui.advMenu?advMenuBox(c):'')+advNow(c)+(c.fin?'':'<div class="aq-ch"><b>'+esc(h.n)+'</b><span class="small muted num">'+dn+' of '+h.need+' steps to the '+(c.ci===n-1?'finish':'chest')+'</span></div><div class="bar" aria-hidden="true"><i style="width:'+(dn/h.need*100)+'%"></i></div>'+advStrip(c)+(c.note?'<p class="small muted aq-note">'+esc(c.note)+'</p>':''))+'</div></section>'+
   advTipHtml(a)+'<section class="card aq-pz">'+advPrize(c.a,c.win)+'</section>';}
function advMenuBox(c){var B=qbById(c.bp),pg=(c.pg||B&&B.pg)&&!c.fin&&!ui.advAsk?'<div class="aq-mn aq-pg"><label>I am on page<input type="number" inputmode="numeric" id="aq-at" min="0" value="'+(c.pg?advPage(c):'')+'" placeholder="0"></label><label>of<input type="number" inputmode="numeric" id="aq-of" min="20" value="'+(c.pg?c.pg.n:'')+'" placeholder="400"></label><button class="btn sm pri" data-act="aq-page">Update</button></div>':'';return pg+(ui.advAsk?'<div class="aq-mn"><span class="small muted">Everything you did stays. You can pick it up again later.</span><button class="btn sm pri" data-act="aq-stop">Pause it</button><button class="btn sm" data-act="aq-menu">Keep going</button></div>':
  '<div class="aq-mn"><span class="small">Days a week</span><span class="aq-seg">'+advRange(c).map(function(d){return '<button data-act="aq-dpw" data-id="'+d+'" aria-pressed="'+(d===c.dpw)+'">'+d+'</button>';}).join('')+'</span><button class="linkb" data-act="aq-ask">Pause this quest</button></div>');}
function advRange(c){var b=qbById(c.bp),r=b?b.d:[1,c.a==='body'?4:7],o=[],i;for(i=r[0];i<=r[1];i++)o.push(i);if(o.indexOf(c.dpw)<0)o.push(c.dpw);return o;}
function advPoster(x,first){var b=x.b,m=advDefault(b);return '<article class="aq-po'+(first?' big':'')+'" style="--c:var(--'+b.a+');background-image:url('+advPic(b.bg)+')"><button class="aq-pb" data-act="aq-open" data-id="'+b.id+'" aria-label="See the plan for '+esc(b.t)+'"><span class="aq-why">'+esc(x.why)+'</span><span class="aq-pt disp">'+esc(b.t)+'</span><span class="aq-pm">'+statName(b.a)+' \u00b7 '+(b.pg?'As long as your '+(b.pg>1?'books need':'book needs'):advLen(m.w)+' \u00b7 '+m.d+' days a week')+'</span></button><button class="btn pri" data-act="aq-go" data-id="'+b.id+'">Accept</button></article>';}
function advKeep(a){var k=a.keep,g=a.gift&&bgById(a.gift);return (g&&state.bg!==g.id?'<section class="card aq-tip"><span class="aq-tp" style="background-image:url('+advPic(g.id+'-s')+')"></span><div><div class="cap">Your new world</div><b>'+esc(g.name)+'</b></div><button class="btn sm" data-act="bg" data-id="'+g.id+'">Go there</button></section>':'')+(k&&k.t?'<section class="card aq-tip"><span class="aq-tp">'+ic('flame')+'</span><div><div class="cap">Keep it going?</div><b>'+esc(k.t)+'</b></div><button class="btn sm" data-act="aq-keep">Keep as habit</button><button class="x" data-act="aq-keep-no" aria-label="No thanks">\u00d7</button></section>':'');}
function advOldCount(){return state.quests.filter(function(q){return (q.kind==='main'||q.kind==='side')&&!q.done;}).length+state.projects.filter(function(p){return p.status!=='done';}).length;}
function advFoot(a){var n=advOldCount(),o=!!(ui.open&&ui.open.aqd);
  return (a.shelf.length?'<section class="aq-sh"><div class="cap">Paused</div>'+a.shelf.map(function(c){return '<button class="aq-row" data-act="aq-resume" data-id="'+c.id+'"><span class="aq-tp" style="background-image:url('+advPic(c.bg+'-s')+')"></span><span><b>'+esc(c.t)+'</b><span class="small muted">Chapter '+(c.ci+1)+' of '+c.ch.length+' \u00b7 '+c.log.length+' steps done</span></span><em>Pick up</em></button>';}).join('')+'</section>':'')+
   (a.done.length?foldRow('aqd',ic('trophy'),a.done.length+(a.done.length===1?' quest finished':' quests finished'),advTitle()?'You wear: '+esc(advTitle()):'',o)+(o?'<section class="aq-sh">'+a.done.slice().reverse().map(function(d){var on=a.title===d.id&&!petTitle();return '<button class="aq-row" data-act="aq-title" data-id="'+d.id+'" aria-pressed="'+on+'"><span class="aq-tp q" style="--c:var(--'+d.a+')">'+ic('trophy')+'</span><span><b>'+esc(d.win)+'</b><span class="small muted">'+esc(d.t)+' \u00b7 '+dayLabel(d.end)+' \u00b7 '+d.n+' steps</span></span><em>'+(on?'Wearing':'Wear')+'</em></button>';}).join('')+'</section>':''):'')+
   '<button class="linkb aq-old" data-act="qtab" data-id="'+(state.quests.some(function(q){return q.kind==='main'&&!q.done;})||!state.projects.length?'main':'projects')+'">Projects and old quests'+(n?' ('+n+')':'')+'</button>';}
function advPick3(){return '<button class="card aq-mine" data-act="aq-own"><span class="aq-tp">'+ic('plus')+'</span><span><b>Make your own quest</b><small class="muted">Your goal, your picture, same road and chests</small></span>'+ic('chev')+'</button><div class="aq-pos">'+advSug(3).map(function(x,i){return advPoster(x,!i);}).join('')+'</div><button class="btn full" data-act="aq-roll">Show me others</button>';}
function advView(){var a=adv(),c=a.cur,last=a.done[a.done.length-1];
  return '<div class="aqp"><div class="row sp phead"><h2 class="disp">Quests</h2></div>'+(c?advTabs(a)+advRun(a)+(last&&daysApart(last.end,today())<3?advKeep(a):'')+(advRuns().length<ADV_MAX?'<button class="btn full aq-add" data-act="aq-add" aria-expanded="'+!!ui.advAdd+'">'+(ui.advAdd?'Not now':ic('plus')+'Add another quest')+'</button>':'')+(ui.advAdd&&advRuns().length<ADV_MAX?advPick3():'')+roadCard(!!a.tip):roadCard()+'<h3 class="aq-h">Take on something bigger</h3>'+
   (last&&daysApart(last.end,today())<3?'<p class="aq-lead">You finished <b>'+esc(last.t)+'</b>. What will the next story be?</p>'+advKeep(a):'<p class="aq-lead">One big goal. The app plans the small steps into your week.</p>')+
   advPick3())+setHunts()+advFoot(a)+'</div>';}
/* old main and side quests, projects and the log, one tap away */
function planView(){return ui.qtab==='quest'&&!ui.form?advView():planOld();}

/* ---------- on Home ---------- */
function advMark(){return '<span class="aq-mk">'+ic('flag')+'Quest</span>';}
function advMenu(q){if(ui.menuId!==q.id)return '';var c=advRuns().filter(function(x){return x.id===q.aq;})[0],open=c&&!isDone(q)&&dueToday(q);
  return '<div class="row" style="padding:6px 2px;flex-wrap:wrap">'+(open?'<button class="btn sm" data-act="aq-later" data-id="'+q.aq+'">Another day</button>':'')+'<button class="btn sm" data-act="aq-see" data-id="'+q.aq+'">See your quest</button></div>';}

/* ---------- the plan window: details of a suggestion, or his own goal ---------- */
/* honest about the size: how much it is in all, and per week next to what already runs */
function advLoadLine(m){var S=advSum(advBuild(m),m.d),o=advRuns().filter(function(c){return !c.fin;}).reduce(function(s,c){return s+advSum(c.ch.slice(c.ci),c.dpw).wk;},0),b=qbById(m.bp),p=b&&b.pg?advPps(advPages(b,m),m.w,m.d):0;
  return (p?'About '+p+' pages at a time, '+advPMin(p)+' minutes. ':'')+S.n+' steps, about '+advHrs(S.h)+' in all.'+(o?' With your other '+(advRuns().length>1?'quests':'quest')+' about '+advHrs((S.wk+o)/60)+' a week.':'');}
function advPrev(m){var ch=advBuild(m);return ch.map(function(h,i){return '<li><i>'+(i+1)+'</i><div><b>'+esc(h.n)+'</b>'+h.s.map(function(s,k){var key=i+'.'+k,v=m.ed&&m.ed[key]!=null?m.ed[key]:s[0];return m.edit?'<input type="text" maxlength="80" data-aqed="'+key+'" value="'+esc(v)+'" aria-label="Chapter '+(i+1)+', step '+(k+1)+'">':'<span class="small">'+esc(v)+(s[1]?' <em>'+s[1]+' min</em>':'')+'</span>';}).join('')+'</div></li>';}).join('');}
SHEETS.advq=function(m){var b=qbById(m.bp),ws=b?b.pg?advPWeeks(advPages(b,m),m.d):b.w:[2,4,8,12,26],full=advRuns().length>=ADV_MAX,lo=b?b.d[0]:1,hi=b?b.d[1]:m.a==='body'?4:7,ds=[],i;for(i=lo;i<=hi;i++)ds.push(i);if(m.d>hi)m.d=hi;if(ws.indexOf(m.w)<0)m.w=b&&b.pg?advPBest(advPages(b,m),m.d):ws[0];
  var seg=function(l,cur,act,f){return '<div class="aq-seg" role="group">'+l.map(function(x){return '<button data-act="'+act+'" data-id="'+x+'" aria-pressed="'+(x===cur)+'">'+f(x)+'</button>';}).join('')+'</div>';};
  return '<div class="aq-sheet"><div class="is-h"><div><h2>'+(b?esc(b.t):'Your own goal')+'</h2></div><button class="x" data-act="close" aria-label="Close">\u00d7</button></div>'+
   (b?'':'<label class="f"><span class="cap">What do you want to reach?</span><input type="text" id="aq-t" maxlength="60" autocomplete="off" placeholder="Build a tree house" value="'+esc(m.t||'')+'"></label><div class="cap">What does it grow? Up to '+SK_MAX+'</div><div class="aq-seg" role="group">'+STATS.map(function(s){return '<button data-act="aq-area" data-id="'+s[0]+'" aria-pressed="'+(advSk(m).indexOf(s[0])>=0)+'">'+s[1]+'</button>';}).join('')+'</div><div class="cap">Your picture</div><div class="aq-bgs" role="group">'+ADV_BGS.map(function(x){return '<button data-act="aq-bg" data-id="'+x+'" aria-label="'+esc((bgById(x)||{}).name||x)+'" aria-pressed="'+(x===(m.bg||ADV_AREA[m.a]))+'" style="background-image:url('+advPic(x+'-s')+')"></button>';}).join('')+'</div>')+
   (b&&b.pg?'<label class="f"><span class="cap">'+(b.pg>1?'How many pages is one book, about?':'How many pages is your book?')+'</span><input type="number" inputmode="numeric" id="aq-p" min="20" max="3000" value="'+(m.p||250)+'"></label>':'')+
   '<div class="cap">How long?</div>'+seg(ws,m.w,'aq-w',function(w){return advLen(w).replace(' weeks',' wk').replace(' months',' mo');})+
   (ds.length>1?'<div class="cap">Days a week</div>'+seg(ds,m.d,'aq-d',function(d){return d;}):'')+
   '<p class="small aq-ld" id="aq-ld">'+advLoadLine(m)+'</p><div class="aq-hd"><div class="cap">Your road</div><button class="linkb" data-act="aq-edit">'+(m.edit?'Done':'Change steps')+'</button></div><ol class="aq-road" id="aq-prev">'+advPrev(m)+'</ol>'+
   ((b&&b.hard)||(!b&&m.a==='body')?'<p class="small muted">Rest days are built in. If something hurts, skip it. The plan moves along.</p>':'')+
   advPrize(b?b.a:m.a,b?b.win:advOwnWin(m.a))+(full?'<p class="small muted">You have '+ADV_MAX+' quests running. Pause one to start this.</p>':'')+
   '<button class="btn pri full" data-act="aq-accept"'+(full?' disabled':'')+'>Accept this quest</button></div>';};
function advOpen(id){var b=qbById(id);ui.modal=b?Object.assign({type:'advq'},advDefault(b)):{type:'advq',bp:'',id:'own',t:'',a:'craft',w:4,d:3};render();}

/* ---------- taps ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="tab"]');if(b&&b.dataset.id==='plan'){ui.qtab='quest';ui.advMenu=ui.advAsk=false;}},true); /* the Quests tab always opens on the quest itself */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="aq-"]');if(!b||!state||b.disabled)return;var k=b.dataset.act.slice(3),id=b.dataset.id,a=adv(),c=a.cur,m=ui.modal,p,t=today();
  if(k==='go'){if(qbById(id).pg)advOpen(id);else advAccept(advDefault(qbById(id)));} /* a book first needs its size */
  else if(k==='front'){advFront(id);save();render();}
  else if(k==='add'){ui.advAdd=!ui.advAdd;render();}
  else if(k==='bg'){m.bg=id;render();}
  else if(k==='page'&&c){if(!+$('#aq-of').value){$('#aq-of').focus();return;}advRepage(c,+$('#aq-at').value,+$('#aq-of').value);advWeek(c);ui.advMenu=false;toast('Your road fits your book again');commit();}
  else if(k==='open')advOpen(id);
  else if(k==='own')advOpen('');
  else if(k==='roll'){a.pass=a.pass&&typeof a.pass==='object'?a.pass:{};advSug(3).forEach(function(x){a.pass[x.b.id]=Math.min(4,(a.pass[x.b.id]|0)+1);});a.roll=(a.roll|0)+1;RD.k='';save();render();}
  else if(k==='accept'){if(!m)return;if(!m.bp&&!(m.t||'').trim()){var f=$('#aq-t');if(f)f.focus();toast('Give your goal a name first');return;}advAccept(m);}
  else if(k==='w'||k==='d'){m[k]=+id;if(k==='w')m.ed=null;else if(m.p)m.w=advPBest(advPages(qbById(m.bp),m),m.d);render();}
  else if(k==='area'){var sl=advSk(m),at=sl.indexOf(id);if(at>=0){if(sl.length<2){toast('Keep at least one skill');return;}sl.splice(at,1);}else if(sl.length>=SK_MAX){toast('Three is the most. Tap one to swap it out');return;}else sl.push(id);if(sl[0]!==m.a){m.a=sl[0];m.ed=null;}m.sk=sl;render();}
  else if(k==='edit'){m.edit=!m.edit;render();}
  else if(k==='chest')advOpenChest(id);
  else if(k==='finish')advFinish(id);
  else if(k==='menu'){ui.advMenu=!ui.advMenu;ui.advAsk=false;render();}
  else if(k==='ask'){ui.advAsk=true;render();}
  else if(k==='stop')advStop();
  else if(k==='resume'){advResume(id);window.scrollTo(0,0);toast('Welcome back. The road is right where you left it.');}
  else if(k==='dpw'&&c){advDpw(c,+id);commit();}
  else if(k==='today'&&c){p=advOpenPlan(c)[0];if(p){p.o=p.o||p.d;p.d=t;commit();}}
  else if(k==='later'&&(c=advRuns().filter(function(x){return x.id===id;})[0])){p=advOpenPlan(c).filter(function(x){return x.d===t;})[0];if(p){var d=advMove(c,p,FEAT.addDays(t,1));ui.menuId=null;toast(d?'Moved to '+advDay(d).toLowerCase().replace(/^[a-su-z]/,function(x){return x.toUpperCase();}):'No room left this week, so it rests. No harm done.');commit();}}
  else if(k==='see'){advFront(id);ui.tab='plan';ui.sub=null;ui.qtab='quest';ui.menuId=null;window.scrollTo(0,0);render();}
  else if(k==='title'){a.title=a.title===id&&!state.petTtl?'':id;state.petTtl='';commit();}
  else if(k==='tip-ok'&&a.tip){if(a.tip.k==='n'){a.next=a.tip.x;toast('Saved for after this quest');}else{state.tasks.push({id:rid(),title:a.tip.x,date:t,done:false,size:'q',tmin:0,subs:[]});toast('On your notepad for today');}delete a.tip;a.tipAt=t;commit();}
  else if(k==='tip-no'){delete a.tip;a.tipAt=t;commit();}
  else if(k==='keep'&&a.keep){var q=mk('daily',a.keep.t,a.keep.a,a.keep.m>10?2:1);q.days=(a.keep.wd||[]).filter(function(x,i,l){return l.indexOf(x)===i;});q.tmin=a.keep.m|0;state.quests.push(q);delete a.keep;toast('It is a habit now');commit();}
  else if(k==='keep-no'){delete a.keep;commit();}
  if(k!=='go'&&k!=='accept')ui.advNew=0;});
/* other days a week: what is still to come this chapter and later grows or shrinks along */
function advDpw(c,d){var old=c.dpw;if(d===old)return;c.dpw=d;c.ease=0;if(c.pg)c.w=advWeekN(c)-1+Math.ceil((advTotal(c)-c.log.length)/d);else c.ch.forEach(function(h,i){if(i<c.ci)return;var dn=i===c.ci?advDoneIn(c,i):0;h.need=dn+Math.max(1,Math.round((h.need-dn)*d/old));});var log=c.plan.filter(function(p){return advIsDone(c,p);});advWeek(c);c.plan=log.concat(c.plan);}
var ADV_PT=0;
document.addEventListener('input',function(e){var t=e.target,m=ui.modal;if(!m||m.type!=='advq')return;if(t.id==='aq-p'){m.p=Math.max(20,Math.min(3000,+t.value||250));var B=qbById(m.bp);clearTimeout(ADV_PT);m.w=advPBest(advPages(B,m),m.d);ADV_PT=setTimeout(function(){if(ui.modal===m){var v=t.value;render();var n=$('#aq-p');if(n){n.value=v;n.focus();}}},700);}
  else if(t.id==='aq-t'){m.t=t.value;if(!m.edit){var p=$('#aq-prev');if(p)p.innerHTML=advPrev(m);}}else if(t.dataset.aqed){(m.ed=m.ed||{})[t.dataset.aqed]=t.value;}});
