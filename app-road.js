/* Herobit: the guiding thread. One small card with the one thing that helps most now, and under it the road from level 1 to 99.
   The whole card lives in Progress > Compass. Under the habits on Home it only shows when there is something to do: a habit to grow or shrink, a new idea, a chest.
   It raises a habit once it is proven, makes one smaller when it does not fit, brings ideas that match what he likes, and goes quiet when all is well.
   Never called a tutorial or a main quest. The thinking is in road.js; quests are ranked by advSug (app-quests.js).
   state.road = {s:stretch he is in 0..9, up:times a habit got harder, at:day of the last change, z:{key:day it may come back}, no:{subject he said no to:1}, said:last thing the companion pointed at}
   On a habit: gr times it grew, grAt the last time. */
'use strict';
var RD_REST=5,RD_SNOOZE=10,RD_KEEP=.85,RD_MAX=8,RD={k:'',v:null};
var RD_TAG={fitness:'Moving',running:'Running',strength:'Strength',mobility:'Stretching',sleep:'Sleep',nutrition:'Eating well',cooking:'Cooking',reading:'Reading',learning:'Learning',language:'Languages',coding:'Coding',math:'Maths',chess:'Chess',music:'Music',guitar:'Guitar',piano:'Piano',drawing:'Drawing',writing:'Writing',photography:'Photography',creating:'Making videos',mindfulness:'Calm',faith:'Faith',money:'Money',career:'Work',social:'Your people',home:'A tidy home',speaking:'Speaking'};
function roadSt(){var r=state.road;if(!r||typeof r!=='object'||Array.isArray(r))r=state.road={};['z','no'].forEach(function(k){if(!r[k]||typeof r[k]!=='object'||Array.isArray(r[k]))r[k]={};});r.up=Math.max(0,r.up|0);return r;}
function roadEnv(){return {today:today(),add:FEAT.addDays,monday:FEAT.mondayOf,gap:daysApart,due:function(q,d){return FEAT.onDay(q,d)&&!(state.sfzDays&&state.sfzDays[d]);},
  first:function(q){return q.grAt||FEAT.addDays(today(),1-habitAge(q).days);},perfect:function(){var h=state.history||{},n=Object.keys(state.perfFix||{}).length,k;for(k in h)if(!(state.perfFix||{})[k]&&h[k].dailiesTotal>=FEAT.MIN_PERFECT&&h[k].dailiesDone>=h[k].dailiesTotal)n++;return n;}};}
/* worked out once per change of the save */
function roadNow(){var key=today()+'|'+(state.updatedAt||0)+'|'+(state.activity||[]).length+'|'+lvl();if(RD.k===key&&RD.of===state)return RD.v;var r=roadSt(),env=roadEnv(),c=ROAD.count(state,env),v;
  if(r.s==null){r.s=0;while(r.s<9&&lvl()>=ROAD.STARTS[r.s]&&ROAD.stage(r.s,c).every(function(m){return m.ok;}))r.s++;} /* what he did before this existed lies behind him */
  r.s=Math.max(0,Math.min(9,r.s|0));v={env:env,c:c,likes:ROAD.likes(state,Date.now(),QUESTBOOK),did:ROAD.days(state)};RD.k=key;RD.of=state;RD.v=v;v.marks=r.s<9&&lvl()>=ROAD.STARTS[r.s]?ROAD.stage(r.s,c):null;v.step=roadStep(v,r);
  /* the same tip for days on end is wallpaper: after 4 days it makes room for something else */
  if(v.step.k==='mark'||v.step.k==='idea'){if(!r.w||r.w[0]!==v.step.key)r.w=[v.step.key,today()];else if(daysApart(r.w[1],today())>=4){r.z[v.step.key]=FEAT.addDays(today(),RD_SNOOZE);delete r.w;v.step=roadStep(v,r);}}
  return v;}
