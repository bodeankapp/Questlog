/* Herobit: the boss of the month. Every month has one boss with his own world, from January 2027 on; who is not beaten yet comes back next year.
   He is fought with the daily habits a player already has: a full day is SEA_DAY damage, half a day is half. SEA_HP is ten full days: a casual player who keeps about half of his habits wins in some three weeks (simulated: 9 out of 10), a regular one in two. Room for bad days.
   Who starts later in the month meets a boss with less health, so nobody is ever too late. Habits count, not levels: fair for everyone.
   Beaten, he changes sides: he walks along as a companion, and his world becomes a background. Not beaten? Then he leaves when the month ends, and nothing is lost.
   Nothing starts by itself: the fight begins when the player says so. A new boss announces himself once, in a window on Home (seaPop), and keeps a banner there.
   In his arena the damage of the habits is dealt: every tick charges the next attack. Who never goes there loses nothing, it adds up.
   state.sea = {k:'2027-01', id, hp, st, dm:{day: damage}, sh: damage already dealt in the arena} the fight; .won = {id: day}; .ask, .askw = the month whose window was shown. Loaded after app-qpage.js.
   TO DO for 2028: a new set of bosses. Who beat all twelve in 2027 has none left from January 2028 on. */
'use strict';
var SEA_LV=20,SEA_DAY=100,SEA_HP=1000,SEA_PER=33,SEA_MIN=6,SEA_FROM='2027-01-01';
var SEASONS=[
  {id:'s-jan',m:1,c:'#7fd8ff',boss:'Cold Feet',say:'He freezes every good plan by the middle of January.',pet:'Little Cold Feet',win:'The ice is gone. Turns out he just needed someone who kept walking.'},
  {id:'s-feb',m:2,c:'#6dff9e',boss:'The Highlight Reel',say:'He only shows you how well everyone else is doing.',pet:'Small Reel',win:'Every mirror in his tail now shows the same thing: you, a little further than last month.'},
  {id:'s-mar',m:3,c:'#ffe14d',boss:'The Fair-Weather Friend',say:'He says you can start when the weather gets better.',pet:'Little Thunder',win:'You came in the rain as well. He has never seen that before.'},
  {id:'s-apr',m:4,c:'#ff5fa8',boss:'The Shortcut',say:'He knows a trick that saves you all the work. He always does.',pet:'Honest Trick',win:'He tried every door. The long way was the only one that opened.'},
  {id:'s-may',m:5,c:'#b6ff4d',boss:'The Overgrowth',say:'He is made of every small thing you left for later.',pet:'Little Garden',win:'A few minutes a day, and look: it was a garden all along.'},
  {id:'s-jun',m:6,c:'#ffb52e',boss:'Endless Summer',say:'He thinks everything can wait until after the holidays.',pet:'Sun Cub',win:'You kept going in the sun. Now he gets up when you do.'},
  {id:'s-jul',m:7,c:'#5fe3d0',boss:'The Busy Bee',say:'He is busy all day and never gets anything done.',pet:'Little Hum',win:'He finally sat down on one flower. It was the best day of his life.'},
  {id:'s-aug',m:8,c:'#ff7a5c',boss:'The Hard Shell',say:'He says he needs no one, and hides when it gets hard.',pet:'Little Shell',win:'The door of his fortress is open. There was room for two all along.'},
  {id:'s-sep',m:9,c:'#ff5247',boss:'The Master Plan',say:'He has been planning the perfect start for years.',pet:'Paper Plan',win:'One fold was wrong, and he flew anyway.'},
  {id:'s-oct',m:10,c:'#ff9a3d',boss:'Stage Fright',say:'He whispers that everybody is watching you.',pet:'Little Encore',win:'The curtain opened, and nobody laughed. Somebody even clapped. It was you.'},
  {id:'s-nov',m:11,c:'#e0846a',boss:'The Heavy Blanket',say:'He says it is too cold, too dark and much too early.',pet:'Patches',win:'He got up. Slowly, with a lot of sighing, but he got up.'},
  {id:'s-dec',m:12,c:'#ff4d6d',boss:'Next Year, Maybe',say:'He always promises to start on the first of January.',pet:'Right Now',win:'All his clocks stopped at the same moment. It said: now.'}];
