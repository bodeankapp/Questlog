/* Herobit: toasts, XP and rewards, ticking quests, loot, gear, forge, boss fights. Part 2 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- toast, log, xp ---------- */
function isNative(){var C=window.Capacitor;return !!(C&&C.isNativePlatform&&C.isNativePlatform());}
function nPlug(n){var C=window.Capacitor;if(!isNative())return null;return (C.Plugins&&C.Plugins[n])||(C.registerPlugin?C.registerPlugin(n):null);}
function saveFile(name,text,mime){var FS=nPlug('Filesystem'),SH=nPlug('Share');
  if(FS&&SH){
    FS.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'}).then(function(r){return SH.share({title:name,url:r.uri,dialogTitle:'Save or send this file'});}).catch(function(){toast('Could not share the file');});
    return;}
  var el=document.createElement('a');el.href=URL.createObjectURL(new Blob([text],{type:mime}));el.download=name;document.body.appendChild(el);el.click();el.remove();}
function toast(msg,big){if(typeof gateView==='function'&&state&&gateView())return; /* no pop-ups over sign-in and first-start screens */var t=$('#toast');t.textContent=msg;t.className='toast show';clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.className='toast';},big?4200:2200);}
function fx(n,L){return Math.round(n*BOSS.xm(L||lvl()));}
function fxs(n,L){var v=fx(n,L);return fmtN(v);}
function logPush(text,amount,stat){state.log.unshift({t:Date.now(),text:text,amount:amount,stat:stat,m:BOSS.xm(lvl())});if(state.log.length>60)state.log.length=60;}
/* Balance (v160): XP pays in full up to a limit, then a tenth. Habits, steps, focus and journal share
   a daily limit; big wins (quests, projects, weekly, monthly and yearly goals, mastered habits) share a weekly one, so a big finish
   never eats the day. No message about it: every tick just pays. Tasks and events keep their own daily limit; bosses and achievements pay once and always in full.
   potTake pays for raw XP and remembers it on o; potBack gives back exactly what that item paid. */
/* t: at most this much more past the limit; after that every item still pays 1 */
var POT={d:350,w:750,after:0.1,td:25,tw:150},BIG={main:1,monthly:1,yearly:1,weekly:1,side:1};
function potPay(k,t){var c=POT[k];return t<=c?t:c+Math.min(POT['t'+k],(t-c)*POT.after);}
function r2(x){return Math.round(x*100)/100;}
function potOf(k){var key=k==='w'?monday():today(),ps=state.pots||(state.pots={}),p=ps[k];if(!p||p.key!==key||!(p.t>=0)||!(p.g>=0))p=ps[k]={key:key,t:0,g:0};return p;}
function potPeek(raw,big){var k=big?'w':'d',p=potOf(k);return r2(Math.max(Math.min(1,raw),Math.min(raw,potPay(k,p.t+raw)-p.g)));} /* what raw XP pays right now: buttons show this, so they never promise too much */
function potTake(o,raw,big,sk){var k=big?'w':'d',p=potOf(k),pay=potPeek(raw,big);p.t=r2(p.t+raw);p.g=r2(p.g+pay);o.px={k:k,key:p.key,r:raw,p:pay};if(sk)o.px.s=sk.slice();return pay;}
function tickXp(q){return isDone(q)&&q.lastXp?q.lastXp:BIG[q.kind]?potPeek(unit(q),true):unit(q);} /* number on a habit or goal card */
function potSk(o,now){return o.px&&Array.isArray(o.px.s)&&o.px.s.length?o.px.s:now;} /* undo takes XP from the skills that got it, also after an edit */
function potBack(o,old){var x=o.px,p;delete o.px;if(!x||!(x.p>=0))return old||0;p=potOf(x.k);if(p.key===x.key){p.t=Math.max(0,r2(p.t-x.r));p.g=Math.max(0,r2(p.g-x.p));}return x.p;}
/* focus and journal XP is added by features.js in full: pay it through the daily limit and take the rest back */
function potTrim(raw,stat){var pay=potTake({},raw),cut=raw-pay;if(cut>0){state.xp=Math.max(0,state.xp-cut);if(stat in state.stats)state.stats[stat]=Math.max(0,state.stats[stat]-cut);if(state.log[0])state.log[0].amount=pay;}return pay;}
function award(stat,amount,text,sh){var sts=Array.isArray(stat)?stat:[stat],bL=lvl(),bS=sts.map(skillLv);
  state.xp=Math.max(0,state.xp+amount);if(typeof petGain==='function')petGain(amount);sts.forEach(function(k){state.stats[k]=Math.max(0,(state.stats[k]||0)+amount);});logPush(text,amount,sts[0]);
  var aL=lvl(),ups=[];sts.forEach(function(k,i){if(skillLv(k)>bS[i])ups.push(statName(k)+' Lv '+skillLv(k));});
  if(amount>0){if(aL>bL)ui.flash=true;toast('+'+fxs(amount,bL)+' XP \u00b7 '+sts.map(statName).join(' + ')+(sh?' \u00b7 +'+sh+(sh===1?' shard':' shards'):'')+(ups.length?' \u00b7 '+ups.join(', '):''));}
  else if(amount<0)toast('-'+fxs(-amount,bL)+' XP');}
function afterApply(oldXp,oldLv,text,amount,stat){if(amount>0)logPush(text,amount,stat);if(lvl()>oldLv){ui.flash=true;toast('Level up! You are Lv '+lvl(),true);}else if(amount>0)toast('+'+fxs(amount,oldLv)+' XP · '+text);}
function achPay(x,g,sh){return [x||!g?'+'+fxs(x||0)+' XP':'',g?'+'+fmtN(g)+' gold':'',sh&&sh.some(Boolean)?shTxt(sh):''].filter(Boolean).join(', ');}
function checkAch(){if(checking||!state)return;checking=true;
  try{touchLogin();sfzProcess();var bL=lvl(),bc=compOpen(achCount()).length;
    var cx=makeCtx();state.sbest=state.sbest||{};Object.keys(cx.streaks).forEach(function(k){state.sbest[k]=cx.streaks[k].best;});
    var r=FEAT.applyAchievements(state,cx,Date.now());state=r.state;
    if(r.newlyEarned.length){var sum=0,gs=0,ss=[0,0,0];r.newlyEarned.forEach(function(a){sum+=a.xp;gs+=a.gold;a.sh.forEach(function(v,i){ss[i]+=v;});logPush('Achievement: '+a.name,a.xp,a.stat||'spirit');});
      var gets=[],n=achCount(),nc=compOpen(n);
      r.newlyEarned.forEach(function(a){var bg=bgFor(a.id);if(bg)gets.push({bg:bg.id,text:'New background: '+bg.name});});
      if(nc.length>bc){var c=COMP.LIST.filter(function(x){return x.id===nc[nc.length-1];})[0];if(c)gets.push({pet:c.id,text:'New companion: '+c.name});}
      if(lvl()>bL)ui.flash=true;
      var names=r.newlyEarned.map(function(a){return a.name;});
      celebrate({cap:names.length>1?names.length+' achievements unlocked':'Achievement unlocked',title:names.length>4?names.slice(0,2).join(', ')+' and '+(names.length-2)+' more':names.join(', '),sub:achPay(sum,gs,ss)+(gets.length?' · tap to close':''),gets:gets});}
  }finally{checking=false;}}

