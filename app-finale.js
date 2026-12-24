/* Life Questlog: the finale of a big quest. The biggest moment in the app: its own hall, its own chest (nowhere else to be seen), the hero beside it and the whole theme.
   questFinale({title,area,days,done,total,chapters,items:[bag ids],unique:{name,...},onEnd:fn})
     chapters: a number or a list; unique: a gear item, or {name, sub, img (address of a picture), rarity}. Everything except title may be left out.
     The items must already be in the bag: this only shows them. onEnd runs once, after the last tap, when the screen is gone.
   Two taps: one opens the chest, one leaves. A tap in between skips to the end. questFinaleDemo() shows an example without changing anything.
   Loaded after app-juice.js and built from its chest parts. Transform and opacity only. */
'use strict';
var QF={el:null,o:null,st:0,at:0,ts:[],snd:null,plan:null,raf:0};
var QF_B=2400,QF_HOLD=430,QF_COL=['#7fb7ff','#55aaff','#c486ff','#ffb432','#fff0c0','#8ff5e6'],QF_DONE=QF_B+5400; /* the last chord of the theme */
function qfPlan(n){var P={r:5,B:QF_B,quiet:QF_B-QF_HOLD,land:QF_B+1800,end:QF_DONE+600,hits:[],steps:[]},t=60,i;while(t<P.quiet-45){P.hits.push(Math.round(t));t+=165-105*(t/P.quiet);}for(i=1;i<=n;i++)P.steps.push(Math.round(P.quiet*(0.12+0.8*i/n)));return P;}
/* the hero as a picture, turned to the chest: one drawing, so the show itself stays smooth. Without 3D the flat hero stands there */
function qfHero(put){if(!viewerOk())return put('');var h=document.createElement('div'),i=null,u='';h.style.cssText='position:fixed;left:-999px;top:0;width:260px;height:340px;visibility:hidden';document.body.appendChild(h);
  try{var c=heroCfg();c.companion=null;c.world='';i=VIEWER.create(h,{theme:'dark'});if(i){i.pause();i.setAutoRotate(false);i.set(c);i.setAzimuth(-0.55);u=viewerDrew(i)?i.snapshot():'';}}catch(e){u='';}
  try{if(i)i.destroy();}catch(e){}h.remove();put(/^data:image\/png/.test(u)?u:'');}
