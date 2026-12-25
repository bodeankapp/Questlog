/* Herobit: the Quests page. From top to bottom: a new quest, the set he is chasing (folds out its adventures), one row per running quest (folds out
   the map, the week and the menu), then what is paused and finished. The quests themselves live in app-quests.js, the set adventures in app-hunt.js.
   One thing is open at a time: ui.qOpen = '' | 'set' | id of a quest. Not saved. Whatever opens is also adv().cur, because the menu actions work on that one. */
'use strict';
var QPV='<span class="qp-c" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';
function qpIn(id,h){return '<div class="qp-in'+(ui.qAnim===id?' go':'')+'" id="qp-in-'+id+'"><div>'+h+'</div></div>';}
function qpFold(id){return ' data-act="qp-fold" data-id="'+id+'" aria-expanded="'+(ui.qOpen===id)+'"'+(ui.qOpen===id?' aria-controls="qp-in-'+id+'"':'');}

/* ---------- the set he is chasing ---------- */
/* a set with something to take or a running adventure first, else the one closest to full. '' before sets are open */
function qpSet(){if(!setsOpen())return '';var l=hRuns(),r=l.filter(function(c){var x=hNow(c);return x.ok;})[0]||l[0];if(r)return r.s;
  return SETS.LIST.map(function(d){return d.id;}).filter(function(id){return setOpened(id)&&setN(id)<6;}).sort(function(a,b){return setN(b)-setN(a)||SETS.index(b)-SETS.index(a);})[0]||'';}
function qpDays(n){return n+(n===1?' day':' days');}
/* one short line: what comes next */
function qpNext(id){var c=hRuns().filter(function(x){return x.s===id;}).sort(function(a,b){return hPct(b)-hPct(a);})[0],x,n;
  if(!c)return HWAYS.some(function(w){return !hOwn(id,w);})?'An adventure is waiting.':hOwn(id,'find')?'One boss still guards a piece.':'One piece lies in a chest somewhere.';
  x=hNow(c);if(x.ok)return 'A piece is ready for you.';
  if(c.w==='grow'){n=x.of-x.n;return 'The next one wakes up in '+n+' perfect'+(n===1?' day.':' days.');}
  if(x.foe)return x.wait?'The fight starts tomorrow.':x.day>=FOE_DAY?foeWho(id)+' is safe until tomorrow.':foeWho(id)+' has '+x.hp+' health left.';
  if(c.w==='duel'){n=c.base+1-x.r.me;return x.r.day<1?'Your Shadow starts tomorrow.':x.r.won||n<=0?'You are ahead of your Shadow.':n+(n===1?' more habit':' more habits')+' and you beat your Shadow.';}
  if(c.w==='riddle')return x.n?'You solved it. '+qpDays(x.of-x.n)+' to go.':'There is a riddle to solve.';
  return c.st>today()?'The next step opens tomorrow.':x.d>=x.dof?'One perfect day opens the next step.':'Step '+(x.i+1)+' of the path, '+qpDays(x.dof-x.d)+' to go.';}
