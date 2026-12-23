/* Life Questlog: Quests page, forms, dungeon, projects, More menu, adventure log, journal. Part 4 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- plan ---------- */
function evMenuHtml(e){if(ui.evMenu!==e.id)return '';
  if(e.src==='google'&&ui.evConfirm!==e.id)return '<div class="row" style="padding:6px 2px"><span class="small muted">From Google Calendar: change it there.</span><button class="btn sm dng" data-act="ev-ask-del" data-id="'+e.id+'">Remove</button></div>';
  if(ui.evConfirm===e.id)return '<div class="row" style="padding:6px 2px"><span class="small muted">Delete this event?</span><button class="btn sm dng" data-act="ev-del" data-id="'+e.id+'">Delete</button><button class="btn sm" data-act="ev-keep">Keep</button></div>';
  return '<div class="row" style="padding:6px 2px"><button class="btn sm" data-act="ev-edit" data-id="'+e.id+'">Edit</button><button class="btn sm dng" data-act="ev-ask-del" data-id="'+e.id+'">Delete</button></div>';}
function tRange(e){return e.time?e.time+(e.mins?'–'+hm(e.time,e.mins):''):'';}
/* e.gc: a cached Google Calendar event (read-only, not in the save). Ticking it done copies it into the save as
   src:'google' (app-gcal.js), so it then counts like any event under the same daily limits. */
function evCard(e,showDate){var g=e.src==='google',act=e.gc?'gc-tick':'ev-toggle';return '<div class="stack"><article class="q ev'+(e.done?' done':'')+(g?' gev':'')+'"><button class="check" data-act="'+act+'" data-id="'+esc(e.id)+'" aria-pressed="'+e.done+'"'+(e.date>today()&&!e.done?' aria-disabled="true"':'')+' aria-label="Mark done: '+esc(e.title)+'">'+ic('check')+'</button>'+
   '<div><div class="qt">'+esc(e.title)+'</div><div class="qm"><span>'+(g?gcalTag():'')+'Event'+(e.mins?' · '+durTxt(e.mins):'')+'</span>'+(showDate?'<span>'+dayLabel(e.date)+'</span>':'')+timeChip(tRange(e))+'</div>'+(e.loc?'<div class="qm"><span class="gloc">'+esc(e.loc)+'</span></div>':'')+'<div class="qm"><span>'+shTag(e)+'</span></div>'+timerHtml('e',e)+'</div>'+
   (e.gc?'<span></span>':'<button class="more" data-act="ev-menu" data-id="'+e.id+'" aria-label="Event options">⋯</button>')+'</article>'+(e.gc?'':evMenuHtml(e))+'</div>';}
function miniRec(q){var d=isDone(q);return '<article class="q mini'+(d?' done':'')+'"><button class="check"'+(lockOn(q)?' aria-disabled="true"':'')+' data-act="toggle" data-id="'+q.id+'" aria-pressed="'+d+'" aria-label="Mark done: '+esc(q.title)+'">'+ic('check')+'</button><div><div class="qt">'+esc(q.title)+'</div><div class="qm"><span>+'+fxs(tickXp(q))+' XP</span>'+lockChip(q)+'</div></div><span></span></article>';}
function goalBlock(kind,title,current,full){var l=state.quests.filter(function(q){return q.kind===kind;});
  if(!l.length)return '<div class="sech"><span class="cap">'+title+'</span></div><p class="small muted">No '+kind+' goals yet. <button class="linkb" data-act="new" data-kind="'+kind+'">Add one</button></p>';
  return '<div class="sech"><span class="cap">'+title+'</span>'+(current?'<span class="cap">'+l.filter(isDone).length+'/'+l.length+' done</span>':'<span class="cap">repeats</span>')+'</div>'+
   (current?'<div class="stack">'+l.map(full?recCard:miniRec).join('')+'</div>':'<ul class="plainl">'+l.map(function(q){return '<li>'+esc(q.title)+'</li>';}).join('')+'</ul>');}
function evList(d){var l=evsOn(d);return '<div class="sech"><span class="cap">'+dayLabel(d,true)+'</span><button class="btn sm" data-act="ev-new" data-date="'+d+'">+ Event</button></div>'+(l.length?'<div class="stack">'+l.map(function(e){return evCard(e);}).join('')+'</div>':'<p class="small muted">No events on this day.</p>');}
function navRow(label,act,step){return '<div class="row sp"><button class="btn sm" data-act="'+act+'" data-id="-'+step+'" aria-label="Previous">‹</button><span class="cap">'+label+'</span><button class="btn sm" data-act="'+act+'" data-id="'+step+'" aria-label="Next">›</button></div>';}
function segQuests(){
  if(ui.qtab==='log')return state.log.length?'<ul>'+state.log.slice(0,40).map(function(e){return '<li class="row sp" style="padding:10px 0;border-bottom:1px solid var(--line)"><span style="min-width:0;overflow-wrap:anywhere">'+esc(e.text)+'<br><span class="small muted">'+new Date(e.t).toLocaleString(undefined,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+statName(e.stat)+'</span></span><b class="num '+(e.amount>=0?'up':'dn')+'">'+(e.amount>=0?'+':'-')+fmtN(Math.abs(e.amount)*(e.m||1))+'</b></li>';}).join('')+'</ul>':'<div class="empty"><p>Nothing yet. Tick a goal to earn XP.</p></div>';
  var kind=ui.qtab,all=state.quests.filter(function(q){return q.kind===kind;}),act=all.filter(function(q){return !q.done;}),dn=all.filter(function(q){return q.done;}),open=!!(ui.open&&ui.open.qdone);
  return (act.length?'<div class="qcs">'+act.map(questCard).join('')+'</div>':ui.form?'':'<div class="empty"><p>'+(kind==='main'?'A main quest is one big goal with steps, like a promotion or a course.':'A side quest is a one-off task.')+'</p><button class="btn pri" data-act="new" data-kind="'+kind+'">'+(kind==='main'?'Add a main quest':'Add a side quest')+'</button></div>')+
   (dn.length?foldRow('qdone',ic('check'),dn.length+' completed','',open)+(open?'<ul class="card qdl">'+dn.map(function(q){return '<li><span class="fr-t"><span>'+esc(q.title)+'</span><span class="small muted num">+'+fxs(q.awarded)+' XP</span></span><button class="linkb" data-act="reopen" data-id="'+q.id+'">Reopen</button><button class="linkb qc-del" data-act="del" data-id="'+q.id+'">Delete</button></li>';}).join('')+'</ul>':''):'');}
/* one quiet row that folds something open below it (finished quests, key and trophies, beaten bosses, backups) */
function foldRow(id,icon,title,sub,open){return '<button class="foldr" data-act="fold" data-id="'+id+'" aria-expanded="'+open+'">'+(icon?'<span class="fr-ic">'+icon+'</span>':'')+'<span class="fr-t"><b>'+title+'</b>'+(sub?'<span class="small muted">'+sub+'</span>':'')+'</span><span class="fr-ch">'+ic('chev')+'</span></button>';}
function eventForm(){var f=ui.evForm,e=f.id?state.events.filter(function(x){return x.id===f.id;})[0]:null;
  return '<form class="card" data-form="event" style="margin-bottom:12px"><label class="f"><span class="cap">Event title</span><input type="text" id="e-title" name="title" maxlength="80" autocomplete="off" placeholder="Dentist appointment" value="'+(e?esc(e.title):'')+'"></label>'+
   '<div class="grid2" style="margin:12px 0"><label class="f"><span class="cap">Date</span><input type="date" name="date" required value="'+esc(f.date)+'"></label><label class="f"><span class="cap">Time (optional)</span><input type="time" name="time" value="'+(e?esc(e.time):'')+'"></label></div><label class="f" style="margin:0 0 12px"><span class="cap">Ends at (optional, sets the shards)</span><input type="time" name="end" value="'+(e&&e.time&&e.mins?hm(e.time,e.mins):'')+'"></label><label class="f" style="margin:0 0 12px"><span class="cap">Timer (optional, minutes)</span><input type="number" name="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="e.g. 17" value="'+(e&&e.tmin?e.tmin:'')+'"></label>'+
   '<div class="row"><button class="btn pri" type="submit">'+(e?'Save':'Add event')+'</button><button class="btn" type="button" data-act="ev-cancel">Cancel</button></div>'+(e?'':gcalFormHint())+'</form>';}
function planView(){var ideas=SUGGEST.suggest(state,Date.now(),6).length,qt=ui.qtab||'main',pj=qt==='projects',
    has=pj?!ui.projId&&!ui.pjNew:(qt==='main'||qt==='side')&&!ui.form&&state.quests.some(function(q){return q.kind===qt&&!q.done;}); /* an empty list has its own big button */
  var head='<div class="row sp phead qhd"><h2 class="disp">Quests</h2><span class="row"><button class="idea" data-act="go" data-id="suggest" aria-label="Ideas: '+ideas+' quest suggestions">'+ic('bulb')+'Ideas'+(ideas?' <b>'+ideas+'</b>':'')+'</button>'+
   (has?'<button class="btn pri sm qadd" data-act="'+(pj?'pj-new':'new')+'"'+(pj?' aria-label="New project"':' data-kind="'+qt+'"')+'>'+ic('plus')+(pj?'New':'Quest')+'</button>':'')+'</span></div>'+
   '<div class="seg" role="group" aria-label="Quest sections">'+[['main','Main'],['side','Side'],['projects','Projects'],['log','Log']].map(function(g){return '<button class="sg" data-act="qtab" data-id="'+g[0]+'" aria-pressed="'+(qt===g[0])+'">'+g[1]+'</button>';}).join('')+'</div>';
  return head+(ui.form?formHtml():'')+(pj?projectsView():segQuests());}

function selO(l,v){return l.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?' selected':'')+'>'+o[1]+'</option>';}).join('');}
function daysPick(q,kind){var cur=q&&Array.isArray(q.days)?q.days:[];return '<div class="f" id="days-wrap" style="margin-bottom:12px"'+(kind==='daily'?'':' hidden')+'><span class="cap">Repeat on (none = every day)</span><div class="chips" style="flex-wrap:wrap" role="group" aria-label="Days">'+DAYORD.map(function(i){return '<label class="skillpick"><input type="checkbox" name="days" value="'+i+'"'+(cur.indexOf(i)>=0?' checked':'')+'><span>'+DAYN[i]+'</span></label>';}).join('')+'</div></div>';}
function skillPick(q){var cur=q?qStats(q):['mind'];return '<div class="f" style="margin-bottom:12px"><span class="cap">Skills (pick one or more)</span><div class="chips" style="flex-wrap:wrap" role="group" aria-label="Skills">'+STATS.map(function(t){return '<label class="skillpick"><input type="checkbox" name="stats" value="'+t[0]+'"'+(cur.indexOf(t[0])>=0?' checked':'')+'><span>'+t[1]+'</span></label>';}).join('')+'</div></div>';}
function reqHtml(q,kind){var all=((q&&q.lock&&LOCKN[q.kind])?[{t:'perfect'}]:[]).concat((q&&q.req)||[]),i,h='',hab=state.quests.filter(function(x){return CAD[x.kind]&&(!q||x.id!==q.id);}).map(function(x){return [x.id,x.title+' ('+x.kind+')'];}),
    oth=state.quests.filter(function(x){return !q||x.id!==q.id;}).map(function(x){return [x.id,x.title+' ('+x.kind+')'];});
  function dv(ts){if(!ts)return '';var d=new Date(ts-new Date(ts).getTimezoneOffset()*60000);return d.toISOString().slice(0,16);}
  for(i=0;i<3;i++){var r=all[i]||{t:'none'};
    h+='<div class="req" data-i="'+i+'"><select name="rt'+i+'" data-req="'+i+'" aria-label="Requirement '+(i+1)+'">'+selO(REQT,r.t)+'</select>'+
     '<div class="rp small muted" data-t="perfect" hidden></div>'+
     '<div class="rp" data-t="count" hidden><select name="ra'+i+'" aria-label="Which habit">'+selO([['any','Any daily habit']].concat(hab),r.a||'any')+'</select><input type="number" name="rn'+i+'" min="1" max="999" value="'+(r.n||3)+'" aria-label="How many times"></div>'+
     '<div class="rp" data-t="after" hidden><select name="rq'+i+'" aria-label="Which quest">'+selO(oth,r.id)+'</select></div>'+
     '<div class="rp" data-t="date" hidden><input type="datetime-local" name="rd'+i+'" value="'+dv(r.ts)+'" aria-label="Not before"></div>'+
     '<div class="rp" data-t="streak" hidden><select name="rh'+i+'" aria-label="Which habit">'+selO(hab,r.id)+'</select><input type="number" name="rk'+i+'" min="1" max="999" value="'+(r.t==='streak'?r.n:7)+'" aria-label="Streak length"></div></div>';}
  return '<div class="f" id="req-wrap"><span class="cap">Hard lock</span><p class="small muted" style="margin:2px 0 8px">It cannot be ticked or claimed until every requirement you pick is met. Up to 3.</p>'+h+'</div>';}
