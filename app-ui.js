/* Life Questlog: pop-ups, dictation, 3D viewer, render. Part 5 of 7, loaded in order by index.html; all parts share one global scope. */
'use strict';
/* ---------- modal ---------- */
var SHEETS={item:function(m){return itemSheet(m);},hstats:function(){return statSheet();},look:function(){return lookSheet();},boss:function(m){return bossSheet(m.id);},dkey:function(){return keySheet();},dinfo:function(){return towerSheet();}}; /* windows that slide up from the bottom */
function modalView(){var m=ui.modal;if(typeof juiceModal==='function'&&juiceModal(m))return ''; /* a chest that is still closed, see app-juice.js */if(!m)return '';var body='';
  if(m.type==='status'){body=statusModal(m);}
  else if(m.type==='freeze'){body=freezeModal(m);}
  else if(m.type==='pet'){body=petModal(m);}
  else if(m.type==='loot'){
    body=(typeof ITEMART!=='undefined'?'<div style="text-align:center;margin-bottom:6px">'+ITEMART.svg(/Monthly|Boss/.test(m.title||'')?'chest-gold':/Weekly|Echo/.test(m.title||'')?'chest-iron':'chest-wood',{size:96,open:true})+'</div>':'')+'<div class="cap" style="text-align:center;margin-bottom:10px">'+esc(m.title||'Chest opened')+(m.ids.length?' · '+m.ids.length+' item'+(m.ids.length>1?'s':''):'')+(m.note&&m.ids.length?' · '+esc(m.note):'')+'</div>'+(m.tip?'<p class="small muted" style="text-align:center;margin:-4px 0 10px">'+esc(m.tip)+'</p>':'')+(m.ids.length?'':'<div class="lootx disp">'+esc(m.note||'').split(', ').join('<br>')+'</div>')+'<div class="stack">'+m.ids.map(function(id,k){var i=findBag(id),ref=i>=0?state.inventory[i]:null;
      return '<div'+(m.juiced?'':' class="reveal" style="animation-delay:'+(k*0.25)+'s"')+'>'+(ref?itemHtml(ref,{vs:true,side:true,actions:'<div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="equip" data-id="'+id+'">Equip</button></div>'}):'<p class="small muted">Already moved or equipped.</p>')+'</div>';}).join('')+'</div><button class="btn full" data-act="close" style="margin-top:12px">'+(m.ids.length?'Keep all in Storage':'Nice')+'</button>';}
  else if(m.type==='door'){
    body='<div style="display:grid;place-items:center;gap:8px;text-align:center"><div class="cap">'+(m.first?'The key turns':'The door beyond')+'</div><div class="disp" style="font-size:24px">Beyond level 99</div><div class="small muted">The lock gives way and the door swings open. The road does not end at the top of the tower. Levels 100 to 149 are open, and '+realmOrder(true).length+' new bosses wait on the rocks above the tower. Your key stays with you.</div></div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='trophy'){var tr=state.trophies.filter(function(t){return t.boss===m.i;})[0],tb=BOSS.BOSSES[m.i];
    body='<div style="display:grid;place-items:center;gap:8px;text-align:center">'+trophyMedal(m.i,true,true)+'<div class="cap">Trophy</div><div class="disp" style="font-size:22px">'+esc(TROPHY[m.i].name)+'</div><div class="small muted">'+esc(TROPHY[m.i].q)+'</div><div class="small num">'+(tr&&tr.date?'Slain on '+esc(tr.date)+' at level '+tr.level+' in '+tr.rounds+' rounds':'Slain earlier')+'</div><div class="small muted">Just for fun. It adds no stats.</div></div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='odds'){var dk2=m.kind==='day',cur=Math.min(9,Math.floor((lvl()-1)/10)),lk=heroStats().luck,wmod=dk2?'daily':LOOT.WEEKLY_MODS,mine=LOOT.odds(lvl(),lk,wmod),rows='',bi;
    for(bi=0;bi<10;bi++){var lo=bi*10+1,o=LOOT.odds(lo,0,wmod);rows+='<tr'+(bi===cur?' class="me"':'')+'><td>'+lo+'–'+(bi===9?99:lo+9)+'</td>'+o.map(function(x){return '<td class="num">'+x.toFixed(1)+'%</td>';}).join('')+'<td class="num" style="color:'+MYTHIC_COLOR+'">'+LOOT.mythicOdds(lo,0,dk2?'daily':null).toFixed(2)+'%</td></tr>';}
    body='<div class="cap" style="text-align:center">Loot odds per item</div><div class="chips" style="margin:10px 0;justify-content:center"><button class="chip" data-act="odds" data-id="week" aria-pressed="'+!dk2+'">Weekly · 3 items</button><button class="chip" data-act="odds" data-id="day" aria-pressed="'+dk2+'">Daily · 1 item</button></div>'+
     '<table class="odds"><thead><tr><th>Level</th>'+LOOT.RARITIES.map(function(r){return '<th style="color:'+r.color+'">'+esc(['Cmn','Unc','Rare','Ultra','Legend'][LOOT.RARITIES.indexOf(r)])+'</th>';}).filter(function(h,i){return i<5;}).join('')+'<th style="color:'+MYTHIC_COLOR+'">Myth</th></tr></thead><tbody>'+rows+'</tbody></table>'+
     '<p class="small muted" style="margin:10px 0 4px">Your row (level '+lvl()+') is highlighted. With your Luck of '+(Math.round(lk*10)/10)+'% the real odds for you are: '+mine.map(function(x,k){return LOOT.RARITIES[k].label+' '+x.toFixed(1)+'%';}).join(', ')+'. Mythic '+LOOT.mythicOdds(lvl(),lk,dk2?'daily':null).toFixed(2)+'%.</p><p class="small muted">Mythic is rolled first. The other columns share what is left.'+(dk2?'':' Weekly chests never hold Common gear and lean toward Rare and better.')+'</p>'+
     (dk2?'<p class="small muted" style="margin:4px 0">Daily chests have their own pity: after '+PITY_DAY+' daily chests without a Rare or better, the next one is guaranteed ('+Math.min(PITY_DAY,state.dayPity|0)+'/'+PITY_DAY+').</p>':'<p class="small muted" style="margin:4px 0">Pity: after '+PITY_WEEK+' weekly chests without a Rare or better, the next weekly chest is guaranteed one ('+Math.min(PITY_WEEK,state.pity.chestsSinceRare)+'/'+PITY_WEEK+').</p>')+
     '<button class="btn full" data-act="close" style="margin-top:12px">Close</button>';}
  else if(m.type==='fight')body=fightResult(m);
  else if(SHEETS[m.type]){body=SHEETS[m.type](m);if(!body){ui.modal=null;return '';}
    var pop=!m.seen;m.seen=true; /* slides up once, not again when something on it changes */
    return '<div class="modal bsheet'+(pop?' pop':'')+(m.type==='look'?' lookm':m.type==='boss'?' bossm':'')+'" data-act="close-bg"><div role="dialog" aria-modal="true"'+(m.type==='boss'?' aria-label="'+(bUnlocked(m.id)?esc(BOSS.BOSSES[m.id].name):'Boss not reached yet')+'"':'')+' data-k="'+esc(m.type+(m.id||''))+'">'+body+'</div></div>';}
  return '<div class="modal" data-act="close-bg"><div role="dialog" aria-modal="true">'+body+'</div></div>';}