function qpShort(id,w){return setItem(id,hSlot(id,w)).name.replace(/ of .*/,'');}
function qpSix(id){return '<span class="qp-six" aria-hidden="true">'+['hunt'].concat(HWAYS,'find').map(function(w){var c=hRun(id,w);return hPic(id,w,hOwn(id,w)?100:c?hPct(c):0);}).join('')+'</span>';}
/* one adventure in the fold. The ones with a text of their own get the whole width */
function qpCell(id,w,wide,full){var c=hRun(id,w),k=id+':'+w,x=c&&hNow(c),d=SETS.get(id),wait;
  if(c&&(w==='riddle'||w==='path'||foeRun(c)||ui.hAsk==='x'+k)&&!x.ok)return '<div class="qp-w">'+hCard(id,w)+'</div>';
  wait=!c&&(hSt().pk||[]).some(function(p){return p.s===id&&p.w===w;});
  return '<div class="qp-a hu'+(c?' run':'')+(c&&x.ok?' ok':'')+(wide?' qp-w':'')+'" style="--sc:'+d.color+'">'+(c&&!x.ok?'<button class="hu-x" data-act="h-ask" data-id="x'+k+'" aria-label="Put aside: '+hName(id,w,c)+'">'+ic('dots')+'</button>':'')+
    hPic(id,w,c?hPct(c):0)+'<small>'+hName(id,w,c)+'</small><b>'+esc(qpShort(id,w))+'</b>'+
    (c?x.ok?'<button class="btn pri full" data-act="h-claim" data-id="'+k+'">Take it</button>':'<small class="num">'+(w==='grow'?'Perfect days '+x.n+' of '+x.of:x.r.day<1?'He starts tomorrow':'You '+x.r.me+', Shadow '+x.r.sh)+'</small>'+hDots(x.n,x.of)
      :'<small>'+(w==='grow'?'Perfect days wake it up.':w==='duel'?FOE[id]?FOE[id][1]:'Beat your own best week, twice.':w==='riddle'?'One hint. No explanation.':'Three steps, with your own habit.')+'</small>'+(full?'':'<button class="btn full" data-act="h-go" data-id="'+k+'" aria-label="'+(wait?'Pick up again: ':'Start: ')+hName(id,w,c)+'">'+(wait?'Pick up':'Start')+'</button>'))+'</div>';}
function qpSetIn(id){var full=hRuns().length>=HMAX,ways=HWAYS.filter(function(w){return !hOwn(id,w);}),big=function(w){var c=hRun(id,w);return c&&!hNow(c).ok&&(w==='riddle'||w==='path'||foeRun(c)||ui.hAsk==='x'+id+':'+w);},half,odd;
  ways.sort(function(a,b){return !!hRun(id,b)-!!hRun(id,a);});half=ways.filter(function(w){return !big(w);});odd=half.length%2?half[half.length-1]:'';
  return '<div class="qp-g">'+ways.map(function(w){return qpCell(id,w,w===odd,full);}).join('')+hRuns().filter(function(c){return c.s!==id;}).map(function(c){return '<div class="qp-w">'+hCard(c.s,c.w,true)+'</div>';}).join('')+
    (full&&ways.some(function(w){return !hRun(id,w);})?'<small class="qp-w qp-m">Two at a time. Finish one or put one aside first.</small>':'')+'<button class="linkb qp-w qp-all" data-act="hsub" data-id="sets">See all sets</button></div>';}
/* closed: a small tile for each running adventure */
function qpTile(c){var x=hNow(c),d=SETS.get(c.s),k=c.s+':'+c.w,t=x.ok?'Ready. Take it!':x.foe?x.wait?'Starts tomorrow':x.hp+' health left':c.w==='grow'?x.n+' of '+x.of+' days':c.w==='duel'?x.r.day<1?'Starts tomorrow':'You '+x.r.me+', he '+x.r.sh:c.w==='riddle'?x.n+' of '+x.of+' days':'Step '+(x.i+1)+' of 3';
  return '<button class="qp-t hu run'+(x.ok?' ok':'')+'" style="--sc:'+d.color+'" '+(x.ok?'data-act="h-claim" data-id="'+k+'"':'data-act="qp-fold" data-id="set"')+'>'+hPic(c.s,c.w,hPct(c))+'<span><b>'+hName(c.s,c.w,c)+'</b><small class="num">'+t+'</small>'+(x.ok?'':'<span class="bar" aria-hidden="true"><i style="width:'+hPct(c)+'%"></i></span>')+'</span></button>';}