/* ---------- quest actions ---------- */
/* a habit gives basic shards by how hard it is (easy 1, medium 2, hard 3, epic 4), and more as he grows: from level 10 it climbs to ten times as much at 99, and the limit a day with it (10 to 100).
   A shard is always worth the same gear XP. Together with GXN this keeps about 2 worn pieces at his own level early on and 4 to 5 late, never all six: finding better gear stays worth it. The numbers: node tests/_shardsim.js */
var HSH={1:1,2:2,3:3,5:4},HSH_CAP=10;
function shMul(L){return 1+Math.max(0,L-10)/89*9;}
function habCap(){return Math.round(HSH_CAP*shMul(lvl()));}
function habSh(q){return Math.max(1,Math.round((HSH[q.effort]||1)*shMul(lvl())));}
function habShDay(){var t=today();return state.quests.reduce(function(n,q){return n+(q.kind==='daily'&&q.lastDone===t?q.lastSh|0:0);},0);} /* what his habits gave today */
function habPay(q){var n=Math.min(habSh(q),Math.max(0,habCap()-(habShDay()-(q.lastSh|0))));q.lastSh=n;state.shards=shHave(0)+n;return n;}
function toggleRec(id){var q=byId(id);if(!q)return;sfzProcess();var mc=q.kind==='monthly'&&q.lock&&monthChest(today().slice(0,7)).tick;
  if(lockOn(q)){toast('Locked: '+lockInfo(q).msg);return;}
  if(isDone(q)){award(potSk(q,qStats(q)),-potBack(q,q.lastXp),'Undid: '+q.title);state.gold=Math.max(0,state.gold-(q.lastGold||0));q.lastGold=0;state.shards=Math.max(0,shHave(0)-(q.lastSh|0));q.lastSh=0;
    if(q.undo&&q.undo.day===q.lastDone){q.streak=q.undo.streak;q.lastDone=q.undo.lastDone;q.graceAt=q.undo.graceAt;q.undo=null;}else{q.streak=Math.max(0,q.streak-1);q.lastDone=q.streak>0?prevOf(q):null;}q.lastXp=0;state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('q'+q.id);}
  else{var sst=q.kind==='daily'?streakState(q):null,ns=(q.kind==='daily'?(sst.alive?q.streak:0):(q.lastDone===prevOf(q)?q.streak:0))+1;
    if(q.kind==='daily'){q.undo={day:keyFor('daily'),streak:q.streak,lastDone:q.lastDone,graceAt:q.graceAt||null};if(sst.grace)q.graceAt=sst.missed;}
    var xp=potTake(q,Math.round(unit(q)*(1+Math.min(ns-1,5)*0.1)*100)/100,BIG[q.kind],qStats(q));
    q.streak=ns;q.lastDone=keyFor(q.kind);q.lastXp=xp;q.lastGold=goldFor(xp);state.gold+=q.lastGold;state.totalCompleted++;if(q.kind==='daily')state.bestStreak=Math.max(state.bestStreak||0,ns);var hsN=0;if(q.kind==='daily')hsN=habPay(q);award(qStats(q),xp,q.title,hsN);actAdd(q.kind==='daily'?'habit':'goal','q'+q.id,q.title,xp,qStats(q).join(','),q.kind);}
  useGoal(q);if(typeof juiceTick==='function')juiceTick('q'+q.id,isDone(q),q.lastXp,q.kind==='daily');state=FEAT.recordDay(state,today());commit();if(q.kind==='daily'&&isDone(q)&&typeof juiceTick==='function'&&typeof proofTick==='function')proofTick();if(mc&&monthChest(today().slice(0,7)).eligible)toast('Your monthly chest is unlocked!',true);}
function masterXp(q,ag){return Math.round(unit(q)*Math.min(ag.days,HABIT_DAYS)/6.6);}
function masterHabit(id){var q=byId(id);if(!q||q.kind!=='daily')return;var ag=habitAge(q),xp=potTake({},masterXp(q,ag),true);
  state.mastered=(state.mastered||[]).concat([{title:q.title,stat:q.stat,stats:qStats(q),effort:q.effort,anchor:q.anchor||'',days:ag.days,done:ag.done,at:today()}]);
  state.quests=state.quests.filter(function(x){return x.id!==id;});state.gold+=goldFor(xp);state.totalCompleted++;
  award(qStats(q),xp,'Habit mastered: '+q.title);actAdd('goal','m'+q.id,'Habit mastered: '+q.title,xp,qStats(q).join(','),'daily');ui.masterAsk=null;ui.menuId=null;commit();}
function toggleSub(id,sid,on){var q=byId(id);if(!q)return;var s=q.subs.filter(function(x){return x.id===sid;})[0];if(!s)return;
  if(s.done===!!on)return;s.done=!!on;award(qStats(q),s.done?potTake(s,SUB_XP):-potBack(s,SUB_XP),(s.done?'Step: ':'Undid step: ')+s.title);commit();}
function claim(id){var q=byId(id);if(!q||q.done||q.subs.some(function(s){return !s.done;}))return;
  if(lockOn(q)){toast('Locked: '+lockInfo(q).msg);return;}
  q.done=true;q.doneAt=Date.now();q.awarded=potTake(q,unit(q),BIG[q.kind],qStats(q));q.goldAwarded=goldFor(q.awarded);state.gold+=q.goldAwarded;state.totalCompleted++;award(qStats(q),q.awarded,'Quest complete: '+q.title);actAdd('quest','q'+q.id,q.title,q.awarded,qStats(q).join(','));commit();}