function reqVis(f,kind){var i,t;for(i=0;i<3;i++){var sel=f.elements['rt'+i];if(!sel)continue;t=sel.value;[].slice.call(f.querySelectorAll('.req[data-i="'+i+'"] .rp')).forEach(function(p){p.hidden=p.dataset.t!==t;if(p.dataset.t==='perfect')p.textContent=LOCKN[kind]?'Locked until '+LOCKN[kind][0]+' '+LOCKN[kind][1]+' '+PTXT[kind]+'.':'Only works for weekly, monthly and yearly goals.';});}}
function readReq(f,kind){var out={lock:false,req:[]},i,t,v=function(n){return f.elements[n]?f.elements[n].value:'';};
  for(i=0;i<3;i++){t=v('rt'+i);
    if(t==='perfect'){if(LOCKN[kind])out.lock=true;}
    else if(t==='count')out.req.push({t:'count',a:v('ra'+i)||'any',n:Math.max(1,Math.min(999,+v('rn'+i)||1))});
    else if(t==='after'&&v('rq'+i))out.req.push({t:'after',id:v('rq'+i)});
    else if(t==='date'&&v('rd'+i)){var ts=new Date(v('rd'+i)).getTime();if(ts)out.req.push({t:'date',ts:ts});}
    else if(t==='streak'&&v('rh'+i))out.req.push({t:'streak',id:v('rh'+i),n:Math.max(1,Math.min(999,+v('rk'+i)||1))});}
  return out;}
function kNoun(k){return k==='daily'?'habit':CAD[k]?'goal':'quest';}
function capF(x){return x.charAt(0).toUpperCase()+x.slice(1);}
function formHtml(){var q=ui.editId?byId(ui.editId):null,kind=q?q.kind:(ui.formKind||'daily');
  return '<form class="card" data-form="quest" style="margin-bottom:12px"><label class="f"><span class="cap" id="f-ncap">'+capF(kNoun(kind))+' name</span><input type="text" id="f-title" name="title" maxlength="80" autocomplete="off" placeholder="Read 10 pages" value="'+(q?esc(q.title):'')+'"></label>'+
   '<label class="f" id="anc-wrap" style="margin-top:12px"'+(CAD[kind]?'':' hidden')+'><span class="cap">Anchor (optional)</span><input type="text" name="anchor" maxlength="60" autocomplete="off" placeholder="After morning coffee" value="'+(q?esc(q.anchor||''):'')+'"><span class="small muted">Tie it to something you already do. It shows as: After morning coffee → '+(q?esc(q.title):'Read 10 pages')+'</span></label>'+
   '<div class="grid2" style="margin:12px 0"><label class="f"><span class="cap">Type</span><select name="kind" id="f-kind"'+(q?' disabled':'')+'>'+selO(KINDS,kind)+'</select></label><label class="f"><span class="cap">Effort</span><select name="effort" id="f-effort">'+selO(EFFORT,q?q.effort:1)+'</select></label><label class="f" id="due-wrap"'+(CAD[kind]?' hidden':'')+'><span class="cap">Deadline</span><input type="date" name="due" value="'+(q?esc(q.due||''):'')+'"></label><label class="f" id="time-wrap"'+(kind==='daily'?'':' hidden')+'><span class="cap">Time (optional)</span><input type="time" name="time" value="'+(q?esc(q.time||''):'')+'"></label></div>'+daysPick(q,kind)+'<details class="fmore" id="f-more"'+(q&&(q.tmin||q.lock||(q.req&&q.req.length))?' open':'')+'><summary>More options: timer and hard lock</summary><label class="f" style="margin:4px 0 12px"><span class="cap">Timer (optional, minutes)</span><input type="number" name="tmin" inputmode="numeric" min="1" max="600" step="1" placeholder="e.g. 17" value="'+(q&&q.tmin?q.tmin:'')+'"></label>'+reqHtml(q,kind)+'</details>'+
   ''+skillPick(q)+'<p class="small muted" id="f-prev" style="margin-bottom:12px"></p><div class="row"><button class="btn pri" type="submit" id="f-sub">'+(q?'Save':'Add '+kNoun(kind))+'</button><button class="btn" type="button" data-act="cancel-form">Cancel</button></div></form>';}

function realmOrder(beyond){return BOSS.ORDER.filter(function(i){return !!BOSS.BOSSES[i].beyond===beyond;});}
function bDead(i){return state.bossesDefeated.indexOf(i)>=0;}
function bUnlocked(i){var b=BOSS.BOSSES[i];if(bDead(i))return true;var o=realmOrder(!!b.beyond),p=o.indexOf(i);if(b.beyond&&!state.doorOpen)return false;return p===0||(p>0&&bDead(o[p-1]));}
function bnum(i){return realmOrder(!!BOSS.BOSSES[i].beyond).indexOf(i)+1;}
function bkind(b){return b.tier==='minor'?'Minor':(b.beyond?'Beyond':'Boss');}
function bacc(i){var b=BOSS.BOSSES[i];return b.acc||BOSSART.ACC[b.art!=null?b.art:i%9];}
/* boss pictures: rendered from hero3d/bosses/ (node hero3d/dev/boss.mjs --final). small = the 190 px copy for lists and the tower */
function bfile(i){return 'bosses3d/'+(i>=9&&i<18?BOSS.BOSSES[i-9].id+'-echo':BOSS.BOSSES[i].id);}
function bart(i,small){return '<img class="bimg" src="'+bfile(i)+(small?'-s':'')+'.webp" alt="" width="'+(small?190:640)+'" height="'+(small?266:896)+'" decoding="async"'+(small?' loading="lazy"':'')+' draggable="false">';}
function towerAnim(){var bc=$('#beacon');if(!bc)return;var x=bc.dataset.x,y=bc.dataset.y;requestAnimationFrame(function(){requestAnimationFrame(function(){bc.style.transform='translate('+x+'px,'+y+'px)';});});}
/* the next boss to fight: the tower first, then the Echoes behind the door; -1 = nothing left, or the door is still shut */
function nextBoss(){var l=realmOrder(false).concat(state.doorOpen?realmOrder(true):[]).filter(function(i){return !bDead(i)&&bUnlocked(i);});return l.length?l[0]:-1;}
function winHtml(i){var w=winFor(i),h=BOSS.canFightHint(w);return '<span class="winc" style="--w:'+h.color+'"><b class="num">'+(Math.round(w*100)||'&lt;1')+'%</b> win chance</span>';}
function potChips(){var ks=Object.keys(POTS).filter(function(k){return state.potions[k]>0;});if(!ks.length)return '';
  return '<div class="pots" role="group" aria-label="Potions to bring">'+ks.map(function(k){var on=!(k==='heal'?ui.noHeal:ui.noPower);return '<button class="potc" data-act="lo-'+k+'" aria-pressed="'+on+'" aria-label="Bring '+POTS[k].name+', you have '+state.potions[k]+'">'+iaArt(k==='heal'?'potion-heal':'potion-power',{size:24},ic(POTS[k].ic))+'<span>'+POTS[k].name.split(' ')[0]+' \u00d7'+state.potions[k]+'</span>'+(on?ic('check'):'')+'</button>';}).join('')+'</div>';}
function fightLbl(b){return 'Fight '+esc(b.name.replace(/^The /,'').replace(/,.*$/,''));}
/* one tap from the tower: the arena opens and the fight starts by itself */
function fightGo(i){if(ui.fighting||ui.fightGo!=null||!bUnlocked(i))return;ui.arena=i;ui.fightGo=i;window.scrollTo(0,0);render();
  setTimeout(function(){var ok=ui.fightGo===i&&ui.arena===i&&ui.tab==='dungeon'&&!ui.sub&&!ui.modal;ui.fightGo=null;if(ok)fightBoss(i);},900);}
function dungeonView(){if(!unlocked('dungeon'))return lockedCard('dungeon');if(ui.arena!=null)return arenaView(ui.arena);
  var next=nextBoss(),done=Math.min(9,baseDone()),from=typeof state.lightShown==='number'?state.lightShown:done,b=next<0?null:BOSS.BOSSES[next],openDoor=done>=9&&!state.doorOpen;if(!ui.modal)state.lightShown=done; /* the light climbs once the result window is closed */
  var card=b?'<button class="dgn-b" data-act="enter" data-id="'+next+'" aria-label="About '+esc(b.name)+'"><span class="dgn-art">'+bart(next)+'</span><span class="dgn-t"><span class="dgn-k">'+(b.tier==='minor'?'Next fight':b.beyond?'Next Echo':'Next big boss')+' \u00b7 level '+b.recLevel+'</span><b class="dgn-n">'+esc(b.name)+'</b>'+winHtml(next)+'</span>'+ic('chev')+'</button>'+weakHtml(b)+firedHtml()+potChips()+
      '<button class="btn pri full dgn-go" data-act="fight-go" data-id="'+next+'">'+fightLbl(b)+'</button>':
    '<div class="dgn-t"><b class="dgn-n">'+(openDoor?'The key is whole':'Every boss is beaten')+'</b><span class="dgn-k">'+(openDoor?'Something waits beyond level 99.':'The tower is yours. Beaten bosses are up for a rematch below.')+'</span></div>'+(openDoor?'<button class="btn pri full dgn-go" data-act="door">Open the door</button>':'');
  var tw='<section class="towercard dgn" style="--acc:'+(b?bacc(next):'#f2b84b')+'"><div class="tower" id="tower">'+DUNGEON.tower({done:done,from:from,crop:230})+'</div><span class="dgn-f">Floor <b class="num">'+done+'</b> of 9</span>'+infoBtn('bchest')+'<div class="dgn-next">'+card+'</div></section>'+
    ((ui.info&&ui.info.bchest)?'<div class="card dgn-i"><p class="small">Your power is <b class="num">'+Math.round(BOSS.power(heroObj().stats))+'</b> at level '+lvl()+'. A loss costs nothing. The first win over a boss gives a chest, and the nine big ones each leave a piece of the key.</p><p class="small muted">'+esc(bchestInfo())+'</p></div>':'');
  return tw+bossChestRow()+keyRow()+beatenRow();}
/* unopened boss chests share one row: the first opens, the rest wait behind it */
function bossChestRow(){var l=state.bossChests,c=l[0];if(!c)return '';
  return '<div class="card dgn-c">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c.kind):'',{size:48,cls:'ia-bob'})+'<div class="dgn-ct"><b>'+(l.length>1?l.length+' boss chests':bcName(c.kind))+infoBtn('ch-b'+c.id)+'</b><span class="small muted">'+bcDesc(c)+'</span></div><button class="btn pri sm" data-act="open-bchest" data-id="'+c.id+'">Open</button></div>'+
   oddsBox('ch-b'+c.id,chestTier(c).mods,chestTier(c).n+(chestTier(c).n===1?' item.':' items.')+(c.m?' Plus the boss\'s mythic item.':''),'');}
function beatenRow(){var all=realmOrder(false).concat(state.doorOpen?realmOrder(true):[]),cl=all.filter(bDead),lk=all.length-cl.length-(nextBoss()<0?0:1),open=!!(ui.open&&ui.open.cleared);
  return (cl.length?foldRow('cleared',ic('trophy'),cl.length+' of '+all.length+' bosses beaten','',open)+(open?'<ul class="card bls">'+cl.slice().reverse().map(function(i){var b=BOSS.BOSSES[i];return '<li><button class="bl" data-act="enter" data-id="'+i+'" style="--acc:'+bacc(i)+'"><span class="bl-a">'+bart(i)+'</span><span class="fr-t"><b>'+esc(b.name)+'</b><span class="small muted">'+bkind(b)+' \u00b7 level '+b.recLevel+'</span></span><span class="small bl-r">Rematch</span></button></li>';}).join('')+'</ul>':''):'')+
   (lk>0?'<p class="small muted dgn-m">'+lk+' more '+(lk===1?'boss waits':'bosses wait')+' ahead. Each one stays hidden until the boss before it falls.</p>':'');}
