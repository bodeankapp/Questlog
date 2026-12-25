// A player over time, with and without full sets: what the sets do to gear, floors and win chances. Used by sets.test.js; run alone for a table: node tests/_setsim.js
const path=require('path'),R=f=>require(path.resolve(__dirname,'..',f));
global.LOOT=R('loot.js');global.MYTHIC=R('mythic.js');global.SETS=R('sets.js');const BOSS=global.BOSS=R('boss.js');
const B=BOSS.BOSSES,ORDER=BOSS.ORDER.filter(i=>!B[i].beyond),zone=i=>Math.min(8,ORDER.slice(0,ORDER.indexOf(i)).filter(x=>B[x].tier!=='minor').length);
const res=(r,L)=>r&&(r.mythic?MYTHIC.resolve(r,L):r),slot=r=>r.mythic?MYTHIC.byId(r.mythic).slot:r.slot;
function run({days,sets,seed,xp=150,tasks=8}){const rng=BOSS.makeRng(seed),P={xp:0,eq:{},bag:[],dead:[],miss:0,done:{}},out=[];
  const L=()=>BOSS.levelFor(P.xp,99),all=()=>P.bag.concat(Object.values(P.eq));
  const stats=()=>{const l=L(),m={};LOOT.SLOTS.forEach(s=>{m[s]=res(P.eq[s],l)||null;});const b=BOSS.baseStats(l),g=LOOT.totalStats(m),t={};['atk','spd','def','hp','crit','luck'].forEach(k=>{t[k]=(b[k]||0)+(g[k]||0);});if(sets){const x=SETS.bonus(P.eq);t.atk*=1+x.atk/100;t.def*=1+x.def/100;t.hp*=1+x.hp/100;t.crit+=x.crit;t.luck+=x.luck;}return t;};
  const hero=()=>({level:L(),stats:stats(),skillLevels:{body:L()*.6,mind:L()*.6,craft:L()*.6,career:L()*.6,spirit:L()*.6}});
  /* wears the best of everything; looks at the set bonus too */
  const put=it=>{const s=slot(it),l=L(),c=P.eq[s];if(!c||LOOT.itemScore(res(it,l))>LOOT.itemScore(res(c,l))){if(c)P.bag.push(c);P.eq[s]=it;}else P.bag.push(it);};
  const find=z=>{const w=SETS.LIST[z].w;return Object.keys(w).filter(k=>w[k]==='find')[0];},mine=(z,s)=>all().some(r=>r.set===SETS.LIST[z].id&&r.slot===s);
  const piece=(z,s)=>{put(SETS.make(SETS.LIST[z].id,s,SETS.level(L()),rng));if(!SETS.missing(SETS.LIST[z].id,all()).length)P.done[SETS.LIST[z].id]=P.day;};
  /* shards, app-hunt.js: gear he does not wear is broken, tasks add basic ones. 10 ultra lift a set piece by 5 levels, 5 legendary ones a mythic, 5 of a kind melt into the next */
  const melt=()=>{const l=L(),S=P.S=P.S||[0,0,0];S[0]+=P.act?tasks:0;P.bag=P.bag.filter(r=>{const n=r.set||r.mythic?null:{common:[1,0],uncommon:[2,0],rare:[4,0],ultra:[5,1],legendary:[5,2]}[r.rarity];if(n)S[n[1]]+=n[0];return !n;});
    if(P.day%7===0)S[1]+=5;if(P.day%30===0)S[2]+=5;while(S[0]>=60){S[0]-=10;S[1]++;} /* he keeps some basic ones for normal gear */
    for(let g=0;g<40;g++){const w=Object.values(P.eq).filter(r=>r.set||r.mythic).sort((a,b)=>res(a,l).ilvl-res(b,l).ilvl)[0];if(!w)return;const lv=res(w,l).ilvl,to=Math.min(l,lv+5,w.mythic&&MYTHIC.canPrestige(w)?MYTHIC.capIl()-1:149);if(to<=lv)return;
      if(w.mythic){while(S[2]<5&&S[1]>=5){S[1]-=5;S[2]++;}if(S[2]<5)return;S[2]-=5;w.il=to;}else{if(S[1]<10)return;S[1]-=10;const n=SETS.make(w.set,w.slot,to,rng);Object.assign(w,{ilvl:n.ilvl,stats:n.stats,perks:n.perks});}P.ups=(P.ups||0)+1;}};
  let got=0;const roll=(n,mods,sp)=>{got=0;for(let i=0;i<n;i++){const it=LOOT.rollChest(L(),0,rng,null,mods);if(sets&&!got&&!sp&&it.rarity==='legendary'&&pool().length){got=1;const z=pick();piece(z,find(z));}else put(it);}},open=()=>P.dead.length?Math.max(...P.dead.map(zone)):-1,O=SETS.ODDS;
  /* the same choice as setPool and setPick in app-sets.js */
  const pool=()=>{const l=[];for(let z=open();z>=0;z--){const k=SETS.missing(SETS.LIST[z].id,all()).length;if(!mine(z,find(z)))l.push([z,6-k]);}return l.sort((a,b)=>b[1]-a[1]);},target=()=>{const l=pool();return l.length?l[0][0]:-1;},
    pick=()=>{const l=pool();let x=rng()*l.reduce((s,o)=>s+(o[1]+1)**2,0);for(const o of l)if((x-=(o[1]+1)**2)<0)return o[0];return target();};
  for(let d=1;d<=days;d++){P.day=d;const active=rng()<.85;P.act=active;if(active){P.xp+=xp*(.7+rng()*.6);roll(1,'daily');if(sets&&target()>=0){P.miss++;if(got)P.miss=0;else if(P.miss>=O.days){P.miss=0;const z=target();piece(z,find(z));}}}
    if(d%7===0)roll(3,LOOT.WEEKLY_MODS);
    if(d%30===0)roll(4,LOOT.MONTHLY_MODS);
    /* two adventures at a time, 14 days each, in the highest set he has reached */
    if(sets&&open()>=0){P.adv=(P.adv||0)+(active?1:0);if(P.adv>=14){P.adv=0;let k=2;for(let z=open();z>=0&&k;z--){const w=SETS.LIST[z].w;Object.keys(w).filter(s=>w[s]!=='find'&&!mine(z,s)).slice(0,k).forEach(s=>{piece(z,s);k--;});}}melt();}
    if(!active)continue;
    for(let k=0;k<3;k++){const i=ORDER[P.dead.length];if(i==null)break;const h=hero();if(BOSS.winChance(h,i,60)<.6)break;const b=B[i],big=b.tier!=='minor',z=zone(i);P.dead.push(i);P.xp+=b.reward.xp;
      if(big){const m=MYTHIC.forBoss(i);if(m)put({mythic:m.id,il:MYTHIC.dropLevel(i)});}
      const n=big?3:b.recLevel>=50?2:1;roll(n,big?LOOT.BOSS_MODS:LOOT.MINOR_MODS,true);}
    if(sets)P.dead.filter(i=>i<9&&!(P.rise=P.rise||{})[i]&&L()>=B[i].recLevel+BOSS.RISE-2).slice(0,1).forEach(i=>{if(BOSS.winChance(hero(),i,60,{risen:true})>=.6){P.rise[i]=1;put(LOOT.makeItem(LOOT.SLOTS[Math.floor(rng()*6)],'legendary',L(),rng));}});
    out.push({d,lv:L(),fl:P.dead.length});}
  const h=hero();return {P,lv:L(),floors:P.dead.length,win:BOSS.ORDER?ORDER.map(i=>i):[],hero:h,log:out};}
