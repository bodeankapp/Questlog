/* Herobit: the first minute. A brand-new player picks a hero (one tap, the middle one is ready), taps what he wants to work on (up to S3_MAX), does one tiny real quest and opens the chest.
   After that the hero wears his first piece of gear and Home opens with a short plan. Loaded after app-juice.js.
   It runs on its own layer (#s3) above an empty page: while S3.on is true gateView() is true as well, so toasts, cards, the tour,
   the companion and update windows wait. Rewards follow the normal rules: toggleRec() pays the quest, commit() levels up and gives the
   level gift, dayFirst() earns the day 1 chest and openStart() opens it. Everything is saved at the second tap, so closing the app
   halfway loses nothing: the chest then waits on Home.
   state.s3 = the day somebody started this way ('' or missing for everyone who played before), s3p = the card to fit the plan is showing, s3a = account card closed, nx = other cards closed. */
'use strict';
/* [area, name, plain words, picture] */
var S3_AREAS=[['body','Body','Move, sleep, eat','boots-sneaker-4'],['mind','Mind','Read, learn, focus','trinket-bookmark-4'],['craft','Craft','Hobbies, making','weapon-hammer-4'],['career','Career','Work, study, money','trinket-key-4'],['spirit','Spirit','Calm, faith, people','trinket-orb-4']];
/* tiny quests: [title, hint, seconds, a starter habit it would double]. Each fits in a minute and still makes sense as a habit tomorrow */
var S3_TINY={
  body:[['Stretch for 20 seconds','Stand up, reach for the ceiling, hold it. Creaking is allowed.',20,/^Stretch/],['Drink a glass of water','Your hero drinks potions. You start with the tap.',30,/glass of water/],['Do 5 slow squats','Slow counts double. Not really, but it feels like it.',30]],
  mind:[['Read one page','Any book, any page. The back of the shampoo is a stretch.',60,/^Read for/],['Write one line about today','On paper or in your notes. One line is plenty.',40,/^Write down one thing/],['Learn one new word','Look one up and say it out loud like you always knew it.',40,/^Learn something/]],
  craft:[['Write down one idea','Bad ideas count. They bring their friends.',40,/^Jot down/],['Doodle for 30 seconds','Any pen, any paper. Nobody will see it.',30],['Lay out what you need to make something','Half of starting is finding the scissors.',50]],
  career:[['Write down your next small step','One line. Small enough to do before lunch.',40,/top 3 tasks/],['Clear one thing off your desk','One. The rest can keep trembling.',30],['Delete 5 old emails','They had their chance.',30,/^Inbox/]],
  spirit:[['Take three slow breaths','In through the nose, out through the mouth. Follow the ring.',24,/meditation/],['Name one thing you are thankful for','Say it out loud, or just to yourself.',20,/grateful/],['Send someone a kind word','Three words will do. They will remember it.',45,/^Message/]]
};
/* ready-made heroes: looks only. w = the world he stands in during the first minute, g = what the starting kit is called, which decides how it looks; its stats never change.
   Pictures: icons3d/hero-<id>.webp, made by hero3d/dev/heroes.cjs. Run that again after changing one. */