function arenaView(i){var b=BOSS.BOSSES[i],acc=bacc(i),dead=bDead(i),go=ui.fightGo===i,m=MYTHIC.forBoss(i),rw=b.reward||{},P=BOSS.pressure(lvl(),b),line=function(t,d){return '<li><b>'+esc(t)+'</b> <span class="muted">'+esc(d)+'</span></li>';};
  return '<div class="row sp arh"><button class="btn sm" data-act="arena-back">\u2039 Tower</button><span class="small muted">'+bkind(b)+' '+bnum(i)+' of '+realmOrder(!!b.beyond).length+' \u00b7 level '+b.recLevel+'</span></div>'+
   '<div class="arena ar2'+(go?' go':'')+'" id="arena" style="--acc:'+acc+'"><canvas id="arena-bg" aria-hidden="true"></canvas><div class="a-fog"></div>'+
   '<div class="a-shadow"></div><div class="a-boss">'+bart(i)+'</div><div class="a-hero" style="'+heroVarsStyle()+'">'+heroSvg()+'</div>'+
   '<div class="a-name"><b>'+esc(b.name)+'</b><i>'+esc(b.title)+'</i></div>'+
   (go?'':'<div class="a-act"><button class="btn pri full fightbtn" data-act="fight" data-id="'+i+'">'+(dead?'Fight again':'Fight')+'</button></div>')+'</div>'+
   '<div class="card ar-i"><div class="row sp">'+winHtml(i)+(dead?'<b class="up small">Beaten</b>':'')+'</div>'+weakHtml(b)+firedHtml()+
   (P<1?'<div class="small ar-p"><b>Level pressure:</b> you are '+(b.recLevel-lvl())+' levels under this boss, so your attack, defence and health are cut to '+Math.round(P*100)+'%.</div>':'')+
   (potChips()||(unlocked('shop')?'<button class="linkb" data-act="go" data-id="shop">Get potions in the Shop</button>':''))+'</div>'+
   '<div class="card ar-i"><p>'+esc(b.lore)+'</p><ul class="ar-m">'+b.mechanics.map(function(x){return line(x.name,x.desc);}).join('')+(b.duo?line(b.duo.name,'Fights at its side and hits you every round. Strike it first.'):'')+(b.phases&&b.phases.length?line((b.phases.length+1)+' phases','It changes form as its health drops, and gets more dangerous.'):'')+'</ul>'+
   (dead?'':'<p class="small num">First win: <b>+'+fxs(rw.xp||0)+' XP, +'+(rw.gold||0)+' gold</b> and a '+bcName(bossChestKind(b)).toLowerCase()+(m?'. <span style="color:'+MYTHIC_COLOR+'">Drops mythic: '+esc(m.name)+'</span>':'')+'</p>')+'</div>';}
/* the window after a fight: what happened, what you won, one big button; the round-by-round log is folded away */
function fightResult(m){var b=BOSS.BOSSES[m.i],r=m.res,lf=(r.frames||[]).slice(-1)[0],left=lf&&lf.bossMax?Math.max(1,Math.round(lf.bossHp/lf.bossMax*100)):0,c=r.win&&m.chest&&state.bossChests.some(function(x){return x.id===m.chest.id;})?m.chest:null,tro=r.win&&m.first&&m.i<9;
  return '<div class="fres '+(r.win?'won':'lost')+'" style="--acc:'+bacc(m.i)+'"><div class="fres-a">'+(tro?trophyMedal(m.i,true,true):bart(m.i))+'</div><h2 class="disp">'+(r.win?'Victory':'Defeat')+'</h2><p class="fres-s">'+(r.win?esc(b.name)+' is beaten in '+r.rounds+' rounds':esc(b.name)+(left?' had '+left+'% health left':' won this one'))+'</p>'+
   (r.win?(m.first?'<div class="fres-r num"><b>+'+fxs(m.rew.xp,m.lv)+' XP</b><b class="g">+'+m.rew.gold+' gold</b></div>'+(tro?'<p class="small fres-t">New trophy: '+esc(TROPHY[m.i].name)+'</p>':''):'<p class="small muted">A rematch gives no new rewards.</p>')+
     (c?'<button class="btn pri full fres-go" data-act="open-bchest" data-id="'+c.id+'">'+iaArt(typeof ITEMART!=='undefined'?ITEMART.chestKind('',c.kind):'',{size:36,cls:'ia-bob'})+'Open '+bcName(c.kind).toLowerCase()+'</button>':'')+
     '<div class="fres-q">'+(m.first?'<button class="linkb" data-act="share" data-id="boss" data-arg="'+m.i+'">Share this win</button>':'')+'<button class="'+(c?'linkb':'btn pri full fres-go')+'" data-act="close">'+(c?'Later':'Back to the tower')+'</button></div>':
    bossTip(m.i)+'<button class="btn full" data-act="close">Close</button>')+
   '<details class="fres-l"><summary>Fight log</summary><div class="small">'+r.log.map(function(l){return '<p>'+esc(l)+'</p>';}).join('')+'</div></details></div>';}

/* ---------- Hero tab: the 3D hero as the trophy with the six gear slots beside him, one line of stats, then Storage as a loot grid.
   A tapped item and "all stats" open as bottom sheets: ui.modal {type:'item',id:<item id or e:slot>} and {type:'hstats'} ---------- */
var STN={atk:'Attack',spd:'Speed',def:'Defence',hp:'Health',crit:'Crit',luck:'Luck'};
function statV(k,v){v=v||0;return k==='spd'?spdP(v):(k==='crit'||k==='luck')?(Math.round(v*10)/10)+'%':fmtN(v);}
function gearPower(){var L=lvl();return Math.round(SLOTS.reduce(function(a,sl){return a+LOOT.itemScore(resolveItem(state.equipped[sl],L));},0));}
/* the best stored item of every slot that beats what is worn there: what "Equip upgrades" puts on */
function bestUps(){return SLOTS.map(function(sl){return betterFor(sl)[0];}).filter(Boolean);}
function gearPic(it){return typeof SPRITE!=='undefined'&&SPRITE.forItem(it)?SPRITE.img(it,'spr-s'):GEARICON.svg(it,'gi-s');}
/* the one stat an item is best at, for the line under its tile */
function mainStat(it){var W={atk:.1,def:.12,hp:.015,spd:100,crit:2,luck:1.5},k=SK.slice().sort(function(a,b){return (it.stats[b]||0)*W[b]-(it.stats[a]||0)*W[a];})[0],v=it.stats[k]||0;
  return '<b class="num">'+(k==='spd'?Math.round(v*100)+'%':k==='crit'||k==='luck'?Math.round(v)+'%':fmtN(v))+'</b> '+SKL[k];}
function gearSlot(g,sl){var it=g[sl];return '<button class="pd-c gt'+(it?'':' none')+'" data-act="eqsel" data-id="'+sl+'"'+(it?' style="--rc:'+rc(it.rarity)+'"':'')+' aria-label="'+SLOTNAME[sl]+': '+(it?esc(it.name)+', '+rlabel(it.rarity)+', level '+(it.ilvl||'?'):'empty')+'">'+(it?gearPic(it)+'<span class="gt-l num">'+(it.ilvl||'')+'</span>':pdIcon(SLOTIC[sl]))+'</button>';}
function heroView(){var L=lvl(),g=gearMap(),st=heroStats(),pr=BOSS.progress(state.xp,lvlCap()),pet=typeof petObj==='function'?petObj():null,ups=bestUps(),pw=gearPower(),gain=0;
  if(ups.length){var was=state.equipped;state.equipped=Object.assign({},was);ups.forEach(function(r){state.equipped[slotOf(r)]=r;});gain=gearPower()-pw;state.equipped=was;}
  function side(l){return l.map(function(sl){return gearSlot(g,sl);}).join('');}
  return '<div class="stage3d hero3d hstage" data-bg="'+bgNow()+'" id="viewer3d" style="'+heroVarsStyle()+'"><div class="fb"><div class="fbh">'+heroSvg()+'</div></div><i class="hs-sh" aria-hidden="true"></i>'+
   '<div class="hs-top"><span class="hs-lv" style="--p:'+pr.pct+'%" role="img" aria-label="Level '+L+'"><b class="num">'+L+'</b></span><span class="hs-who"><b>'+esc(state.name)+'</b><span class="num">'+(pr.need?fxs(Math.max(0,pr.need-pr.into))+' XP to level '+(L+1):'Highest level')+'</span></span>'+
    '<span class="hs-gold num" aria-label="'+state.gold+' gold"><i class="coin"></i>'+fmtN(state.gold)+'</span></div>'+
   '<div class="hs-g hs-l">'+side(['weapon','chest','trinket'])+'</div><div class="hs-g hs-r">'+side(['helm','legs','boots'])+'</div>'+
   (pet?'<button class="hs-chip hs-pet" data-act="pet-info" data-id="'+state.companion+'" aria-label="Companion: '+esc(pet.name)+', level '+petLv(state.companion)+'">'+ic('paw')+'Lv '+petLv(state.companion)+'</button>':'')+
   '<button class="hs-chip hs-look" data-act="look">'+pdIcon('M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c1-4 4-5 8-5M15 20l5-5M17.5 12.5l5 5')+'Look</button>'+
   '<div class="hs-pow"><b class="num">'+pw+'</b><span>Gear power</span></div>'+
   (unlocked('shop')?'<button class="hs-chip hshop" data-act="go" data-id="shop">'+pdIcon('M6 8h12l1 12H5zM9 8V6a3 3 0 016 0v2')+'Shop</button>':'')+'</div>'+
   '<button class="hs-line" data-act="hstats" aria-label="All stats and attributes">'+['atk','def','hp'].map(function(k){return '<span><b class="num">'+statV(k,st[k])+'</b>'+STN[k]+'</span>';}).join('')+'<i>'+ic('chev')+'</i></button>'+
   (ups.length?'<button class="btn pri full hs-eq" data-act="equip-ups">Equip '+ups.length+(ups.length===1?' upgrade':' upgrades')+(gain>0?' <small class="num">+'+gain+' power</small>':'')+'</button>':'')+
   storeCard(ups);}