/* ---------- dictation (speech to text) ---------- */
var DICT={rec:null,on:false,base:'',target:'',fails:0};
function dictSR(){return window.SpeechRecognition||window.webkitSpeechRecognition||null;}
function dictLang(){var l='';try{l=localStorage.getItem('ql-speech-lang')||'';}catch(e){}return l||navigator.language||'en-US';}
function dictSync(){var on=DICT.on;[].forEach.call(document.querySelectorAll('[data-act=dict]'),function(b){var mine=b.dataset.id===DICT.target;b.setAttribute('aria-pressed',String(on&&mine));var l=b.querySelector('.dl');if(l)l.textContent=on&&mine?'Listening... tap to stop':'Speak';});}
function dictSet(txt){var ta=$('#'+DICT.target);if(ta)ta.value=txt;if(DICT.target==='j-text')ui.jDraft=txt;}
function dictStop(){DICT.on=false;try{if(DICT.rec){DICT.rec.onend=null;DICT.rec.stop();}}catch(e){}DICT.rec=null;dictSync();}
function dictRun(){var SR=dictSR(),ta=$('#'+DICT.target);if(!SR||!ta||!DICT.on)return;
  var r=new SR();r.lang=dictLang();r.interimResults=true;r.continuous=false;DICT.base=ta.value;DICT.rec=r;
  r.onresult=function(e){DICT.fails=0;var fin='',tmp='';for(var i=e.resultIndex;i<e.results.length;i++){var t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t;}
    var sep=DICT.base&&!/\s$/.test(DICT.base)?' ':'';
    if(fin){DICT.base=DICT.base+sep+fin.trim();dictSet(DICT.base);}else if(tmp)dictSet(DICT.base+sep+tmp.trim());};
  r.onerror=function(e){var c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed'){toast('Microphone is blocked. Allow it in the browser site settings.');dictStop();}else if(c==='network'){toast('Speech needs an internet connection.');dictStop();}else if(c==='language-not-supported'){toast('That language is not supported here.');dictStop();}};
  r.onend=function(){if(!DICT.on)return;if(++DICT.fails>40){dictStop();return;}setTimeout(function(){if(DICT.on&&!DICT.rec||DICT.on)dictRun();},150);};
  try{r.start();}catch(x){dictStop();}}
function dictToggle(target){if(!dictSR()){toast('Speech input is not supported in this browser. Try the microphone key on your keyboard.');return;}
  if(DICT.on&&DICT.target===target){dictStop();return;}dictStop();DICT.target=target;DICT.on=true;DICT.fails=0;dictSync();dictRun();}
function micBtn(target){if(!dictSR())return '<p class="small muted" style="margin:6px 0">Voice input is not available in this browser. Use the microphone key on your phone keyboard instead.</p>';
  var l=dictLang(),opts=[['en-US','English (US)'],['en-GB','English (UK)'],['nl-NL','Nederlands']];if(!opts.some(function(o){return o[0]===l;}))opts.unshift([l,l]);
  return '<div class="row mic"><button type="button" class="btn sm" data-act="dict" data-id="'+target+'" aria-pressed="false">'+ic('mic')+'<span class="dl">Speak</span></button><select id="s-lang" aria-label="Speech language">'+selO(opts,l)+'</select></div>';}

/* ---------- 3D viewer (optional, guarded) ---------- */
var V={inst:null,host:null,bad:0,pic:null,picSig:''};
function viewerOk(){try{return V.bad<2&&!!(window.VIEWER&&typeof VIEWER.supported==='function'&&VIEWER.supported()&&typeof VIEWER.create==='function'&&typeof HERO.tierForLevel==='function');}catch(e){return false;}}
function viewerDetach(){if(V.host&&V.host.parentNode)V.host.parentNode.removeChild(V.host);}
function viewerDestroy(){try{if(V.inst&&V.inst.destroy)V.inst.destroy();}catch(e){}viewerDetach();V.inst=null;V.host=null;}
function heroFixed(){var v=(COMP.skinVars(state.skin,'dark'))||{};return {accent:v['--hero-accent']||'#e7b33f',cloth:v['--hero-cloth']||'#14161d',cloth2:v['--hero-cloth-2']||'#262b3a',metal:v['--hero-metal']||'#aab3c2',bg:'#0c0c10'};}
function heroVarsStyle(){var c=heroFixed();return '--hero-accent:'+c.accent+';--hero-cloth:'+c.cloth+';--hero-cloth-2:'+c.cloth2+';--hero-metal:'+c.metal+';';}
function cssVar(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}
/* what the 3D hero wears: per slot the kind of item (GEARICON), rarity, name and a seed that stays the same for that item */
function heroCfg(){var g=gearMap(),eq={};SLOTS.forEach(function(s){var it=g[s];eq[s]=it?{kind:GEARICON.kind(it),rarity:it.rarity,name:it.name,seed:it.mythic||it.name}:null;});
  return {tier:HERO.tierForLevel(lvl()),equipped:eq,companion:ui.tab==='home'&&petAway()?null:state.companion,theme:'dark',world:bgNow(),look:lookCfg(),colors:heroFixed()};}
/* set() only logs its own errors, so look whether a hero really stands there */
function viewerDrew(inst){try{return !inst._dbg||!!inst._dbg().hero;}catch(e){return false;}}
function viewerLive(on){var st=$('#viewer3d');if(st)st.classList.toggle('live',on);}
function vSpin(){return !!ui.vRot&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);}
/* is this point on the companion? It always stands at the same spot beside the hero (SPOT in hero3d/parts/pets) */
function vOnPet(x,y){try{var r=V.host.getBoundingClientRect(),a=V.inst.spot(1.04,.5,.41),b=V.inst.spot(1.04,1.05,.41);
  return Math.hypot(x-r.left-a[0],y-r.top-a[1])<Math.max(24,Math.hypot(a[0]-b[0],a[1]-b[1]));}catch(e){return false;}}
