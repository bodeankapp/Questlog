// A player over 180 days in the real app (clock moved, drawing off): what achievements pay next to habits, bosses and chests.
// Used by ach-balance.test.js; run alone for a table: node tests/_achsim.js [folder of the app] [days] [list]
const path=require('path');require('./_setup');const {chromium}=require('playwright');
const SIM=function(o){return new Promise(function(done,fail){try{
  var R=Math.random,seed=o.seed;Math.random=function(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  var D=Date,off=0,base=new D(2026,2,2,8,0,0).getTime();
  function FD(){var a=[].slice.call(arguments);if(!(this instanceof FD))return new D(base+off).toString();return a.length?new (Function.prototype.bind.apply(D,[null].concat(a)))():new D(base+off);}
  FD.prototype=D.prototype;FD.now=function(){off+=7;return base+off;};FD.parse=D.parse;FD.UTC=D.UTC;window.Date=FD;
  window.setTimeout=function(){return 0;};render=function(){};save=function(){};toast=function(){};showLevelUp=function(){LVHOLD=null;};questFinale=undefined;statPop=function(){};sheetShut=function(){ui.modal=null;};window.scrollTo=function(){};
  celebrate=function(){};BATTLE=null;gShow=function(){};
  var s=normalize({quests:[],curve:2,onb:1,starter:{n:0,last:'',open:[]},lvGift:1});state=s;state.onb=1;state.tickHint=0;state.companion=state.companion||'';
  var S=o.strong,sk=['body','mind','craft','career','spirit'],i,act=function(a,id){var b=document.createElement('button');b.dataset.act=a;if(id!=null)b.dataset.id=id;document.body.appendChild(b);b.click();b.remove();ui.modal=null;ui.form=null;LVHOLD=null;};
  for(i=0;i<(S?8:5);i++)state.quests.push(mk('daily','Habit '+i,sk[i%5],i<(S?4:1)?2:1));
  for(i=0;i<(S?3:1);i++)state.quests.push(mk('weekly','Week '+i,sk[i],1));
  if(S)state.quests.push(mk('monthly','Month','craft',1));
  /* income: everything that goes up between two looks. Paid by achievements: what applyAchievements adds */
  var K=['xp','gold','shards','shards2','shards3'],tot=[0,0,0,0,0],ach=[0,0,0,0,0],last,snap=function(x){return K.map(function(k){return +x[k]||0;});},look=function(){var n=snap(state);n.forEach(function(v,k){if(v>last[k])tot[k]+=v-last[k];});last=n;};
  var app=FEAT.applyAchievements,log=[],day=0,big=0;FEAT.applyAchievements=function(st,cx,t){var b=snap(st),need=BOSS.cumXp(lvl()+1)-BOSS.cumXp(lvl()),r=app(st,cx,t),a=snap(r.state),x=a[0]-b[0];a.forEach(function(v,k){ach[k]+=v-b[k];});if(r.newlyEarned.length){r.newlyEarned.forEach(function(e){log.push([day,e.id,Math.round(e.xp),Math.round(e.xp/need*100),e.gold||0,lvl()]);});}return r;};
  var note=function(){if([1,7,30,90,180].indexOf(day)>=0||day===o.days)out[day]={lv:lvl(),tot:tot.map(Math.round),ach:ach.map(Math.round),fl:state.bossesDefeated.length,ch:state.chestsOpened,n:Object.keys(state.achievements).length};};
  last=snap(state);var out={},rnd=Math.random,p=S?.95:.8,tick=function(q){toggleRec(q.id);look();};
  for(day=1;day<=o.days;day++){var d0=new D(2026,2,1+day,8,0,0).getTime();base=d0;off=0;
    if(day>1&&rnd()<(S?.02:.07)){note();continue;} /* a day away */
    commit();look();var c;
    if(advRuns().length<(S?2:1)&&day>4){var sg=advSug(3)[0];if(sg)advAccept(advDefault(sg.b));look();}
    base=d0+2*36e5;state.quests.slice().forEach(function(q){if(q.kind==='daily'&&dueOn(q,today())&&!isDone(q)&&rnd()<p)tick(q);});
    var wd=FD.prototype.getDay.call(new D(base));
    state.quests.slice().forEach(function(q){if(q.kind==='weekly'&&!isDone(q)&&wd===6&&rnd()<p)tick(q);if(q.kind==='monthly'&&!isDone(q)&&+today().slice(8)>25)tick(q);});
    for(c=0;c<(S?3:1);c++)if(rnd()<.6){var tk={id:rid(),title:'t',date:today(),done:false,size:'n',sh:0};state.tasks.push(tk);act('task-toggle',tk.id);look();}
    state.tasks=state.tasks.filter(function(x){return x.date===today();});
    if(rnd()<(S?.9:.3)){state=FEAT.journalAdd(state,'Today I did my habits and it was fine.',3,[],Date.now());var jr=FEAT.applyJournalXp(state,today(),Date.now());state=jr.state;if(jr.award)potTrim(jr.award.xp,jr.award.stat);commit();look();}
    if(S&&day%30===0){state.projects.push({id:'p'+day,title:'P',stat:'craft',effort:2,status:'active',tasks:[1,2,3,4,5,6].map(function(n){return {id:'x'+n,title:'x',done:true,subs:[]};}),ups:[]});pjFinish('p'+day);look();}
    if(S&&day===3)state.savedQuotes=['a','b','c','d','e'];
    for(c=0;c<40;c++){var L=chestList();if(!L.length)break;act(L[0].act,L[0].id);look();}
    /* gear: wear what is better, then break the rest once the Forge is open (small things are sold) */
    var wear=function(){SLOTS.forEach(function(sl){var b=betterFor(sl)[0];if(b){equip(itemId(b));ui.modal=null;}});look();};wear();
    var junk=state.inventory.filter(selOk);if(junk.length>(S?4:12)){if(unlocked('forge'))brkDo(junk.filter(function(r){return !lowR(r);}));state.inventory.filter(selOk).slice().forEach(function(r){salvage(itemId(r));});look();}
    if(unlocked('forge'))SLOTS.forEach(function(sl){if(state.equipped[sl]&&gPlan(state.equipped[sl])){gFill('e:'+sl);last=snap(state);}});
    for(c=0;c<(S?3:2);c++){var ord=realmOrder(false).filter(function(x){return !bDead(x);})[0];if(ord==null||winFor(ord)<.6)break;fightBoss(ord);look();ui.modal=null;while(state.bossChests.length){openBossChest(state.bossChests[0].id);look();}wear();}
    if(setsOpen()){hRuns().slice().forEach(function(r){var x=hNow(r);if(x.ok)hClaim(r.s,r.w);else if(x.deed)hDeed(r.s);});look();ui.modal=null;
      for(c=0;c<4&&hRuns().length<2;c++){var id=setNextId(),w=id&&HWAYS.filter(function(z){return !hOwn(id,z)&&!hRun(id,z);})[0];if(!w)break;hStart(id,w);}}
    base=d0+10*36e5;commit();look();
    note();}
  done({out:out,log:log,rows:FEAT.ACHIEVEMENTS.map(function(a){return [a.id,a.name];})});}catch(e){fail(e);}});};
async function run(app,list){const b=await chromium.launch();const out=[];for(const o of list){const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();await p.route('**/fonts.*/**',r=>r.abort());const url='file://'+path.resolve(app,'index.html');await p.goto(url);await p.waitForTimeout(1200);out.push(await p.evaluate(SIM,o));await c.close();}await b.close();return out;}
module.exports={run};
if(require.main===module)(async()=>{const days=+process.argv[3]||180,seeds=[5,17];for(const strong of [false,true]){const r=await run(process.argv[2]||path.resolve(__dirname,'..'),seeds.map(seed=>({seed,days,strong})));
  console.log(strong?'STRONG':'NORMAL','| share of achievements in all XP, gold, basic, ultra, legendary shards');
  Object.keys(r[0].out).forEach(d=>{const x=r.map(q=>q.out[d]).filter(Boolean),av=f=>x.reduce((s,y)=>s+f(y),0)/x.length;console.log('day',d,'level',av(y=>y.lv).toFixed(0),'floors',av(y=>y.fl).toFixed(0),'chests',av(y=>y.ch).toFixed(0),'earned',av(y=>y.n).toFixed(0),'|',[0,1,2,3,4].map(k=>Math.round(av(y=>y.ach[k]))+'/'+Math.round(av(y=>y.tot[k]))+' '+(100*av(y=>y.ach[k])/Math.max(1,av(y=>y.tot[k]))).toFixed(1)+'%').join('  '));});
  if(process.argv[4])console.log(r[0].log.map(l=>'d'+l[0]+' '+l[1]+' L'+l[5]+' '+l[2]+'xp='+l[3]+'% '+l[4]+'g').join('\n'));}})();
