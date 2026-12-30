/* Herobit: the companion reacting to today's habits, and shareable picture cards
   (level, streak, year in review, boss defeated). Loaded after app-onboard.js. */
'use strict';
/* ---------- the companion reacts to today, only ever encouraging ---------- */
function dayMood(){var t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),n=hs.length,d=hs.filter(function(i){return i.done;}).length,h=new Date().getHours(),
    slip=hs.some(function(i){return !i.done&&i.q.kind==='daily'&&streakState(i.q).grace;});
  var msg,lv=n?Math.min(4,Math.floor(4*d/n)):0;
  if(!state.quests.some(function(q){return q.kind==='daily';}))msg='Add a habit and I\'ll cheer you on.';
  else if(!n)msg='Nothing due today. Rest counts too.';
  else if(d===n)msg='All done today! I\'m proud of you.';
  else if(slip&&!d)msg='Yesterday slipped. Your streak is safe.';
  else if(d>0)msg=d+' of '+n+' done. Keep going!';
  else if(h<12)msg='Good morning! One small habit?';
  else if(h<18)msg='Start with the easiest one.';
  else msg='Still time for one small win today.';
  return {msg:msg,lv:lv,done:n>0&&d===n};}
/* The companion speaks now and then, in a floating box at the bottom of the screen (above the menu):
   - when the app opens and it has been quiet for BUB_GAP (a greeting that fits the day),
   - at three moments per day, each once: first habit done, halfway, everything done.
   The box slides up, stays for BUB_SHOW (3 seconds), then slides away; tapping it closes it. It lives outside the
   page that render() rebuilds, so switching tabs never brings it back or replays it. */