/* the picture of the world lies exactly under the 3D hero, also when he comes closer */
function vView(v){var st=V.host&&V.host.closest('.stage3d')||V.mount;if(st)bgPut(st,v);}
/* touch on the hero: drag turns him, he starts turning again by himself after a while. On the Hero tab a tap on the
   companion opens its window and a double tap puts him straight; zooming is off there, so he never grows under the gear tiles */
function vTouch(host){var d=null,last=0,on=function(){return !!host.closest('.hstage');};
  host.addEventListener('wheel',function(e){if(on())e.stopPropagation();},true);
  host.addEventListener('pointerdown',function(e){if(on()&&!e.isPrimary){e.stopPropagation();d=null;return;}clearTimeout(V.back);d={x:e.clientX,y:e.clientY,t:e.timeStamp};},true);
  ['pointerup','pointercancel'].forEach(function(n){host.addEventListener(n,function(e){clearTimeout(V.back);V.back=setTimeout(function(){if(V.inst&&V.host===host)V.inst.setAutoRotate(vSpin());},4000);
    var s=d;d=null;if(n!=='pointerup'||!s||!on()||Math.hypot(e.clientX-s.x,e.clientY-s.y)>8||e.timeStamp-s.t>400)return;
    if(petObj()&&vOnPet(e.clientX,e.clientY)){ui.modal={type:'pet',id:state.companion};render();return;}
    if(last&&e.timeStamp-last<350){last=0;V.inst.setAutoRotate(vSpin());V.inst.resetView();}else last=e.timeStamp;});});}
