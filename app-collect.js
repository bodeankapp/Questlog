/* Herobit: hero backgrounds (unlocked by achievements), companion levels, and the achievement unlock card.
   Loaded after app-share.js. */
'use strict';

/* ---------- backgrounds ---------- */
/* every background is a world built from the hero's own low-poly kit and rendered with his camera and light (hero3d/worlds/<id>.js,
   node hero3d/dev/world.mjs <id> -> bg/w-<id>.webp, and -s.webp for the lists). WPIC says where in such a picture the hero stands: x,y = the point between his feet,
   u = pixels per unit there (he is 3.2 units tall). bgPut() lays the picture so that this point and size match the 3D hero. */
var WPIC={w:1600,h:960,u:160,x:800,y:756};
var BGS=[
  {id:'dusk',name:'Night Sky',need:''},
  {id:'forest',name:'Moonlit Forest',need:'streak_7'},
  /* the nine worlds of the sets (set = its set). Opened by an achievement like the others; the armour's own weapon waits somewhere in the picture: tr = [x,y,size] of that place, in units from the hero's feet */
  {id:'set-snooze',name:'First Sunrise',need:'perfect_day',set:'snooze',tr:[-2.8,1.3,1.0]},
  {id:'set-drake',name:'Dragon\'s Doorstep',need:'taskmaster',set:'drake',tr:[-2.45,1.35,.95]},
  {id:'set-hydra',name:'Silent Grove',need:'quote_saver',set:'hydra',tr:[-2.1,2.1,.95]},
  {id:'set-golem',name:'The Big Door',need:'well_rounded',set:'golem',tr:[-2.3,1.7,.95]},
  {id:'set-wraith',name:'Midnight Gate',need:'sk_pday_7',set:'wraith',tr:[-2.2,1.25,1.0]},
  {id:'set-critic',name:'Winged Heart',need:'journal_25',set:'critic',tr:[-1.8,1.3,1.0]},
  {id:'set-behemoth',name:'Sleeping Volcano',need:'sk_pmonth_1',set:'behemoth',tr:[-1.85,1.4,1.0]},
  {id:'set-sunk',name:'The Last Dive',need:'skill_50',set:'sunk',tr:[2.7,2.0,1.0]},
  {id:'set-oldself',name:'Edge of Everything',need:'sk_login_90',set:'oldself',tr:[-1.87,1.1,1.0]},
  {id:'dawn',name:'Mountain Dawn',need:'quests_50'},
  {id:'temple-sky',name:'Skylight Temple',need:'streak_3'},
  {id:'temple-crystal',name:'Emerald Sanctum',need:'sk_login_7'},
  {id:'temple-path',name:'Path of Elements',need:'boss_5'},
  {id:'temple-ivy',name:'Ivy Throne',need:'sk_login_30'},
  {id:'temple-night',name:'Hall of Night Fires',need:'quests_500'},
  {id:'forge',name:'Ember Forge',need:'chests_5'},
  {id:'stars',name:'Starfall',need:'level_25'},
  {id:'blossom',name:'Blossom Hill',need:'journal_10'},
  {id:'aurora',name:'Aurora',need:'perfect_days_7'},
  {id:'temple',name:'Sunken Temple',need:'boss_3'},
  {id:'lava',name:'Lava Peaks',need:'streak_30'},
  {id:'ocean',name:'Ocean Sunset',need:'quests_250',old:'focus_10h'},
  {id:'hall',name:'Golden Hall',need:'level_50'},
  {id:'void',name:'Void Rift',need:'boss_9'},
  {id:'whisperwood',name:'Whisperwood',need:'level_10'},
  {id:'fallen',name:'Fallen Kingdom',need:'boss_1'},
  {id:'crystal',name:'Crystal Hollow',need:'quests_100'},
  {id:'ember',name:'Ember Depths',need:'chests_25'},
  {id:'skytemple',name:'Sky Temples',need:'journal_50'},
  {id:'moonlake',name:'Moonlake Keep',need:'perfect_days_30'},
  {id:'terrace',name:'Sunset Terrace',need:'all_skills_10'},
  {id:'gravewatch',name:'Gravewatch',need:'streak_100'},
  {id:'rust',name:'Rust Horizon',need:'quests_1000',old:'focus_100h'},
  {id:'frostspire',name:'Frostspire',need:'level_75'},
  {id:'valley',name:'Sunlit Valley',need:'first_weekly'},
  {id:'pier',name:'Lantern Pier',need:'journal_streak_7'},
  {id:'goldcave',name:'Golden Grotto',need:'legendary'},
  {id:'amethyst',name:'Amethyst Cavern',need:'skill_25'},
  /* only from finishing a big quest in that area (app-quests.js); look: the world whose light and air they borrow */
  /* the worlds of the bosses of the month (app-season.js) */
  {id:'s-jan',name:'Frozen New Year',need:'sea',sea:1},
  {id:'s-feb',name:'Hall of Mirrors',need:'sea',sea:1},
  {id:'s-mar',name:'Windmill Hill',need:'sea',sea:1},
  {id:'s-apr',name:'Fool\'s Fair',need:'sea',sea:1},
  {id:'s-may',name:'The Lost Greenhouse',need:'sea',sea:1},
  {id:'s-jun',name:'Last Light Bay',need:'sea',sea:1},
  {id:'s-jul',name:'Sunflower Kingdom',need:'sea',sea:1},
  {id:'s-aug',name:'Castle Cove',need:'sea',sea:1},
  {id:'s-sep',name:'The Paper Library',need:'sea',sea:1},
  {id:'s-oct',name:'The Haunted Theatre',need:'sea',sea:1},
  {id:'s-nov',name:'Cabin in the Mist',need:'sea',sea:1},
  {id:'s-dec',name:'Candlelight Forest',need:'sea',sea:1},
  {id:'q-body',name:'Summit of Gold',need:'adv',adv:'body',look:'dawn'},
  {id:'q-mind',name:'Emerald Starfall',need:'adv',adv:'mind',look:'stars'},
  {id:'q-craft',name:'Blue Flame Forge',need:'adv',adv:'craft',look:'forge'},
  {id:'q-career',name:'Midnight Throne',need:'adv',adv:'career',look:'hall'},
  {id:'q-spirit',name:'Rosewood Grove',need:'adv',adv:'spirit',look:'whisperwood'}
];
BGS.forEach(function(b){b.img='bg/w-'+b.id+'.webp';b.css="#14122a url('"+b.img+"') 50% 62%/cover no-repeat";/* small copy for the lists */b.sw="#14122a url('bg/w-"+b.id+"-s.webp') center/cover no-repeat";});
(function(){var css=BGS.map(function(b){var sel='[data-bg="'+b.id+'"]';return '.stage3d'+sel+'{background:'+b.css+'}.bgsw'+sel+'{background:'+b.sw+'}';}).join('\n'),s=document.createElement('style');s.id='bg-css';s.textContent=css;document.head.appendChild(s);})();
/* put the picture on the stage: v = {u,x,y} as the 3D viewer reports it (pixels per unit, feet), counted from the inside of the stage border */
/* the eye-catcher of every world: where it stands in the picture (0 = left edge, 1 = right edge). The hero never stands in front of it (bgPut).
   A set world is not in here: its eye-catcher is the weapon (tr) */