function seaOf(id){return SEASONS.filter(function(s){return s.id===id;})[0]||null;}
function seaSt(){var s=state.sea;if(!s||typeof s!=='object'||Array.isArray(s))s=state.sea={};if(!s.won||typeof s.won!=='object'||Array.isArray(s.won))s.won={};if(s.k&&(!seaOf(s.id)||!s.dm||typeof s.dm!=='object'||!(s.hp>0)))seaDrop(s);return s;}
function seaDrop(s){['k','id','hp','st','dm','sh'].forEach(function(x){delete s[x];});}
function seaLeft(){var d=today().split('-');return new Date(+d[0],+d[1],0).getDate()-(+d[2])+1;}
/* the boss of this month, or null: no season, already on his side, or too late to begin */
function seaMonth(){var t=today(),s=SEASONS.filter(function(x){return x.m===+t.slice(5,7);})[0];return s&&t>=SEA_FROM&&!seaSt().won[s.id]&&(lvl()>=SEA_LV||state.sea.k)?s:null;}
function seaHp(){return Math.min(SEA_HP,SEA_PER*seaLeft());}
function seaDmg(s){var n=0,k;for(k in s.dm)n+=+s.dm[k]||0;return Math.min(s.hp,Math.round(n));}
function seaDay(){var l=foeHabits(),w=0,d=0;l.forEach(function(x){var v=foeW(x.q);w+=v;if(x.done)d+=v;});return w?Math.round(SEA_DAY*d/w):0;}
/* what the card shows: {s, on, hp, n, day, ok, left} */
function seaNow(){if(!state)return null;var s=seaSt(),x;if(s.k){x=seaDmg(s);return {s:seaOf(s.id),on:1,hp:s.hp,n:x,sh:Math.min(x,Math.max(0,+s.sh||0)),day:+s.dm[today()]||0,ok:x>=s.hp,left:seaLeft()};}
  x=seaMonth();return x&&seaLeft()>=SEA_MIN?{s:x,on:0,hp:seaHp(),n:0,sh:0,day:0,ok:false,left:seaLeft()}:null;}
/* runs inside commit(). A beaten boss waits until he is picked up, also in the next month */
function seaSync(){if(!state)return;var s=seaSt(),t=today();if(!s.k)return;if(s.won[s.id]){seaDrop(s);return;}
  if(s.k!==t.slice(0,7)){if(seaDmg(s)<s.hp)seaDrop(s);return;}
  var b4=seaDmg(s)>=s.hp;s.dm[t]=seaDay();s.sh=Math.min(seaDmg(s),Math.max(0,+s.sh||0));if(!b4&&seaDmg(s)>=s.hp)seaLater(1500);}
function seaStart(){var x=seaNow();if(!x||x.on)return;var s=seaSt();s.k=today().slice(0,7);s.id=x.s.id;s.hp=x.hp;s.st=today();s.dm={};s.sh=0;ui.qOpen='sea';if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}
function seaClaim(){var x=seaNow();if(!x||!x.ok)return;var s=seaSt();s.won[x.s.id]=today();seaDrop(s);ui.qOpen='';if(ui.arena==='sea'){ui.arena=null;ui.tab=ui.seaFrom||'home';}ui.modal={type:'sea',id:x.s.id};if(typeof jSnd==='function')jSnd('motif',{r:5});if(typeof jBuzz==='function')jBuzz([40,40,90]);commit();}
function seaWon(id){return !!(state&&state.sea&&state.sea.won&&state.sea.won[id]);}

