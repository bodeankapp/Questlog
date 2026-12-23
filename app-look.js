/* Life Questlog: what your hero looks like: male or female, build and skin colour. Free, changeable at any time.
   The 3D model does the rest (hero3d/figure.js); gear reshapes to fit every body. */
'use strict';
var LOOK_B=[['assassin','Assassin','Lean and tall'],['mid','Balanced','A bit of both'],['bruiser','Bruiser','Big and broad']];
var LOOK_S=[['#f3cfae','Porcelain'],['#e6b58a','Fair'],['#d19a6b','Tan'],['#b87f52','Olive brown'],['#9a6440','Brown'],['#7a4b30','Deep brown'],['#5c3825','Dark'],['#42281c','Ebony'],['#86a05c','Orc green'],['#8f9cc6','Frost blue']];
/* s is the index in LOOK_S */
function lookClean(l,old){l=l&&typeof l==='object'?l:{b:old?'bruiser':'mid'};return {b:LOOK_B.some(function(x){return x[0]===l.b;})?l.b:'mid',f:l.f?1:0,s:LOOK_S[l.s]?+l.s:2};}
function lookCfg(){var l=lookClean(state.look);return {build:l.b,female:!!l.f,skin:LOOK_S[l.s][0]};}
function lookSheet(){var l=lookClean(state.look);
  return '<div class="is-h"><div><h2>Your look</h2></div><button class="btn sm pri" data-act="close">Done</button></div>'+
   '<div class="lk2" role="group" aria-label="Male or female">'+[[0,'Male'],[1,'Female']].map(function(x){return '<button class="lkb" data-act="look-f" data-id="'+x[0]+'" aria-pressed="'+(l.f===x[0])+'"><b>'+x[1]+'</b></button>';}).join('')+'</div>'+
   '<div class="lk3" role="group" aria-label="Build">'+LOOK_B.map(function(x){return '<button class="lkb" data-act="look-b" data-id="'+x[0]+'" aria-pressed="'+(l.b===x[0])+'"><b>'+x[1]+'</b><span>'+x[2]+'</span></button>';}).join('')+'</div>'+
   '<div class="lks" role="group" aria-label="Skin colour">'+LOOK_S.map(function(x,i){return '<button class="lkc" data-act="look-s" data-id="'+i+'" style="--c:'+x[0]+'" aria-pressed="'+(l.s===i)+'" aria-label="'+x[1]+'"></button>';}).join('')+'</div>';}
function lookSet(k,v){var l=lookClean(state.look);l[k]=k==='b'?v:+v;state.look=lookClean(l);commit();}