function viewerSync(){var stage=$('#viewer3d');if(!stage||!viewerOk()){viewerDestroy();return;}
  try{
    if(!V.inst){var host=document.createElement('div');host.className='v3host';stage.appendChild(host);V.mount=stage;
      var inst=VIEWER.create(host,{theme:'dark',onView:vView});V.mount=null;
      if(!inst){V.bad++;host.parentNode&&host.parentNode.removeChild(host);return;}
      V.inst=inst;V.host=host;V.lost=false;if(inst.setAutoRotate)inst.setAutoRotate(vSpin());vTouch(host);
      /* the phone can take the graphics memory back: show the flat hero until it returns */
      host.addEventListener('webglcontextlost',function(){if(V.host===host){V.lost=true;viewerLive(false);bgFlat();}},true);
      host.addEventListener('webglcontextrestored',function(){if(V.host===host){V.lost=false;viewerLive(true);V.inst.refit();}},true);}
    else stage.appendChild(V.host);
    V.inst.set(heroCfg());if(V.inst.refit)V.inst.refit();
    if(!viewerDrew(V.inst))throw new Error('no hero');
    if(!V.lost)viewerLive(true);
<<<<<<< HEAD
  }catch(e){V.bad++;viewerDestroy();viewerLive(false);}}
/* a still picture of the 3D hero, turned towards the boss, for the tower and the arena ([data-hero]). Made once per outfit, after the screen is up; the flat hero stands in when it fails */
function heroPicSync(){var all=function(){return [].slice.call(document.querySelectorAll('[data-hero]'));};if(!all().length)return;
  var c=heroCfg();c.companion=null;var sig=JSON.stringify(c);
  function put(u){all().forEach(function(b){if(b.getAttribute('data-has')===sig+!!u)return;b.setAttribute('data-has',sig+!!u);b.innerHTML=u?'<img class="a-h3d" src="'+u+'" alt="">':heroSvg();});}
  if(!viewerOk())return put(null);if(V.picSig===sig)return put(V.pic);
  if(V.picWait)return;V.picWait=1;
  setTimeout(function(){V.picWait=0;if(V.inst||!all().length)return;var h=document.createElement('div'),i=null;h.style.cssText='position:fixed;left:-999px;top:0;width:200px;height:260px;visibility:hidden';document.body.appendChild(h);
    try{i=VIEWER.create(h,{theme:'dark'});if(i){i.pause();i.setAutoRotate(false);i.set(c);i.setAzimuth(-.6);var u=viewerDrew(i)?i.snapshot():'';V.pic=/^data:image\/png/.test(u)?u:null;}else V.pic=null;}catch(e){V.pic=null;}V.picSig=sig;put(V.pic);
    try{if(i)i.destroy();}catch(e){}h.remove();},ui.arena!=null?60:700);} /* on the tower the page comes first, then the hero steps in */
