/* Herobit: full sets. The Sets page (Hero tab), a set's window, and where the pieces come from. The pieces, bonuses and odds are in sets.js.
   state.sets = {p:daily chests opened since one held a piece, r:big bosses beaten a second time}. A piece is a normal legendary with set:'<id>'. Loaded after app-tower.js. */
'use strict';
function setSt(){var s=state.sets;if(!s||typeof s!=='object'||Array.isArray(s))s=state.sets={};delete s.h;if(s.p==null&&s.m)s.p=s.m;delete s.m;delete s.d;s.p=Math.max(0,Math.min(SETS.ODDS.days-1,s.p|0)); /* tries from the old daily rematch count as days */
  s.r=(Array.isArray(s.r)?s.r:[]).filter(function(x,k,a){return x>=0&&x<9&&a.indexOf(x)===k;});return s;}
/* sets do not exist until the first mythic is yours: no door, no quests, no pieces from chests. sets.on: 1 = just opened, 2 = introduced */
function setsOpen(){var s=setSt();if(!s.on&&(setRefs().some(function(r){return !!r.mythic;})||(!(state.bossChests||[]).some(function(c){return c.m;})&&SETS.LIST.some(function(d,i){return bDead(i);}))))s.on=1;return !!s.on;}
function setIntro(){var s=setSt(),m=setRefs().filter(function(r){return r.mythic&&SETS.of(r);}).pop();s.on=2;save();ui.modal={type:'setin',id:m?SETS.of(m):SETS.LIST[0].id};render();}
function setInSheet(id){var d=SETS.get(id);return '<div class="st-h" style="--sc:'+d.color+'">'+setImg(id)+'<div class="st-ht"><small>New</small><h2>Sets</h2><p>Your mythic belongs to a set of six.</p></div></div>'+
  '<ul class="st-in"><li>'+ic('chest')+'<span><b>Find the other five</b>Bosses, big quests and chests hold them.</span></li><li>'+ic('check')+'<span><b>It all adds up</b>A bonus at 2 pieces, one more at 4, and a power of its own at 6.</span></li><li>'+ic('hero')+'<span><b>One look</b>All six together come alive.</span></li></ul>'+
  '<div class="is-a st-a"><button class="btn pri" data-act="set-open" data-id="'+id+'">See the '+esc(d.name)+' set</button><button class="btn" data-act="close">Later</button></div>';}
function setRefs(){return state.inventory.concat(SLOTS.map(function(k){return state.equipped[k];})).filter(Boolean);}
function setN(id){return Object.keys(SETS.have(id,setRefs())).length;}
/* the set that belongs to a boss: the nine parts of the tower, and the nine big rocks Beyond with the rocks before them */
function setAt(i){var b=BOSS.BOSSES[i],o,n,z;if(!b)return '';if(!b.beyond)z=bZone(i);else{o=realmOrder(true);n=o.indexOf(i);z=Math.min(8,o.slice(0,n).filter(function(x){return bBig(BOSS.BOSSES[x]);}).length);}return SETS.LIST[z]?SETS.LIST[z].id:'';}
function setFloors(id){var z=SETS.index(id),l=[];realmOrder(false).forEach(function(i,k){if(bZone(i)===z)l.push(k+1);});return l;}
/* a set opens when you reach its part of the tower */
function setOpened(id){return realmOrder(false).some(function(i){return setAt(i)===id&&bUnlocked(i);})||setN(id)>0;}
function setLow(id){var L=SETS.level(lvl());return setRefs().filter(function(r){return r.set===id&&r.ilvl<L;}).sort(function(a,b){return a.ilvl-b.ilvl;})[0]||null;}
function setCan(id){return SETS.missing(id,setRefs()).length>0||!!setLow(id);}
/* the sets chests can give now, the one closest to full first. Nobody has to choose: a chest finds out by itself */
function setPool(){if(!setsOpen())return [];var l=SETS.LIST.map(function(d){return d.id;}).filter(setOpened).reverse(),r=setRefs(),m=l.filter(function(id){return SETS.missing(id,r).length;});
  return (m.length?m:l.filter(setCan)).map(function(id,i){return {id:id,n:setN(id),i:i};}).sort(function(a,b){return b.n-a.n||a.i-b.i;});}