var S3_HEROES=[
  {id:'shade',w:'amethyst',n:'Shade',l:'Quiet feet, loud results.',look:{b:'assassin',f:0,s:5},g:{weapon:'Shadow Dagger',helm:'Quiet Hood',chest:'Night Vest',legs:'Light Leggings',boots:'Soft Sneakers'}},
  {id:'wren',w:'whisperwood',n:'Wren',l:'In, done, gone. Even with the dishes.',look:{b:'assassin',f:1,s:1},g:{weapon:'Willow Bow',helm:'Forest Hood',chest:'Trail Jacket',legs:'Climbing Tights',boots:'Trail Boots'}},
  {id:'finn',w:'dawn',n:'Finn',l:'A bit of everything, and snacks.',look:{b:'mid',f:0,s:2},g:{weapon:'First Sword',helm:'Traveller Cap',chest:'Road Hoodie',legs:'Road Pants',boots:'Road Boots'}},
  {id:'maya',w:'crystal',n:'Maya',l:'Has a plan. And a backup plan.',look:{b:'mid',f:1,s:4},g:{weapon:'Bright Staff',helm:'Star Circlet',chest:'Study Robe',legs:'Garden Leggings',boots:'Morning Boots'}},
  {id:'bram',w:'lava',n:'Bram',l:'Big arms, soft heart.',look:{b:'bruiser',f:0,s:8},g:{weapon:'Barn Hammer',helm:'Dented Helmet',chest:'Old Breastplate',legs:'Work Greaves',boots:'Heavy Boots'}},
  {id:'greta',w:'forge',n:'Greta',l:'Lifts the mood. And the sofa.',look:{b:'bruiser',f:1,s:0},g:{weapon:'Woodland Axe',helm:'Strong Headband',chest:'Smith Breastplate',legs:'Smith Greaves',boots:'Heavy Boots'}}
];
var S3_MAX=3,S3_HABITS=3,S3_MIN=30; /* the plan next to the tiny quest: this many habits, about this many minutes a day */
var S3={hero:2,tc:-1e3,on:false,el:null,step:'',area:'',areas:[],n:0,q:null,ts:[],t0:0,homeAt:0,live:false,force:false};

/* ---------- who sees it ---------- */
/* this phone has been signed in before, or somebody already played on it */
function s3Known(){return !!(CL.session||clGet('ql-known')||bubGet('ql-bub'));}
/* '' = no, 'wait' = signed in, but the account's progress is not here yet, 'go' = a new player */
function s3Want(){if(SKIP_INTRO||!state||state.s3||state.onb||ui.onbStep||ui.auth||CL.choice||CL.reset||!clFreshState(state))return '';
  if(!cloudOn())return 'go';if(!CL.session)return s3Known()?'':'go';
  var sy=clGet('ql-sync')||{};return sy.uid===CL.session.user.id||S3.force?'go':'wait';}
/* played as a guest: no account yet, and none asked for until later */
function s3Guest(){return cloudOn()&&!CL.session&&!!state&&!!state.s3&&!clGet('ql-known')&&!CL.reset;}
/* called at the start of render(): true while the first minute (or its waiting screen) is on screen */
function s3Gate(){if(!S3.on){var w=s3Want();if(!w)return false;S3.on=true;$('#app').innerHTML='';tourEnd(true);s3Step(w==='wait'?'wait':'why');return true;}
  if(S3.step==='why'||S3.step==='hero'||S3.step==='pick'||S3.step==='wait'){var n=s3Want();if(!n){s3Off();return false;}if((n==='wait')!==(S3.step==='wait'))s3Step(n==='wait'?'wait':'why');}
  else if(S3.step==='chest'&&ui.modal&&ui.modal.type==='loot'&&!juiceModal(ui.modal))s3Worn();
  return true;}
/* the quiet minutes after it: everything that wants attention gets its own turn */
var S3_QUIET={cel:5000,bub:15000};
function s3Quiet(k){if(k==='day')return !!(state&&state.s3&&state.s3===today());if(k==='rem')return s3Quiet('day')&&state.totalCompleted<2;return !!S3.homeAt&&Date.now()-S3.homeAt<S3_QUIET[k];}

/* ---------- the layer ---------- */
function s3Later(f,ms){S3.ts.push(setTimeout(f,ms));}
function s3Box(){if(S3.el)return S3.el;var e=document.createElement('div');e.id='s3';
  e.innerHTML='<div class="stage3d s3stage" data-bg="'+bgNow()+'" id="viewer3d" style="'+heroVarsStyle()+'"><div class="fb"><div class="fbh"></div></div></div><div class="s3sun" aria-hidden="true"></div><div class="s3shade" aria-hidden="true"></div><div class="s3bg" aria-hidden="true"></div><div class="s3ui"></div>';
  document.body.appendChild(e);document.body.classList.add('s3-on');S3.el=e;e.addEventListener('click',s3Tap);
  /* the words and the choices are painted and work first, then the 3D hero steps in */
  requestAnimationFrame(function(){setTimeout(s3Hero,S3.step==='hero'||S3.step==='why'?600:30);});return e;}
