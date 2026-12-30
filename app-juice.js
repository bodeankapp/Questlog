/* Herobit: game feel. Opening a chest as a short event, and small effects when something is ticked off
   (pop, sparks, XP flying to the bar, critical hits, the last habit of the day). Loaded after app-lore.js.
   Everything animates transform and opacity only (Web Animations), lives outside #app so a render never restarts it,
   and removes its own nodes. One switch in Settings turns it off (state.fx === false). Sound: app-sound.js, called from here so it hits together with picture and buzz. */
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
function juiceCard(){var on=juiceOn();return setRow('Effects and vibration','Sparks, chest openings and a tiny buzz when you tick something off.','<button class="jsw" role="switch" data-act="juice-fx" aria-checked="'+on+'" aria-label="Effects and vibration"><i></i></button>')+(typeof SND!=='undefined'?SND.card():'');}

/* ---------- opening a chest ---------- */
/* ui.modal type 'loot' first shows as a closed chest; m.juiced marks it opened, and then the normal loot window is drawn.
   ui.modal stays set the whole time, so level-ups, achievement cards and companion messages keep waiting. */
var JC={m:null,el:null,t:0,run:false,at:0,ts:[],snd:null};
var JCOL={common:'#c3cbd6',uncommon:'#58d68d',rare:'#55aaff',ultra:'#c486ff',legendary:'#ff5c7a',mythic:'#ffb432'},JORD=['common','uncommon','rare','ultra','legendary','mythic'];
var JTIER=['wood','iron','gold','legend','mythic'],JTOF=[0,0,1,2,3,4],JC_FADE=180;
function jSnd(n,o){return typeof SND!=='undefined'?SND.play(n,o):null;}
/* The script of one opening, in ms, per rarity 0..5. Picture, sound and buzz all read it, so they hit at the same moment.
   quiet = the rattling stops and everything freezes, B = the lid flies open, land = the best item lands (on the long note of the motif), end = the loot window.
   hits = every rattle, steps = every time the light climbs one rarity (only up, and never further than what is inside). */
function jcPlan(r){var B=[760,900,1200,1450,1750,2050][r],hold=[110,130,170,220,290,340][r],P={r:r,B:B,quiet:B-hold,land:B+(r>3?1800:600),end:[1960,2280,2700,3000,4150,4300][r],hits:[],steps:[]},t=50,i;
  while(t<P.quiet-45){P.hits.push(Math.round(t));t+=150-88*(t/P.quiet);}for(i=1;i<=r;i++)P.steps.push(Math.round(P.quiet*(0.22+0.68*i/r)));return P;}
/* [[at,length],...] in ms -> the on/off list the phone wants */
function jPat(ev){var p=[0],t=0;ev.sort(function(a,b){return a[0]-b[0];}).forEach(function(e){var at=Math.max(e[0],t+12);p.push(Math.round(at-t),Math.round(e[1]));t=at+e[1];});return p.length>98?p.slice(0,97):p;}
/* the buzz of a chest: the rattle grows, silence, one hard hit on the opening, then the rhythm of the motif for the rarer ones */
function jcBuzz(P){var r=P.r,n=P.hits.length,ev=P.hits.map(function(h,i){return [h,Math.round(6+(i/n)*(8+r*5))];});ev.push([P.B,[38,46,60,78,105,140][r]]);
  if(r>1)ev.push([P.B+200,14+r*3],[P.B+500,12+r*2],[P.B+600,30+r*14]);if(r>3)ev.push([P.B+1200,24],[P.B+1400,34],[P.B+1700,18],[P.B+1800,r>4?170:120]);return jPat(ev);}
/* called by modalView on every render; true means the closed chest is showing and no window should be drawn */
function juiceModal(m){if(!m||m.type!=='loot'||m.juiced||!juiceOn()||!jCan()){if(JC.el&&JC.m!==m)jcDrop();
    if(m&&m.type==='loot'&&!m.juiced&&!m.sung){m.sung=1;if(m.lk)jSnd('lucky',{n:m.lk.st.length});else jSnd('motif',{r:jcBest(jcItems(m))});}return false;} /* effects off: the window comes at once, with only the tune */
  if(JC.m!==m)jcShow(m);return true;}