/* Storage: the supplies line (shards, potions, the Forge) on top, then the loot grid */
function storeStrip(){var lk=!unlocked('forge'),on=!!(ui.info&&ui.info.forge),pots=state.potions||{};
  return '<div class="supp forge'+(lk?' lockmini':'')+'"><button class="supp-b" data-act="info" data-id="forge" aria-expanded="'+on+'" aria-label="Forge shards and potions"><span class="supp-l">'+
    [0,1,2].map(function(i){return '<span class="sup t'+i+'" title="'+TIERN[i]+'" aria-label="'+state[TIERK[i]]+' '+TIERN[i].toLowerCase()+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 7-7 13L5 9z"/><path d="M12 2l7 7H5z" fill="#fff" opacity=".35"/></svg><b class="num">'+state[TIERK[i]]+'</b></span>';}).join('')+
    ['heal','power'].map(function(k){return '<span class="sup" title="'+POTS[k].name+'" aria-label="'+(pots[k]||0)+' '+POTS[k].name.toLowerCase()+'">'+iaArt('potion-'+k,{size:24},pdIcon(POTS[k].ic))+'<b class="num">'+(pots[k]||0)+'</b></span>';}).join('')+'</span><span class="supp-t">'+(lk?ic('lock'):'')+'Forge</span><span class="trch'+(on?' up':'')+'" aria-hidden="true">\u25BE</span></button>'+
   (on?'<div class="supp-x">'+(lk?'<p>The Forge opens at level '+UNLOCK.forge[0]+'. Shards you earn until then are kept.</p>':
      '<div class="supp-c">'+[0,1].map(function(i){var ok=state[TIERK[i]]>=CONV[i];return '<button class="btn sm" data-act="convert" data-id="'+i+'"'+(ok?'':' disabled')+'>'+CONV[i]+' '+TIERN[i].split(' ')[0].toLowerCase()+' \u2192 1 '+TIERN[i+1].split(' ')[0].toLowerCase()+'</button>';}).join('')+'</div><p>Tap an item to upgrade it: +1 costs basic shards, +2 refined, +3 perfect.</p>')+
      '<p>Health potions and power elixirs are used by themselves in a boss fight.'+(unlocked('shop')?' <button class="linkb" data-act="go" data-id="shop">Buy more in the Shop</button>':'')+'</p></div>':'')+'</div>';}
function storeRow(r,up){var it=resolveItem(r,lvl()),id=itemId(r);if(!it)return '';
  return '<div class="srow" style="--rc:'+rc(it.rarity)+'"><button class="srh" data-act="sopen" data-id="'+id+'" aria-label="'+esc(it.name)+', '+rlabel(it.rarity)+' '+SLOTNAME[it.slot].toLowerCase()+', level '+it.ilvl+(up?', better than what you wear':'')+'"><span class="sic gt">'+gearPic(it)+'<span class="gt-l num">'+it.ilvl+'</span>'+(r.fav?'<span class="gt-f" aria-hidden="true">\u2605</span>':'')+(up?'<span class="gt-u"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M5 11l7-7 7 7"/></svg></span>':'')+'</span><span class="sst">'+mainStat(it)+'</span></button></div>';}
function rarN(r){return r==='mythic'?9:LOOT.RARITIES.map(function(x){return x.id;}).indexOf(r);}
function lootSort(l,ups){var L=lvl(),m=l.map(function(r){var it=resolveItem(r,L);return {r:r,u:ups&&ups.indexOf(r)>=0?1:0,n:rarN(it.rarity),s:LOOT.itemScore(it)};});
  return m.sort(function(a,b){return b.u-a.u||b.n-a.n||b.s-a.s;}).map(function(x){return x.r;});}
function storeCard(ups){var jl=junkList(),n=state.inventory.length;
  return '<section class="store" id="bag-sec"><div class="sthd"><h2>Storage <span class="num">'+n+' of '+MAXBAG+'</span></h2>'+(jl.length?'<button class="linkb'+(ui.junk?' on':'')+'" data-act="sell-junk">'+(ui.junk?'Tap again: +'+fmtN(jl.reduce(function(a,r){return a+salvageValue(r);},0))+' gold':'Sell '+jl.length+' weak '+(jl.length===1?'item':'items'))+'</button>':'')+'</div>'+storeStrip()+
   (n?'<div class="srows">'+lootSort(state.inventory,ups).map(function(r){return storeRow(r,ups.indexOf(r)>=0);}).join('')+'</div>':'<p class="small muted st-no">Storage is empty. Chests and bosses fill it.</p>')+'</section>';}
/* ---------- the two bottom sheets ---------- */
function statCells(st,cur,all){var l=SK.filter(function(k){return all||(st[k]||0)||(cur&&cur[k]);});if(!all)l=l.filter(function(k){return st[k];}).concat(l.filter(function(k){return !st[k];})); /* what it has first, then what you would lose */
  return '<div class="is-st'+(l.length===4?' n4':'')+'">'+l.map(function(k){var d=cur?(st[k]||0)-(cur[k]||0):0;
  return '<div'+(st[k]?'':' class="z"')+'><b class="num">'+statV(k,st[k])+'</b><span>'+STN[k]+'</span>'+(cur?'<em class="num '+(d>0?'up':d<0?'dn':'')+'">'+(d?(d>0?'\u25B2 ':'\u25BC ')+statV(k,Math.abs(d)):'same')+'</em>':'')+'</div>';}).join('')+'</div>';}
function itemSheet(m){var L=lvl(),worn=m.id.indexOf('e:')===0,ref=upRef(m.id),sl=worn?m.id.slice(2):ref?slotOf(ref):null;if(!sl)return '';
  var it=ref?resolveItem(ref,L):null,cur=worn?null:resolveItem(state.equipped[sl],L),x='<button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button>',
    pool=worn?lootSort(state.inventory.filter(function(r){return slotOf(r)===sl;}),betterFor(sl).slice(0,1)):[],best=betterFor(sl)[0],
    swap=worn?'<h3>'+(it?'Swap for':'In Storage')+'</h3>'+(pool.length?'<div class="srows">'+pool.map(function(r){return storeRow(r,r===best);}).join('')+'</div>':'<p class="small muted">No '+(it?'other ':'')+(sl==='legs'||sl==='boots'?sl:SLOTNAME[sl].toLowerCase())+' in Storage.</p>'):'';
  if(!it)return '<div class="is-h"><span class="gt none">'+pdIcon(SLOTIC[sl])+'</span><div><h2>'+SLOTNAME[sl]+'</h2><p>Nothing equipped</p></div>'+x+'</div>'+swap;
  var d=Math.round(LOOT.itemScore(it)-(cur?LOOT.itemScore(cur):0));
  return '<div class="is-h" style="--rc:'+rc(it.rarity)+'"><span class="gt">'+gearPic(it)+'<span class="gt-l num">'+it.ilvl+'</span></span><div><h2>'+esc(it.name)+'</h2><p><b class="is-r">'+rlabel(it.rarity)+'</b> '+SLOTNAME[sl].toLowerCase()+(worn?', equipped':'')+'</p></div>'+x+'</div>'+
    statCells(it.stats,worn?null:cur?cur.stats:{})+
    (worn?'':'<p class="is-vs"><b class="num '+(d>0?'up':d<0?'dn':'')+'">'+(d>0?'+'+d+' power':d<0?'\u2212'+(-d)+' power':'Same power')+'</b> '+(cur?'compared with '+esc(cur.name):'in an empty slot')+'</p>')+
    '<div class="is-up">'+upHtml(ref,m.id)+'</div>'+
    ((it.perks||[]).length||it.flavour?'<div class="is-p">'+(it.perks||[]).map(function(p){return '<p><b>'+esc(p.name)+'</b> <span class="num">'+fmtP(p.stat,p.value)+'</span><small>'+esc(p.desc)+'</small></p>';}).join('')+(it.flavour?'<q>'+esc(it.flavour)+'</q>':'')+'</div>':'')+
    swap+
    (!worn&&(ref.mythic||ref.fav)?'<p class="is-n">'+(ref.mythic?'Mythic items cannot be sold.':'Favourites are never sold.')+'</p>':'')+
    '<div class="is-a">'+(worn?'<button class="btn" data-act="unequip" data-id="'+sl+'">Unequip</button>':'<button class="btn'+(d<0?'':' pri')+' eqb" data-act="equip" data-id="'+m.id+'">Equip</button>'+(ref.mythic||ref.fav?'':'<button class="btn" data-act="salvage" data-id="'+m.id+'">Sell <span class="num">+'+salvageValue(ref)+'</span><i class="coin"></i></button>'))+favBtn(ref,m.id)+'</div>';}
function statSheet(){return '<div class="is-h"><div><h2>'+esc(state.name)+'</h2><p>'+heroTitle()+', level '+lvl()+'</p></div><button class="is-x" data-act="close" aria-label="Close">'+pdIcon('M6 6l12 12M18 6L6 18',2.4)+'</button></div>'+statCells(heroStats(),null,true)+
   '<h3 class="hh2i">Attributes'+infoBtn('skills')+'</h3><div class="is-at">'+STATS.map(function(x){return '<div style="--c:var(--'+x[0]+')"><span>'+x[1]+(NW.sk.indexOf(x[0])>=0?newBadge('nw-in'):'')+'</span><span class="bar"><i style="width:'+skillPct(state.stats[x[0]]||0)+'%"></i></span><b class="num">'+skillLv(x[0])+'</b></div>';}).join('')+'</div>'+
   (ui.info&&ui.info.skills?skillInfo():'<p class="is-n">Your habits train these, and every level makes your hero a little stronger.</p>');}
var HERO_TITLES=['Novice','Early Riser','Deadline Dasher','Focus Keeper','Zone Breaker','Finisher','Kind Voice','Rested Warrior','Free Spirit','The Becoming']; /* one per boss defeated, 0 to 9 */
var TROPHY=[{name:'The Snooze Button, still ringing',q:'It never saw you coming.'},{name:'Procrastination Drake, a head of ash',q:'Dealt with. Today, not tomorrow.'},{name:'Doomscroll Hydra, one screen dark',q:'Every feed ends somewhere.'},{name:'Comfort Zone Golem, cracked stone',q:'You walked right out the door.'},{name:'Perfectionism Wraith, a good-enough mask',q:'Done beats perfect.'},{name:'Inner Critic, finally quiet',q:'Said something kind for once.'},{name:'Burnout Behemoth, resting at last',q:'Rest was part of the climb.'},{name:'Sunk-Cost Leviathan, anchor cut loose',q:'Letting go was the heaviest lift.'},{name:'Mediocrity, the Old Self',q:'Every version of you that kept going.'}];
function trophyMedal(i,got,big){var svg=BOSSART.draw(i).replace(/viewBox="[^"]*"/,'viewBox="45 5 210 210"').replace(/<svg /,'<svg width="100%" height="100%" ');
  return '<div class="tmedal'+(got?'':' lock')+(big?' big':'')+'" style="--acc:'+BOSSART.ACC[i]+'">'+(got?svg:'<span>?</span>')+'</div>';}
/* The key: one piece per boss. All nine open the door beyond level 99. */
function keySvg(){var n=baseDone(),full=n>=9,W=40,x0=12,i,parts='',
  sil='<circle cx="56" cy="60" r="27"/><circle cx="56" cy="32" r="19"/><circle cx="56" cy="88" r="19"/><circle cx="28" cy="60" r="19"/><circle cx="84" cy="60" r="19"/>'+
   '<rect x="96" y="42" width="12" height="36" rx="3"/><rect x="118" y="47" width="8" height="26" rx="2"/><rect x="84" y="54" width="272" height="12" rx="2"/>'+
   '<polygon points="168,60 188,40 208,60 188,80"/><polygon points="228,60 240,48 252,60 240,72"/>'+
   '<rect x="286" y="64" width="14" height="32" rx="2"/><rect x="308" y="64" width="14" height="20" rx="2"/><rect x="330" y="64" width="14" height="38" rx="2"/><polygon points="350,52 376,60 350,68"/>',
  holes='<circle cx="56" cy="60" r="13" fill="#000"/><circle cx="188" cy="60" r="6" fill="#000"/><circle cx="240" cy="60" r="3" fill="#000"/><circle cx="293" cy="86" r="3" fill="#000"/><circle cx="337" cy="90" r="3" fill="#000"/>',
  eng='<path d="M56 36v-6M56 84v6M32 60h-6M80 60h6M112 60h170M196 60h28M259 60h22" stroke="rgba(0,0,0,.32)" stroke-width="1.4" fill="none"/>';
  var defs='<defs><mask id="khole"><rect width="380" height="120" fill="#fff"/>'+holes+'</mask><linearGradient id="ksh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>';
  for(i=0;i<9;i++)defs+='<clipPath id="kc'+i+'"><rect x="'+(x0+i*W)+'" y="0" width="'+W+'" height="120"/></clipPath>';defs+='</defs>';
  for(i=0;i<9;i++){var got=state.bossesDefeated.indexOf(i)>=0;
    parts+='<g clip-path="url(#kc'+i+')"><g mask="url(#khole)"><g fill="'+(got?BOSSART.ACC[i]:'rgba(128,128,128,.22)')+'" stroke="'+(got?'rgba(255,255,255,.7)':'rgba(128,128,128,.55)')+'" stroke-width="1.5"'+(got?'':' stroke-dasharray="4 3"')+'>'+sil+'</g>'+(got?'<g fill="url(#ksh)">'+sil+'</g>'+eng:'')+'</g></g>';}
  if(full)parts+='<circle cx="56" cy="60" r="7" class="kgem"/><path d="M56 53l5 7-5 7-5-7z" fill="#fff" opacity=".85"/>';
  return '<svg viewBox="0 0 380 120" class="keysvg'+(full?' full':'')+'" role="img" aria-label="Key: '+n+' of 9 pieces">'+defs+parts+'</svg>';}
/* key and trophies are the same nine bosses, so they share one row */
function keyRow(){var n=baseDone(),open=!!(ui.open&&ui.open.trophies),cells=BOSS.BOSSES.slice(0,9).map(function(b,i){var got=state.trophies.some(function(t){return t.boss===i;});
  return '<button class="tcell" data-act="trophy" data-id="'+i+'"'+(got?'':' disabled')+' aria-label="'+(got?esc(b.name)+' trophy':'Locked trophy')+'">'+trophyMedal(i,got)+'<span class="small'+(got?'':' muted')+'">'+(got?esc(b.name.replace(/^The /,'').split(/[ ,]/).slice(0,2).join(' ')):'Locked')+'</span></button>';}).join('');
  return foldRow('trophies','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="4.5"/><path d="M11.3 11.3L20 20M16 16l3-3M13.5 13.5l2-2"/></svg>',n>=9?'The key is whole':'Key '+n+' of 9',n>=9?(state.doorOpen?'The door beyond level 99 is open':'Turn it in the lock above'):'One piece from every big boss',open)+
   (open?'<div class="card dgn-k9">'+keySvg()+'<p class="small muted">'+(state.doorOpen?'The door stands open. Something waits beyond level 99.':'All nine pieces open the door beyond level 99. Until then, XP stops there. The pieces add no stats.')+'</p>'+(state.doorOpen?'<button class="linkb" data-act="door">Step through</button>':'')+'<div class="tshelf">'+cells+'</div></div>':'');}
function heroTitle(){return HERO_TITLES[Math.min(9,baseDone())];}
function skillPct(xp){var L=BOSS.skillLevelFor(xp,lvlCap()),lo=0,hi=0,i;
  /* find xp range of the current skill level by scanning the main curve at half XP */
  var a=BOSS.cumXp(L)/2,b=BOSS.cumXp(Math.min(lvlCap(),L+1))/2;if(L>=lvlCap()||b<=a)return 100;return Math.max(0,Math.min(100,(xp-a)/(b-a)*100));}


/* ---------- projects ---------- */
var PJST={idea:'Idea',active:'Active',paused:'On hold',done:'Done'};
function pjById(id){return (state.projects||[]).filter(function(p){return p.id===id;})[0];}
function pjProg(p){var n=p.tasks.length,d=p.tasks.filter(function(t){return t.done;}).length;return {n:n,d:d,open:n-d,pct:n?Math.round(100*d/n):0};}
function pjDue(d,done){if(!d)return '';var over=!done&&d<today();return '<span'+(over?' class="late"':'')+'>'+(over?'Overdue \u00b7 ':'Due ')+dayLabel(d)+'</span>';}
function pjNext(p){var o=p.tasks.filter(function(t){return !t.done;});return o.filter(function(t){return t.st==='doing';})[0]||o[0]||null;}
function pjLog(p,txt){p.ups=(p.ups||[]).concat([{ts:Date.now(),st:'',txt:txt}]).slice(-40);}
function pjFinish(id){var p=pjById(id);if(!p||p.status==='done')return;var o=pjProg(p).open;if(o>0){toast(o+' open '+(o===1?'task':'tasks')+' left. Finish or remove '+(o===1?'it':'them')+' first');return;}
  p.status='done';p.doneAt=Date.now();p.awarded=potTake(p,unit({kind:'main',effort:p.effort}),true);p.goldAwarded=goldFor(p.awarded);state.gold+=p.goldAwarded;pjLog(p,'Project finished');
  award([p.stat],p.awarded,'Project complete: '+p.title);actAdd('quest','p'+p.id,p.title,p.awarded,p.stat);commit();}
function pjReopen(p,st){if(p.status!=='done')return;award([p.stat],-potBack(p,p.awarded),'Reopened: '+p.title);state.gold=Math.max(0,state.gold-(p.goldAwarded||0));p.goldAwarded=0;p.awarded=0;p.doneAt=0;actRemove('p'+p.id);p.status=st;pjLog(p,'Reopened as '+PJST[st]);commit();}
function projectsView(){var p=ui.projId?pjById(ui.projId):null;return p?pjDetail(p):pjList();}
function pjCard(p){var g=pjProg(p),nx=pjNext(p),lu=p.ups&&p.ups.length?p.ups[p.ups.length-1]:null;
  return '<button class="card pjc" data-act="pj-open" data-id="'+p.id+'"><div class="row sp"><b class="pjn">'+esc(p.title)+'</b><span class="stp s-'+(p.status==='active'?'doing':p.status==='paused'?'wait':'todo')+'">'+PJST[p.status]+'</span></div>'+
   '<div class="bar" style="margin:8px 0 6px"><i style="width:'+g.pct+'%"></i></div><div class="small muted num">'+(g.n?g.d+' of '+g.n+' tasks':'No tasks yet')+(p.due?' \u00b7 '+pjDue(p.due,p.status==='done'):'')+'</div>'+
   (p.status!=='done'&&nx?'<div class="small" style="margin-top:4px">Next: '+esc(nx.title)+'</div>':'')+(lu&&lu.txt&&p.status!=='done'?'<div class="small muted pjl">'+esc(lu.txt)+' \u00b7 '+fmtWhen(lu.ts)+'</div>':'')+'</button>';}
function pjList(){var l=state.projects,act=l.filter(function(p){return p.status!=='done';}),dn=l.filter(function(p){return p.status==='done';});
  var form='<form class="card" data-form="pjnew"><span class="cap">New project</span>'+
   '<label class="f"><span class="small muted">Name</span><input type="text" name="title" maxlength="80" required autocomplete="off" placeholder="e.g. Launch my channel" id="pj-title"></label>'+
   '<label class="f"><span class="small muted">What does done look like?</span><textarea name="goal" rows="3" maxlength="600" placeholder="The outcome you want and why it matters"></textarea></label>'+
   '<div class="row" style="gap:10px"><label class="f" style="flex:1"><span class="small muted">Due date (optional)</span><input type="date" name="due"></label>'+
   '<label class="f" style="flex:1"><span class="small muted">Trains skill</span><select name="stat">'+STATS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select></label></div>'+
   '<label class="f"><span class="small muted">Reward when finished</span><select name="effort">'+EFFORT.map(function(e){return '<option value="'+e[0]+'"'+(e[0]===3?' selected':'')+'>'+e[1]+'</option>';}).join('')+'</select></label>'+
   '<div class="row" style="gap:8px;margin-top:6px"><button class="btn pri" type="submit" style="flex:1">Create project</button><button class="btn ghost" type="button" data-act="pj-new">Cancel</button></div></form>';
  return (ui.tab==='plan'?'':backBar('Projects'))+(ui.pjNew?form:ui.tab==='plan'?'':'<button class="btn pri full" data-act="pj-new">+ New project</button>')+
   (act.length?'<div class="stack" style="margin-top:12px">'+act.map(pjCard).join('')+'</div>':(!ui.pjNew?'<div class="empty"><p>Projects are big goals with many parts. Add tasks, steps and status updates, and track them to the finish.</p></div>':''))+
   (dn.length?'<div class="sech" style="margin-top:20px"><span class="cap">Finished</span><button class="small linkb" data-act="pj-showdone">'+(ui.pjDone?'Hide':'Show '+dn.length)+'</button></div>'+(ui.pjDone?'<div class="stack">'+dn.map(pjCard).join('')+'</div>':''):'');}
function pjTask(p,t){var open=ui.pjOpen===t.id,n=(t.subs||[]).length,sd=(t.subs||[]).filter(function(u){return u.done;}).length,lu=t.ups&&t.ups.length?t.ups[t.ups.length-1]:null,
  subs=(t.subs||[]).map(function(u){return '<li class="sub tsub'+(u.done?' done':'')+'"><label><input type="checkbox" data-act="psub" data-pid="'+p.id+'" data-tid="'+t.id+'" data-sid="'+u.id+'"'+(u.done?' checked':'')+'><span>'+esc(u.title)+'</span></label><button class="x" data-act="psub-del" data-pid="'+p.id+'" data-tid="'+t.id+'" data-sid="'+u.id+'" aria-label="Remove step">\u00d7</button></li>';}).join('');
  return '<li class="todo'+(t.done?' done':'')+'"><button class="check" data-act="pj-tt" data-pid="'+p.id+'" data-tid="'+t.id+'" aria-pressed="'+t.done+'" aria-label="Mark done: '+esc(t.title)+'">'+ic('check')+'</button><div class="tt"><div class="qt">'+esc(t.title)+'</div>'+
   '<div class="qm">'+(t.st&&!t.done?stPill(t)+' ':'')+(t.due?pjDue(t.due,t.done)+' ':'')+(n?'<span class="stc2">'+sd+'/'+n+' steps</span>':'')+'</div>'+(lu&&lu.txt&&!t.done?'<div class="small muted stl">'+esc(lu.txt)+' <span>\u00b7 '+fmtWhen(lu.ts)+'</span></div>':'')+
   (subs?'<ul class="tsubs">'+subs+'</ul>':'')+(open?'<form class="row tsf" data-form="pjsub" data-pid="'+p.id+'" data-tid="'+t.id+'"><input type="text" name="sub" maxlength="80" autocomplete="off" placeholder="Add a step" aria-label="Add a step" id="pjsub-in"><button class="btn sm" type="submit">Add</button></form>':'')+'<div class="pja"><button class="linkb" data-act="status" data-pid="'+p.id+'" data-tid="'+t.id+'" data-id="">Update status</button><button class="linkb" data-act="pj-sub" data-pid="'+p.id+'" data-tid="'+t.id+'" aria-expanded="'+open+'">+ Step</button><button class="linkb" data-act="pj-td" data-pid="'+p.id+'" data-tid="'+t.id+'">Delete</button></div></div></li>';}
function pjDetail(p){var g=pjProg(p),done=p.status==='done',tasks=p.tasks.filter(function(t){return !t.done;}).concat(p.tasks.filter(function(t){return t.done;})),
  chips='<div class="chips">'+Object.keys(PJST).map(function(k){return '<button class="chip" data-act="pj-st" data-id="'+p.id+'" data-v="'+k+'" aria-pressed="'+(p.status===k)+'">'+PJST[k]+'</button>';}).join('')+'</div>',
  det=ui.pjDet?'<div class="pjd"><label class="f"><span class="small muted">Name</span><input type="text" data-pf="title" data-id="'+p.id+'" maxlength="80" value="'+esc(p.title)+'"></label>'+
   '<label class="f"><span class="small muted">What does done look like?</span><textarea data-pf="goal" data-id="'+p.id+'" rows="3" maxlength="600">'+esc(p.goal)+'</textarea></label>'+
   '<div class="row" style="gap:10px"><label class="f" style="flex:1"><span class="small muted">Due date</span><input type="date" data-pf="due" data-id="'+p.id+'" value="'+p.due+'"></label>'+
   '<label class="f" style="flex:1"><span class="small muted">Trains skill</span><select data-pf="stat" data-id="'+p.id+'"'+(done?' disabled':'')+'>'+STATS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===p.stat?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select></label></div>'+
   '<label class="f"><span class="small muted">Reward when finished</span><select data-pf="effort" data-id="'+p.id+'"'+(done?' disabled':'')+'>'+EFFORT.map(function(e){return '<option value="'+e[0]+'"'+(e[0]===p.effort?' selected':'')+'>'+e[1]+'</option>';}).join('')+'</select></label></div>':'',
  tl=(p.ups||[]).slice().reverse().map(function(u){return '<li><div class="small muted">'+fmtWhen(u.ts)+'</div><div>'+esc(u.txt)+'</div></li>';}).join('');
  return '<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="pj-back">\u2039 Projects</button></div>'+
   '<div class="card"><div class="disp" style="font-size:24px;overflow-wrap:anywhere">'+esc(p.title)+'</div>'+(p.goal?'<p class="small muted" style="margin:6px 0 0;white-space:pre-wrap">'+esc(p.goal)+'</p>':'')+
   '<div style="margin-top:12px">'+chips+'</div><div class="bar" style="margin:12px 0 6px"><i style="width:'+g.pct+'%"></i></div>'+
   '<div class="row sp small muted num"><span>'+(g.n?g.d+' of '+g.n+' tasks done':'No tasks yet')+'</span><span>'+(p.due?pjDue(p.due,done):'')+'</span></div>'+
   (done?'<p class="small" style="margin:10px 0 0">Finished '+dayLabel(new Date(p.doneAt).toISOString().slice(0,10))+' \u00b7 +'+fxs(p.awarded)+' XP</p>':'<button class="btn pri full" data-act="pj-finish" data-id="'+p.id+'" style="margin-top:12px"'+(g.n&&!g.open?'':' disabled')+'>'+(g.open?'Finish project (open tasks: '+g.open+')':g.n?'Finish project +'+fxs(potPeek(unit({kind:'main',effort:p.effort}),true))+' XP':'Add tasks to finish')+'</button>')+
   '<button class="small linkb" data-act="pj-det" style="margin-top:10px">'+(ui.pjDet?'Hide details':'Edit details')+'</button>'+det+'</div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Tasks</span>'+
   '<form class="row" data-form="pjtask" data-pid="'+p.id+'" style="margin:10px 0 4px;gap:6px"><input type="text" name="title" maxlength="120" autocomplete="off" placeholder="Add a task" aria-label="Add a task" id="pjt-in" style="flex:1;min-width:0"><input type="date" name="due" aria-label="Due date" style="width:128px"><button class="btn" type="submit">Add</button></form>'+
   (tasks.length?'<ul class="todos">'+tasks.map(function(t){return pjTask(p,t);}).join('')+'</ul>':'<p class="small muted" style="margin:8px 0 0">Break the project into tasks. Tap the pencil on a task to log its status, and + to add steps.</p>')+'</div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">Updates</span><form data-form="pjup" data-pid="'+p.id+'" style="margin-top:8px"><textarea name="txt" rows="2" maxlength="400" placeholder="Post an update. What changed, what is next?" style="width:100%"></textarea><button class="btn full" type="submit" style="margin-top:6px">Post update</button></form>'+
   (tl?'<ul class="stt" style="max-height:none;margin-top:12px">'+tl+'</ul>':'<p class="small muted" style="margin:10px 0 0">No updates yet.</p>')+'</div>'+
   '<div style="margin-top:14px">'+(ui.pjDel===p.id?'<div class="row" style="padding:6px 2px"><span class="small muted">Delete this project and its tasks?</span><button class="btn sm dng" data-act="pj-del" data-id="'+p.id+'">Delete</button><button class="btn sm" data-act="pj-delask" data-id="">Keep</button></div>':'<button class="btn sm ghost" data-act="pj-delask" data-id="'+p.id+'">Delete project</button>')+'</div>';}
function moreView(){return '<div class="top"><h1>More</h1></div>'+menuList();}
function backBar(t){return '<div class="row" style="margin-bottom:14px"><button class="btn sm" data-act="go" data-id="">‹ Back</button><h2 class="disp" style="font-size:26px">'+t+'</h2></div>';}
/* More pages that share one menu row: the row opens the first tab; every tab keeps its own page id (and intro), so old links still land */
var SUBTABS={journal:{t:'Journal',tabs:[['journal','Write'],['weeklog','Adventure log'],['quotes','Quotes']]},ach:{t:'Trophies',tabs:[['ach','Achievements'],['coll','Collection'],['stats','Stats']]}};
function subHome(id){var k;for(k in SUBTABS)if(SUBTABS[k].tabs.some(function(x){return x[0]===id;}))return k;return null;}
function subBar(id){var g=SUBTABS[subHome(id)];return backBar(g.t)+'<div class="seg" role="group" aria-label="'+g.t+' sections">'+g.tabs.map(function(x){return '<button class="sg" data-act="go" data-id="'+x[0]+'" aria-pressed="'+(x[0]===id)+'">'+x[1]+'</button>';}).join('')+'</div>';}

/* ---------- adventure log (internal id weeklog): every completed habit, goal, quest, task and event, plus the journal, by month ---------- */
var ACTK={habit:'Daily',goal:'Goal',quest:'Quest',task:'Task',event:'Event'},ACTN={habit:'daily habit',goal:'longer goal',quest:'quest',task:'task',event:'event'};
function actLbl(e){return e.k==='goal'&&e.c?({weekly:'Weekly',monthly:'Monthly',yearly:'Yearly'}[e.c]||'Goal'):ACTK[e.k];}
function actAdd(kind,key,title,xp,stat,c){if(!Array.isArray(state.activity))state.activity=[];dayFirst();state.activity.push({d:today(),t:Date.now(),k:kind,key:key,title:String(title||'').slice(0,120),xp:Math.max(0,Math.round(+xp||0)),m:BOSS.xm(lvl()),st:stat||'',c:c||''});if(state.activity.length>6000)state.activity.splice(0,state.activity.length-6000);}
function actRemove(key){var a=state.activity||[],i;for(i=a.length-1;i>=0;i--)if(a[i].key===key){a.splice(i,1);return;}}
function wlStats(days){var set={};days.forEach(function(k){set[k]=1;});var acts=(state.activity||[]).filter(function(e){return set[e.d];}),jr=(state.journal||[]).filter(function(e){return set[e.date];}).sort(function(a,b){return a.t-b.t;}),
  by={habit:0,goal:0,quest:0,task:0,event:0},perDay={},sk={},xp=0,tags={},mood=0;
  acts.forEach(function(e){by[e.k]=(by[e.k]||0)+1;perDay[e.d]=(perDay[e.d]||0)+1;xp+=Math.round((e.xp||0)*(e.m||1));(e.st||'').split(',').filter(Boolean).forEach(function(s){sk[s]=(sk[s]||0)+1;});});
  jr.forEach(function(e){mood+=e.mood||3;(e.tags||[]).forEach(function(t){tags[t]=(tags[t]||0)+1;});});
  var best=null,bi;for(bi in perDay)if(!best||perDay[bi]>perDay[best])best=bi;
  var topSk=Object.keys(sk).sort(function(a,b){return sk[b]-sk[a];})[0],topTags=Object.keys(tags).sort(function(a,b){return tags[b]-tags[a];}).slice(0,4);
  return {days:days,acts:acts,jr:jr,by:by,perDay:perDay,total:acts.length,xp:xp,best:best,topSk:topSk,skN:topSk?sk[topSk]:0,active:Object.keys(perDay).length,avgMood:jr.length?mood/jr.length:0,topTags:topTags};}
/* The log is sorted by month ('YYYY-MM'). Only counts are worked out for closed months; a month's entries are built only while it is open. */
function wlMonthDays(ym){var o=[],d=ym+'-01';while(d.slice(0,7)===ym){o.push(d);d=FEAT.addDays(d,1);}return o;}
function wlMonthName(ym,yr){return new Date(ym+'-01T12:00:00').toLocaleDateString(undefined,yr?{month:'long',year:'numeric'}:{month:'long'});}
function wlCounts(){var m={},y={},add=function(k,f){if(typeof k!=='string'||!/^\d{4}-\d\d/.test(k))return;var ym=k.slice(0,7),yy=k.slice(0,4);(m[ym]=m[ym]||{n:0,j:0})[f]++;(y[yy]=y[yy]||{n:0,j:0})[f]++;};
  (state.activity||[]).forEach(function(e){add(e.d,'n');});(state.journal||[]).forEach(function(e){add(e.date,'j');});return {m:m,y:y};}
function wlPoint(e){var t=String(e.text||'').replace(/\s+/g,' ').trim(),m=t.match(/^(.{20,160}?[.!?])(\s|$)/),p=m?m[1]:t.slice(0,140)+(t.length>140?'...':'');return p;}
function wlSummary(d,ym){var L=[],cur=today().slice(0,7),n=ym===cur?+today().slice(8):d.days.length,pm=FEAT.addDays(ym+'-01',-1).slice(0,7),prev=(wlCounts().m[pm]||{n:0}).n;
  if(!d.total)L.push(ym===cur?'Nothing ticked off yet this month.':'Nothing was ticked off this month.');
  else{var parts=[];['habit','goal','quest','task','event'].forEach(function(k){if(d.by[k])parts.push(d.by[k]+' '+ACTN[k]+(d.by[k]===1?'':'s'));});
    L.push('You completed '+d.total+(d.total===1?' thing: ':' things: ')+parts.join(', ')+'.');
    L.push('You were active on '+d.active+' of '+n+' days. Busiest day: '+dayLabel(d.best,true)+' ('+d.perDay[d.best]+').');
    if(d.topSk)L.push('Most trained skill: '+statName(d.topSk)+' ('+d.skN+').');
    L.push('XP earned: '+fmtN(d.xp)+'.');
    if(prev)L.push(d.total>prev?'That is '+(d.total-prev)+' more than the month before ('+prev+').':d.total<prev?'That is '+(prev-d.total)+' fewer than the month before ('+prev+').':'Same as the month before.');}
  return L;}
function wlText(d,ym){var out=['Adventure log: '+wlMonthName(ym,true)],dn=function(k){return dayLabel(k,false);};
  out.push('');wlSummary(d,ym).forEach(function(l){out.push(l);});out.push('');
  d.days.forEach(function(k){var l=d.acts.filter(function(e){return e.d===k;});if(l.length){out.push(dn(k));l.forEach(function(e){out.push('- ['+actLbl(e)+'] '+e.title);});}});
  if(d.jr.length){out.push('');out.push('Journal ('+d.jr.length+' entries, average mood '+d.avgMood.toFixed(1)+'/5)');d.jr.forEach(function(e){out.push('- '+dn(e.date)+' (mood '+e.mood+'/5): '+String(e.text||'').replace(/\s+/g,' ').trim());});}
  return out.join('\n');}
/* Open state lives in ui.wlOpen (key 'YYYY-MM' for a month, 'yYYYY' for a year). The current month is open until you close it. */
function wlIsOpen(k){var o=ui.wlOpen||{};return k in o?!!o[k]:k===today().slice(0,7);}
function wlCnt(c){return c.n+' done'+(c.j?' · '+c.j+' journal':'');}
function wlMonthBody(ym){var d=wlStats(wlMonthDays(ym)),tile=function(n,l){return '<div class="wlt"><b class="num">'+n+'</b><span>'+l+'</span></div>';};
  if(!d.total&&!d.jr.length)return '<p class="small muted" style="margin:0">Nothing logged yet this month. Tick off a habit, goal or quest and it shows up here.</p>';
  var days=d.days.slice().reverse().map(function(k){var l=d.acts.filter(function(e){return e.d===k;}),j=d.jr.filter(function(e){return e.date===k;});if(!l.length&&!j.length)return '';
    return '<div class="wld"><div class="row sp"><b>'+dayLabel(k,false)+'</b><span class="small muted num">'+(l.length?l.length+' done':'')+'</span></div><ul class="wll">'+
      l.map(function(e){return '<li><span class="wlk">'+actLbl(e)+'</span><span>'+esc(e.title)+'</span></li>';}).join('')+
      j.map(function(e){return '<li><span class="wlk">Journal</span><span>'+esc(wlPoint(e))+'</span></li>';}).join('')+'</ul></div>';}).join('');
  return '<div class="wlts">'+tile(d.by.habit,'daily habits')+tile(d.by.goal,'weekly and longer goals')+tile(d.by.task+d.by.quest,'tasks and quests')+tile(d.by.event,'events')+'</div>'+
   '<ul class="wll" style="margin-top:10px">'+wlSummary(d,ym).map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+
   (d.jr.length?'<li>Journal: '+d.jr.length+(d.jr.length===1?' entry':' entries')+', average mood '+d.avgMood.toFixed(1)+'/5'+(d.topTags.length?'. Themes: '+d.topTags.map(esc).join(', '):'')+'.</li>':'')+'</ul>'+
   '<div class="row" style="margin:10px 0 4px"><button class="btn sm" data-act="wlcopy" data-id="'+ym+'">Copy this month</button><span class="small muted">Paste it into a chat with Claude for a deeper review.</span></div>'+days;}
function wlMonth(ym,c,label){var open=wlIsOpen(ym);
  return '<details class="fmore wlm"'+(open?' open':'')+'><summary data-act="wlmo" data-id="'+ym+'"><span>'+label+'</span><b class="wlc num">'+wlCnt(c)+'</b></summary>'+(open?wlMonthBody(ym):'')+'</details>';}
function weeklogView(){var cnt=wlCounts(),cur=today().slice(0,7),cy=cur.slice(0,4),yms=Object.keys(cnt.m).sort().reverse(),
  top=wlMonth(cur,cnt.m[cur]||{n:0,j:0},wlMonthName(cur,true))+yms.filter(function(ym){return ym!==cur&&ym.slice(0,4)===cy;}).map(function(ym){return wlMonth(ym,cnt.m[ym],wlMonthName(ym));}).join(''),
  years=Object.keys(cnt.y).filter(function(y){return y!==cy;}).sort().reverse().map(function(y){var k='y'+y,open=wlIsOpen(k);
    return '<details class="fmore wly"'+(open?' open':'')+'><summary data-act="wlmo" data-id="'+k+'"><span>'+y+'</span><b class="wlc num">'+wlCnt(cnt.y[y])+'</b></summary>'+
     (open?'<div class="stack">'+yms.filter(function(ym){return ym.slice(0,4)===y;}).map(function(ym){return wlMonth(ym,cnt.m[ym],wlMonthName(ym));}).join('')+'</div>':'')+'</details>';}).join('');
  return subBar('weeklog')+'<p class="small muted" style="margin:-4px 0 12px">Everything you have done, month by month. Tap a month to open it.</p>'+top+
   (years?'<div class="sech"><span class="cap">Earlier years</span></div>'+years:'')+'<p class="small muted" style="margin-top:10px">Goals are logged from the day this log was added. Earlier tasks and events were filled in from your checklist.</p>';}
function journalView(){var t=today();ui.jDate=ui.jDate||t;var mon=FEAT.mondayOf(ui.jDate),days=[];for(var i=0;i<7;i++)days.push(FEAT.addDays(mon,i));
  var DN=['MON','TUE','WED','THU','FRI','SAT','SUN'],st=FEAT.journalStreak(state,t),ent=FEAT.journalOn(state,ui.jDate);
  function moodRow(act,cur){return '<div class="mood" style="margin:10px 0" role="group" aria-label="Mood">'+['😞','😕','😐','🙂','😄'].map(function(m,i){return '<button type="button" data-act="'+act+'" data-id="'+(i+1)+'" aria-pressed="'+(cur===i+1)+'" aria-label="Mood '+(i+1)+'">'+m+'</button>';}).join('')+'</div>';}
  function editCard(e){var tg=e.tags&&e.tags.length;return '<div class="card jedit"><span class="small muted">'+new Date(e.t).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})+' · editing</span><form data-form="jedit" data-id="'+e.id+'" style="margin-top:8px"><textarea id="je-text" name="text" aria-label="Edit entry">'+esc(ui.jEText!=null?ui.jEText:e.text)+'</textarea>'+
    (e.mood?moodRow('jemood',ui.jEMood||e.mood):'')+(tg?'<input type="text" id="je-tags" name="tags" placeholder="Tags, comma separated" value="'+esc(ui.jETags!=null?ui.jETags:e.tags.join(', '))+'" aria-label="Tags">':'')+
    '<div class="row" style="margin-top:10px"><button class="btn pri" type="submit">Save</button><button class="btn" type="button" data-act="jcancel">Cancel</button></div></form></div>';}
  var week=days.map(function(d,i){var has=FEAT.journalOn(state,d).length>0;return '<button class="wd'+(has?' has':'')+'" data-act="jdate" data-id="'+d+'" aria-pressed="'+(d===ui.jDate)+'"><span>'+DN[i]+'</span><b>'+Number(d.slice(8))+'</b></button>';}).join('');
  var canWrite=ui.jDate<=t;
  return subBar('journal')+'<div class="card"><div class="row sp"><button class="btn sm" data-act="jweek" data-id="-7" aria-label="Previous week">‹</button><span class="cap">'+new Date(mon+'T12:00:00').toLocaleDateString(undefined,{month:'long',year:'numeric'})+'</span><button class="btn sm" data-act="jweek" data-id="7" aria-label="Next week">›</button></div><div class="week" style="margin-top:10px">'+week+'</div></div>'+
   '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">'+(ui.jDate===t?'Today\'s entry':ui.jDate)+'</span><span class="small muted">Streak '+st.current+' · best '+st.best+'</span></div>'+
   (canWrite?'<p class="small" style="margin:8px 0;color:var(--accent-text)">'+esc(FEAT.journalPrompt(ui.jDate))+'</p><form data-form="journal">'+micBtn('j-text')+'<textarea id="j-text" name="text" placeholder="Write freely. 20+ characters on the first entry of the day earns XP." aria-label="Journal entry">'+esc(ui.jDraft)+'</textarea>'+
   moodRow('mood',ui.jMood)+
   '<input type="text" id="j-tags" name="tags" placeholder="Tags, comma separated (guitar, work, family)" value="'+esc(ui.jTags)+'" aria-label="Tags"><div class="row" style="margin-top:10px"><button class="btn pri" type="submit">Save entry</button></div></form>':'<p class="small muted" style="margin-top:8px">You cannot write in the future.</p>')+'</div>'+
   (ent.length?'<div class="stack" style="margin-top:12px">'+ent.map(function(e){if(e.id===ui.jEdit)return editCard(e);return '<div class="card"><div class="row sp"><span class="small muted">'+new Date(e.t).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})+' · mood '+e.mood+'/5'+((e.tags&&e.tags.length)?' · '+esc(e.tags.join(', ')):'')+'</span><span class="row"><button class="btn sm" data-act="jedit" data-id="'+e.id+'">Edit</button><button class="btn sm dng" data-act="jdel" data-id="'+e.id+'">Delete</button></span></div><p style="margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere">'+esc(e.text)+'</p></div>';}).join('')+'</div>':'');}