function setTarget(){var l=setPool();return l.length?l[0].id:'';}
/* luck: any of them, but a set you have more of comes up more often, so they do get finished */
function setPick(){var l=setPool(),t=0,x,i;l.forEach(function(o){t+=(o.n+1)*(o.n+1);});x=Math.random()*t;for(i=0;i<l.length;i++){x-=(l[i].n+1)*(l[i].n+1);if(x<0)return l[i].id;}return l.length?l[0].id:'';}
var SETGOT=null; /* the last thing a set gave: {id, r:item, grow:it was yours and got stronger} */
function setGive(id){SETGOT=null;if(!SETS.get(id))return null;var m=SETS.missing(id,setRefs()),L=SETS.level(lvl()),r,n,k;
  if(m.length){r=SETS.make(id,m[Math.floor(Math.random()*m.length)],L);state.legendaryFound=true;bagAdd(r);}
  else{r=setLow(id);if(!r)return null;n=SETS.make(id,r.slot,L);for(k in {ilvl:1,stats:1,perks:1})r[k]=n[k];}
  SETGOT={id:id,r:r,grow:!m.length};return r;}
/* boss chests, on the first win: always one from a big boss, sometimes from a small one */
function setChest(c){var id=setAt(c.boss);return id&&setCan(id)&&c.kind!=='minor'?setGive(id):null;}
/* the one rule for luck: a Legendary that comes out of a chest is a set piece, so pieces are exactly as rare as the rarity table says.
   sure: always one, in the place of the weakest item (the end of a big quest). The piece itself is already in Storage */
function setSwap(items,sure){var w=-1,id;items.forEach(function(x,i){if(w<0&&x&&x.rarity==='legendary'&&!x.mythic&&!x.set)w=i;});if(w<0&&!sure)return null;id=setPick();if(!id)return null;
  if(w<0){w=0;items.forEach(function(x,i){if(LOOT.itemScore(x)<LOOT.itemScore(items[w]))w=i;});}items.splice(w,1);return setGive(id);}
function setSay(r){if(!r||!SETGOT||SETGOT.r!==r)return '';var d=SETS.get(SETGOT.id);return SETGOT.grow?', '+r.name+' grew to level '+r.ilvl:', '+d.name+' set '+setN(d.id)+' of 6';}
/* the daily chest: a Legendary is a set piece, and never more than ODDS.days chests without one. Then it is one of the set closest to full */
function setDay(items){var s=setSt(),id=setTarget(),r;if(!id)return null;s.p++;r=setSwap(items);if(!r&&s.p>=SETS.ODDS.days){items.pop();r=setGive(id);}if(r)s.p=0;return r;}
/* the big bosses come back once, stronger */
function setRiseAt(i){return BOSS.BOSSES[i].recLevel+BOSS.RISE-2;}
function setRiseLeft(i){return i>=0&&i<9&&bDead(i)&&setSt().r.indexOf(i)<0;}
function setRisen(i){return setRiseLeft(i)&&lvl()>=setRiseAt(i)?BOSS.risen(i):null;}
function setRiseWin(i){var id=setAt(i),g=BOSS.BOSSES[i].reward.gold,r;setSt().r.push(i);state.gold+=g;r=setCan(id)?setGive(id):null;
  return {s:'got',id:id,gold:g,item:r?itemId(r):'',name:r?r.name:'',slot:r?r.slot:'',grow:!!r&&SETGOT.grow,il:r?r.ilvl:0};}
