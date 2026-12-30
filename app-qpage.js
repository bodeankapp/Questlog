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
  if(s.k==='next'){q=byId(c.hb||advStepId(c,s.n.a));return '<div class="qp-now"><span>'+esc(q?q.title:c.pg?bkGoal(c):c.ch[c.ci].s[s.n.a%c.ch[c.ci].s.length][0])+'</span>'+(c.hb?'':'<button class="linkb" data-act="aq-today">Do it today instead</button>')+'</div>';}
  return '<p class="qp-now muted small">'+(s.k==='done'&&s.n?'Next step '+qpWhen(s.n.d)+'. Enjoy the rest.':'That was the last one this week. New steps arrive on Monday.')+(c.pg?' '+bkNextGoal(c):'')+'</p>';}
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
  l=advRuns().sort(function(x,y){return x.st<y.st?-1:x.st>y.st?1:x.id<y.id?-1:1;});o=l.filter(function(c){return c.id===ui.qOpen;})[0];if(o&&o!==a.cur)advFront(o.id);
  add=l.length&&ui.advAdd;
  return '<div class="aqp"><div class="row sp phead"><h2 class="disp">Quests</h2><button class="btn pri qp-new" data-act="'+(l.length?'aq-add':'aq-own')+'"'+(l.length?' aria-expanded="'+!!add+'"':'')+'>'+(add?'Not now':ic('plus')+'New quest')+'</button></div>'+
   (add?l.length<ADV_MAX?advPick3():'<p class="aq-lead">You have '+ADV_MAX+' quests running. Finish or pause one first.</p>':'')+(typeof seaCard==='function'?seaCard():'')+qpBan()+
   (l.length?'<section class="qp-l"><h3>Your quests today</h3>'+l.map(function(c){return qpRow(a,c);}).join('')+'</section>'+advTipHtml(a)+(soon?advKeep(a):'')
    :'<h3 class="aq-h">Take on something bigger</h3>'+(soon?'<p class="aq-lead">You finished <b>'+esc(last.t)+'</b>. What will the next story be?</p>'+advKeep(a):'<p class="aq-lead">One big goal. The app plans the small steps into your week.</p>')+advPick3())+advFoot(a)+'</div>';}
function planView(){return advView();}

/* ---------- every menu that folds open and shut moves the same way ---------- */
var FD={t:0,n:{}},FD_IN=340,FD_OUT=280;
function fdOff(){return jReduced()||!Element.prototype.animate;}
/* grows from `from` pixels to its own height, or shrinks to nothing */
function fdMove(els,open,from){els.forEach(function(e){var c=getComputedStyle(e),o={overflow:e.style.overflow,boxSizing:e.style.boxSizing},h=e.offsetHeight,
    full={height:h+'px',paddingTop:c.paddingTop,paddingBottom:c.paddingBottom,marginTop:c.marginTop,marginBottom:c.marginBottom,opacity:1},
    none=from?{height:from+'px',opacity:.35}:{height:'0px',paddingTop:'0px',paddingBottom:'0px',marginTop:'0px',marginBottom:'0px',opacity:0},a;if(!h)return;
    if(from)full={height:h+'px',opacity:1};e.style.overflow='hidden';e.style.boxSizing='border-box';
    a=e.animate(open?[none,full]:[full,none],{duration:open?FD_IN:FD_OUT,easing:'cubic-bezier(.35,0,.2,1)',fill:open?'none':'forwards'});
    if(open)a.onfinish=a.oncancel=function(){e.style.overflow=o.overflow;e.style.boxSizing=o.boxSizing;};});}
/* the arrow turns along: the page is new after render(), so it starts where the old one stood */
function fdArrow(b){var v=b&&b.querySelector('.fr-ch,.qp-c,.qc-ch,svg:last-of-type');if(v&&!fdOff())v.animate([{rotate:'-180deg'},{rotate:'0deg'}],{duration:FD_IN,easing:'cubic-bezier(.35,0,.2,1)'});}
function fdShut(els,b,draw){fdMove(els,false);if(b){b.setAttribute('aria-expanded','false');b.classList.remove('on');}FD.t=setTimeout(function(){FD.t=0;draw();},FD_OUT);}
/* the menus in the window of a piece and of a companion */
function skTap(id){var P='.modal .sk-p,.modal .cpd-in',all=function(s){return [].slice.call(document.querySelectorAll(s));},was=ui.sk,p=all(P),from=p[0]?p[0].offsetHeight:0;
  if(FD.t){clearTimeout(FD.t);FD.t=0;was='';from=0;}ui.sk=was===id?'':id;if(fdOff())return render();
  if(!ui.sk)return fdShut(p,document.querySelector('.modal .sk-h[data-id="'+id+'"]'),render);
  render();fdMove(all(P),true,from);fdArrow(document.querySelector('.modal .sk-h[data-id="'+id+'"]'));
  setTimeout(function(){var e=document.querySelector('.modal .sk-p');if(e&&ui.sk===id)e.scrollIntoView({block:'nearest',behavior:'smooth'});},FD_IN+40);} /* a long menu slides up, clear of the buttons at the bottom */