function readTimer(){try{var t=localStorage.getItem(TKEY);return t?JSON.parse(t):null;}catch(e){return null;}}
function writeTimer(t){try{if(t)localStorage.setItem(TKEY,JSON.stringify(t));else localStorage.removeItem(TKEY);}catch(e){}}
function pausedMs(t,now){return (t.paused||0)+(t.pausedAt?now-t.pausedAt:0);}
function focusView(){var tm=readTimer(),tot=FEAT.focusTotals(state),cfg=FEAT.focusConfig,pre=cfg.filter(function(p){return p.id===ui.fPreset;})[0]||cfg[0];
  var stats='<div class="stat3" style="margin-bottom:12px"><div><span class="cap">Today</span><b>'+tot.todayMinutes+'m</b></div><div><span class="cap">This week</span><b>'+tot.weekMinutes+'m</b></div><div><span class="cap">Sessions</span><b>'+tot.sessions+'</b></div></div>';
  if(tm){var now=Date.now(),rem=FEAT.remaining(tm.start,tm.minutes,now,pausedMs(tm,now));
    return backBar('Focus mode')+'<div class="card" style="text-align:center"><span class="cap">'+esc(tm.label||statName(tm.stat))+' · '+tm.minutes+' min</span><div class="timer" id="clock" style="margin:14px 0">'+FEAT.fmtClock(rem)+'</div><div class="row" style="justify-content:center">'+
     (tm.pausedAt?'<button class="btn pri" data-act="f-resume">Resume</button>':'<button class="btn" data-act="f-pause">Pause</button>')+'<button class="btn" data-act="f-finish">Finish early</button><button class="btn dng" data-act="f-cancel">Cancel</button></div><p class="small muted" style="margin-top:12px">The timer keeps counting while the phone sleeps. Under 5 minutes earns no XP.</p></div>';}
  return backBar('Focus mode')+stats+'<div class="card"><span class="cap">Preset</span><div class="chips" style="margin:8px 0 12px">'+cfg.map(function(p){return '<button class="chip" data-act="fpre" data-id="'+p.id+'" aria-pressed="'+(ui.fPreset===p.id)+'">'+p.work+' min</button>';}).join('')+'</div>'+
   '<div class="grid2"><label class="f"><span class="cap">Skill</span><select id="f-stat">'+selO(STATS,ui.fStat)+'</select></label><label class="f"><span class="cap">Label</span><input type="text" id="f-label" maxlength="40" placeholder="Deep work" value="'+esc(ui.fLabel)+'"></label></div>'+
   '<button class="btn pri full" data-act="f-start" style="margin-top:14px">Start '+pre.work+' minutes</button><p class="small muted" style="margin-top:10px">XP per minute (it grows with your level), +25% on sessions of 45+ minutes, capped at '+fxs(FEAT.FOCUS_DAILY_CAP)+' XP a day.</p></div>';}
