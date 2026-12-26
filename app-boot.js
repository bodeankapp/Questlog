/* Herobit: start-up. Part 7 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- boot ---------- */
state=load();if(!state)state=normalize(seed());ui.seenLv=lvl();draftBack();if(!setSt().on&&setsOpen())state.sets.on=2; /* had a mythic before sets were a thing to unlock */
applyTheme();try{commit();}catch(e){render();} /* check achievements against the saved history on every start */
document.addEventListener('input',function(e){var t=e.target;if(!t||!t.id||t.id.indexOf('fz-')!==0)return;var dn=$('#fz-days'),fr=$('#fz-from'),to=$('#fz-to');if(!dn||!fr||!to||!fr.value)return;if(t.id==='fz-days'){var n=Math.max(1,Math.min(365,+dn.value||0));if(dn.value!=='')to.value=FEAT.addDays(fr.value,n-1);}else if(to.value&&to.value>=fr.value){dn.value=Math.round((new Date(to.value+'T12:00:00')-new Date(fr.value+'T12:00:00'))/864e5)+1;}});
setInterval(tmCheck,1000);document.addEventListener('visibilitychange',function(){tmCheck();if(!document.hidden&&state&&touchLogin())commit();});tmCheck();
if('serviceWorker' in navigator&&!isNative())window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
(cloudOn()&&CL.session?clSync(false).then(function(){if(S3.on&&S3.step==='wait')render();}):Promise.resolve()).then(bossBack); /* after the account, so the two never argue */
try{localStorage.removeItem(TKEY);}catch(e){} /* left by the old focus timer */
liveReady();liveNote();iosFirst();
if(state.curveNote)setTimeout(function(){delete state.curveNote;save();toast('Levels are bigger now. You kept your level and your progress.',true);},3500);
setTimeout(function(){widgetTicks();nativeAfter();updCheck(true);},1500);
window.__ql={get state(){return state;},set state(v){state=v;},render:render,commit:commit};