function roadZ(r,k){return !!(r.z[k]&&r.z[k]>today());}
function roadHabits(){return state.quests.filter(function(q){return q.kind==='daily'&&!q.aq&&!q.done&&!frozenNow(q);});}
/* fewer or more days for a habit without a number in it */
function roadDays(q,dir){var d=restricted(q)?q.days.slice():[],best=null,bs=-1;if(dir<0)return !d.length?[1,3,5]:d.length>2?d.slice(0,-1):null;if(!d.length||d.length>=(qStats(q).indexOf('body')>=0?5:6))return null;
  [1,2,3,4,5,6,0].forEach(function(x){if(d.indexOf(x)>=0)return;var s=Math.min.apply(null,d.map(function(y){var g=Math.abs(x-y);return Math.min(g,7-g);}));if(s>bs){bs=s;best=x;}});return d.concat(best).sort();}
function roadTo(q,dir){var t=ROAD.grow(q.title,dir),d;if(t)return {t:t,show:t};if(dir>0&&ROAD.NEVER.test(q.title))return null;d=roadDays(q,dir);return d?{d:d,show:q.title+', '+d.length+' days a week'}:null;}
function roadTotal(q){return Object.keys(RD.did['q'+q.id]||{}).length;}
/* the one thing that helps most now */
function roadStep(v,r){var hs=roadHabits(),env=v.env,idea,t=today(),rest=r.at&&daysApart(r.at,t)<RD_REST,A={},act7=0,act21=0,i,d,x;RD.did=v.did;
  if(v.marks&&v.marks.every(function(m){return m.ok;}))return {k:'chest',key:'chest'+r.s};
  (state.activity||[]).forEach(function(e){A[e.d]=1;});for(i=1;i<=28;i++){d=env.add(t,-i);if(A[d]){if(i<=7)act7++;else act21++;}}
  if(RD.ask){RD.ask=0;idea=roadIdea(v,r);if(idea)return idea;}
  /* motivation is gone: only one thing left to do */
  if(hs.length&&act7<=2&&act21>=7&&!A[t]&&!roadZ(r,'low')){x=hs.filter(dueToday).sort(function(a,b){return roadTotal(b)-roadTotal(a);})[0];if(x)return {k:'low',key:'low',q:x};}
  var K=hs.map(function(q){var n=14+7*Math.min(2,q.gr|0);return {q:q,n:n,k:ROAD.kept(q,v.did,n,env),k14:ROAD.kept(q,v.did,14,env)};});
  if(!rest){
    x=K.filter(function(o){return o.k.days>=o.n&&o.k.due>=6&&o.k.r>=RD_KEEP&&(o.q.gr|0)<6&&!roadZ(r,'g'+o.q.id)&&roadTo(o.q,1);}).sort(function(a,b){return (a.q.gr|0)-(b.q.gr|0)||roadTotal(b.q)-roadTotal(a.q);})[0];
    if(x)return {k:'grow',key:'g'+x.q.id,q:x.q,to:roadTo(x.q,1),ok:x.k.ok,due:x.k.due};
    x=K.filter(function(o){return o.k14.days>=10&&o.k14.due>=6&&o.k14.r<.4&&!roadZ(r,'s'+o.q.id)&&roadTo(o.q,-1);}).sort(function(a,b){return a.k14.r-b.k14.r;})[0];
    if(x&&act7>=3)return {k:'small',key:'s'+x.q.id,q:x.q,to:roadTo(x.q,-1),ok:x.k14.ok,due:x.k14.due};}
  if(hs.length<3&&(x=roadIdea(v,r)))return x;
  var todo=(v.marks||[]).filter(function(m){return !m.ok;}),cur=state.adv&&state.adv.cur;
  x=todo.filter(function(m){return m.act&&m.act!=='grow'&&!roadZ(r,'m'+m.k)&&!(cur&&(m.act==='quest'||m.act==='own'))&&!(rest&&(m.act==='area'||m.act==='people'));})[0];
  if(x){if(x.act==='area'||x.act==='people'){d=roadIdea(v,r,x.act);if(d)return d;}else if(x.act!=='anchor'||hs.some(function(q){return !q.anchor;}))return {k:'mark',key:'m'+x.k,m:x};}
  var young=hs.some(function(q){return habitAge(q).days<8;}),an=SUGGEST.analyze(state,Date.now());
  if(!rest&&!young&&hs.length<RD_MAX&&an.readyForMore&&!roadZ(r,'idea')&&(x=roadIdea(v,r)))return x;
  x=todo.sort(function(a,b){return !!a.act-!!b.act||b.n/b.of-a.n/a.of;})[0];if(x)return {k:'go',key:'go',m:x};
  if(r.s<9&&!v.marks)return {k:'wait',key:'wait'};
  return {k:'calm',key:'calm'};}