function qpBan(){var id=qpSet(),d=id&&SETS.get(id),o,l;if(!d)return '';o=ui.qOpen==='set';l=hRuns();
  return '<section class="qp-s'+(o?' on':'')+'" style="--sc:'+d.color+'"><button class="qp-ban"'+qpFold('set')+'>'+setImg(id)+'<span class="qp-bt"><small>You are chasing</small><b>'+esc(d.name)+'</b><span>'+setN(id)+' of 6 pieces. '+qpNext(id)+'</span></span>'+qpSix(id)+QPV+'</button>'+(o?qpIn('set',qpSetIn(id)):'')+'</section>'+
    (!o&&l.length?'<div class="qp-ts">'+l.map(qpTile).join('')+'</div>':'');}

/* ---------- a quest ---------- */
/* where he stands today: k fin | today | done | next | rest, q the habit to tick, n the next planned step */
function qpStep(c){var t=today(),op=advOpenPlan(c),p=op.filter(function(x){return x.d===t;})[0],l=c.log.filter(function(x){return x[0]===t;})[0],n=op.filter(function(x){return x.d>t;})[0],q;
  if(c.fin)return {k:'fin'};
  if(p||l)q=(typeof stepHabit==='function'&&stepHabit(c))||byId(advStepId(c,p?p.a:l[1]));
  return q?{k:isDone(q)?'done':'today',q:q,n:n}:n?{k:'next',n:n}:{k:'rest'};}
function qpWhen(d){var x=advDay(d);return x==='Tomorrow'?'tomorrow':'on '+x;}
function qpPct(c){if(c.fin)return 100;return Math.max(0,Math.min(100,c.tr?trPct(c):c.pg?advPage(c)/c.pg.n*100:c.log.length/Math.max(1,advTotal(c))*100));}
/* in the fold, instead of the step that already stands in the row */
function qpNow(c){var s=qpStep(c),q,h;if(s.k==='fin')return advNow(c);
  if(s.k==='today'){h=timerHtml('q',s.q);return '<div class="qp-now">'+(c.hb?'<span class="small">'+esc(trStep(c))+'</span>':'')+(h||c.hb&&' '||'<span class="muted small">Tick it off when you are done.</span>')+'<span class="xp num">+'+fxs(tickXp(s.q))+' XP</span></div>';}
  if(s.k==='next'){q=byId(c.hb||advStepId(c,s.n.a));return '<div class="qp-now"><span>'+esc(q?q.title:c.ch[c.ci].s[s.n.a%c.ch[c.ci].s.length][0])+'</span>'+(c.hb?'':'<button class="linkb" data-act="aq-today">Do it today instead</button>')+'</div>';}
  return '<p class="qp-now muted small">'+(s.k==='done'&&s.n?'Next step '+qpWhen(s.n.d)+'. Enjoy the rest.':'That was the last one this week. New steps arrive on Monday.')+'</p>';}
/* the full quest: advRun without the title and the step, they are in the row. The tip about something else stands under the list */
function qpRun(a,c){var x=typeof trBtn==='function'?trBtn(c)||'':'',cut=function(h,s,by){return s?h.replace(s,function(){return by;}):h;},h=advRun(Object.assign({},a,{cur:c,tip:null}));
  h=cut(h,'<h3 class="disp">'+esc(c.t)+'</h3>','');h=cut(h,advNow(c),qpNow(c)+(x&&h.indexOf(x)<0?x:''));return h;}
function qpRow(a,c){var o=ui.qOpen===c.id,s=qpStep(c),q=s.q,line=typeof trLine==='function'?trLine(c)||'':'',d=s.k==='done',
    t=q?esc(q.title):s.k==='fin'?esc(c.t):s.k==='next'?'Next step '+qpWhen(s.n.d):'Done for this week';
  return '<article class="qp-q'+(o?' on':'')+(d?' done':'')+'"><div class="qp-r"><span class="qp-pic" style="background-image:url('+advPic(c.bg+'-s')+')"></span><button class="qp-f"'+qpFold(c.id)+'><b>'+t+'</b><small>'+(s.k==='fin'?'You made it!':line?esc(line):esc(c.t))+'</small><span class="bar" aria-hidden="true"><i style="width:'+qpPct(c).toFixed(1)+'%"></i></span></button>'+
    (q?'<button class="check" data-act="toggle" data-id="'+q.id+'" aria-pressed="'+d+'" aria-label="Mark done: '+esc(q.title)+'">'+ic('check')+'</button>':'')+QPV+'</div>'+
    (c.box.length&&!c.fin?'<button class="btn pri full qp-b" data-act="aq-chest" data-id="'+c.id+':'+c.box[0]+'">'+ic('chest')+'Open your chest</button>':'')+
    (c.fin&&!o?'<button class="btn pri full qp-b aq-fin" data-act="aq-finish" data-id="'+c.id+'">Claim your reward</button>':'')+(o?qpIn(c.id,qpRun(a,c)):'')+'</article>';}