=======
  }catch(e){V.bad++;viewerDestroy();viewerLive(false);bgFlat();}}
/* a still picture of the 3D hero, turned towards the boss, for the battle screen. Made once per outfit, after the screen is up; the flat hero stays when it fails */
function heroPicSync(){var box=document.querySelector('.a-hero');if(!box||!viewerOk())return;
  var c=heroCfg();c.companion=null;c.world='';var sig=JSON.stringify(c);
  function put(){var b=document.querySelector('.a-hero');if(b&&V.pic)b.innerHTML='<img class="a-h3d" src="'+V.pic+'" alt="">';}
  if(V.picSig===sig){if(V.pic)put();return;}
  if(box.dataset.wait)return;box.dataset.wait='1';
  setTimeout(function(){if(V.inst||!document.querySelector('.a-hero'))return;var h=document.createElement('div'),i=null;h.style.cssText='position:fixed;left:-999px;top:0;width:200px;height:260px;visibility:hidden';document.body.appendChild(h);
    try{i=VIEWER.create(h,{theme:'dark'});if(i){i.pause();i.setAutoRotate(false);i.set(c);i.setAzimuth(-.6);var u=viewerDrew(i)?i.snapshot():'';V.pic=/^data:image\/png/.test(u)?u:null;V.picSig=sig;put();}}catch(e){V.picSig=sig;V.pic=null;}
    try{if(i)i.destroy();}catch(e){}h.remove();},60);}
>>>>>>> 1657157e4493d4ad536303d1627a4a5a5edb2146