function setResult(m){var d=m.sd;if(!d||d.s!=='got')return m.risen&&!m.res.win?'<p class="small muted">Your set piece waits here until you win.</p>':'<p class="small muted">You already have its rewards. This one was for fun.</p>';
  return (d.item?'<button class="st-got" data-act="set-open" data-id="'+d.id+'" style="--sc:'+SETS.get(d.id).color+'"><span class="gt" style="--rc:'+rc('legendary')+'">'+setPic(d.id,d.slot)+'</span><span><b>'+esc(d.name)+'</b><small>'+(d.grow?'It grew to level '+d.il:SETS.get(d.id).name+' set, '+setN(d.id)+' of 6')+'</small></span></button>':'')+'<p class="small num">+'+d.gold+' gold</p>';}
function setChestNote(c){var id=setsOpen()&&setAt(c.boss);return id&&setCan(id)?(c.kind!=='minor'?'One item is always':'A Legendary in here is')+' a piece of the '+SETS.get(id).name+' set.':'';}

/* ---------- pictures ---------- */
function setItem(id,sl){var d=SETS.get(id),m;if(sl===d.crown){m=MYTHIC.byId((setRefs().some(function(r){return r.mythic==='e_'+id;})?'e_':'m_')+id);return {slot:sl,name:m.name,rarity:'mythic',mythic:m.id};}return {slot:sl,name:d.p[sl][0],rarity:'legendary',set:id};}
function setPic(id,sl){return gearPic(setItem(id,sl));}
function setImg(id,off){return '<img class="st-i'+(off?' off':'')+'" src="icons3d/set-'+id+'.webp" alt="" width="312" height="416" decoding="async" loading="lazy" draggable="false">';}
function setPips(n){var h='',i;for(i=0;i<6;i++)h+='<i'+(i<n?' class="on"':'')+'></i>';return '<span class="st-p" aria-hidden="true">'+h+'</span>';}
var SETIC=pdIcon('M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4z',2);

/* ---------- the door on the Hero page, and the page ---------- */
function setsDoor(){if(!setsOpen())return '';var id=setTarget(),d=SETS.get(id),n=d?setN(id):0,ds=d||SETS.LIST[0];
  return '<button class="hd hd-sets" data-act="hsub" data-id="sets" style="--sc:'+ds.color+'" aria-label="Sets'+(d?', '+d.name+' '+n+' of 6':'')+'"><span class="hd-a">'+setImg(ds.id,!d)+'</span><b>Sets</b><span class="num">'+(d?n+' of 6':'Matching gear')+'</span></button>';}
function setsView(){var op=SETS.LIST.filter(function(d){return setOpened(d.id);}),done=SETS.LIST.filter(function(d){return setN(d.id)===6;}).length;
  return '<div class="setspg">'+heroBar('Sets','<span class="sb-n num">'+done+' of 9 full</span>')+
   '<div class="st-g">'+SETS.LIST.map(function(d){var o=op.indexOf(d)>=0,n=setN(d.id),f=setFloors(d.id);
     if(!o)return '<div class="st-c lk" style="--sc:'+d.color+'" aria-label="A set you have not reached yet, floor '+f[0]+'">'+setImg(d.id,true)+'<span class="st-t"><b>???</b><span>Reach floor '+f[0]+'</span></span></div>';
     return '<button class="st-c'+(n===6?' full':'')+'" data-act="set-open" data-id="'+d.id+'" style="--sc:'+d.color+'" aria-label="'+esc(d.name)+' set, '+n+' of 6'+'">'+setImg(d.id)+(n===6?'<em class="ok">'+ic('check')+'Full</em>':'')+'<span class="st-t"><b>'+esc(d.name)+'</b><span class="num">'+n+' of 6</span>'+setPips(n)+'</span></button>';}).join('')+'</div></div>';}