/* ---------- the page ---------- */
function advView(){var a=adv(),last=a.done[a.done.length-1],soon=last&&daysApart(last.end,today())<3,add,l,o;
  if(ui.advNew&&a.cur)ui.qOpen=a.cur.id;
  l=advRuns().sort(function(x,y){return x.st<y.st?-1:x.st>y.st?1:x.id<y.id?-1:1;});o=l.filter(function(c){return c.id===ui.qOpen;})[0];if(o&&o!==a.cur)advFront(o.id);
  add=l.length&&ui.advAdd;
  return '<div class="aqp"><div class="row sp phead"><h2 class="disp">Quests</h2><button class="btn pri qp-new" data-act="'+(l.length?'aq-add':'aq-own')+'"'+(l.length?' aria-expanded="'+!!add+'"':'')+'>'+(add?'Not now':ic('plus')+'New quest')+'</button></div>'+
   (add?l.length<ADV_MAX?advPick3():'<p class="aq-lead">You have '+ADV_MAX+' quests running. Finish or pause one first.</p>':'')+(typeof seaCard==='function'?seaCard():'')+qpBan()+
   (l.length?'<section class="qp-l"><h3>Your quests today</h3>'+l.map(function(c){return qpRow(a,c);}).join('')+'</section>'+advTipHtml(a)+(soon?advKeep(a):'')
    :'<h3 class="aq-h">Take on something bigger</h3>'+(soon?'<p class="aq-lead">You finished <b>'+esc(last.t)+'</b>. What will the next story be?</p>'+advKeep(a):'<p class="aq-lead">One big goal. The app plans the small steps into your week.</p>')+advPick3())+advFoot(a)+'</div>';}
function planView(){return advView();}

/* open or close. What he tapped stays where it is on the screen */
function qpTap(id){var sel='.qp-f[data-id="'+id+'"],.qp-ban[data-id="'+id+'"]',e=document.querySelector(sel),y=e?e.getBoundingClientRect().top:0,shut=ui.qOpen===id,box=document.getElementById('qp-in-'+id),calm=jReduced();
  ui.advNew=0;ui.advMenu=ui.advAsk=false;ui.hAsk='';ui.qOpen=shut?'':id;
  var draw=function(){var had=document.activeElement&&document.activeElement.matches('[data-act="qp-fold"]'),n;if(ui.tab!=='plan')return;ui.qAnim=shut||calm?'':id;
    render();ui.qAnim='';n=document.querySelector(sel);if(!n)return;window.scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'});if(had)n.focus({preventScroll:true});};
  if(!shut){ui.advAdd=0;if(id!=='set'&&id!=='sea'){advFront(id);save();}}
  if(shut&&box&&!calm&&box.animate){e.setAttribute('aria-expanded','false');y=e.getBoundingClientRect().top;box.style.overflow='hidden';box.animate([{height:box.offsetHeight+'px'},{height:'0px'}],{duration:160,easing:'ease-in',fill:'forwards'});setTimeout(function(){y=e.isConnected?e.getBoundingClientRect().top:y;draw();},160);}
  else draw();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="qp-fold"]');if(b&&state)qpTap(b.dataset.id);});
