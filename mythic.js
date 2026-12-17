/* MYTHIC: one unique item per boss, dropped on the FIRST win. Stats are recomputed from the player's
   CURRENT level every time (never stored), so they scale for the whole game. Needs loot.js first. */
var MYTHIC=(function(){
  var MULT=7.0, PERKF=0.2, SLOPE=0.4;   /* SLOPE: a mythic keeps up with only 40% of your leveling, so later legendaries overtake it */
  var REC=[5,12,20,30,42,55,68,80,92];   /* base equals a legendary; perks add a modest edge. Its real value is that it never goes out of date */
  var UNIT={atk:24,spd:0.012,def:16,hp:64,crit:0.56,luck:0.48};
  var LIST=[
    {id:'m_snooze',boss:0,slot:'weapon',name:'Dawnbreaker, Blade of the First Alarm',flavour:'You stood up. It never saw the blade coming.',
     perks:[['First Light','atk',5,'Hits harder the earlier you act.'],['Alarm Edge','spd',9,'Strikes before the snooze can answer.'],['Rise','crit',6,'Mornings are your critical hits.']]},
    {id:'m_drake',boss:1,slot:'helm',name:'Crown of Deadlines Met',flavour:'Worn by someone who finished on time.',
     perks:[['Due Date','def',5,'Armor forged from kept promises.'],['Clear Head','hp',6,'Calm under pressure: more health.'],['Ember Ward','def',3,'Deadline flames barely sting.']]},
    {id:'m_hydra',boss:2,slot:'trinket',name:'Eye of the Quiet Feed',flavour:'It shows you what matters, and nothing else.',
     perks:[['Focus Lens','crit',10,'Sees the weak point.'],['Fortune of Few Tabs','luck',9,'Fewer distractions, better loot.'],['Single Head','atk',3,'All attention, one target.']]},
    {id:'m_golem',boss:3,slot:'chest',name:'Heartstone of the Open Door',flavour:'The comfortable thing is never the strong thing.',
     perks:[['Discomfort Plate','def',7,'Gets tougher the harder things get.'],['Deep Breath','hp',9,'A huge reserve of health.'],['Stone Resolve','atk',2,'Steady damage.']]},
    {id:'m_wraith',boss:4,slot:'weapon',name:'Good Enough, the Blade',flavour:'Done beats perfect. This is both.',
     perks:[['Ship It','atk',7,'Raw damage, no overthinking.'],['Clean Cut','crit',9,'Frequent critical strikes.'],['No Second Guess','spd',7,'Quick, decisive swings.']]},
    {id:'m_critic',boss:5,slot:'legs',name:'Greaves of Kind Words',flavour:'You talk to yourself like a friend now.',
     perks:[['Self Respect','def',7,'Shrugs off the harshest hits.'],['Steady Stride','hp',8,'Endurance for the long road.'],['Quiet Mind','luck',5,'Calm brings better fortune.']]},
    {id:'m_behemoth',boss:6,slot:'boots',name:'Boots of the Long Rest',flavour:'Rest is part of the climb.',
     perks:[['Recovery','hp',10,'A deep well of health.'],['Light Step','spd',10,'Rested legs are fast legs.'],['Sustainable Pace','def',5,'Burnout cannot catch you.']]},
    {id:'m_sunk',boss:7,slot:'trinket',name:'Anchor Cut Free',flavour:'Letting go was the heaviest lift of all.',
     perks:[['Fresh Start','luck',10,'Pure good fortune.'],['Clean Break','crit',12,'Cuts straight through.'],['Free Hands','atk',5,'Nothing holds the blow back.']]},
    {id:'m_oldself',boss:8,slot:'weapon',name:'Becoming, the Final Form',flavour:'Forged from every version of you that kept going.',
     perks:[['Every Day Counts','atk',10,'The sum of all the small wins.'],['Unstoppable','spd',14,'You do not slow down.'],['Legacy','crit',12,'Strikes that echo.'],['Made It','hp',8,'Healthy and whole.']]}
  ];
  function fixed(){return 0.5;}
  function levelFactor(l){l=Math.max(1,Math.min(99,l|0||1));return LOOT.levelFactor(l);}
  function byId(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return LIST[i];return null;}
  function forBoss(i){for(var k=0;k<LIST.length;k++)if(LIST[k].boss===i)return LIST[k];return null;}
  /* resolve({mythic:id}, level) -> full item object with current stats */
  /* effective level: starts at the boss's level, then grows at SLOPE of the player's level gain */
  function effLevel(d,level){var r=REC[d.boss]||1;return level<=r?level:Math.min(99,r+SLOPE*(level-r));}
  function resolve(ref,level){
    var d=byId(ref&&ref.mythic);if(!d)return null;
    var e=Math.max(1,Math.min(99,Math.round(ref&&ref.il?ref.il:effLevel(d,level))));
    var base=LOOT.makeItem(d.slot,'common',e,fixed),st={atk:0,spd:0,def:0,hp:0,crit:0,luck:0},k,lf=levelFactor(e),perks=[],p,i;
    for(k in st){st[k]=(base.stats[k]||0)*MULT;}
    for(i=0;i<d.perks.length;i++){p=d.perks[i];
      var v=UNIT[p[1]]*p[2]*lf*PERKF;st[p[1]]+=v;
      perks.push({id:d.id+'_'+i,name:p[0],desc:p[3],stat:p[1],value:v});}
    st.atk=Math.round(st.atk);st.def=Math.round(st.def);st.hp=Math.round(st.hp);
    st.spd=Math.min(0.4,Math.round(st.spd*100)/100);st.crit=Math.round(st.crit*10)/10;st.luck=Math.round(st.luck*10)/10;
    return {id:d.id,mythic:d.id,slot:d.slot,rarity:'mythic',name:d.name,ilvl:e,stats:st,perks:perks,flavour:d.flavour,unique:true};
  }
  function startLevel(id,level){var d=byId(id);return d?Math.max(1,Math.round(effLevel(d,level))):1;}
  function dropLevel(i){return Math.max(1,REC[i]||1);}
  return {LIST:LIST,resolve:resolve,startLevel:startLevel,dropLevel:dropLevel,forBoss:forBoss,byId:byId,COLOR:'#ff5c7a'};
}());
if(typeof module!=='undefined'&&module.exports)module.exports=MYTHIC;
