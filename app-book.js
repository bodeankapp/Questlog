/* Herobit: the bookmark. A quest about a book follows pages, not weeks (c.pg in app-quests.js). Loaded after app-quests.js.
   One tap stays enough: ticking the step moves the bookmark by what was planned. Who read more drags the ribbon to the page he is on; chapters, chests and the
   finish come as soon as he gets there, and the last page always finishes the quest, also in the first week.
   A day has a limit: at most BKMAX times the planned pages count, so nobody races through and showing up stays the point. What he read on top of it is not lost:
   it waits (c.pg.real, where the ribbon is) and counts on the next days he shows up. So a quest can be done in half the time, never in one weekend.
   c.pg: n pages in all, k books, p pages at a time, from + at = page and number of steps where counting started, b = last page of every chapter, paid = furthest page that gave XP, day = {d, at the page that counted when the day began}. */
'use strict';
var BKMAX=2,BK={id:'',v:0,ed:false};ICONS.mark='M7 3h10v18l-5-4-5 4z';
function bkRun(id){return advRuns().filter(function(c){return c.id===id&&c.pg;})[0]||null;}
/* where the ribbon is, and how far it may count today */
function bkReal(c){return Math.max(advPage(c),Math.min(c.pg.n,c.pg.real|0));}
function bkDay(c){var t=today(),g=c.pg;if(!g.day||g.day.d!==t)g.day={d:t,at:advPage(c)};return g.day;}
function bkLimit(c){return Math.min(c.pg.n,bkDay(c).at+BKMAX*c.pg.p);}
/* a tick of today: the ribbon moves on by the plan, and pages that waited count now. up = -1 undoes it */
function bkTick(c,up){var g=c.pg,w=(g.real|0)>advPage(c)-(up>0?g.p:0);if(!w){g.real=0;return;}g.real=Math.max(0,Math.min(g.n,g.real+(g.real>=g.n?0:up*g.p)));if(up>0){var to=Math.min(g.real,bkLimit(c));if(to>advPage(c))bkMove(c,to);}}
function bkK(c){var b=qbById(c.bp);return Math.max(1,c.pg.k||b&&b.pg||1);}
function bkSize(c){return Math.round(c.pg.n/bkK(c));}
/* page P of the whole quest in the words of the book on the table */
function bkAt(c,P){var k=bkK(c),z=bkSize(c),i;if(k<2)return {b:0,p:P,n:c.pg.n};i=Math.min(k-1,Math.floor(Math.max(0,P-(P>0?1:0))/z));return {b:i,p:P-i*z,n:i===k-1?c.pg.n-i*z:z};}
function bkName(c,P){var a=bkAt(c,P);return (bkK(c)>1?'book '+(a.b+1)+', ':'')+'page '+a.p;}
/* the page goal in words. Every page asks this one (the step itself, Home, Quests, and through the title of the step the reminder and the widget): done = how far he got today, else the next stretch from the ribbon */
function bkGoal(c,done){var r=bkReal(c);if(done&&r)return 'Read to '+bkName(c,r);return r>=c.pg.n?'Read a little in your next book':'Read to '+bkName(c,Math.min(c.pg.n,r+c.pg.p));}
function bkNextGoal(c){return 'Next time: '+bkGoal(c).replace(/^R/,'r')+'.';}
/* where the chapters end, in pages: fixed the first time, so a chest never moves away */
function bkEnds(c){var g=c.pg,L=c.ch.length,at=advPage(c),sum=0,left=[],i,s=0;if(Array.isArray(g.b)&&g.b.length===L&&g.b[L-1]===g.n)return g.b;
  for(i=0;i<L;i++){left[i]=i<c.ci?0:Math.max(1,c.ch[i].need-(i===c.ci?advDoneIn(c,i):0));sum+=left[i];}
  g.b=left.map(function(x,j){if(j<c.ci)return Math.round(at*(j+1)/(c.ci+1));s+=x;return j===L-1?g.n:Math.min(g.n-1,Math.max(at+1,Math.round(at+(g.n-at)*s/sum)));});return g.b;}
