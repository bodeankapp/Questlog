/* Herobit: the small "!" badges that point at things the player has not looked at yet: a new item,
   an unlocked companion. A badge leads the way step by step (bottom bar, then the row or tab, then the thing itself) and
   goes away once that thing was really opened, or after NEW_DAYS days. Loaded after app-lore.js; all parts share one global scope.

   state.news = {k:{key:time marked}, b:{u:[every unlock already known], s:{skill:highest level handled}, o:1 once bosses are known}}
   b is the starting point: a save without it (from before this system) only gets b filled in, so nothing starts out marked.
   Keys: i:<item id>  u:up (an upgrade is affordable)  c:<companion>  b:<background>  l:<lore card>
         o:<boss>  f:shop  f:forge  f:door  m:<month> its boss  g:<kind>:<period>:<goal> can be ticked now */
'use strict';
var NEW_DAYS=7,NEW_MAX=40,NEW_WIN=0.6;
var NW={pop:{},win:{},bt:0,io:null};

/* ---------- marks ---------- */
function newSt(){var n=state.news;if(!n||typeof n!=='object'||Array.isArray(n))n=state.news={};if(!n.k||typeof n.k!=='object'||Array.isArray(n.k))n.k={};return n;}
function newMark(key){if(!state)return;var k=newSt().k,l;k[key]=Date.now();l=Object.keys(k);
  if(l.length>NEW_MAX)l.sort(function(a,b){return k[a]-k[b];}).slice(0,l.length-NEW_MAX).forEach(function(x){delete k[x];});}
function isNew(key){var t=state?newSt().k[key]:0;return !!t&&Date.now()-t<NEW_DAYS*864e5;}
function seenNew(key){if(!state||!newSt().k[key])return false;delete state.news.k[key];save();return true;}
function newKeys(pre){return Object.keys(newSt().k).filter(function(k){return (!pre||k.indexOf(pre)===0)&&isNew(k);});}
function newBadge(cls,label){return '<span class="nwb'+(cls?' '+cls:'')+'" role="img" aria-label="'+(label||'New')+'"></span>';} /* the "!" is drawn by the style sheet */

/* ---------- what counts as new ---------- */
function newUpSlot(){var r=null;if(!unlocked('forge'))return r;SLOTS.some(function(sl){var it=state.equipped[sl];if(fgCan(sl)){r=sl;return true;}return false;});return r;}
function newUnlocks(){var n=achCount(),o=compOpen(n).map(function(id){return 'c:'+id;});
  BGS.forEach(function(b){if(bgOpen(b))o.push('b:'+b.id);});
  Object.keys(loreSt().seen).forEach(function(id){o.push('l:'+id);});
  /* a weekly, monthly or yearly goal that was locked and can now be ticked, once per period */
  state.quests.forEach(function(q){if(goalOpen(q))o.push('g:'+q.kind+':'+keyFor(q.kind)+':'+q.id);});
  if(typeof seaNow==='function'){var sn=seaNow();if(sn&&!sn.on)o.push('m:'+today().slice(0,7));}
  if(unlocked('shop'))o.push('f:shop');if(unlocked('forge'))o.push('f:forge');if(doorReady())o.push('f:door');
  var b=newSt().b;if((!b||b.u.indexOf('f:forge')>=0)&&!isNew('f:forge')&&(newUpSlot()||state.inventory.concat(SLOTS.map(function(s){return state.equipped[s];})).some(function(r){return r&&r.up;})))o.push('u:up'); /* the Forge first, then its first upgrade */
  return o;}
function goalOpen(q){var L;if(!q||q.kind==='daily'||!CAD[q.kind]||isDone(q))return false;L=lockInfo(q);return !!L&&!L.locked;}
function goalKey(key){var x=key.split(':');return {k:x[1],p:x[2],id:x.slice(3).join(':')};}
function newGone(key){var p=key.charAt(0),id=key.slice(2),gk;if(p==='g'){gk=goalKey(key);return !isNew(key)||gk.p!==keyFor(gk.k)||!goalOpen(byId(gk.id));}return !isNew(key)||p==='k'||p==='s'||(p==='m'&&id!==today().slice(0,7))||(p==='i'&&findBag(id)<0)||(p==='o'&&bDead(+id))||(key==='f:door'&&!!state.doorOpen);}
/* runs on every commit: marks what opened since the last one */
function newCheck(){if(!state)return;var n=newSt(),lv=skillLevels(),cur=newUnlocks(),b=n.b;
  Object.keys(n.k).forEach(function(k){if(newGone(k))delete n.k[k];});
  if(!b||!Array.isArray(b.u)||!b.s)n.b={u:cur,s:lv};
  else{cur.forEach(function(k){if(b.u.indexOf(k)<0){b.u.push(k);newMark(k);}});
    Object.keys(lv).forEach(function(k){if(lv[k]>(b.s[k]||1))b.s[k]=lv[k];});} /* a skill that levels up gets no mark: there is nothing to do with it */
  clearTimeout(NW.bt);NW.bt=setTimeout(newBosses,500);}
