/* Herobit: the boss of the month. Every month has one boss with his own world, from January 2027 on; who is not beaten yet comes back next year.
   He is fought with the daily habits a player already has: a full day is SEA_DAY damage, half a day is half. SEA_HP is ten full days: a casual player who keeps about half of his habits wins in some three weeks (simulated: 9 out of 10), a regular one in two. Room for bad days.
   Who starts later in the month meets a boss with less health, so nobody is ever too late. Habits count, not levels: fair for everyone.
   Beaten, he changes sides: he walks along as a companion, and his world becomes a background. Not beaten? Then he leaves when the month ends, and nothing is lost.
   Nothing starts by itself: the fight begins when the player says so.
   state.sea = {k:'2027-01', id, hp, st, dm:{day: damage}} the fight; .won = {id: day}. Loaded after app-qpage.js.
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
function seaDrop(s){['k','id','hp','st','dm'].forEach(function(x){delete s[x];});}
function seaLeft(){var d=today().split('-');return new Date(+d[0],+d[1],0).getDate()-(+d[2])+1;}
/* the boss of this month, or null: no season, already on his side, or too late to begin */
function seaMonth(){var t=today(),s=SEASONS.filter(function(x){return x.m===+t.slice(5,7);})[0];return s&&t>=SEA_FROM&&!seaSt().won[s.id]&&(lvl()>=SEA_LV||state.sea.k)?s:null;}
function seaHp(){return Math.min(SEA_HP,SEA_PER*seaLeft());}
function seaDmg(s){var n=0,k;for(k in s.dm)n+=+s.dm[k]||0;return Math.min(s.hp,Math.round(n));}
function seaDay(){var l=foeHabits(),w=0,d=0;l.forEach(function(x){var v=foeW(x.q);w+=v;if(x.done)d+=v;});return w?Math.round(SEA_DAY*d/w):0;}
/* what the card shows: {s, on, hp, n, day, ok, left} */
function seaNow(){if(!state)return null;var s=seaSt(),x;if(s.k){x=seaDmg(s);return {s:seaOf(s.id),on:1,hp:s.hp,n:x,day:+s.dm[today()]||0,ok:x>=s.hp,left:seaLeft()};}
  x=seaMonth();return x&&seaLeft()>=SEA_MIN?{s:x,on:0,hp:seaHp(),n:0,day:0,ok:false,left:seaLeft()}:null;}
/* runs inside commit(). A beaten boss waits until he is picked up, also in the next month */
function seaSync(){if(!state)return;var s=seaSt(),t=today();if(!s.k)return;if(s.won[s.id]){seaDrop(s);return;}
  if(s.k!==t.slice(0,7)){if(seaDmg(s)<s.hp)seaDrop(s);return;}
  var b4=seaDmg(s)>=s.hp;s.dm[t]=seaDay();if(!b4&&seaDmg(s)>=s.hp){var w=seaOf(s.id);setTimeout(function(){if(!ui.modal&&!ui.fighting)toast(w.boss+' is beaten! He is waiting for you in Quests.',true);},1300);}}
function seaStart(){var x=seaNow();if(!x||x.on)return;var s=seaSt();s.k=today().slice(0,7);s.id=x.s.id;s.hp=x.hp;s.st=today();s.dm={};ui.qOpen='sea';if(typeof jBuzz==='function')jBuzz([30,60,90]);commit();}
function seaClaim(){var x=seaNow();if(!x||!x.ok)return;var s=seaSt();s.won[x.s.id]=today();seaDrop(s);ui.qOpen='';ui.modal={type:'sea',id:x.s.id};if(typeof jSnd==='function')jSnd('motif',{r:5});if(typeof jBuzz==='function')jBuzz([40,40,90]);commit();}
function seaWon(id){return !!(state&&state.sea&&state.sea.won&&state.sea.won[id]);}

/* ---------- on the Quests page ---------- */
function seaStage(x){return '<div class="sea-s" style="background-image:url(bg/w-'+x.s.id+'.webp)"><img src="bosses3d/'+x.s.id+'.webp" alt="" width="640" height="896" decoding="async" draggable="false"></div>';}
function seaCard(){var x=seaNow(),o,hp;if(!x)return '';o=ui.qOpen==='sea';hp=x.hp-x.n;
  return '<section class="sea'+(o?' on':'')+(x.ok?' ok':'')+'" style="--sc:'+x.s.c+'"><button class="sea-b"'+qpFold('sea')+'>'+seaStage(x)+'<span class="sea-t"><small>'+(x.on?x.ok?'Beaten!':x.left===1?'Last day':x.left+' days left':'Boss of the month')+'</small><b>'+esc(x.s.boss)+'</b>'+
     (x.on?'<span class="bar" role="img" aria-label="His health: '+hp+' of '+x.hp+'"><i style="width:'+(hp/x.hp*100)+'%"></i></span><span class="num">'+(x.ok?'He has something to tell you.':hp+' / '+x.hp+' health')+'</span>':'<span>'+esc(x.s.say)+'</span>')+'</span>'+(x.ok?'':QPV)+'</button>'+
   (x.ok?'<div class="sea-i"><button class="btn pri full" data-act="sea-win">Meet him</button></div>':o?qpIn('sea','<div class="sea-i">'+
     (x.on?'<div class="foe-h sm"><span>Your damage today</span><b class="num">'+x.day+' / '+SEA_DAY+'</b></div><span class="bar" aria-hidden="true"><i style="width:'+x.day+'%"></i></span>':'')+
     '<p>Every daily habit you finish hurts him. Beat him before the month ends, and he joins you as a companion and gives you his world.</p>'+
     (x.on?'':'<button class="btn pri full" data-act="sea-go">Take him on</button>')+'</div>'):'')+'</section>';}
SHEETS.sea=function(m){var s=seaOf(m.id);if(!s)return '';var on=state.companion===s.id,here=state.bg===s.id;
  return '<div class="sea-w" style="--sc:'+s.c+'"><div class="sea-s" style="background-image:url(bg/w-'+s.id+'.webp)"><img class="p" src="pets3d/'+s.id+'.webp" alt="" width="320" height="320" draggable="false"></div><h2 class="disp">'+esc(s.pet)+' joins you</h2><p>'+esc(s.win)+'</p>'+
   '<button class="btn pri full" data-act="pet" data-id="'+s.id+'"'+(on?' disabled':'')+'>'+(on?'Walking with you':'Take him along')+'</button><button class="btn full" data-act="bg" data-id="'+s.id+'"'+(here?' disabled':'')+'>'+(here?'You are in his world':'Go to his world')+'</button><button class="btn full ghost" data-act="close">Close</button></div>';};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="sea-go"],[data-act="sea-win"]');if(!b||!state)return;if(b.dataset.act==='sea-go')seaStart();else seaClaim();});