/* ---------- on the Quests page ---------- */
function seaStage(x){return '<div class="sea-s" style="background-image:url(bg/w-'+x.s.id+'.webp)"><img src="bosses3d/'+x.s.id+'.webp" alt="" width="640" height="896" decoding="async" draggable="false"></div>';}
function seaCard(){var x=seaNow(),o,hp;if(!x)return '';o=ui.qOpen==='sea';hp=x.hp-x.sh;
  return '<section class="sea'+(o?' on':'')+(x.ok?' ok':'')+'" style="--sc:'+x.s.c+'"><button class="sea-b"'+qpFold('sea')+'>'+seaStage(x)+'<span class="sea-t"><small>'+(x.on?x.ok?'Beaten!':x.left===1?'Last day':x.left+' days left':'Boss of the month')+'</small><b>'+esc(x.s.boss)+'</b>'+
     (x.on?'<span class="bar" role="img" aria-label="His health: '+hp+' of '+x.hp+'"><i style="width:'+(hp/x.hp*100)+'%"></i></span><span class="num">'+(x.ok?'One last blow and he falls.':hp+' / '+x.hp+' health')+'</span>':'<span>'+esc(x.s.say)+'</span>')+'</span>'+(x.ok?'':QPV)+'</button>'+
   (x.ok?'<div class="sea-i"><button class="btn pri full" data-act="sea-ar">Finish him</button></div>':o?qpIn('sea','<div class="sea-i">'+
     (x.on?'<div class="foe-h sm"><span>Your damage today</span><b class="num">'+x.day+' / '+SEA_DAY+'</b></div><span class="bar" aria-hidden="true"><i style="width:'+x.day+'%"></i></span>':'')+
     '<p>Every daily habit you finish hurts him. Beat him before the month ends, and he joins you as a companion and gives you his world.</p>'+
     '<button class="btn pri full" data-act="sea-ar">Enter the arena</button>'+'</div>'):'')+'</section>';}
SHEETS.sea=function(m){var s=seaOf(m.id);if(!s)return '';var on=state.companion===s.id,here=state.bg===s.id;
  return '<div class="sea-w" style="--sc:'+s.c+'"><div class="sea-s" style="background-image:url(bg/w-'+s.id+'.webp)"><img class="p" src="pets3d/'+s.id+'.webp" alt="" width="320" height="320" draggable="false"></div><h2 class="disp">'+esc(s.pet)+' joins you</h2><p>'+esc(s.win)+'</p>'+
   '<button class="btn pri full" data-act="pet" data-id="'+s.id+'"'+(on?' disabled':'')+'>'+(on?'Walking with you':'Take him along')+'</button><button class="btn full" data-act="bg" data-id="'+s.id+'"'+(here?' disabled':'')+'>'+(here?'You are in his world':'Go to his world')+'</button><button class="btn full ghost" data-act="close">Close</button></div>';};

/* ---------- on Home: a window when a new boss arrives (or when he is about to fall), and a banner as long as he is there ---------- */
function seaMon(x){return monthName(today().slice(0,4)+'-'+pad(x.s.m)).split(' ')[0];}
function seaBanner(){var x=seaNow(),hp,p;if(!x)return '';hp=x.hp-x.sh;p=x.n-x.sh;seaLater(900);
  return '<button class="seah'+(p>0||!x.on?' hot':'')+'" style="--sc:'+x.s.c+'" data-act="sea-ar" aria-label="'+esc(x.s.boss)+', boss of '+seaMon(x)+'. Enter the arena">'+seaStage(x)+'<span class="sea-t"><small>Boss of '+seaMon(x)+' \u00b7 '+(x.left===1?'last day':x.left+' days left')+'</small><b>'+esc(x.s.boss)+'</b>'+
    (x.on?'<span class="bar"><i style="width:'+(hp/x.hp*100)+'%"></i></span>':'')+'<em>'+(x.ok?'Finish him':p>0?'Attack for '+p:x.on?'Enter the arena':'Take him on')+'</em></span></button>';}
