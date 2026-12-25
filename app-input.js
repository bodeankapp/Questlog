/* Herobit: taps, forms and inputs; Google Calendar sync. Part 6 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- events ---------- */
document.addEventListener('click',function(e){
  if(state&&state.timers&&tmRunKeys().length&&!tmSilent()&&(!TMS.au||TMS.au.paused)&&!ui.timerAlert.length){try{tmKeepAlive();}catch(x){}}
  var b=e.target.closest('[data-act]');if(!b||!state||b.tagName==='INPUT')return;
  var a=b.dataset.act,id=b.dataset.id,q;
  if(a==='close-bg'){if(e.target!==b)return;ui.modal=null;render();return;}
  if(a==='tab'){ui.tab=id;ui.arena=null;ui.sub=null;ui.backTab=null;ui.menuId=null;ui.confirmId=null;ui.form=false;ui.evForm=null;ui.evMenu=null;ui.evConfirm=null;window.scrollTo(0,0);render();}
  else if(a==='go'){if(id==='shop'&&!unlocked('shop')){toast('The Shop opens at level '+UNLOCK.shop[0]+'. You are level '+lvl()+'.');return;}if(id==='projects'){ui.projId=null;ui.tab='plan';ui.sub=null;ui.qtab='projects';}else if(id===''){ui.sub=ui.backTab?null:toolOf(ui.sub);ui.tab=ui.backTab||'more';ui.backTab=null;}else{if(ui.tab!=='more')ui.backTab=ui.tab;else if(!ui.sub)ui.backTab=null;ui.tab='more';ui.sub=id;}window.scrollTo(0,0);render();} /* Back returns to the tab a page was opened from (Shop from Hero, Quest ideas from Quests), else to More */
  else if(a==='qtab'){ui.qtab=id;ui.form=false;ui.menuId=null;if(id==='projects'){ui.projId=null;ui.pjNew=false;}render();}
  else if(a==='seg'){ui.seg=id;ui.form=false;ui.evForm=null;ui.menuId=null;ui.evMenu=null;ui.confirmId=null;ui.evConfirm=null;if(id==='month')ui.pMonth=(ui.pDate||today()).slice(0,7);if(id==='week'||id==='month')ui.pDate=ui.pDate||today();render();}
  else if(a==='new'){var nk=b.dataset.kind;if(ui.tab!=='plan'&&ui.tab!=='home'){ui.tab=nk&&CAD[nk]?'home':'plan';ui.sub=null;}
    ui.formKind=nk||(ui.tab==='home'?ui.hGoal:null)||(ui.qtab==='side'?'side':'main');
    ui.form=true;ui.editId=null;ui.evForm=null;window.scrollTo(0,0);render();}
  else if(a==='cancel-form'){ui.form=false;ui.editId=null;render();}
  else if(a==='ev-new'){if(ui.tab!=='home'){ui.tab='home';ui.sub=null;ui.hGoal='daily';}ui.evForm={id:null,date:b.dataset.date||today()};ui.form=false;window.scrollTo(0,0);render();}
  else if(a==='ev-cancel'){ui.evForm=null;render();}
  else if(a==='ev-toggle'){var ev=evById(id);if(ev&&ev.date>today()&&!ev.done){toast('Not yet: this event is on '+dayLabel(ev.date)+'. You can complete it on the day.');return;}if(ev){ev.done=!ev.done;shardToggle(ev,'Event');if(ev.done)actAdd('event','e'+ev.id,ev.title,ev.gxp||0,'');else{actRemove('e'+ev.id);if(ev.src==='google')state.events=state.events.filter(function(x){return x!==ev;});}commit();}}
  else if(a==='ev-menu'){ui.evMenu=ui.evMenu===id?null:id;ui.evConfirm=null;render();}
  else if(a==='ev-edit'){var ev2=evById(id);if(ev2){ui.evMenu=null;ui.evForm={id:id,date:ev2.date};ui.form=false;window.scrollTo(0,0);render();}}
  else if(a==='ev-ask-del'){ui.evConfirm=id;render();}
  else if(a==='ev-keep'){ui.evConfirm=null;ui.evMenu=null;render();}
  else if(a==='ev-del'){state.events=state.events.filter(function(x){return x.id!==id;});ui.evMenu=null;ui.evConfirm=null;commit();}
  else if(a==='pdate'){ui.pDate=id;ui.evMenu=null;ui.evConfirm=null;render();}
  else if(a==='pweek'){ui.pDate=FEAT.addDays(ui.pDate||today(),+id);ui.evMenu=null;render();}
  else if(a==='pmonth'){var pm=ui.pMonth||today().slice(0,7),dd=new Date(+pm.slice(0,4),+pm.slice(5)-1+(+id),1);ui.pMonth=dd.getFullYear()+'-'+pad(dd.getMonth()+1);ui.pDate=ui.pMonth===today().slice(0,7)?today():ui.pMonth+'-01';ui.evMenu=null;render();}
  else if(a==='pyear'){ui.pYear=(ui.pYear||+today().slice(0,4))+(+id);render();}
  else if(a==='pgoto'){ui.hGoal='monthly';ui.pMonth=id;ui.pDate=id===today().slice(0,7)?today():id+'-01';render();}
  else if(a==='dict'){dictToggle(id);}
  else if(a==='task-toggle'){var tk=state.tasks.filter(function(x){return x.id===id;})[0];if(tk){tk.done=!tk.done;shardToggle(tk,'Task');if(tk.done)actAdd('task','t'+tk.id,tk.title,tk.gxp||0,'');else actRemove('t'+tk.id);if(tk.done&&openSubs(tk)>0)toast('Done. '+openSubs(tk)+' follow-up '+(openSubs(tk)===1?'step stays':'steps stay')+' on your list');commit();}}
  else if(a==='task-subs'){ui.tsOpen=ui.tsOpen===id?null:id;ui.focusTsub=ui.tsOpen;render();}
  else if(a==='tsub-del'){var tk3=state.tasks.filter(function(x){return x.id===id;})[0];if(tk3){tk3.subs=(tk3.subs||[]).filter(function(u){return u.id!==b.dataset.sid;});commit();}}
  else if(a==='task-del'){state.tasks=state.tasks.filter(function(x){return x.id!==id;});commit();}
  else if(a==='task-clear'){state.tasks=state.tasks.filter(function(x){return !x.done||openSubs(x)>0;});commit();}
  else if(a==='open-day')openDayChest(id);else if(a==='open-stk')openStk(id);else if(a==='open-pet')openPetGift(id);else if(a==='pet-ttl'){state.petTtl=state.petTtl===id?'':id;commit();}else if(a==='open-start')openStart(id);else if(a==='open-bounty')openBounty(id);else if(a==='go-habit')goHabit(id);
  else if(a==='open-bchest')openBossChest(id);
  else if(a==='upgrade')upgradeItem(id);
  else if(a==='prestige')prestigeItem(id);
  else if(a==='info'){ui.info=ui.info||{};ui.info[id]=!ui.info[id];render();}
  else if(a==='task-size'){var tz=state.tasks.filter(function(x){return x.id===id;})[0];if(tz&&!tz.done){tz.size=tz.size==='q'?'n':tz.size==='n'?'b':'q';commit();}}
  else if(a==='odds'){ui.modal={type:'odds',kind:id};render();}
  else if(a==='tm-toggle'){var tr=state.timers[id];if(tr&&tr.end)tmPause(id);else tmStart(id);tmKeepAlive();commit();}
  else if(a==='tm-reset'){delete state.timers[id];tmKeepAlive();commit();}
  else if(a==='tm-dismiss'){ui.timerAlert=ui.timerAlert.filter(function(x){return x!==id;});tmStopAlarm();render();}
  else if(a==='tm-done'){ui.timerAlert=ui.timerAlert.filter(function(x){return x!==id;});tmStopAlarm();var sb=document.createElement('button');sb.dataset.act=b.dataset.to;sb.dataset.id=id.slice(1);sb.style.display='none';document.body.appendChild(sb);sb.click();document.body.removeChild(sb);}
  else if(a==='wlmo'){e.preventDefault();var wo=ui.wlOpen||(ui.wlOpen={});wo[id]=!wlIsOpen(id);render();var ws=document.querySelector('[data-act="wlmo"][data-id="'+id+'"]');if(ws)ws.focus({preventScroll:true});}
  else if(a==='wlcopy'){var wt=wlText(wlStats(wlMonthDays(id)),id);try{navigator.clipboard.writeText(wt).then(function(){toast('Month copied');},function(){toast('Could not copy');});}catch(x){toast('Could not copy');}}
  else if(a==='buy-gear')buyGear(id);
  else if(a==='buy-shard')buyShard(+id);
  else if(a==='buy-pot')buyPot(id);
  else if(a==='sell-junk'){if(ui.junk===true)sellJunk();else{ui.junk=true;render();setTimeout(function(){if(ui.junk){ui.junk=false;softRender();}},4000);}}
  else if(a==='lo-heal'){ui.noHeal=!ui.noHeal;render();}
  else if(a==='lo-power'){ui.noPower=!ui.noPower;render();}
  else if(a==='sopen'){ui.modal={type:'item',id:id};render();}
  else if(a==='convert')convertShards(+id);
  else if(a==='eqsel'){ui.modal={type:'item',id:'e:'+id};render();}
  else if(a==='look'){ui.sub='';ui.tab='hero';ui.modal={type:'look'};render();window.scrollTo(0,0);}
  else if(a==='lk-slot'){ui.lkSlot=id;render();}
  else if(a==='lk-wear')lookWear(id);
  else if(a==='lk-open'){ui.lkSlot=id;ui.sub=null;ui.modal={type:'look'};render();}
  else if(a==='fav-p'||a==='fav-b'){var fk=a==='fav-p'?'favPets':'favBgs',fl=state[fk],fi=fl.indexOf(id);if(fi<0)fl.push(id);else fl.splice(fi,1);commit();}
  else if(a==='look-f'||a==='look-b'||a==='look-s')lookSet(a.slice(5),id);
  else if(a==='set-open'){ui.modal={type:'set',id:id};render();}
  else if(a==='set-wear')setWear(id);
  else if(a==='set-look')setLook(id);
  else if(a==='set-world')setGoWorld(id);
  else if(a==='hsub'){ui.tab='hero';ui.sub=id||null;ui.modal=null;ui.junk=false;if(!id)ui.stSlot='';window.scrollTo(0,0);render();}
  else if(a==='st-slot'){ui.stSlot=id;render();}
  else if(a==='hstats'){ui.modal={type:'hstats'};render();}
  else if(a==='equip-ups')equipUps();
  else if(a==='boss-jump'){var bj=document.querySelector('.bcard.next');if(bj)bj.scrollIntoView({behavior:'smooth',block:'center'});}
  else if(a==='fold'){ui.open=ui.open||{};ui.open[id]=!ui.open[id];render();}
  else if(a==='ics-export'){saveFile('herobit-events.ics',icsExport(),'text/calendar');ui.icsMsg='Calendar file saved to your downloads.';render();}
  else if(a==='hgoal'){ui.hGoal=id;ui.menuId=null;ui.confirmId=null;ui.evMenu=null;var td=today();ui.pDate=td;ui.pMonth=td.slice(0,7);ui.pYear=+td.slice(0,4);render();}
  else if(a==='toggle'){if(ui.tab==='home'&&b.closest('.card.today')){if(HOLD.ids[id]&&performance.now()-HOLD.at<350)return; /* a double tap does not undo the tick */
    holdRow(id);bountyHold();}toggleRec(id);}
  else if(a==='claim')claim(id);
  else if(a==='reopen')reopen(id);
  else if(a==='ndt'){ui.ndtOpen=!ui.ndtOpen;}
  else if(a==='hdone'){ui.hdOpen=!ui.hdOpen;}
  else if(a==='streak'){if(!document.getElementById('lvup'))streakShow({from:loginDays(),to:loginDays()},false,true);}
  else if(a==='master-ask'){ui.masterAsk=id;render();}
  else if(a==='master-no'){ui.masterAsk=null;render();}
  else if(a==='master'){masterHabit(id);}
  else if(a==='unmaster'){var mm=(state.mastered||[])[+id];if(mm){var nq=mk('daily',mm.title,mm.stat,mm.effort||1);nq.stats=mm.stats&&mm.stats.length?mm.stats:[mm.stat];nq.anchor=mm.anchor||'';state.quests.push(nq);state.mastered.splice(+id,1);toast('Back on your daily habits: '+mm.title);commit();}}
  else if(a==='agenda'){ui.tab='home';ui.hGoal='daily';ui.sub=null;ui.form=false;ui.menuId=null;window.scrollTo(0,0);render();}
  else if(a==='menu'){ui.menuId=ui.menuId===id?null:id;ui.confirmId=null;render();}
  else if(a==='edit'){ui.menuId=null;ui.form=true;ui.editId=id;ui.evForm=null;if(ui.tab!=='home'){ui.tab='plan';}ui.sub=null;window.scrollTo(0,0);render();}
  else if(a==='ask-del'){ui.confirmId=id;render();}
  else if(a==='keep'){ui.confirmId=null;ui.menuId=null;render();}
  else if(a==='del'&&byId(id)&&byId(id).sq){ui.menuId=null;ui.confirmId=null;hStop(byId(id).sq,'path');}
  else if(a==='del'){state.quests=state.quests.filter(function(x){return x.id!==id;});ui.menuId=null;ui.confirmId=null;commit();}
  else if(a==='del-sub'){q=byId(id);if(q){q.subs=q.subs.filter(function(s){return s.id!==b.dataset.sid;});commit();}}
  else if(a==='add-sug'){var s=SUGGEST.suggest(state,Date.now(),12).filter(function(x){return x.id===id;})[0];if(s){state.quests.push(mk(s.kind,s.title,s.stat,s.effort));state=SUGGEST.accept(state,id);toast('Quest added');commit();}}
  else if(a==='dis-sug'){state=SUGGEST.dismiss(state,id);commit();}
  else if(a==='report'){ui.report=SUGGEST.report(state,Date.now());if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(ui.report).then(function(){toast('Report copied');},function(){});render();}
  else if(a==='open-chest')openWeekChest(id);else if(a==='open-mchest')openMonthChest(id);
  else if(a==='equip')equip(id);
  else if(a==='unequip')unequip(id);
  else if(a==='salvage')salvage(id);
  else if(a==='fav')favToggle(id);
  else if(a==='door'){if(doorReady()){var firstOpen=!state.doorOpen;state.doorOpen=true;ui.modal={type:'door',first:firstOpen};commit();}}
  else if(a==='trophy'){ui.modal={type:'trophy',i:+id};render();}
  else if(a==='pj-open'){ui.projId=id;window.scrollTo(0,0);render();}
  else if(a==='pj-back'){ui.projId=null;ui.pjDel=null;window.scrollTo(0,0);render();}
  else if(a==='pj-new'){ui.pjNew=!ui.pjNew;ui.focusPj=ui.pjNew?'pj-title':null;render();}
  else if(a==='pj-showdone'){ui.pjDone=!ui.pjDone;render();}
  else if(a==='pj-det'){ui.pjDet=!ui.pjDet;render();}
  else if(a==='pj-delask'){ui.pjDel=id||null;render();}
  else if(a==='pj-del'){state.projects=state.projects.filter(function(x){return x.id!==id;});actRemove('p'+id);ui.projId=null;ui.pjDel=null;commit();}
  else if(a==='pj-finish'){pjFinish(id);}
  else if(a==='pj-st'){var pj=pjById(id),v=b.dataset.v;if(pj&&pj.status!==v){if(v==='done')pjFinish(id);else if(pj.status==='done')pjReopen(pj,v);else{pj.status=v;pjLog(pj,'Status: '+PJST[v]);commit();}}}
  else if(a==='pj-tt'){var pp=pjById(b.dataset.pid),tt=pp&&pp.tasks.filter(function(x){return x.id===b.dataset.tid;})[0];if(tt){if(pp.status==='done'){toast('Reopen the project to change its tasks');return;}tt.done=!tt.done;if(tt.done)tt.st='';tt.ups=(tt.ups||[]).concat([{ts:Date.now(),st:'',txt:tt.done?'Done':'Reopened'}]).slice(-40);if(tt.done&&(tt.subs||[]).some(function(u){return !u.done;}))toast('Done. Some steps are still open');commit();}}
  else if(a==='pj-sub'){ui.pjOpen=ui.pjOpen===b.dataset.tid?null:b.dataset.tid;ui.focusPj=ui.pjOpen?'pjsub-in':null;render();}
  else if(a==='pj-td'){var p3=pjById(b.dataset.pid);if(p3){p3.tasks=p3.tasks.filter(function(x){return x.id!==b.dataset.tid;});commit();}}
  else if(a==='psub-del'){var p4=pjById(b.dataset.pid),t4=p4&&p4.tasks.filter(function(x){return x.id===b.dataset.tid;})[0];if(t4){t4.subs=t4.subs.filter(function(u){return u.id!==b.dataset.sid;});commit();}}
  else if(a==='freeze'){ui.modal={type:'freeze',id:id};ui.menuId=null;render();}
  else if(a==='fz-quick'){var fr=$('#fz-from'),to=$('#fz-to');var dn=$('#fz-days');if(dn)dn.value=b.dataset.n;if(fr&&to&&fr.value)to.value=FEAT.addDays(fr.value,(+b.dataset.n)-1);}
  else if(a==='unfreeze'){q=byId(id);if(q&&q.fz){var t1=today(),y1=FEAT.addDays(t1,-1);q.fz=q.fz.map(function(z){return z.f<=t1&&z.t>=t1?{f:z.f,t:y1}:z;}).filter(function(z){return z.f<=z.t;});ui.menuId=null;toast('Unfrozen: due again today');commit();}}
  else if(a==='fz-end'){q=byId(id);if(q&&q.fz&&q.fz[+b.dataset.i]){var z=q.fz[+b.dataset.i],t0=today();if(z.f<=t0){var y0=FEAT.addDays(t0,-1);if(z.f<=y0)z.t=y0;else q.fz.splice(+b.dataset.i,1);}else q.fz.splice(+b.dataset.i,1);ui.modal={type:'freeze',id:id};toast('Freeze ended');commit();}}
  else if(a==='status'){ui.modal={type:'status',qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''};render();}
  else if(a==='st-clear'){var T=stTarget({qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''});if(T){T.o.st='';T.o.ups=(T.o.ups||[]).concat([{ts:Date.now(),st:'',txt:'Status cleared'}]).slice(-40);ui.modal={type:'status',qid:id,sid:b.dataset.sid||'',pid:b.dataset.pid||'',tid:b.dataset.tid||''};commit();}}
  else if(a==='close'){ui.modal=null;render();}
  else if(a==='enter')bossOpen(+id);
  else if(a==='map-go')mapGo(+id);else if(a==='dkey'||a==='dinfo'||a==='tmap'){ui.modal={type:a};render();}
  else if(a==='tw-me')twGoto(towerPos(),true);
  else if(a==='fight-go')fightGo(+id);
  else if(a==='arena-back'){if(ui.arena!=null)TW.focus=twSlot(ui.arena);ui.arena=null;window.scrollTo(0,0);render();}
  else if(a==='fight'){if(ui.fighting)return;var ar=$('#arena');if(ar&&window.BATTLE){fightBoss(+id);}else if(ar){ui.fighting=true;ar.classList.add('clash');setTimeout(function(){ui.fighting=false;fightBoss(+id);},750);}else fightBoss(+id);}
  else if(a==='pet-info'){ui.modal={type:'pet',id:id};render();}
  else if(a==='pet'){if(compOpen(achCount()).indexOf(id)<0)return;state.companion=id;var pc=COMP.LIST.filter(function(x){return x.id===id;})[0];toast((pc?pc.name+' joins you · ':'')+COMP.boostParts(petBoost(id)).join(' · '));commit();}
  else if(a==='bg'){var bb=bgById(id);if(bb&&bgOpen(bb)){state.bg=id;toast('Background: '+bb.name);commit();}}
  else if(a==='cq'){ui.cq=id;render();}
  else if(a==='saveq'){state=FEAT.toggleSaveQuote(state,id);commit();}
  else if(a==='uistyle'){state.ui=id;applyTheme();commit();}
  else if(a==='theme'){state.theme=id;state.themeChosen=true;applyTheme();commit();}
  else if(a==='jdate'){ui.jDate=id;ui.jEdit=null;render();}
  else if(a==='jweek'){ui.jDate=FEAT.addDays(ui.jDate||today(),+id);ui.jEdit=null;render();}
  else if(a==='mood'){ui.jMood=+id;render();}
  else if(a==='jemood'){ui.jEMood=+id;render();}
  else if(a==='jedit'){var je=state.journal.filter(function(x){return x.id===id;})[0];if(!je)return;ui.jEdit=id;ui.jEText=je.text;ui.jETags=(je.tags||[]).join(', ');ui.jEMood=je.mood;ui.jFocus={id:'je-text',s:je.text.length,e:je.text.length};render();}
  else if(a==='jcancel'){ui.jEdit=null;ui.jEText=null;ui.jETags=null;ui.jEMood=null;render();}
  else if(a==='jdel'){state=FEAT.journalDelete(state,id);ui.jEdit=null;commit();}
  else if(a==='export'){saveFile('herobit-backup-'+today()+'.json',JSON.stringify(state),'application/json');ui.importMsg='Backup saved to your downloads.';render();}
});
document.addEventListener('change',function(e){var t=e.target;if(!state)return;
  if(t.id==='s-name'){state.name=t.value.trim().slice(0,16)||'Hero';commit();}
  else if(t.matches('input[data-act="sub"]')){ui.qHop=t.checked?t.dataset.id:null;toggleSub(t.dataset.id,t.dataset.sid,t.checked);}
  else if(t.dataset&&t.dataset.pf){var pf=pjById(t.dataset.id);if(pf){var k=t.dataset.pf,v=t.value;if(k==='title'){v=v.trim().slice(0,80);if(!v)return;pf.title=v;}else if(k==='goal')pf.goal=v.trim().slice(0,600);else if(k==='due')pf.due=v||'';else if(k==='stat')pf.stat=v;else if(k==='effort')pf.effort=+v||3;commit();}}
  else if(t.matches('input[data-act="psub"]')){var p8=pjById(t.dataset.pid),t8=p8&&p8.tasks.filter(function(x){return x.id===t.dataset.tid;})[0],u8=t8&&(t8.subs||[]).filter(function(u){return u.id===t.dataset.sid;})[0];if(u8){u8.done=t.checked;commit();}}
  else if(t.matches('input[data-act="tsub"]')){var tk2=state.tasks.filter(function(x){return x.id===t.dataset.id;})[0],u2=tk2&&(tk2.subs||[]).filter(function(u){return u.id===t.dataset.sid;})[0];if(u2){u2.done=t.checked;commit();}}
  else if(t.id==='f-kind'||t.id==='f-effort'||(t.dataset&&t.dataset.req!==undefined))updatePrev();
  else if(t.id==='s-lang'){try{localStorage.setItem('ql-speech-lang',t.value);}catch(x){}if(DICT.on){var tg=DICT.target;dictStop();dictToggle(tg);}}
  else if(t.id==='ics-in'){var f2=t.files[0];if(!f2)return;var r2=new FileReader();r2.onload=function(){try{ui.icsMsg=icsImport(String(r2.result));commit();}catch(x){ui.icsMsg='That file could not be read as a calendar.';render();}};r2.readAsText(f2);}
  else if(t.id==='bk-in'){var f=t.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||!Array.isArray(o.quests))throw 0;state=normalize(o);state.updatedAt=Date.now();save(true);applyTheme();ui.importMsg='Backup restored.';render();}catch(x){ui.importMsg='That file is not a Herobit backup.';render();}};r.readAsText(f);}});
