/* Life Questlog: hero backgrounds (unlocked by achievements), companion levels, and the achievement unlock card.
   Loaded after app-share.js. */
'use strict';

/* ---------- backgrounds ---------- */
function svgBg(svg){return "url('data:image/svg+xml,"+encodeURIComponent(svg).replace(/'/g,'%27')+"')";}
var BG_STARS='radial-gradient(1.2px 1.2px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 80px,#cfd8ff,transparent),radial-gradient(1.4px 1.4px at 200px 20px,#fff,transparent),radial-gradient(1px 1px at 280px 110px,#fff,transparent),radial-gradient(1px 1px at 60px 140px,#dfe6ff,transparent)';
var BGS=[
  {id:'dusk',name:'Night Sky',need:'',css:'radial-gradient(120% 90% at 50% 25%,#2a2650 0%,#0b0b14 72%)'},
  {id:'forest',name:'Moonlit Forest',need:'streak_7',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><path fill='#1d3b52' d='M0 300V190l20-40 20 40 15-55 22 55 18-35 18 35 20-70 24 70 16-45 18 45 22-60 22 60 16-38 18 38 20-62 22 62 18-44 20 44 14-30 17 30V300z'/><path fill='#07111b' d='M0 300V235l18-52 20 52 14-34 16 34 22-70 24 70 14-30 16 30 24-62 22 62 18-40 16 40 22-58 20 58 16-36 18 36 22-66 24 66 V300z'/></svg>")+' bottom/100% 70% no-repeat,radial-gradient(34px 34px at 76% 22%,#eef4ff 0 60%,rgba(238,244,255,.25) 70%,transparent 72%),radial-gradient(90% 60% at 76% 22%,rgba(140,180,230,.28),transparent 60%),'+BG_STARS+',linear-gradient(#0b1828 0%,#1f4460 70%,#33627e 100%)'},
  {id:'dawn',name:'Mountain Dawn',need:'quests_50',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><path fill='#4a2a4f' d='M0 300V170l60-60 50 45 70-95 60 70 40-30 60 55 60-40V300z'/><path fill='#26152e' d='M0 300V220l70-50 60 40 60-55 70 60 50-35 90 55V300z'/></svg>")+' bottom/100% 75% no-repeat,radial-gradient(60% 40% at 50% 62%,rgba(255,196,120,.75),transparent 70%),linear-gradient(#2a1838 0%,#7b3557 46%,#e27d5a 78%,#f2a96a 100%)'},
  {id:'forge',name:'Ember Forge',need:'chests_5',css:
    'radial-gradient(3px 3px at 30% 70%,#ffb14a,transparent),radial-gradient(2px 2px at 62% 54%,#ffd27a,transparent),radial-gradient(2.5px 2.5px at 44% 38%,#ff8a3d,transparent),radial-gradient(2px 2px at 78% 64%,#ffc16b,transparent),radial-gradient(2px 2px at 18% 46%,#ff9a4a,transparent),'+
    'radial-gradient(80% 45% at 50% 100%,rgba(255,110,30,.75),transparent 70%),radial-gradient(50% 30% at 50% 100%,rgba(255,200,90,.6),transparent 70%),linear-gradient(#120806,#2a0f08)'},
  {id:'stars',name:'Starfall',need:'level_25',css:
    BG_STARS+',radial-gradient(1px 1px at 160px 60px,#fff,transparent) 0 0/170px 170px,radial-gradient(1.3px 1.3px at 40px 100px,#ffe9ff,transparent) 0 0/130px 130px,radial-gradient(70% 50% at 30% 35%,rgba(190,80,220,.35),transparent 70%),radial-gradient(60% 50% at 75% 70%,rgba(80,120,255,.3),transparent 70%),linear-gradient(#06041a,#1a0f3c)'},
  {id:'blossom',name:'Blossom Hill',need:'journal_10',fit:1,img:'bg/sky-temples-b.webp',fill:'bg/sky-temples-b-fill.webp',pos:'center'},
  {id:'aurora',name:'Aurora',need:'perfect_days_7',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><path fill='#0d2a38' d='M0 300V230c70-25 130-20 200 0s140 15 200-10V300z'/></svg>")+' bottom/100% 50% no-repeat,radial-gradient(60% 18% at 35% 30%,rgba(90,255,180,.5),transparent 70%),radial-gradient(55% 16% at 62% 40%,rgba(120,255,200,.4),transparent 70%),radial-gradient(50% 20% at 70% 24%,rgba(170,110,255,.4),transparent 70%),'+BG_STARS+',linear-gradient(#030d17,#08202d)'},
  {id:'temple',name:'Sunken Temple',need:'boss_3',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><g fill='#06303a'><rect x='30' y='120' width='26' height='180'/><rect x='92' y='150' width='22' height='150'/><rect x='290' y='140' width='24' height='160'/><rect x='348' y='110' width='28' height='190'/><rect x='20' y='110' width='46' height='12'/><rect x='338' y='100' width='48' height='12'/></g></svg>")+' bottom/100% 85% no-repeat,repeating-linear-gradient(105deg,rgba(255,255,255,.05) 0 14px,transparent 14px 46px),radial-gradient(60% 40% at 50% 0%,rgba(140,255,240,.35),transparent 70%),linear-gradient(#0a4a52,#032026)'},
  {id:'lava',name:'Lava Peaks',need:'streak_30',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><path fill='#160504' d='M0 300V180l50-50 40 40 60-90 55 80 45-50 55 60 45-40 50 50V300z'/><path fill='#ff5a1f' opacity='.85' d='M0 300V270c60-10 120 10 200-4s150 6 200-6V300z'/></svg>")+' bottom/100% 80% no-repeat,radial-gradient(70% 40% at 50% 100%,rgba(255,90,30,.65),transparent 70%),linear-gradient(#1a0503 0%,#5a1408 55%,#a3300f 100%)'},
  {id:'ocean',name:'Ocean Sunset',need:'focus_10h',css:
    'repeating-linear-gradient(transparent 0 7px,rgba(255,200,150,.10) 7px 9px) bottom/100% 38% no-repeat,linear-gradient(#123552,#0a2238) bottom/100% 38% no-repeat,radial-gradient(40px 40px at 80% 58%,#ffd38a 0 62%,transparent 66%),radial-gradient(55% 30% at 80% 60%,rgba(255,170,100,.6),transparent 70%),linear-gradient(#1c2b4d,#b55a58 62%,#f0a35f)'},
  {id:'hall',name:'Golden Hall',need:'level_50',css:
    svgBg("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='none'><g fill='#2a210c'><rect x='18' y='40' width='34' height='260'/><rect x='348' y='40' width='34' height='260'/><rect x='86' y='70' width='24' height='230'/><rect x='290' y='70' width='24' height='230'/></g><g fill='#d9a632' opacity='.6'><rect x='18' y='40' width='3' height='260'/><rect x='348' y='40' width='3' height='260'/><rect x='86' y='70' width='2' height='230'/><rect x='290' y='70' width='2' height='230'/></g></svg>")+' center/100% 100% no-repeat,radial-gradient(55% 55% at 50% 45%,rgba(255,205,90,.45),transparent 70%),linear-gradient(#1a1306,#2f2309)'},
  {id:'void',name:'Void Rift',need:'boss_9',css:
    'radial-gradient(closest-side at 50% 42%,transparent 70%,rgba(190,120,255,.9) 74%,rgba(120,60,220,.4) 80%,transparent 88%) center/78% 70% no-repeat,radial-gradient(40% 35% at 50% 42%,rgba(140,70,255,.35),transparent 70%),'+BG_STARS+',linear-gradient(#030206,#0d0618)'},
  /* pixel-art scenes (bg/*.png, drawn by code) */
  {id:'whisperwood',name:'Whisperwood',need:'level_10',css:"linear-gradient(160deg,rgba(8,8,16,.55),transparent 42%),url('bg/whisperwood.png') center/cover no-repeat,#0b0b14"},
  {id:'fallen',name:'Fallen Kingdom',need:'boss_1',css:"url('bg/fallen-kingdom.png') center/cover no-repeat,#0b0b14"},
  {id:'crystal',name:'Crystal Hollow',need:'quests_100',css:"url('bg/crystal-hollow.png') center/cover no-repeat,#0b0b14"},
  {id:'ember',name:'Ember Depths',need:'chests_25',fit:1,img:'bg/ember-depths.webp',fill:'bg/ember-depths-fill.webp',pos:'center'},
  /* fit:1 = show the whole picture (contain) on any stage shape; the leftover space is a blurred, darkened copy (fill).
     shade:1 = bright picture: a soft dark fade behind the name, level and gold at the top of the stage (not on the swatch) */
  {id:'skytemple',name:'Sky Temples',need:'journal_50',fit:1,img:'bg/sky-temples.webp',fill:'bg/sky-temples-fill.webp',pos:'center'},
  {id:'moonlake',name:'Moonlake Keep',need:'perfect_days_30',fit:1,shade:1,img:'bg/moonlake-keep.webp',fill:'bg/moonlake-keep-fill.webp',pos:'center'},
  {id:'terrace',name:'Sunset Terrace',need:'all_skills_10',fit:1,shade:1,img:'bg/sunset-terrace.webp',fill:'bg/sunset-terrace-fill.webp',pos:'center'},
  {id:'gravewatch',name:'Gravewatch',need:'streak_100',px:1,css:"url('bg/gravewatch.png') center/cover no-repeat,#0b0b14"},
  {id:'rust',name:'Rust Horizon',need:'focus_100h',px:1,css:"url('bg/rust-horizon.png') center/cover no-repeat,#0b0b14"},
  {id:'frostspire',name:'Frostspire',need:'level_75',css:"url('bg/frostspire.png') center/cover no-repeat,#0b0b14"},
  {id:'valley',name:'Sunlit Valley',need:'first_weekly',fit:1,shade:1,img:'bg/sunlit-valley.webp',fill:'bg/sunlit-valley-fill.webp',pos:'center'},
  {id:'pier',name:'Lantern Pier',need:'journal_streak_7',fit:1,shade:1,img:'bg/lantern-pier.webp',fill:'bg/lantern-pier-fill.webp',pos:'center'},
  {id:'goldcave',name:'Golden Grotto',need:'legendary',css:"linear-gradient(160deg,rgba(8,8,16,.55),transparent 42%),url('bg/golden-cave.png') center/cover no-repeat,#0b0b14"},
  {id:'amethyst',name:'Amethyst Cavern',need:'skill_25',css:"url('bg/amethyst-cave.png') center/cover no-repeat,#0b0b14"}
];
BGS.forEach(function(b){if(b.fit)b.css="url('"+b.img+"') "+(b.pos||'center')+"/contain no-repeat,url('"+b.fill+"') center/cover no-repeat,#0b0b14";});
/* on the tall Hero stage the labels reach lower (XP text), so the fade does too */
function bgShade(a,z){return 'linear-gradient(rgba(8,8,16,.5),rgba(8,8,16,.45) '+a+'px,transparent '+z+'px),';}
(function(){var css=BGS.map(function(b){var sel='[data-bg="'+b.id+'"]';return '.stage3d'+sel+',.bgsw'+sel+'{background:'+b.css+(b.px?';image-rendering:pixelated':'')+'}'+(b.shade?'\n.stage3d'+sel+'{background:'+bgShade(56,110)+b.css+'}\n.stage3d.hero3d'+sel+'{background:'+bgShade(100,170)+b.css+'}':'')+
  (b.fit&&b.heroPos&&b.heroPos!==(b.pos||'center')?'\n.stage3d.hero3d'+sel+'{background-position:'+(b.shade?'0 0,':'')+b.heroPos+',center}':'');}).join('\n'),s=document.createElement('style');s.id='bg-css';s.textContent=css;document.head.appendChild(s);})();
function bgById(id){return BGS.filter(function(b){return b.id===id;})[0]||null;}
function bgOpen(b){return !b.need||!!(state&&state.achievements&&state.achievements[b.need]);}
function bgNow(){var b=bgById(state&&state.bg);return b&&bgOpen(b)?b.id:'dusk';}
function bgFor(achId){return BGS.filter(function(b){return b.need===achId;})[0]||null;}
function achNameOf(id){var a=FEAT.ACHIEVEMENTS.filter(function(x){return x.id===id;})[0];return a?a.name:id;}

/* ---------- companion levels ----------
   A companion earns the same XP you earn while it is with you. Level cap 30:
   level 2 within a day, 10 in about 2-3 weeks, 30 in about 5 months of daily play.
   Its bonus grows to 2.5x by level 30, and in boss fights it strikes every round
   for 6% (level 1) up to 25% (level 30) of your hit. */
var PET_MAX=30;
function petCum(L){var x=Math.max(0,L-1);return 6*x*x+33*x;}
function petXpOf(id){return +((state&&state.compXp)||{})[id]||0;}
function petLv(id){var xp=petXpOf(id),L=1;while(L<PET_MAX&&xp>=petCum(L+1))L++;return L;}
function petMult(L){return 1+1.5*(L-1)/(PET_MAX-1);}
function petPct(L){return 0.06+0.19*(L-1)/(PET_MAX-1);}
function petBoost(id){var b=COMP.boostOf(id)||{},m=petMult(petLv(id)),o={};Object.keys(b).forEach(function(k){o[k]=Math.round(b[k]*m*10)/10;});return o;}
function petProg(id){var L=petLv(id),xp=petXpOf(id);if(L>=PET_MAX)return {L:L,pct:100};var a=petCum(L),b=petCum(L+1);return {L:L,pct:Math.max(0,Math.min(100,Math.floor(100*(xp-a)/(b-a))))};}
function petObj(){var id=state&&state.companion;if(!id||compOpen(achCount()).indexOf(id)<0)return null;var c=COMP.LIST.filter(function(x){return x.id===id;})[0];return c?{name:c.name,pct:Math.round(petPct(petLv(id))*1000)/1000}:null;}
/* called from award(): the companion with you earns the same XP (and loses it again on an undo) */
function petGain(amount){var id=state&&state.companion;if(!amount||!id||compOpen(achCount()).indexOf(id)<0)return;var cx=state.compXp||(state.compXp={}),b4=petLv(id);
  cx[id]=Math.max(0,(+cx[id]||0)+amount);var L=petLv(id);
  if(amount>0&&L>b4){var p=COMP.boostParts(petBoost(id)).join(', ');setTimeout(function(){bubSay('Level '+L+(L>=PET_MAX?', max level!':'!')+' My bonus is now '+p+'.'+(L%10===0?' I hit harder in boss fights too.':''));},900);}}
/* called from fightBoss(): per-companion boss counters (fights, wins, total damage from its strikes) */
function petFought(hero,res){var id=state&&state.companion;if(!id||!hero||!hero.pet||!res)return;var cs=state.compStats||(state.compStats={}),s=cs[id]||(cs[id]={fights:0,wins:0,dmg:0});
  s.fights++;if(res.win)s.wins++;s.dmg+=Math.round((res.frames||[]).reduce(function(a,f){return a+(+f.pDealt||0);},0));}
function petStat(id){var s=((state&&state.compStats)||{})[id]||{};return {fights:+s.fights||0,wins:+s.wins||0,dmg:+s.dmg||0};}

/* ---------- companion detail (tap a companion in the Collection) ---------- */
var PET_BIO={
  chick:'A tiny fireball with feet. It cheeps at every boss like it is the final boss, and honestly, it believes that.',
  fox:'Speedruns every errand and keeps a "finder\'s fee" on all your gold. The tail is on fire. That is normal. Please stop asking.',
  wolf:'Plays solo queue on purpose. Howls at the moon, the fridge light and your streak counter, in that order.',
  owl:'Stays up way past bedtime reading strategy guides. Knows every shop discount and will not stop telling you about them.',
  hound:'Made of pure shadow and zero chill. Eats excuses for breakfast, and also your socks.',
  lion:'Wears its mane like a crown and its crits like a personality. Will absolutely strike a pose after every hit.',
  golem:'A walking wall with a crystal heart and the reaction time of a Monday. Tanks hits mostly by not noticing them.',
  griffin:'Half eagle, half lion, fully convinced it is the main character. Refuses to walk anywhere it could fly dramatically.',
  serpent:'A noodle made of lightning. Gets a bit zappier with every streak, and a lot smugger.',
  phoenix:'Has died more times than your worst speedrun and came back every time with better hair. Your potions taste faintly of campfire now.',
  dragon:'Sleeps on a pile of gold and calls it cardio. Counts every coin twice, just to be sure.',
  kraken:'An ancient horror from past the edge of the map, here mostly for the vibes. Has eight arms and still asks you to carry the loot.'
};
function petModal(m){var c=COMP.LIST.filter(function(x){return x.id===m.id;})[0];if(!c)return '<button class="btn full" data-act="close">Close</button>';
  var n=achCount(),ok=compOpen(n).indexOf(c.id)>=0,on=ok&&state.companion===c.id,L=petLv(c.id),xp=petXpOf(c.id),mx=L>=PET_MAX,a=petCum(L),z=mx?a:petCum(L+1),st=petStat(c.id);
  var row=function(k,v){return '<div class="cpd-r"><span class="muted">'+k+'</span><b class="num">'+v+'</b></div>';};
  var head='<div class="cpd-art'+(ok?'':' lockd')+'">'+COMP.render(c.id)+'</div><div class="disp cpd-n">'+(ok?esc(c.name):'???')+'</div>'+(ok?'<div class="cap cpd-t">'+esc(c.title)+'</div><p class="cpd-bio">'+esc(PET_BIO[c.id]||c.desc)+'</p>':'');
  if(!ok)return head+'<p class="cpd-bio">Still a mystery. Unlock it to find out who this is.</p><div class="cpd-box"><span class="cap">How to unlock</span><div style="font-weight:600;margin-top:4px">'+esc(c.hint)+'</div>'+
    '<div class="bar" style="margin:8px 0 4px"><i style="width:'+Math.min(100,Math.round(100*n/Math.max(1,c.unlockAt)))+'%"></i></div><div class="small muted num">'+Math.min(n,c.unlockAt)+' / '+c.unlockAt+' achievements</div></div>'+
    '<div class="cpd-st">'+row('Bonus at level 1',esc(COMP.boostParts(c.boost).join(' · ')))+'</div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';
  return head+'<div class="cpd-tag'+(on?' on':'')+'">'+(on?'With you':'Resting at camp')+'</div>'+
    '<div class="cpd-box"><div class="row sp"><span class="cap">Level</span><b class="num cpd-lv">'+L+' / '+PET_MAX+'</b></div><div class="bar" style="margin:8px 0 4px"><i style="width:'+(mx?100:petProg(c.id).pct)+'%"></i></div>'+
    '<div class="small muted num cpd-xp">'+(mx?'Max level':fmtN(Math.max(0,xp-a))+' / '+fmtN(z-a)+' XP to level '+(L+1))+'</div></div>'+
    '<div class="cpd-st">'+row('Total XP',fmtN(xp))+row('Bonus',esc(COMP.boostParts(petBoost(c.id)).join(' · ')))+row('Bonus strength',Math.round(petMult(L)*100)+'% of base')+
     row('Boss strike',Math.round(petPct(L)*100)+'% of your hit, every round')+row('Boss fights',fmtN(st.fights)+(st.fights?' · '+fmtN(st.wins)+' won':''))+row('Boss damage',fmtN(st.dmg))+'</div>'+
    (on?'':'<button class="btn pri full" data-act="pet" data-id="'+c.id+'" style="margin-top:12px">Set as companion</button>')+'<button class="btn full" data-act="close" style="margin-top:8px">Close</button>';}

/* ---------- the unlock card: what an achievement just gave you ---------- */
var CEL={q:[],el:null,t:0,on:false};
function celebrate(items){CEL.q.push(items);celNext();}
function celBlocked(){return !state||!!ui.modal||!!ui.fighting||(typeof LVHOLD!=='undefined'&&!!LVHOLD)||!!gateView()||TR.on||!!state.tickHint||/* held until the first tick or the pointer is dismissed */!!document.getElementById('lvup')||(typeof SHEET!=='undefined'&&SHEET.open);}
function celNext(){if(CEL.on||!CEL.q.length)return;if(celBlocked()){clearTimeout(CEL.t);CEL.t=setTimeout(celNext,800);return;}
  var c=CEL.q.shift(),e=CEL.el;if(!e){e=document.createElement('button');e.type='button';e.id='celeb';e.className='celeb';e.hidden=true;e.addEventListener('click',celHide);document.body.appendChild(e);CEL.el=e;}
  e.innerHTML='<span class="celeb-ic">'+ic('trophy')+'</span><span class="celeb-b"><span class="cap">'+esc(c.cap)+'</span><b>'+esc(c.title)+'</b>'+(c.sub?'<span class="small">'+esc(c.sub)+'</span>':'')+
    (c.gets&&c.gets.length?'<span class="celeb-g">'+c.gets.map(function(g){return '<span class="celeb-r">'+(g.bg?'<i class="bgsw" data-bg="'+g.bg+'"></i>':g.pet?'<i class="celeb-pet">'+COMP.render(g.pet)+'</i>':'')+esc(g.text)+'</span>';}).join('')+'</span>':'')+'</span>';
  e.setAttribute('aria-label',c.cap+': '+c.title+'. Tap to close.');e.hidden=false;CEL.on=true;void e.offsetWidth;e.classList.add('in');
  clearTimeout(CEL.t);CEL.t=setTimeout(celHide,c.gets&&c.gets.length?5500:4000);}
function celHide(){clearTimeout(CEL.t);var e=CEL.el;if(!e||!CEL.on)return;e.classList.remove('in');setTimeout(function(){e.hidden=true;CEL.on=false;celNext();},320);}