/* ---------- render ---------- */
/* Unsaved text boxes: the input listener keeps their text in ui, so any render (timer, tick, commit, a button) puts it back. jKeep notes which one has focus and where the caret is; jRestore refills and refocuses after the page is rebuilt. */
var JFIELDS={'j-text':'jDraft','j-tags':'jTags','je-text':'jEText','je-tags':'jETags','fb-text':'fbText'};
function jKeep(){var a=document.activeElement;if(a&&JFIELDS[a.id]&&!ui.jFocus){try{ui.jFocus={id:a.id,s:a.selectionStart,e:a.selectionEnd};}catch(x){ui.jFocus={id:a.id};}}}
function jRestore(){Object.keys(JFIELDS).forEach(function(id){var el=document.getElementById(id),v=ui[JFIELDS[id]];if(el&&typeof v==='string'&&el.value!==v)el.value=v;});
  var f=ui.jFocus;ui.jFocus=null;if(!f)return;var el=document.getElementById(f.id);if(!el)return;try{el.focus({preventScroll:true});if(f.s!=null)el.setSelectionRange(f.s,f.e);}catch(x){}}
/* filled menu icons: they stay clear at a small size */
var NAVIC={dungeon:'M12 1.800l8.700 10.200L12 22.200 3.300 12zm0 5.700L8.100 12l3.900 4.500 3.900-4.500z',
  plan:'M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2zm4.800 12.900l6.100-6.100-1.600-1.600-4.500 4.500-2.100-2.100-1.600 1.600z',
  home:'M12 2.500l9.500 8.300-1.600 1.800-.9-.8V20a1.500 1.500 0 01-1.500 1.500H14V15h-4v6.500H6.500A1.500 1.500 0 015 20v-8.200l-.9.8-1.600-1.800z',
  hero:'M12 2.500a7.500 7.500 0 017.500 7.500v7l-4 4.500V14H13v-3h3.500V9.300h-9V11H11v3H8.500v7.500l-4-4.500v-7A7.500 7.500 0 0112 2.500z',
  more:'M4.300 5h15.400a1.300 1.300 0 010 2.600H4.300a1.300 1.300 0 010-2.600zm0 5.700h15.400a1.300 1.300 0 010 2.600H4.300a1.300 1.300 0 010-2.600zm0 5.700h15.400a1.300 1.300 0 010 2.600H4.300a1.300 1.300 0 010-2.600z'};