function setB(b){return '+'+b[1]+'% '+PSTAT[b[0]];}
/* everything adds up: 2, then 4 on top of it, then 6 on top of both, and under it the sum */
function setSum(d,w){var o={};d.bonus.concat(d.full.give.map(function(g){return g.concat(6);})).forEach(function(b,i){if(w>=(b[2]||(i+1)*2))o[b[0]]=(o[b[0]]||0)+b[1];});return Object.keys(PSTAT).filter(function(k){return o[k];}).map(function(k){return setB([k,o[k]]);}).join(', ');}
function setBons(d,w){var li=function(n,t){var on=w>=n;return '<li class="'+(n===6?'fl':'')+(on?' on':'')+'"'+(n===6?' style="--sc:'+d.color+'"':'')+'><b>'+(n===2?'2 pieces':n+' adds')+'</b><span>'+t+'</span>'+(on?ic('check'):'')+'</li>';};
  return '<ul class="st-b">'+li(2,setB(d.bonus[0]))+li(4,setB(d.bonus[1]))+li(6,'<strong>'+esc(d.full.name)+'</strong><small>'+d.full.give.map(setB).join(', ')+'</small>')+'</ul>'+
   '<p class="st-sum">'+(w>=2&&w<6?'<span><b>You have now</b> '+setSum(d,w)+'</span>':'')+'<span><b>'+(w>=6?'You have it all':'All six together')+'</b> '+setSum(d,6)+'</span></p>';}
/* its own world: a button when it is open, else the achievement that opens it. Nothing when it is already behind you */
function setWorld(id){var b=bgOfSet(id);if(!b||bgNow()===b.id)return '';return '<div class="st-wd"><span class="bgsw" data-bg="'+b.id+'"'+(bgOpen(b)?'':' style="filter:grayscale(.8) brightness(.55)"')+' aria-hidden="true"></span>'+
  (bgOpen(b)?'<button class="btn sm" data-act="set-world" data-id="'+id+'">Go to its world</button>':'<span class="small muted">Its world opens with the achievement '+esc(achNameOf(b.need))+'</span>')+'</div>';}
function setGoWorld(id){var b=bgOfSet(id);if(!b||!bgOpen(b))return;state.bg=b.id;$('#toast').className='toast';ui.modal=null;ui.sub=null;ui.tab='hero';window.scrollTo(0,0);commit();}
/* one set: the hero in it, the six pieces, where the next one comes from */
function setSheet(id){var d=SETS.get(id);if(!d)return '';var refs=setRefs(),have=SETS.have(id,refs),n=Object.keys(have).length,w=SETS.worn(state.equipped)[id]||0,f=setFloors(id),can=setCan(id),miss=SETS.missing(id,refs),big=SETS.index(id),
    order=['weapon','helm','chest','legs','boots','trinket'];
  return '<div class="st-h" style="--sc:'+d.color+'"><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button>'+setImg(id)+'<div class="st-ht"><h2>'+esc(d.name)+'</h2><p>'+esc(d.line)+'</p><b class="num">'+n+' of 6</b></div></div>'+
   '<div class="st-6">'+order.map(function(sl){var it=setItem(id,sl),own=have[sl],r=own?refs.filter(function(x){return SETS.of(x)===id&&slotOf(x)===sl;})[0]:null,on=r&&state.equipped[sl]===r;
     return own?'<button class="gt" data-act="'+(on?'eqsel':'sopen')+'" data-id="'+(on?sl:itemId(r))+'" style="--rc:'+rc(it.rarity)+'" aria-label="'+esc(it.name)+(on?', equipped':'')+'">'+gearPic(it)+(on?'<span class="st-on">'+ic('check')+'</span>':'')+'</button>'
      :'<span class="gt miss" role="img" aria-label="Missing: '+esc(it.name)+'">'+gearPic(it)+'</span>';}).join('')+'</div>'+
   setBons(d,w)+
   (n?'<div class="is-a st-a"><button class="btn'+(w<n?' pri':'')+'" data-act="set-wear" data-id="'+id+'"'+(w<n?'':' disabled')+'>'+(w<n?(n===6?'Wear the set':'Wear the '+(n===1?'piece':n+' pieces')):'You wear '+(n===6?'the set':'all you have'))+'</button>'+(w<n?'<button class="btn" data-act="set-look" data-id="'+id+'">Only the look</button>':'')+'</div>':'')+setWorld(id)+
   (can?'<h3>'+(miss.length?'Where the next piece drops':'The set is full. It can still grow')+'</h3><ul class="st-w">'+
     (have[d.crown]?'':'<li>'+ic('trophy')+'<span><b>'+esc(b1(BOSS.BOSSES[big].name))+'</b> on floor '+f[f.length-1]+'<small>First win: the mythic and one more piece, always</small></span></li>')+
     (setRiseLeft(big)?'<li>'+ic('trophy')+'<span><b>'+esc(BOSS.risen(big).name.replace(/,.*$/,''))+'</b> on floor '+f[f.length-1]+'<small>'+(setRisen(big)?'':'From level '+setRiseAt(big)+'. ')+'One piece, always'+'</small></span>'+(setRisen(big)?'<button class="btn sm" data-act="enter" data-id="'+big+'">Go</button>':'')+'</li>':'')+
     '<li>'+ic('chest')+'<span><b>Your chests</b><small>Any chest can hold one. Bigger chests more often</small></span></li></ul>'+
     (miss.length?'':'<p class="is-n">Every new drop makes your weakest piece stronger.</p>'):'<p class="is-n">Full, and as strong as it gets at your level.</p>');}