function fStart(){var pre=FEAT.focusConfig.filter(function(p){return p.id===ui.fPreset;})[0]||FEAT.focusConfig[0];
  writeTimer({start:Date.now(),minutes:pre.work,paused:0,pausedAt:null,stat:ui.fStat,label:ui.fLabel.trim()});render();}
function fFinish(full){var tm=readTimer();if(!tm)return;var now=Date.now(),m=full?tm.minutes:Math.floor((now-tm.start-pausedMs(tm,now))/60000);m=Math.min(m,tm.minutes);writeTimer(null);
  if(m<5){toast('Under 5 minutes: no XP');render();return;}
  var oL=lvl(),oX=state.xp,r=FEAT.applyFocusSession(state,{minutes:m,stat:tm.stat,label:tm.label||'Focus'},now);state=r.state;
  afterApply(oX,oL,m+' min focus',r.xp>0?potTrim(r.xp,tm.stat):0,tm.stat);commit();}

function streakCard(got){var S=streaks();
  return '<div class="card" style="margin-bottom:12px"><span class="cap">Streaks</span>'+FEAT.STREAKCATS.map(function(c){var nx=null,i;for(i=0;i<c.steps.length;i++)if(!got['sk_'+c.id+'_'+c.steps[i]]){nx=c.steps[i];break;}var cur=S[c.id].cur;
    return '<div class="sk"><div class="row sp"><span class="small">'+c.label+'</span><span class="small num muted">'+(nx===null?'All earned':cur+' / '+nx+' '+c.unit+(nx===1?'':'s'))+'</span></div>'+(nx===null?'':'<div class="sbar"><i style="width:'+Math.min(100,Math.round(cur/nx*100))+'%"></i></div>')+'</div>';}).join('')+'</div>';}