function render(){
  if(!state){$('#app').innerHTML='<p class="muted">Loading your hero...</p>';return;}
  var gate=gateView();if(gate){viewerDetach();tourEnd(true);$('#app').innerHTML=gate;return;}
  var t=ui.tab,sub=ui.sub,html='';
  if(t==='more'&&sub){html={journal:journalView,weeklog:weeklogView,focus:focusView,ach:achView,coll:collView,quotes:quotesView,stats:statsView,suggest:sugView,settings:settingsView,shop:shopView,projects:projectsView,guide:guideView,feedback:feedbackView}[sub]();}
  else html={home:homeView,plan:planView,dungeon:dungeonView,hero:heroView,more:moreView}[t]();
  var navs=[['dungeon','Dungeon'],['plan','Quests'],['home','Home'],['hero','Hero'],['more','More']];
  viewerDetach();jKeep();
  var bs=$('.bsheet>div'),bsi=$('.bw-in'),biy=bsi?bsi.scrollTop:0,bsk=bs?bs.getAttribute('data-k'):'',bsy=bs?bs.scrollTop:0; /* an open sheet keeps its place */
  var twy=window.scrollY;
  $('#app').innerHTML=timerBanner()+html+
   '<nav class="nav" aria-label="Main"><div>'+navs.map(function(n){var lk=n[0]==='dungeon'&&!unlocked('dungeon');return '<button class="nb'+(n[0]==='home'?' mid':'')+(lk?' lk':'')+'" data-act="tab" data-id="'+n[0]+'"'+(ui.tab===n[0]?' aria-current="page"':'')+' aria-label="'+n[1]+'"><i class="nbi"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+NAVIC[n[0]]+'"/></svg></i><span>'+n[1]+'</span></button>';}).join('')+'</div></nav>'+modalView();
  towerSync(twy);bfitAll($('#app'));jRestore();
  if(bsy&&(bs=$('.bsheet>div'))&&bs.getAttribute('data-k')===bsk)bs.scrollTop=bsy;
  if(biy&&(bs=$('.bsheet>div'))&&bs.getAttribute('data-k')===bsk&&(bsi=$('.bw-in')))bsi.scrollTop=biy;
  tourMaybe();
  lvHeld();streakCheck();
  bubCheck();
  if(typeof loreCheck==='function')loreCheck();
  introCheck();
  if(typeof newPaint==='function')newPaint();
  ui.flash=false;
  if(ui.focusPj){var fp=document.getElementById(ui.focusPj);if(fp)fp.focus();ui.focusPj=null;}
  if(ui.focusTsub){var ti2=document.getElementById('tsub-in');if(ti2)ti2.focus();ui.focusTsub=null;}
  if(ui.focusTask){var ti=document.querySelector('[data-form=task] input');if(ti)ti.focus();ui.focusTask=false;}
  if(DICT.on){if(!$('#'+DICT.target))dictStop();else dictSync();}
<<<<<<< HEAD
  if((ui.tab==='hero'||ui.tab==='home')&&!ui.sub)viewerSync();else{viewerDestroy();if(ui.tab==='dungeon'&&!ui.sub)heroPicSync();}
=======
  if((ui.tab==='hero'||ui.tab==='home')&&!ui.sub){viewerSync();bgFlat();}else{viewerDestroy();if(ui.tab==='dungeon'&&!ui.sub&&ui.arena!=null)heroPicSync();}
>>>>>>> 1657157e4493d4ad536303d1627a4a5a5edb2146
  var sg=document.querySelector('.sg[aria-pressed=true]'),sc=document.querySelector('.seg');if(sg&&sc)sc.scrollLeft=Math.max(0,sg.offsetLeft-(sc.clientWidth-sg.offsetWidth)/2);
  if(ui.evForm){var ef=$('#e-title');if(ef&&!ef.dataset.focused){ef.focus();ef.dataset.focused=1;}}
  if(ui.form){var f=$('#f-title');if(f&&!f.dataset.focused){f.focus();f.dataset.focused=1;}updatePrev();}
  clearInterval(tick);var tm=(sub==='focus'&&t==='more')?readTimer():null;
  if(tm)tick=setInterval(function(){var now=Date.now(),x=readTimer();if(!x){clearInterval(tick);return;}var rem=FEAT.remaining(x.start,x.minutes,now,pausedMs(x,now)),c=$('#clock');if(c)c.textContent=FEAT.fmtClock(rem);if(rem<=0&&!x.pausedAt){clearInterval(tick);fFinish(true);}},1000);
}
function updatePrev(){var f=$('[data-form=quest]');if(!f)return;var kind=f.elements.kind.value,xp=UNIT[kind]*(+f.elements.effort.value),p=$('#f-prev');
  if(p)p.textContent=CAD[kind]?'Reward: '+fxs(xp)+' XP each '+PER[kind]+' (every chosen skill gets the full amount), up to +50% with a streak.':'Reward: '+fxs(xp)+' XP when you claim it, plus '+fxs(SUB_XP)+' XP per step.';
  var nc=$('#f-ncap');if(nc)nc.textContent=capF(kNoun(kind))+' name';var fsb=$('#f-sub');if(fsb&&!ui.editId)fsb.textContent='Add '+kNoun(kind);var aw=$('#anc-wrap');if(aw)aw.hidden=!CAD[kind];var dw=$('#due-wrap');if(dw)dw.hidden=!!CAD[kind];var tw=$('#time-wrap');if(tw)tw.hidden=kind!=='daily';var yw=$('#days-wrap');if(yw)yw.hidden=kind!=='daily';reqVis(f,kind);}