/* the shards in Storage */
function shTap(){var q=function(s){return document.querySelector('.shb'+s);},p=q(' .shb-p');if(FD.t){clearTimeout(FD.t);FD.t=0;}ui.shOpen=!ui.shOpen;ui.hAsk='';if(fdOff())return render();if(!ui.shOpen&&p)return fdShut([p],q(' .shb-h'),render);render();fdMove([q(' .shb-p')],true,0);fdArrow(q(' .shb-h'));}
/* the plain rows (foldRow) and the quest cards on Home */
function foldTap(id,b){var o=ui.open=ui.open||{},sel='[data-act="fold"][data-id="'+id+'"]',row=b.classList.contains('foldr'),card=b.classList.contains('qc-h')&&b.closest('.qc'),n,h,e,els=[],k,find=function(){return [].filter.call(document.querySelectorAll(sel),function(x){return x.className===b.className;})[0];};
  if(FD.t){clearTimeout(FD.t);FD.t=0;render();b=find()||b;card=card&&b.closest('.qc');}
  if(fdOff()||!(row||card)){o[id]=!o[id];render();return;}
  if(card){h=card.offsetHeight;o[id]=!o[id];render();e=find();e=e&&e.closest('.qc');if(!e)return;k=e.offsetHeight;if(k===h)return;e.style.overflow='hidden';e.animate([{height:h+'px'},{height:k+'px'}],{duration:k>h?FD_IN:FD_OUT,easing:'cubic-bezier(.35,0,.2,1)'}).onfinish=function(){e.style.overflow='';};fdArrow(find());return;}
  if(o[id]){o[id]=false;for(e=b,k=0;k<(FD.n[id]||1)&&(e=e.nextElementSibling)&&!e.classList.contains('foldr');k++)els.push(e);fdShut(els,b,render);return;}
  n=b.parentNode.children.length;o[id]=true;render();e=find();if(!e)return;fdArrow(e);n=FD.n[id]=Math.max(0,e.parentNode.children.length-n);for(k=0;k<n&&(e=e.nextElementSibling);k++)els.push(e);fdMove(els,true);}
/* the choices under New quest */
function addTap(){var pick=function(n){var e=document.querySelector('.aqp .phead'),l=[];while(n-->0&&e&&(e=e.nextElementSibling))l.push(e);return l;},kids=function(){var e=document.querySelector('.aqp');return e?e.children.length:0;},n=kids();
  if(FD.t){clearTimeout(FD.t);FD.t=0;}ui.qOpen='';ui.advAdd=!ui.advAdd;if(fdOff())return render();
  if(!ui.advAdd)return fdShut(pick(FD.n.add||0),document.querySelector('.qp-new'),render);
  render();FD.n.add=Math.max(0,kids()-n);fdMove(pick(FD.n.add),true);}
/* open or close on the Quests page. What he tapped stays where it is on the screen */
function qpTap(id){var sel='.qp-f[data-id="'+id+'"],.qp-ban[data-id="'+id+'"],.sea-b[data-id="'+id+'"]',e=document.querySelector(sel),y=e?e.getBoundingClientRect().top:0,shut=ui.qOpen===id,box=document.getElementById('qp-in-'+id),calm=fdOff();
  if(FD.t){clearTimeout(FD.t);FD.t=0;}
  ui.advNew=0;ui.advMenu=ui.advAsk=false;ui.hAsk='';ui.qOpen=shut?'':id;
  var draw=function(){var had=document.activeElement&&document.activeElement.matches('[data-act="qp-fold"]'),n;if(ui.tab!=='plan')return;ui.qAnim=shut||calm?'':id;
    render();ui.qAnim='';n=document.querySelector(sel);if(!n)return;window.scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'});if(had)n.focus({preventScroll:true});};
  if(!shut){ui.advAdd=0;if(id!=='set'&&id!=='sea'){advFront(id);save();}}
  if(shut&&box&&e&&!calm){var a=e.closest('.qp-q');if(a)a.classList.remove('on');fdShut([box],e,function(){y=e.isConnected?e.getBoundingClientRect().top:y;draw();});}
  else draw();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="qp-fold"]');if(b&&state)qpTap(b.dataset.id);});
