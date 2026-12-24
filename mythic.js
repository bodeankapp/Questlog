/* MYTHIC: one unique item per boss, dropped on the FIRST win. Stats are recomputed from the player's
   CURRENT level every time (never stored), so they scale for the whole game. Needs loot.js first. */
var MYTHIC=(function(){
  var ASCM={'m_snooze':1.063,'m_hydra':1.032,'m_wraith':1.027,'e_snooze':1.032}, MULT=7.0, PERKF=0.2, SLOPE=0.4;   /* SLOPE: a mythic keeps up with only 40% of your leveling, so later legendaries overtake it */
  var REC=[5,12,20,30,42,55,68,80,92,102,108,115,122,129,135,141,146,149];   /* base equals a legendary; perks add a modest edge. Its real value is that it never goes out of date */
  var UNIT={atk:24,spd:0.012,def:16,hp:64,crit:0.56,luck:0.48};
  var LIST=[
    {id:'m_snooze',boss:0,slot:'weapon',name:'Dawnbreaker, Blade of First Light',flavour:'You stood up. It never saw the blade coming.',
     perks:[['First Light','atk',5,'Hits harder the earlier you act.'],['Alarm Edge','spd',9,'Strikes before the snooze can answer.'],['Rise','crit',6,'Mornings are your critical hits.'],['Golden Hour','atk',6,'The first hour belongs to you.'],['Wake Call','hp',5,'Up early, never worn down.']]},
    {id:'m_drake',boss:1,slot:'helm',name:'Crown of Deadlines Met',flavour:'Worn by someone who finished on time.',
     perks:[['Due Date','def',5,'Armor forged from kept promises.'],['Clear Head','hp',6,'Calm under pressure: more health.'],['Ember Ward','def',3,'Deadline flames barely sting.'],['Early Delivery','crit',6,'Finished before anyone asked.'],['Clear Calendar','luck',5,'Room in the day for luck to land.']]},
    {id:'m_hydra',boss:2,slot:'trinket',name:'Fang of the Quiet Feed',flavour:'It bites through the noise. Then it is quiet.',
     perks:[['Focus Lens','crit',10,'Sees the weak point.'],['Fortune of Few Tabs','luck',9,'Fewer distractions, better loot.'],['Single Head','atk',3,'All attention, one target.'],['One Thing at a Time','def',5,'Distraction cannot get a grip.'],['Closed Tabs','hp',6,'No mental clutter, more reserve.']]},
    {id:'m_golem',boss:3,slot:'chest',name:'Heartstone of the Open Door',flavour:'The comfortable thing is never the strong thing.',
     perks:[['Discomfort Plate','def',7,'Gets tougher the harder things get.'],['Deep Breath','hp',9,'A huge reserve of health.'],['Stone Resolve','atk',2,'Steady damage.'],['Open Door','spd',6,'You step through before it swings shut.'],['Fresh Air','luck',5,'Leaving the room brings fortune.']]},
    {id:'m_wraith',boss:4,slot:'weapon',name:'Good Enough, the Blade',flavour:'Done beats perfect. This is both.',
     perks:[['Ship It','atk',7,'Raw damage, no overthinking.'],['Clean Cut','crit',9,'Frequent critical strikes.'],['No Second Guess','spd',7,'Quick, decisive swings.'],['Draft Zero','atk',6,'Starting is half the damage.'],['Moving On','hp',5,'Nothing left to nurse.']]},
    {id:'m_critic',boss:5,slot:'legs',name:'Greaves of Kind Words',flavour:'You talk to yourself like a friend now.',
     perks:[['Self Respect','def',7,'Shrugs off the harshest hits.'],['Steady Stride','hp',8,'Endurance for the long road.'],['Quiet Mind','luck',5,'Calm brings better fortune.'],['Kind Voice','atk',4,'Encouragement hits harder than doubt.'],['Fair Fight','crit',7,'Honest judgement finds the opening.']]},
    {id:'m_behemoth',boss:6,slot:'boots',name:'Boots of the Long Rest',flavour:'Rest is part of the climb.',
     perks:[['Recovery','hp',10,'A deep well of health.'],['Light Step','spd',10,'Rested legs are fast legs.'],['Sustainable Pace','def',5,'Burnout cannot catch you.'],['Day Off','luck',6,'Rested days are lucky days.'],['Full Tank','def',6,'Rested, so hard to wear down.']]},
    {id:'m_sunk',boss:7,slot:'trinket',name:'Anchor Cut Free',flavour:'Letting go was the heaviest lift of all.',
     perks:[['Fresh Start','luck',10,'Pure good fortune.'],['Clean Break','crit',12,'Cuts straight through.'],['Free Hands','atk',5,'Nothing holds the blow back.'],['Lighter Load','spd',7,'Nothing weighs you down.'],['Open Water','hp',6,'Room to breathe, room to heal.']]},
    {id:'m_oldself',boss:8,slot:'weapon',name:'Becoming, the Final Form',flavour:'Forged from every version of you that kept going.',
     perks:[['Every Day Counts','atk',10,'The sum of all the small wins.'],['Unstoppable','spd',14,'You do not slow down.'],['Legacy','crit',12,'Strikes that echo.'],['Made It','hp',8,'Healthy and whole.'],['Next Chapter','def',6,'What you were cannot hurt what you are.']]}
  ,
    {id:'e_snooze',boss:9,slot:'weapon',name:'Dawnbreaker Unbound',flavour:'The alarm rings in a place that has no bed.',perks:[['Second Light','atk',6,'Hits harder than the first dawn.'],['Echo Edge','spd',10,'Strikes twice before the echo fades.'],['Unsnoozed','crit',7,'Mornings you never lose.'],['Second Wind','hp',6,'A second morning, a second reserve.'],['Dusk Edge','atk',7,'Strikes that outlast the day.']]},
    {id:'e_drake',boss:10,slot:'helm',name:'Crown of Deadlines Kept',flavour:'Every promise made, every one kept.',perks:[['Due Today','def',6,'Armor forged from finished work.'],['Clear Skies','hp',7,'Calm, steady health.'],['Ash Ward','def',4,'Old flames cannot reach you.'],['Kept Time','crit',7,'The deadline never gets a hit in.'],['Open Calendar','luck',6,'Free hours invite fortune.']]},
    {id:'e_hydra',boss:11,slot:'trinket',name:'Fang of the Silent Feed',flavour:'One clean bite, and the whole feed goes silent.',perks:[['Single Lens','crit',11,'Sees the weak point.'],['Few Tabs','luck',10,'Less noise, better fortune.'],['One Head','atk',4,'All attention, one target.'],['Clear Feed','def',6,'Noise slides right off.'],['Quiet Tabs','hp',7,'Silence is a deep reserve.']]},
    {id:'e_golem',boss:12,slot:'chest',name:'Heartstone of the Wide Door',flavour:'You left the comfortable room and never looked back.',perks:[['Hard Road','def',8,'Gets tougher as things get hard.'],['Long Breath','hp',10,'A deep reserve of health.'],['Stone Will','atk',3,'Steady damage.'],['Wide Open','spd',7,'The way out is already behind you.'],['Deep Air','luck',6,'Fresh air, fresh odds.']]},
    {id:'e_wraith',boss:13,slot:'weapon',name:'Good Enough, Forever',flavour:'Done is the finest edge.',perks:[['Ship It Twice','atk',8,'Raw damage, no overthinking.'],['Clean Line','crit',10,'Frequent critical strikes.'],['No Doubt','spd',8,'Quick, decisive swings.'],['Draft Final','atk',7,'The last pass hits hardest.'],['Letting Go','hp',6,'Nothing left to carry.']]},
    {id:'e_critic',boss:14,slot:'legs',name:'Greaves of the Kind Voice',flavour:'The voice in your head is on your side now.',perks:[['Self Trust','def',8,'Shrugs off the harshest hits.'],['Steady Pace','hp',9,'Endurance for the long road.'],['Quiet Heart','luck',6,'Calm brings fortune.'],['Warm Voice','atk',5,'Kind words, heavy blows.'],['Fair Play','crit',8,'Seeing yourself clearly finds the gap.']]},
    {id:'e_behemoth',boss:15,slot:'boots',name:'Boots of the Deep Rest',flavour:'You rest on purpose, and you rise stronger.',perks:[['Renewal','hp',11,'A very deep well of health.'],['Light Tread','spd',11,'Rested legs are fast legs.'],['Lasting Pace','def',6,'Burnout cannot find you.'],['Rest Day','luck',7,'Rest invites the lucky break.'],['Full Reserve','def',7,'A full tank is a thick armor.']]},
    {id:'e_sunk',boss:16,slot:'trinket',name:'Anchor of Open Water',flavour:'Nothing holds you here now.',perks:[['New Tide','luck',11,'Pure good fortune.'],['Clean Cut','crit',13,'Cuts straight through.'],['Open Hands','atk',6,'Nothing holds the blow back.'],['Slack Line','spd',8,'Loose hands move fastest.'],['Deep Water','hp',7,'Plenty of room below.']]},
    {id:'e_oldself',boss:17,slot:'weapon',name:'Becoming, Unbound',flavour:'Every version of you that kept going, and the next one.',perks:[['Every Day Counts','atk',11,'The sum of all the small wins.'],['Unstoppable','spd',15,'You do not slow down.'],['Legacy','crit',13,'Strikes that echo.'],['Made It','hp',9,'Healthy and whole.'],['Chapter Two','def',7,'The old version cannot reach you.']]}
  ];
  function fixed(){return 0.5;}
  function levelFactor(l){l=Math.max(1,Math.min(149,l|0||1));return LOOT.levelFactor(l);}
  function byId(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return LIST[i];return null;}
  function forBoss(i){for(var k=0;k<LIST.length;k++)if(LIST[k].boss===i)return LIST[k];return null;}
  /* resolve({mythic:id}, level) -> full item object with current stats */
  /* effective level: starts at the boss's level, then grows at SLOPE of the player's level gain */
  function effLevel(d,level){var r=REC[d.boss]||1;return level<=r?level:Math.min(149,r+SLOPE*(level-r));}
  function resolve(ref,level){
    var d=byId(ref&&ref.mythic);if(!d)return null;
    var e=Math.max(1,Math.min(149,Math.round(ref&&ref.il?ref.il:effLevel(d,level))));
    var base=LOOT.makeItem(d.slot,'common',e,fixed),st={atk:0,spd:0,def:0,hp:0,crit:0,luck:0},k,lf=levelFactor(e),perks=[],p,i;
    for(k in st){st[k]=(base.stats[k]||0)*MULT;}
    for(i=0;i<d.perks.length;i++){p=d.perks[i];
      var v=UNIT[p[1]]*p[2]*lf*PERKF;st[p[1]]+=v;
      perks.push({id:d.id+'_'+i,name:p[0],desc:p[3],stat:p[1],value:v});}
    var asc=(e>=REC[8])?(ASCM[d.id]||1):1;if(asc!==1){for(k in st)st[k]*=asc;for(i=0;i<perks.length;i++)perks[i].value*=asc;}  /* Ascended: a mythic at final-boss power gets a clear edge over any legendary roll */
    st.atk=Math.round(st.atk);st.def=Math.round(st.def);st.hp=Math.round(st.hp);
    st.spd=Math.min(0.4,Math.round(st.spd*100)/100);st.crit=Math.round(st.crit*10)/10;st.luck=Math.round(st.luck*10)/10;
    return {id:d.id,mythic:d.id,slot:d.slot,rarity:'mythic',name:d.name,ilvl:e,stats:st,perks:perks,flavour:d.flavour,unique:true};
  }
  function startLevel(id,level){var d=byId(id);return d?Math.max(1,Math.round(effLevel(d,level))):1;}
  function dropLevel(i){return Math.max(1,REC[i]||1);}
  function capIl(){return REC[8];}
  function canPrestige(ref){var d=byId(ref&&ref.mythic);return !!d&&d.boss<9&&(+ref.il||0)<capIl();}
  return {ASCM:ASCM,capIl:capIl,canPrestige:canPrestige,LIST:LIST,resolve:resolve,startLevel:startLevel,dropLevel:dropLevel,forBoss:forBoss,byId:byId,COLOR:'#ff5c7a'};
}());
if(typeof module!=='undefined'&&module.exports)module.exports=MYTHIC;
