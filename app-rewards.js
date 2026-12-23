/* Life Questlog: toasts, XP and rewards, ticking quests, loot, gear, forge, boss fights. Part 2 of 7, loaded in order by index.html; all parts share one global scope. */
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
function award(stat,amount,text){var sts=Array.isArray(stat)?stat:[stat],bL=lvl(),bS=sts.map(skillLv);
  state.xp=Math.max(0,state.xp+amount);if(typeof petGain==='function')petGain(amount);sts.forEach(function(k){state.stats[k]=Math.max(0,(state.stats[k]||0)+amount);});logPush(text,amount,sts[0]);
  var aL=lvl(),ups=[];sts.forEach(function(k,i){if(skillLv(k)>bS[i])ups.push(statName(k)+' Lv '+skillLv(k));});
  if(amount>0){if(aL>bL)ui.flash=true;toast('+'+fxs(amount,bL)+' XP \u00b7 '+sts.map(statName).join(' + ')+(ups.length?' \u00b7 '+ups.join(', '):''));}
  else if(amount<0)toast('-'+fxs(-amount,bL)+' XP');}
function afterApply(oldXp,oldLv,text,amount,stat){if(amount>0)logPush(text,amount,stat);if(lvl()>oldLv){ui.flash=true;toast('Level up! You are Lv '+lvl(),true);}else if(amount>0)toast('+'+fxs(amount,oldLv)+' XP · '+text);}
function checkAch(){if(checking||!state)return;checking=true;
  try{touchLogin();sfzProcess();var bL=lvl(),bc=compOpen(achCount()).length,bs=COMP.unlockedSkins(achCount()).length;
    var cx=makeCtx();state.sbest=state.sbest||{};Object.keys(cx.streaks).forEach(function(k){state.sbest[k]=cx.streaks[k].best;});
    var r=FEAT.applyAchievements(state,cx,Date.now());state=r.state;
    if(r.newlyEarned.length){var sum=0;r.newlyEarned.forEach(function(a){sum+=a.xp;logPush('Achievement: '+a.name,a.xp,a.stat||'spirit');});
      var gets=[],n=achCount(),nc=compOpen(n),ns=COMP.unlockedSkins(n);
      r.newlyEarned.forEach(function(a){var bg=bgFor(a.id);if(bg)gets.push({bg:bg.id,text:'New background: '+bg.name});});
      if(nc.length>bc){var c=COMP.LIST.filter(function(x){return x.id===nc[nc.length-1];})[0];if(c)gets.push({pet:c.id,text:'New companion: '+c.name});}
      if(ns.length>bs){var sk=ns[ns.length-1];gets.push({text:'New armor skin'+(sk&&sk.name?': '+sk.name:'')});}
      if(lvl()>bL)ui.flash=true;
      var names=r.newlyEarned.map(function(a){return a.name;});
      celebrate({cap:names.length>1?names.length+' achievements unlocked':'Achievement unlocked',title:names.join(', '),sub:'+'+fxs(sum)+' XP'+(gets.length?' · tap to close':''),gets:gets});}
  }finally{checking=false;}}

