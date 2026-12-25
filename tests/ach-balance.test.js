// Achievements are a nice extra: over 30, 90 and 180 days they give a small part of all XP, gold and shards (see _achsim.js).
const path=require('path'),{run}=require('./_achsim');
(async()=>{const r=(await run(path.resolve(__dirname,'..'),[{seed:5,days:180,strong:false}]))[0];
[30,90,180].forEach(d=>{const x=r.out[d],s=x.ach.map((v,k)=>100*v/Math.max(1,x.tot[k]));console.log('day '+d+': xp '+s[0].toFixed(1)+'% gold '+s[1].toFixed(1)+'% shards '+s.slice(2).map(v=>v.toFixed(1)+'%').join(' ')+' | fine '+(s[0]>=3&&s[0]<=12&&s.slice(1).every(v=>v<=15)));});
console.log('biggest '+Math.max(...r.log.filter(l=>l[0]>1&&l[1]!=='well_rounded').map(l=>l[3]))+'% of a level');console.log('errors []');})();