function jcDrop(){JC.ts.forEach(clearTimeout);JC.ts=[];if(JC.snd&&typeof SND!=='undefined')SND.stop(JC.snd,60);JC.snd=null;if(JC.el&&JC.el.parentNode)JC.el.remove();JC.el=null;JC.m=null;JC.run=false;}
function jcKind(m){return m.ck!=null?m.ck:/Warden/.test(m.title||'')?3:/Monthly|Boss/.test(m.title||'')?2:/Weekly|Echo/.test(m.title||'')?1:0;}
function jcSrc(t,f){return 'icons3d/coffer-'+t+'-'+f+'.webp';}
function jcFrame(t,f,cls){return '<img class="jc-f'+(cls?' '+cls:'')+'" alt="" draggable="false" src="'+jcSrc(t,f)+'"'+(f===0&&t!=='quest'?' onerror="this.onerror=null;this.src=\'sprites/chest-'+(JTIER.indexOf(t)+1)+'.png\'"':'')+'>';}
/* the light in the seams: a mask over one flat colour */
function jcLeak(t,col){return '<i class="jc-leak" style="--lc:'+col+';-webkit-mask-image:url('+jcSrc(t,'l')+');mask-image:url('+jcSrc(t,'l')+')"></i>';}
var JPRE=[];function jcLoad(t){JPRE=[0,1,2,3,'l'].map(function(f){var i=new Image();i.src=jcSrc(t,f);if(i.decode)i.decode().then(null,function(){});return i;});}
function jcShow(m){jcDrop();JC.m=m;JC.at=performance.now();var k=jcKind(m);
  var e=jEl('jc');e.id='jchest';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label',m.title||'Chest');e.tabIndex=-1;
  e.innerHTML='<div class="jc-sc"><div class="jc-tint"></div><div class="jc-in"><div class="cap jc-cap">'+esc(m.title||'Chest')+'</div>'+
    '<div class="jc-box"><div class="jc-sun"></div><div class="jc-rays"></div><div class="jc-sh"><div class="jc-ch">'+jcFrame(JTIER[k],0,'jc-b0')+'</div></div><div class="jc-beam"></div><div class="jc-mouth"></div></div>'+
    '<div class="jc-line"><button type="button" class="jc-tap">Tap to open</button></div></div></div>';
  JC.el=e;document.body.appendChild(e);jcLoad(JTIER[Math.max(k,JTOF[jcBest(jcItems(m))])]);if(typeof SND!=='undefined')SND.warm();
  e.addEventListener('click',jcTap);
  e.addEventListener('keydown',function(k){if(k.key==='Escape'||(JC.run&&(k.key==='Enter'||k.key===' '))){k.preventDefault();jcEnd();}});
  var b=e.querySelector('.jc-tap');try{b.focus({preventScroll:true});}catch(x){}
  JC.at=performance.now(); /* counted from here: building it may take a slow phone a while */
  jA(e,[{opacity:0},{opacity:1}],{duration:160});
  if(jReduced())return;
  if(m.quick)JC.ts.push(setTimeout(function(){if(JC.m===m&&!JC.run)jcOpen();},620)); /* he already tapped once */
  jSnd('land',{metal:k,t:JC.at+276});JC.ts.push(setTimeout(function(){jBuzz(14);},276));
  jA(e.querySelector('.jc-sh'),[{transform:'translate3d(0,-70vh,0) scale(1,1.08)'},{transform:'translate3d(0,0,0) scale(1.14,.82)',offset:0.6,easing:'ease-out'},{transform:'translate3d(0,-14px,0) scale(.96,1.05)',offset:0.78,easing:'ease-in'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.5,0,.9,.6)'});
  jA(e.querySelector('.jc-ch'),[{transform:'none'},{transform:'none',offset:0.62},{transform:'rotate(-5deg)',offset:0.68},{transform:'rotate(5deg) translate3d(0,-4px,0)',offset:0.75},{transform:'rotate(-4deg)',offset:0.82},{transform:'rotate(2deg)',offset:0.89},{transform:'none'}],{duration:1700,delay:300,iterations:Infinity});
  jA(b,[{opacity:0,transform:'translate3d(0,8px,0)'},{opacity:1,transform:'none'}],{duration:220,delay:320});}
/* first tap opens, the next one skips to the end */
function jcTap(){if(!JC.el||!JC.m)return;var dt=performance.now()-JC.at;if(JC.run){if(dt>180)jcEnd();return;}if(dt>220)jcOpen();} /* the short waits keep a double tap from opening or skipping by accident */
function jcEnd(){var e=JC.el,m=JC.m,P=JC.plan;if(!e||!m)return;m.juiced=true;JC.ts.forEach(clearTimeout);JC.ts=[];
  /* skipped before the lid opened: the wait stops, the tune still comes */
  if(JC.run&&P&&JC.snd&&performance.now()-JC.at<P.B){SND.stop(JC.snd,60);if(P.lk)jSnd('lucky',{n:P.lk});else jSnd('motif',{r:P.r});}
  if(JC.run&&P&&performance.now()-JC.at<P.land)jBuzz(24);
  JC.snd=null;JC.el=JC.m=null;JC.run=false;
  if(ui.modal===m)render();
  /* the fading layer keeps catching taps for a moment, so a skip tap never lands on "Equip" or closes the loot window */
  jA(e,[{opacity:1},{opacity:0}],{duration:JC_FADE,easing:'ease-out'});setTimeout(function(){if(e.parentNode)e.remove();},JC_FADE+80);}
/* a lucky chest shows what was in it first; jcLucky() then turns it */
function jcItems(m){return (m.ids||[]).map(function(id){var i=findBag(id),it=i>=0?resolveItem(m.lk&&m.lk.id===id&&!m.lk.seen?m.lk.from:state.inventory[i],lvl()):null;return {id:id,it:it,r:it?JORD.indexOf(it.rarity):-1};}).sort(function(a,b){return a.r-b.r;});} /* the best one comes last */
function jcBest(L){return Math.max(0,L.length?L[L.length-1].r:0);}
/* the rattle of the chest, the light that climbs, the freeze and the lid. Also used by the quest finale. host = .jc-ch, rays = .jc-rays, sc = what shakes with it */
function jcBurst(o){var P=o.plan,r=P.r,B=P.B,n=P.hits.length,T=B+520,kf=[{transform:'none',offset:0}],sk=[{transform:'none',offset:0}],i,ch=o.host,amp=1+r*0.28;
  ch.getAnimations&&ch.getAnimations().forEach(function(a){a.cancel();});
  P.hits.forEach(function(h,i){var k=i/n,s=i%2?1:-1,a=(1.6+k*5.5)*amp,g=1+k*0.05,q=(h+34)/T;kf.push({transform:'none',offset:h/T},{transform:'translate3d('+(s*a*0.6).toFixed(1)+'px,'+(-a*0.55).toFixed(1)+'px,0) rotate('+(s*a*0.62).toFixed(2)+'deg) scale('+g.toFixed(3)+')',offset:q});
    var b=k*k*(1+r*1.25);sk.push({transform:'none',offset:h/T},{transform:'translate3d('+(-s*b).toFixed(1)+'px,'+(b*0.6).toFixed(1)+'px,0)',offset:q});});
  kf.push({transform:'scale(1.07,.93)',offset:P.quiet/T},{transform:'scale(1.09,.91)',offset:B/T},{transform:'scale(.93,1.1) translate3d(0,-6px,0)',offset:(B+80)/T},{transform:'scale(1.03,.98)',offset:(B+210)/T},{transform:'none',offset:1});
  /* the hit: the whole screen jumps, harder for rarer, and rings out */
  var S=[3,4,7,10,15,20][r];sk.push({transform:'none',offset:P.quiet/T},{transform:'scale('+(1+r*0.006)+')',offset:(B-4)/T});[1,-0.8,0.62,-0.46,0.32,-0.2,0.1].forEach(function(f,i){sk.push({transform:'translate3d('+(f*S*0.7).toFixed(1)+'px,'+(-Math.abs(f)*S*(i%2?-1:1)).toFixed(1)+'px,0) rotate('+(f*S*0.055).toFixed(2)+'deg)',offset:(B+18+i*58)/T});});sk.push({transform:'none',offset:1});
  jA(ch,kf,{duration:T});jA(o.sc,sk,{duration:T});
  /* frames: closed, ajar in the freeze, half, open. A chest with something rare inside turns into its true form at the last climb */
  var up=o.tier!==o.from,tp=up?P.steps[P.steps.length-1]:0,q=function(f){return ch.querySelector('.jc-t'+f);},show=function(el,a,b){if(!el)return;var k=[{opacity:0,offset:0}],D=P.end;if(a>0)k.push({opacity:0,offset:a/D},{opacity:1,offset:Math.min(1,(a+1)/D)});else k[0].opacity=1;if(b)k.push({opacity:1,offset:(b-1)/D},{opacity:0,offset:b/D},{opacity:0,offset:1});else k.push({opacity:1,offset:1});jA(el,k,{duration:D});};
  if(up)show(ch.querySelector('.jc-b0'),0,tp);show(q(0),tp,P.quiet);show(q(1),P.quiet,B+45);show(q(2),B+45,B+120);show(q(3),B+120);
  /* light: one layer of seam light and one glow per climb; each new colour comes in with a kick */
  var lk=ch.querySelectorAll('.jc-leak'),hl=o.rays.querySelectorAll('.jc-halo'),ry=o.rays.querySelectorAll('.jc-ray'),at=[0].concat(P.steps);
  [].forEach.call(lk,function(l,i){var a=at[i],b=at[i+1]||P.quiet,last=i===lk.length-1,D=B+140;jA(l,[{opacity:0,offset:0},{opacity:0,offset:a/D},{opacity:i?1:0.12,offset:Math.min(0.97,(a+40)/D)},{opacity:last?1:0.75,offset:b/D},{opacity:last?1:0,offset:Math.min(0.985,(last?B:b+90)/D)},{opacity:0,offset:1}],{duration:D});});
  [].forEach.call(hl,function(l,i){var a=at[i],b=at[i+1]||B,last=i===hl.length-1,D=last?P.end:b+160;jA(l,[{opacity:0,transform:'scale(.4)',offset:0},{opacity:0,transform:'scale('+(0.45+i*0.06)+')',offset:a/D},{opacity:0.75,transform:'scale('+(0.72+i*0.09)+')',offset:(a+60)/D},{opacity:0.5,transform:'scale('+(0.62+i*0.09)+')',offset:Math.min(0.96,(a+170)/D)},{opacity:0.62,transform:'scale('+(0.72+i*0.09)+')',offset:Math.min(0.97,b/D)}].concat(last?[{opacity:1,transform:'scale(1.35)',offset:(B+70)/D},{opacity:0.55,transform:'scale(1.15)',offset:1}]:[{opacity:0,transform:'scale(1)',offset:1}]),{duration:D});});
  [].forEach.call(ry,function(l,i){var s=+l.getAttribute('data-s'),ang=+l.getAttribute('data-a'),a=at[s]+(i%3)*22,D=B+90,R='rotate('+ang+'deg) ',nx=at[s+1];if(nx){D=nx+90;jA(l,[{opacity:0,transform:R+'scale(.4,0)',offset:0},{opacity:0,transform:R+'scale(.4,0)',offset:a/D},{opacity:0.9,transform:R+'scale(1,.62)',offset:Math.min(0.92,(a+70)/D)},{opacity:0.7,transform:R+'scale(.9,.6)',offset:Math.min(0.95,nx/D)},{opacity:0,transform:R+'scale(.5,.8)',offset:1}],{duration:D});return;}jA(l,[{opacity:0,transform:R+'scale(.4,0)',offset:0},{opacity:0,transform:R+'scale(.4,0)',offset:a/D},{opacity:0.95,transform:R+'scale(1,.7)',offset:Math.min(0.9,(a+70)/D)},{opacity:0.7,transform:'rotate('+(ang+(i%2?5:-5))+'deg) scale(.8,.62)',offset:P.quiet/D},{opacity:1,transform:'rotate('+(ang+(i%2?5:-5))+'deg) scale(1.25,1)',offset:B/D},{opacity:0,transform:R+'scale(1.6,1.5)',offset:1}],{duration:D});});}
/* the layers jcBurst moves */
function jcLayers(host,rays,tier,cols){host.insertAdjacentHTML('beforeend',[0,1,2,3].map(function(f){return jcFrame(tier,f,'jc-t'+f);}).join('')+cols.map(function(c){return jcLeak(tier,c);}).join(''));[].forEach.call(host.querySelectorAll('.jc-t0,.jc-t1,.jc-t2,.jc-t3'),function(x){x.style.opacity=0;});
  var A=[-58,34,-20,62,-40,12,48,-68],F=[-84,-62,-41,-22,-4,15,35,55,80],h='',n=0;cols.forEach(function(c,i){h+='<i class="jc-halo" style="--jc:'+c+'"></i>';});cols.forEach(function(c,i){var z=i===cols.length-1,m=!i?0:z?Math.min(9,3+i*2):2;for(var k=0;k<m;k++)h+='<i class="jc-ray" data-s="'+i+'" data-a="'+(z?F[Math.round(k*8/Math.max(1,m-1))]:A[n++%8])+'" style="--jc:'+c+'"></i>';});rays.innerHTML=h;}
function jcOpen(){var e=JC.el,m=JC.m,L=jcItems(m),best=jcBest(L),col=JCOL[JORD[best]],q=function(s){return e.querySelector(s);},P=JC.plan=jcPlan(best),k=jcKind(m),tier=JTIER[Math.max(k,JTOF[best])];
  JC.ts.forEach(clearTimeout);JC.ts=[];JC.run=true;JC.at=performance.now();q('.jc-sh').getAnimations&&q('.jc-sh').getAnimations().forEach(function(a){a.finish();});
  var box=q('.jc-box'),b0=box.getBoundingClientRect(),y0=b0.top+b0.height/2;e.classList.add('run');e.style.setProperty('--jc',col);
  if(jReduced()){jA(q('.jc-tint'),[{opacity:0},{opacity:1}],{duration:240});jBuzz(20);if(m.lk)jSnd('lucky',{n:m.lk.st.length});else jSnd('motif',{r:best});JC.ts.push(setTimeout(jcEnd,300));return;}
  JC.snd=jSnd('chest',{r:best,B:P.B,quiet:P.quiet,hits:P.hits,steps:P.steps,metal:Math.max(k,JTOF[best]),t:JC.at});jBuzz(jcBuzz(P));
  /* the contents enter the page only now */
  var gm=/\+(\d+) gold/.exec(m.note||''),gold=gm?+gm[1]:0,rest=(m.note||'').split(', ').filter(function(x){return x&&!/^\+\d+ gold$/.test(x);});
  q('.jc-line').innerHTML=(gold?'<span class="jc-gold num"><i class="coin"></i><span class="jc-n"><i>+'+gold+'</i><b>+0</b></span></span>':'')+(rest.length?'<span class="jc-rest">'+esc(rest.join(' · '))+'</span>':'');
  var wrap=jEl('jc-items'+(L.length===1?' one':'')),pic=function(it){return typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it):GEARICON.svg(it,'gi-n');};
  wrap.innerHTML=L.map(function(x){var it=x.it,r=x.r;if(!it)return '<div class="jc-it" style="--jc:#c3cbd6"><div class="jc-tx"><b>Storage was full</b><span>Sold for gold</span></div></div>';
    return '<div class="jc-it jr'+r+(m.lk&&m.lk.id===x.id?' jc-lk':'')+'" style="--jc:'+JCOL[it.rarity]+'"><span class="jc-ic">'+pic(it)+'</span><div class="jc-tx"><span>'+rlabel(it.rarity)+' · '+SLOTNAME[it.slot]+'</span><b>'+esc(it.name)+'</b></div>'+(r>=3?'<i class="jc-shine"></i>':'')+'<i class="jc-fl"></i></div>';}).join('');
  q('.jc-in').appendChild(wrap);
  jcLayers(q('.jc-ch'),q('.jc-rays'),tier,JORD.slice(0,best+1).map(function(x){return JCOL[x];}));if(tier===JTIER[k])q('.jc-b0').remove();
  /* one layout read, then only writes */
  var rows=[].slice.call(wrap.children),er=e.getBoundingClientRect(),br=box.getBoundingClientRect(),dy=y0-br.top-br.height/2,rr=rows.map(function(x){return x.getBoundingClientRect();}),cx=br.left+br.width/2-er.left,cy=br.top+br.height*0.52-er.top,Z=JC_ZOOM,cY=cy+dy;
  var B=P.B,sc=q('.jc-sc'),fx=jEl('jc-fx');sc.appendChild(fx);
  /* when each row lands: on the notes of the motif, the best one last on the long note */
  var N=rows.length,slot=best>3?[600,1200,1400,1700]:[200,350,475],lands=rows.map(function(x,i){if(i===N-1)return P.land;var s=N-1<=slot.length?(best>3?slot[i]:slot[slot.length-(N-1)+i]):slot[0]+(P.land-B-150-slot[0])*i/(N-1);return B+s;}),zoomAt=Math.min((lands[0]||P.end)-300,B+(best>3?700:160));zoomAt=Math.max(B+40,zoomAt);
  jA(q('.jc-cap'),[{transform:'translate3d(0,'+dy+'px,0)',opacity:1},{transform:'translate3d(0,'+(dy-14)+'px,0)',opacity:0}],{duration:160,delay:P.quiet-200}); /* out of the way of the light; the loot window repeats the name */
  jA(box,[{transform:'translate3d(0,'+dy+'px,0) scale('+Z+')'},{transform:'translate3d(0,'+dy+'px,0) scale('+(Z*1.08)+')',offset:P.quiet/zoomAt},{transform:'translate3d(0,'+dy+'px,0) scale('+Z*1.08+')'}],{duration:zoomAt});
  jA(box,[{transform:'translate3d(0,'+dy+'px,0) scale('+Z*1.08+')'},{transform:'none'}],{duration:280,delay:zoomAt,easing:'cubic-bezier(.3,.8,.3,1)',fill:'forwards'});
  jcBurst({plan:P,host:q('.jc-ch'),rays:q('.jc-rays'),sc:sc,tier:tier,from:JTIER[k]});
  /* everything behind the chest darkens while it waits, then takes the colour */
  jA(q('.jc-tint'),[{opacity:0},{opacity:0.3,offset:P.quiet/P.end},{opacity:0.15,offset:(B-10)/P.end},{opacity:1,offset:(B+50)/P.end},{opacity:0.55}],{duration:P.end});
  jA(q('.jc-sun'),[{opacity:0,transform:'scale(.3) rotate(0deg)'},{opacity:0,transform:'scale(.3) rotate(8deg)',offset:(B-1)/P.end},{opacity:0.35+best*0.13,transform:'scale('+(0.72+best*0.07)+') rotate(14deg)',offset:(B+110)/P.end},{opacity:0.2+best*0.1,transform:'scale('+(0.7+best*0.06)+') rotate(70deg)'}],{duration:P.end});
  P.steps.forEach(function(t,i){jSparks(fx,cx,cY,4+i,JCOL[JORD[i+1]],80+i*14,360,t);});
  /* the lid is open: light column, sparks, flash, rings */
  jA(q('.jc-mouth'),[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.15)',offset:0.25},{opacity:0.5,transform:'none'}],{duration:700,delay:B});
  jA(q('.jc-beam'),[{opacity:0,transform:'scale(.5,.1)'},{opacity:1,transform:'scale(1.15,1.1)',offset:0.12},{opacity:0.75,transform:'scale(1)',offset:0.6},{opacity:0.3,transform:'scale(.9,1)'}],{duration:P.end-B,delay:B,easing:'ease-out'});
  jSparks(fx,cx,cY,10+best*4,col,130+best*22,560+best*60,B);if(best>=3)jSparks(fx,cx,cY,8+best*2,'#fff6d8',90+best*16,480,B+60);
  var fl=jEl('jc-flash');sc.insertBefore(fl,q('.jc-in'));jA(fl,[{opacity:0},{opacity:0.2+best*0.13,offset:0.12},{opacity:0}],{duration:240+best*50,delay:B});
  for(var w=0;w<(best>4?3:best>2?2:best>0?1:0);w++){var wv=jEl('jc-wave','',col);fx.appendChild(wv);wv.style.opacity=0;jA(wv,[{opacity:0.9,transform:'translate3d('+cx+'px,'+cY+'px,0) scale(.12)'},{opacity:0,transform:'translate3d('+cx+'px,'+cY+'px,0) scale('+(1+w*0.35+best*0.08)+')'}],{duration:520+w*130,delay:B+w*110,easing:'cubic-bezier(.1,.7,.4,1)',fill:'none'});}
  /* gold counts up */
  if(gold){jA(q('.jc-gold'),[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.12)',offset:0.6},{opacity:1,transform:'none'}],{duration:240,delay:zoomAt+220});
    var nb=q('.jc-n b'),t0=0,step=function(ts){if(!nb.isConnected||!JC.run)return;if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/480);nb.textContent='+'+Math.round(gold*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);};
    JC.ts.push(setTimeout(function(){requestAnimationFrame(step);},zoomAt+260));}
  if(rest.length)jA(q('.jc-rest'),[{opacity:0,transform:'translate3d(0,6px,0)'},{opacity:1,transform:'none'}],{duration:200,delay:zoomAt+360});
  /* items: the ordinary ones shoot out as sparks; the best one rises out of the chest, hangs in the light and drops into its place */
  rows.forEach(function(row,i){var r=L[i].r,c=r>=0?JCOL[JORD[r]]:JCOL.common,at=lands[i]-140,b=rr[i],ix=b.left+b.width/2-er.left,iy=b.top+b.height/2-er.top,top=i===N-1&&L[i].it;
    if(top){var ri=jEl('jc-rise',pic(L[i].it)+(r>=3?'<i></i>':''),c),X='translate3d('+cx+'px,',hang=best>3?cY-105:cY-70,cz=best>3?1.25:1;fx.appendChild(ri);ri.style.opacity=0;var T0=B+20,D=at+140-T0,z0=Math.max(0.2,(zoomAt-T0)/D),z1=Math.min(0.9,(zoomAt+280-T0)/D),dr=Math.max(z1+0.02,(at-T0)/D),up=Math.min(z0*0.8,300/D),H2=Math.max(58,cy-34);
      jA(ri,[{transform:X+(cY+8)+'px,0) scale(.12) rotate(-14deg)',opacity:0,offset:0,easing:'cubic-bezier(.2,.7,.3,1)'},{transform:X+hang+'px,0) scale('+cz*1.15+') rotate(5deg)',opacity:1,offset:up,easing:'ease-in-out'},{transform:X+(hang+4)+'px,0) scale('+cz+') rotate(1deg)',opacity:1,offset:z0,easing:'cubic-bezier(.3,.8,.3,1)'},{transform:X+H2+'px,0) scale(1) rotate(-2deg)',opacity:1,offset:z1,easing:'ease-in-out'},{transform:X+(H2-10)+'px,0) scale(1.08) rotate(2deg)',opacity:1,offset:dr,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'translate3d('+ix+'px,'+iy+'px,0) scale(.8)',opacity:0,offset:1}],{duration:D,delay:T0,fill:'none'});}
    else{var o=jEl('j-orb','',c);fx.appendChild(o);o.style.opacity=0;jA(o,[{transform:'translate3d('+cx+'px,'+cy+'px,0) scale(.6)',opacity:1},{transform:'translate3d('+ix+'px,'+iy+'px,0) scale(1.3)',opacity:1,offset:0.9},{transform:'translate3d('+ix+'px,'+iy+'px,0) scale(2)',opacity:0}],{duration:140,delay:at,easing:'ease-in',fill:'none'});}
    jA(row,[{opacity:0,transform:'perspective(700px) rotateX(-95deg) scale(.7)'},{opacity:1,transform:'perspective(700px) rotateX(18deg) scale('+(1.03+Math.max(0,r)*0.012)+')',offset:0.5},{opacity:1,transform:'perspective(700px) rotateX(0deg) scale(1)'}],{duration:280,delay:at+80,easing:'ease-out'});
    var fl=row.querySelector('.jc-fl');if(fl)jA(fl,[{opacity:0.95},{opacity:0}],{duration:300,delay:at+150});
    if(r>=2)jSparks(fx,ix,iy,r>=5?18:r===4?14:r===3?9:5,c,b.width*(r>=4?0.62:0.5),460,at+150);
    if(r>=3){var sh=row.querySelector('.jc-shine');jA(sh,[{transform:'translate3d(-130%,0,0) skewX(-18deg)'},{transform:'translate3d(430%,0,0) skewX(-18deg)'}],{duration:420,delay:at+230,easing:'ease-in-out'});}
    if(r>=4)for(var k=0;k<(r===5?2:1);k++){var rg=jEl('jc-ring','',c);rg.style.cssText+=';left:'+(b.left-er.left)+'px;top:'+(b.top-er.top)+'px;width:'+b.width+'px;height:'+b.height+'px;opacity:0';fx.appendChild(rg);
      jA(rg,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale('+(1.1+k*0.06)+','+(1.5+k*0.3)+')'}],{duration:380,delay:at+140+k*110,easing:'ease-out',fill:'none'});}});
  JC.ts.push(setTimeout(m.lk?function(){jcLucky(e,m,fx,0);}:jcEnd,m.lk?P.land+650:P.end));}
/* the lucky turn: the item starts to shake as if the chest is not done with it, one breath of silence, and a better one bursts out of it. And maybe it starts to shake again:
   n = which turn, and every next one shakes harder, flies further, shines longer and sounds higher. He never knows if there is another */
var JLKT=['Lucky!','Again!','And again!','Unbelievable!'];
function jcLucky(e,m,fx,n){var row=e.querySelector('.jc-lk'),st=m.lk.st,it=st[n],last=n===st.length-1;if(!row||!it||JC.m!==m){jcEnd();return;}
  var r=JORD.indexOf(it.rarity),c=JCOL[it.rarity],er=e.getBoundingClientRect(),b=row.getBoundingClientRect(),x=b.left+b.width/2-er.left,y=b.top+b.height/2-er.top,T=900+n*110,w=1+n*0.4,kf=[{transform:'none'}],k,sc=e.querySelector('.jc-sc'),old=fx.querySelector('.jc-lkt');
  JC.plan={r:r,B:T+330,land:0,end:0,lk:st.length};JC.at=performance.now()-200; /* a tap still skips to the end, with the sound of the last turn */
  for(k=1;k<18+n*2;k++)kf.push({transform:'translate3d('+((k%2?1:-1)*(0.6+k*0.42)*w).toFixed(1)+'px,0,0) rotate('+((k%2?1:-1)*(0.1+k*0.07)*w).toFixed(2)+'deg) scale('+(1+k*0.004*w)+')'});kf.push({transform:'scale('+(0.94-n*0.02)+')'});
  jA(row,kf,{duration:T});var glow=jEl('jc-lkg','',c);row.appendChild(glow);jA(glow,[{opacity:0},{opacity:.35,offset:.6},{opacity:1}],{duration:T});if(old){jA(old,[{opacity:1,transform:'translate(-50%,-54%) rotate(-2deg)'},{opacity:0,transform:'translate(-50%,-120%) scale(.8)'}],{duration:220});setTimeout(function(){old.remove();},240);}
  JC.snd=jSnd('lucky',{n:n+1,T:T+130});jBuzz(jPat([[0,8],[150,8],[290,10],[420,10],[540,12],[650,14],[750,16],[840,18+n*6]]));for(k=0;k<3+n;k++)jSparks(fx,x,y,4+k*2+n*2,c,60+k*20,320,240+k*220);
  JC.ts.push(setTimeout(function(){if(JC.m!==m)return;m.lk.seen=1;e.style.setProperty('--jc',c);var pic=typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it):GEARICON.svg(it,'gi-n');
    row.className='jc-it jc-lk jr'+r;row.style.setProperty('--jc',c);row.innerHTML='<span class="jc-ic">'+pic+'</span><div class="jc-tx"><span>'+rlabel(it.rarity)+' \u00b7 '+SLOTNAME[it.slot]+'</span><b>'+esc(it.name)+'</b></div><i class="jc-shine"></i><i class="jc-fl"></i>';
    var z=1+n*0.1,tag=jEl('jc-lkt',JLKT[Math.min(3,n)],c);tag.style.setProperty('--jc',c);tag.style.left=x+'px';tag.style.top=(b.top-er.top)+'px';fx.appendChild(tag);jA(tag,[{opacity:0,transform:'translate(-50%,-10%) scale(.3) rotate(-8deg)'},{opacity:1,transform:'translate(-50%,-60%) scale('+(1.25*z)+') rotate(3deg)',offset:.18},{opacity:1,transform:'translate(-50%,-52%) scale('+z+') rotate(-2deg)',offset:.3},{opacity:1,transform:'translate(-50%,-54%) scale('+z+') rotate(-2deg)'}],{duration:1500});
    jA(row,[{transform:'scale(.94)'},{transform:'scale('+Math.min(1.2,1.13+n*0.03)+')',offset:.25},{transform:'scale(.99)',offset:.6},{transform:'none'}],{duration:420,easing:'ease-out'});jA(row.querySelector('.jc-fl'),[{opacity:1},{opacity:0}],{duration:420});
    jA(row.querySelector('.jc-shine'),[{transform:'translate3d(-130%,0,0) skewX(-18deg)'},{transform:'translate3d(430%,0,0) skewX(-18deg)'}],{duration:520,delay:200,easing:'ease-in-out'});
    jA(sc,[{transform:'none'}].concat([[6,-5],[-5,4],[3,-2]].map(function(q){return {transform:'translate3d('+q[0]*w+'px,'+q[1]*w+'px,0)'};}),[{transform:'none'}]),{duration:300+n*60});
    if(n){var fl=jEl('jc-flash');sc.insertBefore(fl,e.querySelector('.jc-in'));jA(fl,[{opacity:0},{opacity:0.15+n*0.12,offset:0.15},{opacity:0}],{duration:260+n*60});}
    jSparks(fx,x,y,18+n*8,c,b.width*(.7+n*.1),760+n*80,0);jSparks(fx,x,y,12+n*4,'#fff6d8',b.width*.5,560+n*60,60);
    for(var g=0;g<2+n;g++){var rg=jEl('jc-ring','',c);rg.style.cssText+=';left:'+(b.left-er.left)+'px;top:'+(b.top-er.top)+'px;width:'+b.width+'px;height:'+b.height+'px;opacity:0';fx.appendChild(rg);jA(rg,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale('+(1.12+g*.08)+','+(1.7+g*.5)+')'}],{duration:460,delay:g*120,easing:'ease-out',fill:'none'});}
    jBuzz([40,40,90+n*30]);JC.ts.push(setTimeout(last?jcEnd:function(){jcLucky(e,m,fx,n+1);},last?1650:1350));},T+130));}
var JC_ZOOM=1.55;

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
    if(unlocked('forge')&&hashStr(key+c.d)%2){var cs=Math.round(CRIT_SH*shMul(lvl()));state.shards+=cs;p.crit='+'+cs+' shards';}else{var g=critGold();state.gold+=g;p.crit='+'+g+' gold';}}
  if(daily&&!c.fin){var hs=agenda(c.d).all.filter(function(i){return i.t==='h';});if(hs.length&&hs.every(function(i){return i.done;})){c.fin=1;p.fin=hs.length;}}
  JT.pend=p;}
function jLayer(){var e=document.getElementById('jfx');if(!e){e=jEl('jfx');e.id='jfx';document.body.appendChild(e);}return e;}
function jGroup(ms){var g=jEl('jfx-g');jLayer().appendChild(g);setTimeout(function(){g.remove();},ms);return g;}
function jBar(){return document.querySelector('#app .hud .lvr');} /* the level ring on Home */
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
  if(!juiceOn()||!jCan()){if(!document.getElementById('lvup'))jSnd('tick');if(p.crit)toast(($('#toast').textContent||'')+' · Critical hit! '+p.crit);return;} /* effects off: the reward still counts, said in the toast */
  if(!document.getElementById('lvup')){jBuzz(12);jSnd('tick');} /* a level-up brings its own */
  if(c&&!jReduced())jTickFx(c,p);
  if(p.crit)jQueue({k:'crit',c:c,txt:p.crit});
  if(p.fin)jQueue({k:'fin',n:p.fin});});
function jFind(c){var l=document.querySelectorAll('.check[data-act="'+c.act+'"]'),i;for(i=0;i<l.length;i++)if(jKey(l[i])===c.key)return l[i];return null;}
/* the lowest point an effect may start at: above a toast or companion message that is showing */
function jFloor(){var y=innerHeight-96,t=$('#toast'),b=document.getElementById('cbub');if(t&&/show/.test(t.className))y=Math.min(y,t.offsetTop-8);if(b&&!b.hidden&&b.classList.contains('in'))y=Math.min(y,b.offsetTop-8);return y;}
function jTickFx(c,p){
  /* reads */
  var own=jFind(c),or=own?own.getBoundingClientRect():null,same=or&&Math.abs(or.top-c.t)<4&&Math.abs(or.left-c.l)<4,cx=c.l+c.w/2,cy=c.t+c.h/2,bar=jBar(),bi=bar?bar.getBoundingClientRect():null,lv=!!document.getElementById('lvup'),fl=jFloor(),
    vis=bi&&bi.top>8&&bi.bottom<innerHeight-90,now=BOSS.progress(state.xp,lvlCap()).pct||0,from=lvl()>c.L?0:c.pct;
  /* writes */
  var g=jGroup(440),pop=own;JT.live++;setTimeout(function(){JT.live--;},400);
  if(!same){pop=jEl('check j-ghost',ic('check'));pop.setAttribute('aria-pressed','true');pop.setAttribute('aria-hidden','true');pop.style.cssText='left:'+c.l+'px;top:'+c.t+'px;width:'+c.w+'px;height:'+c.h+'px';g.appendChild(pop);}
  jA(pop,same?[{transform:'scale(.7)'},{transform:'scale(1.32)',offset:0.45},{transform:'none'}]:[{transform:'scale(.7)',opacity:1},{transform:'scale(1.32)',opacity:1,offset:0.5},{transform:'scale(1.1)',opacity:0}],{duration:240,easing:'ease-out',fill:same?'none':'both'});
  pop.classList.add('jpaint'); /* a style can animate the mark: the star in Astral, the stamp in Comic */
  if(JT.live<4)jSparks(g,cx,cy,7,'var(--accent)',34,320);
  if(p.xp>0&&!lv){var f=jEl('j-xp num','+'+fxs(p.xp,c.L)+' XP'),x0=Math.max(54,cx),y0=Math.min(cy-22,fl-14),tx=vis?bi.left+bi.width/2:x0+8,ty=vis?bi.top+bi.height/2:Math.max(30,y0-84),T=function(x,y,s){return 'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) scale('+s+')';};
    f.setAttribute('aria-hidden','true');g.appendChild(f);
    jA(f,[{transform:T(x0,y0+10,0.6),opacity:0},{transform:T(x0,y0-12,1.12),opacity:1,offset:0.3},{transform:T(x0+4,y0-20,1),opacity:1,offset:0.55},{transform:T(tx,ty,vis?0.6:0.9),opacity:vis?1:0,offset:0.88},{transform:T(tx,ty,vis?0.8:0.9),opacity:0}],{duration:380,easing:'ease-in-out'});}
  if(bar&&vis&&!lv){var pc=bar.querySelector('.p');jA(bar,[{transform:'none'},{transform:'scale(1.22)',offset:0.4},{transform:'none'}],{duration:190,delay:200,easing:'ease-out'});
    if(pc&&now>from)jA(pc,[{strokeDasharray:from+' 100'},{strokeDasharray:now+' 100'}],{duration:170,delay:220,easing:'ease-out',fill:'backwards'});}}

/* critical hit and end of the day: one at a time, and only when nothing else is on screen */
function jBusy(){return !!ui.modal||(typeof PF!=='undefined'&&PF.on)||(typeof QF!=='undefined'&&!!QF.el)||!!ui.fighting||!!LVHOLD||!!document.getElementById('lvup')||(typeof CEL!=='undefined'&&(CEL.on||CEL.q.length>0))||(typeof SHEET!=='undefined'&&SHEET.open)||TR.on||!!state.tickHint||document.hidden;}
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
function jFin(o){var D=1700,g=jGroup(D+40),red=jReduced(),W=innerWidth,H=innerHeight,s=jEl('j-crit j-fin','<b>Day cleared!</b><span>'+(o.n>1?'All '+o.n+' habits done.':'Habit done.')+'<br>'+JFIN[hashStr(today())%JFIN.length]+'</span>');s.setAttribute('role','status');g.appendChild(s);jSnd('motif',{r:0});
  var sw=s.offsetWidth,sh=s.offsetHeight,x=W/2,y=H*0.42,at='translate3d('+(x-sw/2)+'px,'+(y-sh/2)+'px,0) ',i,C=['#ffb432','#55aaff','#58d68d','#c486ff','#ff5c7a'];
  if(red){jA(s,[{transform:at,opacity:0},{transform:at,opacity:1,offset:0.1},{transform:at,opacity:1,offset:0.88},{transform:at,opacity:0}],{duration:D});return D;}
  jBuzz([14,50,14,50,40]);
  var r=jEl('j-burst big');g.insertBefore(r,s);jA(r,[{transform:'translate3d('+x+'px,'+y+'px,0) scale(.2) rotate(0deg)',opacity:0},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1) rotate(12deg)',opacity:0.85,offset:0.16},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1.05) rotate(40deg)',opacity:0}],{duration:D-200});
  for(i=0;i<28;i++){var p=jEl('j-cf','',C[i%5]),a=Math.PI*(1.05+0.9*(i+Math.random()*0.6)/28),d=H*(0.16+Math.random()*0.16),dx=Math.cos(a)*Math.min(d,W*0.5)*1.25,dy=Math.sin(a)*d,sp=(Math.random()*2-1)*620;g.insertBefore(p,s);
    jA(p,[{transform:'translate3d('+x+'px,'+y+'px,0) rotate(0deg) scale(.4)',opacity:1,easing:'cubic-bezier(.1,.8,.3,1)'},{transform:'translate3d('+(x+dx)+'px,'+(y+dy)+'px,0) rotate('+sp*0.4+'deg)',opacity:1,offset:0.35,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translate3d('+(x+dx*1.2)+'px,'+(y+H*0.3+Math.random()*60)+'px,0) rotate('+sp+'deg)',opacity:0}],{duration:1250+Math.random()*350});}
  jA(s,[{transform:at+'scale(.3)',opacity:0},{transform:at+'scale(1.12)',opacity:1,offset:0.1},{transform:at,opacity:1,offset:0.17},{transform:at,opacity:1,offset:0.88},{transform:at+'translate3d(0,-16px,0)',opacity:0}],{duration:D});return D;}

/* ---------- level up ---------- */
/* called by showLevelUp: the long note, the buzz and the sparks land together with the new number. The buzz is the rhythm of the motif */
function juiceLevel(el,fast){var at=jReduced()?640:fast?700:1550,s=at-600;jSnd('level',{at:at});jBuzz(jPat([[s,26],[s+200,46],[s+500,18],[s+600,130],[s+790,24],[s+850,24]]));
  if(!juiceOn()||!jCan()||jReduced())return;setTimeout(function(){if(!el.parentNode||el.classList.contains('off'))return;var n=el.querySelector('.lvnum'),r=n.getBoundingClientRect(),g=jGroup(900),x=r.left+r.width/2,y=r.top+r.height/2,b=jEl('j-burst big');g.style.zIndex=1;el.insertBefore(g,el.firstChild);g.appendChild(b);
    jA(b,[{transform:'translate3d('+x+'px,'+y+'px,0) scale(.15)',opacity:0},{transform:'translate3d('+x+'px,'+y+'px,0) scale(.85) rotate(10deg)',opacity:0.75,offset:0.2},{transform:'translate3d('+x+'px,'+y+'px,0) scale(1.05) rotate(34deg)',opacity:0}],{duration:850});jSparks(g,x,y,16,'#ffd257',150,640);},at);}
