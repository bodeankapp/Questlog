/* The Overgrowth: an ancient tortoise. Every small thing left lying has rooted on its back and taken over. */
import {THREE,C,rng,loft,geo,rock,ring,gem,box,mesh,group,place,plate,tube,spike,thorn,aim,limb,horn,glare,claw,motes,ground,cracks,hull,poly,oval,fur} from '../bosskit.js';
import {crag,chain,fissures} from './_big1.js';
import {foliage,bloom,bramble,orient,spline,V} from './_mayjun.js';
export const accent='#b6ff4d';
const A=accent,HOT='#efffb0',SK='#67704a',SK2='#4b533c',SK3='#828a5a',SH='#8f6a3c',SH2='#6e4c2c',SH3='#b38a4c',ROOT='#6b4c33',VI='#4c6a2e',VI2='#35502a',L1=['#5f8a33','#416b2c','#86a83e'],COR=['#ff7a5c','#ff9a78','#e85a52'],RU='#8f4a2a',IR='#5d5f5c',WD='#8a6a48',BN='#d9caa0';
function greenhouse(){const g=group(),W=1.5,D=1.15,H=.95,R=.75,bar=(a,b,t=.045)=>g.add(mesh(tube([[...a,t],[...b,t]],{n:4}),RU,{kind:'metal',jit:.14}));
  for(const x of [-W/2,-W/6,W/6,W/2]){bar([x,0,D/2],[x,H,D/2]);bar([x,0,-D/2],[x,H,-D/2]);if(x!==W/6)bar([x,H,D/2],[x,H+R,0]);bar([x,H,-D/2],[x,H+R,0]);}
  for(const y of [.02,H*.5,H])for(const z of [-D/2,D/2])bar([-W/2,y,z],[W/2,y,z]);bar([-W/2,H+R,0],[W/2,H+R,0],.06);for(const s of [-1,1]){bar([s*W/2,H,-D/2],[s*W/2,H,D/2]);bar([s*W/2,H*.5,-D/2],[s*W/2,H*.5,D/2]);bar([s*W/2,0,0],[s*W/2,H+R,0]);}
  /* panes: whole, broken to splinters, gone */
  const pane=(a,b,c,d,k)=>{if(k===2)return;const m=k?[a,b,[(a[0]*.6+c[0]*.4),(a[1]*.6+c[1]*.4),(a[2]*.6+c[2]*.4)],d]:[a,b,c,d];g.add(mesh(geo([...m[0],...m[1],...m[2],...m[0],...m[2],...m[3]]),k?'#a9c79a':'#7fae7a',{jit:.12,grad:-.3}));};
  let q=0;for(let i=0;i<3;i++){const x=-W/2+i*W/3,X=x+W/3;for(let j=0;j<2;j++)pane([x,j*H/2,D/2],[X,j*H/2,D/2],[X,(j+1)*H/2,D/2],[x,(j+1)*H/2,D/2],[0,1,2,1,0,1][q++]);pane([x,H,D/2],[X,H,D/2],[X,H+R,0],[x,H+R,0],[1,2,0][i]);}
  for(const s of [-1,1])pane([s*W/2,0,-D/2],[s*W/2,0,0],[s*W/2,H,0],[s*W/2,H,-D/2],0),pane([s*W/2,0,0],[s*W/2,0,D/2],[s*W/2,H*.5,D/2],[s*W/2,H*.5,0],1);
  g.add(mesh(box(W*.9,H*.7,D*.75),'#2a3a1c',{at:[0,H*.36,0]}));for(let i=0;i<5;i++)g.add(mesh(gem(.17,1.3),A,{kind:'glow',at:[-.5+i*.25,.3+(i%2)*.35,.38],rot:[i,i,0]}));
  g.add(foliage([0,.75,.1],.62,60,L1,{seed:4,leaf:.17}));return g;}
