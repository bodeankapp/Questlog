/* Herobit: the Dungeon tab. One tall tower that you climb: every boss lives on its own floor, a tap opens its window, and your hero
   stands on the floor you reached. The art comes from dungeon.js. Loaded after app-pages.js; all parts share one global scope. */
'use strict';
/* Places on the way up ("slots"): 0-35 the floors, 36 the door on the roof, 37 and up the rocks Beyond.
   state.climb = the slot where you last saw your hero. After a win it is one behind, and he climbs. */
var TW={el:null,sig:'',on:false,focus:null,sc:{},fit:{},noL:{},top:null,w:0,busy:false,ct:0,cam:0};
function twDoor(){return realmOrder(false).length;}
function towerPos(){var n=nextBoss(),o=realmOrder(false),e=realmOrder(true);return n<0?(state.doorOpen?o.length+e.length:o.length):n===GUARD?o.length:BOSS.BOSSES[n].beyond?o.length+1+e.indexOf(n):o.indexOf(n);}
function twSlot(i){if(i===GUARD)return twDoor();var d=BOSS.BOSSES[i].beyond;return (d?twDoor()+1:0)+realmOrder(!!d).indexOf(i);}
function twAcc(i){return i===GUARD?bacc(i):DUNGEON.tone(bacc(i),bZone(i));}
function twSt(i){return bDead(i)?'done':bUnlocked(i)?'now':'locked';}
function bBig(b){return b.tier!=='minor';}
/* the tower has nine parts; each ends with a big boss */
function bZone(i){var o=realmOrder(false),n=o.indexOf(i);if(n<0)return -1;return Math.min(8,o.slice(0,n).filter(function(x){return bBig(BOSS.BOSSES[x]);}).length);}