/* bosses you can now probably beat. Working out the odds takes a moment, so it waits until the tap is handled */
function newBosses(){if(!state||!newSt().b||ui.fighting)return;var b=state.news.b,h=heroObj(),hit=false;
  [realmOrder(false).concat(GUARD),realmOrder(true)].forEach(function(l){l.forEach(function(i){if(bDead(i)||!bUnlocked(i)||b.u.indexOf('o:'+i)>=0)return;
    var k=JSON.stringify([h.level,h.stats,h.skillLevels,h.healPct,h.pet,i]);if(!(k in NW.win)){NW.win={};NW.win[k]=BOSS.winChance(h,i);}
    if(NW.win[k]>=NEW_WIN){b.u.push('o:'+i);if(b.o)newMark('o:'+i);hit=true;}});});
  if(!b.o){b.o=1;hit=true;}if(hit){save();newPaint();}}

/* ---------- the way there ---------- */
/* {tab, at:[[element, place]] on this screen, the last one is the thing itself} */
function newPath(key){var p=key.charAt(0),id=key.slice(2),at=[],app=$('#app'),hero=ui.tab==='hero',
    q=function(sel,did,pos){var l=app.querySelectorAll(sel),i;for(i=0;i<l.length;i++)if(did==null||l[i].getAttribute('data-id')===String(did)||l[i].getAttribute('data-lore')===String(did)){at.push([l[i],pos]);return true;}return false;};
  if(p==='i'){if(hero&&!q('.store .srh',id,'cell'))q('.hd-store',null,'cor');return {tab:'hero',at:at};}
  if(key==='f:forge'){if(hero)q('.hd-forge',null,'cor');return {tab:'hero',at:at};}
  if(key==='u:up'){var sl=newUpSlot();if(!sl)return null;if(hero)q('.hstage .pd-c',sl,'cell');return {tab:'hero',at:at};}
  if(key==='f:shop'){q('.hshop',null,'cor');if(hero)return {tab:'more',at:at,also:true};q('.mrow','shop','row');return {tab:'more',at:at};}
  if(p==='o'){q('.fl',id,'cell');return {tab:'dungeon',at:at};}
  if(key==='f:door'){q('[data-act="door"]',null,'in');return {tab:'dungeon',at:at};}
  if(p==='g'){var gk=goalKey(key),on=ui.tab==='home'&&(ui.hGoal||'daily')===gk.k,row=on&&app.querySelector('.todos.open .check[data-id="'+gk.id+'"]');
    if(row)at.push([row.closest('.todo').querySelector('.qt'),'in']);else q('.sg2',gk.k,'cor');return {tab:'home',at:at};}
  if(p==='m'){q('.sea-b',null,'cor');return {tab:'plan',at:at};}
  var pg={c:'pets',b:'bgs',l:'troph'}[p];if(ui.sub===pg)q({c:'.petc',b:'.bgc',l:'.lore-c'}[p],id,p==='l'?'end':'card');
  else if(!q('.mrow',p==='l'?'ach':'pets','row'))q('.sg',pg,'in');
  return {tab:'more',at:at};}
function newPut(el,pos,key,better){if(el.querySelector('.nwb'))return;var pk=key+'|'+(el.getAttribute('data-act')||pos)+pos,h=document.createElement('span');
  h.innerHTML=newBadge('nw-'+pos+(better?' nw-up':'')+(NW.pop[pk]?'':' nw-pop'),better?'New, better than what you wear':'New');NW.pop[pk]=1;
  var to=pos==='cap'?el.querySelector('.cap'):el;to.insertBefore(h.firstChild,pos==='cap'?to.firstChild:pos==='row'?el.querySelector('.chev,.trch'):null);
  var a=el.getAttribute('aria-label');if(a){el.setAttribute('data-nwl',a);el.setAttribute('aria-label',a+', new');}}