/* the line in the window of an item */
function setLine(r){if(!setsOpen())return '';var id=SETS.of(r),d=SETS.get(id);return d?'<button class="is-set" data-act="set-open" data-id="'+id+'" style="--sc:'+d.color+'">'+SETIC+'<span><b>'+esc(d.name)+' set</b> <span class="num">'+setN(id)+' of 6</span></span>'+ic('chev')+'</button>':'';}
/* "Equip upgrades" leaves a piece of a set you wear alone, unless the other one is clearly better */
function setKeep(r){var id=SETS.of(r);return id&&(SETS.worn(state.equipped)[id]||0)>=2?1.1:1;}

/* ---------- actions ---------- */
function setWear(id){var was=heroStats(),n=0;if(!SETS.get(id))return;SLOTS.forEach(function(sl){var l=state.inventory.filter(function(r){return SETS.of(r)===id&&slotOf(r)===sl;}).sort(function(a,b){return LOOT.itemScore(resolveItem(b,lvl()))-LOOT.itemScore(resolveItem(a,lvl()));}),cur=state.equipped[sl];
    if(state.wear&&(l[0]||SETS.of(cur)===id))delete state.wear[sl]; /* a borrowed look would hide it */
    if(!l[0]||SETS.of(cur)===id)return;state.inventory.splice(state.inventory.indexOf(l[0]),1);if(cur)state.inventory.push(cur);state.equipped[sl]=l[0];n++;});
  ui.modal=null;ui.sub=null;ui.tab='hero';window.scrollTo(0,0);commit();if(n){statPop(was);var b=bgOfSet(id),go=(SETS.worn(state.equipped)[id]||0)===6&&b&&bgOpen(b)&&bgNow()!==b.id;toast(setN(id)===6?'The whole '+SETS.get(id).name+' set. Look at you.':n+(n===1?' piece':' pieces')+' equipped',go);
    if(go){var t=$('#toast');t.insertAdjacentHTML('beforeend',' <button class="tgo" data-act="set-world" data-id="'+id+'">Go to its world</button>');}}}
/* keep the stats you have, borrow the looks of the pieces you own */
function setLook(id){var n=0;if(!SETS.get(id))return;state.wear=state.wear||{};setRefs().forEach(function(r){if(SETS.of(r)!==id)return;var sl=slotOf(r);if(!state.equipped[sl])return;seenAdd(state,r);state.wear[sl]=r.mythic||'s_'+id+'_'+sl;n++;});
  ui.modal=null;ui.sub=null;ui.tab='hero';window.scrollTo(0,0);commit();if(n)toast('Same stats, new look. Change it back under Look.');}