function qfStar(){return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2 61 39 98 50 61 61 50 98 39 61 2 50 39 39z" fill="#8a5a17"/><path d="M50 2 61 39 50 50zM98 50 61 61 50 50zM50 98 39 61 50 50zM2 50 39 39 50 50z" fill="#ffe9a8"/><path d="M50 2 39 39 50 50zM98 50 61 39 50 50zM50 98 61 61 50 50zM2 50 39 61 50 50z" fill="#d99a2e"/><path d="M50 30 66 50 50 70 34 50z" fill="#1f6f78"/><path d="M50 30 66 50H34z" fill="#8ff5e6"/><path d="M50 30 50 50 34 50z" fill="#d8fff6"/></svg>';}
function qfPic(it){return typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it):GEARICON.svg(it,'gi-n');}
function qfNum(v){return typeof v==='number'&&isFinite(v)&&v>=0?Math.round(v):null;}
function questFinale(o){o=o||{};if(QF.el)qfClose(true);var red=jReduced(),calm=red||!juiceOn()||!jCan(),e=jEl('qf'),ch=Array.isArray(o.chapters)?o.chapters.length:qfNum(o.chapters)||0,stars=Math.min(8,Math.max(3,ch||4)),
    days=qfNum(o.days),done=qfNum(o.done),tot=qfNum(o.total),U=o.unique||null,L=(o.items||[]).map(function(id){var i=findBag(id);return i>=0?resolveItem(state.inventory[i],lvl()):null;}).filter(function(it){return it&&!(U&&(it.id===U.id&&U.id||it.mythic&&it.mythic===U.mythic));}).sort(function(a,b){return JORD.indexOf(a.rarity)-JORD.indexOf(b.rarity);}),
    facts=[done!=null&&tot?'<b>'+done+'</b> of '+tot+' done':done!=null?'<b>'+done+'</b> done':'',ch?'<b>'+ch+'</b> chapter'+(ch===1?'':'s'):''].filter(Boolean).join('<i></i>'),i,s='';
  for(i=0;i<stars;i++)s+='<i class="qf-st"><b></b></i>';
  e.id='qfin';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Quest complete: '+(o.title||''));e.tabIndex=-1;
  e.innerHTML='<div class="qf-sc"><div class="qf-bg"></div><div class="qf-sun"></div><div class="qf-dim"></div>'+
    '<div class="qf-head"><div class="qf-cap">'+(o.area?esc(capF(String(o.area)))+' · ':'')+'Quest complete</div><h2 class="qf-t'+(String(o.title||'').length>34?' long':'')+'">'+esc(o.title||'Quest complete')+'</h2>'+(days!=null?'<div class="qf-days num"><b>'+days+'</b> day'+(days===1?'':'s')+'</div>':'')+(facts?'<div class="qf-facts num">'+facts+'</div>':'')+'</div>'+
    '<div class="qf-stars" aria-hidden="true">'+s+'</div>'+
    '<div class="qf-floor"><div class="qf-hero"></div><div class="qf-chest"><div class="jc-rays"></div><div class="jc-ch">'+jcFrame('quest',0,'jc-b0')+'</div><div class="jc-beam"></div><div class="jc-mouth"></div></div></div>'+
    '<div class="qf-won"></div><div class="jc-flash qf-fl"></div><div class="jc-fx"></div></div><button type="button" class="jc-tap qf-go">Open the chest</button>';
  /* the reward and the loot are in the page from the start of the opening, not before */
  QF.html=(U?'<div class="qf-u"><div class="qf-up"><i class="qf-ug"></i>'+(U.img?'<img src="'+esc(U.img)+'" alt="">':U.slot?qfPic(U):qfStar())+'</div><div class="qf-ut"><span>'+esc(U.sub||'Only for this quest')+'</span><b>'+esc(U.name||'Quest trophy')+'</b></div></div>':'')+
    (L.length?'<div class="qf-loot'+(L.length>4?' many':'')+'">'+L.map(function(it){return '<div class="qf-it" style="--jc:'+(JCOL[it.rarity]||JCOL.common)+'"><span>'+qfPic(it)+'</span><b>'+esc(it.name)+'</b><em>'+rlabel(it.rarity)+'</em><i class="jc-fl"></i></div>';}).join('')+'</div>':'');
  QF.el=e;QF.o=o;QF.st=calm?3:0;QF.at=performance.now();QF.stars=stars;QF.calm=calm;document.body.appendChild(e);jcLoad('quest');
  var hero=function(u){var h=e.querySelector('.qf-hero');if(h)h.innerHTML=u?'<img src="'+u+'" alt="">':heroSvg();};
  e.addEventListener('click',qfTap);e.addEventListener('keydown',function(k){if(k.key==='Escape'){k.preventDefault();qfTap();}else if(k.key==='Tab'){k.preventDefault();e.querySelector('.qf-go').focus();}});
  var b=e.querySelector('.qf-go');try{b.focus({preventScroll:true});}catch(x){}
  if(calm){hero('');setTimeout(function(){if(QF.el===e)qfHero(hero);},60);qfFinal();jA(e,[{opacity:0},{opacity:1}],{duration:260});jSnd('motif',{r:5});jBuzz(40);return;}
  if(typeof SND!=='undefined')SND.warm();
  jA(e,[{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'});e.querySelector('.qf-sc').style.visibility='hidden';
  /* the dark comes first, the hero is drawn behind it, then the hall appears */
  QF.ts.push(setTimeout(function(){qfHero(hero);if(QF.el!==e)return;var im=e.querySelector('.qf-hero img');var go=function(){if(QF.el===e&&!QF.in){QF.in=1;qfIntro();}};QF.in=0;if(im&&im.decode)im.decode().then(go,go);else go();setTimeout(go,900);},300));}
function qfIntro(){var e=QF.el,q=function(s){return e.querySelector(s);},t0=performance.now(),H=innerHeight;QF.at=t0;QF.st=1;q('.qf-sc').style.visibility='';
  jA(q('.qf-bg'),[{transform:'scale(1.22)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:0.35},{transform:'none',opacity:1}],{duration:2000,easing:'cubic-bezier(.2,.6,.2,1)'});
  jA(q('.qf-cap'),[{opacity:0,transform:'translate3d(0,10px,0)'},{opacity:1,transform:'none'}],{duration:350,delay:300});
  jA(q('.qf-t'),[{opacity:0,transform:'scale(1.35)'},{opacity:1,transform:'none'}],{duration:480,delay:480,easing:'cubic-bezier(.2,.9,.3,1)'});
  var d=q('.qf-days'),f=q('.qf-facts');if(d){jA(d,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.12)',offset:0.6},{opacity:1,transform:'none'}],{duration:340,delay:820});
    var n=d.querySelector('b'),to=+n.textContent,step=function(){if(QF.el!==e||QF.st!==1)return;var k=Math.max(0,Math.min(1,(performance.now()-t0-820)/600));n.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);};step();}
  if(f)jA(f,[{opacity:0},{opacity:1}],{duration:300,delay:1100});
  jA(q('.qf-stars'),[{opacity:0},{opacity:1}],{duration:300,delay:1250});
  jA(q('.qf-hero'),[{opacity:0,transform:'translate3d(-46px,0,0)'},{opacity:1,transform:'none'}],{duration:600,delay:420,easing:'cubic-bezier(.2,.8,.3,1)'});
  /* the chest comes down the light and lands with its full weight */
  var LAND=1080;jA(q('.qf-chest .jc-ch'),[{opacity:0,transform:'translate3d(0,'+(-H*0.62)+'px,0) scale(.9,1.08)'},{opacity:1,transform:'translate3d(0,'+(-H*0.5)+'px,0) scale(.92,1.06)',offset:0.14},{opacity:1,transform:'translate3d(0,0,0) scale(1.1,.86)',offset:0.72,easing:'ease-out'},{opacity:1,transform:'translate3d(0,-10px,0) scale(.98,1.03)',offset:0.86},{opacity:1,transform:'none'}],{duration:560,delay:LAND-403,easing:'cubic-bezier(.6,0,.95,.6)'});
  jA(q('.qf-sc'),[0,7,-5,4,-2,0].map(function(y){return {transform:'translate3d(0,'+y+'px,0)'};}),{duration:320,delay:LAND,fill:'none'});
  var c=qfAt('.qf-chest');jSparks(q('.jc-fx'),c.x,c.y+c.h*0.3,14,'#8ff5e6',150,520,LAND);
  jA(q('.qf-go'),[{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'none'}],{duration:260,delay:1560});
  jA(q('.qf-chest'),[{transform:'none'},{transform:'none',offset:0.7},{transform:'rotate(-2.5deg) translate3d(0,-3px,0)',offset:0.76},{transform:'rotate(2.5deg)',offset:0.83},{transform:'rotate(-1deg)',offset:0.9},{transform:'none'}],{duration:1900,delay:1900,iterations:Infinity});
  jSnd('land',{metal:1,t:t0+LAND});QF.ts.push(setTimeout(function(){jBuzz([60,40,18]);},LAND));}
function qfAt(s){var a=QF.el.getBoundingClientRect(),b=QF.el.querySelector(s).getBoundingClientRect();return {x:b.left+b.width/2-a.left,y:b.top+b.height/2-a.top,w:b.width,h:b.height};}
/* 0 dark, 1 waiting for the tap, 2 the chest opens, 3 everything stands there */
function qfTap(){if(!QF.el)return;var dt=performance.now()-QF.at;if(QF.st===1&&dt>450)qfOpen();else if(QF.st===2&&dt>250)qfSkip();else if(QF.st===3&&dt>350)qfClose();}
function qfOpen(){var e=QF.el,q=function(s){return e.querySelector(s);},all=function(s){return [].slice.call(e.querySelectorAll(s));},P=QF.plan=qfPlan(QF.stars),dn=q('.qf-days b'),B=P.B,go=q('.qf-go'),i;
  /* arrived early? put the hall in its place first */
  e.getAnimations&&e.getAnimations({subtree:true}).forEach(function(a){try{if(a.effect.getComputedTiming().endTime===Infinity)a.cancel();else a.finish();}catch(x){}});
  if(dn)dn.textContent=qfNum(QF.o.days);QF.ts.forEach(clearTimeout);QF.ts=[];QF.st=2;QF.at=performance.now();e.classList.add('run');
  QF.snd=jSnd('finale',{r:5,B:B,quiet:P.quiet,hits:P.hits,steps:P.steps,metal:4,t:QF.at});
  /* buzz: the rattle, silence, the hit, and the theme in the hand */
  var n=P.hits.length,ev=P.hits.map(function(h,i){return [h,Math.round(8+i/n*34)];}),bt=400;ev.push([B,160]);[[0.5,40],[1.25,18],[1.5,90],[3,30],[3.5,44],[4.25,18],[4.5,110],[6,30],[6.5,40],[7.25,18],[7.5,80],[9,50],[11,90],[13,40],[13.5,260]].forEach(function(x){ev.push([B+x[0]*bt,x[1]]);});jBuzz(jPat(ev));
  go.blur();e.focus({preventScroll:true});jA(go,[{opacity:1},{opacity:0,transform:'translate3d(0,10px,0)'}],{duration:180});go.disabled=true;
  var won=q('.qf-won');won.innerHTML=QF.html;
  var cols=QF_COL.slice(0,Math.min(6,QF.stars+1));while(cols.length<QF.stars+1)cols.splice(1,0,QF_COL[0]);
  jcLayers(q('.jc-ch'),q('.jc-rays'),'quest',cols);q('.jc-b0').remove();
  var c=qfAt('.qf-chest'),W=innerWidth,H=innerHeight,fx=q('.jc-fx'),sc=q('.qf-sc'),cx=c.x,cy=c.y,u=q('.qf-up'),up=u?qfAt('.qf-up'):null,its=all('.qf-it').map(function(x){var a=e.getBoundingClientRect(),b=x.getBoundingClientRect();return {el:x,x:b.left+b.width/2-a.left,y:b.top+b.height/2-a.top};});
  var T=P.end,k=function(ms){return Math.min(1,ms/T);};
  jcBurst({plan:P,host:q('.jc-ch'),rays:q('.jc-rays'),sc:sc,tier:'quest',from:'quest'});
  /* each chapter lights its star, and each star feeds the chest */
  all('.qf-st').forEach(function(s,i){var t=P.steps[i],b=s.getBoundingClientRect(),a=e.getBoundingClientRect(),x=b.left+b.width/2-a.left,y=b.top+b.height/2-a.top,o=jEl('j-orb','',cols[i+1]);s.style.setProperty('--sc',cols[i+1]);
    jA(s.firstChild,[{opacity:0,transform:'scale(.2) rotate(-90deg)'},{opacity:1,transform:'scale(1.9) rotate(0deg)',offset:0.4},{opacity:1,transform:'none'}],{duration:380,delay:t-150,easing:'ease-out'});
    fx.appendChild(o);o.style.opacity=0;jA(o,[{transform:'translate3d('+x+'px,'+y+'px,0) scale(1)',opacity:1},{transform:'translate3d('+cx+'px,'+cy+'px,0) scale(1.6)',opacity:1}],{duration:150,delay:t-150,easing:'cubic-bezier(.5,0,1,.6)',fill:'none'});jSparks(fx,cx,cy,5+i,cols[i+1],110+i*14,380,t);});
  jA(q('.qf-stars'),[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.3)'}],{duration:260,delay:B});
  jA(q('.qf-dim'),[{opacity:0,offset:0},{opacity:0.62,offset:k(P.quiet)},{opacity:0.78,offset:k(B-8)},{opacity:0,offset:k(B+50)},{opacity:0,offset:k(B+1500)},{opacity:0.34,offset:1}],{duration:T});
  jA(q('.qf-bg'),[{transform:'none',offset:0},{transform:'scale(1.07)',offset:k(P.quiet)},{transform:'scale(1.07)',offset:k(B)},{transform:'scale(1.16)',offset:k(B+120)},{transform:'scale(1.02)',offset:1}],{duration:T,easing:'linear'});
  jA(q('.qf-chest'),[{transform:'none',offset:0},{transform:'scale(1.16)',offset:k(P.quiet)},{transform:'scale(1.2)',offset:k(B)},{transform:'scale(1.24)',offset:k(B+90)},{transform:'none',offset:k(B+1500)},{transform:'none',offset:1}],{duration:T});
  jA(q('.qf-hero'),[{transform:'none',offset:0},{transform:'translate3d(-5px,0,0) rotate(-1deg)',offset:k(B)},{transform:'translate3d(-16px,2px,0) rotate(-4deg)',offset:k(B+110)},{transform:'none',offset:k(B+900)},{transform:'none',offset:k(B+5400)},{transform:'translate3d(0,-20px,0)',offset:k(B+5520)},{transform:'none',offset:1}],{duration:T,easing:'linear'});
  /* the title makes room for what comes out of the chest */
  jA(q('.jc-flash'),[{opacity:0},{opacity:1,offset:0.1},{opacity:0.85,offset:0.2,easing:'cubic-bezier(.1,.7,.4,1)'},{opacity:0}],{duration:420,delay:B});
  jA(q('.qf-sun'),[{opacity:0,transform:'scale(.2)',offset:0},{opacity:0,transform:'scale(.2)',offset:k(B-1)},{opacity:0.7,transform:'scale(1) rotate(10deg)',offset:k(B+200)},{opacity:0.4,transform:'scale(1) rotate(46deg)',offset:k(B+3000)},{opacity:0.8,transform:'scale(1.12) rotate(76deg)',offset:k(B+5450)},{opacity:0.5,transform:'scale(1) rotate(84deg)',offset:1}],{duration:T});
  jA(q('.jc-mouth'),[{opacity:0},{opacity:1,offset:0.1},{opacity:0.55}],{duration:1500,delay:B});
  jA(q('.jc-beam'),[{opacity:0,transform:'scale(.4,.1)'},{opacity:1,transform:'scale(1.3,1.15)',offset:0.05},{opacity:0.8,transform:'scale(1)',offset:0.4},{opacity:0.16,transform:'scale(.95,1)'}],{duration:T-B,delay:B,easing:'ease-out'});
  for(i=0;i<4;i++){var w=jEl('jc-wave','',i%2?'#ffe2a0':'#8ff5e6');fx.appendChild(w);w.style.opacity=0;jA(w,[{opacity:1,transform:'translate3d('+cx+'px,'+cy+'px,0) scale(.1)'},{opacity:0,transform:'translate3d('+cx+'px,'+cy+'px,0) scale('+(1.5+i*0.4)+')'}],{duration:760+i*120,delay:B+i*130,easing:'cubic-bezier(.1,.7,.4,1)',fill:'none'});}
  jSparks(fx,cx,cy,26,'#ffe2a0',H*0.36,1000,B);jSparks(fx,cx,cy,18,'#8ff5e6',H*0.27,800,B+70);
  /* the reward nobody else has: out of the chest on the first long note, into the star window, named on the second */
  if(u){var dx=cx-up.x,dy=cy-20-up.y;jA(u,[{opacity:0,transform:'translate3d('+dx+'px,'+dy+'px,0) scale(.08) rotate(-40deg)'},{opacity:1,transform:'translate3d('+dx*0.7+'px,'+(dy*0.66)+'px,0) scale(.55) rotate(-16deg)',offset:0.3},{opacity:1,transform:'translate3d(0,-10px,0) scale(1.22) rotate(5deg)',offset:0.86},{opacity:1,transform:'none'}],{duration:1500,delay:B+320,easing:'cubic-bezier(.3,.5,.3,1)'});
    jA(q('.qf-ut'),[{opacity:0,transform:'scale(1.5)'},{opacity:1,transform:'none'}],{duration:260,delay:B+1680,easing:'cubic-bezier(.2,.9,.3,1)'});jSparks(fx,up.x,up.y,18,'#ffe2a0',W*0.42,760,B+1800);
    var r2=jEl('jc-wave','','#fff0c0');fx.appendChild(r2);r2.style.opacity=0;jA(r2,[{opacity:1,transform:'translate3d('+up.x+'px,'+up.y+'px,0) scale(.2)'},{opacity:0,transform:'translate3d('+up.x+'px,'+up.y+'px,0) scale(1.1)'}],{duration:620,delay:B+1800,easing:'ease-out',fill:'none'});}
  /* the loot, on the notes that follow */
  var NT=[2400,2600,3000,3600,3860,4240],m=its.length;its.forEach(function(x,i){var at=B+(m<=6?NT[i]:2400+i*1900/m),o=jEl('j-orb','',getComputedStyle(x.el).getPropertyValue('--jc'));fx.appendChild(o);o.style.opacity=0;
    jA(o,[{transform:'translate3d('+cx+'px,'+cy+'px,0) scale(.8)',opacity:1},{transform:'translate3d('+(cx+(x.x-cx)*0.4)+'px,'+(x.y-60)+'px,0) scale(1.5)',opacity:1,offset:0.6},{transform:'translate3d('+x.x+'px,'+x.y+'px,0) scale(2)',opacity:0}],{duration:260,delay:at-230,easing:'ease-out',fill:'none'});
    jA(x.el,[{opacity:0,transform:'scale(.2) rotate(-12deg)'},{opacity:1,transform:'scale(1.16) rotate(3deg)',offset:0.55},{opacity:1,transform:'none'}],{duration:300,delay:at-20,easing:'ease-out'});jA(x.el.querySelector('.jc-fl'),[{opacity:0.9},{opacity:0}],{duration:320,delay:at+60});jSparks(fx,x.x,x.y,7,'#fff0c0',56,420,at+20);});
  /* the last chord: confetti of light over the whole hall */
  var C=['#ffb432','#8ff5e6','#c486ff','#fff0c0','#55aaff'];for(i=0;i<34;i++){var p=jEl('j-cf','',C[i%5]),x=W*(i+Math.random())/34,sp=(Math.random()*2-1)*700,y1=H*(0.5+Math.random()*0.55);fx.appendChild(p);p.style.opacity=0;jA(p,[{transform:'translate3d('+x+'px,-20px,0) rotate(0deg)',opacity:1},{transform:'translate3d('+(x+(Math.random()*70-35))+'px,'+y1*0.7+'px,0) rotate('+sp*0.7+'deg)',opacity:1,offset:0.7},{transform:'translate3d('+(x+(Math.random()*90-45))+'px,'+y1+'px,0) rotate('+sp+'deg)',opacity:0}],{duration:1900+Math.random()*900,delay:QF_DONE-120+Math.random()*380,easing:'ease-out',fill:'none'});}
  QF.ts.push(setTimeout(function(){qfFinal(true);},QF_DONE));}
function qfSkip(){if(performance.now()-QF.at<QF.plan.B&&QF.snd){SND.stop(QF.snd,60);QF.snd=null;jSnd('theme',{r:5});}jBuzz(60);qfFinal();}
/* everything in its last place. soft = the show ran to the end, so nothing has to jump */
function qfFinal(soft){var e=QF.el,go=e.querySelector('.qf-go'),q=function(s){return e.querySelector(s);};QF.ts.forEach(clearTimeout);QF.ts=[];QF.st=3;QF.at=performance.now();e.classList.add('run','done');
  if(!soft){e.getAnimations&&e.getAnimations({subtree:true}).forEach(function(a){a.cancel();});q('.jc-fx').innerHTML='';var w=q('.qf-won');if(!w.innerHTML)w.innerHTML=QF.html;q('.jc-ch').innerHTML=jcFrame('quest',3);q('.jc-rays').innerHTML='';if(jCan()&&!QF.calm)jA(w,[{opacity:0.2},{opacity:1}],{duration:200});}
  go.disabled=false;go.textContent='Continue';if(soft)jA(go,[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1.08)',offset:0.6},{opacity:1,transform:'none'}],{duration:300});else go.getAnimations&&go.getAnimations().forEach(function(a){a.cancel();});try{go.focus({preventScroll:true});}catch(x){}}
function qfClose(quiet){var e=QF.el,o=QF.o;if(!e)return;QF.ts.forEach(clearTimeout);QF.ts=[];if(typeof SND!=='undefined'&&QF.snd)SND.stop(QF.snd,900);QF.snd=null;QF.el=QF.o=null;QF.st=0;QF.html='';
  var a=jCan()&&!quiet;if(a)jA(e,[{opacity:1},{opacity:0}],{duration:260,easing:'ease-in'});e.removeAttribute('id');setTimeout(function(){e.remove();},a?280:0);
  if(o&&typeof o.onEnd==='function'){var f=o.onEnd;o.onEnd=null;try{f();}catch(x){}}
  if(!quiet&&typeof lvHeld==='function')lvHeld();}
/* an example, for trying it out: nothing is saved */
function questFinaleDemo(o){var L=[['weapon','rare'],['helm','ultra'],['boots','legendary'],['trinket','uncommon']].map(function(x){var it=LOOT.makeItem(x[0],x[1],lvl());it.id='qfdemo-'+x[0];return it;}),q={title:'Run my first half marathon',area:'body',days:84,done:61,total:66,chapters:5,items:L.map(function(i){return i.id;}),unique:{name:'Compass of the Long Road',sub:'Only for this quest'}},k,inv=state.inventory;
  for(k in (o||{}))q[k]=o[k];state.inventory=inv.concat(L);try{questFinale(q);}finally{state.inventory=inv;}}
