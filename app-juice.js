/* Life Questlog: game feel. Opening a chest as a short event, and small effects when something is ticked off
   (pop, sparks, XP flying to the bar, critical hits, the last habit of the day). Loaded after app-lore.js.
   Everything animates transform and opacity only (Web Animations), lives outside #app so a render never restarts it,
   and removes its own nodes. One switch in Settings turns it off (state.fx === false). No sound. */
'use strict';
function juiceOn(){return !!state&&state.fx!==false;}
function jReduced(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function jCan(){return typeof Element!=='undefined'&&!!Element.prototype.animate;}
function jA(el,kf,o){if(!o.fill)o.fill='both';try{return el.animate(kf,o);}catch(e){return null;}}
function jEl(cls,html,col){var e=document.createElement('div');e.className=cls;if(html)e.innerHTML=html;if(col)e.style.color=col;return e;}
/* a short buzz: the phone's vibration, or the Haptics plugin if the app happens to have it. Never cuts off a timer alarm. */
function jBuzz(p){if(!juiceOn()||(ui.timerAlert&&ui.timerAlert.length))return;
  try{var C=window.Capacitor,H=isNative()&&C.isPluginAvailable&&C.isPluginAvailable('Haptics')&&C.Plugins&&C.Plugins.Haptics;
    if(H&&H.impact){var r=H.impact({style:typeof p==='number'?'LIGHT':'MEDIUM'});if(r&&r.then)r.then(null,function(){});return;}
    if(navigator.vibrate)navigator.vibrate(p);}catch(e){}}
/* n sparks flying out of (x,y) inside host */
function jSparks(host,x,y,n,col,dist,dur,delay){for(var i=0;i<n;i++){var a=(i+Math.random()*0.7)/n*Math.PI*2,d=dist*(0.6+Math.random()*0.4),dx=Math.cos(a)*d,dy=Math.sin(a)*d,s=jEl('j-sp','',col),at='translate3d('+x+'px,'+y+'px,0)';host.appendChild(s);
    jA(s,[{transform:at+' scale(1)',opacity:1},{transform:'translate3d('+(x+dx)+'px,'+(y+dy)+'px,0) scale(.9)',opacity:1,offset:0.55},{transform:'translate3d('+(x+dx*1.15)+'px,'+(y+dy*1.15+8)+'px,0) scale(.2)',opacity:0}],{duration:dur,delay:delay||0,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'}); /* hidden while it waits */
    if(delay)s.style.opacity=0;}}

/* ---------- settings ---------- */
function juiceCard(){var on=juiceOn();return '<div class="card" style="margin-top:12px"><div class="row sp"><div><span class="cap">Effects and vibration</span><p class="small muted" style="margin:4px 0 0">Sparks, chest openings and a tiny buzz when you tick something off.</p></div><button class="jsw" role="switch" data-act="juice-fx" aria-checked="'+on+'" aria-label="Effects and vibration"><i></i></button></div></div>';}

/* ---------- opening a chest ---------- */
/* ui.modal type 'loot' first shows as a closed chest; m.juiced marks it opened, and then the normal loot window is drawn.
   ui.modal stays set the whole time, so level-ups, achievement cards and companion messages keep waiting. */
var JC={m:null,el:null,t:0,run:false,at:0,ts:[]};
var JCOL={common:'#c3cbd6',uncommon:'#58d68d',rare:'#55aaff',ultra:'#c486ff',legendary:'#ffb432',mythic:'#ff5c7a'},JORD=['common','uncommon','rare','ultra','legendary','mythic'];
var JC_SHAKE=620,JC_MAX=2300,JC_FADE=180; /* ms: JC_MAX + JC_FADE stays under 2.5 s */
/* called by modalView on every render; true means the closed chest is showing and no window should be drawn */
function juiceModal(m){if(!m||m.type!=='loot'||m.juiced||!juiceOn()||!jCan()){if(JC.el&&JC.m!==m)jcDrop();return false;}
  if(JC.m!==m)jcShow(m);return true;}
function jcDrop(){JC.ts.forEach(clearTimeout);JC.ts=[];if(JC.el&&JC.el.parentNode)JC.el.remove();JC.el=null;JC.m=null;JC.run=false;}
function jcArt(m){return iaArt(/Monthly|Boss/.test(m.title||'')?'chest-gold':/Weekly|Echo/.test(m.title||'')?'chest-iron':'chest-wood',{size:140},ic('chest'));}
function jcShow(m){jcDrop();JC.m=m;JC.at=performance.now();
  var e=jEl('jc'),art=jcArt(m);e.id='jchest';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label',m.title||'Chest');e.tabIndex=-1;
  e.innerHTML='<div class="jc-tint"></div><div class="jc-in"><div class="cap jc-cap">'+esc(m.title||'Chest')+'</div>'+
    '<div class="jc-box"><div class="jc-sun"></div><div class="jc-beam"></div><div class="jc-sh"><div class="jc-ch"><div class="jc-half jc-base">'+art+'</div><div class="jc-mouth"></div><div class="jc-half jc-lid">'+art+'</div><div class="jc-seam"></div></div></div></div>'+
    '<div class="jc-line"><button type="button" class="jc-tap">Tap to open</button></div></div>';
  JC.el=e;document.body.appendChild(e);
  e.addEventListener('click',jcTap);
  e.addEventListener('keydown',function(k){if(k.key==='Escape'||(JC.run&&(k.key==='Enter'||k.key===' '))){k.preventDefault();jcEnd();}});
  var b=e.querySelector('.jc-tap');try{b.focus({preventScroll:true});}catch(x){}
  jA(e,[{opacity:0},{opacity:1}],{duration:160});
  if(jReduced())return;
  jA(e.querySelector('.jc-sh'),[{transform:'translate3d(0,-70vh,0) scale(1,1.08)'},{transform:'translate3d(0,0,0) scale(1.14,.82)',offset:0.6,easing:'ease-out'},{transform:'translate3d(0,-14px,0) scale(.96,1.05)',offset:0.78,easing:'ease-in'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.5,0,.9,.6)'});
  jA(e.querySelector('.jc-ch'),[{transform:'none'},{transform:'none',offset:0.62},{transform:'rotate(-5deg)',offset:0.68},{transform:'rotate(5deg) translate3d(0,-4px,0)',offset:0.75},{transform:'rotate(-4deg)',offset:0.82},{transform:'rotate(2deg)',offset:0.89},{transform:'none'}],{duration:1700,delay:300,iterations:Infinity});
  jA(b,[{opacity:0,transform:'translate3d(0,8px,0)'},{opacity:1,transform:'none'}],{duration:220,delay:320});}
/* first tap opens, the next one skips to the end */
function jcTap(){if(!JC.el||!JC.m)return;var dt=performance.now()-JC.at;if(JC.run){if(dt>180)jcEnd();return;}if(dt>220)jcOpen();} /* the short waits keep a double tap from opening or skipping by accident */
function jcEnd(){var e=JC.el,m=JC.m;if(!e||!m)return;m.juiced=true;JC.ts.forEach(clearTimeout);JC.ts=[];JC.el=JC.m=null;JC.run=false;
  if(ui.modal===m)render();
  /* the fading layer keeps catching taps for a moment, so a skip tap never lands on "Equip" or closes the loot window */
  jA(e,[{opacity:1},{opacity:0}],{duration:JC_FADE,easing:'ease-out'});setTimeout(function(){if(e.parentNode)e.remove();},JC_FADE+80);}
function jcItems(m){return m.ids.map(function(id){var i=findBag(id),it=i>=0?resolveItem(state.inventory[i],lvl()):null;return {it:it,r:it?JORD.indexOf(it.rarity):-1};}).sort(function(a,b){return a.r-b.r;});} /* the best one comes last */
function jcOpen(){var e=JC.el,m=JC.m,L=jcItems(m),best=Math.max(0,L.length?L[L.length-1].r:0),col=JCOL[JORD[best]],q=function(s){return e.querySelector(s);};
  JC.run=true;JC.at=performance.now();e.classList.add('run');e.style.setProperty('--jc',col);
  var box=q('.jc-box'),y0=box.getBoundingClientRect().top;
  if(jReduced()){jA(q('.jc-tint'),[{opacity:0},{opacity:1}],{duration:240});jBuzz(20);JC.ts.push(setTimeout(jcEnd,300));return;}
  /* the contents enter the page only now */
  var gm=/\+(\d+) gold/.exec(m.note||''),gold=gm?+gm[1]:0,rest=(m.note||'').split(', ').filter(function(x){return x&&!/^\+\d+ gold$/.test(x);});
  q('.jc-line').innerHTML=(gold?'<span class="jc-gold num"><i class="coin"></i><span class="jc-n"><i>+'+gold+'</i><b>+0</b></span></span>':'')+(rest.length?'<span class="jc-rest">'+esc(rest.join(' · '))+'</span>':'');
  var wrap=jEl('jc-items'+(L.length===1?' one':''));
  wrap.innerHTML=L.map(function(x){var it=x.it,r=x.r;if(!it)return '<div class="jc-it" style="--jc:#c3cbd6"><div class="jc-tx"><b>Storage was full</b><span>Sold for gold</span></div></div>';
    return '<div class="jc-it jr'+r+'" style="--jc:'+JCOL[it.rarity]+'"><span class="jc-ic">'+(typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it):GEARICON.svg(it,'gi-n'))+'</span><div class="jc-tx"><span>'+rlabel(it.rarity)+' · '+SLOTNAME[it.slot]+'</span><b>'+esc(it.name)+'</b></div>'+(r>=3?'<i class="jc-shine"></i>':'')+'<i class="jc-fl"></i></div>';}).join('');
  q('.jc-in').appendChild(wrap);
  /* one layout read, then only writes */
  var rows=[].slice.call(wrap.children),er=e.getBoundingClientRect(),br=box.getBoundingClientRect(),dy=y0-br.top,rr=rows.map(function(x){return x.getBoundingClientRect();}),cx=br.left+br.width/2-er.left,cy=br.top+br.height*0.45-er.top;
  var B=JC_SHAKE,fx=jEl('jc-fx');e.appendChild(fx);
  /* shake, with the light of the best rarity leaking out */
  jA(q('.jc-cap'),[{transform:'translate3d(0,'+dy+'px,0)',opacity:1},{transform:'translate3d(0,'+(dy-10)+'px,0)',opacity:0}],{duration:120,delay:B-120}); /* out of the way of the flying lid; the loot window repeats the name */
  jA(box,[{transform:'translate3d(0,'+dy+'px,0)'},{transform:'none'}],{duration:260,delay:B,easing:'cubic-bezier(.2,.9,.3,1)'});
  var kf=[{transform:'none'}],i;for(i=1;i<13;i++){var amp=2+i*0.55,sg=i%2?1:-1;kf.push({transform:'translate3d('+sg*amp+'px,'+(i%3?0:-amp*0.6)+'px,0) rotate('+sg*amp*0.55+'deg) scale('+(1+i*0.007)+')'});}kf.push({transform:'scale(1.1,.88)'});
  q('.jc-ch').getAnimations&&q('.jc-ch').getAnimations().forEach(function(a){a.cancel();});
  jA(q('.jc-ch'),kf,{duration:B,easing:'linear'});
  jA(q('.jc-ch'),[{transform:'scale(1.1,.88)'},{transform:'scale(.92,1.12)',offset:0.35},{transform:'none'}],{duration:260,delay:B,easing:'ease-out',fill:'forwards'});
  jA(q('.jc-tint'),[{opacity:0},{opacity:0.9,offset:0.26},{opacity:1,offset:0.3},{opacity:0.55}],{duration:JC_MAX});
  jA(q('.jc-seam'),[{opacity:0,transform:'scaleX(.1)'},{opacity:1,transform:'scaleX(.8)',offset:0.4},{opacity:1,transform:'scaleX(1.12)',offset:0.92},{opacity:0,transform:'scaleX(1.25)'}],{duration:B+40});
  jA(q('.jc-sun'),[{opacity:0,transform:'scale(.35) rotate(0deg)'},{opacity:0.45,transform:'scale(.55) rotate(6deg)',offset:0.1},{opacity:0.9,transform:'scale(.78) rotate(14deg)',offset:0.26},{opacity:0.95,transform:'scale(1.05) rotate(20deg)',offset:0.32},{opacity:best>=3?0.8:0.45,transform:'scale(1) rotate(62deg)'}],{duration:JC_MAX});
  /* burst: the lid flies off, light and sparks come out */
  jA(q('.jc-lid'),[{transform:'none',opacity:1},{transform:'translate3d(16px,-74px,0) rotate(16deg)',opacity:1,offset:0.5},{transform:'translate3d(34px,-96px,0) rotate(38deg) scale(.9)',opacity:0}],{duration:480,delay:B,easing:'cubic-bezier(.15,.8,.4,1)'});
  jA(q('.jc-mouth'),[{opacity:0},{opacity:1}],{duration:50,delay:B});
  jA(q('.jc-beam'),[{opacity:0,transform:'scaleY(.2)'},{opacity:1,transform:'scaleY(1.1)',offset:0.2},{opacity:0.6,transform:'scaleY(1)'}],{duration:600,delay:B,easing:'ease-out'});
  jSparks(fx,cx,cy,10+best*2,col,110+best*12,560,B);
  if(best>=4){var fl=jEl('jc-flash');e.insertBefore(fl,q('.jc-in'));jA(fl,[{opacity:0},{opacity:0.75,offset:0.2},{opacity:0}],{duration:320,delay:B});}
  /* gold counts up */
  if(gold){jA(q('.jc-gold'),[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.12)',offset:0.6},{opacity:1,transform:'none'}],{duration:240,delay:B+60});
    var nb=q('.jc-n b'),t0=0,step=function(ts){if(!nb.isConnected||!JC.run)return;if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/480);nb.textContent='+'+Math.round(gold*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);};
    JC.ts.push(setTimeout(function(){requestAnimationFrame(step);},B+80));}
  if(rest.length)jA(q('.jc-rest'),[{opacity:0,transform:'translate3d(0,6px,0)'},{opacity:1,transform:'none'}],{duration:200,delay:B+360});
  /* items: a spark shoots from the chest to its place, and the card flips open there */
  var gap=Math.min(240,900/Math.max(1,rows.length)),s0=B+240,last=s0;
  rows.forEach(function(row,i){var r=L[i].r,c=r>=0?JCOL[JORD[r]]:JCOL.common,at=s0+i*gap,b=rr[i],ix=b.left+b.width/2-er.left,iy=b.top+b.height/2-er.top,o=jEl('j-orb','',c);last=at;fx.appendChild(o);o.style.opacity=0;
    jA(o,[{transform:'translate3d('+cx+'px,'+cy+'px,0) scale(.6)',opacity:1},{transform:'translate3d('+ix+'px,'+iy+'px,0) scale(1.3)',opacity:1,offset:0.9},{transform:'translate3d('+ix+'px,'+iy+'px,0) scale(2)',opacity:0}],{duration:130,delay:at,easing:'ease-in',fill:'none'});
    jA(row,[{opacity:0,transform:'perspective(700px) rotateX(-95deg) scale(.7)'},{opacity:1,transform:'perspective(700px) rotateX(18deg) scale('+(1.02+Math.max(0,r)*0.008)+')',offset:0.6},{opacity:1,transform:'perspective(700px) rotateX(0deg) scale(1)'}],{duration:280,delay:at+100,easing:'ease-out'});
    var fl=row.querySelector('.jc-fl');if(fl)jA(fl,[{opacity:0.95},{opacity:0}],{duration:260,delay:at+190});
    if(r>=2)jSparks(fx,ix,iy,r>=5?14:r===4?11:r===3?8:4,c,b.width*(r>=4?0.62:0.5),420,at+190);
    if(r>=3){var sh=row.querySelector('.jc-shine');jA(sh,[{transform:'translate3d(-130%,0,0) skewX(-18deg)'},{transform:'translate3d(430%,0,0) skewX(-18deg)'}],{duration:420,delay:at+240,easing:'ease-in-out'});}
    if(r>=4)for(var k=0;k<(r===5?2:1);k++){var rg=jEl('jc-ring','',c);rg.style.cssText+=';left:'+(b.left-er.left)+'px;top:'+(b.top-er.top)+'px;width:'+b.width+'px;height:'+b.height+'px;opacity:0';fx.appendChild(rg);
      jA(rg,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale('+(1.1+k*0.06)+','+(1.5+k*0.3)+')'}],{duration:380,delay:at+180+k*110,easing:'ease-out',fill:'none'});}
    if(r>=3)JC.ts.push(setTimeout(function(){jBuzz(r>=4?[20,30,45]:18);},at+180));});
  jBuzz([8,60,8,50,10,40,12,30,14]);JC.ts.push(setTimeout(function(){jBuzz(35);},B));
  JC.ts.push(setTimeout(jcEnd,Math.min(JC_MAX,last+900)));}

/* ---------- ticking something off ---------- */
/* juiceTick runs inside toggleRec and shardToggle, before they save: it decides the critical hit and the end of the day.
   state.crit = {d: day, ids: items that already hit today, fin: the finish was shown}. The roll is a hash of day and item,
   so ticking again gives the same answer, and an item that paid never pays twice. */
var JT={cap:null,pend:null,q:[],t:0,live:0},CRIT_MAX=3,CRIT_ONE_IN=10,CRIT_SH=2;
function critHit(day,key){var h=hashStr('crit|'+day+'|'+key);h=Math.imul(h^(h>>>15),2246822519);h=(h^(h>>>13))>>>0;return h%CRIT_ONE_IN===0;}
function critDay(){var t=today(),c=state.crit;if(!c||typeof c!=='object'||c.d!==t||!Array.isArray(c.ids))c=state.crit={d:t,ids:[],fin:0};return c;}
function critGold(){return Math.max(8,Math.round(8*goldLf()));}
function juiceTick(key,done,xp,daily){if(!done){JT.pend=null;return;}
  var c=critDay(),p={xp:xp||0,crit:'',fin:0};
  if(c.ids.length<CRIT_MAX&&c.ids.indexOf(key)<0&&critHit(c.d,key)){c.ids.push(key);
    if(unlocked('forge')&&hashStr(key+c.d)%2){state.shards+=CRIT_SH;p.crit='+'+CRIT_SH+' forge shards';}else{var g=critGold();state.gold+=g;p.crit='+'+g+' gold';}}
  if(daily&&!c.fin){var hs=agenda(c.d).all.filter(function(i){return i.t==='h';});if(hs.length&&hs.every(function(i){return i.done;})){c.fin=1;p.fin=hs.length;}}
  JT.pend=p;}
function jLayer(){var e=document.getElementById('jfx');if(!e){e=jEl('jfx');e.id='jfx';document.body.appendChild(e);}return e;}
function jGroup(ms){var g=jEl('jfx-g');jLayer().appendChild(g);setTimeout(function(){g.remove();},ms);return g;}
function jBar(){var i=document.querySelector('#app .xpl .bar i');return i;}
var JACT=/^(toggle|ev-toggle|task-toggle|gc-tick|pj-tt)$/;
function jKey(b){return b.dataset.act+'|'+(b.dataset.id||'')+'|'+(b.dataset.tid||'');}
/* before the app handles the tap: remember where the box was, because the list is rebuilt and re-ordered */
document.addEventListener('click',function(e){JT.cap=null;JT.pend=null;if(!juiceOn()||!e.target.closest)return;var b=e.target.closest('.check[data-act]');
  if(!b||!JACT.test(b.dataset.act)||b.getAttribute('aria-pressed')==='true')return;var r=b.getBoundingClientRect();if(!r.width)return;
  JT.cap={key:jKey(b),act:b.dataset.act,l:r.left,t:r.top,w:r.width,h:r.height,L:lvl(),pct:BOSS.progress(state.xp,lvlCap()).pct||0};},true);
/* after the app handled it (this file loads after app-input.js, so this listener runs last) */
document.addEventListener('click',function(e){var c=JT.cap,p=JT.pend,b=e.target.closest?e.target.closest('[data-act="juice-fx"]'):null;JT.cap=JT.pend=null;if(!state)return;
  if(b){state.fx=!juiceOn();commit();if(state.fx){jBuzz(12);var n=document.querySelector('.jsw');if(n&&!jReduced()&&jCan()){var r=n.getBoundingClientRect();jSparks(jGroup(400),r.left+r.width/2,r.top+r.height/2,8,'var(--accent)',44,340);}}var f=document.querySelector('.jsw');if(f)f.focus({preventScroll:true});return;}
  if(c&&!p&&c.act==='pj-tt'){var el=jFind(c);if(el&&el.getAttribute('aria-pressed')==='true')p={xp:0,crit:'',fin:0};}
  if(!p)return;
  if(!juiceOn()||!jCan()){if(p.crit)toast(($('#toast').textContent||'')+' · Critical hit! '+p.crit);return;} /* effects off: the reward still counts, said in the toast */
  jBuzz(12);
  if(c&&!jReduced())jTickFx(c,p);
  if(p.crit)jQueue({k:'crit',c:c,txt:p.crit});
  if(p.fin)jQueue({k:'fin',n:p.fin});});
function jFind(c){var l=document.querySelectorAll('.check[data-act="'+c.act+'"]'),i;for(i=0;i<l.length;i++)if(jKey(l[i])===c.key)return l[i];return null;}
/* the lowest point an effect may start at: above a toast or companion message that is showing */
function jFloor(){var y=innerHeight-96,t=$('#toast'),b=document.getElementById('cbub');if(t&&/show/.test(t.className))y=Math.min(y,t.offsetTop-8);if(b&&!b.hidden&&b.classList.contains('in'))y=Math.min(y,b.offsetTop-8);return y;}
function jTickFx(c,p){
  /* reads */
  var own=jFind(c),or=own?own.getBoundingClientRect():null,same=or&&Math.abs(or.top-c.t)<4&&Math.abs(or.left-c.l)<4,cx=c.l+c.w/2,cy=c.t+c.h/2,bar=jBar(),bi=bar?bar.parentNode.getBoundingClientRect():null,lv=!!document.getElementById('lvup'),fl=jFloor(),
    vis=bi&&bi.top>8&&bi.bottom<innerHeight-90,now=BOSS.progress(state.xp,lvlCap()).pct||0,from=lvl()>c.L?0:c.pct;
  /* writes */
  var g=jGroup(440),pop=own;JT.live++;setTimeout(function(){JT.live--;},400);
  if(!same){pop=jEl('check j-ghost',ic('check'));pop.setAttribute('aria-pressed','true');pop.setAttribute('aria-hidden','true');pop.style.cssText='left:'+c.l+'px;top:'+c.t+'px;width:'+c.w+'px;height:'+c.h+'px';g.appendChild(pop);}
  jA(pop,same?[{transform:'scale(.7)'},{transform:'scale(1.32)',offset:0.45},{transform:'none'}]:[{transform:'scale(.7)',opacity:1},{transform:'scale(1.32)',opacity:1,offset:0.5},{transform:'scale(1.1)',opacity:0}],{duration:240,easing:'ease-out',fill:same?'none':'both'});
  if(JT.live<4)jSparks(g,cx,cy,7,'var(--accent)',34,320);
  if(p.xp>0&&!lv){var f=jEl('j-xp num','+'+fxs(p.xp,c.L)+' XP'),x0=Math.max(54,cx),y0=Math.min(cy-22,fl-14),tx=vis?bi.left+bi.width*Math.max(0.06,now/100):x0+8,ty=vis?bi.top+bi.height/2:Math.max(30,y0-84),T=function(x,y,s){return 'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) scale('+s+')';};
    f.setAttribute('aria-hidden','true');g.appendChild(f);
    jA(f,[{transform:T(x0,y0+10,0.6),opacity:0},{transform:T(x0,y0-12,1.12),opacity:1,offset:0.3},{transform:T(x0+4,y0-20,1),opacity:1,offset:0.55},{transform:T(tx,ty,vis?0.6:0.9),opacity:vis?1:0,offset:0.88},{transform:T(tx,ty,vis?0.8:0.9),opacity:0}],{duration:380,easing:'ease-in-out'});}
  if(bar&&vis&&now>0&&!lv)jA(bar,[{transform:'scaleX('+Math.max(0,Math.min(1,from/now))+')'},{transform:'none'}],{duration:150,delay:230,easing:'ease-out',fill:'backwards'});}

/* critical hit and end of the day: one at a time, and only when nothing else is on screen */
function jBusy(){return !!ui.modal||!!ui.fighting||!!LVHOLD||!!document.getElementById('lvup')||(typeof CEL!=='undefined'&&(CEL.on||CEL.q.length>0))||(typeof SHEET!=='undefined'&&SHEET.open)||TR.on||!!state.tickHint||document.hidden;}
function jQueue(o){o.at=Date.now();JT.q.push(o);if(!JT.t)JT.t=setTimeout(function(){JT.t=0;jNext();},o.k==='crit'?190:400);} /* after the XP has left the box */
function jNext(){if(JT.t||!JT.q.length)return;var o=JT.q[0];
  if(jBusy()){JT.t=setTimeout(function(){JT.t=0;jNext();},250);return;}
  JT.q.shift();if(!juiceOn()||Date.now()-o.at>30000){jNext();return;}
  var ms=o.k==='crit'?jCrit(o):jFin(o);JT.t=setTimeout(function(){JT.t=0;jNext();},ms);}
function jCrit(o){var D=1050,g=jGroup(D+40),red=jReduced(),W=innerWidth,fl=jFloor(),near=o.c&&Date.now()-o.at<600,
    s=jEl('j-crit','<b>Critical hit!</b><span>'+esc(o.txt)+'</span>');s.setAttribute('role','status');g.appendChild(s);
  var sw=s.offsetWidth,sh=s.offsetHeight,x=near?Math.min(W-sw/2-14,o.c.l+o.c.w+sw/2+10):W/2,y=near?Math.max(sh/2+20,Math.min(fl-sh/2-14,o.c.t-sh/2-8)):innerHeight*0.42,at='translate3d('+(x-sw/2)+'px,'+(y-sh/2)+'px,0) ';
  if(red){jA(s,[{transform:at,opacity:0},{transform:at,opacity:1,offset:0.12},{transform:at,opacity:1,offset:0.85},{transform:at,opacity:0}],{duration:D});return D;}
  jBuzz([16,40,34]);
  var r=jEl('j-burst');g.insertBefore(r,s);jA(r,[{transform:'translate3d('+x+'px,'+y+'px,0) scale(.2) rotate(0deg)',opacity:0},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1) rotate(16deg)',opacity:0.9,offset:0.2},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1.08) rotate(40deg)',opacity:0}],{duration:D-150});
  jSparks(g,x,y,14,'#ffb432',Math.max(90,sw*0.62),620,60);
  jA(s,[{transform:at+'scale(.2) rotate(-16deg)',opacity:0},{transform:at+'scale(1.18) rotate(-6deg)',opacity:1,offset:0.13},{transform:at+'scale(1) rotate(-3deg)',opacity:1,offset:0.22},{transform:at+'scale(1) rotate(-3deg)',opacity:1,offset:0.82},{transform:at+'translate3d(0,-14px,0) scale(.94) rotate(-3deg)',opacity:0}],{duration:D});return D;}
var JFIN=['The couch has lost.','Tomorrow-you says thanks.','The bosses are getting nervous.','Go do something silly now.'];
function jFin(o){var D=1700,g=jGroup(D+40),red=jReduced(),W=innerWidth,H=innerHeight,s=jEl('j-crit j-fin','<b>Day cleared!</b><span>'+(o.n>1?'All '+o.n+' habits done.':'Habit done.')+'<br>'+JFIN[hashStr(today())%JFIN.length]+'</span>');s.setAttribute('role','status');g.appendChild(s);
  var sw=s.offsetWidth,sh=s.offsetHeight,x=W/2,y=H*0.42,at='translate3d('+(x-sw/2)+'px,'+(y-sh/2)+'px,0) ',i,C=['#ffb432','#55aaff','#58d68d','#c486ff','#ff5c7a'];
  if(red){jA(s,[{transform:at,opacity:0},{transform:at,opacity:1,offset:0.1},{transform:at,opacity:1,offset:0.88},{transform:at,opacity:0}],{duration:D});return D;}
  jBuzz([14,50,14,50,40]);
  var r=jEl('j-burst big');g.insertBefore(r,s);jA(r,[{transform:'translate3d('+x+'px,'+y+'px,0) scale(.2) rotate(0deg)',opacity:0},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1) rotate(12deg)',opacity:0.85,offset:0.16},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1.05) rotate(40deg)',opacity:0}],{duration:D-200});
  for(i=0;i<28;i++){var p=jEl('j-cf','',C[i%5]),a=Math.PI*(1.05+0.9*(i+Math.random()*0.6)/28),d=H*(0.16+Math.random()*0.16),dx=Math.cos(a)*Math.min(d,W*0.5)*1.25,dy=Math.sin(a)*d,sp=(Math.random()*2-1)*620;g.insertBefore(p,s);
    jA(p,[{transform:'translate3d('+x+'px,'+y+'px,0) rotate(0deg) scale(.4)',opacity:1,easing:'cubic-bezier(.1,.8,.3,1)'},{transform:'translate3d('+(x+dx)+'px,'+(y+dy)+'px,0) rotate('+sp*0.4+'deg)',opacity:1,offset:0.35,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translate3d('+(x+dx*1.2)+'px,'+(y+H*0.3+Math.random()*60)+'px,0) rotate('+sp+'deg)',opacity:0}],{duration:1250+Math.random()*350});}
  jA(s,[{transform:at+'scale(.3)',opacity:0},{transform:at+'scale(1.12)',opacity:1,offset:0.1},{transform:at,opacity:1,offset:0.17},{transform:at,opacity:1,offset:0.88},{transform:at+'translate3d(0,-16px,0)',opacity:0}],{duration:D});return D;}