/* a new habit that fits: what he likes counts most, then a skill he forgets, then people when that is what the road asks */
function roadIdea(v,r,want){var L=v.likes,st=STATS.map(function(s){return s[0];}).sort(function(a,b){return (state.stats[a]||0)-(state.stats[b]||0);}),hav={},l;roadHabits().forEach(function(q){qStats(q).forEach(function(s){hav[s]=1;});});
  l=SUGGEST.ideas(state,Date.now()).filter(function(s){return s.kind==='daily'&&s.effort<=2&&!roadZ(r,'i'+s.id)&&!s.tags.some(function(t){return r.no[t];})&&(want!=='people'||s.tags.some(function(t){return /^(social|family|kindness|service)$/.test(t);}))&&(want!=='area'||!hav[s.stat]);})
    .map(function(s){var w=0,y='';s.tags.forEach(function(t){var a=L.w(t);if(a>w){w=a;y=L.list.filter(function(o){return o.tag===t;})[0].why;}});return {s:s,w:w,y:y,o:w*3+(L.area[s.stat]?.4:0)+(st.indexOf(s.stat)<2?.35:0)-(s.effort-1)*.5-(s.book?.6:0)+hashStr(monday()+s.id)%10/20};}).sort(function(a,b){return b.o-a.o;});
  if(!l.length)return null;return {k:'idea',key:'i'+l[0].s.id,s:l[0].s,why:l[0].w>=.3&&l[0].y&&l[0].y!==l[0].s.title?l[0].y:''};}

/* ---------- the card ---------- */
var RD_ACT={quest:'Pick one',own:'Write it',anchor:'Do it',journal:'Open'};
/* on Home: only what he can act on now, without the road under it. Never next to the question or the letter of the Compass */
function roadHome(){var s=roadNow().step;return !state.onb||ui.form||cpCard()||comeback()||!/^(chest|grow|small|idea)$/.test(s.k)||s.k==='idea'&&roadHabits().length<3&&lvl()<5?'':roadCard(0,1);}
function roadCard(quiet,bare){var v=roadNow(),s=v.step,r=state.road,T='',B='',sm='',cap='',no='',q=s.q,ic_=ic('bulb');
  if(s.k==='chest'){cap=ROAD.STAGES[r.s][1]+' is behind you';T='A chest for the road';B='Open it';ic_=ic('chest');}
  else if(s.k==='low'){cap='Quiet week?';T='Just this one: '+q.title;sm='The rest can wait. One tick and you are back.';B='Show me';no='Not now';ic_=ic('flame');}
  else if(s.k==='grow'){cap='You are ready for more';T=s.to.show;sm='You did "'+q.title+'" '+s.ok+' of the last '+s.due+' times.';B='Step it up';no='Not yet';ic_=ic('flame');}
  else if(s.k==='small'){cap='Make it lighter?';T=s.to.show;sm='"'+q.title+'" does not fit your days right now. Smaller counts too.';B='Make it smaller';no='Leave it';}
  else if(s.k==='idea'){cap=s.why?'Because of "'+s.why+'"':'Something new for you';T=s.s.title;sm=s.s.why;B='Add it';no='Something else';}
  else if(s.k==='mark'){cap='A good next step';T=s.m.t;sm=s.m.of>1?s.m.n+' of '+s.m.of+' so far':'';B=RD_ACT[s.m.act]||'';no='Later';}
  else if(s.k==='go'){cap='You are on your way';T=s.m.t;sm=s.m.k==='best'&&v.c.bestT?v.c.bestT+': '+s.m.n+' of '+s.m.of:s.m.n+' of '+s.m.of+' so far';ic_=ic('flag');}
  else if(s.k==='wait'){cap='You are ahead';T='Your next stretch starts at level '+ROAD.STARTS[r.s];sm='You are level '+lvl()+'. Keep doing what you do.';ic_=ic('flag');}
  else{cap='All good';T='Nothing to change. Just keep going.';ic_=ic('check');}
  if(/^(go|wait|calm)$/.test(s.k)&&!B)no='Give me an idea';
  return '<section class="card rdc" data-k="'+s.k+'">'+(quiet&&s.k!=='chest'?'':'<div class="rd-t"><span class="aq-tp">'+ic_+'</span><div><div class="cap">'+esc(cap)+'</div><b>'+esc(T)+'</b>'+(sm?'<p class="small muted">'+esc(sm)+'</p>':'')+'</div></div>'+
    (B||no?'<div class="rd-b">'+(B?'<button class="btn pri" data-act="rd-yes">'+B+'</button>':'')+(no?'<button class="btn" data-act="rd-no">'+no+'</button>':'')+'</div>':''))+(bare?'':roadLine(v,r))+'</section>';}
