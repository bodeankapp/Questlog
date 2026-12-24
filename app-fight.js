/* Herobit: around a boss fight. The companion in the arena, the window afterwards (hero, companion, trophy, the real chest, numbers that count up)
   and its music. The fight itself plays in battle.js; what happens in it is decided in boss.js before the first blow. */
'use strict';
/* light of each companion: its damage numbers, its trail */
var PETCOL={chick:'#ffc94d',fox:'#ff9a52',wolf:'#a9d4ff',owl:'#ffd98a',golem:'#5fe6d2',griffin:'#9fdcff',hound:'#c98bff',kraken:'#d58cff',lion:'#ffb84d',phoenix:'#ff7d4a',serpent:'#8fb8ff',dragon:'#ff6f5e'};
var PETVOX={chick:'bird',owl:'bird',phoenix:'bird',griffin:'bird',golem:'big',dragon:'big',kraken:'big',serpent:'big'};
function petFight(){var p=petObj(),id=state.companion;return p?{id:id,name:p.name,col:PETCOL[id]||'#8fe3ff',vox:PETVOX[id]||'beast'}:null;}
function petArena(){var p=petFight();return p?'<div class="a-pet" style="--pc:'+p.col+'"><i></i>'+petPic(p.id)+'</div>':'';}
/* 0 small, 1 big boss, 2 the Warden of the door */
function fightBig(i){var b=BOSS.BOSSES[i];return i===GUARD?2:b.tier==='minor'?0:1;}
/* which 3D chest a boss leaves behind: the same one that then stands there to be opened */
function bossCoffer(kind){return JTIER[jcKind({title:bcName(kind)})];}

/* ---------- the window after a fight ---------- */
var FW={m:null,h:null};
/* called by modalView on every render: the music belongs to this window and stops with it */
function fwinSync(m){if(FW.m&&m!==FW.m){if(FW.h&&typeof SND!=='undefined')SND.stop(FW.h,140);FW.h=FW.m=null;}}
function fwinNum(n,suf,cls){return '<span class="fw-n '+cls+'"><b data-n="'+n+'"><i>+'+fmtN(n)+'</i><u>+'+fmtN(n)+'</u></b> '+suf+'</span>';}
function fightResult(m){var b=m.risen?BOSS.risen(m.i):BOSS.BOSSES[m.i],r=m.res,lf=(r.frames||[]).slice(-1)[0],left=lf&&lf.bossMax?Math.max(1,Math.round(lf.bossHp/lf.bossMax*100)):0,big=fightBig(m.i),
    c=r.win&&m.chest&&state.bossChests.some(function(x){return x.id===m.chest.id;})?m.chest:null,tro=r.win&&m.first&&!!TROPHY[m.i],dr=r.win&&m.i===GUARD&&!state.doorOpen&&doorReady(),pet=petFight(),fresh=!m.shown;
  if(fresh){m.shown=1;FW.m=m;setTimeout(function(){fwinShow(m,big);},0);}
  var hero='<div class="fw-hero" data-fit data-hero style="'+heroVarsStyle()+'"></div>'+(pet?'<div class="fw-pet">'+petPic(pet.id)+'</div>':''),
    log='<button class="linkb" data-act="fw-log" aria-expanded="false">Fight log</button>',
    logb='<div class="fw-log small" hidden>'+r.log.map(function(l){return '<p>'+esc(l)+'</p>';}).join('')+'</div>';
  if(!r.win)return '<div class="fres lost" style="--acc:'+bacc(m.i)+'"><div class="fw-st">'+lairImg(m.i,'fw-bg')+'<div class="fw-boss" data-fit>'+bart(m.i)+'</div>'+hero+'</div><h2 class="disp">Defeat</h2><p class="fres-s">'+esc(b.name)+(left?' had '+left+'% health left':' won this one')+'</p>'+
    (left?'<div class="fw-left" role="img" aria-label="Boss health left: '+left+'%"><i style="width:'+left+'%"></i></div>':'')+bossTip(m.i)+'<button class="btn full" data-act="close">Close</button><div class="fres-q">'+log+'</div>'+logb+'</div>';
  return '<div class="fres won'+(big?' big':'')+'" style="--acc:'+bacc(m.i)+'"><div class="fw-st'+(c?'':' noc')+(pet?'':' nop')+'">'+lairImg(m.i,'fw-bg')+'<div class="fw-sun"></div>'+
      '<div class="fw-tro">'+(typeof trophyMedal==='function'?trophyMedal(m.i,true,true):'')+'</div>'+hero+(c?'<button class="fw-ch" data-act="open-bchest" data-id="'+c.id+'" tabindex="-1" aria-hidden="true">'+jcFrame(bossCoffer(c.kind),0)+'</button>':'')+'</div>'+
    '<h2 class="disp">Victory</h2><p class="fres-s">'+esc(b.name)+' is beaten in '+r.rounds+(r.rounds===1?' round':' rounds')+'</p>'+
    (m.first?'<div class="fres-r num">'+fwinNum(Math.round(fx(m.rew.xp,m.lv)),'XP','fw-x')+fwinNum(m.rew.gold,'gold','fw-g')+'</div>'+(tro?'<p class="small fres-t">New trophy: '+esc(TROPHY[m.i].name)+'</p>':''):setResult(m))+
    (dr?'<button class="btn pri full fres-go" data-act="door">Open the door</button>':c?'<button class="btn pri full fres-go" data-act="open-bchest" data-id="'+c.id+'">Open '+bcName(c.kind).toLowerCase()+'</button>':'<button class="btn pri full fres-go" data-act="close">Back to the tower</button>')+
    '<div class="fres-q">'+(m.first?'<button class="linkb" data-act="share" data-id="boss" data-arg="'+m.i+'">Share</button>':'')+log+(c||dr?'<button class="linkb" data-act="close">Later</button>':'')+'</div>'+logb+'</div>';}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-act="fw-log"]'):null,l=document.querySelector('.fw-log');if(!b||!l)return;l.hidden=!l.hidden;b.setAttribute('aria-expanded',String(!l.hidden));if(!l.hidden)l.scrollIntoView({block:'nearest',behavior:'smooth'});});