var BUB={t:0,rt:0,opened:false,el:null,msg:'',pending:null,pendAt:0},BUB_GAP=4*3600e3,BUB_SHOW=3000,BUB_RANK={start:0,first:1,half:2,done:3};
function bubGet(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function bubPut(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function bubBlocked(){return !state||s3Quiet('bub')||!!ui.modal||!!gateView()||TR.on||!!state.tickHint||/* first-tick pointer is up */(typeof SHEET!=='undefined'&&SHEET.open)||!!document.getElementById('lvup');}
function bubBox(){if(BUB.el)return BUB.el;var e=document.createElement('button');e.type='button';e.id='cbub';e.className='cbub';e.hidden=true;e.addEventListener('click',bubHide);document.body.appendChild(e);return (BUB.el=e);}
/* the level-up screen or the tour is showing: keep the message and show it once they are gone (within 30 s) */
function bubWait(msg){BUB.pending=msg;BUB.pendAt=Date.now();clearTimeout(BUB.rt);if(state&&!gateView())BUB.rt=setTimeout(bubCheck,700);}
function bubSay(msg){if(bubBlocked()){bubWait(msg);return;}BUB.msg=msg;var e=bubBox();bubPut('ql-bub',String(Date.now()));
  e.innerHTML='<span class="cbub-av" aria-hidden="true">'+petPic(state.companion)+'</span><span class="cbub-t" role="status">'+esc(msg)+'</span>';
  e.setAttribute('aria-label',msg+' Tap to close.');e.hidden=false;void e.offsetWidth;e.classList.add('in');
  document.body.style.setProperty('--bubh',e.offsetHeight+'px');document.body.classList.add('bub-on');
  clearTimeout(BUB.t);BUB.t=setTimeout(bubHide,BUB_SHOW);}
function bubHide(){clearTimeout(BUB.t);var e=BUB.el;if(!e||e.hidden){document.body.classList.remove('bub-on');return;}e.classList.remove('in');
  /* a toast stays lifted until the box has fully faded, so it never drops onto the fading box */
  setTimeout(function(){if(!e.classList.contains('in')){e.hidden=true;document.body.classList.remove('bub-on');}},320);}
/* runs after every screen update */
function bubCheck(){if(bubBlocked()){if(BUB.el&&!BUB.el.hidden){bubHide();bubWait(BUB.msg);}else if(BUB.pending)bubWait(BUB.pending);return;}
  if(BUB.pending){var pm=BUB.pending,fresh=Date.now()-BUB.pendAt<30000;BUB.pending=null;if(fresh)bubSay(pm);}
  var t=today(),hs=agenda(t).all.filter(function(i){return i.t==='h';}),n=hs.length,d=hs.filter(function(i){return i.done;}).length,
    step=!n?'':d===n?'done':d*2>=n?'half':d>0?'first':'start',seen=bubGet('ql-bubm').split('|'),best=seen[0]===t?(BUB_RANK[seen[1]]||0):0;
  if(step&&BUB_RANK[step]>best){bubPut('ql-bubm',t+'|'+step);
    if(BUB.opened){bubSay(step==='done'?'All done today! I\'m proud of you.':step==='half'?d+' of '+n+' done. Keep going!':'First one done. Nice start!');return;}}
  if(!BUB.opened){BUB.opened=true;if(Date.now()-(+bubGet('ql-bub')||0)>=BUB_GAP)bubSay(dayMood().msg);}}
/* back in the app after a long break: greet again (the Android app stays open in the background) */
document.addEventListener('visibilitychange',function(){if(document.hidden){bubHide();return;}if(Date.now()-(+bubGet('ql-bub')||0)>=BUB_GAP){BUB.opened=false;bubCheck();}});
function moodClass(){var m=dayMood();return ' mood'+m.lv+(m.done?' proud':'');}

/* ---------- share cards: a picture made on the phone, shared with the phone's own share sheet ---------- */
function shareData(kind,arg){var L=lvl(),name=state.name||'Hero',best=0,bestQ=null,yr=today().slice(0,4),act=(state.activity||[]).filter(function(a){return a.d.slice(0,4)===yr;}),
    hab=act.filter(function(a){return a.k==='habit';}).length,all=act.length,pd=0,d;
  state.quests.forEach(function(q){var s=liveStreak(q);if(s>best){best=s;bestQ=q;}});
  for(d=yr+'-01-01';d<=today();d=FEAT.addDays(d,1))if(dayPerfect(d))pd++;
  if(kind==='level')return {top:name+' reached',big:'LEVEL '+L,sub:heroTitle(),rows:[['Completed',fmtN(+state.totalCompleted||0)],['Bosses',bigDone()+'/10'],['Best streak',(function(n){return n+(n===1?' day':' days');})(state.bestStreak||best)]]};
  if(kind==='streak')return {top:name+' is on a',big:best+'-DAY',sub:'streak'+(bestQ?': '+bestQ.title:''),rows:[['Level',String(L)],['Completed',fmtN(+state.totalCompleted||0)],['Streak freezes',state.sfz+'/'+SFZ_MAX]]};
  if(kind==='year')return {top:name+'\'s',big:yr,sub:'year in Herobit',rows:[['Habits done',fmtN(hab)],['Perfect days',String(pd)],['Everything done',fmtN(all)],['Level',String(L)],['Bosses',bigDone()+'/10'],['Automatic habits',String((state.mastered||[]).length)]]};
  if(kind==='proof')return pfShare(arg);
  if(kind==='boss'){var b=BOSS.BOSSES[arg];return {top:name+' defeated',big:b?b.name.toUpperCase():'A BOSS',sub:'at level '+L,rows:[['Bosses',bigDone()+'/10'],['Completed',fmtN(+state.totalCompleted||0)]]};}
  return null;}
function mixWhite(c,t){var m=/^#?([0-9a-f]{6})$/i.exec(c.trim());if(!m){var r=/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c);if(!r)return '#c9c2ff';m=[0,((1<<24)+(+r[1]<<16)+(+r[2]<<8)+(+r[3])).toString(16).slice(1)];}var n=parseInt(m[1],16),f=function(v){return Math.round(v+(255-v)*t);};return 'rgb('+f(n>>16&255)+','+f(n>>8&255)+','+f(n&255)+')';}
function cssv(n,f){try{var v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();return v||f;}catch(e){return f;}}
function shareCanvas(kind,arg){var D=shareData(kind,arg),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),acc=cssv('--accent','#6c5ce7'),disp='"Barlow Condensed", "Arial Narrow", Arial, sans-serif',ui2='Inter, Arial, sans-serif';
  var bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#15122b');bg.addColorStop(1,'#07070d');g.fillStyle=bg;g.fillRect(0,0,W,H);
  var glow=g.createRadialGradient(W/2,430,40,W/2,430,620);glow.addColorStop(0,acc);glow.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.55;g.fillStyle=glow;g.fillRect(0,0,W,H);g.globalAlpha=1;
  g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=3;g.beginPath();g.arc(W/2,430,250,0,Math.PI*2);g.stroke();g.beginPath();g.arc(W/2,430,285,0,Math.PI*2);g.stroke();
  for(var i=0;i<48;i++){var a=i/48*Math.PI*2,r1=300,r2=i%4?312:330;g.beginPath();g.moveTo(W/2+Math.cos(a)*r1,430+Math.sin(a)*r1);g.lineTo(W/2+Math.cos(a)*r2,430+Math.sin(a)*r2);g.stroke();}
  g.textAlign='center';g.fillStyle='rgba(255,255,255,.75)';g.font='500 44px '+ui2;g.fillText(D.top,W/2,300);
  var fs=D.big.length>12?(D.big.length>20?78:104):170;g.fillStyle='#fff';g.font='600 '+fs+'px '+disp;
  var words=D.big.split(' '),lines=[],cur='';words.forEach(function(w){var t=cur?cur+' '+w:w;if(g.measureText(t).width>W-160&&cur){lines.push(cur);cur=w;}else cur=t;});lines.push(cur);
  var y0=470-((lines.length-1)*fs*0.95)/2;lines.forEach(function(l,k){g.fillText(l,W/2,y0+k*fs*0.95);});
  g.fillStyle=mixWhite(acc,.45);g.font='600 46px '+ui2;var sub=D.sub.length>40?D.sub.slice(0,39)+'…':D.sub;g.fillText(sub,W/2,y0+(lines.length-1)*fs*0.95+90);
  var rows=D.rows,cols=rows.length>3?3:rows.length,rh=170,top=830;
  rows.forEach(function(r,k){var cx=(k%cols+0.5)*(W-120)/cols+60,cy=top+Math.floor(k/cols)*rh;g.fillStyle='#fff';g.font='600 72px '+disp;g.fillText(r[1],cx,cy);g.fillStyle='rgba(255,255,255,.6)';g.font='500 32px '+ui2;g.fillText(r[0],cx,cy+48);});
  g.fillStyle='rgba(255,255,255,.85)';g.font='600 40px '+disp;g.fillText('HEROBIT',W/2,H-90);g.fillStyle='rgba(255,255,255,.5)';g.font='400 28px '+ui2;g.fillText('Turn your habits into a game',W/2,H-48);
  return c;}
function shareCard(kind,arg){var c=shareCanvas(kind,arg),name='herobit-'+kind+'-'+today()+'.png',text={level:'I reached level '+lvl()+' in Herobit!',streak:'My streak in Herobit',year:'My year in Herobit',boss:'Boss defeated in Herobit!',proof:'Small things, done every day'}[kind]||'Herobit';
  var FS=nPlug('Filesystem'),SH=nPlug('Share');
  if(FS&&SH){FS.writeFile({path:name,data:c.toDataURL('image/png').split(',')[1],directory:'CACHE'}).then(function(r){return SH.share({title:text,text:text,url:r.uri,dialogTitle:'Share your progress'});}).catch(function(){toast('Could not share the picture');});return;}
  c.toBlob(function(blob){var f=null;try{f=new File([blob],name,{type:'image/png'});}catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:text,text:text}).catch(function(){});return;}
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Picture saved to your downloads.');},'image/png');}
function shareCardHtml(){return '<div class="card" style="margin-top:12px"><span class="cap">Share your progress</span><p class="small muted" style="margin:4px 0 10px">Makes a picture you can post or send.</p><div class="row" style="flex-wrap:wrap"><button class="btn sm" data-act="share" data-id="level">My level</button><button class="btn sm" data-act="share" data-id="streak">My streak</button><button class="btn sm" data-act="share" data-id="year">My year</button></div></div>';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act="share"]');if(!b||!state)return;shareCard(b.dataset.id,b.dataset.arg!=null?+b.dataset.arg:null);});