function bkToday(c){if(c.hb){var h=stepHabit(c);return h?h.id:'';}var t=today(),p=advOpenPlan(c).filter(function(x){return x.d===t;})[0];return p?advStepId(c,p.a):'';}
/* the bookmark goes to page P */
function bkMove(c,P){var g=c.pg,B=bkEnds(c),t=today(),L=c.ch.length,i,h,done;P=Math.max(c.ci?B[c.ci-1]:0,Math.min(g.n,Math.round(P)));
  while(!c.fin&&P>=B[c.ci]){h=c.ch[c.ci];if(!advDoneIn(c,c.ci))c.log.push([t,9,c.ci]);h.need=advDoneIn(c,c.ci);g.from=B[c.ci];g.at=c.log.length;i=c.ci;advSync1(c);if(c.ci===i&&!c.fin)break;}
  c.was=null;if(c.fin){g.from=g.n;g.at=c.log.length;return;}
  g.from=P;g.at=c.log.length;for(i=c.ci;i<L;i++){done=i===c.ci?advDoneIn(c,i):0;c.ch[i].need=done+Math.max(1,Math.ceil((B[i]-(i===c.ci?P:B[i-1]))/g.p));}
  var keep=c.plan.filter(function(p){return advIsDone(c,p);});advWeek(c);c.plan=keep.concat(c.plan.filter(function(p){return !keep.some(function(k){return k.d===p.d;});}));
  c.w=advWeekN(c)-1+Math.max(1,Math.ceil((advTotal(c)-c.log.length)/advRate(c)));advObjs(c);}
/* saving: today's step is ticked too when he read, and pages beyond the plan pay as well, a little, once */
function bkSave(){var c=bkRun(BK.id),R=BK.v,P,was,q,x,xp;if(!c)return;ui.modal=null;bkDay(c);was=bkReal(c);c.pg.real=0;
  if(R>was){q=bkToday(c);if(q&&byId(q)&&!isDone(byId(q)))toggleRec(q);c=bkRun(BK.id);if(!c){render();return;}}
  P=Math.min(R,Math.max(advPage(c)>R?R:0,bkLimit(c)));x=P-Math.max(c.pg.paid|0,advPage(c));xp=x>0?Math.min(30,Math.round(x/c.pg.p*10)):0;c.pg.paid=Math.max(c.pg.paid|0,advPage(c),P);
  if(xp){award(advSk(c),xp,'Read on: '+c.t);actAdd('quest','bk'+c.id+Date.now(),'Read on to '+bkName(c,P),xp,advSk(c).join(','));}
  bkMove(c,P);c.pg.real=R>P?R:0;commit();if(!c.fin&&!c.box.length)toast(R>P?'Great day! '+(R-P)+' of these pages count next time.':xp?'+'+fxs(xp)+' XP for reading on.':'Bookmark on '+bkName(c,R)+'.');}
/* a thicker or thinner book than he said */
function bkResize(c,n){var k=bkK(c),at=Math.min(advPage(c),n*k);n=Math.max(20,Math.min(3000,n|0));if(n*k===c.pg.n)return;delete c.pg.b;advRepage(c,at,n*k);bkMove(c,at);}

/* ---------- on the screen ---------- */
function bkBtn(c){return '<button class="bkb" data-act="bk-open" data-id="'+c.id+'" aria-label="Move your bookmark, now on '+bkName(c,bkReal(c))+'">'+ic('mark')+'<span class="num">'+(bkK(c)>1?bkName(c,bkReal(c)).replace(/^b/,'B'):'Page '+bkReal(c))+'</span></button>';}
function bkRowBtn(q){var c=advOf(q),d=isDone(q);return !c||c.fin?'':c.pg?bkBtn(c)+(d||c.hb?'<small class="muted">'+(d?bkNextGoal(c):bkGoal(c))+'</small>':''):trBtn(c);}
function bkEnd(c,P){var left=c.pg.n-P,d=Math.ceil(left/c.pg.p/advRate(c)*7);if(left<=0)return 'That is the last page!';return 'At your pace you finish '+(d<=1?'tomorrow':'around '+dayLabel(FEAT.addDays(today(),d)))+'.';}
function bkNext(c,P){var B=bkEnds(c),i=c.ci;while(i<B.length&&P>=B[i])i++;return i>=B.length?'':(i>c.ci?(i-c.ci===1?'A chest is':(i-c.ci)+' chests are')+' yours. ':'')+(B[i]-P)+' pages to the '+(i===B.length-1?'finish':'next chest')+'.';}
function bkText(c){var L=bkLimit(c),P=Math.min(BK.v,L);return BK.v>L?'What a day! '+(L-bkDay(c).at)+' pages count today, the other '+(BK.v-L)+' next time you read. '+bkNext(c,P):bkNext(c,P)+' '+bkEnd(c,P);}
SHEETS.book=function(m){var c=bkRun(m.id),a,k,z;if(!c||c.fin)return '';a=bkAt(c,BK.v);k=bkK(c);z=a.b*bkSize(c);
  return '<div class="is-h"><div><h2>Where are you now?</h2><p>'+esc(c.t)+(k>1?', book '+(a.b+1)+' of '+k:'')+'</p></div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>'+
   '<div class="bk"><div class="bk-n"><button class="btn" data-act="bk-add" data-id="-1" aria-label="One page back">\u2212</button><label><span class="sr">Page</span><input id="bk-in" class="num" type="number" inputmode="numeric" min="0" max="'+a.n+'" value="'+a.p+'"></label><button class="btn" data-act="bk-add" data-id="1" aria-label="One page on">+</button></div><div class="bk-of">of <button class="linkb num" data-act="bk-size">'+a.n+' pages</button></div>'+
    (BK.ed?'<div class="bk-sz"><label>My book has<input id="bk-n" type="number" inputmode="numeric" min="20" max="3000" value="'+bkSize(c)+'"></label><button class="btn sm pri" data-act="bk-size-ok">Change</button></div>':'')+
    '<div class="bk-b" style="--p:'+(a.p/a.n*100).toFixed(2)+'%"><i class="bk-pg" aria-hidden="true"></i><input type="range" id="bk-r" min="0" max="'+a.n+'" value="'+a.p+'" aria-label="Drag the bookmark"></div>'+
    '<div class="bk-c">'+[5,10,25].map(function(n){return '<button class="chip" data-act="bk-add" data-id="'+n+'">+'+n+'</button>';}).join('')+'<button class="chip" data-act="bk-fin">'+(k>1?'Finished this book':'Finished it!')+'</button></div><p class="bk-t" aria-live="polite">'+bkText(c)+'</p></div>'+
   '<button class="btn pri full" data-act="bk-save">Save</button>';};