var BGF={amethyst:.66,aurora:.68,blossom:.66,crystal:.76,dawn:.67,dusk:.61,ember:.71,fallen:.5,forest:.63,forge:.71,frostspire:.68,goldcave:.75,gravewatch:.68,hall:.5,lava:.68,moonlake:.72,ocean:.61,pier:.67,
  'q-body':.67,'q-career':.5,'q-craft':.71,'q-mind':.7,'q-spirit':.65,rust:.71,'s-jan':.68,'s-feb':.74,'s-mar':.33,'s-apr':.68,'s-may':.5,'s-jun':.64,'s-jul':.71,'s-aug':.28,'s-sep':.41,'s-oct':.61,'s-nov':.35,'s-dec':.66,
  skytemple:.68,stars:.7,temple:.5,'temple-crystal':.5,'temple-ivy':.5,'temple-night':.5,'temple-path':.5,'temple-sky':.5,terrace:.63,valley:.67,void:.5,whisperwood:.65};
/* a weapon that stands on the left: on the Hero page the hero leaves a strip free for it (style.css .wpn) */
function bgWpn(){var b=bgById(bgNow());return !!(b&&b.tr&&b.tr[0]<0);}
function bgPut(st,v){var W=st.clientWidth,H=st.clientHeight,big=st.classList.contains('hstage'),x=v.x,k=Math.max(v.u/WPIC.u,big?0:v.y/WPIC.y,(H-v.y)/(WPIC.h-WPIC.y),x/WPIC.x,(W-x)/(WPIC.w-WPIC.x)),b,f,t; /* the world always fills the stage, around the hero's feet */
  /* the world slides aside until its eye-catcher is in the clear: a weapon next to the gear tiles, the rest in the open air right of the hero, above the companion.
     On Home that is only needed for what stands right behind him */
  b=big||st.classList.contains('home3d')?bgById(st.getAttribute('data-bg')):null;
  if(b){f=b.tr?(WPIC.x+b.tr[0]*WPIC.u)/WPIC.w:BGF[b.id];t=b.tr&&b.tr[0]<0?Math.min(102,W*.255):W*.715;
    if(f&&(big||!b.tr&&Math.abs(f-.5)*WPIC.w*k<W*.16)){k=Math.max(k,t/(WPIC.w*f),(W-t)/(WPIC.w*(1-f)));x=t+WPIC.x*k-f*WPIC.w*k;}}
  /* the Hero page is tall: there the world does not grow with it. Above the picture the same sky runs on, upside down (.hstage::before), so no edge shows */
  if(big)st.style.setProperty('--mh',Math.max(0,Math.ceil(v.y-WPIC.y*k)+1)+'px');
  st.style.backgroundSize=(WPIC.w*k).toFixed(2)+'px '+(WPIC.h*k).toFixed(2)+'px';st.style.backgroundPosition=(x-WPIC.x*k).toFixed(2)+'px '+(v.y-WPIC.y*k).toFixed(2)+'px';
  st.style.setProperty('--wx',x.toFixed(1)+'px');st.style.setProperty('--wy',v.y.toFixed(1)+'px');st.style.setProperty('--wu',(WPIC.u*k).toFixed(2)+'px');}