function achView(){var got=state.achievements||{},n=achCount(),P=FEAT.achProgressAll(state,makeCtx()),
    open=FEAT.ACHIEVEMENTS.filter(function(a){return !got[a.id];}).sort(function(a,b){return ((P[b.id]||{}).pct||0)-((P[a.id]||{}).pct||0);}),
    done=FEAT.ACHIEVEMENTS.filter(function(a){return got[a.id];}).sort(function(a,b){return got[b.id]-got[a.id];}),
    row=function(a){var g=got[a.id],p=P[a.id];return '<div class="ach'+(g?'':' lock')+'">'+ic('trophy')+'<div class="achb"><div style="font-weight:600">'+esc(a.name)+'</div><div class="small muted">'+esc(a.desc)+'</div>'+
      (!g&&p?'<div class="achp"><div class="bar"><i style="width:'+p.pct+'%"></i></div><span class="small num">'+esc(p.text)+'</span></div>':'')+
      (bgFor(a.id)?'<div class="achrw"><i class="bgsw" data-bg="'+bgFor(a.id).id+'"></i><span class="small">Unlocks the '+esc(bgFor(a.id).name)+' background</span></div>':'')+'<div class="small num" style="color:var(--accent-text)">+'+fxs(a.xp)+' XP'+(g?' · earned '+new Date(g).toLocaleDateString():'')+'</div></div></div>';};
  return subBar('ach')+'<div class="card row sp"><span class="cap">Earned</span><b class="disp" style="font-size:30px">'+n+' / '+FEAT.ACHIEVEMENTS.length+'</b></div><div class="bar" style="margin:10px 0 14px"><i style="width:'+(n/FEAT.ACHIEVEMENTS.length*100)+'%"></i></div>'+
   streakCard(got)+'<p class="small muted" style="margin-bottom:12px">Achievements give XP and unlock companions and armor skins.</p>'+
   (open.length?'<h2 class="cap" style="margin:4px 0 8px">In progress</h2><div class="stack">'+open.map(row).join('')+'</div>':'')+
   (done.length?'<h2 class="cap" style="margin:16px 0 8px">Earned</h2><div class="stack">'+done.map(row).join('')+'</div>':'');}
function collView(){var n=achCount(),un=compOpen(n),us=COMP.unlockedSkins(n).map(function(s){return s.id||s;}),cur=bgNow();
  return subBar('coll')+'<p class="small muted" style="margin-bottom:12px">Achievements unlock companions, armor skins and backgrounds. '+n+' earned so far. The companion you bring along earns XP with you, levels up to '+PET_MAX+', and fights next to you against bosses.</p>'+
   '<div class="sech"><span class="cap">Companions</span></div><div class="grid2">'+COMP.LIST.map(function(c){var ok=un.indexOf(c.id)>=0,on=state.companion===c.id,pg=ok?petProg(c.id):null;
     return '<button class="card petc'+(on?' on':'')+'" data-act="pet-info" data-id="'+c.id+'"'+(ok?'':' aria-label="Locked companion"')+'><div class="petav'+(ok?'':' lockd')+'">'+COMP.render(c.id)+'</div><div style="font-weight:700;margin-top:6px">'+(ok?esc(c.name):'???')+'</div>'+
       (ok?'<div class="petlv"><span class="small num">Lv '+pg.L+(pg.L>=PET_MAX?' · max':'')+'</span><div class="bar"><i style="width:'+pg.pct+'%"></i></div></div>':'<div class="small muted">'+esc(c.hint)+'</div>')+
       '<div class="small" style="margin-top:6px;font-weight:600">'+esc(COMP.boostParts(ok?petBoost(c.id):c.boost).join(' · '))+'</div>'+(on?'<div class="small" style="color:var(--accent-text);margin-top:4px">With you</div>':'')+'</button>';}).join('')+'</div>'+
   '<div class="sech"><span class="cap">Backgrounds</span></div><div class="grid2">'+BGS.map(function(b){var ok=bgOpen(b);
     return '<button class="card bgc'+(cur===b.id?' on':'')+'" data-act="bg" data-id="'+b.id+'" '+(ok?'':'disabled')+'><span class="bgsw" data-bg="'+b.id+'"'+(ok?'':' style="filter:grayscale(.8) brightness(.55)"')+'></span><b>'+esc(b.name)+'</b><div class="small muted">'+(ok?(cur===b.id?'In use':'Unlocked'):'Achievement: '+esc(achNameOf(b.need)))+'</div></button>';}).join('')+'</div>'+
   '<div class="sech"><span class="cap">Armor skins</span></div><div class="grid2">'+COMP.SKINS.map(function(s){var ok=us.indexOf(s.id)>=0||s.unlockAt<=n;return '<button class="card" data-act="skin" data-id="'+s.id+'" '+(ok?'':'disabled')+' style="text-align:left;border-color:'+(state.skin===s.id?'var(--accent)':'var(--line)')+';opacity:'+(ok?1:.5)+'"><div class="row"><span style="width:22px;height:22px;border-radius:50%;background:'+(s[themeName()]||s.dark)['--hero-accent']+';flex:none"></span><b>'+esc(s.name)+'</b></div><div class="small muted" style="margin-top:4px">'+(ok?'Unlocked':esc(s.hint))+'</div></button>';}).join('')+'</div>'+(typeof loreSection==='function'?loreSection():'');}