function s3Hero(){if(!S3.on||!S3.el)return;var f=S3.el.querySelector('.fbh');if(!viewerOk()){f.innerHTML=heroSvg();S3.el.classList.add('flat');bgFlat();return;}
  if(!V.inst||!S3.el.contains(V.host)){viewerSync();if(!V.inst){s3Hero2(f);return;}}else V.inst.set(heroCfg());
  S3.el.classList.add('in3d');}
function s3Hero2(f){f.innerHTML=heroSvg();S3.el.classList.add('flat');bgFlat();}
function s3Off(){S3.ts.forEach(clearTimeout);S3.ts=[];S3.on=false;S3.world='';var e=S3.el;S3.el=null;S3.step='';document.body.classList.remove('s3-on');if(!e)return;
  var st=e.querySelector('.s3stage');if(st)st.removeAttribute('id');e.classList.add('off');setTimeout(function(){e.remove();},480);}
function s3Ring(){return '<div class="s3xp">'+lvRing(lvl(),BOSS.progress(state.xp,lvlCap()).pct)+'</div>';}
/* one tiny quest at a time; "another one" walks through everything he picked, the first pick first */
function s3Tiny(){var A=S3.areas,l;S3.area=A[S3.n%A.length];l=S3_TINY[S3.area];S3.ti=Math.floor(S3.n/A.length)%l.length;return l[S3.ti];}
function s3Links(l){return '<div class="s3links">'+l.map(function(x){return '<button type="button" data-s3="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>';}
function s3Step(st){var e=s3Box(),u=e.querySelector('.s3ui'),h='';S3.step=st;e.setAttribute('data-step',st);
  if(st==='wait'){var bad=CL.status==='offline'||CL.status==='error';h='<div class="s3low s3center"><h1 class="s3t">'+(bad?'No connection':'Finding your hero')+'</h1><p class="s3p">'+(bad?'We could not reach your account yet. Your progress is safe there.':'One moment, he is putting his boots on.')+'</p>'+(bad?'<button type="button" class="s3go" data-s3="retry">Try again</button>'+s3Links([['force','Start a new hero']]):'')+'</div>';
    clearTimeout(S3.wt);S3.wt=setTimeout(function(){if(S3.on&&S3.step==='wait')render(),S3.on&&S3.step==='wait'&&(CL.status==='offline'||CL.status==='error')!==bad&&s3Step('wait');},500);}
  /* why the app is here: the first thing anybody reads */
  else if(st==='why')h='<div class="s3top s3why"><h1 class="s3t">You are capable of more than you think.</h1><p class="s3p">Small things, done every day, prove it.</p></div><img class="s3back" src="icons3d/hero-back.webp" alt="" width="390" height="660"><button type="button" class="s3go" data-s3="prove">Prove it</button>'+(cloudOn()&&!CL.session?s3Links([['have','I already have an account']]):'');
  /* one big hero in his own world: swipe, tap a face, or just press Play */
  else if(st==='hero')h='<div class="s3who" aria-live="polite"></div>'+
    '<div class="s3line" role="group" aria-label="Heroes">'+S3_HEROES.map(function(x,i){return '<div class="s3h" data-s3="hero" data-id="'+i+'"><img src="icons3d/hero-'+x.id+'.webp" alt="" width="460" height="640" draggable="false"></div>';}).join('')+'</div>'+
    '<div class="s3faces" role="group" aria-label="Choose your hero">'+S3_HEROES.map(function(x,i){return '<button type="button" class="s3f" data-s3="hero" data-id="'+i+'" aria-label="'+x.n+', '+s3Type(x)+'" style="background-image:url(icons3d/hero-'+x.id+'.webp)"></button>';}).join('')+'</div>'+
    '<button type="button" class="s3go" data-s3="choose">Play</button>';
  else if(st==='pick')h='<div class="s3top"><h1 class="s3t">Level up<br>your real life</h1><p class="s3p">Your first loot is one habit away.</p></div>'+
    '<div class="s3low"><h2 class="s3q" id="s3q">What do you want to work on?</h2><p class="s3sub" aria-live="polite">Pick up to '+S3_MAX+' skills</p><div class="s3grid'+(S3.areas.length>=S3_MAX?' full':'')+'" role="group" aria-labelledby="s3q">'+S3_AREAS.map(function(a){return '<button type="button" class="s3c" data-s3="area" aria-pressed="'+(S3.areas.indexOf(a[0])>=0)+'" data-id="'+a[0]+'" style="--c:var(--'+a[0]+')"><img src="icons3d/'+a[3]+'.webp" alt="" width="64" height="64"><b>'+a[1]+'</b><span>'+a[2]+'</span><i class="s3ok" aria-hidden="true">'+ic('check')+'</i></button>';}).join('')+'</div><button type="button" class="s3go s3next" data-s3="areas"'+(S3.areas.length?'':' disabled')+'>Let\'s go</button>'+
    s3Links([['heroes','Change hero'],['skip','Skip']])+'</div>';
  else if(st==='quest'){var q=s3Tiny();h=s3Ring()+'<div class="s3low"><section class="s3card" style="--c:var(--'+S3.area+')"><div class="s3cap">Your first quest</div><div class="s3row"><div><h1 class="s3n">'+esc(q[0])+'</h1><p class="s3p">'+esc(q[1])+'</p></div>'+
      '<div class="s3clock'+(S3.area==='spirit'&&S3.ti===0?' breathe':'')+'" aria-hidden="true" style="--s:'+q[2]+'s"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/><circle class="p" cx="32" cy="32" r="28" pathLength="100"/></svg><b>'+q[2]+'</b><span>sec</span></div></div>'+
      '<button type="button" class="s3go" data-s3="done">Done</button><p class="s3rw"><span>Reward</span><b>+'+fxs(UNIT.daily)+' XP</b><b>level 2</b><b>a chest</b></p></section>'+
      s3Links([['back','Back'],['other','Give me another one'],['skip','Skip']])+'</div>';
    var left=q[2],me=++S3.ck;(function tick(){if(S3.ck!==me||S3.step!=='quest')return;var b=S3.el&&S3.el.querySelector('.s3clock');if(!b)return;b.querySelector('b').textContent=left;if(left<=0){b.classList.add('up');b.querySelector('b').innerHTML=ic('check');b.querySelector('span').textContent='';return;}left--;S3.cktm=setTimeout(tick,1000);})();}
  else if(st==='won')h=s3Ring()+'<div class="s3low s3center"><h1 class="s3t s3pop">Quest done!</h1><p class="s3p">And in real life, too.</p></div>';
  else if(st==='chest')h='';
  else if(st==='worn'){var it=S3.item;h=s3Ring()+'<div class="s3low"><section class="s3card s3loot" style="--c:'+rc(it.rarity)+'"><div class="s3row"><span class="s3pic">'+gearPic(it)+'</span><div><div class="s3cap">'+rlabel(it.rarity)+' '+SLOTNAME[it.slot].toLowerCase()+'</div><h1 class="s3n">'+esc(it.name)+'</h1><p class="s3p">'+(S3.gain>0?'<b>+'+S3.gain+' power.</b> ':'')+'Already equipped.</p></div></div>'+(S3.lv?'<p class="s3rw s3lv"><b>Level '+S3.lv.to+'!</b><span>'+S3.lv.gift+'</span></p>':'')+'<button type="button" class="s3go s3auto" data-s3="home"><i></i><span>To your plan</span></button></section></div>';}
  u.innerHTML=h;if(st==='hero'){S3.tw=performance.now();s3Line();}if(V.inst&&S3.el.contains(V.host))requestAnimationFrame(function(){if(V.inst)V.inst.refit();});
  var f=u.querySelector('h1');if(f&&st!=='pick'&&st!=='hero'&&st!=='why'){f.tabIndex=-1;try{f.focus({preventScroll:true});}catch(x){}}}
S3.ck=0;

/* ---------- the taps ---------- */
function s3Tap(e){var b=e.target.closest('[data-s3]');if(!b)return;var a=b.dataset.s3;
  if(a==='hero'){var i=+b.dataset.id;if(i!==S3.hero)s3To(i,true);}
  else if(a==='prove'){jBuzz(12);s3Step('hero');}
  else if(a==='choose'){if(performance.now()-S3.tw<350)return;s3Choose();} /* a double tap on Prove it never chooses */
  else if(a==='heroes')s3Step('hero');
  else if(a==='area'){if(performance.now()-S3.tc<350)return;var id=b.dataset.id,k=S3.areas.indexOf(id);var sb=S3.el.querySelector('.s3sub');
    if(k<0&&S3.areas.length>=S3_MAX){sb.textContent='That is '+S3_MAX+' already. Tap one to swap it out';sb.classList.remove('no');void sb.offsetWidth;sb.classList.add('no');jBuzz([10,40,10]);return;}
    if(k<0)S3.areas.push(id);else S3.areas.splice(k,1);b.setAttribute('aria-pressed',String(k<0));sb.classList.remove('no');sb.textContent='Pick up to '+S3_MAX+' skills';S3.el.querySelector('.s3grid').classList.toggle('full',S3.areas.length>=S3_MAX);S3.el.querySelector('.s3next').disabled=!S3.areas.length;jBuzz(12);}
  else if(a==='areas'){if(!S3.areas.length)return;S3.n=0;jBuzz(12);s3Step('quest');S3.t0=performance.now();}
  else if(a==='other'){S3.n++;s3Step('quest');}
  else if(a==='back')s3Step('pick');
  else if(a==='done'){if(performance.now()-S3.t0>350)s3Done(b);} /* a double tap on a choice never counts as done */
  else if(a==='home')s3Home();
  else if(a==='skip')s3Skip();
  else if(a==='have'){ui.auth=1;CL.mode='signin';CL.err=CL.msg='';render();}
  else if(a==='retry'){CL.status='';clSync(false).then(function(){render();});s3Step('wait');}
  else if(a==='force'){S3.force=true;render();}}
/* the plan: a few habits for this area that do not double the tiny quest. sp = still the title we gave it, see onbFinish */
function s3Plan(areas,tiny){var sk=tiny&&tiny[3],l=onbSuggest({area:areas},{n:Math.max(S3_HABITS,areas.length),min:S3_MIN,skip:function(t){return !!sk&&sk.test(t);}}).map(function(h){var q=mk(h.kind,h.title,h.stat,h.effort);q.anchor=h.anchor;q.sp=q.title;return q;});
  state.quests=l;firstJobs();state.onb=1;state.s3=today();state.s3p=1;state.tourDone=1;state.tour=1;/* the guided start on Home, app-onboard.js */state.onbAnswers={goal:[],area:areas,time:[]};}
function s3Done(btn){if(S3.step!=='quest')return;var tiny=s3Tiny(),q=mk('daily',tiny[0],S3.area,1),pct=BOSS.progress(state.xp,lvlCap()).pct||0,r=btn.getBoundingClientRect();
  s3Plan(S3.areas.slice(),tiny);state.quests.unshift(q);S3.q=q;S3.t1=Date.now();
  ui.modal={type:'s3'};toggleRec(q.id);if(typeof JT!=='undefined')JT.pend=null; /* saved now; the level-up waits for the XP to land */
  s3Step('won');jBuzz([14,40,24]);s3Fly(r,pct,byId(q.id).lastXp);
  s3Later(function(){var l=S3.el&&S3.el.querySelector('.s3low');if(l)l.classList.add('gone');ui.modal=null;lvHeld();},jReduced()?250:900);
  s3Later(s3Chest,jReduced()?1900:2750);}
/* XP flies from the button into the level ring */
function s3Fly(r,pct,xp){var bar=S3.el.querySelector('.lvr');if(!bar||jReduced()||!jCan())return;var b=bar.getBoundingClientRect(),g=jEl('s3fx'),cx=r.left+r.width/2,cy=r.top+r.height/2,tx=b.left+b.width/2,ty=b.top+b.height/2,i,num=bar.querySelector('b'),p=bar.querySelector('.p');
  S3.el.appendChild(g);jSparks(g,cx,cy,14,'#ffd766',120,560);num.textContent='1';
  for(i=0;i<14;i++){var o=jEl('s3orb'),x0=cx+(Math.random()-.5)*r.width*.8,y0=cy+(Math.random()-.5)*40,mx=x0+(Math.random()-.5)*180,my=(y0+ty)/2+(Math.random()-.5)*120,T=function(x,y,s){return 'translate3d('+x+'px,'+y+'px,0) scale('+s+')';};g.appendChild(o);
    jA(o,[{transform:T(x0,y0,.3),opacity:0},{transform:T(mx,my,1.2),opacity:1,offset:.45},{transform:T(tx,ty,.5),opacity:1}],{duration:520,delay:i*22,easing:'cubic-bezier(.4,0,.7,1)'});s3Later(function(){o.remove();},530+i*22);}
  var f=jEl('s3num num','+'+fxs(xp,1)+' XP');g.appendChild(f);jA(f,[{transform:'translate(-50%,30px) scale(.4)',opacity:0},{transform:'translate(-50%,0) scale(1.15)',opacity:1,offset:.25},{transform:'translate(-50%,-6px) scale(1)',opacity:1,offset:.8},{transform:'translate(-50%,-40px) scale(.9)',opacity:0}],{duration:1000});
  jA(p,[{strokeDasharray:pct+' 100'},{strokeDasharray:'100 100'}],{duration:420,delay:420,easing:'ease-out',fill:'backwards'});
  jA(bar,[{transform:'none'},{transform:'scale(1.35)',offset:.4},{transform:'none'}],{duration:380,delay:760});
  s3Later(function(){num.textContent=lvl();jSparks(g,tx,ty,12,'#ffd766',70,480);},860);setTimeout(function(){g.remove();},1700);}
function s3Chest(){if(!S3.on)return;var lu=document.getElementById('lvup');if(lu)lu.remove();S3.was=gearPower();
  if(!state.starter||state.starter.open.indexOf('d1')<0)return s3Home();
  s3Step('chest');openStart('d1','weapon');} /* a weapon: the piece you see best. commit() renders, s3Gate shows the closed chest */
function s3Worn(){var m=ui.modal,id=m.ids[0],i=findBag(id);if(i<0){ui.modal=null;return s3Home();}
  S3.item=resolveItem(state.inventory[i],lvl());S3.step='worn';equip(id);ui.modal=null;
  S3.lv=LVHOLD;LVHOLD=null; /* the first chest is an achievement too, and that often gives the next level: told on this card, so nothing covers the plan */
  var p=document.querySelector('.hs-pop');if(p)p.remove();
  S3.gain=Math.round(gearPower()-S3.was);S3.t2=Date.now();s3Step('worn');s3Hero();s3Spin();
  s3Later(s3Home,jReduced()?5000:4200);} /* goes on by itself: no fourth tap needed */
function s3Spin(){if(jReduced()||!V.inst||!V.inst.setAzimuth)return;var t0=0;requestAnimationFrame(function f(t){if(S3.step!=='worn'||!V.inst)return;t0=t0||t;var k=Math.min(1,(t-t0)/1300);V.inst.setAzimuth(-Math.PI*2*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);});}
function s3Home(){if(!S3.on)return;S3.homeAt=Date.now();ui.modal=null;streakSeen();/* day one has had its party */ui.tab='home';ui.sub=null;ui.hGoal='daily';s3Off();render();window.scrollTo(0,0);}
/* Skip: straight to Home with a small plan and the guided start, whose first tick gives the same level and chest */
function s3Skip(){s3Plan(S3.areas.length?S3.areas.slice():['body','mind'],null);state.tickHint=1;streakSeen();s3Off();ui.tab='home';ui.hGoal='daily';commit();window.scrollTo(0,0);}

/* are there still three weeks (from Monday) in this month to make perfect */
function pwFits(){var t=today(),m=FEAT.mondayOf(t),n=perfWeeks(t.slice(0,7));if(perfDays(m)>=5)m=FEAT.addDays(m,7);for(;m.slice(0,7)<=t.slice(0,7);m=FEAT.addDays(m,7))if(m.slice(0,7)===t.slice(0,7))n++;return n>=3;}
/* ---------- the first two weeks on Home: calm, and one clear next thing ----------
   nbAge = days since the first minute (0 = the first day), -1 for everybody else: their Home does not change.
   What a new player does not need yet comes later (NB: the day it appears), or as soon as he uses it himself */
var NB={bounty:1,tabs:2,notes:2,quote:3};
function nbAge(){if(!state||!state.s3||SKIP_INTRO)return -1;var a=daysApart(state.s3,today());return a>=0&&a<14?a:-1;}
function nbHide(k){var a=nbAge();if(a<0||a>=NB[k])return false;
  if(k==='tabs')return (ui.hGoal||'daily')==='daily'&&!state.quests.some(function(q){return !!CAD[q.kind]&&q.kind!=='daily';});
  if(k==='notes')return !state.events.length&&!state.tasks.some(function(x){return !x.go;});return true;}
/* cards you swipe sideways: first what is ready for you, then what you could add. An x only on what you may skip */
function nxList(){var a=nbAge(),L=[],off=state.nx||{},
    img=function(u,cls){return '<img src="'+u+'" alt="" draggable="false"'+(cls?' class="'+cls+'"':'')+'>';},few=state.quests.filter(function(q){return q.kind==='daily';}).length<FEAT.MIN_PERFECT,job='+'+FIRST_GOLD+' gold, +'+FIRST_SH+' shards',
    has=function(g){return state.tasks.some(function(x){return x.go===g&&!x.done;});};
  if(a<0)return L;
  chestList().forEach(function(c){L.push({k:c.key,t:c.title,p:c.sub,act:c.act,id:c.id,b:'Open',i:iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind(c.act):'',{size:60,cls:'ia-bob'},ic('chest'))});});
  if(has('boss')&&unlocked('dungeon'))L.push({k:'boss',t:'Beat your first boss',p:job,act:'first-go',id:'boss',b:'Fight',i:img(bfile(realmOrder(false)[0])+'.webp')});
  if(!wkHas()&&!off.wk&&a<7)L.push({k:'wk',x:1,h:wkFits()?'This week':'From Monday',t:WK_T+' out of 7',p:few?'Needs 3 habits a day. Wins a chest.':'All your habits done. Wins a chest.',act:'wk-goal',b:'Add',i:iaArt('chest-iron',{size:60},ic('chest'))});
  if(a>=1&&has('quest')&&!off.quest)L.push({k:'quest',x:1,h:'Think bigger',t:'Start your first quest',p:job,act:'first-go',id:'quest',b:'Look',i:img('bg/w-valley-s.webp','sq')});
  if(a>=2&&!off.pw&&!pwHas())L.push({k:'pw',x:1,h:pwFits()?'This month':'From next month',t:'3 perfect weeks',p:'5 perfect days each. Wins the big chest.',act:'pw-goal',b:'Add',i:iaArt('chest-gold',{size:60},ic('chest'))});
  if(s3Guest()&&!state.s3a&&(a>=1||state.totalCompleted>=3))L.push({k:'a',x:1,h:'Save your hero',t:'Make a free account',p:'He lives on this phone only',act:'s3-auth',b:'Make',i:img('icons3d/hero-'+S3_HEROES[2].id+'.webp')});
  if(a<2&&state.s3p)L.push({k:'p',x:1,h:'Your habits',t:'Make them fit me better',p:'Two quick questions',act:'s3-tune',b:'Go',i:img('icons3d/weapon-hammer-4.webp')});
  return L;}
function nxCards(){var L=nxList();if(!L.length)return '';
  return '<div class="nx'+(L.length>1?' many':'')+'" data-k="'+L.map(function(c){return c.k;}).join()+'" role="group" aria-label="Next up">'+L.map(function(c){
    return '<article class="nx-c'+(c.x?'':' do')+'"><span class="nx-i" aria-hidden="true">'+c.i+'</span><div class="nx-t"><small>'+(c.h||'Next up')+'</small><b>'+esc(c.t)+'</b><span>'+esc(c.p)+'</span></div><button class="btn '+(c.x?'':'pri')+'" data-act="'+c.act+'"'+(c.id?' data-id="'+c.id+'"':'')+' aria-label="'+c.b+': '+esc(c.t)+'">'+c.b+'</button>'+(c.x?'<button class="x" data-act="nx-x" data-id="'+c.k+'" aria-label="Not now: '+esc(c.t)+'">\u00d7</button>':'')+'</article>';}).join('')+'</div>';}
/* after every screen update: the same cards stay where he swiped them, new ones start at the first */
var NX={k:'',x:0};
function nxKeep(){var e=document.querySelector('.nx');if(!e)return;if(e.dataset.k!==NX.k){NX.k=e.dataset.k;NX.x=0;}if(NX.x)e.scrollLeft=NX.x;if(e._n)return;e._n=1;e.addEventListener('scroll',function(){NX.x=e.scrollLeft;},{passive:true});}
function s3Account(){return s3Guest()?setRow('No account yet','Your hero lives on this phone only. A free account saves him online.',setBtns('<button class="btn sm pri" data-act="s3-auth">Make an account</button>'),'col'):'';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!state)return;var a=b.dataset.act;
  if(a==='nx-x'){var nk=b.dataset.id;if(nk==='a')state.s3a=1;else if(nk==='p')state.s3p=0;else{state.nx=state.nx&&typeof state.nx==='object'?state.nx:{};state.nx[nk]=1;}save();render();}
  else if(a==='wk-goal'){if(wkAdd()){commit();toast('Added. You find it under Week.');}}
  else if(a==='s3-auth'){ui.auth=1;CL.mode='signup';CL.err=CL.msg='';render();window.scrollTo(0,0);}
  else if(a==='s3-noauth'){ui.auth=0;CL.err=CL.msg='';render();window.scrollTo(0,0);}
  else if(a==='s3-tune'){ui.onbTune=1;ui.onbStep=1;ui.onbList=null;ui.onbA={area:((state.onbAnswers||{}).area||['mind']).slice()};state.onb=0;render();window.scrollTo(0,0);}
  else if(a==='onb-cancel'){state.onb=1;ui.onbStep=0;ui.onbTune=0;ui.onbList=null;save();render();window.scrollTo(0,0);}});