/* ---------- the page ---------- */
function dungeonView(){if(!unlocked('dungeon'))return lockedCard('dungeon');if(ui.arena!=null)return arenaView(ui.arena);
  if(typeof state.climb!=='number')state.climb=towerPos();
  var o=realmOrder(false),e=realmOrder(true),p=towerPos(),n=baseDone(),c=state.bossChests,by=p>o.length;
  return '<section class="climb" aria-label="The tower"><div class="tw-h'+(c.length?' hc':'')+'"><span class="dgn-f">'+(by?'Beyond <b class="num">'+(p-o.length)+'</b><i> of '+e.length+'</i>':p===o.length?'<b>The summit</b>':'Floor <b class="num">'+(p+1)+'</b><i> of '+o.length+'</i>')+'</span>'+
     (c.length?'<button class="tw-c" data-act="open-bchest" data-id="'+c[0].id+'" aria-label="Open '+bcName(c[0].kind).toLowerCase()+', '+c.length+' waiting">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c[0].kind):'',{size:30,cls:'ia-bob'},ic('trophy'))+'<b class="num">'+c.length+'</b></button>':'')+
     '<button class="tw-o" data-act="tmap" aria-label="Map of the whole tower">'+MAPIC+'<span>Map</span></button><button class="tw-k" data-act="dkey" aria-label="The key: '+n+' of 9 pieces. Trophies">'+KEYIC+'<b class="num">'+n+'/9</b></button><button class="tw-i" data-act="dinfo" aria-label="How the tower works">i</button></div>'+
   '<div id="tw"></div><button class="tw-me" data-act="tw-me" hidden>'+ic('chev')+'<span>My floor</span></button></section>';}
var MAPIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 21V9M17 21V9M4 21h16M5 9h14M5 9V4h3v2.500h2.500V4h3v2.500H16V4h3v5M10.500 21v-3.500a1.500 1.500 0 013 0V21"/></svg>';
var KEYIC='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7 1.500l5.500 5.500-4 4V13h3v2.500h-3v2h4V20h-4v2.500h-3V11l-4-4zm0 3.300L4.800 7 7 9.200 9.200 7z"/></svg>';
/* one floor = one button; its picture is drawn when it comes near the screen */
function twBuild(){var o=realmOrder(false),e=state.doorOpen?realmOrder(true):[],H=DUNGEON.H,n=baseDone(),h='<div class="fl base" style="aspect-ratio:400/'+H.base+'" data-p="base"></div>',
    row=function(i,k,by){var b=BOSS.BOSSES[i],st=twSt(i),big=bBig(b),s=twSlot(i);
      return '<button class="fl '+st+(big?' big':'')+(by?' isle':'')+'" data-act="enter" data-id="'+i+'" data-s="'+s+'" style="aspect-ratio:400/'+(by?(big?H.bigIsle:H.isle):(big?H.big:H.floor))+';--acc:'+twAcc(i)+'" aria-label="'+(by?'Beyond ':'Floor ')+k+', '+
        (st==='locked'?'level '+b.recLevel+', not reached yet':esc(b.name)+', level '+b.recLevel+(st==='done'?', beaten':', your next fight'))+'"></button>';};
  o.forEach(function(i,x){h+=row(i,x+1,false);});
  /* the roof: the great door, and the Warden before it. Beaten but not opened yet: a tap opens the door */
  var gs=twSt(GUARD),gb=BOSS.BOSSES[GUARD],op=gs==='done'&&!state.doorOpen;
  h+='<button class="fl big door '+gs+(state.doorOpen?' open':'')+'" data-act="'+(op?'door':'enter')+'" data-id="'+GUARD+'" data-s="'+o.length+'" style="aspect-ratio:400/'+H.door+';--acc:'+twAcc(GUARD)+'" aria-label="The roof, '+(op?'open the door':(gs==='locked'?'level '+gb.recLevel+', not reached yet, '+n+' of 9 key pieces':esc(gb.name)+', level '+gb.recLevel+(gs==='done'?', beaten':state.doorOpen?', a fight you can still take':', your next fight'))+(state.doorOpen?'. The door is open':'. He guards the door'))+'"></button>';
  e.forEach(function(i,x){h+=row(i,x+1,true);});
  h+='<div class="fl cap" style="aspect-ratio:400/'+H.cap+'" data-p="cap"></div>';
  var el=document.createElement('div');el.className='tw';el.innerHTML=h;return el;}
/* what is on a floor. look: how it is drawn, which is still dark for the floor the hero is climbing to */
function twInner(f,look){var p=f.getAttribute('data-p'),k,u,i=+f.getAttribute('data-id'),b,big,s=+f.getAttribute('data-s'),o,z;
  if(p){k=p;u=TW.sc[k]||(TW.sc[k]=p==='base'?DUNGEON.base():DUNGEON.cap());
    return '<div class="fl-in"><img class="fl-bg" src="'+u+'" alt="" draggable="false"></div>';}
  b=BOSS.BOSSES[i];big=bBig(b);if(i===GUARD)return twRoof(b,look);z=bZone(i);k=i+look;
  o={k:bnum(i),of:realmOrder(!!b.beyond).length,big:big,zone:z,by:z<0,st:look};
  u=TW.sc[k]||(TW.sc[k]=DUNGEON.frame(o));
  return '<div class="fl-in '+look+'"><div class="fl-r">'+lairImg(i)+(look==='now'?'<i class="fl-glow"></i><i class="fl-m"></i><i class="fl-m m2"></i>':look==='done'?'<i class="fl-w"></i>':'')+'</div><span class="fl-l"><img src="'+(TW.lad||(TW.lad=DUNGEON.ladder()))+'" alt="" draggable="false"></span><img class="fl-bg" src="'+u+'" alt="" draggable="false">'+
    '<span class="fl-b" data-fit>'+bart(i,look!=='now')+'</span>'+(look==='now'?'<i class="fl-em"><i></i><i></i><i></i><i></i><i></i></i>':'')+
    '<span class="fl-p '+look+'"><b class="num">'+o.k+'</b><span>'+(look==='locked'?'???':esc(b.name))+'</span>'+(look==='done'?'<em class="fl-ok">'+ic('check')+'</em>':'<em class="num">Lv '+b.recLevel+'</em>')+'</span></div>';}
/* the roof. The nine locks over the door light up with the key pieces; the numbers are the places of the locks in the lair picture */
function twRoof(b,look){var n=baseDone(),op=look==='done'&&!state.doorOpen,l='',j,a;for(j=0;j<9;j++){a=Math.PI*(1-(j+.5)/9);l+='<i class="fl-k'+(j<n?' on':'')+'" style="--x:'+(200+Math.cos(a)*125.4).toFixed(1)+';--y:'+(185.6+Math.sin(a)*140.2).toFixed(1)+'"></i>';}
  return '<div class="fl-in '+look+'"><div class="fl-r">'+lairImg(GUARD)+(state.doorOpen?'':l)+(look==='now'?'<i class="fl-glow"></i><i class="fl-m"></i>':'')+'</div><img class="fl-bg" src="'+(TW.sc.roof||(TW.sc.roof=DUNGEON.frame({k:36,of:36,big:true,zone:8,st:'now',roof:true})))+'" alt="" draggable="false">'+
    (op?'':'<span class="fl-b" data-fit>'+bart(GUARD,look!=='now')+'</span>')+(look==='now'?'<i class="fl-em"><i></i><i></i><i></i><i></i><i></i></i>':'')+
    (op?'<span class="fl-p now open"><span>Open the door</span></span>':'<span class="fl-p '+look+'"><b>'+KEYIC+'</b><span>'+(look==='locked'?'???':esc(b.name))+'</span>'+(look==='done'?'<em class="fl-ok">'+ic('check')+'</em>':'<em class="num">Lv '+b.recLevel+'</em>')+'</span>')+'</div>';}
/* the lair of a boss: one picture for his floor, his window and the fight (made with hero3d/dev/lair.mjs). A missing one becomes a drawn cave */
function lairSrc(i){return TW.noL[i]||bfile(i).replace('bosses3d','lairs')+(i===GUARD&&state.doorOpen?'-echo':'')+'.webp';}
function lairImg(i,id){return '<img class="lair"'+(id?' id="'+id+'"':'')+' data-lair="'+i+'" src="'+lairSrc(i)+'" alt="" width="800" height="720" decoding="async" draggable="false">';}
document.addEventListener('error',function(e){var t=e.target,i=t&&t.tagName==='IMG'?t.getAttribute('data-lair'):null;if(i==null||TW.noL[i])return;t.src=TW.noL[i]=DUNGEON.cave(bZone(+i),+i,twAcc(+i));},true);
function twLook(f){var s=+f.getAttribute('data-s'),st=f.classList.contains('done')?'done':f.classList.contains('now')?'now':'locked';return st==='now'&&s===towerPos()&&state.climb<s?'locked':st;}
function twFill(f){if(f.getAttribute('data-f'))return;f.setAttribute('data-f','1');f.insertAdjacentHTML('afterbegin',twInner(f,twLook(f)));bfitAll(f);}
/* pictures measured before are placed at once, so a redraw does not blink */
function bfitAll(el){[].forEach.call(el.querySelectorAll('[data-fit]>img'),function(i){if(i.classList.contains('ok'))return;i.decoding='sync';i.style.transition='none';bfit(i);});}
/* positions are measured once per width, so scrolling costs almost nothing */
function twMeasure(){if(!TW.el||!TW.el.isConnected)return null;var w=TW.el.clientWidth;if(TW.top&&TW.w===w)return TW.top;TW.w=w;
  var y0=TW.el.getBoundingClientRect().top+window.scrollY;TW.top=[].map.call(TW.el.children,function(f){return {f:f,s:f.hasAttribute('data-s')?+f.getAttribute('data-s'):-1,y:y0+f.offsetTop,h:f.offsetHeight};});return TW.top;}
function twAt(s){return (twMeasure()||[]).filter(function(x){return x.s===s;})[0]||null;}
function twScroll(){if(!TW.on)return;var l=twMeasure();if(!l)return;var y=window.scrollY,h=innerHeight,m=twAt(towerPos()),b=document.querySelector('.tw-me');
  l.forEach(function(x){if(x.y+x.h>y-h*.8&&x.y<y+h*1.8)twFill(x.f);});
  if(b&&m){var up=m.y+m.h*.6<y+70,dn=m.y+m.h*.5>y+h-90;b.hidden=!(up||dn)||TW.busy;b.classList.toggle('dn',dn);}}
/* the scroll place that puts a floor in the middle of the free part of the screen */
function twY(s){var x=twAt(s);if(!x)return 0;return Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,x.y+x.h/2-(innerHeight-24)/2));}
function twGoto(s,smooth){var y=twY(s);if(smooth&&!twStill())window.scrollTo({top:y,behavior:'smooth'});else window.scrollTo(0,y);twScroll();}
function twStill(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
var twRaf=0;window.addEventListener('scroll',function(){if(!TW.on||twRaf)return;twRaf=requestAnimationFrame(function(){twRaf=0;twScroll();});},{passive:true});
window.addEventListener('resize',function(){if(TW.on)twScroll();});
['touchstart','wheel'].forEach(function(n){window.addEventListener(n,function(){TW.cam=0;},{passive:true});}); /* your finger always wins from the camera */

/* the tower itself stays the same element while the app redraws around it, so nothing flickers. Runs in render(), right after the page is built */
function towerSync(y){var h=document.getElementById('tw');if(!h){TW.on=false;return;}
  var pos=towerPos(),fresh=!TW.on,late;if(state.climb>pos)state.climb=pos;else if(pos-state.climb>1)state.climb=pos-1;late=state.climb<pos;
  var sig=[state.bossesDefeated.join(),state.doorOpen,pos].join('|'),neu=!TW.el||TW.sig!==sig;
  if(neu){TW.el=twBuild();TW.sig=sig;TW.busy=false;}
  h.appendChild(TW.el);TW.on=true;TW.top=null;
  if(neu)twHero(state.climb);
  if(fresh||neu)twGoto(TW.focus!=null?TW.focus:state.climb);else{if(window.scrollY!==y)window.scrollTo(0,y);twScroll();}
  TW.focus=null;if(late&&!TW.busy)twWait();}

/* ---------- the hero on the tower ---------- */
function twSpot(s){var x=twAt(s),c=x&&x.f.classList,g=DUNGEON.GEO,o;if(!x)return null;
  o={x:c.contains('door')?92:g.hero,b:g.foot[c.contains('isle')?(c.contains('big')?'bigIsle':'isle'):c.contains('big')?'big':'floor']};
  return {x:o.x,b:o.b,el:x};}
function twHero(s){var p=twSpot(s),h=TW.el.querySelector('.tw-hero');if(!p)return null;
  if(!h){h=document.createElement('span');h.className='tw-hero';h.innerHTML='<i class="twh-s"></i><span class="twh-w"><span class="twh-i" data-fit data-hero style="'+heroVarsStyle()+'"></span></span>';}
  p.el.f.appendChild(h);h.style.left=p.x/4+'%';h.style.bottom='calc('+p.b+'*var(--u))';h.querySelector('.twh-w').style.transform='';
  [].forEach.call(TW.el.querySelectorAll('.fl.me'),function(f){f.classList.remove('me');});p.el.f.classList.add('me');return h;}
/* wait until every window is closed, then climb */
function twWait(){clearTimeout(TW.ct);TW.ct=setTimeout(function(){if(!TW.on||TW.busy||!state||state.climb>=towerPos())return;
  if(ui.modal||ui.fighting||document.getElementById('lvup')||LVHOLD||(typeof SHEET!=='undefined'&&SHEET.open)||(typeof JC!=='undefined'&&JC.el)||document.hidden)return twWait();twClimb();},380);}
function twClimb(){var a=state.climb,b=towerPos(),A=twSpot(a),B=twSpot(b),h,w;if(!A||!B)return;
  var end=function(){TW.busy=false;if(!TW.on||!B.el.f.isConnected)return;state.climb=b;save();twReveal(B.el.f);twScroll();};
  twFill(A.el.f);twFill(B.el.f);A.el.f.classList.add('stamp');
  if(twStill()||!document.body.animate){twHero(b);twGoto(b);end();return;}
  TW.busy=true;h=twHero(b);w=h.querySelector('.twh-w');
  /* the way there, in px from his new place: to the ladder that just fell down behind him, up, and one step in. From the roof he walks into the light */
  var u=TW.w/400,dr=A.el.f.classList.contains('door'),lx=DUNGEON.GEO.ladder,
    ga=A.el.y+A.el.h-A.b*u,gb=B.el.y+B.el.h-B.b*u,T=function(x,y,o){return {transform:'translate('+((x-B.x)*u).toFixed(1)+'px,'+(y-gb).toFixed(1)+'px)',opacity:o==null?1:o};},kf,ms,turn;
  if(!dr){kf=[T(A.x,ga),T(lx,ga),T(lx,A.el.y+4*u),T(lx,gb),T(B.x,gb)];[0,.22,.84,.92,1].forEach(function(t,i){kf[i].offset=t;});ms=2100;turn=[-1,1,1];}
  else{kf=[T(A.x,ga),T(200,ga),T(200,ga-10*u,0),T(B.x,gb+40*u,0),T(B.x,gb)];[0,.36,.5,.68,1].forEach(function(t,i){kf[i].offset=t;});ms=1500;turn=[1,1,1];}
  var fl=function(d){w.style.transform=d<0?'scaleX(-1)':'';},an;h.classList.add('walk');fl(turn[0]);setTimeout(function(){fl(turn[1]);},ms*.22);setTimeout(function(){fl(turn[2]);},ms*.92);
  an=h.animate(kf,{duration:ms,easing:'linear'});TW.cam=1;
  var y0=window.scrollY,y1=twY(b),t0=performance.now();(function cam(){var t=Math.min(1,(performance.now()-t0)/ms),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;if(!TW.cam||!TW.on)return;window.scrollTo(0,y0+(y1-y0)*e);if(t<1)requestAnimationFrame(cam);})();
  setTimeout(function(){h.classList.remove('walk');end();},ms+30);}
/* the torches of the new floor light up and its boss steps out of the dark */
function twReveal(f){var old=f.querySelector('.fl-in'),n;if(!f.getAttribute('data-f'))return twFill(f);if(!old)return;
  old.insertAdjacentHTML('afterend',twInner(f,twLook(f)));n=old.nextSibling;bfitAll(n);if(n.className===old.className){old.remove();return;}n.classList.add('rise');setTimeout(function(){old.remove();n.classList.remove('rise');},900);}

/* ---------- every boss picture has its own empty edges: measure them once, then set the feet on the floor and fill the box ---------- */
function bfit(img){var box=img.parentNode;if(!box||!box.hasAttribute||!box.hasAttribute('data-fit'))return;
  var src=img.getAttribute('src'),k=src.length>300?src.length+src.slice(-40):src.replace('-s.webp','.webp'),m=TW.fit[k],w=60,h,c,x,y,d,row,cl,n;if(!m&&!img.naturalWidth)return;
  if(!m){m=[.08,.08,.92,.94];try{h=Math.round(w*img.naturalHeight/img.naturalWidth);c=document.createElement('canvas');c.width=w;c.height=h;c=c.getContext('2d');c.drawImage(img,0,0,w,h);d=c.getImageData(0,0,w,h).data;row=[];cl=[];
      for(y=0;y<h;y++)for(x=0;x<w;x++)if(d[(y*w+x)*4+3]>130){row[y]=(row[y]||0)+1;cl[x]=(cl[x]||0)+1;}
      var a=function(l,len,min){var i=0,j=len-1;while(i<len&&!(l[i]>=min))i++;while(j>i&&!(l[j]>=min))j--;return [i/len,(j+1)/len];},v=a(row,h,2),q=a(cl,w,2);if(v[1]-v[0]>.1&&q[1]-q[0]>.05)m=[q[0],v[0],q[1],v[1]];}catch(e){}TW.fit[k]=m;}
  var W=box.clientWidth,H=box.clientHeight,hd=box.getAttribute('data-fit')==='head';if(!W||!H)return;n=img.naturalWidth?img.naturalWidth/img.naturalHeight:+img.getAttribute('width')/+img.getAttribute('height');if(!n)return;
  var ih=Math.min(H/(m[3]-m[1]),W/(n*(m[2]-m[0]))),iw;if(hd)ih=H/(m[3]-m[1])/.56;iw=ih*n;
  img.style.height=ih/H*100+'%';img.style.width=iw/W*100+'%';img.style.left=(50-(m[0]+m[2])/2*iw/W*100)+'%';img.style.bottom=(hd?100-6-(1-m[1])*ih/H*100:-(1-m[3])*ih/H*100)+'%';img.style.setProperty('--ft',m[3]*100+'%');img.classList.add('ok');}
document.addEventListener('load',function(e){if(e.target&&e.target.tagName==='IMG')bfit(e.target);},true);

/* ---------- a boss's window ---------- */
function bossSheet(i){var rz=setRisen(i),b=rz||BOSS.BOSSES[i],st=twSt(i),lock=st==='locked',by=!!b.beyond,gd=i===GUARD,o=gd?[]:realmOrder(by),k=o.indexOf(i),rw=b.reward||{},m=MYTHIC.forBoss(i),P=BOSS.pressure(lvl(),b),open=!!(ui.open&&ui.open.boss),
    all=realmOrder(false).concat(GUARD,state.doorOpen?realmOrder(true):[]),at=all.indexOf(i),nav=function(j,c,l){return j==null?'':'<button class="bw-n '+c+'" data-act="enter" data-id="'+j+'" aria-label="'+l+'">'+ic('chev')+'</button>';},prev=k>0?o[k-1]:null,
    paid=state.bossPaid.indexOf(i)>=0;
  return '<div class="bw-a '+st+'" style="--acc:'+bacc(i)+'"><i class="bw-bg">'+lairImg(i)+'</i><span class="bw-b" data-fit>'+bart(i,true)+(lock?'':bart(i))+'</span>'+
     nav(all[at-1],'pv','One floor down')+nav(all[at+1],'nx','One floor up')+'<button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.6)+'</button>'+
     (st==='done'?'<span class="bw-ok">'+ic('check')+(rz?'Beaten once':'Beaten')+'</span>':'')+'</div>'+
   '<div class="bw-in'+(lock?' lk':'')+'"><p class="bw-k">'+bplace(i)+' \u00b7 level '+b.recLevel+'</p><h2>'+(lock?'???':esc(b.name))+'</h2>'+
   (lock&&gd?'<p class="bw-t">He guards the door to the next realm. The whole key and every floor below bring you to him.</p><p class="bw-kp" aria-label="'+baseDone()+' of 9 key pieces">'+KEYIC+'<b class="num">'+baseDone()+' / 9</b></p>':lock?'<p class="bw-t">'+(prev!=null&&bUnlocked(prev)?'Beat '+esc(b1(BOSS.BOSSES[prev].name))+' first.':'Beat '+(by?'rock ':'floor ')+k+' first.')+'</p>':
     '<p class="bw-t">'+esc(b.title)+'</p><div class="bw-w">'+winHtml(i)+'</div>'+weakHtml(b)+
     '<p class="bw-m"><b>Attacks</b> '+b.mechanics.map(function(x){return '<span>'+esc(x.name)+'</span>';}).join('')+(b.duo?'<span>'+esc(b.duo.name)+'</span>':'')+'</p>'+potChips()+
     (st==='done'?'':'<p class="bw-r"><b>First win</b> '+(paid?'<span>Already paid out</span>':'<span class="num">+'+fxs(rw.xp||0)+' XP</span><span class="num">+'+(rw.gold||0)+' gold</span><span>'+bcName(bossChestKind(b))+'</span>'+(i<9?'<span>'+KEYIC+'Key piece</span>':gd&&!state.doorOpen?'<span>'+KEYIC+'Opens the door</span>':'')+(m?'<span style="color:'+MYTHIC_COLOR+'">Mythic item</span>':'')+(bBig(b)&&i!==GUARD?'<span class="bw-s">Set piece</span>':''))+'</p>')+setBossLine(i)+
     '<button class="btn pri full dgn-go" data-act="fight-go" data-id="'+i+'">'+(rz?'Fight the stronger one':st==='done'?'Fight again':fightLbl(b))+'</button>'+
     '<button class="linkb bw-f" data-act="fold" data-id="boss" aria-expanded="'+open+'">'+(open?'Show less':'More about this boss')+'</button>'+
     (open?'<div class="bw-x">'+firedHtml()+'<p>'+esc(b.lore)+'</p><ul class="ar-m">'+b.mechanics.map(function(x){return bLine(x.name,x.desc);}).join('')+(b.duo?bLine(b.duo.name,'Fights at its side and hits you every round. Strike it first.'):'')+(b.phases&&b.phases.length?bLine((b.phases.length+1)+' phases','It changes form as its health drops, and gets more dangerous.'):'')+'</ul>'+
       (P<1?'<p class="ar-p"><b>Level pressure:</b> you are '+(b.recLevel-lvl())+' levels under this boss, so your attack, defence and health are cut to '+Math.round(P*100)+'%.</p>':'')+(m?'<p>Drops <b style="color:'+MYTHIC_COLOR+'">'+esc(m.name)+'</b></p>':'')+'</div>':''))+'</div>';}
function bLine(t,d){return '<li><b>'+esc(t)+'</b> <span class="muted">'+esc(d)+'</span></li>';}
function b1(n){return n.replace(/,.*$/,'');}
function bossOpen(i){if(!BOSS.BOSSES[i]||(BOSS.BOSSES[i].beyond&&!state.doorOpen))return;var was=ui.modal&&ui.modal.type==='boss';if(ui.tab!=='dungeon'||ui.sub){ui.tab='dungeon';ui.sub=null;}
  ui.arena=null;ui.modal={type:'boss',id:i,seen:was};render();if(was&&TW.on)twGoto(twSlot(i),true);}
function sheetHead(t){return '<div class="is-h"><div><h2>'+t+'</h2></div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>';}
/* the key, and one trophy per big boss */
function trophyCells(){return BOSS.BOSSES.map(function(b,i){return i;}).filter(function(i){return !!TROPHY[i];}).map(function(i){var b=BOSS.BOSSES[i],got=state.trophies.some(function(t){return t.boss===i;});
  return '<button class="tcell" data-act="trophy" data-id="'+i+'"'+(got?'':' disabled')+' aria-label="'+(got?esc(b.name)+' trophy':'Locked trophy')+'">'+trophyMedal(i,got)+'<span class="small'+(got?'':' muted')+'">'+(got?esc(b.name.replace(/^The /,'').split(/[ ,]/).slice(0,2).join(' ')):'Locked')+'</span></button>';}).join('');}
function keySheet(){var n=baseDone(),cells=trophyCells(),up=bUnlocked(GUARD)&&!bDead(GUARD);
  return sheetHead(n>=9?'The key is whole':'Key: '+n+' of 9 pieces')+'<div class="dgn-k9">'+keySvg()+'<p class="small muted">'+(state.doorOpen?'The door on the roof is open. Rocks float beyond it, and each one has a boss.':doorReady()?'The Warden is beaten. Turn the key in the lock on the roof.':up?'The Warden of the door is awake. Beat him and the door opens.':n>=9?'Climb on to the roof. The Warden of the door waits there at level 99.':'Every big boss leaves one piece. The whole key wakes the Warden of the door on the roof. Until the door opens, XP stops at level 99.')+'</p>'+
   (state.doorOpen?'':doorReady()?'<button class="btn pri full" data-act="door">Open the door</button>':up?'<button class="btn pri full" data-act="enter" data-id="'+GUARD+'">Face the Warden</button>':'')+'<h3>Trophies</h3><div class="tshelf">'+cells+'</div></div>';}
/* short and clear; the odds are a small table per chest behind "See the odds" */
function towerSheet(){var op=!!(ui.open&&ui.open.odds),sm=realmOrder(false).filter(function(i){return !bBig(BOSS.BOSSES[i]);}),nx=sm.filter(function(i){return !bDead(i);})[0],T=[['Small chest','minor',nx==null?sm[sm.length-1]:nx],['Boss chest','major',0],['Warden\'s chest','guard',GUARD]];
  return sheetHead('How the tower works')+'<div class="dgn-i"><ul class="tw-how">'+
     [['M12 20V5M6 11l6-6 6 6','<b>Climb.</b> Beat the boss on your floor to go one floor up.'],['M6 12.500l4 4 8-9','<b>No risk.</b> A loss costs nothing. Try again when you are stronger.'],['M4 10h16v9H4zM4 10l2-5h12l2 5M12 10v4','<b>Loot.</b> The first win over a boss gives a chest.'],['K','<b>The key.</b> Nine big bosses each hold a piece. The whole key wakes the Warden of the door.']].map(function(x){return '<li>'+(x[0]==='K'?KEYIC:pdIcon(x[0],2.4))+'<span>'+x[1]+'</span></li>';}).join('')+'</ul>'+
   '<p class="tw-pw"><span>Your power</span><b class="num">'+fmtN(Math.round(BOSS.power(heroObj().stats)))+'</b></p>'+
   '<button class="linkb bw-f" data-act="fold" data-id="odds" aria-expanded="'+op+'">'+(op?'Hide the odds':'See the odds')+'</button>'+
   (op?T.map(function(t){var c=chestTier({kind:t[1],boss:t[2]}),rows=oddsRows(c.mods);return '<table class="tw-od"><caption>'+t[0]+' <span>'+c.n+(c.n===1?' item':' items')+(t[1]==='major'?' + the boss\'s mythic. One is a set piece':t[1]==='guard'?', one always Legendary':'')+'</span></caption><tbody><tr>'+rows.map(function(r){return '<th scope="col"><i style="background:'+rc(r[0])+'"></i>'+rlabel(r[0])+'</th>';}).join('')+'</tr><tr>'+rows.map(function(r){return '<td class="num">'+(r[1]<10?r[1].toFixed(1):Math.round(r[1]))+'%</td>';}).join('')+'</tr></tbody></table>';}).join('')+'<p class="small muted">Chance per item, at your level and luck.</p>':'')+bossChestRow()+'</div>';}
/* ---------- the map: the whole tower on one screen. Two pictures made with hero3d/dev/tower.mjs: the dark tower, and the lit one that shows up to your floor.
   Places are worked out the same way as in hero3d/tower/tower.js: 1 unit = one floor, view 34.8 wide and 58 high from y -4, camera tilted .09 */
var TM={h:58,w:34.8,el:.09,cy:25};
function tmY(y,z){return 50+((y-TM.cy)*Math.cos(TM.el)-(z||0)*Math.sin(TM.el))/TM.h*100;}
function twRock(i){return [5.2*Math.sin(i*.8-.9),43.2+i*.535];}
/* place of a slot in % of the picture: from the left, from below */
function tmAt(s){var d=twDoor(),q;if(s<d)return [50,tmY(s+.5,5.5-1.9*s/36)];if(s===d)return [50,tmY(38.6,1.2)];q=twRock(s-d-1);return [50+q[0]/TM.w*100,tmY(q[1]+.3,0)];}
function mapSheet(){var o=realmOrder(false),e=realmOrder(true),d=o.length,p=towerPos(),n=baseDone(),lit=state.doorOpen?tmY(p>d+e.length-1&&nextBoss()<0?56:twRock(Math.max(0,p-d-1))[1]-.35):bDead(GUARD)?tmY(36.1,4.5):tmY(p,5.5-1.9*p/36),side=0,h='',f=function(v){return v.toFixed(2);},
    lab=function(s,i){var st=twSt(i);return (s<d?'Floor '+(s+1):s===d?'The roof':'Beyond '+(s-d))+', '+(s===p?'you are here':st==='done'?'beaten':'not beaten yet');};
  o.forEach(function(i,s){var y0=tmY(s,5.5-1.9*s/36),y1=tmY(s+1,5.5-1.9*(s+1)/36);h+='<button class="twm-f" data-act="map-go" data-id="'+s+'" aria-label="'+lab(s,i)+'" style="bottom:'+f(y0)+'%;height:'+f(y1-y0)+'%"></button>';});
  h+='<button class="twm-f" data-act="map-go" data-id="'+d+'" aria-label="'+lab(d,GUARD)+'" style="bottom:'+f(tmY(36,4.5))+'%;height:'+f(tmY(41.8)-tmY(36,4.5))+'%"></button>';
  e.forEach(function(i,k){var a=tmAt(d+1+k);h+='<button class="twm-r" data-act="map-go" data-id="'+(state.doorOpen?d+1+k:d)+'" aria-label="'+(state.doorOpen?lab(d+1+k,i):'Beyond the door')+'" style="left:'+f(a[0])+'%;bottom:'+f(a[1])+'%"></button>';});
  /* the nine big bosses, left and right in turn, each with his piece of the key */
  o.forEach(function(i,s){var b=BOSS.BOSSES[i],st,a;if(!bBig(b))return;st=twSt(i);a=tmAt(s);h+='<button class="twm-b '+st+(side%2?' rt':' lf')+'" data-act="map-go" data-id="'+s+'" aria-label="'+(st==='locked'?'Big boss':esc(b.name))+', '+lab(s,i).toLowerCase()+', level '+b.recLevel+'" style="bottom:'+f(a[1])+'%;--acc:'+bacc(i)+'"><span class="twm-p" data-fit="head">'+bart(i,true)+'</span><b class="num">'+b.recLevel+'</b>'+(st==='done'?'<em>'+KEYIC+'</em>':'')+'</button>';side++;});
  var gs=twSt(GUARD);h+='<button class="twm-b twm-g '+gs+'" data-act="map-go" data-id="'+d+'" aria-label="'+(gs==='locked'?'The Warden of the door':esc(BOSS.BOSSES[GUARD].name))+', '+lab(d,GUARD).toLowerCase()+', level 99" style="bottom:'+f(tmY(38.6))+'%;--acc:'+bacc(GUARD)+'"><span class="twm-p" data-fit="head">'+bart(GUARD,true)+'</span><b class="num">99</b></button>';
  for(var j=0;j<9;j++){var t=Math.PI*(1-(j+.5)/9);h+='<i class="twm-k'+(j<n?' on':'')+'" style="left:'+f(50+Math.cos(t)*1.85/TM.w*100)+'%;bottom:'+f(tmY(38.2+Math.sin(t)*2.0,1.7))+'%"></i>';}
  var m=tmAt(p>d+e.length?d+e.length:p);
  h+='<span class="twm-me" style="left:'+f(p===d?m[0]-10:m[0])+'%;bottom:'+f(m[1])+'%"><span class="twm-hd" data-fit="head" data-hero style="'+heroVarsStyle()+'"></span><b class="num">'+(p<d?p+1:p===d?'Roof':p-d>e.length?e.length:p-d)+'</b></span>';
  return '<div class="twm-h"><h2>The tower</h2><span class="num">'+(state.doorOpen?'Beyond '+e.filter(bDead).length+' of '+e.length:o.filter(bDead).length+' of '+d+' beaten')+'</span><button class="is-x" data-act="close" aria-label="Close the map">'+pdIcon('M6 6l12 12M18 6L6 18',2.6)+'</button></div>'+
   '<div class="twm-v"><div class="twmap" style="--oy:'+f(100-m[1])+'%"><img src="lairs/tower.webp" alt="" draggable="false"><img class="twm-lit" src="lairs/tower-lit.webp" alt="" draggable="false" style="--l:'+f(Math.max(0,100-lit))+'%">'+h+'</div></div>';}
/* tap a place: dive into it, close the map, stand at that floor */
function mapGo(s){var t=document.querySelector('.twmap'),m=tmAt(s),go=function(){ui.modal=null;TW.focus=s;render();if(TW.on)twGoto(s);TW.focus=null;};if(!t||!t.animate||twStill())return go();if(TM.busy)return;TM.busy=true;
  t.style.transformOrigin='50% '+(100-m[1])+'%';t.animate([{transform:'none',opacity:1},{transform:'scale(3.600)',opacity:.2}],{duration:300,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'});setTimeout(function(){TM.busy=false;if(ui.modal&&ui.modal.type==='tmap')go();},290);}
/* unopened boss chests share one row: the first opens, the rest wait behind it */
function bossChestRow(){var l=state.bossChests,c=l[0];if(!c)return '';
  return '<div class="card dgn-c">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c.kind):'',{size:48,cls:'ia-bob'})+'<div class="dgn-ct"><b>'+(l.length>1?l.length+' boss chests':bcName(c.kind))+infoBtn('ch-b'+c.id)+'</b><span class="small muted">'+bcDesc(c)+'</span></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div>'+
   oddsBox('ch-b'+c.id,chestTier(c).mods,chestTier(c).n+(chestTier(c).n===1?' item.':' items.')+(c.m?' Plus the boss\'s mythic item.':''),setChestNote(c));}
