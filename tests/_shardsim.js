// How many of the six worn pieces somebody can keep at his own level with shards alone, per stretch of levels. node tests/_shardsim.js [gear cost] [shard growth]
const path=require('path'),R=f=>require(path.resolve(__dirname,'..',f));global.LOOT=R('loot.js');global.MYTHIC=R('mythic.js');const BOSS=R('boss.js');
const GXP=[100,1000,6000],BRK={common:[1,0],uncommon:[2,0],rare:[4,0],ultra:[5,1],legendary:[5,2]};
const PL={casual:{h:[1,1,1],p:.7,tasks:1},regular:{h:[1,1,2,2,3],p:.85,tasks:3},hard:{h:[1,2,2,2,3,3,3,5],p:.95,tasks:6}};
const EFS={1:1,2:2,3:3,5:4};
/* rule: {gxn, sh(level,effort), cap(level), task(level)} */
function run(who,rule,seed,days){const P=PL[who],rng=BOSS.makeRng(seed);let xp=0;const B={};
  const band=()=>Math.min(9,Math.floor(BOSS.levelFor(xp,99)/10));
  for(let d=1;d<=days;d++){const L=BOSS.levelFor(xp,99);if(L>=99)break;const b=B[band()]=B[band()]||{days:0,gx:0,hab:0,basic:0,need:0,lv:0};b.days++;let all=true,h=0,g=0;const x0=xp;
    P.h.forEach(e=>{if(rng()<P.p){xp+=UNIT*e*1.35;h+=rule.sh(L,e);}else all=false;});h=Math.min(h,rule.cap(L));
    if(L>=10){const t=Math.min(20,P.tasks*2)*rule.task(L);g+=(h+t)*100;b.hab+=h;b.basic+=h+t;}xp+=Math.min(30,P.tasks*2*(1.5+band()*.28));
    const br=(n,m)=>{for(let i=0;i<n;i++){const it=LOOT.rollChest(L,0,rng,null,m);const v=BRK[it.rarity];if(v&&rng()<.75)g+=v[0]*GXP[v[1]]*(rule.brk?rule.brk(L,v[1]):1);}};
    if(all)br(1,'daily');if(d%7===0){br(3,LOOT.WEEKLY_MODS);g+=5000;}if(d%30===0){br(4,LOOT.MONTHLY_MODS);g+=30000;}
    if(L>=10){b.gx+=g*.7;} /* the rest goes into upgrades */
    for(let l=L;l<BOSS.levelFor(xp,99);l++)b.lv++;b.need+=(xp-x0)*rule.gxn;}
  return B;}
const UNIT=+process.env.UNIT||10;
module.exports={run,PL};
if(require.main===module){const G=+process.argv[2]||13.6,K=+process.argv[3]||10;const m=L=>1+Math.max(0,L-10)/89*(K-1);
  const rules={now:{gxn:20,sh:()=>0,cap:()=>0,task:()=>1},['new gear cost '+G+', shards x'+K]:{gxn:G,sh:(L,e)=>Math.round(EFS[e]*m(L)),cap:L=>Math.round(10*m(L)),brk:(L,k)=>1.2*(1+Math.max(0,L-10)/89*((k?+(process.env.BU||1.5):+(process.env.BB||5))-1)),task:L=>m(L)*(+process.env.T||0)+(1-(+process.env.T||0))}};
  for(const r in rules){console.log('\n'+r);for(const w in PL){let s='';const T={};for(let i=1;i<=12;i++){const b=run(w,rules[r],i*7,1500);for(const k in b){const t=T[k]=T[k]||{gx:0,need:0,hab:0,basic:0,days:0};for(const f in t)t[f]+=b[k][f];}}
    for(const k in T)s+=(' L'+k*10+': '+(T[k].gx/T[k].need).toFixed(1)+' ('+(T[k].hab/T[k].days).toFixed(0)+'/d, '+(T[k].days/12).toFixed(0)+'d)');console.log(w.padEnd(8)+s);}}}