/* a set that is home: with its mythic on (or its look) the weapon in the picture glows softly in the colour of the set, brighter with all six. bgPut lays it in place (style.css .bgtr) */
function bgTrace(){var b=bgById(bgNow()),e,n=0,crown=false;if(!b||!b.set)return '';e=heroCfg().equipped;SLOTS.forEach(function(k){var id=(e[k]||{}).id||'';if(id==='m_'+b.set||id==='e_'+b.set){crown=true;n++;}else if(id.indexOf('s_'+b.set+'_')===0)n++;});
  return crown?'<i class="bgtr'+(n===6?' full':'')+'" aria-hidden="true" style="--tx:'+b.tr[0]+';--ty:'+b.tr[1]+';--tr:'+b.tr[2]+';--sc:'+SETS.get(b.set).color+'"></i>':'';}
function bgOfSet(id){return BGS.filter(function(b){return b.set===id;})[0]||null;}
/* without 3D: the flat hero stands on the same spot of the same picture */
function bgFlat(){var st=document.getElementById('viewer3d'),sv=st&&!st.classList.contains('live')&&st.querySelector('.fbh svg');if(!sv)return;var a=st.getBoundingClientRect(),r=sv.getBoundingClientRect();if(!r.height)return;
  bgPut(st,{u:r.height*.9/3.2,x:r.left+r.width/2-a.left-st.clientLeft,y:r.bottom-r.height*.055-a.top-st.clientTop});}
window.addEventListener('resize',function(){bgFlat();});
function bgById(id){return BGS.filter(function(b){return b.id===id;})[0]||null;}
function bgOpen(b){if(b.sea)return !!(state&&state.sea&&state.sea.won&&state.sea.won[b.id]);if(b.adv)return !!(state&&state.adv&&Array.isArray(state.adv.done)&&state.adv.done.some(function(d){return d.a===b.adv;}));return !b.need||!!(state&&state.achievements&&(state.achievements[b.need]||b.old&&state.achievements[b.old]));}
function bgNow(){if(typeof S3!=='undefined'&&S3.on&&S3.world)return S3.world;/* the first minute happens in the world of the hero he picked */var b=bgById(state&&state.bg);return b&&bgOpen(b)?b.id:'dusk';}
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
/* WHY LEVEL ONE UP: the title it lends you at PET_T, a legendary piece of gear at PET_G, and at the highest level half of its bonus for good,
   whoever walks with you. Title and bond follow from the level; only the gift is remembered (state.petGift), so it is given once. */
