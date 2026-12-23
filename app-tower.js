/* Life Questlog: the Dungeon tab. One tall tower that you climb: every boss lives on its own floor, a tap opens its window, and your hero
   stands on the floor you reached. The art comes from dungeon.js. Loaded after app-pages.js; all parts share one global scope. */
'use strict';
/* Places on the way up ("slots"): 0-35 the floors, 36 the door on the roof, 37 and up the rocks Beyond.
   state.climb = the slot where you last saw your hero. After a win it is one behind, and he climbs. */
var TW={el:null,sig:'',on:false,focus:null,sc:{},fit:{},noL:{},top:null,w:0,busy:false,ct:0,cam:0};
function twDoor(){return realmOrder(false).length;}
function towerPos(){var n=nextBoss(),o=realmOrder(false),e=realmOrder(true);return n<0?(state.doorOpen?o.length+e.length:o.length):BOSS.BOSSES[n].beyond?o.length+1+e.indexOf(n):o.indexOf(n);}
function twSlot(i){var d=BOSS.BOSSES[i].beyond;return (d?twDoor()+1:0)+realmOrder(!!d).indexOf(i);}
function twAcc(i){return DUNGEON.tone(bacc(i),bZone(i));}
function twSt(i){return bDead(i)?'done':bUnlocked(i)?'now':'locked';}
function bBig(b){return b.tier!=='minor';}
/* the tower has nine parts; each ends with a big boss */
function bZone(i){var o=realmOrder(false),n=o.indexOf(i);if(n<0)return -1;return Math.min(8,o.slice(0,n).filter(function(x){return bBig(BOSS.BOSSES[x]);}).length);}