/* ---------- quest actions ---------- */
function toggleRec(id){var q=byId(id);if(!q)return;sfzProcess();
  if(lockOn(q)){toast('Locked: '+lockInfo(q).msg);return;}
  if(isDone(q)){award(potSk(q,qStats(q)),-potBack(q,q.lastXp),'Undid: '+q.title);state.gold=Math.max(0,state.gold-(q.lastGold||0));q.lastGold=0;
    if(q.undo&&q.undo.day===q.lastDone){q.streak=q.undo.streak;q.lastDone=q.undo.lastDone;q.graceAt=q.undo.graceAt;q.undo=null;}else{q.streak=Math.max(0,q.streak-1);q.lastDone=q.streak>0?prevOf(q):null;}q.lastXp=0;state.totalCompleted=Math.max(0,state.totalCompleted-1);actRemove('q'+q.id);}
  else{var sst=q.kind==='daily'?streakState(q):null,ns=(q.kind==='daily'?(sst.alive?q.streak:0):(q.lastDone===prevOf(q)?q.streak:0))+1;
    if(q.kind==='daily'){q.undo={day:keyFor('daily'),streak:q.streak,lastDone:q.lastDone,graceAt:q.graceAt||null};if(sst.grace)q.graceAt=sst.missed;}
    var xp=potTake(q,Math.round(unit(q)*(1+Math.min(ns-1,5)*0.1)*100)/100,BIG[q.kind],qStats(q));
    q.streak=ns;q.lastDone=keyFor(q.kind);q.lastXp=xp;q.lastGold=goldFor(xp);state.gold+=q.lastGold;state.totalCompleted++;state.bestStreak=Math.max(state.bestStreak||0,ns);award(qStats(q),xp,q.title);actAdd(q.kind==='daily'?'habit':'goal','q'+q.id,q.title,xp,qStats(q).join(','),q.kind);}
  if(typeof juiceTick==='function')juiceTick('q'+q.id,isDone(q),q.lastXp,q.kind==='daily');state=FEAT.recordDay(state,today());commit();}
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
function rlabel(r){if(r==='mythic')return 'Mythic';var x=LOOT.RARITIES.filter(function(a){return a.id===r;})[0];return x?x.label:r;}
function spdP(v){return (Math.round(v*1000)/10)+'%';}
function fmtN(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
var PSTAT={atk:'attack',def:'defence',hp:'health',spd:'speed',crit:'crit chance',luck:'luck'};
function fmtP(k,v){return fmtS(k,v)+' '+(PSTAT[k]||k);} /* perk value with the stat it boosts, e.g. +0.7% luck */
function fmtS(k,v){return k==='spd'?'+'+spdP(Number(v)):(k==='crit'||k==='luck')?'+'+Number(v).toFixed(1)+'%':'+'+fmtN(v);}
function salvageValue(it){return Math.max(1,Math.round(LOOT.itemScore(resolveItem(it,lvl()))*0.6));}
function bagAdd(ref){state.inventory.push(ref);if(typeof newMark==='function')newMark('i:'+itemId(ref));
  while(state.inventory.length>MAXBAG){var worst=-1,ws=1e9;state.inventory.forEach(function(r,i){if(r.mythic||r.fav)return;var s=LOOT.itemScore(r);if(s<ws){ws=s;worst=i;}});
    if(worst<0)break;state.gold+=salvageValue(state.inventory[worst]);state.inventory.splice(worst,1);}}
function itemId(r){return r.mythic||r.id;}
function findBag(id){for(var i=0;i<state.inventory.length;i++)if(itemId(state.inventory[i])===id)return i;return -1;}
function equip(id){var i=findBag(id);if(i<0)return;var ref=state.inventory[i],sl=slotOf(ref),cur=state.equipped[sl];
  state.inventory.splice(i,1);if(cur)state.inventory.push(cur);state.equipped[sl]=ref;if(!ui.modal||ui.modal.type!=='loot')ui.modal=null;commit();}
function unequip(sl){var cur=state.equipped[sl];if(!cur)return;delete state.equipped[sl];state.inventory.push(cur);commit();}
function betterFor(sl){var L=lvl(),cur=state.equipped[sl],cs=cur?LOOT.itemScore(resolveItem(cur,L)):-1;
  return state.inventory.filter(function(r){return slotOf(r)===sl&&LOOT.itemScore(resolveItem(r,L))>cs;}).sort(function(a,b){return LOOT.itemScore(resolveItem(b,L))-LOOT.itemScore(resolveItem(a,L));});}
function betterBtn(sl){var n=betterFor(sl).length;return n?'<button class="btn sm pri betb" data-act="better" data-id="'+sl+'">▲ Better gear ('+n+')</button>':'';}
function favToggle(id){var r=upRef(id);if(!r)return;r.fav=!r.fav;toast(r.fav?'Favourite: it will not be sold':'Removed from favourites');commit();}
function favBtn(r,id){return '<button class="favb'+(r.fav?' on':'')+'" data-act="fav" data-id="'+id+'" aria-pressed="'+!!r.fav+'" aria-label="'+(r.fav?'Remove from favourites':'Favourite this gear')+'">'+(r.fav?'★':'☆')+'</button>';}
function salvage(id){var i=findBag(id);if(i<0)return;var r=state.inventory[i];if(r.mythic||r.fav){if(r.fav)toast('Favourite gear is not sold');return;}state.gold+=salvageValue(r);state.inventory.splice(i,1);toast('Sold for '+salvageValue(r)+' gold');commit();}
function junkList(){return state.inventory.filter(function(r){return !r.mythic&&!r.fav&&(r.rarity==='common'||r.rarity==='uncommon');});}
function sellJunk(){var l=junkList(),sum=0;if(!l.length)return;l.forEach(function(r){sum+=salvageValue(r);});state.inventory=state.inventory.filter(function(r){return r.mythic||r.fav||!(r.rarity==='common'||r.rarity==='uncommon');});state.gold+=sum;ui.junk=false;toast('Sold '+l.length+' items for '+sum+' gold');commit();}
function lowR(it){return it.rarity==='common'||it.rarity==='uncommon';}
/* Pity counts whole chests: after PITY_WEEK chests with no Rare or better, the next weekly chest is guaranteed one. */
function rollSet(n,weekly,mods,force){var items=[],i,L=lvl(),lk=heroStats().luck,wm=mods||(weekly?LOOT.WEEKLY_MODS:null);
  for(i=0;i<n;i++)items.push(LOOT.rollChest(L,lk,null,null,wm));
  var good=items.some(function(x){return !lowR(x);});
  if(!good&&(force||state.pity.chestsSinceRare>=PITY_WEEK))items[n-1]=LOOT.rollChest(L,lk,null,{chestsSinceRare:99,need:1},wm);
  state.pity.chestsSinceRare=items.some(function(x){return !lowR(x);})?0:state.pity.chestsSinceRare+1;
  items.forEach(function(it){if(it.rarity==='legendary')state.legendaryFound=true;});return items;}
function rollOne(){return rollSet(1)[0];}
function bossChestKind(b){return b.tier==='minor'?'minor':(b.tier==='echo'?'echo':'major');}
function oddsRows(mods){var L=lvl(),lk=heroStats().luck,R=['common','uncommon','rare','ultra','legendary'],rows=[],k,o,my;
  if(mods&&mods.monthly){rows=[['ultra',100-mods.odds.mythic-mods.odds.legendary],['legendary',mods.odds.legendary],['mythic',mods.odds.mythic]];}
  else{o=LOOT.odds(L,lk,mods);my=LOOT.mythicOdds(L,lk,mods);for(k=0;k<5;k++)rows.push([R[k],o[k]*(1-my/100)]);rows.push(['mythic',my]);}
  return rows.filter(function(r){return r[1]>=0.05;});}
function oddsBox(key,mods,head,note){if(!(ui.info&&ui.info[key]))return '';
  return '<div class="infon upn" role="note"><div class="small muted">'+head+(mods===null?'':' Chance per item at level '+lvl()+(mods&&mods.monthly?':':', with your luck:'))+'</div>'+(mods===null?[]:oddsRows(mods)).map(function(r){return '<div class="upi"><b style="color:'+rc(r[0])+'">'+rlabel(r[0])+'</b> <span class="num">'+r[1].toFixed(1)+'%</span></div>';}).join('')+(note?'<div class="small muted" style="margin-top:6px">'+note+'</div>':'')+'</div>';}
function chestTier(c){var b=BOSS.BOSSES[c.boss],rl=b?b.recLevel:1; /* minor bosses: harder ones give more items and better odds */
  if(c.kind!=='minor')return {n:3,mods:LOOT.BOSS_MODS};return rl>=100?{n:3,mods:LOOT.MINOR_HIGH}:rl>=50?{n:2,mods:LOOT.MINOR_MID}:{n:1,mods:LOOT.MINOR_MODS};}
/* ---------- early rewards: a guaranteed chest on each of the first 7 active days, gifts for levels 2 to 10, and a comeback bonus ---------- */
var START={d1:{it:['rare']},d2:{it:['rare'],heal:1},d3:{it:['rare','rare']},d4:{it:['ultra'],power:1},d5:{it:['rare','ultra']},d6:{it:['ultra'],sh:20},d7:{it:['legendary','ultra']},
  l5:{it:['rare','rare']},l10:{it:['rare','ultra']}},START_DAYS=7,GIFT_LV=10;
/* gold in every chest is random between two limits, each kind its own; [low, high, growth per level] */
var CHEST_GOLD={start:[40,160,0.05],level:[60,200,0.05],day:[8,26,0.075],week:[45,130,0.045],month:[150,380,0.045],minor:[20,60,0.05],major:[80,240,0.05],echo:[150,400,0.02],bounty:[10,45,0.05]};
function chestGold(k){var g=CHEST_GOLD[k],m=1+g[2]*(lvl()-1);return Math.round((g[0]+Math.random()*(g[1]-g[0]))*m);}
function startTitle(k){return k.charAt(0)==='l'?'Level '+k.slice(1)+' chest':'Starter chest \u00b7 day '+k.slice(1)+' of '+START_DAYS;}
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
function comebackBanner(){var c=comeback();return c?'<div class="banner cback">'+iaArt('gold-pile',{size:46},ic('gift'))+'<span><b>Welcome back! Good to see you.</b><br><span class="small">Tick any one thing for a comeback bonus: +'+fxs(c.xp)+' XP and +'+c.gold+' gold</span></span></div>':'';}
function levelGift(){var L=Math.min(GIFT_LV,lvl()),g=0,ch=false;while((state.lvGift||1)<L){state.lvGift=(state.lvGift||1)+1;g+=state.lvGift*10;if(START['l'+state.lvGift]){state.starter.open.push('l'+state.lvGift);ch=true;}}
  state.gold+=g;return g?'+'+g+' gold'+(ch?' and a chest':''):'';}
function openStart(k){var s=state.starter,ix=s?s.open.indexOf(k):-1,x=START[k];if(ix<0||!x)return;s.open.splice(ix,1);state.chestsOpened++;
  var g=gearMap(),used={},ids=[];
  x.it.forEach(function(r){var sl=LOOT.SLOTS.filter(function(a){return !used[a];}).sort(function(a,b){return (g[a]?LOOT.itemScore(g[a]):0)-(g[b]?LOOT.itemScore(g[b]):0);})[0];used[sl]=1; /* fills your weakest slot, so it is always an upgrade */
    var it=LOOT.makeItem(sl,r,lvl());if(it.rarity==='legendary')state.legendaryFound=true;bagAdd(it);ids.push(itemId(it));});
  var gd=chestGold(k.charAt(0)==='l'?'level':'start');state.gold+=gd;state.shards+=x.sh||0;state.potions=state.potions||{heal:0,power:0};if(x.heal)state.potions.heal=Math.min(POTMAX,(state.potions.heal||0)+x.heal);if(x.power)state.potions.power=Math.min(POTMAX,(state.potions.power||0)+x.power);
  var ex=['+'+gd+' gold'];if(x.sh)ex.push('+'+x.sh+' shards');if(x.heal)ex.push('+1 health potion');if(x.power)ex.push('+1 power elixir');
  var n=k.charAt(0)==='d'?+k.slice(1):0,tip=n===1?'Equip it, then go beat your first boss in the Dungeon. Tomorrow there is another chest.':n===START_DAYS-1?'One more to go. The last one is the best.':n&&n<START_DAYS?'Come back tomorrow, the next one is waiting. They keep getting better.':'';
  ui.modal={type:'loot',ids:ids,title:startTitle(k),note:ex.join(', '),tip:tip};commit();}
function chestList(){var t=today(),L=[],mon=monday(),cym=t.slice(0,7);
  (state.starter?state.starter.open:[]).forEach(function(k){if(START[k])L.push({key:'ch-s'+k,act:'open-start',id:k,title:startTitle(k),sub:k.charAt(0)==='l'?'You earned this one':'Good things inside',mods:null,head:'A surprise, and always gear for your weakest slots.',note:'You get one on each of your first '+START_DAYS+' active days. They do not have to be in a row.'});});
  [cym,prevMonth(cym)].forEach(function(ym,i){if(monthChest(ym).eligible)L.push({key:'ch-m'+ym,act:'open-mchest',id:ym,title:'Monthly chest',sub:(i?'Last month':monthName(ym).split(' ')[0])+' \u00b7 the big one',mods:LOOT.MONTHLY_MODS,head:'4 items, plus gold.',note:'Fixed odds: your level and luck do not change them. No Common, Uncommon or Rare.'});});
  [mon,FEAT.addDays(mon,-7)].forEach(function(wk,i){if(FEAT.chestStatus(state,wk,t).eligible)L.push({key:'ch-w'+wk,act:'open-chest',id:wk,title:'Weekly chest',sub:i?'Last week':'This week',mods:LOOT.WEEKLY_MODS,head:'3 items.',note:'If 3 weekly chests in a row have nothing Rare or better, the next one guarantees a Rare or better.'});});
  dayChestList().forEach(function(dk){L.push({key:'ch-d'+dk,act:'open-day',id:dk,title:'Daily chest',sub:'For '+dayLabel(dk),mods:DAYMODS,head:'1 item and gold.',note:'If 5 daily chests in a row have nothing Rare or better, the next one guarantees a Rare or better.'});});
  return L.concat(bountyChests());}
/* painted item art (itemart.js) with the old icon as fallback */
function iaArt(k,o,fb){return typeof ITEMART!=='undefined'?ITEMART.svg(k,o):(fb||'');}
function chestSlider(){var L=chestList();if(!L.length)return '';
  return '<div class="cs'+(L.length>1?' multi':'')+'" role="group" aria-label="Chests ready">'+L.map(function(c){return '<div class="cs-i"><button class="banner" data-act="'+c.act+'" data-id="'+c.id+'">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind(c.act):'',{size:46,cls:'ia-bob'},ic('chest'))+'<span><b>'+esc(c.title)+' ready</b><br><span class="small">'+esc(c.sub)+'. Tap to open</span></span><span class="chev">'+ic('chev')+'</span></button>'+infoBtn(c.key)+'</div>';}).join('')+'</div>'+
    (L.length>1?'<div class="small muted" style="text-align:center;margin:-4px 0 10px">'+L.length+' chests ready. Swipe to choose which one to open</div>':'')+L.map(function(c){return oddsBox(c.key,c.mods,c.head,c.note);}).join('');}
var SLOTIC={weapon:'M21 3l-1.5 5.5L11 17l-4-4 8.5-8.5zM5.5 11.5l7 7M9 15l-5 5',helm:'M5 15v-4a7 7 0 0114 0v4M5 15l2 4h10l2-4M8 12h8M12 12v7',chest:'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4z',legs:'M7 3h10l1 18h-5l-1-10-1 10H6z',boots:'M8 3h6v9l6 3v4H6v-5l2-1z',trinket:'M7 3c0 6 2 8 5 8s5-2 5-8M12 11v2M12 13a4 4 0 100 8 4 4 0 000-8z'};
function pdIcon(d,sw){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
function pdCell(g,sl){var it=g[sl],on=ui.eqSel===sl;return '<button class="pd-c'+(it?' has':'')+(on?' on':'')+'" data-act="eqsel" data-id="'+sl+'" style="--rc:'+(it?rc(it.rarity):'var(--line)')+'" aria-pressed="'+on+'" aria-label="'+SLOTNAME[sl]+': '+(it?esc(it.name):'empty')+'">'+(it&&typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it,'spr-pd'):pdIcon(it?GEARICON.path(it):SLOTIC[sl]))+(it?'<span class="pd-l">'+(it.ilvl||'')+'</span>':'<span class="pd-e">'+SLOTNAME[sl]+'</span>')+'</button>';}
function pdInfo(ic2,txt,act,art){return '<'+(act?'button data-act="'+act+'"':'div')+' class="pd-c pd-x">'+(art&&typeof ITEMART!=='undefined'?ITEMART.svg(art,{size:28}):pdIcon(ic2,1.5))+'<span class="pd-l">'+txt+'</span></'+(act?'button':'div')+'>';}
function pdHtml(g){var pots=state.potions||{heal:0,power:0};
  return '<div class="pd" role="group" aria-label="Equipment">'+pdCell(g,'trinket')+pdCell(g,'helm')+pdInfo('M6 8h12l1 12H5zM9 8V6a3 3 0 016 0v2',state.inventory.length+'/'+MAXBAG,'bag-jump')+
    pdCell(g,'weapon')+pdCell(g,'chest')+pdInfo(POTS.heal.ic,pots.heal||0,null,'potion-heal')+
    '<div class="pd-g"></div>'+pdCell(g,'legs')+pdInfo(POTS.power.ic,pots.power||0,null,'potion-power')+
    '<div class="pd-g"></div>'+pdCell(g,'boots')+'<div class="pd-g"></div></div>';}
function bcName(k){return k==='minor'?'Small chest':(k==='echo'?'Echo chest':'Boss chest');}
function bcDesc(c){return c.m?'It is heavy, and it glows.':c.kind==='minor'?'Something rattles inside.':'This one is hard to lift.';}
function bchestInfo(){var L=lvl(),lk=heroStats().luck,N=['Common','Uncommon','Rare','Ultra','Legendary'];
  function f(m){return LOOT.odds(L,lk,m).map(function(x,k){return N[k]+' '+x.toFixed(1)+'%';}).join(', ');}
  return 'Small chest (minor boss): 1 item, Rare or better. '+f(LOOT.MINOR_MODS)+'. Boss chest (big boss): 3 items, Rare or better with a better Ultra and Legendary share, and the boss mythic. '+f(LOOT.BOSS_MODS)+'. Each item also has a small chance to be a mythic ('+LOOT.mythicOdds(L,lk,null).toFixed(2)+'%). Odds at your level '+L+' with your Luck.';}
function bchestCard(c){return '<div class="card" style="margin-top:10px"><div class="row sp"><div class="row" style="gap:12px;flex-wrap:nowrap">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c.kind):'',{size:52,cls:'ia-bob'})+'<div><b>'+bcName(c.kind)+' earned</b><div class="small muted">'+bcDesc(c)+'</div></div></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div></div>';}
function openBossChest(id){var ix=-1,k;for(k=0;k<state.bossChests.length;k++)if(state.bossChests[k].id===id){ix=k;break;}if(ix<0)return;
  var c=state.bossChests.splice(ix,1)[0];state.chestsOpened++;var L=lvl(),lk=heroStats().luck,ct=chestTier(c),n=ct.n,mods=ct.mods,items=[],ids=[],j,gd=chestGold(c.kind==='minor'||c.kind==='echo'?c.kind:'major');state.gold+=gd;
  if(c.m){bagAdd(c.m);ids.push(itemId(c.m));}
  for(j=0;j<n;j++){var it=LOOT.rollChest(L,lk,null,null,mods);if(it.rarity==='legendary')state.legendaryFound=true;bagAdd(it);ids.push(itemId(it));}
  ui.modal={type:'loot',ids:ids,title:bcName(c.kind),note:'+'+gd+' gold'};commit();}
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
function shardToggle(o,label){ // tasks and events give Forge shards plus a little overall XP (no skill XP)
  xpToggle(o,label);
  var t=today(),g=state.shDay&&state.shDay.day===t?state.shDay:{day:t,n:0};
  if(o.done){var give=Math.min(shFor(o,label),Math.max(0,SH_CAP-g.n));if(give>0){var gg=taskGold(give);state.shards+=give;g.n+=give;state.shDay=g;o.sh=give;o.shDay=t;o.gold=gg;state.gold+=gg;toast('+'+give+' Forge shards, +'+gg+' gold'+(o.gxp?'':' · daily XP limit reached'));}else toast('Daily shard limit reached ('+SH_CAP+')');}
  else if(o.sh){var bk=Math.min(state.shards,o.sh);state.shards-=bk;state.gold=Math.max(0,state.gold-(o.gold||0));o.gold=0;if(o.shDay===g.day){g.n=Math.max(0,g.n-bk);state.shDay=g;}o.sh=0;o.shDay='';}
  if(typeof juiceTick==='function')juiceTick(o.uid?'g'+o.uid:(label==='Task'?'t':'e')+o.id,!!o.done,o.gxp||0);}
function goldLf(){return LOOT.levelFactor(lvl());} /* gold grows with level like gear prices do */
function goldFor(xp){return Math.max(2,Math.round(Math.max(2,xp*0.3)*goldLf()*cbm('gold')));}
function taskGold(units){return Math.max(1,Math.round(units*0.5*goldLf()*cbm('gold')));}
function potPrice(k){return Math.round(POTS[k].price*(1+(goldLf()-1)*0.5));}
function dayChestList(){return FEAT.dayChests(state,today());}
function openDayChest(dk){if(dayChestList().indexOf(dk)<0)return;var it=LOOT.rollChest(lvl(),heroStats().luck,null,{chestsSinceRare:state.dayPity|0,need:PITY_DAY},DAYMODS),gold=chestGold('day');state.dayPity=lowR(it)?(state.dayPity|0)+1:0;
  bagAdd(it);state.gold+=gold;state=FEAT.openDayMark(state,dk,Date.now());ui.modal={type:'loot',ids:[itemId(it)],title:'Daily chest · '+dayLabel(dk),note:'+'+gold+' gold'};commit();}
function hashStr(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function shopPrice(it){return Math.max(12,Math.round(LOOT.itemScore(it)*2.4));}
function shopStock(){var t=today(),rng=BOSS.makeRng(hashStr('shop'+t)),L=lvl(),mods=[1,0.8,0.3,0.06,0],sl=SLOTS.slice(),out=[],i;
  for(i=0;i<5;i++){var si=Math.floor(rng()*sl.length),slot=sl.splice(si,1)[0],ri=Math.min(3,LOOT.rollRarityIndex(L,0,rng,null,mods));var it=LOOT.makeItem(slot,LOOT.RARITIES[ri].id,L,rng);it.id='sh'+t.replace(/-/g,'')+i;out.push(it);}
  return out;}
function shopSync(){var t=today();if(!state.shop||state.shop.day!==t)state.shop={day:t,sold:[]};}
/* shard shop: limited stock that restocks every Monday */
var SHSTOCK=[{k:0,n:5,max:6,lv:1},{k:1,n:1,max:3,lv:40},{k:2,n:1,max:1,lv:80}];
function weekMon(k){var d=new Date(k+'T12:00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function shardSync(){var w=weekMon(today());if(!state.shardShop||state.shardShop.wk!==w)state.shardShop={wk:w,b:[0,0,0]};}
function shardUnit(){return Math.max(6,Math.round(7*goldLf()));}
function shardPrice(i){var u=shardUnit(),p=i===0?5*u:i===1?Math.round(u*CONV[0]*1.2):Math.round(u*CONV[0]*CONV[1]*1.3);return Math.max(1,Math.round(p*(1-(cB().shop||0)/100)));}
function buyShard(i){shardSync();var d=SHSTOCK[i];if(!d)return;if(lvl()<d.lv){toast('Unlocks at level '+d.lv);return;}if(state.shardShop.b[i]>=d.max){toast('Sold out until Monday');return;}var p=shardPrice(i);if(state.gold<p){toast('Not enough gold');return;}
  state.gold-=p;state.shardShop.b[i]++;state[TIERK[i]]+=d.n;toast('+'+d.n+' '+TIERN[i].toLowerCase());commit();}
function shardShopHtml(){shardSync();var mon=new Date(weekMon(today())+'T12:00:00');mon.setDate(mon.getDate()+7);var left=Math.max(1,Math.round((mon-new Date())/864e5));
  return '<div class="sech"><span class="cap">Forge shards</span><span class="cap">restocks Monday, in '+left+(left===1?' day':' days')+'</span></div><div class="stack">'+SHSTOCK.map(function(d,i){var rest=d.max-state.shardShop.b[i],p=shardPrice(i),out=rest<=0,lock=lvl()<d.lv;
    if(lock)return '<div class="card muted"><div class="row sp"><b>'+d.n+' '+(d.n===1?TIERN[i].toLowerCase().replace('shards','shard'):TIERN[i].toLowerCase())+'</b><span class="small num">Unlocks at level '+d.lv+'</span></div></div>';
    return '<div class="card"><div class="row sp"><b>'+d.n+' '+(d.n===1?TIERN[i].toLowerCase().replace('shards','shard'):TIERN[i].toLowerCase())+'</b><span class="small muted num">'+(out?'sold out':rest+' left this week')+'</span></div><div class="row" style="margin-top:8px"><button class="btn sm'+(out||state.gold<p?' ghost':' pri')+'" data-act="buy-shard" data-id="'+i+'"'+(out||state.gold<p?' disabled':'')+'>Buy for '+p+' gold</button></div></div>';}).join('')+'</div>';}
function buyGear(id){shopSync();var it=shopStock().filter(function(x){return x.id===id;})[0];if(!it||state.shop.sold.indexOf(id)>=0)return;var p=shopPrice(it);
  if(state.gold<p){toast('Not enough gold');return;}if(state.inventory.length>=MAXBAG){toast('Storage is full. Sell something first.');return;}
  state.gold-=p;state.shop.sold.push(id);bagAdd(it);toast('Bought '+it.name);commit();}
function buyPot(k){var P=POTS[k];if(!P)return;if(state.potions[k]>=POTMAX){toast('You can carry '+POTMAX);return;}if(state.gold<potPrice(k)){toast('Not enough gold');return;}
  state.gold-=potPrice(k);state.potions[k]++;toast('Bought '+P.name);commit();}
function monthChest(ym){var w=perfWeeks(ym),opened=!!(state.mchests&&state.mchests[ym]);return {ym:ym,weeks:Math.min(w,3),opened:opened,eligible:w>=3&&!opened,reason:opened?'Opened':w>=3?'Ready to open!':'Earn 3 perfect weeks ('+w+'/3). A perfect week has 5 perfect days.'};}
function prevMonth(ym){var y=+ym.slice(0,4),m=+ym.slice(5,7)-1;if(m<1){m=12;y--;}return y+'-'+pad(m);}
function monthName(ym){return ['January','February','March','April','May','June','July','August','September','October','November','December'][+ym.slice(5,7)-1]+' '+ym.slice(0,4);}
function openMonthChest(ym){var st=monthChest(ym);if(!st.eligible)return;
  var items=rollSet(4,false,LOOT.MONTHLY_MODS,true),gold=chestGold('month');state.mchests=state.mchests||{};state.mchests[ym]={opened:true,t:Date.now()};state.chestsOpened++;state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:items.map(itemId),title:'Monthly chest',note:'+'+gold+' gold'};commit();}
function openWeekChest(wk){var st=FEAT.chestStatus(state,wk,today());if(!st.eligible)return;
  var items=rollSet(3,true),gold=chestGold('week');state=FEAT.openChestMark(state,wk,Date.now());state.chestsOpened++;state.gold+=gold;
  items.forEach(function(it){bagAdd(it);});ui.modal={type:'loot',ids:items.map(itemId),title:'Weekly chest',note:'+'+gold+' gold'};commit();}

/* ---------- item html ---------- */
function sideHtml(it,cur){function v(k,x){x=x||0;return k==='spd'?spdP(x):(k==='crit'||k==='luck')?(Math.round(x*10)/10)+'%':fmtN(Math.round(x));}
  var rows=SK.filter(function(k){return (it.stats[k]||0)||(cur&&(cur.stats[k]||0));}).map(function(k){var a=cur?(cur.stats[k]||0):0,n=it.stats[k]||0,d=n-a,cl=d>0?'up':(d<0?'dn':'');
    return '<tr><td>'+SKL[k]+'</td><td class="num">'+(cur?v(k,a):'-')+'</td><td class="num"><b>'+v(k,n)+'</b></td><td class="num '+cl+'">'+(d===0?'=':(d>0?'▲ ':'▼ ')+v(k,Math.abs(d)))+'</td></tr>';}).join('');
  var pc=function(x){return x?'<span style="color:'+rc(x.rarity)+'">'+esc(x.name)+'</span>':'<span class="muted">Empty slot</span>';};
  return '<table class="cmpt"><thead><tr><th></th><th>Equipped</th><th>New</th><th>Change</th></tr><tr class="nm"><td></td><td>'+pc(cur)+'</td><td>'+pc(it)+'</td><td></td></tr></thead><tbody>'+rows+'</tbody></table>';}
function gearRow(slot,cards){var eq=state.equipped[slot],h='';if(eq)h='<div class="gr-i gr-eq"><div class="cap gr-t">Equipped</div>'+itemHtml(eq,{})+'</div>';
  return '<div class="gr" role="group" aria-label="Compare gear">'+h+cards.map(function(c,k){return '<div class="gr-i"><div class="cap gr-t">Option '+(k+1)+' of '+cards.length+'</div>'+c+'</div>';}).join('')+'</div>';}
function itemHtml(ref,opt){opt=opt||{};var L=lvl(),it=resolveItem(ref,L);if(!it)return '';
  var st=SK.filter(function(k){return it.stats[k];}).map(function(k){return '<span>'+SKL[k]+' <b>'+fmtS(k,it.stats[k]).replace('+','')+'</b></span>';}).join('');
  var cur=opt.vs?resolveItem(state.equipped[slotOf(ref)],L):null,cmp='';
  if(opt.side)cmp=sideHtml(it,cur);else
  if(opt.vs){var base=cur?cur.stats:{};cmp='<div class="stt">'+SK.filter(function(k){return (it.stats[k]||0)!==(base[k]||0);}).map(function(k){var d=(it.stats[k]||0)-(base[k]||0);return '<span class="'+(d>0?'up':'dn')+'">'+SKL[k]+' '+(d>0?'▲':'▼')+' '+(k==='spd'?spdP(Math.abs(d)):Math.abs(Math.round(d*10)/10))+'</span>';}).join('')+(cur?'':'<span class="muted">Empty slot</span>')+'</div>';}
  var perks=it.perks.map(function(p){return '<div class="perk"><b>'+esc(p.name)+'</b> '+fmtP(p.stat,p.value)+' · '+esc(p.desc)+'</div>';}).join('');
  var leg=(it.rarity==='legendary'||it.rarity==='mythic')?' leg':'';
  return '<div class="item'+leg+'" style="--rc:'+rc(it.rarity)+'"><div class="row sp"><span class="rar">'+rlabel(it.rarity)+' · '+SLOTNAME[it.slot]+'</span><span class="small muted num">'+'ilvl '+it.ilvl+'</span></div>'+
    '<div class="iname">'+(typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it,'spr-n'):GEARICON.svg(it,'gi-n'))+'<span>'+esc(it.name)+'</span></div><div class="stt">'+st+'</div>'+cmp+perks+(it.flavour?'<div class="perk"><i>“'+esc(it.flavour)+'”</i></div>':'')+(opt.actions||'')+'</div>';}

/* ---------- boss ---------- */
function winFor(i){var h=fightHero(),k=JSON.stringify([h.level,h.stats,h.skillLevels,h.healPct,i]);if(!winCache[k]){winCache={};}return winCache[k]||(winCache[k]=BOSS.winChance(h,i));}
function fightBoss(i){var preL=lvl(),b=BOSS.BOSSES[i],hero=fightHero(),useH=state.potions.heal>0&&!ui.noHeal,useP=state.potions.power>0&&!ui.noPower,res=BOSS.fight(hero,i,null,{heal:useH,power:useP}),first=state.bossesDefeated.indexOf(i)<0,rew=null,chest=null;
  var paid=state.bossPaid.indexOf(i)>=0;petFought(hero,res);
  if(res.win&&first&&paid)state.bossesDefeated.push(i);
  if(res.win&&first&&!paid){rew=b.reward;state.bossesDefeated.push(i);if(i<9)state.trophies.push({boss:i,date:today(),level:lvl(),rounds:res.rounds});award(b.weakness,rew.xp,'Defeated '+b.name);state.gold+=rew.gold;
    var m=MYTHIC.forBoss(i);chest={id:'bc'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36),boss:i,kind:bossChestKind(b),m:m?{mythic:m.id,il:MYTHIC.dropLevel(i)}:null};state.bossChests.push(chest);}
  if(useP)state.potions.power--;if(res.usedHeal)state.potions.heal--;
  var modal={type:'fight',lv:preL,i:i,res:res,first:first&&!paid,rew:rew,chest:chest},ar=$('#arena');
  if(window.BATTLE&&ar&&res.frames&&res.frames.length){state.updatedAt=Date.now();save();ui.fighting=true;
    var inst=BATTLE.play(ar,res.frames,{win:res.win,bossName:b.name,petName:hero.pet?hero.pet.name:'',onDone:function(){ui.fighting=false;try{if(inst)inst.destroy();}catch(e){}ui.modal=modal;commit();}});return;}
  ui.modal=modal;commit();}