export function build(){const root=group(),r=rng(5),add=(...m)=>root.add(...m);
  /* ---- shell ---- */
  const S=group(),c0=[0,0,0],rx=2.02,ry=2.35,rz=2.1,dm=(a,e,k=1)=>[Math.sin(a)*Math.cos(e)*rx*k,Math.sin(e)*ry*k,Math.cos(a)*Math.cos(e)*rz*k],nr=(a,e)=>[Math.sin(a)*Math.cos(e)/rx,Math.sin(e)/ry,Math.cos(a)*Math.cos(e)/rz];
  S.add(mesh(loft([{y:-.35,rx:1.5,rz:1.6},{y:0,rx:rx*.96,rz:rz*.96},{y:.8,rx:rx*.9,rz:rz*.9},{y:1.6,rx:rx*.68,rz:rz*.68},{y:2.2,rx:rx*.28,rz:rz*.28}],{n:14,jag:.02}),'#2f2a1c'));
  const gone=new Set(['0,1','1,8','2,2','0,10']);
  [[.24,12,.60],[.62,11,.60],[1.0,7,.62]].forEach(([e,n,w],j)=>{for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*6.283,k=gone.has(j+','+i);if(k){for(let q=0;q<4;q++)S.add(mesh(gem(.12+.05*r(),1.5),A,{kind:'glow',at:dm(a+(r()-.5)*.3,e+(r()-.5)*.2,.95),rot:[r()*3,r()*3,0]}));continue;}
      const p=loft([{y:-.1,rx:w,rz:w*.86},{y:.1,rx:w*.97,rz:w*.84},{y:.2,rx:w*.7,rz:w*.6},{y:.22,rx:w*.64,rz:w*.55},{y:.36,rx:w*.34,rz:w*.3}],{n:6,jag:.05,seed:i+j*20,rot:.52});S.add(orient(mesh(p,[SH,SH2,SH3][(i+j)%3],{seed:i+j*9,jit:.15,grad:-.35}),dm(a,e,.97),nr(a,e),[0,1,.01]));
      if(j<2&&i%2)S.add(orient(mesh(spike(.3,.5+.2*r(),{d:.8}),BN,{seed:i,grad:.4}),dm(a,e,1.08),nr(a,e)));}});
  /* rim: thick horn plates with spikes */
  for(let i=0;i<18;i++){const a=i/18*6.283;S.add(orient(mesh(loft([{y:-.12,rx:.40,rz:.26},{y:.16,rx:.36,rz:.2},{y:.3,rx:.2,rz:.12}],{n:6,jag:.06,seed:i}),i%2?SH3:SH2,{seed:i,jit:.13}),[Math.sin(a)*rx*.98,-.02,Math.cos(a)*rz*.98],[Math.sin(a),-.25,Math.cos(a)],[0,1,0]));}
  /* moss in the seams, flowers */
  for(let i=0;i<14;i++){const a=r()*6.283,e=.1+r()*1.1;S.add(foliage(dm(a,e,1.05),.3+.2*r(),16,L1,{seed:i+30,leaf:.17,sq:[1,.6,1]}));}
  [[-.5,.45],[-.2,.8],[.35,.42],[.75,.75],[1.15,.4],[-.95,.62],[1.5,.8],[.15,1.05],[-1.35,.35],[.6,.15],[1.9,.45],[-.75,.1]].forEach(([a,e],i)=>S.add(bloom(dm(a,e,1.2),nr(a,e),.27+.1*(i%3),COR[i%3],'#fff0a0',{seed:i})));
  /* broken fence, grown into the front of the shell */
  for(let i=0;i<9;i++){if(i===4)continue;const a=-1.25+i*.2,p=dm(a,.13,1.16),h=[1.1,1.3,.65,1.25,0,1.3,.75,1.2,1.05][i],m=mesh(plate([[-.12,-.3],[.12,-.3],[.12,h-.18],[0,h],[-.12,h-(i%3===2?.4:.18)]],.07,{bevel:.012}),i%2?WD:'#a08661',{seed:i,jit:.13,grad:.4});S.add(orient(m,p,[Math.sin(a)*.35,1,Math.cos(a)*.35+(r()-.5)*.2],[Math.sin(a),0,Math.cos(a)]));m.rotateZ((r()-.5)*.35);}
  for(const [y,b] of [[.32,1.2],[.78,1.16]])S.add(mesh(tube([-1.3,-.9,-.5].map(a=>{const p=dm(a,.13,b);return [p[0]*1.03,p[1]+y-.1,p[2]*1.03,.065];}),{n:4}),WD),mesh(tube([-.25,.1,.42].map(a=>{const p=dm(a,.13,b);return [p[0]*1.03,p[1]+y-.1,p[2]*1.03,.065];}),{n:4}),WD));
  S.add(place(greenhouse(),[.35,1.85,-.15],[.06,.5,-.2],1.22));
  /* spade and fork left standing in the shell */
  const spade=group(mesh(tube([[0,0,0,.055],[0,1.7,0,.05]],{n:5}),WD),mesh(tube([[-.2,1.72,0,.05],[.2,1.72,0,.05]],{n:4}),WD),mesh(plate([[-.24,-.6],[0,-.75],[.24,-.6],[.24,.05],[-.24,.05]],.05,{bevel:.015}),RU,{kind:'metal'}));S.add(place(spade,[-1.25,1.85,.3],[.15,.3,.42]));
  add(place(S,[.1,2.3,-.75],[-.16,0,.04],[1,1.14,1]));
  /* belly */
  add(mesh(loft([{y:1.0,rx:1.1,rz:1.2},{y:1.35,rx:1.5,rz:1.6},{y:2.1,rx:1.7,rz:1.75}],{n:10,jag:.04}),'#5b5238',{at:[0,0,-.7]}));
  /* ---- legs like tree stumps with root claws ---- */
  const leg=(P,s,seed,big)=>{add(limb(P,SK,{n:9,seed,muscle:.12,jag:.07}));const f=P[P.length-1];for(let i=0;i<7;i++){const a=(i/6-.5)*2.7+s*.15,d=[Math.sin(a),0,Math.cos(a)],q=f[3]*.75;add(mesh(tube([[f[0]+d[0]*q*.5,f[1]+.12,f[2]+d[2]*q*.5,.24*big],[f[0]+d[0]*q*1.35,f[1]+.02,f[2]+d[2]*q*1.35,.2*big],[f[0]+d[0]*q*2.0,.1,f[2]+d[2]*q*2.0,.12*big],[f[0]+d[0]*q*2.75,.0,f[2]+d[2]*q*2.75+.05,0]],{n:5,jag:.1,seed:i+seed}),i%2?ROOT:'#83603f',{seed:i}));}
    for(let i=0;i<9;i++){const u=.15+r()*.7,k=Math.min(P.length-2,Math.floor(u*(P.length-1))),t=u*(P.length-1)-k,p=[0,1,2,3].map(j=>P[k][j]+(P[k+1][j]-P[k][j])*t),a=(r()-.5)*2.6+s*.3,d=[Math.sin(a),.1,Math.cos(a)];add(orient(mesh(loft([{y:-.08,rx:.24,rz:.2},{y:.08,rx:.2,rz:.16},{y:.13,rx:.08,rz:.06}],{n:6,jag:.1,seed:i}),i%2?SK2:SK3,{seed:i}),[p[0]+d[0]*p[3]*1.05,p[1],p[2]+d[2]*p[3]*1.05],d));}};
  leg([[-1.15,2.25,.55,.72],[-1.62,1.35,1.15,.58],[-1.5,.42,1.45,.52]],-1,3,1.05);leg([[1.15,2.25,.55,.72],[1.72,1.45,.95,.58],[1.62,.42,1.05,.52]],1,5,1.05);
  leg([[1.15,1.9,-1.7,.65],[1.5,1.0,-1.9,.5],[1.5,.4,-1.75,.46]],1,8,.8);leg([[-1.15,1.9,-1.7,.65],[-1.5,1.0,-1.9,.5],[-1.5,.4,-1.75,.46]],-1,9,.8);
  /* ---- neck ---- */
  const N=spline([[0,2.15,.4,.85],[.05,2.0,1.5,.72],[-.1,2.25,2.25,.58],[-.3,2.72,2.6,.52]],14);add(mesh(tube(N,{n:10,jag:.05,seed:4}),SK2,{seed:4}));
  N.forEach((p,i)=>{if(i>2&&i<14){add(mesh(ring(p[3]*1.0,.09,{n:12,m:4}),i%2?SK:SK3,{at:p.slice(0,3),rot:[i<7?-.1+i*.07:.55+(i-7)*.08,0,0],seed:i}));}});
  add(fissures(N,4,A,{t:.04,face:[.3,.2,1],push:1.1,len:4}));
  /* ---- head ---- */
  const h=group(),HB='#5d4a30';h.add(mesh(hull([{z:-.75,h:[[0,.34],[.3,.26],[.42,0],[.3,-.25],[0,-.3]]},{z:-.15,h:[[0,.5],[.36,.42],[.54,.06],[.4,-.2],[0,-.22]]},{z:.35,h:[[0,.46],[.3,.38],[.47,.03],[.37,-.17],[0,-.15]]},{z:.8,h:[[0,.33],[.2,.25],[.32,-.02],[.27,-.2],[0,-.14]]},{z:1.05,h:[[0,.2],[.12,.13],[.18,-.08],[.14,-.26],[0,-.2]]}],{jag:.04,seed:3}),SK,{seed:3}));
  h.add(mesh(hull([{z:.42,h:[[0,.4],[.2,.33],[.4,.02],[.41,-.26],[0,-.2]]},{z:.85,h:[[0,.36],[.17,.28],[.32,-.03],[.3,-.3],[0,-.2]]},{z:1.12,h:[[0,.24],[.1,.16],[.17,-.1],[.13,-.4],[0,-.42]]},{z:1.25,h:[[0,.02],[.04,-.04],[.07,-.25],[.04,-.62],[0,-.66]]}],{jag:.02,seed:6}),HB,{seed:6,jit:.13,grad:-.3}));
  const J=group(mesh(hull([{z:-.35,h:[[0,.05],[.36,.06],[.42,-.12],[.26,-.3],[0,-.32]]},{z:.4,h:[[0,.0],[.34,.05],[.36,-.1],[.2,-.27],[0,-.28]]},{z:.95,h:[[0,.05],[.17,.14],[.18,-.02],[.1,-.18],[0,-.2]]},{z:1.12,h:[[0,.28],[.04,.24],[.05,.05],[.03,-.05],[0,-.06]]}],{seed:4}),HB,{seed:4}),mesh(poly([[-.3,-.2],[.3,-.2],[.14,.9],[-.14,.9]]),'#6d1f1c',{at:[0,.07,0],rot:[1.57,0,0]}),mesh(tube([[0,.05,-.1,.13],[0,.16,.4,.12],[0,.12,.75,.05],[0,.2,.95,0]],{n:5,flat:.6}),'#a8403a'));
  for(const s of [-1,1]){for(let i=0;i<6;i++){const u=i/5;h.add(horn([s*(.41-.2*u),-.2-.05*u,.42+u*.68],[s*.1,-1,.05],.17+.07*(i%2),.06,BN,{rings:2,curl:[0,0,-.2],seed:i}));if(i<5)J.add(horn([s*(.33-.15*u),.03+.05*u,.35+u*.55],[s*.1,1,.05],.16+.05*(i%2),.05,BN,{rings:2,curl:[0,0,-.2],seed:i}));}
    /* heavy bark brow, eye, cheek plates */
    h.add(aim(mesh(crag(.24,5+s),ROOT,{scale:[1.15,.55,1.6],seed:4}),[s*.36,.40,.25],[s*.35,1,-.25]));h.add(glare([s*.47,.17,.28],.42,s,A,{h:.34,tilt:.34,rot:[0,s*.98,0]}));
    for(let i=0;i<5;i++)h.add(orient(mesh(loft([{y:-.04,rx:.17,rz:.14},{y:.07,rx:.1,rz:.08}],{n:6,jag:.08,seed:i}),i%2?SK3:SK2,{seed:i}),[s*(.5-.03*i),-.04+(i%2)*.16-.05*i,-.05-.15*i],[s,.1,0]));
    /* dead boughs as horns */
    h.add(horn([s*.28,.4,-.2],[s*.7,.75,-.6],1.05,.16,ROOT,{curl:[s*.25,.15,.35],rings:7,ridge:.25,seed:3}),horn([s*.62,.85,-.62],[s*1,.35,.1],.45,.09,ROOT,{curl:[0,.6,0],rings:4}),horn([s*.78,1.02,-.66],[-s*.4,1,-.1],.4,.08,ROOT,{curl:[0,.3,.2],rings:4}),horn([s*.42,.18,-.45],[s*1,.25,-.7],.7,.12,ROOT,{curl:[0,.5,0],rings:5}));h.add(foliage([s*.72,.95,-.62],.16,8,L1,{seed:s+4,leaf:.13}));
    h.add(mesh(gem(.035,1),'#1a120c',{at:[s*.08,.18,1.14]}));}
  h.add(cracks([[[.1,.5,.1],[.02,.47,.35],[.12,.4,.55]],[[-.15,.5,-.2],[-.05,.52,.0],[-.14,.49,.2]]],A,.025));
  h.add(foliage([0,.48,-.35],.38,34,L1,{seed:8,leaf:.15,sq:[1,.5,1]}));h.add(bloom([.18,.62,-.2],[.2,1,.4],.26,COR[0],'#fff0a0'),bloom([-.2,.6,-.42],[-.3,1,.2],.2,COR[1],'#fff0a0'));
  /* moss beard */
  for(let i=0;i<26;i++){const u=i%13/12*2-1,b=i>12?1:0,l=(.55+.75*(1-u*u))*(.65+.5*r())*(b?.75:1),x=u*.33,z=(b?.75:.35)-Math.abs(u)*.45;J.add(mesh(tube([[0,.06,0,.05],[(r()-.5)*.1,-l*.45,.03,.075],[(r()-.5)*.2,-l,-.05,0]],{n:4,jag:.1,seed:i}),[L1[1],'#74893c',L1[0],'#54662c'][i%4],{seed:i,at:[x,-.18,z],grad:-.3}));}
  h.add(place(J,[0,-.2,.0],[.52,0,0]));h.add(mesh(gem(.17,1),A,{kind:'glow',at:[0,-.2,.12]}));
  add(place(h,[-.35,2.85,2.75],[.16,-.45,.08],1.36));
  /* ---- vines that reach up, holding what was left lying ---- */
  const v1=bramble([[-1.4,2.9,-.4,.3],[-2.2,3.9,-.2,.24],[-2.1,5.2,.1,.19],[-1.55,6.0,.5,.14],[-1.5,6.5,1.0,.09]],18,VI,{leaf:L1,th:BN,seed:3}),v2=bramble([[1.5,3.1,-.6,.3],[2.25,4.1,-.3,.24],[2.35,5.4,.0,.19],[2.0,6.3,.5,.14],[1.7,6.35,1.1,.09]],18,VI2,{leaf:L1,th:BN,seed:6}),v3=bramble([[-.5,4.0,-1.2,.26],[-.9,5.4,-1.3,.2],[-.5,6.6,-.9,.15],[.1,7.1,-.4,.09]],14,VI,{leaf:L1,th:BN,seed:9});add(v1,v2,v3);
  /* shears at one tip, open like a beak */
  const sh=group();for(const s of [-1,1])sh.add(place(group(mesh(plate([[-.09,0],[.1,0],[.13,.5],[0,1.05],[-.03,.5]].map(p=>[p[0]*s,p[1]]),.05,{bevel:.012}),'#9a8f80',{kind:'metal',jit:.16}),mesh(tube([[0,0,0,.05],[-s*.12,-.4,0,.055],[-s*.05,-.8,0,.05]],{n:5}),RU)),[0,0,s*.03],[0,0,-s*.38]));sh.add(mesh(gem(.09,1),IR,{kind:'metal'}));add(place(sh,[-1.5,6.62,1.18],[.95,.1,.25],1.15));
  /* rake at the other */
  const rk=group(mesh(tube([[0,-.9,0,.05],[0,.95,0,.045]],{n:5}),WD),mesh(box(.95,.09,.09),RU,{kind:'metal',at:[0,.98,0]}));for(let i=0;i<6;i++)rk.add(horn([-.42+i*.168,.98,.03],[0,-.15,1],i===2?.16:.36,.045,'#9a8f80',{rings:3,curl:[0,-.4,0],kind:'metal'}));add(place(rk,[1.8,6.2,1.05],[.35,-.35,.05],1.0));
  add(bloom([.14,7.12,-.3],[.2,.5,1],.62,COR[0],'#fff0a0',{n:8}));
  for(const [v,i,s] of [[v1,8,.3],[v2,7,.34],[v2,12,.24],[v1,13,.22],[v3,8,.26]]){const p=v.userData.P[i];add(bloom([p[0],p[1],p[2]+p[3]],[p[0]>0?.4:-.4,.4,1],s,COR[i%3],'#fff0a0',{seed:i}));}
  /* brambles creeping over the shell and legs */
  add(bramble([[-1.9,2.3,.9,.1],[-1.2,3.2,1.0,.15],[-.1,3.75,.75,.16],[1.1,3.5,.85,.14],[1.9,2.7,.7,.1]],20,VI2,{th:BN,seed:12,every:1}),bramble([[1.8,2.6,.9,.12],[2.25,1.7,1.3,.12],[1.7,1.0,1.65,.1],[1.05,.55,1.35,.06]],14,VI,{th:BN,seed:14}),bramble([[-1.7,2.4,1.0,.12],[-2.2,1.6,1.5,.12],[-1.6,.95,2.05,.1],[-.95,.6,1.7,.05]],14,VI,{th:BN,seed:15,leaf:L1}));
  /* a watering can and a wheel, swallowed at its feet */
  const can=group(mesh(loft([{y:0,rx:.3,rz:.3},{y:.5,rx:.27,rz:.27}],{n:9}),RU,{kind:'metal',jit:.18}),mesh(tube([[.22,.12,0,.08],[.6,.5,0,.05],[.68,.58,0,.13]],{n:6}),RU,{kind:'metal'}),mesh(ring(.25,.035,{n:9,m:4,arc:3.3}),IR,{kind:'metal',at:[-.02,.46,0]}));add(place(can,[.35,.12,2.35],[.3,.5,.42],1.15));
  add(mesh(loft([{y:0,rx:2.35,rz:2.3},{y:.12,rx:2.1,rz:2.05},{y:.26,rx:1.3,rz:1.3}],{n:13,jag:.06,seed:6}),'#53452c',{seed:6,jit:.15,at:[0,-.02,.1]}));
  for(let i=0;i<20;i++){const a=r()*6.283,q=1.7+.55*r();add(foliage([Math.cos(a)*q,.12,Math.sin(a)*q+.1],.22+.15*r(),12,L1,{seed:i+60,leaf:.17}));if(i%4===0)add(bloom([Math.cos(a)*q,.38,Math.sin(a)*q+.15],[0,1,.5],.2,COR[i%3],'#fff0a0'));}
  add(motes(26,.9,2.3,.8,6.6,A,{size:.05}));
  return {root,az:.42,el:-.03,exposure:1.2};}