var SEAT=0;
function seaLater(ms){clearTimeout(SEAT);SEAT=setTimeout(seaPop,ms);}
/* does something else ask for attention right now? */
function seaBusy(){var a=document.activeElement;return !!(ui.modal||ui.fighting||ui.form||ui.evForm||ui.arena!=null||TP.on||TR.on||S3.on||SHEET.open||QF.el||JC.el||document.hidden||a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||document.querySelector('#lvup,#updp,#accw,.toast.show,.ach-toast.show')||gateView());}
function seaPop(){if(!state||SKIP_INTRO&&!window.QL_SEA)return; /* the automatic tests skip it, like the introduction */var x=seaNow(),s=state.sea,k=today().slice(0,7),f=x&&(x.ok?'askw':x.on?'':'ask');if(!f||s[f]===(x.ok?s.k:k)||ui.tab!=='home'||ui.sub)return;if(seaBusy()){seaLater(1500);return;}
  s[f]=x.ok?s.k:k;ui.modal={type:'seapop'};if(typeof jSnd==='function')jSnd('motif',{r:4});if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}
SHEETS.seapop=function(){var x=seaNow();if(!x)return '';return '<div class="sea-p" style="--sc:'+x.s.c+'">'+seaStage(x)+'<div class="sea-pt"><small>'+(x.ok?'He can barely stand':'Boss of '+seaMon(x))+'</small><h2 class="disp">'+esc(x.s.boss)+'</h2><p>'+(x.ok?'Your habits did this. One last blow.':esc(x.s.say))+'</p>'+(x.ok?'':'<p class="sea-pr"><img src="pets3d/'+x.s.id+'.webp" alt="" width="52" height="52"><span>Every habit you finish is a blow. Beat him this month and he joins you.</span></p>')+
  '<button class="btn pri full" data-act="sea-ar">'+(x.ok?'Finish him':'Enter the arena')+'</button><button class="btn full ghost" data-act="close">Later</button></div></div>';};

/* ---------- his arena: the same stage as in the tower, in his own world. ui.arena='sea' ---------- */
function seaEnter(){if(!seaNow()||ui.fighting)return;if(ui.arena!=='sea')ui.seaFrom=ui.tab==='plan'?'plan':'home';ui.modal=null;ui.sub=null;ui.tab='dungeon';ui.arena='sea';window.scrollTo(0,0);render();}
function seaLeave(){ui.arena=null;ui.tab=ui.seaFrom||'home';window.scrollTo(0,0);render();}
function seaArena(){var x=seaNow();if(!x){ui.arena=null;ui.tab=ui.seaFrom||'home';return '';}
  var hp=x.hp-x.sh,p=x.n-x.sh,l=foeHabits(),W=l.reduce(function(a,y){return a+foeW(y.q);},0),op=l.filter(function(y){return !y.done;}).sort(function(a,b){return foeW(b.q)-foeW(a.q);}).slice(0,4);
  return '<div class="row sp arh"><button class="btn sm" data-act="sea-back">\u2039 Back</button><span class="small muted">Boss of '+seaMon(x)+' \u00b7 '+(x.left===1?'last day':x.left+' days left')+'</span></div>'+
   '<div class="arena ar2 sea-ar" id="arena" style="--acc:'+x.s.c+'"><div class="a-cam"><img class="sea-bg" id="arena-sea" src="bg/w-'+x.s.id+'.webp" alt="" width="1600" height="960" decoding="async" draggable="false"><div class="a-shadow"></div><div class="a-boss big" data-fit><img class="bimg" src="bosses3d/'+x.s.id+'.webp" alt="" width="640" height="896" decoding="async" draggable="false"></div><i class="a-hsh"></i><div class="a-hero" data-fit data-hero style="'+heroVarsStyle()+'"></div>'+petArena()+'</div>'+
   '<div class="a-name"><b>'+esc(x.s.boss)+'</b><i>'+esc(x.s.say)+'</i>'+(x.on?'<span class="sea-hp" role="img" aria-label="His health: '+hp+' of '+x.hp+'"><u style="width:'+(hp/x.hp*100)+'%"></u><em class="num">'+hp+' / '+x.hp+'</em></span>':'')+'</div>'+
   '<div class="a-act">'+(!x.on?'<button class="btn pri full fightbtn" data-act="sea-go">Take him on</button>':x.ok?'<button class="btn pri full fightbtn" data-act="sea-hit">Finish him</button>':p>0?'<button class="btn pri full fightbtn" data-act="sea-hit">Attack for '+p+'</button>':'<p class="sea-no">'+(op.length?'Finish a habit to charge your next attack.':'You gave everything today. Come back tomorrow.')+'</p>')+'</div></div>'+
   (x.on?x.ok||!op.length?'':'<section class="card sea-l"><div class="shh" role="heading" aria-level="2">Charge your attack</div><ul class="foe-l">'+op.map(function(y){return '<li><button class="check" data-act="toggle" data-id="'+y.q.id+'" aria-pressed="false" aria-label="Mark done: '+esc(y.q.title)+'">'+ic('check')+'</button><span><b>'+esc(y.q.title)+'</b></span><em class="num">'+Math.round(SEA_DAY*foeW(y.q)/W)+'</em></li>';}).join('')+'</ul></section>':
     '<section class="card sea-l"><p>Every daily habit you finish is a blow. Beat him before the month ends, and he joins you as a companion and gives you his world.</p></section>');}