function roadLine(v,r){var i=r.s,h='',k,wait=i<9&&!v.marks;for(k=0;k<9;k++)h+='<i class="'+(k<i?'on':k===i&&!wait?'now':'')+'"></i>';
  return '<button class="rd-l" data-act="rd-open" aria-label="Your road, stretch '+Math.min(9,i+1)+' of 9"><span><b>'+(i>8?'The whole road':wait?ROAD.STAGES[i-1]?ROAD.STAGES[i-1][1]:'':ROAD.STAGES[i][1])+'</b><small class="num">'+(i>8?'walked':wait?'done':v.marks.filter(function(m){return m.ok;}).length+' of 3')+'</small></span><span class="rd-p" aria-hidden="true">'+h+'</span>'+ic('chev')+'</button>';}
SHEETS.road=function(){var v=roadNow(),r=state.road,L=lvl(),likes=v.likes.list.slice(0,8),no=Object.keys(r.no);
  return '<div class="aq-sheet rd-s"><div class="is-h"><div><h2>Your road</h2></div><button class="x" data-act="close" aria-label="Close">\u00d7</button></div><ol class="aq-road rd-r">'+ROAD.STAGES.map(function(s,i){var on=i<r.s,now=i===r.s,open=L>=s[0];if(i>r.s+1)return '';
     return '<li class="'+(on?'rd-on':now&&open?'rd-now':'rd-off')+'"><i>'+(on?ic('check'):i+1)+'</i><div><b>'+s[1]+'</b>'+(on?'':now&&open?'<span class="small muted">'+s[2]+'</span>'+v.marks.map(function(m){return '<span class="rd-m'+(m.ok?' ok':'')+'"><span>'+m.t+'</span><em class="num">'+(m.ok?ic('check'):m.n+' of '+m.of)+'</em></span>';}).join(''):'<span class="small muted">'+(open?'Comes next':'From level '+s[0])+'</span>')+'</div></li>';}).join('')+'</ol>'+
   (r.s<8?'<p class="small muted rd-f">'+(9-Math.min(9,r.s+2))+' more after that, all the way to level 99.</p>':'')+
   (likes.length||no.length?'<h3>What the app thinks you like</h3><p class="small muted">Learned from your habits, goals and quests, on this phone only. Wrong? Tap it away.</p><div class="rd-c">'+likes.map(function(l){return '<button data-act="rd-like" data-id="'+l.tag+'" aria-label="'+RD_TAG[l.tag]+', tap to remove">'+RD_TAG[l.tag]+'<span aria-hidden="true">\u00d7</span></button>';}).join('')+no.map(function(t){return RD_TAG[t]?'<button class="off" data-act="rd-like" data-id="'+t+'" aria-label="'+RD_TAG[t]+' is off, tap to bring it back">'+RD_TAG[t]+'<span aria-hidden="true">+</span></button>':'';}).join('')+'</div>':'')+'</div>';};

/* ---------- taps ---------- */
function roadChange(q,to,dir){var o=ROAD.num(q.title),r=roadSt();if(to.t){q.title=to.t;if(q.tmin&&q.tmin===o)q.tmin=ROAD.num(to.t);}else q.days=to.d;
  q.grAt=today();r.at=today();if(dir>0){q.gr=(q.gr|0)+1;r.up++;if(q.gr%2===0&&q.effort<3)q.effort++;}else q.gr=Math.max(0,(q.gr|0)-1);}