module.exports={run,BOSS,SETS,LOOT,MYTHIC,ORDER,zone};
if(require.main===module){const N=+process.argv[2]||24;for(const xp of [90,180])for(const days of [30,60,120,240]){const r=[false,true].map(sets=>{let f=0,l=0,w=0,c=0,hp=0,lag=0,ups=0;for(let s=1;s<=N;s++){const q=run({days,sets,seed:s*31,xp});f+=q.floors/N;ups+=q.P.ups||0;lag+=Object.values(q.P.eq).reduce((s,r)=>s+q.lv-res(r,q.lv).ilvl,0)/6/N;l+=q.lv/N;c+=Object.keys(q.P.done).length/N;
      /* win chance on the big boss nearest above his level, at that boss's level */const L=q.lv,b=ORDER.filter(i=>B[i].tier!=='minor'&&B[i].recLevel>=L)[0];if(b!=null)w+=BOSS.winChance({...q.hero},b,80)/N;hp+=BOSS.power(q.hero.stats)/N;}
    return [f.toFixed(1),l.toFixed(1),(w*100).toFixed(0)+'%',c.toFixed(2),Math.round(hp),'worn '+lag.toFixed(1)+' below him, '+(ups/N).toFixed(0)+' level-ups'];});console.log('xp',xp,'day',days,'| floors, level, win next big, sets done, power | off',r[0].join(' '),'| on',r[1].join(' '));}}