function reopen(id){var q=byId(id);if(!q||!q.done)return;award(potSk(q,qStats(q)),-potBack(q,q.awarded),'Reopened: '+q.title);state.gold=Math.max(0,state.gold-(q.goldAwarded||0));q.goldAwarded=0;q.done=false;q.doneAt=null;q.awarded=0;state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('q'+q.id);commit();}

/* ---------- loot ---------- */
function rc(r){return r==='mythic'?MYTHIC_COLOR:'var(--rarity-'+r+')';}
function rlabel(r){var x=LOOT.RARITIES.filter(function(a){return a.id===r;})[0];return x?x.label:r;}
function spdP(v){return (Math.round(v*1000)/10)+'%';}
function fmtN(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
var PSTAT={atk:'attack',def:'defence',hp:'health',spd:'speed',crit:'crit chance',luck:'luck'};
function fmtP(k,v){return fmtS(k,v)+' '+(PSTAT[k]||k);} /* perk value with the stat it boosts, e.g. +0.7% luck */
function fmtS(k,v){return k==='spd'?'+'+spdP(Number(v)):(k==='crit'||k==='luck')?'+'+Number(v).toFixed(1)+'%':'+'+fmtN(v);}
function salvageValue(it){return Math.max(1,Math.round(LOOT.itemScore(resolveItem(it,lvl()))*0.6));}
/* ---------- a lucky chest ----------
   Now and then the best item of a chest turns into a better one right in front of him. Then it may happen again, and again: every turn one rarity up, until the best the chest can hold (m.lkc).
   The last one, if it can be, beats what he wears in that spot. All turns are rolled once per chest, inside commit(), before anything is saved: the bag already holds the last item, m.lk.st is only what the animation shows,
   so closing the app halfway loses nothing. The chance is never shown; a long dry spell always ends. LUCK_ON = there is another turn, a little less often each time. LUCK_P went down when LUCK_ON came, so a chest is worth the same as before */
var LUCK_P=0.066,LUCK_MAX=20,LUCK_ON=0.32;
function luckRoll(m){if(!m||m.type!=='loot'||m.lkd||m.juiced||m.nolk||!m.ids||!m.ids.length)return;m.lkd=1;
  var L=lvl(),R=['common','uncommon','rare','ultra','legendary'],n=state.lkN|0,b=null,bs=-1,i,k,g,it,t,c,cs,st=[];
  m.ids.forEach(function(id){var j=findBag(id),r=j>=0?state.inventory[j]:null,s;if(!r||r.mythic||r.set||r.fav||R.indexOf(r.rarity)<0||r.rarity==='legendary')return;s=LOOT.itemScore(r);if(s>bs){bs=s;b=j;}});
  if(b===null)return;if(state.chestsOpened<4)return;if(Math.random()>=LUCK_P&&n+1<LUCK_MAX){state.lkN=n+1;return;}
  state.lkN=0;it=state.inventory[b];g=R.indexOf(it.rarity);k=1;while(k<4&&Math.random()<LUCK_ON-(k-1)*0.12)k++;k=Math.min(m.lkc||4,g+k);if(k<=g)return;cs=state.equipped[slotOf(it)];cs=cs?LOOT.itemScore(resolveItem(cs,L)):0;
  while(g<k){g++;t=null;for(i=0;i<12;i++){c=LOOT.makeItem(slotOf(it),R[g],Math.max(L,+it.ilvl||1));if(!t||LOOT.itemScore(c)>LOOT.itemScore(t))t=c;if(LOOT.itemScore(t)>bs&&(g<k||LOOT.itemScore(t)>cs))break;}
    if(LOOT.itemScore(t)<=bs)break;bs=LOOT.itemScore(t);st.push(t);}
  if(!st.length)return;t=st[st.length-1];
  var old=itemId(it),nw=itemId(t);if(typeof newDrop==='function')newDrop('i:'+old);state.inventory[b]=t;seenAdd(state,t);if(typeof newMark==='function')newMark('i:'+nw);if(t.rarity==='legendary')state.legendaryFound=true;
  m.ids=m.ids.map(function(x){return x===old?nw:x;});m.lk={id:nw,from:it,st:st};}
function luckSay(m){var n=m.lk?m.lk.st.length:0;return n?'<p class="lk-say"><b>Lucky'+(n>1?' '+n+' times':'')+'!</b> '+esc(m.lk.from.name)+' became something '+(n>1?'much ':'')+'better.</p>':'';}
function bagAdd(ref){state.inventory.push(ref);seenAdd(state,ref);if(typeof newMark==='function')newMark('i:'+itemId(ref));
  while(bagN()>MAXBAG){var worst=-1,ws=1e9;state.inventory.forEach(function(r,i){if(r.mythic||r.fav||r.set)return;var s=LOOT.itemScore(r);if(s<ws){ws=s;worst=i;}});
    if(worst<0)break;state.gold+=salvageValue(state.inventory[worst]);state.inventory.splice(worst,1);}}
/* mythics and set pieces are kept for ever and do not fill Storage */
function bagN(){return state.inventory.filter(function(r){return !r.mythic&&!r.set;}).length;}
function itemId(r){return r.mythic||r.id;}
function findBag(id){for(var i=0;i<state.inventory.length;i++)if(itemId(state.inventory[i])===id)return i;return -1;}
function equip(id){var i=findBag(id);if(i<0)return;var ref=state.inventory[i],sl=slotOf(ref),cur=state.equipped[sl],was=heroStats();
  state.inventory.splice(i,1);if(cur)state.inventory.push(cur);state.equipped[sl]=ref;var m=ui.modal;if(m&&m.type==='loot'){(m.eq=m.eq||{})[id]=1;if(m.ids.every(function(x){return m.eq[x]||findBag(x)<0;}))ui.modal=null;}else ui.modal=null; /* the last piece out of a chest is on: the window goes and he is back where he opened it */
  commit();statPop(was);}
function sheetShut(){if(ui.modal&&ui.modal.type==='item')ui.modal=null;} /* the item on the open sheet left its place */
function unequip(sl){var cur=state.equipped[sl],was=heroStats();if(!cur)return;delete state.equipped[sl];state.inventory.push(cur);sheetShut();commit();statPop(was);}
/* stored gear with more power than what is worn */
function strongerFor(sl){var L=lvl(),cur=state.equipped[sl],cs=cur?LOOT.itemScore(resolveItem(cur,L))*setKeep(cur):-1;
  return state.inventory.filter(function(r){return slotOf(r)===sl&&LOOT.itemScore(resolveItem(r,L))>cs;}).sort(function(a,b){return LOOT.itemScore(resolveItem(b,L))-LOOT.itemScore(resolveItem(a,L));});}
/* better, with a green arrow: more power, and not more stats down than up. One high number that costs four others is no upgrade */
function betterFor(sl){var L=lvl(),c=resolveItem(state.equipped[sl],L);return strongerFor(sl).filter(function(r){if(!c)return true;var it=resolveItem(r,L),n=0;
  SK.forEach(function(k){var a=c.stats[k]||0,b=it.stats[k]||0;if(statV(k,a)!==statV(k,b))n+=b>a?1:-1;});return n>=0;});}
function favToggle(id){var r=upRef(id);if(!r)return;r.fav=!r.fav;toast(r.fav?'Favourite: it will not be sold':'Removed from favourites');commit();}
function favBtn(r,id){return '<button class="favb'+(r.fav?' on':'')+'" data-act="fav" data-id="'+id+'" aria-pressed="'+!!r.fav+'" aria-label="'+(r.fav?'Remove from favourites':'Favourite this gear')+'">'+(r.fav?'★':'☆')+'</button>';}
function salvage(id){var i=findBag(id);if(i<0)return;var r=state.inventory[i];if(r.mythic||r.fav||r.set){if(r.fav)toast('Favourite gear is not sold');return;}state.gold+=salvageValue(r);state.inventory.splice(i,1);sheetShut();toast('Sold for '+salvageValue(r)+' gold');commit();}
function lowR(it){return it.rarity==='common'||it.rarity==='uncommon';}
/* Pity counts whole chests: after PITY_WEEK chests with no Rare or better, the next weekly chest is guaranteed one. */
function rollSet(n,weekly,mods,force){var items=[],i,L=lvl(),lk=heroStats().luck,wm=mods||(weekly?LOOT.WEEKLY_MODS:null);
  for(i=0;i<n;i++)items.push(LOOT.rollChest(L,lk,null,null,wm));
  var good=items.some(function(x){return !lowR(x);});
  if(!good&&(force||state.pity.chestsSinceRare>=PITY_WEEK))items[n-1]=LOOT.rollChest(L,lk,null,{chestsSinceRare:99,need:1},wm);
  state.pity.chestsSinceRare=items.some(function(x){return !lowR(x);})?0:state.pity.chestsSinceRare+1;
  items.forEach(function(it){if(it.rarity==='legendary')state.legendaryFound=true;});return items;}
function rollOne(){return rollSet(1)[0];}
function bossChestKind(b){return b.tier==='minor'?'minor':(b.tier==='echo'||b.tier==='guard'?b.tier:'major');}
/* the Warden's chest is the best of the tower: Ultra or better, and the first item is always Legendary */
var GUARD_MODS=[0,0,0,1,1];GUARD_MODS.monthly=true;GUARD_MODS.odds={mythic:8,legendary:42};
function oddsRows(mods){var L=lvl(),lk=heroStats().luck,R=['common','uncommon','rare','ultra','legendary'],rows=[],k,o,my;
  if(mods&&mods.monthly){rows=[['ultra',100-mods.odds.mythic-mods.odds.legendary],['legendary',mods.odds.legendary],['mythic',mods.odds.mythic]];}
  else{o=LOOT.odds(L,lk,mods);my=LOOT.mythicOdds(L,lk,mods);for(k=0;k<5;k++)rows.push([R[k],o[k]*(1-my/100)]);rows.push(['mythic',my]);}
  return rows.filter(function(r){return r[1]>=0.05;});}
function oddsBox(key,mods,head,note){return ui.info&&ui.info[key]?'<div class="infon upn" role="note"><div class="small muted">'+head+(note?' '+note:'')+'</div></div>':'';} /* what is in it, never the odds: that stays a surprise */
function chestTier(c){var b=BOSS.BOSSES[c.boss],rl=b?b.recLevel:1; /* minor bosses: harder ones give more items and better odds */
  if(c.kind==='guard')return {n:4,mods:GUARD_MODS};if(c.kind!=='minor')return {n:3,mods:LOOT.BOSS_MODS};return rl>=100?{n:3,mods:LOOT.MINOR_HIGH}:rl>=50?{n:2,mods:LOOT.MINOR_MID}:{n:1,mods:LOOT.MINOR_MODS};}
/* ---------- early rewards: a guaranteed chest on each of the first 7 active days, gifts for levels 2 to 10, and a comeback bonus ---------- */
var START={d1:{it:['rare']},d2:{it:['rare'],heal:1},d3:{it:['rare','rare']},d4:{it:['ultra'],power:1},d5:{it:['rare','ultra']},d6:{it:['ultra'],sh:20},d7:{it:['legendary','ultra']},
  l5:{it:['rare','rare']},l10:{it:['rare','ultra']}},START_DAYS=7,GIFT_LV=10;
/* gold in every chest is random between two limits, each kind its own; [low, high, growth per level] */
var CHEST_GOLD={start:[40,160,0.05],level:[60,200,0.05],day:[8,26,0.075],week:[45,130,0.045],month:[150,380,0.045],minor:[20,60,0.05],major:[80,240,0.05],echo:[150,400,0.02],bounty:[10,45,0.065],guard:[300,700,0.05]};
function chestGold(k){var g=CHEST_GOLD[k],m=1+g[2]*(lvl()-1);return Math.round((g[0]+Math.random()*(g[1]-g[0]))*m);}
function startTitle(k){return k.charAt(0)==='l'?'Level '+k.slice(1)+' chest':'Day '+k.slice(1)+' chest';}
/* called from actAdd on every completed thing: the first one of a day may earn a starter chest and the comeback bonus */
function dayFirst(){var t=today(),s=state.starter,cb=comeback();
  if(s&&s.n<START_DAYS&&s.last!==t){s.n++;s.last=t;s.open.push('d'+s.n);}
  if(cb){state.wb=t;state.xp+=cb.xp;state.gold+=cb.gold;if(typeof petGain==='function')petGain(cb.xp);logPush('Comeback bonus',cb.xp,'');
    celebrate([{cap:'Welcome back',title:'Comeback bonus',sub:'+'+fxs(cb.xp)+' XP and +'+cb.gold+' gold. Everyone misses a day. You came back, and that is the hard part.'}]);}}
/* due after at least one missed day with habits planned, once a week at most, until the first thing done today */
function comeback(){var t=today(),y=FEAT.addDays(t,-1),a=state.activity||[],last='',i,d;
  for(i=a.length-1;i>=0;i--){if(a[i].d===t)return null;if(a[i].d>last&&a[i].d<t)last=a[i].d;}
  if(!last||last>=y||(state.wb&&state.wb>FEAT.addDays(t,-7)))return null;
  for(d=FEAT.addDays(last,1),i=0;d<=y&&i<30;d=FEAT.addDays(d,1),i++)if(state.quests.some(function(q){return q.kind==='daily'&&dueOn(q,d);}))return {xp:25,gold:goldFor(25)*2};
  return null;}
function comebackBanner(){var c=comeback();return c?'<div class="cs"><div class="banner cback">'+iaArt('gold-pile',{size:52},ic('gift'))+'<span class="bt"><b>Welcome back! Good to see you.</b><span class="small">Tick one thing: +'+fxs(c.xp)+' XP, +'+c.gold+' gold</span></span></div></div>':'';}
function levelGift(){var L=Math.min(GIFT_LV,lvl()),g=0,ch=false;while((state.lvGift||1)<L){state.lvGift=(state.lvGift||1)+1;g+=state.lvGift*10;if(START['l'+state.lvGift]){state.starter.open.push('l'+state.lvGift);ch=true;}}
  state.gold+=g;return g?'+'+g+' gold'+(ch?' and a chest':''):'';}
function openStart(k,slot){var s=state.starter,ix=s?s.open.indexOf(k):-1,x=START[k];if(ix<0||!x)return;s.open.splice(ix,1);state.chestsOpened++;
  var g=gearMap(),used={},ids=[];
  x.it.forEach(function(r){var sl=slot&&!used[slot]?slot:LOOT.SLOTS.filter(function(a){return !used[a];}).sort(function(a,b){return (g[a]?LOOT.itemScore(g[a]):0)-(g[b]?LOOT.itemScore(g[b]):0);})[0];used[sl]=1; /* fills your weakest slot, so it is always an upgrade */
    var it=LOOT.makeItem(sl,r,lvl());if(it.rarity==='legendary')state.legendaryFound=true;bagAdd(it);ids.push(itemId(it));});
  var gd=chestGold(k.charAt(0)==='l'?'level':'start');state.gold+=gd;state.shards+=x.sh||0;state.potions=state.potions||{heal:0,power:0};if(x.heal)state.potions.heal=Math.min(POTMAX,(state.potions.heal||0)+x.heal);if(x.power)state.potions.power=Math.min(POTMAX,(state.potions.power||0)+x.power);
  var ex=['+'+gd+' gold'];if(x.sh)ex.push('+'+x.sh+' shards');if(x.heal)ex.push('+1 health potion');if(x.power)ex.push('+1 power elixir');
  var n=k.charAt(0)==='d'?+k.slice(1):0,tip=n===1?'Equip it, then go beat your first boss in the Dungeon. Tomorrow brings your next starter chest.':n===START_DAYS-1?'One more to go. The last one is the best.':n&&n<START_DAYS?'Your next starter chest is waiting tomorrow. They keep getting better.':'';
  ui.modal={type:'loot',ids:ids,title:startTitle(k),note:ex.join(', '),tip:tip};commit();}
function chestList(){var t=today(),L=[],mon=monday(),cym=t.slice(0,7);
  (state.starter?state.starter.open:[]).forEach(function(k){if(START[k])L.push({key:'ch-s'+k,act:'open-start',id:k,title:startTitle(k),sub:k.charAt(0)==='l'?'You earned this one':+k.slice(1)===START_DAYS?'Best starter chest':'Starter chest '+k.slice(1)+' of '+START_DAYS,mods:null,head:'A surprise, and always gear for your weakest slots.',note:'You get one on each of your first '+START_DAYS+' active days. They do not have to be in a row.'});});
  [cym].concat(Object.keys(state.mused||{}).filter(function(k){return k<cym;}).sort().reverse()).forEach(function(ym,i){if(monthChest(ym).eligible)L.push({key:'ch-m'+ym,act:'open-mchest',id:ym,title:'Monthly chest',sub:monthName(ym).split(' ')[0]+' \u00b7 the big one',mods:LOOT.MONTHLY_MODS,head:'4 items and gold, Ultra or better.'});});
  [mon,FEAT.addDays(mon,-7)].forEach(function(wk,i){if(FEAT.chestStatus(state,wk,t).eligible)L.push({key:'ch-w'+wk,act:'open-chest',id:wk,title:'Weekly chest',sub:i?'Last week':'This week',mods:LOOT.WEEKLY_MODS,head:'3 items and gold.'});});
  stkBoxes().forEach(function(x){L[x.s?'unshift':'push']({key:'ch-k'+x.d,act:'open-stk',id:x.d,title:stkTitle(x),sub:x.s?x.n+' days in a row. You earned this':'For opening Herobit today',mods:null,head:x.s?'A special chest. The longer your streak, the better they get.':'A small one, every day you open Herobit.'});});
  dayChestList().forEach(function(dk){L.push({key:'ch-d'+dk,act:'open-day',id:dk,title:'Perfect day chest',sub:dk===t?'All your habits done':petObj()?petObj().name+' kept it safe for you':'From '+dayLabel(dk),mods:DAYMODS,head:'1 item and gold.'});});
  return advChests().concat(petChests(),L,bountyChests());}
/* painted item art (itemart.js) with the old icon as fallback */
function iaArt(k,o,fb){return typeof ITEMART!=='undefined'?ITEMART.svg(k,o):(fb||'');}
/* one row for every chest: they open one after another */
function chestSlider(){var L=chestList();if(dayOnBar())L=L.filter(function(c){return c.key!=='ch-d'+today();});var c=L[0],n=L.length;if(!c)return '';
  return '<div class="cs" role="group" aria-label="Chests ready"><button class="banner" data-act="'+c.act+'" data-id="'+c.id+'" aria-label="Open: '+esc(c.title)+'">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind(c.act):'',{size:56,cls:'ia-bob'},ic('chest'))+'<span class="bt"><b>'+(n>1?n+' chests waiting':esc(c.title))+'</b><span class="small">'+esc(n>1?'First: '+c.title:c.sub)+'</span></span></button>'+infoBtn(c.key)+
    '<button class="btn pri cs-o" data-act="'+c.act+'" data-id="'+c.id+'" tabindex="-1" aria-hidden="true">Open</button></div>'+oddsBox(c.key,c.mods,c.head,c.note);}
var SLOTIC={weapon:'M21 3l-1.5 5.5L11 17l-4-4 8.5-8.5zM5.5 11.5l7 7M9 15l-5 5',helm:'M5 15v-4a7 7 0 0114 0v4M5 15l2 4h10l2-4M8 12h8M12 12v7',chest:'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4z',legs:'M7 3h10l1 18h-5l-1-10-1 10H6z',boots:'M8 3h6v9l6 3v4H6v-5l2-1z',trinket:'M7 3c0 6 2 8 5 8s5-2 5-8M12 11v2M12 13a4 4 0 100 8 4 4 0 000-8z'};
function pdIcon(d,sw){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
function bcName(k){return k==='minor'?'Small chest':(k==='echo'?'Echo chest':k==='guard'?'Warden\'s chest':'Boss chest');}
function bcDesc(c){return c.m?'It is heavy, and it glows.':c.kind==='minor'?'Something rattles inside.':'This one is hard to lift.';}
function openBossChest(id){var ix=-1,k;for(k=0;k<state.bossChests.length;k++)if(state.bossChests[k].id===id){ix=k;break;}if(ix<0)return;
  var c=state.bossChests.splice(ix,1)[0];state.chestsOpened++;var L=lvl(),lk=heroStats().luck,ct=chestTier(c),n=ct.n,mods=ct.mods,items=[],ids=[],j,gd=chestGold(CHEST_GOLD[c.kind]?c.kind:'major');state.gold+=gd;
  if(c.m){bagAdd(c.m);ids.push(itemId(c.m));}
  
  for(j=0;j<n;j++){var it=c.kind==='guard'&&!j?LOOT.makeItem(SLOTS[Math.floor(Math.random()*SLOTS.length)],'legendary',L):LOOT.rollChest(L,lk,null,null,mods);if(it.rarity==='legendary')state.legendaryFound=true;items.push(it);}
  items.forEach(function(it){bagAdd(it);ids.push(itemId(it));});
  ui.modal={type:'loot',ids:ids,title:bcName(c.kind),note:'+'+gd+' gold'+chestSh(c.kind)};commit();}
var PITY_WEEK=3,PITY_DAY=5;
var DAYMODS='daily',POTMAX=5,POTS={heal:{name:'Health potion',price:40,desc:'Auto-drunk in a boss fight when your HP drops below 35%. Heals 30% of your max HP, once per fight.',ic:'M9 3h6M10 3v5l-4 9a3 3 0 003 4h6a3 3 0 003-4l-4-9V3'},power:{name:'Power elixir',price:60,desc:'+20% attack for one boss fight. Used up when you fight.',ic:'M13 2L4 14h7l-1 8 9-12h-7z'}};
function xpToggle(o,label){var t=today(),g=state.gxp&&state.gxp.day===t?state.gxp:{day:t,xp:0};
  if(o.done){var give=Math.min(xpFor(o,label),Math.max(0,GXP_CAP-g.xp)),bL=lvl();if(give>0){state.xp+=give;g.xp+=give;state.gxp=g;o.gxp=give;o.gxpDay=t;logPush(label+': '+o.title,give,'');if(lvl()>bL){ui.flash=true;toast('Level up! You are Lv '+lvl(),true);}}}
  else if(o.gxp){state.xp=Math.max(0,state.xp-o.gxp);if(o.gxpDay===g.day){g.xp=Math.max(0,g.xp-o.gxp);state.gxp=g;}o.gxp=0;o.gxpDay='';}}
var SH_CAP=20,SH_EACH=2,TSIZE={q:{n:'Quick',v:1},n:{n:'Normal',v:2},b:{n:'Big',v:4}};
function shFor(o,kind){if(kind==='Task')return TSIZE[o.size||'n'].v;var m=o.mins|0;return !m?2:m<=30?1:m<=60?2:m<=120?3:m<=240?4:5;}
var GXP_CAP=30;
function xpFor(o,kind){var band=Math.min(9,Math.floor((lvl()-1)/10));return Math.max(1,Math.round(shFor(o,kind)*(1.5+band*0.28)*cbm('xp')*100)/100);}
function hm(t,m){var h=+t.slice(0,2)*60+ +t.slice(3,5)+m;h=Math.min(h,1439);return pad(Math.floor(h/60))+':'+pad(h%60);}
function durTxt(m){return m<60?m+' min':(m%60?Math.floor(m/60)+' h '+(m%60)+' min':(m/60)+' h');}
function shardToggle(o,label){ // tasks and events give shards plus a little overall XP (no skill XP)
  xpToggle(o,label);
  var t=today(),g=state.shDay&&state.shDay.day===t?state.shDay:{day:t,n:0};
  if(o.done){var give=Math.min(shFor(o,label),Math.max(0,SH_CAP-g.n));if(give>0){var gg=taskGold(give);state.shards+=give;g.n+=give;state.shDay=g;o.sh=give;o.shDay=t;o.gold=gg;state.gold+=gg;toast('+'+give+' shards, +'+gg+' gold'+(o.gxp?'':' · daily XP limit reached'));}else toast('Daily shard limit reached ('+SH_CAP+')');}
  else if(o.sh){var bk=Math.min(state.shards,o.sh);state.shards-=bk;state.gold=Math.max(0,state.gold-(o.gold||0));o.gold=0;if(o.shDay===g.day){g.n=Math.max(0,g.n-bk);state.shDay=g;}o.sh=0;o.shDay='';}
  if(typeof juiceTick==='function')juiceTick(o.uid?'g'+o.uid:(label==='Task'?'t':'e')+o.id,!!o.done,o.gxp||0);}
function goldLf(){return LOOT.levelFactor(lvl());} /* gold grows with level like gear prices do */
function goldFor(xp){return Math.max(2,Math.round(Math.max(2,xp*0.3)*goldLf()*cbm('gold')));}
function taskGold(units){return Math.max(1,Math.round(units*0.5*goldLf()*cbm('gold')));}
function potPrice(k){return Math.round(POTS[k].price*(1+(goldLf()-1)*0.5));}
function dayChestList(){return (dayReady()?[today()]:[]).concat(FEAT.dayChests(state,today()));}
function openDayChest(dk){if(dayChestList().indexOf(dk)<0)return;var fx=document.getElementById('jfx'),lu=document.getElementById('lvup');if(fx)fx.innerHTML='';if(lu){clearTimeout(LVUP);lu.remove();}$('#toast').className='toast'; /* opened right after the last tick: one celebration at a time */
  var it=LOOT.rollChest(lvl(),heroStats().luck,null,{chestsSinceRare:state.dayPity|0,need:PITY_DAY},DAYMODS),gold=chestGold('day');state.dayPity=lowR(it)?(state.dayPity|0)+1:0;
  var its=[it],sp=setDay(its);its.forEach(function(x){bagAdd(x);});state.gold+=gold;state=FEAT.openDayMark(state,dk,Date.now());ui.modal={type:'loot',ids:(sp?[itemId(sp)]:[]).concat(its.map(itemId)),title:'Perfect day chest · '+dayLabel(dk),note:'+'+gold+' gold'+setSay(sp)};commit();}
function hashStr(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function shopPrice(it){return Math.max(12,Math.round(LOOT.itemScore(it)*2.4));}
function shopStock(){var t=today(),rng=BOSS.makeRng(hashStr('shop'+t)),L=lvl(),mods=[1,0.8,0.3,0.06,0],sl=SLOTS.slice(),out=[],i;
  for(i=0;i<5;i++){var si=Math.floor(rng()*sl.length),slot=sl.splice(si,1)[0],ri=Math.min(3,LOOT.rollRarityIndex(L,0,rng,null,mods));var it=LOOT.makeItem(slot,LOOT.RARITIES[ri].id,L,rng);it.id='sh'+t.replace(/-/g,'')+i;out.push(it);}
  return out;}
function shopSync(){var t=today();if(!state.shop||state.shop.day!==t)state.shop={day:t,sold:[]};}
/* shard shop: limited stock that restocks every Monday */
var SHSTOCK=[{k:0,n:10,max:3,lv:1},{k:1,n:3,max:2,lv:40},{k:2,n:1,max:1,lv:80}];
function weekMon(k){var d=new Date(k+'T12:00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function shardSync(){var w=weekMon(today());if(!state.shardShop||state.shardShop.wk!==w)state.shardShop={wk:w,b:[0,0,0]};}
function shardUnit(){return Math.max(6,Math.round(7*goldLf()));}
function shardPrice(i){var u=shardUnit(),p=SHSTOCK[i].n*u*[1,6,32][i];return Math.max(1,Math.round(p*(1-(cB().shop||0)/100)));}
function buyShard(i){shardSync();var d=SHSTOCK[i];if(!d)return;if(lvl()<d.lv){toast('Unlocks at level '+d.lv);return;}if(state.shardShop.b[i]>=d.max){toast('Sold out until Monday');return;}var p=shardPrice(i);if(state.gold<p){toast('Not enough gold');return;}
  state.gold-=p;state.shardShop.b[i]++;state[TIERK[i]]+=d.n;toast('+'+d.n+' '+TIERN[i].toLowerCase().replace(d.n===1?'shards':'-','shard'));commit();}
function shardShopHtml(){shardSync();var mon=new Date(weekMon(today())+'T12:00:00');mon.setDate(mon.getDate()+7);var left=Math.max(1,Math.round((mon-new Date())/864e5));
  return '<div class="sech"><span class="cap">Shards</span><span class="cap">restocks Monday, in '+left+(left===1?' day':' days')+'</span></div><div class="stack">'+SHSTOCK.map(function(d,i){var rest=d.max-state.shardShop.b[i],p=shardPrice(i),out=rest<=0,lock=lvl()<d.lv;
    if(lock)return '<div class="card muted"><div class="row sp"><b>'+d.n+' '+TIERN[i].toLowerCase().replace(d.n===1?'shards':'-','shard')+'</b><span class="small num">Unlocks at level '+d.lv+'</span></div></div>';
    return '<div class="card"><div class="row sp"><b>'+gemSvg(i,18)+d.n+' '+TIERN[i].toLowerCase().replace(d.n===1?'shards':'-','shard')+'</b><span class="small muted num">'+(out?'sold out':rest+' left this week')+'</span></div><div class="row" style="margin-top:8px"><button class="btn sm'+(out||state.gold<p?' ghost':' pri')+'" data-act="buy-shard" data-id="'+i+'"'+(out||state.gold<p?' disabled':'')+'>Buy for '+p+' gold</button></div></div>';}).join('')+'</div>';}
function buyGear(id){shopSync();var it=shopStock().filter(function(x){return x.id===id;})[0];if(!it||state.shop.sold.indexOf(id)>=0)return;var p=shopPrice(it);
  if(state.gold<p){toast('Not enough gold');return;}if(bagN()>=MAXBAG){toast('Storage is full. Sell something first.');return;}
  state.gold-=p;state.shop.sold.push(id);bagAdd(it);toast('Bought '+it.name);commit();}
function buyPot(k){var P=POTS[k];if(!P)return;if(state.potions[k]>=POTMAX){toast('You can carry '+POTMAX);return;}if(state.gold<potPrice(k)){toast('Not enough gold');return;}
  state.gold-=potPrice(k);state.potions[k]++;toast('Bought '+P.name);commit();}
/* a surprise for every perfect month, at most one per calendar month. Nobody is told to go for it: it is only a goal for who chose the monthly goal "3 perfect weeks" (q.lock), and then ticking that
   goal opens it. A chest he unlocked stays his until he opens it, also in a later month */
function monthChest(ym){var opened=!!(state.mchests&&state.mchests[ym]),cur=ym===today().slice(0,7),mine=!!(state.mused&&state.mused[ym]),free=cur&&!mine&&!opened&&monthsFree()>0,
    goal=free&&state.quests.some(function(q){return q.kind==='monthly'&&q.lock;}),r=perfRun();
  return {ym:ym,weeks:cur?weeksNow():mine?3:0,opened:opened,tick:goal,eligible:!opened&&(mine||(free&&!goal)),miss:cur&&!mine&&!opened&&!free&&r.miss};}
/* ticking a locked goal uses the perfect month (or the 12 months) it stands for; unticking gives it back as long as no other goal and no opened chest stands on it */
function useGoal(q){if(!q.lock||(q.kind!=='monthly'&&q.kind!=='yearly'))return;var b=q.kind==='monthly'?'mused':'yused',k=keyFor(q.kind);state[b]=state[b]||{};
  if(state.quests.some(function(x){return x.kind===q.kind&&x.lock&&x.lastDone===k;}))state[b][k]=1;else delete state[b][k];}
function monthName(ym){return ['January','February','March','April','May','June','July','August','September','October','November','December'][+ym.slice(5,7)-1]+' '+ym.slice(0,4);}
function openMonthChest(ym){var st=monthChest(ym);if(!st.eligible)return;
  var items=rollSet(4,false,LOOT.MONTHLY_MODS,true),gold=chestGold('month'),sp=setSwap(items),shx=chestSh('month');state.mchests=state.mchests||{};state.mchests[ym]={opened:true,t:Date.now()};state.chestsOpened++;state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:(sp?[itemId(sp)]:[]).concat(items.map(itemId)),title:'Monthly chest',note:'+'+gold+' gold'+shx+setSay(sp)};commit();}
function openWeekChest(wk){var st=FEAT.chestStatus(state,wk,today());if(!st.eligible)return;
  var items=rollSet(3,true),gold=chestGold('week'),sp=setSwap(items),shx=chestSh('week');state=FEAT.openChestMark(state,wk,Date.now());state.chestsOpened++;state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:(sp?[itemId(sp)]:[]).concat(items.map(itemId)),title:'Weekly chest',note:'+'+gold+' gold'+shx+setSay(sp)};commit();}

/* ---------- item html ---------- */
function sideHtml(it,cur){function v(k,x){x=x||0;return k==='spd'?spdP(x):(k==='crit'||k==='luck')?(Math.round(x*10)/10)+'%':fmtN(Math.round(x));}
  var rows=SK.filter(function(k){return (it.stats[k]||0)||(cur&&(cur.stats[k]||0));}).map(function(k){var a=cur?(cur.stats[k]||0):0,n=it.stats[k]||0,d=n-a,cl=d>0?'up':(d<0?'dn':'');
    return '<tr><td>'+SKL[k]+'</td><td class="num">'+(cur?v(k,a):'-')+'</td><td class="num"><b>'+v(k,n)+'</b></td><td class="num '+cl+'">'+(d===0?'=':(d>0?'▲ ':'▼ ')+v(k,Math.abs(d)))+'</td></tr>';}).join('');
  var pc=function(x){return x?'<span style="color:'+rc(x.rarity)+'">'+esc(x.name)+'</span>':'<span class="muted">Empty slot</span>';};
  return '<table class="cmpt"><thead><tr><th></th><th>Equipped</th><th>New</th><th>Change</th></tr><tr class="nm"><td></td><td>'+pc(cur)+'</td><td>'+pc(it)+'</td><td></td></tr></thead><tbody>'+rows+'</tbody></table>';}
function itemHtml(ref,opt){opt=opt||{};var L=lvl(),it=resolveItem(ref,L);if(!it)return '';
  var st=SK.filter(function(k){return it.stats[k];}).map(function(k){return '<span>'+SKL[k]+' <b>'+fmtS(k,it.stats[k]).replace('+','')+'</b></span>';}).join('');
  var cur=opt.vs?resolveItem(state.equipped[slotOf(ref)],L):null,cmp='';
  if(opt.side)cmp=sideHtml(it,cur);else
  if(opt.vs){var base=cur?cur.stats:{};cmp='<div class="stt">'+SK.filter(function(k){return (it.stats[k]||0)!==(base[k]||0);}).map(function(k){var d=(it.stats[k]||0)-(base[k]||0);return '<span class="'+(d>0?'up':'dn')+'">'+SKL[k]+' '+(d>0?'▲':'▼')+' '+(k==='spd'?spdP(Math.abs(d)):Math.abs(Math.round(d*10)/10))+'</span>';}).join('')+(cur?'':'<span class="muted">Empty slot</span>')+'</div>';}
  var perks=it.perks.map(function(p){return '<div class="perk"><b>'+esc(p.name)+'</b> '+fmtP(p.stat,p.value)+' · '+esc(p.desc)+'</div>';}).join('');
  var leg=(it.rarity==='legendary'||it.rarity==='mythic')?' leg':'';
  return '<div class="item'+leg+'" style="--rc:'+rc(it.rarity)+'"><div class="row sp"><span class="rar">'+rlabel(it.rarity)+' · '+SLOTNAME[it.slot]+'</span><span class="small muted num">'+'ilvl '+it.ilvl+'</span></div>'+
    '<div class="iname">'+(typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it,'spr-n'):GEARICON.svg(it,'gi-n'))+'<span>'+esc(it.name)+'</span></div>'+(opt.side?'':'<div class="stt">'+st+'</div>')+cmp+(opt.side?opt.actions||'':'')+perks+(it.flavour?'<div class="perk"><i>“'+esc(it.flavour)+'”</i></div>':'')+(opt.side?'':opt.actions||'')+'</div>';}

/* ---------- boss ---------- */
function winFor(i){var h=fightHero(),rz=!!setRisen(i),k=JSON.stringify([h.level,h.stats,h.skillLevels,h.healPct,i,rz]);if(!winCache[k]){winCache={};}return winCache[k]||(winCache[k]=BOSS.winChance(h,i,0,{risen:rz}));}
function fightBoss(i){var preL=lvl(),b=BOSS.BOSSES[i],hero=fightHero(),useH=state.potions.heal>0&&!ui.noHeal,useP=state.potions.power>0&&!ui.noPower,rz=!!setRisen(i),res=BOSS.fight(hero,i,null,{heal:useH,power:useP,risen:rz}),first=state.bossesDefeated.indexOf(i)<0,rew=null,chest=null;
  var paid=state.bossPaid.indexOf(i)>=0;petFought(hero,res);
  if(res.win&&first&&paid)state.bossesDefeated.push(i);
  if(res.win&&first&&!paid){rew=b.reward;state.bossesDefeated.push(i);if(TROPHY[i])state.trophies.push({boss:i,date:today(),level:lvl(),rounds:res.rounds});award(b.weakness,rew.xp,'Defeated '+b.name);state.gold+=rew.gold;
    var m=MYTHIC.forBoss(i);chest={id:'bc'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36),boss:i,kind:bossChestKind(b),m:m?{mythic:m.id,il:MYTHIC.dropLevel(i)}:null};state.bossChests.push(chest);}
  if(useP)state.potions.power--;if(res.usedHeal)state.potions.heal--;
  var sd=res.win&&rz?setRiseWin(i):null;
  var modal={type:'fight',lv:preL,i:i,res:res,first:first&&!paid,rew:rew,chest:chest,sd:sd,risen:rz},ar=$('#arena'),done=function(){ui.modal=modal;ui.arena=null;TW.focus=twSlot(i);commit();}; /* the tower waits behind the window; after a first win the hero climbs once it closes */
  if(window.BATTLE&&ar&&res.frames&&res.frames.length){state.updatedAt=Date.now();save();ui.fighting=true;
    var inst=BATTLE.play(ar,res.frames,{live:1,seed:i,acc:bacc(i),win:res.win,bossName:(rz?BOSS.risen(i):b).name,petName:hero.pet?hero.pet.name:'',pet:hero.pet?petFight():null,big:fightBig(i),onDone:function(){ui.fighting=false;try{if(inst)inst.destroy();}catch(e){}done();}});return;}
  done();}