function roadNo(s,r){r.z[s.key]=FEAT.addDays(today(),s.k==='idea'?45:s.k==='low'?3:RD_SNOOZE);if(s.k==='idea'){r.sk=(r.sk||0)+1;if(r.sk>=4){r.sk=0;r.z.idea=FEAT.addDays(today(),RD_SNOOZE);}}Object.keys(r.z).forEach(function(k){if(r.z[k]<=today())delete r.z[k];});}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="rd-"]');if(!b||!state||b.disabled)return;var a=b.dataset.act.slice(3),v=roadNow(),s=v.step,r=state.road,q=s.q;
  if(a==='open'){ui.modal={type:'road'};render();return;}
  if(a==='like'){var t=b.dataset.id;if(r.no[t])delete r.no[t];else r.no[t]=1;commit();return;}
  if(a==='no'&&/^(go|wait|calm)$/.test(s.k)){RD.ask=1;RD.k='';render();if(!/idea/.test(roadNow().step.k))toast('No new ideas right now. Your list is good.');return;}
  if(a==='no'){roadNo(s,r);commit();return;}
  if(a!=='yes')return;
  if(s.k==='chest'){var items=rollSet(3,true),sp=setSwap(items),gd=chestGold('week');items.forEach(function(it){bagAdd(it);});state.gold+=gd;state.chestsOpened++;r.s++;ui.modal={type:'loot',kind:'quest',ids:(sp?[itemId(sp)]:[]).concat(items.map(itemId)),title:ROAD.STAGES[r.s-1][1]+', done',note:'+'+gd+' gold'+setSay(sp),tip:r.s<9?'':'You walked the whole road.'};commit();}
  else if(s.k==='grow'||s.k==='small'){roadChange(q,s.to,s.k==='grow'?1:-1);if(typeof jBuzz==='function')jBuzz([18,50,34]);toast(s.k==='grow'?'Stepped up. You earned that.':'Lighter now. See you there.');commit();}
  else if(s.k==='idea'){var n=mk('daily',s.s.title,s.s.stat,s.s.effort);state.quests.push(n);state=SUGGEST.accept(state,s.s.id);roadSt().at=today();state.road.sk=0;toast('Added. It starts today.');commit();}
  else if(s.k==='low'){r.z.low=FEAT.addDays(today(),1);ui.tab='home';ui.sub=null;ui.hGoal='daily';commit();window.scrollTo(0,0);var el=document.querySelector('[data-act="toggle"][data-id="'+q.id+'"]');if(el){el.scrollIntoView({block:'center'});var li=el.closest('li,article');if(li)li.classList.add('rd-hi');}}
  else if(s.k==='mark'){var w=s.m.act;if(w==='own')advOpen('');else if(w==='journal'){ui.tab='more';ui.sub='journal';window.scrollTo(0,0);render();}
    else if(w==='anchor'){q=roadHabits().filter(function(x){return !x.anchor;}).sort(function(x,y){return roadTotal(y)-roadTotal(x);})[0];if(q){ui.menuId=null;ui.form=true;ui.editId=q.id;ui.evForm=null;ui.tab='plan';ui.sub=null;window.scrollTo(0,0);render();}}
    else{if(ui.tab!=='plan'){ui.tab='plan';ui.sub=null;ui.qtab='quest';ui.advAdd=1;window.scrollTo(0,0);render();}var p=document.querySelector('.aq-pos');if(p)p.scrollIntoView({behavior:'smooth',block:'start'});}}});
/* the companion points at it once, when there is really something to do */
function roadHint(){if(!state||!state.onb||ui.tab!=='home'||STK_SKIP||CPS.spoke||!petObj())return;var r=roadSt(),s=roadNow().step;if(!/^(grow|chest|low)$/.test(s.k)||r.said===s.key+today().slice(0,7))return;r.said=s.key+today().slice(0,7);save();
  bubSay(s.k==='chest'?'There is a chest for you, right under your habits.':s.k==='low'?'Just one thing today. That is plenty.':'You are ready for more. Look under your habits.');}
setTimeout(roadHint,9000);