/* the show, once: hero and companion jump in, the trophy drops, the numbers run up, the chest lands on the last chord */
function fwinShow(m,big){var w=document.querySelector('.fres'),win=m.res.win;if(FW.m!==m||ui.modal!==m)return;
  FW.h=jSnd(win?'victory':'defeat',{big:big});if(!w||!juiceOn()||!jCan())return;
  var q=function(s){return w.querySelector(s);},red=jReduced(),nb=[].slice.call(w.querySelectorAll('.fw-n b')),bt=(big?0.36:0.33)*1000,land=(big>1?10.5:big?8.5:7.5)*bt;
  if(red)return;
  if(!win){jA(w.querySelector('.fw-hero'),[{transform:'translate3d(0,-6px,0)'},{transform:'none'}],{duration:500,easing:'ease-out',fill:'none'});return;}
  jBuzz(jPat([[0,26],[0.5*bt,40],[1.25*bt,16],[1.5*bt,70]]));
  var E='cubic-bezier(.2,1.3,.4,1)';
  jA(q('.fw-sun'),[{opacity:0,transform:'scale(.3) rotate(0deg)'},{opacity:1,transform:'scale(1) rotate(40deg)',offset:0.3},{opacity:0.75,transform:'scale(1) rotate(110deg)'}],{duration:6000,easing:'ease-out',fill:'both'});
  jA(q('.fw-hero'),[{opacity:0,transform:'translate3d(0,70px,0) scale(.8)'},{opacity:1,transform:'translate3d(0,-16px,0) scale(1.05)',offset:0.6},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
  /* a hop on every long note */
  [1.5*bt,4.5*bt,land].forEach(function(t,i){[['.fw-hero',i===2?-16:-9,0],['.fw-pet',i===2?-30:-18,70]].forEach(function(x){var n=q(x[0]);if(n)jA(n,[{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.05 .93',offset:0.2},{translate:'0 '+x[1]+'px',scale:'.97 1.05',offset:0.55},{translate:'0 0',scale:'1.03 .96',offset:0.88},{translate:'0 0',scale:'1 1'}],{duration:380,delay:t-90+x[2],fill:'none',easing:'ease-out'});});});
  if(q('.fw-pet'))jA(q('.fw-pet'),[{opacity:0,transform:'translate3d(-50px,30px,0) scale(.6)'},{opacity:1,transform:'none'}],{duration:320,delay:260,easing:E});
  jA(w.querySelector('h2'),[{opacity:0,transform:'scale(2.1)'},{opacity:1,transform:'scale(.94)',offset:0.7},{opacity:1,transform:'none'}],{duration:340,delay:380,easing:'ease-in'});
  jA(q('.fw-tro'),[{opacity:0,transform:'translate3d(0,-60px,0) scale(1.7) rotate(18deg)'},{opacity:1,transform:'none'}],{duration:420,delay:900,easing:E});
  nb.forEach(function(b,i){var u=b.querySelector('u'),n=+b.getAttribute('data-n'),t0=performance.now()+950+i*250;u.textContent='+0';(function go(){if(!u.isConnected)return;var k=Math.max(0,Math.min(1,(performance.now()-t0)/900));u.textContent='+'+fmtN(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(go);})();
    jA(b.parentNode,[{transform:'none'},{transform:'scale(1.14)'},{transform:'none'}],{duration:240,delay:1850+i*250,fill:'none'});});
  var ch=q('.fw-ch');if(ch){jA(ch,[{opacity:0,transform:'translate3d(0,-150px,0) scale(.9,1.1)'},{opacity:1,transform:'translate3d(0,-120px,0) scale(.92,1.08)',offset:0.2},{opacity:1,transform:'scale(1.14,.82)',offset:0.66},{opacity:1,transform:'translate3d(0,-9px,0) scale(.97,1.04)',offset:0.84},{opacity:1,transform:'none'}],{duration:420,delay:4.5*bt-277,easing:'ease-in'});
    setTimeout(function(){if(ui.modal===m)jBuzz(22);},4.5*bt);
    jA(ch,[{rotate:'0deg'},{rotate:'0deg',offset:0.72},{rotate:'-4deg',offset:0.78},{rotate:'4deg',offset:0.85},{rotate:'-2deg',offset:0.92},{rotate:'0deg'}],{duration:2200,delay:land+300,iterations:Infinity,fill:'none'});}
  var st=q('.fw-st'),W=st.clientWidth,H=st.clientHeight,C=['#ffd257','#fff3c4',getComputedStyle(w).getPropertyValue('--acc').trim()||'#ffb432'],fx=jEl('fw-fx');st.appendChild(fx);jSparks(fx,W*0.47,H*0.6,18,C[0],W*0.5,900,520);
  for(var i=0;i<(big?26:16);i++){var p=jEl('j-cf','',C[i%3]),x=W*Math.random(),sp=(Math.random()*2-1)*600,d=(i%2?1750:land-40)+Math.random()*400;p.style.opacity=0;fx.appendChild(p);jA(p,[{transform:'translate3d('+x+'px,-14px,0)',opacity:1},{transform:'translate3d('+(x+Math.random()*50-25)+'px,'+H*0.75+'px,0) rotate('+sp+'deg)',opacity:1,offset:0.75},{transform:'translate3d('+(x+Math.random()*60-30)+'px,'+H+'px,0) rotate('+sp*1.3+'deg)',opacity:0}],{duration:1500+Math.random()*700,delay:d,easing:'ease-out',fill:'none'});}
  setTimeout(function(){if(ui.modal===m)jBuzz(big?80:45);},land);}