/* ---------- the page ---------- */
function dungeonView(){if(!unlocked('dungeon'))return lockedCard('dungeon');if(ui.arena!=null)return arenaView(ui.arena);
  if(typeof state.climb!=='number')state.climb=towerPos();
  var o=realmOrder(false),e=realmOrder(true),p=towerPos(),n=baseDone(),c=state.bossChests,by=p>o.length;
  return '<section class="climb" aria-label="The tower"><div class="tw-h"><span class="dgn-f">'+(by?'Beyond <b class="num">'+(p-o.length)+'</b> of '+e.length:p===o.length?'<b>The summit</b>':'Floor <b class="num">'+(p+1)+'</b> of '+o.length)+'</span>'+
     (c.length?'<button class="tw-c" data-act="open-bchest" data-id="'+c[0].id+'" aria-label="Open '+bcName(c[0].kind).toLowerCase()+', '+c.length+' waiting">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c[0].kind):'',{size:30,cls:'ia-bob'},ic('trophy'))+'<b class="num">'+c.length+'</b></button>':'')+
     '<button class="tw-k" data-act="dkey" aria-label="The key: '+n+' of 9 pieces. Trophies">'+KEYIC+'<b class="num">'+n+'/9</b></button><button class="tw-i" data-act="dinfo" aria-label="How the tower works">i</button></div>'+
   '<div id="tw"></div><button class="tw-me" data-act="tw-me" hidden>'+ic('chev')+'<span>My floor</span></button></section>';}
var KEYIC='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7 1.500l5.500 5.500-4 4V13h3v2.500h-3v2h4V20h-4v2.500h-3V11l-4-4zm0 3.300L4.800 7 7 9.200 9.200 7z"/></svg>';
/* one floor = one button; its picture is drawn when it comes near the screen */
function twBuild(){var o=realmOrder(false),e=state.doorOpen?realmOrder(true):[],H=DUNGEON.H,n=baseDone(),h='<div class="fl base" style="aspect-ratio:400/'+H.base+'" data-p="base"></div>',
    row=function(i,k,by){var b=BOSS.BOSSES[i],st=twSt(i),big=bBig(b),d=k%2?-1:1,s=twSlot(i);
      return '<button class="fl '+st+(big?' big':'')+(by?' isle':'')+(d>0?' rt':'')+'" data-act="enter" data-id="'+i+'" data-s="'+s+'" style="aspect-ratio:400/'+(by?(big?H.bigIsle:H.isle):(big?H.big:H.floor))+';--acc:'+twAcc(i)+'" aria-label="'+(by?'Beyond ':'Floor ')+k+', '+
        (st==='locked'?'level '+b.recLevel+', not reached yet':esc(b.name)+', level '+b.recLevel+(st==='done'?', beaten':', your next fight'))+'"></button>';};
  o.forEach(function(i,x){h+=row(i,x+1,false);});
  h+='<button class="fl door" data-act="'+(n>=9?'door':'dkey')+'" data-s="'+o.length+'" data-p="door" style="aspect-ratio:400/'+H.door+'" aria-label="'+(state.doorOpen?'The open door':n>=9?'Open the door':'The door at the top, '+n+' of 9 key pieces')+'"></button>';
  e.forEach(function(i,x){h+=row(i,x+1,true);});
  h+='<div class="fl cap" style="aspect-ratio:400/'+H.cap+'" data-p="cap"></div>';
  var el=document.createElement('div');el.className='tw';el.innerHTML=h;return el;}
/* what is on a floor. look: how it is drawn, which is still dark for the floor the hero is climbing to */
function twInner(f,look){var p=f.getAttribute('data-p'),k,u,i=+f.getAttribute('data-id'),b,big,s=+f.getAttribute('data-s'),o,z;
  if(p){k=p+(p==='door'?baseDone()+!!state.doorOpen:'');u=TW.sc[k]||(TW.sc[k]=p==='base'?DUNGEON.base():p==='cap'?DUNGEON.cap():DUNGEON.door(baseDone(),state.doorOpen));
    return '<div class="fl-in"><img class="fl-bg" src="'+u+'" alt="" draggable="false">'+(p==='door'&&baseDone()>=9&&!state.doorOpen?'<i class="fl-glow"></i><span class="fl-p now"><span>Open the door</span></span>':'')+'</div>';}
  b=BOSS.BOSSES[i];big=bBig(b);z=bZone(i);k=i+look;
  o={k:bnum(i),of:realmOrder(!!b.beyond).length,big:big,zone:z,by:z<0,st:look};
  u=TW.sc[k]||(TW.sc[k]=DUNGEON.frame(o));
  return '<div class="fl-in '+look+'"><div class="fl-r">'+lairImg(i)+(look==='now'?'<i class="fl-glow"></i><i class="fl-m"></i><i class="fl-m m2"></i>':look==='done'?'<i class="fl-w"></i>':'')+'</div><span class="fl-l"><img src="'+(TW.lad||(TW.lad=DUNGEON.ladder()))+'" alt="" draggable="false"></span><img class="fl-bg" src="'+u+'" alt="" draggable="false">'+
    '<span class="fl-b" data-fit>'+bart(i,look!=='now')+'</span>'+(look==='now'?'<i class="fl-em"><i></i><i></i><i></i><i></i><i></i></i>':'')+
    '<span class="fl-p '+look+'"><b class="num">'+o.k+'</b><span>'+(look==='locked'?'???':esc(b.name))+'</span>'+(look==='done'?'<em class="fl-ok">'+ic('check')+'</em>':'<em class="num">Lv '+b.recLevel+'</em>')+'</span></div>';}
/* the lair of a boss: one picture for his floor, his window and the fight (made with hero3d/dev/lair.mjs). A missing one becomes a drawn cave */
function lairSrc(i){return TW.noL[i]||bfile(i).replace('bosses3d','lairs')+'.webp';}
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
function twSpot(s){var x=twAt(s),c=x&&x.f.classList,g=DUNGEON.GEO,rt,o;if(!x)return null;rt=c.contains('rt');
  o=c.contains('door')?{x:64,b:44}:{x:g.hero,b:g.foot[c.contains('isle')?(c.contains('big')?'bigIsle':'isle'):c.contains('big')?'big':'floor']};
  return {x:rt?400-o.x:o.x,b:o.b,el:x,face:rt?-1:1};}
function twHero(s){var p=twSpot(s),h=TW.el.querySelector('.tw-hero');if(!p)return null;
  if(!h){h=document.createElement('span');h.className='tw-hero';h.innerHTML='<i class="twh-s"></i><span class="twh-w"><span class="twh-i" data-fit data-hero style="'+heroVarsStyle()+'"></span></span>';}
  p.el.f.appendChild(h);h.style.left=p.x/4+'%';h.style.bottom='calc('+p.b+'*var(--u))';h.querySelector('.twh-w').style.transform=p.face<0?'scaleX(-1)':'';
  [].forEach.call(TW.el.querySelectorAll('.fl.me'),function(f){f.classList.remove('me');});p.el.f.classList.add('me');return h;}
/* wait until every window is closed, then climb */
function twWait(){clearTimeout(TW.ct);TW.ct=setTimeout(function(){if(!TW.on||TW.busy||!state||state.climb>=towerPos())return;
  if(ui.modal||ui.fighting||document.getElementById('lvup')||LVHOLD||(typeof SHEET!=='undefined'&&SHEET.open)||(typeof JC!=='undefined'&&JC.el)||document.hidden)return twWait();twClimb();},380);}
function twClimb(){var a=state.climb,b=towerPos(),A=twSpot(a),B=twSpot(b),h,w;if(!A||!B)return;
  var end=function(){TW.busy=false;if(!TW.on||!B.el.f.isConnected)return;state.climb=b;save();twReveal(B.el.f);twScroll();};
  twFill(A.el.f);twFill(B.el.f);A.el.f.classList.add('stamp');
  if(twStill()||!document.body.animate){twHero(b);twGoto(b);end();return;}
  TW.busy=true;h=twHero(b);w=h.querySelector('.twh-w');
  /* the way there, in px from his new place: past the beaten boss to the ladder that just fell down, up, and one step in. From the roof he walks into the light */
  var u=TW.w/400,rt=A.el.f.classList.contains('rt'),dr=A.el.f.classList.contains('door'),lx=rt?400-DUNGEON.GEO.ladder:DUNGEON.GEO.ladder,
    ga=A.el.y+A.el.h-A.b*u,gb=B.el.y+B.el.h-B.b*u,T=function(x,y,o){return {transform:'translate('+((x-B.x)*u).toFixed(1)+'px,'+(y-gb).toFixed(1)+'px)',opacity:o==null?1:o};},kf,ms,turn;
  if(!dr){kf=[T(A.x,ga),T(lx,ga),T(lx,A.el.y+4*u),T(lx,gb),T(B.x,gb)];[0,.36,.84,.92,1].forEach(function(t,i){kf[i].offset=t;});ms=2600;turn=[A.face,-A.face,B.face];}
  else{kf=[T(A.x,ga),T(200,ga),T(200,ga-10*u,0),T(B.x,gb+40*u,0),T(B.x,gb)];[0,.36,.5,.68,1].forEach(function(t,i){kf[i].offset=t;});ms=1500;turn=[1,B.face,B.face];}
  var fl=function(d){w.style.transform=d<0?'scaleX(-1)':'';},an;h.classList.add('walk');fl(turn[0]);setTimeout(function(){fl(turn[1]);},ms*.36);setTimeout(function(){fl(turn[2]);},ms*.92);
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
function bossSheet(i){var b=BOSS.BOSSES[i],st=twSt(i),lock=st==='locked',by=!!b.beyond,o=realmOrder(by),k=o.indexOf(i),rw=b.reward||{},m=MYTHIC.forBoss(i),P=BOSS.pressure(lvl(),b),open=!!(ui.open&&ui.open.boss),
    all=realmOrder(false).concat(state.doorOpen?realmOrder(true):[]),at=all.indexOf(i),nav=function(j,c,l){return j==null?'':'<button class="bw-n '+c+'" data-act="enter" data-id="'+j+'" aria-label="'+l+'">'+ic('chev')+'</button>';},prev=k>0?o[k-1]:null,
    paid=state.bossPaid.indexOf(i)>=0;
  return '<div class="bw-a '+st+'" style="--acc:'+bacc(i)+'"><i class="bw-bg">'+lairImg(i)+'</i><span class="bw-b" data-fit>'+bart(i,true)+(lock?'':bart(i))+'</span>'+
     nav(all[at-1],'pv','One floor down')+nav(all[at+1],'nx','One floor up')+'<button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.6)+'</button>'+
     (st==='done'?'<span class="bw-ok">'+ic('check')+'Beaten</span>':'')+'</div>'+
   '<div class="bw-in'+(lock?' lk':'')+'"><p class="bw-k">'+(by?'Beyond ':'Floor ')+(k+1)+' \u00b7 level '+b.recLevel+'</p><h2>'+(lock?'???':esc(b.name))+'</h2>'+
   (lock?'<p class="bw-t">'+(prev!=null&&bUnlocked(prev)?'Beat '+esc(b1(BOSS.BOSSES[prev].name))+' first.':'Beat '+(by?'rock ':'floor ')+k+' first.')+'</p>':
     '<p class="bw-t">'+esc(b.title)+'</p><div class="bw-w">'+winHtml(i)+'</div>'+weakHtml(b)+
     '<p class="bw-m"><b>Attacks</b> '+b.mechanics.map(function(x){return '<span>'+esc(x.name)+'</span>';}).join('')+(b.duo?'<span>'+esc(b.duo.name)+'</span>':'')+'</p>'+potChips()+
     (st==='done'?'':'<p class="bw-r"><b>First win</b> '+(paid?'<span>Already paid out</span>':'<span class="num">+'+fxs(rw.xp||0)+' XP</span><span class="num">+'+(rw.gold||0)+' gold</span><span>'+bcName(bossChestKind(b))+'</span>'+(i<9?'<span>'+KEYIC+'Key piece</span>':'')+(m?'<span style="color:'+MYTHIC_COLOR+'">Mythic item</span>':''))+'</p>')+
     '<button class="btn pri full dgn-go" data-act="fight-go" data-id="'+i+'">'+(st==='done'?'Fight again':fightLbl(b))+'</button>'+
     '<button class="linkb bw-f" data-act="fold" data-id="boss" aria-expanded="'+open+'">'+(open?'Show less':'More about this boss')+'</button>'+
     (open?'<div class="bw-x">'+firedHtml()+'<p>'+esc(b.lore)+'</p><ul class="ar-m">'+b.mechanics.map(function(x){return bLine(x.name,x.desc);}).join('')+(b.duo?bLine(b.duo.name,'Fights at its side and hits you every round. Strike it first.'):'')+(b.phases&&b.phases.length?bLine((b.phases.length+1)+' phases','It changes form as its health drops, and gets more dangerous.'):'')+'</ul>'+
       (P<1?'<p class="ar-p"><b>Level pressure:</b> you are '+(b.recLevel-lvl())+' levels under this boss, so your attack, defence and health are cut to '+Math.round(P*100)+'%.</p>':'')+(m?'<p>Drops <b style="color:'+MYTHIC_COLOR+'">'+esc(m.name)+'</b></p>':'')+'</div>':''))+'</div>';}
function bLine(t,d){return '<li><b>'+esc(t)+'</b> <span class="muted">'+esc(d)+'</span></li>';}
function b1(n){return n.replace(/,.*$/,'');}
function bossOpen(i){if(!BOSS.BOSSES[i]||(BOSS.BOSSES[i].beyond&&!state.doorOpen))return;var was=ui.modal&&ui.modal.type==='boss';if(ui.tab!=='dungeon'||ui.sub){ui.tab='dungeon';ui.sub=null;}
  ui.arena=null;ui.modal={type:'boss',id:i,seen:was};render();if(was&&TW.on)twGoto(twSlot(i),true);}
function sheetHead(t){return '<div class="is-h"><div><h2>'+t+'</h2></div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>';}
/* the key, and one trophy per big boss */
function keySheet(){var n=baseDone(),cells=BOSS.BOSSES.slice(0,9).map(function(b,i){var got=state.trophies.some(function(t){return t.boss===i;});
  return '<button class="tcell" data-act="trophy" data-id="'+i+'"'+(got?'':' disabled')+' aria-label="'+(got?esc(b.name)+' trophy':'Locked trophy')+'">'+trophyMedal(i,got)+'<span class="small'+(got?'':' muted')+'">'+(got?esc(b.name.replace(/^The /,'').split(/[ ,]/).slice(0,2).join(' ')):'Locked')+'</span></button>';}).join('');
  return sheetHead(n>=9?'The key is whole':'Key: '+n+' of 9 pieces')+'<div class="dgn-k9">'+keySvg()+'<p class="small muted">'+(state.doorOpen?'The door on the roof is open. Rocks float beyond it, and each one has a boss.':n>=9?'Turn it in the lock on the roof.':'Every big boss leaves one piece. All nine open the door on the roof. Until then, XP stops at level 99.')+'</p>'+
   (n>=9&&!state.doorOpen?'<button class="btn pri full" data-act="door">Open the door</button>':'')+'<h3>Trophies</h3><div class="tshelf">'+cells+'</div></div>';}
function towerSheet(){return sheetHead('How the tower works')+'<div class="dgn-i"><p>Beat the boss on your floor and you climb one floor up. Tap any floor to see who lives there.</p><p>Your power is <b class="num">'+Math.round(BOSS.power(heroObj().stats))+'</b> at level '+lvl()+'. A loss costs nothing.</p><p>The first win over a boss gives a chest. The nine big bosses each leave a piece of the key.</p><p class="small muted">'+esc(bchestInfo())+'</p>'+bossChestRow()+'</div>';}
/* unopened boss chests share one row: the first opens, the rest wait behind it */
function bossChestRow(){var l=state.bossChests,c=l[0];if(!c)return '';
  return '<div class="card dgn-c">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c.kind):'',{size:48,cls:'ia-bob'})+'<div class="dgn-ct"><b>'+(l.length>1?l.length+' boss chests':bcName(c.kind))+infoBtn('ch-b'+c.id)+'</b><span class="small muted">'+bcDesc(c)+'</span></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div>'+
   oddsBox('ch-b'+c.id,chestTier(c).mods,chestTier(c).n+(chestTier(c).n===1?' item.':' items.')+(c.m?' Plus the boss\'s mythic item.':''),'');}
