/* Herobit: what your hero looks like: male or female, build and skin colour. Free, changeable at any time.
   The 3D model does the rest (hero3d/figure.js); gear reshapes to fit every body. */
'use strict';
var LOOK_B=[['assassin','Assassin','Lean and tall'],['mid','Balanced','A bit of both'],['bruiser','Bruiser','Big and broad']];
var LOOK_S=[['#f3cfae','Porcelain'],['#e6b58a','Fair'],['#d19a6b','Tan'],['#b87f52','Olive brown'],['#9a6440','Brown'],['#7a4b30','Deep brown'],['#5c3825','Dark'],['#42281c','Ebony'],['#86a05c','Orc green'],['#8f9cc6','Frost blue']];
/* s is the index in LOOK_S */
function lookClean(l){l=l&&typeof l==='object'?l:{};return {b:LOOK_B.some(function(x){return x[0]===l.b;})?l.b:'mid',f:l.f?1:0,s:LOOK_S[l.s]?+l.s:2};}
/* Wear the look: every piece you ever had leaves its look behind. state.seen[slot][key]={n:name,r:rarity,m:mythic id}; state.wear[slot]=key.
   Only the 3D hero changes; stats and tiles stay those of the real item. key = mythic id, or kind-rarity: what makes a different picture */
function seenAdd(s,ref){if(!ref)return;var m=ref.mythic?MYTHIC.byId(ref.mythic):null,sl=m?m.slot:ref.slot;if(!sl)return;var o={n:m?m.name:ref.name,r:m?'mythic':ref.rarity};if(m)o.m=ref.mythic;else if(ref.set)o.s=ref.set;
  var k=m?ref.mythic:ref.set?'s_'+ref.set+'_'+sl:GEARICON.kind({slot:sl,name:o.n})+'-'+o.r;s.seen=s.seen||{};(s.seen[sl]=s.seen[sl]||{})[k]=s.seen[sl][k]||o;}
function seenAll(s){s.seen=s.seen&&typeof s.seen==='object'?s.seen:{};s.wear=s.wear&&typeof s.wear==='object'?s.wear:{};(s.inventory||[]).forEach(function(r){seenAdd(s,r);});Object.keys(s.equipped||{}).forEach(function(k){seenAdd(s,s.equipped[k]);});
  (s.bossesDefeated||[]).forEach(function(i){var m=MYTHIC.forBoss(i);if(m)seenAdd(s,{mythic:m.id});});}
function wornLook(sl){var k=(state.wear||{})[sl];return k&&state.seen[sl]&&state.seen[sl][k]||null;}
function lookGear(){var g=gearMap(),sl=ui.lkSlot&&g[ui.lkSlot]?ui.lkSlot:['weapon','helm','chest','legs','boots','trinket'].filter(function(x){return g[x];})[0];if(!sl)return '';
  var seen=state.seen[sl]||{},cur=(state.wear||{})[sl]||'',own=g[sl],ks=Object.keys(seen).filter(function(k){return seen[k].n;}).sort(function(a,b){return rarN(seen[b].r)-rarN(seen[a].r)||(a<b?-1:1);}),
    pic=function(o){return gearPic({slot:sl,name:o.n,rarity:o.r,mythic:o.m,set:o.s});};
  return '<h3 class="lk-h">Wear the look</h3><p class="small muted lk-p">Your stats stay the same, only the look changes.</p><div class="stfl lk-s" role="group" aria-label="Piece of gear">'+['weapon','helm','chest','legs','boots','trinket'].map(function(k){return '<button data-act="lk-slot" data-id="'+k+'" aria-pressed="'+(k===sl)+'"'+(g[k]?'':' disabled')+' aria-label="'+SLOTNAME[k]+'">'+pdIcon(SLOTIC[k],1.9)+((state.wear||{})[k]?'<i class="lk-on"></i>':'')+'</button>';}).join('')+'</div>'+
   '<div class="srows lk-g"><button class="lk-t'+(cur?'':' on')+'" data-act="lk-wear" data-id="" aria-pressed="'+!cur+'"><span class="gt" style="--rc:'+rc(own.rarity)+'">'+gearPic(own)+'</span><span>What I wear</span></button>'+
   ks.map(function(k){var o=seen[k];return '<button class="lk-t'+(k===cur?' on':'')+'" data-act="lk-wear" data-id="'+k+'" aria-pressed="'+(k===cur)+'" aria-label="'+esc(o.n)+'"><span class="gt" style="--rc:'+rc(o.r)+'">'+pic(o)+'</span></button>';}).join('')+'</div>';}
function lookWear(k){var g=gearMap(),b=document.querySelector('.lk-s [aria-pressed=true]'),sl=b&&b.getAttribute('data-id');if(!sl||!g[sl])return;state.wear=state.wear||{};if(k)state.wear[sl]=k;else delete state.wear[sl];commit();}
function lookCfg(){var l=lookClean(state.look);return {build:l.b,female:!!l.f,skin:LOOK_S[l.s][0]};}
function lookSheet(){var l=lookClean(state.look);
  return '<div class="is-h"><div><h2>Your look</h2>'+(state.lkTurn?'':'<p>Drag your hero to turn him around</p>')+'</div><button class="btn sm pri" data-act="close">Done</button></div>'+
   '<div class="lk2" role="group" aria-label="Male or female">'+[[0,'Male'],[1,'Female']].map(function(x){return '<button class="lkb" data-act="look-f" data-id="'+x[0]+'" aria-pressed="'+(l.f===x[0])+'"><b>'+x[1]+'</b></button>';}).join('')+'</div>'+
   '<div class="lk3" role="group" aria-label="Build">'+LOOK_B.map(function(x){return '<button class="lkb" data-act="look-b" data-id="'+x[0]+'" aria-pressed="'+(l.b===x[0])+'"><b>'+x[1]+'</b><span>'+x[2]+'</span></button>';}).join('')+'</div>'+
   '<div class="lks" role="group" aria-label="Skin colour">'+LOOK_S.map(function(x,i){return '<button class="lkc" data-act="look-s" data-id="'+i+'" style="--c:'+x[0]+'" aria-pressed="'+(l.s===i)+'" aria-label="'+x[1]+'"></button>';}).join('')+'</div>'+lookGear();}
function lookSet(k,v){var l=lookClean(state.look);l[k]=k==='b'?v:+v;state.look=lookClean(l);commit();}

/* TURN HIM BY HAND while the look window is open: the window lies over the hero, so a drag anywhere above it turns him. A tap there still closes it. */
(function(){var d=null,moved=false,over=function(e){return !!(ui.modal&&ui.modal.type==='look'&&V.inst&&e.target&&e.target.classList&&e.target.classList.contains('lookm'));};
  document.addEventListener('pointerdown',function(e){moved=false;if(!e.isPrimary||!over(e))return;d={x:e.clientX,x0:e.clientX,a:V.inst.azimuth()};clearTimeout(V.back);V.inst.setAutoRotate(false);});
  document.addEventListener('pointermove',function(e){if(!d||!e.isPrimary)return;if(Math.abs(e.clientX-d.x0)>6)moved=true;if(moved&&V.inst)V.inst.setAzimuth(d.a-(e.clientX-d.x0)*.0125);});
  ['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(){d=null;if(moved)state.lkTurn=1;});});
  document.addEventListener('click',function(e){if(moved&&e.target&&e.target.classList&&e.target.classList.contains('lookm')){e.stopPropagation();e.preventDefault();}moved=false;},true);})();