/* runs after every screen update, and may run again on the same screen */
function newPaint(){var app=$('#app');if(!app)return;
  [].forEach.call(app.querySelectorAll('.nwb,.nw-jump'),function(e){if(!e.closest('.is-at'))e.remove();}); /* the ones in the stats sheet are drawn with it */
  [].forEach.call(app.querySelectorAll('[data-nwl]'),function(e){e.setAttribute('aria-label',e.getAttribute('data-nwl'));e.removeAttribute('data-nwl');});
  if(NW.io){NW.io.disconnect();NW.io=null;}
  if(!state||TR.on||state.tickHint||gateView())return; /* first the tour and the first tick */
  var keys=newKeys(),first=null,watch=[];
  /* better gear gets its own colour, and goes first where two items share a badge */
  var better={};keys.forEach(function(k){if(k.charAt(0)!=='i')return;var id=k.slice(2),i=findBag(id);if(i>=0&&betterFor(slotOf(state.inventory[i])).some(function(r){return itemId(r)===id;}))better[k]=1;});
  keys.sort(function(a,b){return (better[b]||0)-(better[a]||0);}).forEach(function(k){if(newGone(k))return;var P=newPath(k),n,last;if(!P)return;
    P.at.forEach(function(x){newPut(x[0],x[1],k,!!better[k]);});
    if(P.at.length&&!P.also){last=P.at[P.at.length-1][0];if(k.charAt(0)==='g'&&last.classList.contains('qt'))watch.push([last,k]);else if(ui.sub==='bgs'||ui.sub==='pets'||ui.sub==='troph'){if(/^b/.test(k))watch.push([last,k]);if(!first||last.getBoundingClientRect().top<first.getBoundingClientRect().top)first=last;}}
    if(!P.at.length||P.also||ui.tab!==P.tab){n=app.querySelector('.nb[data-id="'+P.tab+'"]');if(n)newPut(n,'nav',k);}});
  if(first&&first.getBoundingClientRect().top+window.scrollY>innerHeight-120){var g=app.querySelector('.seg');if(g)g.insertAdjacentHTML('afterend','<button class="nw-jump" data-act="new-jump">'+newBadge()+'Show me what is new'+ic('chev')+'</button>');}
  newWatch(watch);}
/* backgrounds have nothing to open: they count as seen after a moment in full view */
function newWatch(l){if(!l.length||!window.IntersectionObserver)return;var t={};
  NW.io=new IntersectionObserver(function(es){es.forEach(function(e){var k=e.target.getAttribute('data-nwk');clearTimeout(t[k]);if(e.isIntersecting)t[k]=setTimeout(function(){if(document.contains(e.target))seenNew(k);},1500);});},{threshold:0.9,rootMargin:'0px 0px -80px 0px'});
  l.forEach(function(x){x[0].setAttribute('data-nwk',x[1]);NW.io.observe(x[0]);});}
/* scrolls to the first new thing of a kind on this page; false when there is none */
function newJump(pre){var el=null;newKeys(pre).forEach(function(k){if(newGone(k))return;var P=newPath(k),e=P&&P.at.length?P.at[P.at.length-1][0]:null;if(e&&!e.classList.contains('chip')&&(!el||e.getBoundingClientRect().top<el.getBoundingClientRect().top))el=e;});
  if(!el)return false;el.scrollIntoView({behavior:'smooth',block:'center'});return true;}

/* ---------- seen: listens before the app's own tap handler, so the screen it draws is already up to date ---------- */
document.addEventListener('click',function(e){if(!state||!e.target.closest)return;var b=e.target.closest('[data-act],[data-lore]');if(!b)return;
  var a=b.getAttribute('data-act'),id=b.getAttribute('data-id');
  if(b.hasAttribute('data-lore')){if(seenNew('l:'+b.getAttribute('data-lore')))setTimeout(newPaint,0);}
  else if(a==='sopen')seenNew('i:'+id);
  else if(a==='better')betterFor(id).forEach(function(r){seenNew('i:'+itemId(r));});
  else if(a==='info'){
    if(id.charAt(0)==='u')seenNew('u:up');}
  else if(a==='hsub'&&id==='forge'&&unlocked('forge'))seenNew('f:forge');
  else if(a==='eqsel'&&id===newUpSlot())seenNew('u:up');
  else if(a==='upgrade')seenNew('u:up');
  else if(a==='qp-fold'&&id==='sea')seenNew('m:'+today().slice(0,7));
  else if(a==='pet-info')seenNew('c:'+id);else if(a==='bg')seenNew('b:'+id);
  else if(a==='enter'||a==='fight-go')seenNew('o:'+id);else if(a==='door')seenNew('f:door');
  else if(a==='go'&&id==='shop'&&unlocked('shop'))seenNew('f:shop');
  else if(a==='new-jump')newJump();},true);