/* ---------- the set quests: the first piece of a set starts one, all six pieces finish it with an achievement ---------- */
function setCounts(){var o={};try{SETS.LIST.forEach(function(d){o[d.id]=setN(d.id);});}catch(e){}return o;}
SETS.LIST.forEach(function(d){FEAT.ACHIEVEMENTS.push({id:'set_'+d.id,set:d.id,name:'Full set: '+d.name,desc:'Collect all six pieces of the '+d.name+' set.',icon:'relic',xp:60,stat:'spirit',target:6,prog:function(c){return (c.sets||{})[d.id]||0;},test:function(s,c){return !!(c&&c.sets&&c.sets[d.id]>=6);}});});
(function(){var full=function(c){var o=(c&&c.sets)||{};return Object.keys(o).filter(function(k){return o[k]>=6;}).length;};
  FEAT.ACHIEVEMENTS.push({id:'set_all',name:'Nine Wardrobes',desc:'Complete all nine sets.',icon:'relic',xp:400,stat:'spirit',target:9,prog:full,test:function(s,c){return full(c)>=9;}});})();
/* the surest next step for a set: [text, small text, boss to go to] */
function setNext(id){var z=SETS.index(id),b=BOSS.BOSSES[z],nm=esc(b1(b.name)),f=setFloors(id);
  if(!bDead(z))return ['Beat '+nm+' on floor '+f[f.length-1],bUnlocked(z)?'Its mythic and one more piece':'The first win gives its mythic and one more piece',bUnlocked(z)?z:-1];
  if(setRisen(z))return ['Beat '+esc(BOSS.risen(z).name.replace(/,.*$/,'')),'One piece, always',z];
  return ['Any chest can hold the next piece',setRiseLeft(z)?esc(BOSS.risen(z).name.replace(/,.*$/,''))+' has one too, at your level '+setRiseAt(z):'Keep opening them',-1];}
function setQuests(){var t=setTarget();return SETS.LIST.map(function(d){return d.id;}).filter(function(id){var n=setN(id);return n>0&&n<6;}).sort(function(a,b){return (b===t)-(a===t)||setN(b)-setN(a)||SETS.index(b)-SETS.index(a);});}
/* on the Quests page */
function setHunts(){if(!setsOpen())return '';var l=setQuests(),o=!!(ui.open&&ui.open.shq),t=setTarget();if(!l.length)return '';
  return '<section class="shq"><div class="cap">Set quests</div>'+(o?l:l.slice(0,2)).map(function(id){var d=SETS.get(id),n=setN(id),x=setNext(id);
    return '<div class="card shq-c" style="--sc:'+d.color+'"><button class="shq-o" data-act="set-open" data-id="'+id+'" aria-label="Complete the '+esc(d.name)+' set, '+n+' of 6. See where the pieces are">'+setImg(id)+'<span><b>Complete the '+esc(d.name)+' set</b><span class="shq-n">'+x[0]+'</span><small>'+x[1]+'</small><span class="shq-p">'+setPips(n)+'<em class="num">'+n+' of 6</em></span></span></button>'+
      (x[2]>=0?'<button class="btn sm" data-act="enter" data-id="'+x[2]+'">Go</button>':'')+'</div>';}).join('')+
    (l.length>2?'<button class="linkb" data-act="fold" data-id="shq" aria-expanded="'+o+'">'+(o?'Show less':'Show '+(l.length-2)+' more')+'</button>':'')+'</section>';}
/* under the loot: what a new piece means for its quest */
function setLoot(refs){if(!setsOpen())return '';var seen={};return refs.map(function(r){var id=r&&SETS.of(r),d=id&&SETS.get(id),n;if(!d||seen[id])return '';seen[id]=1;n=setN(id);
  return '<button class="is-set shq-l" data-act="set-open" data-id="'+id+'" style="--sc:'+d.color+'">'+SETIC+'<span><b>'+(n>=6?'Set complete: '+esc(d.name):n===1?'New quest: the '+esc(d.name)+' set':esc(d.name)+' set')+'</b> <span class="num">'+n+' of 6</span>'+(n<6?'<small>See where the other pieces are</small>':'<small>All six are yours</small>')+'</span>'+ic('chev')+'</button>';}).join('');}