document.addEventListener('input',function(e){var t=e.target;if(t.id==='j-text'){ui.jDraft=t.value;if(DICT.on&&DICT.target==='j-text')DICT.base=t.value;}if(t.id==='j-tags')ui.jTags=t.value;if(t.id==='je-text')ui.jEText=t.value;if(t.id==='je-tags')ui.jETags=t.value;draftKeep();});
/* three skills at most on a habit or goal. One that already had more keeps them until he changes them */
document.addEventListener('change',function(e){var t=e.target;if(t.name==='stats'&&t.checked&&t.form&&t.form.querySelectorAll('input[name=stats]:checked').length>3){t.checked=false;toast('Three is the most. Tap one to swap it out');}});
document.addEventListener('submit',function(e){var f=e.target;e.preventDefault();if(!state)return;var kind=f.dataset.form;
  if(kind==='quest'){var title=f.elements.title.value.trim();if(!title){f.elements.title.focus();return;}
    var picked=[].slice.call(f.querySelectorAll('input[name=stats]:checked')).map(function(i){return i.value;});if(!picked.length){toast('Pick at least one skill');return;}
    var k=f.elements.kind.value,stat=picked[0],eff=+f.elements.effort.value,due=CAD[k]?'':f.elements.due.value,tm=k==='daily'&&f.elements.time?f.elements.time.value:'',dys=k==='daily'?[].slice.call(f.querySelectorAll('input[name=days]:checked')).map(function(i){return +i.value;}):[];if(dys.length>=7)dys=[];
    var anc=CAD[k]&&f.elements.anchor?f.elements.anchor.value.trim().slice(0,60):'';
    if(ui.editId){var q=byId(ui.editId);if(q){q.anchor=CAD[q.kind]?anc:'';q.title=title;q.stat=stat;q.stats=picked;q.effort=eff;q.due=due;q.time=tm;var rq=readReq(f,q.kind);q.lock=rq.lock;q.req=rq.req;if(q.kind==='daily')q.days=dys;var ntm=tmVal(f);if((q.tmin|0)!==ntm){q.tmin=ntm;delete state.timers['q'+q.id];}}}
    else{var n=mk(k,title,stat,eff);n.anchor=anc;n.stats=picked;n.due=due;n.time=tm;n.days=dys;var rq=readReq(f,k);n.lock=rq.lock;n.req=rq.req;n.tmin=tmVal(f);state.quests.push(n);if(CAD[k]){ui.hGoal=k;if(ui.tab==='plan')ui.tab='home';}else{ui.qtab=k;if(k==='main'){ui.open=ui.open||{};ui.open['q:'+n.id]=true;}if(ui.tab==='home')ui.tab='plan';}}
    ui.form=false;ui.editId=null;commit();}
  else if(kind==='event'){var et=f.elements.title.value.trim();if(!et){f.elements.title.focus();return;}var ed=f.elements.date.value;if(!ed){f.elements.date.focus();return;}
    var etm=f.elements.time.value||'',eend=f.elements.end?f.elements.end.value:'',emin=0;if(etm&&eend){var dm=(+eend.slice(0,2)*60+ +eend.slice(3,5))-(+etm.slice(0,2)*60+ +etm.slice(3,5));if(dm<=0)dm+=1440;emin=Math.min(1440,dm);}var ef=ui.evForm&&ui.evForm.id?evById(ui.evForm.id):null;
    var etmin=tmVal(f);if(ef){ef.title=et;ef.date=ed;ef.time=etm;ef.mins=emin;if((ef.tmin|0)!==etmin){ef.tmin=etmin;delete state.timers['e'+ef.id];}}else state.events.push({id:rid(),title:et,date:ed,time:etm,done:false,note:'',mins:emin,tmin:etmin});
    ui.pDate=ed;ui.pMonth=ed.slice(0,7);ui.pYear=+ed.slice(0,4);ui.evForm=null;if(!ef&&ui.tab==='home'&&(ui.hGoal||'daily')==='daily'&&ed!==today())toast('Event added for '+dayLabel(ed,true));commit();}
  else if(kind==='task'){var tt0=(f.elements.title.value||'').trim();if(!tt0){f.elements.title.focus();return;}state.tasks.push({id:rid(),title:tt0.slice(0,120),date:today(),done:false,size:f.elements.size?f.elements.size.value:'n',tmin:tmVal(f)});ui.focusTask=true;commit();}
  else if(kind==='tsub'){var tk4=state.tasks.filter(function(x){return x.id===f.dataset.id;})[0],v4=(f.elements.sub.value||'').trim();if(!tk4||!v4)return;tk4.subs=(tk4.subs||[]).concat([{id:rid(),title:v4.slice(0,80),done:false}]).slice(0,20);ui.tsOpen=tk4.id;ui.focusTsub=tk4.id;commit();}
  else if(kind==='pjnew'){var pt=(f.elements.title.value||'').trim();if(!pt){f.elements.title.focus();return;}var np={id:rid(),title:pt.slice(0,80),goal:(f.elements.goal.value||'').trim().slice(0,600),status:'active',due:f.elements.due.value||'',created:Date.now(),stat:f.elements.stat.value,effort:+f.elements.effort.value||3,doneAt:0,awarded:0,goldAwarded:0,ups:[],tasks:[]};pjLog(np,'Project started');state.projects.unshift(np);ui.pjNew=false;ui.projId=np.id;ui.focusPj='pjt-in';commit();}
  else if(kind==='pjtask'){var p5=pjById(f.dataset.pid),tv=(f.elements.title.value||'').trim();if(!p5||!tv)return;p5.tasks.push({id:rid(),title:tv.slice(0,120),done:false,st:'',due:f.elements.due.value||'',subs:[],ups:[]});ui.focusPj='pjt-in';commit();}
  else if(kind==='pjsub'){var p6=pjById(f.dataset.pid),t6=p6&&p6.tasks.filter(function(x){return x.id===f.dataset.tid;})[0],sv6=(f.elements.sub.value||'').trim();if(!t6||!sv6)return;t6.subs=(t6.subs||[]).concat([{id:rid(),title:sv6.slice(0,80),done:false}]).slice(0,30);ui.pjOpen=t6.id;ui.focusPj='pjsub-in';commit();}
  else if(kind==='pjup'){var p7=pjById(f.dataset.pid),tx7=(f.elements.txt.value||'').trim();if(!p7||!tx7){f.elements.txt.focus();return;}pjLog(p7,tx7.slice(0,400));toast('Update posted');commit();}
  else if(kind==='fz'){var qf=byId(f.dataset.id);if(!qf)return;var ff=f.elements.from.value,tt=f.elements.to.value;if(!ff||!tt||tt<ff){toast('Pick an end date after the start date');return;}
    qf.fz=(qf.fz||[]).concat([{f:ff,t:tt}]).slice(-12);ui.modal=null;toast('Frozen until '+dayLabel(tt));commit();}
  else if(kind==='stup'){var T2=stTarget({qid:f.dataset.qid,sid:f.dataset.sid||'',pid:f.dataset.pid||'',tid:f.dataset.tid||''});if(!T2)return;var rs=f.querySelector('input[name=st]:checked'),sv=rs?rs.value:'',tx=(f.elements.txt.value||'').trim();if(!sv&&!tx){f.elements.txt.focus();return;}
    if(sv===(T2.o.st||'')&&!tx){f.elements.txt.focus();return;}
    T2.o.ups=(T2.o.ups||[]).concat([{ts:Date.now(),st:sv,txt:tx.slice(0,400)}]).slice(-40);if(sv)T2.o.st=sv;toast('Status saved');commit();}
  else if(kind==='addsub'){var qq=byId(f.dataset.qid),v=f.elements.sub.value.trim();if(!qq||!v)return;qq.subs.push({id:rid(),title:v.slice(0,80),done:false});commit();var ns=document.querySelector('[data-form="addsub"][data-qid="'+qq.id+'"] input');if(ns)ns.focus();} /* keep typing: the next step */
  else if(kind==='journal'){var text=f.elements.text.value.trim();if(!text){f.elements.text.focus();return;}
    var tags=f.elements.tags.value.split(',').map(function(s){return s.trim();}).filter(Boolean),dk=ui.jDate||today(),mood=ui.jMood;
    var at=dk===today()?Date.now():new Date(dk+'T12:00:00').getTime();state=FEAT.journalAdd(state,text,mood,tags,at);
    var oL=lvl(),oX=state.xp,r=FEAT.applyJournalXp(state,dk,Date.now());state=r.state;if(r.award)afterApply(oX,oL,'Journal entry',potTrim(r.award.xp,r.award.stat),r.award.stat);ui.jDraft='';ui.jTags='';
    commit();}
  else if(kind==='jedit'){var etx=f.elements.text.value.trim();if(!etx){f.elements.text.focus();return;}var pt={text:etx};if(ui.jEMood)pt.mood=ui.jEMood;if(f.elements.tags)pt.tags=f.elements.tags.value.split(',').map(function(s){return s.trim();}).filter(Boolean);
    state=FEAT.journalEdit(state,f.dataset.id,pt);ui.jEdit=null;ui.jEText=null;ui.jETags=null;ui.jEMood=null;commit();}});

document.addEventListener('visibilitychange',function(){if(!V.inst)return;try{if(document.hidden){if(V.inst.pause)V.inst.pause();}else if(V.inst.resume)V.inst.resume();}catch(e){}});

function softRender(){var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;render();}