var PET_T=10,PET_G=20,PET_GIFT={
  chick:['helm','Emberdown Hood','It still smells a bit like toast.'],fox:['boots','Ashtail Runners','Quick, quiet and slightly on fire.'],
  wolf:['weapon','Moonhowl Dagger','The pack trusts you with it.'],owl:['helm','Lantern Crown','You see what needs doing. Even at night.'],
  hound:['legs','Shadehunter Leggings','Excuses run when they see these.'],lion:['helm','Sunmane Helm','Heavy is the head. Great is the hair.'],
  golem:['chest','Crystal Core Plate','It gave you a piece of itself.'],griffin:['boots','Skyreach Boots','One step closer to flying.'],
  serpent:['weapon','Stormcoil Staff','Hums before the thunder does.'],phoenix:['chest','Dawnfeather Robe','For everyone who started over.'],
  's-jan':['boots','Everfrost Boots','They know the way, even through snow.'],'s-feb':['trinket','Honest Mirror','It only shows how far you have come.'],'s-mar':['chest','Stormwool Cloak','Warm, waterproof and slightly electric.'],
  's-apr':['helm','Bells of the Long Way','You can hear him coming. He is fine with that.'],'s-may':['legs','Gardener Leggings','Good knees. Lots of pockets.'],'s-jun':['weapon','First Light Blade','Always up before you are.'],
  's-jul':['trinket','Honeycomb Charm','Sweet, simple and finally finished.'],
  's-aug':['chest','Open Gate Plate','Strong on the outside. The door is not locked.'],
  's-sep':['weapon','Rough Draft Spear','Not perfect. Very pointy.'],
  's-oct':['helm','Spotlight Hood','Everyone may look now.'],
  's-nov':['boots','Quilted Boots','All the warmth of bed, and you can walk in them.'],
  's-dec':['legs','Snowtrail Leggings','They have already left.'],
  dragon:['trinket','Hoardkeeper Amulet','The first thing it ever gave away.'],kraken:['weapon','Voidtide Spear','From very deep down, with love.']};
function petBonds(un){return COMP.LIST.filter(function(c){return un.indexOf(c.id)>=0&&petLv(c.id)>=PET_MAX;}).map(function(c){return c.id;});}
function petBond(id){var b=COMP.boostOf(id)||{},o={};Object.keys(b).forEach(function(k){o[k]=Math.round(b[k]*petMult(PET_MAX)*5)/10;});return o;}
function petTitle(){var id=state&&state.petTtl,c=id&&COMP.LIST.filter(function(x){return x.id===id;})[0];return c&&compOpen(achCount()).indexOf(id)>=0&&petLv(id)>=PET_T?c.title:'';}
function petGifts(){var un=compOpen(achCount()),g=state.petGift||{};return COMP.LIST.filter(function(c){return un.indexOf(c.id)>=0&&!g[c.id]&&petLv(c.id)>=PET_G;});}
function petChests(){return petGifts().map(function(c){return {key:'ch-p'+c.id,act:'open-pet',id:c.id,title:'A gift from '+c.name,sub:'It has been saving this for you',mods:null,head:'1 legendary piece of gear.',note:'Every companion has one gift. You get it at level '+PET_G+'.'};});}
function openPetGift(id){var c=petGifts().filter(function(x){return x.id===id;})[0],g=PET_GIFT[id];if(!c||!g)return;(state.petGift||(state.petGift={}))[id]=Date.now();state.chestsOpened++;state.legendaryFound=true;
  var it=LOOT.makeItem(g[0],'legendary',lvl());it.id='pet-'+id;it.name=g[1];it.flavour=g[2];it.unique=false;bagAdd(it);ui.modal={type:'loot',nolk:1,ids:[itemId(it)],title:'A gift from '+c.name,note:''};commit();}
/* the three rewards in its window: what is still ahead stays a surprise */
function petRoad(c,L){var R=[[PET_T,'A title for you','You can wear the title \u201c'+c.title+'\u201d'],[PET_G,'A legendary piece of gear',(state.petGift||{})[c.id]?PET_GIFT[c.id][1]+' is yours':'Its gift is waiting for you'],
    [PET_MAX,'A bond for life',COMP.boostParts(petBond(c.id)).join(', ')+' forever, whoever walks with you']],nx=R.filter(function(r){return L<r[0];})[0];
  return '<ol class="ptr">'+R.map(function(r){var ok=L>=r[0],b='';if(ok&&r[0]===PET_T)b='<button class="btn sm" data-act="pet-ttl" data-id="'+c.id+'">'+(state.petTtl===c.id?'Take off':'Wear')+'</button>';
     if(ok&&r[0]===PET_G&&!(state.petGift||{})[c.id])b='<button class="btn pri sm" data-act="open-pet" data-id="'+c.id+'">Open</button>';
     return '<li class="'+(ok?'ok':r===nx?'nx':'')+'"><i class="num">'+(ok?ic('check'):r[0])+'</i><span>'+esc(ok?r[2]:r[1])+(ok?'':'<small>Level '+r[0]+'</small>')+'</span>'+b+'</li>';}).join('')+'</ol>';}