/* the blows of one attack: they grow, the last one is the big one. He hits back, but this fight is never lost in the arena */
function seaFrames(from,dmg,max){var k=dmg<4?1:dmg<30?2:dmg<70?3:4,w=[],t=0,i,F=[],hm=Math.max(100,Math.round((fightHero().stats||{}).hp||1000)),hh=hm,left=from,pet=!!petFight(),d,pd;for(i=0;i<k;i++){w.push(1+i*.45);t+=w[i];}
  for(i=0;i<k;i++){d=i===k-1?dmg-(from-left):Math.max(1,Math.round(dmg*w[i]/t));pd=pet&&d>9&&i%2===(k-1)%2&&i<k-1?Math.round(d*.35):0;left-=d;hh-=Math.round(hm*(.035+.01*(i%2)));F.push({r:i+1,hDealt:d-pd,pDealt:pd,hCrit:i===k-1,hMiss:0,hAbsorbed:0,bTaken:left>0?Math.round(hm*.04):0,bCrit:false,heroHp:hh,heroMax:hm,bossHp:Math.max(0,left),bossMax:max,shield:0,enraged:false,end:left<=0?'boss':''});}return F;}
function seaHit(){var x=seaNow(),ar=$('#arena'),p,from,done,inst;if(!x||!x.on||ui.fighting||!ar)return;p=x.n-x.sh;from=x.hp-x.sh;if(x.ok){p=from=Math.max(from,Math.min(SEA_DAY,x.hp));}if(p<=0)return;
  state.sea.sh=x.n;state.updatedAt=Date.now();save();done=function(){if(x.ok)seaClaim();else commit();};
  if(!window.BATTLE)return done();ui.fighting=true;
  inst=BATTLE.play(ar,seaFrames(from,p,x.hp),{live:1,raid:1,from:from,seed:x.s.m,acc:x.s.c,win:x.ok,bossName:x.s.boss,petName:'',pet:petFight(),big:1,onDone:function(){ui.fighting=false;try{if(inst)inst.destroy();}catch(e){}done();}});}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act^="sea-"]'),a;if(!b||!state)return;a=b.dataset.act;if(a==='sea-go')seaStart();else if(a==='sea-ar')seaEnter();else if(a==='sea-back')seaLeave();else if(a==='sea-hit')seaHit();});
