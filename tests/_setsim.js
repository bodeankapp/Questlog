// A player over time, with and without full sets: what the sets do to gear, floors and win chances. Used by sets.test.js; run alone for a table: node tests/_setsim.js
const path=require('path'),R=f=>require(path.resolve(__dirname,'..',f));
global.LOOT=R('loot.js');global.MYTHIC=R('mythic.js');global.SETS=R('sets.js');const BOSS=global.BOSS=R('boss.js');
const B=BOSS.BOSSES,ORDER=BOSS.ORDER.filter(i=>!B[i].beyond),zone=i=>Math.min(8,ORDER.slice(0,ORDER.indexOf(i)).filter(x=>B[x].tier!=='minor').length);
const res=(r,L)=>r&&(r.mythic?MYTHIC.resolve(r,L):r),slot=r=>r.mythic?MYTHIC.byId(r.mythic).slot:r.slot;
function run({days,sets,seed,xp=150,hunt=false}){const rng=BOSS.makeRng(seed),P={xp:0,eq:{},bag:[],dead:[],miss:0,done:{}},out=[];
  const L=()=>BOSS.levelFor(P.xp,99),all=()=>P.bag.concat(Object.values(P.eq));
  const stats=()=>{const l=L(),m={};LOOT.SLOTS.forEach(s=>{m[s]=res(P.eq[s],l)||null;});const b=BOSS.baseStats(l),g=LOOT.totalStats(m),t={};['atk','spd','def','hp','crit','luck'].forEach(k=>{t[k]=(b[k]||0)+(g[k]||0);});if(sets){const x=SETS.bonus(P.eq);t.atk*=1+x.atk/100;t.def*=1+x.def/100;t.hp*=1+x.hp/100;t.crit+=x.crit;t.luck+=x.luck;}return t;};
  const hero=()=>({level:L(),stats:stats(),skillLevels:{body:L()*.6,mind:L()*.6,craft:L()*.6,career:L()*.6,spirit:L()*.6}});
  /* wears the best of everything; looks at the set bonus too */
  const put=it=>{const s=slot(it),l=L(),c=P.eq[s];if(!c||LOOT.itemScore(res(it,l))>LOOT.itemScore(res(c,l))){if(c)P.bag.push(c);P.eq[s]=it;}else P.bag.push(it);};
  const piece=z=>{const id=SETS.LIST[z].id,m=SETS.missing(id,all());if(!m.length){const lo=all().filter(r=>r.set===id).sort((a,b)=>a.ilvl-b.ilvl)[0];if(lo&&lo.ilvl<SETS.level(L())){const n=SETS.make(id,lo.slot,SETS.level(L()),rng);Object.assign(lo,{ilvl:n.ilvl,stats:n.stats,perks:n.perks});}return;}
    put(SETS.make(id,m[Math.floor(rng()*m.length)],SETS.level(L()),rng));if(m.length===1&&!P.done[id])P.done[id]=P.day;};
  const roll=(n,mods,sp)=>{for(let i=0;i<n;i++){if(sets&&i===0&&sp!=null)piece(sp);else put(LOOT.rollChest(L(),0,rng,null,mods));}},open=()=>P.dead.length?Math.max(...P.dead.map(zone)):-1,O=SETS.ODDS;
  /* the same choice as setPool and setPick in app-sets.js */
  const pool=()=>{const l=[];for(let z=open();z>=0;z--){const k=SETS.missing(SETS.LIST[z].id,all()).length;if(k)l.push([z,6-k]);}return l.sort((a,b)=>b[1]-a[1]);},target=()=>{const l=pool();return l.length?l[0][0]:open();},
    pick=()=>{const l=pool();let x=rng()*l.reduce((s,o)=>s+(o[1]+1)**2,0);for(const o of l)if((x-=(o[1]+1)**2)<0)return o[0];return target();};
  for(let d=1;d<=days;d++){P.day=d;const active=rng()<.85;if(active){P.xp+=xp*(.7+rng()*.6);roll(1,'daily');if(sets){const t=target();if(t>=0){const sure=++P.miss>=O.days;if(sure||rng()*100<O.day){P.miss=0;piece(sure?t:pick());}}}}
    if(d%7===0){const t=pick();roll(3,LOOT.WEEKLY_MODS,t>=0&&rng()*100<O.week?t:null);}
    if(d%30===0){const t=pick();roll(4,LOOT.MONTHLY_MODS,t>=0?t:null);}
    if(!active)continue;
    for(let k=0;k<3;k++){const i=ORDER[P.dead.length];if(i==null)break;const h=hero();if(BOSS.winChance(h,i,60)<.6)break;const b=B[i],big=b.tier!=='minor',z=zone(i);P.dead.push(i);P.xp+=b.reward.xp;
      if(big){const m=MYTHIC.forBoss(i);if(m)put({mythic:m.id,il:MYTHIC.dropLevel(i)});}
      const n=big?3:b.recLevel>=50?2:1;roll(n,big?LOOT.BOSS_MODS:LOOT.MINOR_MODS,big||rng()*100<O.small?z:null);}
    if(sets)P.dead.filter(i=>i<9&&!(P.rise=P.rise||{})[i]&&L()>=B[i].recLevel+BOSS.RISE-2).slice(0,1).forEach(i=>{if(BOSS.winChance(hero(),i,60,{risen:true})>=.6){P.rise[i]=1;piece(zone(i));}});
    out.push({d,lv:L(),fl:P.dead.length});}
  const h=hero();return {P,lv:L(),floors:P.dead.length,win:BOSS.ORDER?ORDER.map(i=>i):[],hero:h,log:out};}
module.exports={run,BOSS,SETS,LOOT,MYTHIC,ORDER,zone};
if(require.main===module){const N=+process.argv[2]||24;for(const xp of [90,180])for(const days of [30,60,120,240]){const r=[false,true].map(sets=>{let f=0,l=0,w=0,c=0,hp=0;for(let s=1;s<=N;s++){const q=run({days,sets,seed:s*31,xp});f+=q.floors/N;l+=q.lv/N;c+=Object.keys(q.P.done).length/N;
      /* win chance on the big boss nearest above his level, at that boss's level */const L=q.lv,b=ORDER.filter(i=>B[i].tier!=='minor'&&B[i].recLevel>=L)[0];if(b!=null)w+=BOSS.winChance({...q.hero},b,80)/N;hp+=BOSS.power(q.hero.stats)/N;}
    return [f.toFixed(1),l.toFixed(1),(w*100).toFixed(0)+'%',c.toFixed(2),Math.round(hp)];});console.log('xp',xp,'day',days,'| floors, level, win next big, sets done, power | off',r[0].join(' '),'| on',r[1].join(' '));}}