/* called from award(): the companion with you earns the same XP (and loses it again on an undo) */
function petGain(amount){var id=state&&state.companion;if(!amount||!id||compOpen(achCount()).indexOf(id)<0)return;var cx=state.compXp||(state.compXp={}),b4=petLv(id);
  cx[id]=Math.max(0,(+cx[id]||0)+amount);var L=petLv(id);
  if(amount>0&&L>b4){var p=COMP.boostParts(petBoost(id)).join(', ');setTimeout(function(){bubSay('Level '+L+(L>=PET_MAX?', max level!':'!')+' My bonus is now '+p+'.'+(b4<PET_T&&L>=PET_T?' You can wear my title now.':b4<PET_G&&L>=PET_G?' I have a gift for you on Home!':L>=PET_MAX?' We are bonded for life: half of it stays with you, always.':''));},900);}}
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
  's-jan':'Used to freeze every plan he met. Now he just stamps along behind you and leaves puddles in the hall.',
  's-feb':'Has a mirror in every feather and finally uses them to check his own beak. A bit vain, very loyal.',
  's-mar':'Rains when he is happy, rains when he is sad. Shows up either way, and that is the point.',
  's-apr':'Knows every shortcut in the kingdom and has stopped taking them. Still cheats at cards.',
  's-may':'Waters one flower a day. Has never once been in a hurry, and somehow it all gets done.',
  's-jun':'Gets up before the sun, mostly to tell the sun it is late. Naps like a professional.',
  's-jul':'Used to fly to four hundred flowers a day and visit none of them. Now does one, properly, and naps.',
  's-aug':'Carries a castle on his back and keeps the door open these days. Offers you a claw. Mind the claw.',
  's-sep':'Folded out of plan number four hundred and twelve. A little crooked, and he flies just fine.',
  's-oct':'Hid behind the curtain for ninety years. Now bows after everything, including breakfast.',
  's-nov':'Still loves a blanket, but wears it as a cape now. Hugs last four minutes at least.',
  's-dec':'Had a hundred clocks and never knew what time it was. Kept one. It is always right.',
  dragon:'Sleeps on a pile of gold and calls it cardio. Counts every coin twice, just to be sure.',
  kraken:'An ancient horror from past the edge of the map, here mostly for the vibes. Has eight arms and still asks you to carry the loot.'
};
function petModal(m){var c=COMP.LIST.filter(function(x){return x.id===m.id;})[0];if(!c)return '<button class="btn full" data-act="close">Close</button>';
  var n=achCount(),ok=compOpen(n).indexOf(c.id)>=0,on=ok&&state.companion===c.id,L=petLv(c.id),xp=petXpOf(c.id),mx=L>=PET_MAX,a=petCum(L),z=mx?a:petCum(L+1),st=petStat(c.id);
  var row=function(k,v){return '<div class="cpd-r"><span class="muted">'+k+'</span><b class="num">'+v+'</b></div>';};
  var head='<div class="cpd-art'+(ok?'':' lockd')+'">'+petPic(c.id)+'</div><div class="disp cpd-n">'+(ok?esc(c.name):'???')+'</div>'+(ok?'<div class="cap cpd-t">'+esc(c.title)+'</div><p class="cpd-bio">'+esc(PET_BIO[c.id]||c.desc)+'</p>':'');
  if(!ok)return head+'<p class="cpd-bio">Still a mystery. Unlock it to find out who this is.</p><div class="cpd-box"><span class="cap">How to unlock</span><div style="font-weight:600;margin-top:4px">'+esc(c.hint)+'</div>'+
    '<div class="bar" style="margin:8px 0 4px"><i style="width:'+Math.min(100,Math.round(100*n/Math.max(1,c.unlockAt)))+'%"></i></div><div class="small muted num">'+Math.min(n,c.unlockAt)+' / '+c.unlockAt+' achievements</div></div>'+
    '<div class="cpd-st">'+row('Bonus',ic('lock')+' Hidden until it joins you')+'</div><button class="btn full" data-act="close" style="margin-top:12px">Close</button>';
  return head+'<div class="cpd-tag'+(on?' on':'')+'">'+(on?'With you':'Resting at camp')+'</div>'+
    '<div class="cpd-box"><div class="row sp"><span class="cap">Level</span><b class="num cpd-lv">'+L+' / '+PET_MAX+'</b></div><div class="bar" style="margin:8px 0 4px"><i style="width:'+(mx?100:petProg(c.id).pct)+'%"></i></div>'+
    '<div class="small muted num cpd-xp">'+(mx?'Max level':fmtN(Math.max(0,xp-a))+' / '+fmtN(z-a)+' XP to level '+(L+1))+'</div></div>'+
    '<button class="sk-h cpd-m'+(ui.sk==='pet'?' on':'')+'" data-act="sk" data-id="pet" aria-expanded="'+(ui.sk==='pet')+'"><b>Rewards and stats</b>'+(L>=PET_G&&!(state.petGift||{})[c.id]?'<span class="cpd-g" aria-label="A gift is waiting">!</span>':'')+pdIcon('M6 9l6 6 6-6',2.4)+'</button>'+(ui.sk!=='pet'?'':'<div class="cpd-in">'+petRoad(c,L)+'<div class="cpd-st">'+row('Total XP',fmtN(xp))+row('Bonus',esc(COMP.boostParts(petBoost(c.id)).join(' · ')))+row('Bonus strength',Math.round(petMult(L)*100)+'% of base')+
     row('Boss strike',Math.round(petPct(L)*100)+'% of your hit, every round')+row('Boss fights',fmtN(st.fights)+(st.fights?' · '+fmtN(st.wins)+' won':''))+row('Boss damage',fmtN(st.dmg))+'</div></div>')+
    (on?'':'<button class="btn pri full" data-act="pet" data-id="'+c.id+'" style="margin-top:12px">Set as companion</button>')+'<button class="btn full" data-act="close" style="margin-top:8px">Close</button>';}