if(CL.session)clSet('ql-known',1);
/* a ready-made hero: his look, and the names (so the look) of the starting kit */
function s3Wear(i){var h=S3_HEROES[i];state.look=lookClean(h.look);Object.keys(h.g).forEach(function(k){if(state.equipped[k])state.equipped[k].name=h.g[k];});state.wear={};state.seen={};seenAll(state);save();}
function s3Type(h){return LOOK_B.filter(function(x){return x[0]===h.look.b;})[0][1];}
function s3To(i,smooth){var l=S3.el.querySelector('.s3line');S3.to=smooth&&!jReduced()?i:-1;s3Pick(i);l.scrollTo({left:l.children[i].offsetLeft,behavior:S3.to<0?'auto':'smooth'});}
/* his world fades in over the last one; each picture is only fetched once he is (almost) looked at */
function s3World(i){var b=S3.el.querySelector('.s3bg'),w=S3_HEROES[i].w,e=b.querySelector('[data-w="'+w+'"]');if(e)return e;e=document.createElement('i');e.dataset.w=w;e.style.backgroundImage='url(bg/w-'+w+'.webp)';b.appendChild(e);return e;}
function s3Pick(i){var h=S3_HEROES[i],e=S3.el,w=s3World(i);S3.hero=i;S3.world=h.w;
  ['.s3h','.s3f'].forEach(function(q){[].forEach.call(e.querySelectorAll(q),function(b,k){b.classList.toggle('on',k===i);if(q==='.s3f')b.setAttribute('aria-pressed',String(k===i));});});
  [].forEach.call(e.querySelectorAll('.s3bg i'),function(x){x.classList.toggle('on',x===w);});
  e.querySelector('.s3who').innerHTML='<h1>'+h.n+'</h1><p class="s3p">'+h.l+'</p>';}
function s3Line(){var l=S3.el.querySelector('.s3line'),w=0;s3To(S3.hero);s3Later(function(){if(S3.step==='hero')S3_HEROES.forEach(function(x,i){s3World(i);});},900);
  l.addEventListener('scroll',function(){if(w)return;w=requestAnimationFrame(function(){w=0;if(!l.isConnected)return;var n=Math.round(l.scrollLeft/l.clientWidth);if(S3.to>=0){if(n===S3.to)S3.to=-1;return;}if(S3_HEROES[n]&&n!==S3.hero)s3Pick(n);});},{passive:true});
  l.addEventListener('pointerdown',function(){S3.to=-1;});}
function s3Choose(){s3Wear(S3.hero);S3.tc=performance.now();jBuzz(12);S3.el.querySelector('.s3stage').setAttribute('data-bg',bgNow());s3Step('pick');s3Hero();if(V.inst&&V.inst.setAzimuth)V.inst.setAzimuth(-.35);}
