/* Herobit: the two fighters come alive. battle.js directs the fight, this file gives it bodies:
   arHero(el) puts the living 3D hero (viewer3d.js, moves in hero3d/act.js) where his picture stands,
   arBoss(el) lets the picture of the boss breathe, bend and swing by drawing it in strips, like a puppet on a spring.
   Both return null when the phone can't do it; the pictures then simply stay */
'use strict';
var ARK={sword:'slash',dagger:'slash',axe:'slash',pen:'slash',hammer:'smash',mace:'smash',kettlebell:'smash',spear:'thrust',staff:'cast',wand:'cast',bow:'shoot'};
/* how he fights: with what he holds */
function arStyle(){var w=gearMap().weapon;return w?ARK[GEARICON.kind(w)]||'slash':'fist';}
function arStill(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);}
function arHero(el){if(!el||arStill()||!viewerOk())return null;var h=null,i=null;
  try{if(V.inst){viewerDestroy();viewerLive(false);} /* they share their paint */
    var u=el.clientHeight/3.05,c=heroCfg(),n=0,t0=0;if(!(u>20))return null;c.companion=null;c.world='';
    h=document.createElement('div');h.className='a-live';h.style.cssText='width:'+7.4*u+'px;height:'+6.2*u+'px;padding:'+2*u+'px '+2.2*u+'px '+.25*u+'px;left:'+(el.clientWidth/2-3.7*u)+'px;bottom:'+(-.63*u)+'px';el.appendChild(h);
    i=VIEWER.create(h,{dpr:1.75});if(!i||!i.act)throw new Error('no moves');i.setAutoRotate(false);i.set(c);i.setAzimuth(-.75);if(!viewerDrew(i))throw new Error('no hero');el.classList.add('has3d');
    /* a phone that can't keep up gets a lighter picture */
    requestAnimationFrame(function f(t){if(!i)return;if(!t0)t0=t;if(++n<45)return requestAnimationFrame(f);if((t-t0)/n>36)i.lite();});
    return {style:arStyle(),act:function(m,ms,col){return !!i&&i.act(m,ms,col);},hold:function(ms){if(i)i.hold(ms);},destroy:function(){if(!i)return;try{i.destroy();}catch(e){}i=null;h.remove();el.classList.remove('has3d');}};
  }catch(e){try{if(i)i.destroy();}catch(x){}i=null;if(h)h.remove();el.classList.remove('has3d');return null;}}
function arBoss(el){var im=el&&el.querySelector('img');if(!im||arStill()||!im.complete||!im.naturalWidth||!im.offsetWidth)return null;
  var w=im.offsetWidth,h=im.offsetHeight,M=.35,q=Math.min(1.5,window.devicePixelRatio||1),c=document.createElement('canvas'),x=c.getContext('2d'),W=w*(1+2*M),H=h*1.2,raf=0,last=0,t=Math.random()*9,hold=0,fl=0,red=0,alive=true;if(!x)return null;
  c.className='a-warp';c.width=Math.round(W*q);c.height=Math.round(H*q);c.style.cssText='width:'+W+'px;height:'+H+'px;left:'+(im.offsetLeft-w*M)+'px;top:'+(im.offsetTop-h*.2)+'px';
  /* lean: how far the top hangs over (part of the height, + = away from the hero), sq: how tall he stands. Both on a spring */
  var S={lean:[0,0,0,190,13],sq:[1,0,1,260,15],tw:[0,0,0,420,9]},N=44,iw=im.naturalWidth,ih=im.naturalHeight,nx=0;
  function draw(){var b=Math.sin(t*2.1)*.008,i,k,y=H,sh=ih/N;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);
    for(i=N-1;i>=0;i--){k=1-(i+.5)/N;var dh=h/N*(S.sq[0]+b*(1.6-k)),ww=w*(1+(1-S.sq[0])*.55*(1-k*.5)-b*.7*Math.sin(k*3.1)),dx=S.lean[0]*h*Math.pow(k,1.7)+S.tw[0]*h*Math.sin(k*4.2+.4)*k+Math.sin(t*1.3+k*1.6)*k*k*w*.008;y-=dh;x.drawImage(im,0,i*sh,iw,sh,W/2-ww/2+dx,y,ww,dh+1);}
    if(fl>.01||red){x.globalCompositeOperation='source-atop';if(red){x.fillStyle='rgba(255,40,50,'+(.13+.07*Math.sin(t*9))+')';x.fillRect(0,0,W,H);}if(fl>.01){x.fillStyle='rgba(255,255,255,'+Math.min(.9,fl)+')';x.fillRect(0,0,W,H);}x.globalCompositeOperation='source-over';}}
  function step(n){raf=0;if(!alive)return;if(!c.isConnected)return off();raf=requestAnimationFrame(step);var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;if(hold>0){hold-=dt*1000;return;}t+=dt;fl*=Math.pow(.0008,dt);
    for(var j=0;j<3;j++)for(var k in S){var s=S[k],d=dt/3;s[1]+=((s[2]-s[0])*s[3]-s[1]*s[4])*d;s[0]+=s[1]*d;}S.sq[0]=Math.max(.7,Math.min(1.18,S.sq[0]));draw();}
  function off(){if(!alive)return;alive=false;if(raf)cancelAnimationFrame(raf);c.remove();el.classList.remove('haswarp');}
  try{draw();x.getImageData(0,0,1,1);}catch(e){} /* the first one now: no gap when the picture goes */
  el.appendChild(c);el.classList.add('haswarp');raf=requestAnimationFrame(step);
  return {aim:function(l,s){S.lean[2]=l;S.sq[2]=s;},kick:function(l,s,tw){S.lean[1]+=l;S.sq[1]+=s;S.tw[1]+=tw||0;},flash:function(v){fl=v;},rage:function(){red=1;},hold:function(ms){hold=ms;},off:off,on:function(){return alive;},look:function(){return [S.lean[0],S.sq[0]];}};}