function bkOpen(id){var c=bkRun(id);if(!c||c.fin)return;BK.id=id;BK.ed=false;BK.v=bkReal(c);bkDay(c);ui.modal={type:'book',id:id};render();}
/* while dragging only the numbers change, so the ribbon stays under the finger */
function bkPut(P,from){var c=bkRun(BK.id),a,z,lo,el,b=bkAt(c,BK.v);if(!c)return;lo=c.ci?bkEnds(c)[c.ci-1]:0;BK.v=Math.max(lo,Math.min(c.pg.n,Math.round(P)));a=bkAt(c,BK.v);if(a.b!==b.b){render();return;}
  el=document.getElementById('bk-in');if(el&&from!=='in')el.value=a.p;el=document.getElementById('bk-r');if(el&&from!=='r')el.value=a.p;el=document.querySelector('.bk-b');if(el)el.style.setProperty('--p',(a.p/a.n*100).toFixed(2)+'%');el=document.querySelector('.bk-t');if(el)el.textContent=bkText(c);}
/* after a normal tick: one line that he may ignore */
function bkTold(c){setTimeout(function(){var x=bkRun(c.id);if(!x||x.fin||x.box.length||!x.log.some(function(l){return l[0]===today();})||ui.modal||ui.fighting||document.getElementById('lvup'))return;toast('Bookmark on '+bkName(x,bkReal(x))+'.',true);var t=document.getElementById('toast');if(t)t.insertAdjacentHTML('beforeend',' <button class="tgo" data-act="bk-open" data-id="'+x.id+'">I read more</button>');},1300);}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="bk-"]');if(!b||!state)return;var k=b.dataset.act.slice(3),c=bkRun(BK.id),a;
  if(k==='open'){var t=document.getElementById('toast');if(t)t.className='toast';bkOpen(b.dataset.id);return;}if(!c)return;
  if(k==='add'){bkPut(BK.v+ +b.dataset.id);if(typeof jBuzz==='function')jBuzz(8);}
  else if(k==='fin'){a=bkAt(c,BK.v);bkPut(BK.v-a.p+a.n);bkSave();}
  else if(k==='size'){BK.ed=!BK.ed;render();}
  else if(k==='size-ok'){var n=document.getElementById('bk-n'),v=BK.v;bkResize(c,+n.value||bkSize(c));BK.ed=false;BK.v=Math.min(v,c.pg.n);commit();}
  else if(k==='save')bkSave();});
document.addEventListener('input',function(e){var t=e.target,c;if(t.id!=='bk-r'&&t.id!=='bk-in')return;c=bkRun(BK.id);if(!c)return;var a=bkAt(c,BK.v);bkPut(BK.v-a.p+Math.max(0,Math.min(a.n,+t.value||0)),t.id==='bk-r'?'r':'in');});