function quotesView(){var cats=['all','people','anime','movies','books'],saved=state.savedQuotes;
  var list=FEAT.QUOTES.filter(function(q){return ui.cq==='all'||q.cat===ui.cq||(ui.cq==='saved'&&saved.indexOf(q.id)>=0);});
  return subBar('quotes')+'<div class="chips" style="margin-bottom:12px">'+cats.concat(['saved']).map(function(c){return '<button class="chip" data-act="cq" data-id="'+c+'" aria-pressed="'+(ui.cq===c)+'">'+c+'</button>';}).join('')+'</div><div class="stack">'+
   (list.length?list.map(function(q){var on=saved.indexOf(q.id)>=0;return '<div class="card row sp"><div><div class="cap">'+esc(q.cat)+'</div><p style="margin-top:4px;font-weight:600">'+esc(q.text)+'</p><div class="small muted" style="margin-top:4px">'+quoteBy(q)+'</div></div><button class="save" data-act="saveq" data-id="'+q.id+'" aria-pressed="'+on+'" aria-label="Save quote">'+(on?'★':'☆')+'</button></div>';}).join(''):'<div class="empty"><p>Nothing saved yet.</p></div>')+'</div>';}
function skills30(){var from=FEAT.addDays(today(),-29),rows=STATS.map(function(x){return {k:x[0],n:x[1],xp:skillGain(x[0],from),lv:skillLv(x[0])};}),tot=rows.reduce(function(a,r){return a+r.xp;},0),mx=Math.max.apply(null,rows.map(function(r){return r.xp;}).concat([1]));
  return '<div class="card" style="margin-top:12px"><span class="cap">Skills, last 30 days</span><div class="stack" style="margin-top:8px">'+rows.map(function(r){var sh=tot?Math.round(r.xp/tot*100):0;return '<div><div class="row sp"><span><i class="dot" style="--c:var(--'+r.k+')"></i> '+r.n+' <span class="small muted">Lv '+r.lv+'</span></span><span class="small num"><b>'+fmtN(r.xp)+' XP</b> <span class="muted">'+sh+'%</span></span></div><div class="bar" style="margin-top:4px"><i style="width:'+Math.round(r.xp/mx*100)+'%;background:var(--'+r.k+')"></i></div></div>';}).join('')+'</div>'+(tot?'':'<p class="small muted" style="margin-top:8px">Complete habits and quests to see where your XP goes.</p>')+'</div>';}
function masteredCard(){var l=state.mastered||[];if(!l.length)return '';
  return '<div class="card" style="margin-top:12px"><span class="cap">Automatic habits ('+l.length+')</span><p class="small muted" style="margin:4px 0 8px">Habits you retired because they run on their own now.</p><div class="stack">'+l.slice().reverse().map(function(m,i){var k=l.length-1-i;return '<div class="row sp"><span style="min-width:0"><b>'+esc(m.title)+'</b><br><span class="small muted">'+m.days+' days · done '+m.done+' times · retired '+dayLabel(m.at,true)+'</span></span><button class="btn sm" data-act="unmaster" data-id="'+k+'">Bring back</button></div>';}).join('')+'</div></div>';}
function roadmapCard(){var mp=FEAT.missionProgress(state,makeCtx()),best=0;state.quests.forEach(function(q){best=Math.max(best,liveStreak(q));});
  var road=FEAT.ROADMAP.map(function(r,i){return '<div class="rs'+(i+1<=mp.stage?' on':'')+(i+1===mp.stage?' cur':'')+'"><i>'+(i+1)+'</i><span>'+esc(r.name)+'</span></div>';}).join('');
  return '<div class="card" style="margin-top:12px"><div class="row sp"><span class="cap">Roadmap</span><span class="small num">Best streak right now <b>'+best+'</b> days</span></div><div class="disp" style="font-size:22px;margin:4px 0 8px">'+esc(FEAT.ROADMAP[mp.stage-1].name)+'</div><div class="bar"><i style="width:'+mp.pct+'%"></i></div><div class="road">'+road+'</div><p class="small muted">'+esc(mp.next)+'</p></div>';}
function statsView(){var w=FEAT.weekStats(state,monday()),mood=FEAT.weekMoodSummary(state,monday()),DN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var bars=w.days.map(function(d,i){var tot=Array.isArray(w.dailyTotal)?w.dailyTotal[i]:w.dailyTotal,dn=w.dailyDone[i],h=tot?Math.round(dn/tot*100):0;return '<div style="display:grid;gap:4px;justify-items:center"><div style="height:90px;width:100%;display:flex;align-items:flex-end"><div style="width:100%;height:'+Math.max(h,3)+'%;background:var(--accent);border-radius:6px;opacity:'+(tot?1:.25)+'"></div></div><span class="small muted">'+DN[i]+'</span></div>';}).join('');
  return subBar('stats')+'<div class="card"><div class="row sp"><span class="cap">Daily habits this week</span><b class="num">'+w.completionPct+'%</b></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:12px">'+bars+'</div></div>'+
   skills30()+roadmapCard()+masteredCard()+shareCardHtml()+
   '<div class="card" style="margin-top:12px"><span class="cap">Mood this week</span><p style="margin-top:6px">'+(mood.count?'Average '+Number(mood.avg).toFixed(1)+'/5 over '+mood.count+' entries.'+((mood.topTags&&mood.topTags.length)?' Top tags: '+esc(mood.topTags.map(function(t){return t.tag||t;}).join(', ')):''):'No journal entries yet this week.')+'</p></div>'+
   '<div class="card" style="margin-top:12px"><span class="cap">All time</span><div class="stat3"><div><span class="cap">Quests done</span><b>'+state.totalCompleted+'</b></div><div><span class="cap">Chests</span><b>'+state.chestsOpened+'</b></div><div><span class="cap">Bosses</span><b>'+baseDone()+'/9</b></div></div></div>';}
function sugView(){var list=SUGGEST.suggest(state,Date.now(),6),an=SUGGEST.analyze(state,Date.now());
  return backBar('Quest ideas')+'<p class="small muted" style="margin-bottom:12px">Based on the quests you keep and the skills you neglect. Suggestions refresh daily.</p>'+(list.note?'<div class="tip">'+esc(list.note)+'</div>':'')+
   '<div class="stack">'+(list.length?list.map(function(s){return '<div class="card sugc"><div class="row sp"><span class="cap">'+KINDS.filter(function(k){return k[0]===s.kind;})[0][1]+' · '+statName(s.stat)+'</span><span class="small muted">+'+fxs(UNIT[s.kind]*s.effort)+' XP</span></div><div class="clamp1" style="font-weight:700;margin-top:2px">'+esc(s.title)+'</div><p class="small muted clamp2" style="margin:2px 0 8px">'+esc(s.why)+'</p><div class="row"><button class="btn sm pri" data-act="add-sug" data-id="'+s.id+'">Add quest</button><button class="btn sm ghost" data-act="dis-sug" data-id="'+s.id+'">Not for me</button></div></div>';}).join(''):'<div class="empty"><p>No new suggestions right now. Keep going and check back tomorrow.</p></div>')+'</div>'+
   '<div class="card" style="margin-top:14px"><span class="cap">Get deeper advice from Claude</span><p class="small muted" style="margin:6px 0 10px">The app suggests from rules and a library. For advice that really understands you, copy your progress report and paste it into a chat with Claude.</p><button class="btn full" data-act="report">Copy progress report</button>'+(ui.report?'<textarea readonly id="rep" style="margin-top:10px;min-height:160px">'+esc(ui.report)+'</textarea>':'')+'</div>';}
/* Settings: four groups, the fun one first. Every line is a row: what it is on the left, what you can do on the right or below */
function setRow(t,sub,ctl,cls){return '<div class="set-r'+(cls?' '+cls:'')+'"><div class="set-t"><b>'+t+'</b>'+(sub?'<span class="small muted">'+sub+'</span>':'')+'</div>'+(ctl||'')+'</div>';}
function setGroup(t,body){return body?'<section class="card set-g"><span class="cap">'+t+'</span>'+body+'</section>':'';}
/* a tiny screen per style: page, card and button colour, dark then light */
var UIMINI={classic:['#0a0a0d','#22222c','#e7b33f','#f3f2fb','#fff','#6a58e6'],arcade:['#0b0b2a','#1d1d63','#ffd400','#f3e7c4','#fff8e1','#d6204e'],bloom:['#1b1220','#3a2b45','#f28cb8','#fbf1f5','#fff','#c23a72'],pixelrpg:['#0d1226','#26305e','#f4c24a','#c9d6ee','#eef2fb','#e0a21a'],blocky:['#1b1916','#4a4a4a','#5fae2e','#866043','#c6c6c6','#5fae2e'],console:['#070a14','#2a3558','#3b8cff','#eef2fa','#fff','#0a62e8']};
function setBtns(h){return '<div class="set-b">'+h+'</div>';}
function settingsView(){var lt=document.documentElement.getAttribute('data-theme')==='light'?3:0,snaps=snapCard(),icsOpen=!!(ui.open&&ui.open.ics)||!!ui.icsMsg;
  return backBar('Settings')+'<div class="sets">'+
   setGroup('Look','<button class="foldr go" data-act="look"><span class="fr-t"><b>Your character</b></span><span class="fr-ch">'+ic('chev')+'</span></button>'+
    '<div class="set-th" role="group" aria-label="Theme">'+[['system','System'],['dark','Dark'],['light','Light']].map(function(t){return '<button class="chip" data-act="theme" data-id="'+t[0]+'" aria-pressed="'+(state.theme===t[0])+'">'+t[1]+'</button>';}).join('')+'</div>'+
    '<div class="set-ui" role="group" aria-label="Interface style">'+UISTYLES.map(function(u){var c=UIMINI[u[0]];return '<button class="uim" data-act="uistyle" data-id="'+u[0]+'" aria-pressed="'+(state.ui===u[0])+'" aria-label="'+u[1]+': '+u[2]+'"><span class="uim-s um-'+u[0]+'" style="--a:'+c[lt]+';--b:'+c[lt+1]+';--c:'+c[lt+2]+'"><i></i><i></i><i></i></span><b>'+u[1]+'</b></button>';}).join('')+'</div>'+
    '<label class="set-r set-n"><b>Hero name</b><input type="text" id="s-name" maxlength="16" value="'+esc(state.name)+'"></label>'+(typeof juiceCard==='function'?juiceCard():''))+
   remCard()+
   setGroup('Account and backup',accountCard()+
    setRow('Backup file',cloudOn()&&CL.session?'Your progress is saved in your account. This is an extra copy.':'Your progress lives on this device. Save a copy now and then.',setBtns('<button class="btn sm" data-act="export">Export</button><label class="btn sm" for="bk-in">Import</label><input id="bk-in" type="file" accept="application/json,.json" hidden>')+(ui.importMsg?'<p class="small" role="status">'+esc(ui.importMsg)+'</p>':''),'col')+
    snaps+
    foldRow('ics','','Calendar file','Take events in or out as an .ics file',icsOpen)+(icsOpen?setBtns('<label class="btn sm" for="ics-in">Import events</label><input id="ics-in" type="file" accept=".ics,text/calendar" hidden><button class="btn sm" data-act="ics-export">Export events</button>')+'<p class="small" role="status">'+esc(ui.icsMsg||'')+'</p>':''))+
   setGroup('Help','<button class="foldr go" data-act="tour-again"><span class="fr-t"><b>Replay the tour</b></span><span class="fr-ch">'+ic('chev')+'</span></button><button class="foldr go" data-act="onb-again"><span class="fr-t"><b>Answer the starter questions again</b></span><span class="fr-ch">'+ic('chev')+'</span></button>'+updCard())+'</div>';}