/* ---------- the unlock card: what an achievement just gave you ---------- */
var CEL={q:[],el:null,t:0,on:false};
function celebrate(items){CEL.q.push(items);celNext();}
function celBlocked(){return !state||s3Quiet('cel')||!!ui.modal||!!ui.fighting||(typeof LVHOLD!=='undefined'&&!!LVHOLD)||!!gateView()||TR.on||!!state.tickHint||/* held until the first tick or the pointer is dismissed */!!document.getElementById('lvup')||(typeof SHEET!=='undefined'&&SHEET.open);}
function celNext(){if(CEL.on||!CEL.q.length)return;if(celBlocked()){clearTimeout(CEL.t);CEL.t=setTimeout(celNext,800);return;}
  var c=CEL.q.shift(),e=CEL.el;if(!e){e=document.createElement('button');e.type='button';e.id='celeb';e.className='celeb';e.hidden=true;e.addEventListener('click',celHide);document.body.appendChild(e);CEL.el=e;}
  e.innerHTML='<span class="celeb-ic">'+ic('trophy')+'</span><span class="celeb-b"><span class="cap">'+esc(c.cap)+'</span><b>'+esc(c.title)+'</b>'+(c.sub?'<span class="small">'+esc(c.sub)+'</span>':'')+
    (c.gets&&c.gets.length?'<span class="celeb-g">'+c.gets.map(function(g){return '<span class="celeb-r">'+(g.bg?'<i class="bgsw" data-bg="'+g.bg+'"></i>':g.pet?'<i class="celeb-pet">'+petPic(g.pet)+'</i>':'')+esc(g.text)+'</span>';}).join('')+'</span>':'')+'</span>';
  e.setAttribute('aria-label',c.cap+': '+c.title+'. Tap to close.');e.hidden=false;CEL.on=true;void e.offsetWidth;e.classList.add('in');
  clearTimeout(CEL.t);CEL.t=setTimeout(celHide,c.gets&&c.gets.length?5500:4000);}
function celHide(){clearTimeout(CEL.t);var e=CEL.el;if(!e||!CEL.on)return;e.classList.remove('in');setTimeout(function(){e.hidden=true;CEL.on=false;celNext();},320);}
