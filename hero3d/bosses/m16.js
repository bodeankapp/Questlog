/* The Half-Finished Draft: a leather-bound demon rises out of its own book. Its left half is finished; the right half is still a glowing sketch */
import {THREE,C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,claw,glare,fangs,motes,ground,rock,geo,poly,oval,cracks,hull,bar,curve,page,chain,PointLight} from './_small2.js';
export const accent='#ff3d55';
const RI='#ff4a60',RI2='#ff9aa4',DM='#b03048',LE='#6f4433',LE2='#4c2f29',BN='#d6c79f',INK='#30385e',INK2='#475487',P='#d9c89c',P2='#b8a477';
const wire=(pts,t=.03,c=RI)=>mesh(tube(pts.map(p=>[...p,t]),{n:3}),c,{kind:'glow'});
/* drawn limb: rings and long lines round a path of [x,y,z,r] */
function frame(path,{n=5,t=.024,c=RI}={}){const g=group(),V=path.map(p=>new THREE.Vector3(p[0],p[1],p[2])),R=V.map((p,i)=>{const T=V[Math.min(i+1,V.length-1)].clone().sub(V[Math.max(0,i-1)]).normalize(),u=new THREE.Vector3().crossVectors(T,new THREE.Vector3(.12,.05,1)).normalize(),w=new THREE.Vector3().crossVectors(T,u);return Array.from({length:n},(_,k)=>{const a=k/n*6.283;return p.clone().addScaledVector(u,Math.cos(a)*path[i][3]).addScaledVector(w,Math.sin(a)*path[i][3]).toArray();});});
  R.forEach((q,i)=>{if(path[i][3]>.03)g.add(wire([...q,q[0]],t,c));});for(let k=0;k<n;k++)g.add(wire(R.map(q=>q[k]),t,c));return g;}
/* big quill growing along +y; sketch = outline only */
function quill(l,c,sketch){const g=group(),w=l*.17,o=[[0,l*.2],[-w*.8,l*.36],[-w,l*.62],[-w*.55,l*.86],[0,l]];if(sketch){g.add(wire([[0,0,0],[0,l,0]],.022,DM),wire(o.map(p=>[...p,0]),.018,DM),wire(o.map(p=>[-p[0],p[1],0]),.018,DM));for(let i=0;i<3;i++)for(const s of [-1,1])g.add(wire([[0,l*(.34+i*.18),0],[s*w*.8,l*(.44+i*.18),0]],.012,DM));return g;}
  g.add(bar([0,0,.02],[0,l*.97,.02],.05,BN,{r2:.015}));for(const s of [-1,1])for(let i=0;i<7;i++)g.add(aim(mesh(spike(.13*l,.30*l,{d:.22}),i%3===1?INK2:c,{seed:i}),[0,l*(.2+i*.085),0],[s*.55,1,0]));g.add(aim(mesh(spike(.1*l,.24*l,{d:.25}),c),[0,l*.78,0],[0,1,0]));return g;}
export function build(){const root=group(),r=rng(16),add=(...m)=>root.add(...m);
  add(ground(1.95,'#474353'));
  /* the open tome it climbs out of */
  for(const s of [-1,1])add(place(group(mesh(box(1.7,.13,2.4),LE,{at:[0,-.2,0]}),mesh(box(1.55,.34,2.2),P2,{at:[-s*.05,.03,0]}),mesh(box(1.5,.03,2.14),P,{at:[-s*.05,.21,0]}),...[0,1,2,3].map(i=>mesh(box(1.1-(i%3)*.2,.015,.05),'#4a3a34',{at:[-.02,.235,.95-i*.17]})),...[-1,1].map(z=>mesh(box(.32,.2,.32),C.brass,{kind:'metal',at:[s*.72,-.18,z*1.06]}))),[s*.85,.36,.25],[.05,0,s*.13]));
  for(const [x,z,sd] of [[-.95,1.05,3],[-.45,1.2,5]])add(mesh(loft([{y:0,rx:.36,rz:.24},{y:.05,rx:.26,rz:.17}],{n:9,jag:.25,seed:sd}),INK,{kind:'metal',at:[x,.55,z-.1]}));
  /* torso profile, shared by both halves */
  const T=[[.5,.85,.72,-.05],[1.1,.55,.5,-.05],[1.8,.5,.46,.0],[2.5,.72,.58,.05],[3.2,1.05,.74,.1],[3.8,1.2,.72,.05],[4.2,.75,.52,.08],[4.5,.36,.36,.2]],at=(k,a)=>[Math.cos(a)*T[k][1],T[k][0],Math.sin(a)*T[k][2]+T[k][3]],n=6;
  const tri=[];for(let k=0;k<7;k++)for(let i=0;i<n;i++){const a0=Math.PI/2+i/n*Math.PI,a1=a0+Math.PI/n,a=at(k,a0),b=at(k,a1),c=at(k+1,a1),d=at(k+1,a0);tri.push(...a,...b,...d,...b,...c,...d);}add(mesh(geo(tri),LE,{seed:4,jit:.13}));const dk=mesh(geo(tri),'#2b2036',{seed:5});dk.scale.set(-.93,.99,.93);add(dk);
  /* the cut: a wall of ink that still drips */
  add(mesh(poly(T.map(q=>[-(q[2]+q[3]),q[0]]).concat(T.slice().reverse().map(q=>[q[2]-q[3],q[0]]))),INK,{rot:[0,Math.PI/2,0],at:[.01,0,0]}));
  for(let i=0;i<8;i++)add(horn([.03,1.1+i*.42,T[Math.min(6,1+Math.floor(i*.65))][2]*.85],[.25,-1,.2],.42+(i%3)*.16,.08,INK,{kind:'metal',rings:3,curl:[0,0,0]}));
  /* finished side: leather plates, ribs, stitches, clasps */
  for(let i=0;i<5;i++)add(limb([[-1.02+i*.07,3.55-i*.3,.38,.09],[-.62+i*.03,3.4-i*.3,.82-i*.06,.1],[-.08,3.22-i*.28,.9-i*.08,.06]],BN,{n:5,seed:i}));
  for(let k=0;k<3;k++)for(let i=0;i<4;i++)add(aim(mesh(plate([[-.2,0],[.2,0],[.23,.36],[0,.6],[-.23,.36]],.05,{bevel:.012}),(k+i)%2?LE2:'#80523c',{seed:i+k*4}),[-.12-i*.17,2.15-k*.45,.56-i*.13-(k===2?-.02:.02)],[-.12*i,-1,.18]));
  for(const y of [1.3,1.95])add(limb([[-.02,y,.6,.055],[-.4,y+.03,.45,.055],[-.62,y+.05,.05,.05]],C.brass,{kind:'metal',n:4}));
  add(place(page(.55,1.25,{seed:4,lines:7,color:P,curl:.12}),[-.42,1.95,.62],[0,-.35,.08]),place(page(.48,.95,{seed:6,lines:5,color:P2,curl:.12}),[-.72,1.75,.36],[0,-.7,.14]));
  /* sketched side: the same body as construction lines */
  for(let k=0;k<8;k++)add(wire(Array.from({length:7},(_,i)=>at(k,Math.PI/2-i/6*Math.PI)),.03));for(let i=0;i<=5;i++)add(wire(T.map((_,k)=>at(k,Math.PI/2-i/5*Math.PI)),.03));
  for(let k=1;k<7;k++)add(mesh(gem(.065,1),RI2,{kind:'glow',at:at(k,.63)}));for(let i=0;i<4;i++)add(wire([[1.0-i*.06,3.55-i*.3,.38],[.6,3.4-i*.3,.84-i*.06],[.08,3.22-i*.28,.92-i*.08]],.04,RI2));
  /* quills for spines: feathered on one side, outlines on the other */
  for(let i=0;i<5;i++){const a=.22+i*.27,l=2.95-i*.25;for(const s of [-1,1]){const q=group(quill(l,i%2?'#cbb98d':INK,s>0));q.position.set(s*(.2+i*.2),3.95-i*.16,-.5);q.scale.set(s<0?1.45:1.1,s<0?1.1:1,1);q.rotation.set(-.12,0,-s*a);add(q);}}
  /* arms: the same pose twice */
  const A=[[1.05,3.85,.05,.42],[1.7,3.15,.2,.32],[1.72,2.55,.55,.25],[1.5,2.1,1.1,.18]],L=A.map(p=>[-p[0],p[1],p[2],p[3]]);
  add(mesh(rock(.56,4,.14),LE2,{at:[-1.12,3.9,.02]}),limb(L,LE,{seed:6,muscle:.18}));for(let i=0;i<3;i++)add(horn([-1.05-i*.2,4.2-i*.12,.0],[-.5-i*.25,1,.1],.6-i*.08,.15,BN,{seed:i}));for(let i=0;i<3;i++)add(place(mesh(ring(.31-i*.03,.055,{n:8}),i%2?C.brass:LE2,{kind:i%2?'metal':'matte'}),[-1.71+i*.045,2.72-i*.17,.45+i*.17],[1.0,0,0]));
  add(frame(A,{n:5,t:.028}),frame([[1.0,4.1,.05,.3],[1.2,3.9,.05,.5],[1.5,3.6,.08,.36]],{n:5,t:.022}));
  for(const s of [-1,1])for(let i=0;i<4;i++){const x=1.5+(i-1.5)*.17,p=[[s*x,2.12,1.15],[s*(x+(i-1.5)*.1),2.12,1.5],[s*(x+(i-1.5)*.14),1.8,1.75]];if(s<0)add(limb(p.map((q,k)=>[...q,.1-k*.02]),LE2,{n:5}),aim(mesh(tube([[0,0,0,.07],[0,.18,0,.1],[0,.62,.04,0]],{n:4}),C.brass,{kind:'metal'}),p[2],[s*(i-1.5)*.1,-1,.25]));else add(frame(p.map((q,k)=>[...q,.085-k*.015]),{n:3,t:.02}),wire([p[2],[p[2][0]-.05,1.5,1.85],[p[2][0]+.02,1.2,1.9],[p[2][0]+.06,1.5,1.85],p[2]],.022));}
  add(mesh(rock(.23,5,.15),LE2,{at:[-1.5,2.1,1.08]}));
  /* head: broad horned skull, face on */
  const S=[{z:-.5,h:[[0,.52],[.38,.42],[.54,.08],[.36,-.25],[0,-.3]]},{z:.05,h:[[0,.66],[.45,.5],[.66,.1],[.46,-.28],[0,-.34]]},{z:.42,h:[[0,.5],[.36,.38],[.54,.04],[.36,-.38],[0,-.46]]},{z:.66,h:[[0,.22],[.14,.16],[.22,-.06],[.24,-.4],[0,-.48]]}],J=[{z:-.1,h:[[0,-.62],[.5,-.3],[.56,-.5],[.36,-.8],[0,-.86]]},{z:.35,h:[[0,-.76],[.4,-.64],[.44,-.78],[.28,-.98],[0,-1.04]]},{z:.62,h:[[0,-.8],[.2,-.76],[.22,-.86],[.12,-1.02],[0,-1.06]]}];
  const half=(Q,c,sd)=>{const v=[],f=(k,j)=>[-Q[k].h[j][0],Q[k].h[j][1],Q[k].z],e=Q.length-1;for(let z=0;z<e;z++)for(let i=0;i<4;i++){const a=f(z,i),b=f(z,i+1),d=f(z+1,i+1),g=f(z+1,i);v.push(...a,...b,...d,...a,...d,...g);}for(const k of [0,e])for(let i=1;i<4;i++)v.push(...f(k,0),...f(k,i),...f(k,i+1));return mesh(geo(v),c,{seed:sd,jit:.13});},draw=(Q,g)=>{Q.forEach(s=>g.add(wire(s.h.map(p=>[p[0]+.02,p[1],s.z]),.027)));for(let i=0;i<5;i++)g.add(wire(Q.map(s=>[s.h[i][0]+.02,s.h[i][1],s.z]),.027));};
  const h=group(half(S,BN,4),half(J,BN,5),mesh(poly(S.map(s=>[-s.z,s.h[0][1]]).concat(S.slice().reverse().map(s=>[-s.z,s.h[4][1]]))),INK,{rot:[0,Math.PI/2,0],at:[.005,0,0]}),mesh(rock(.34,3,.1),'#120f1a',{at:[-.2,-.5,.1]}));for(const [Q,q] of [[S,6],[J,7]]){const d=half(Q,'#33233a',q);d.scale.set(-.94,.95,.95);h.add(d);}draw(S,h);draw(J,h);
  h.add(mesh(oval(.42,.36,7),'#140f16',{at:[-.29,.05,.6],rot:[0,-.45,0]}),glare([-.29,.05,.65],.44,-1,RI,{rot:[0,-.38,0]}),glare([.29,.05,.65],.44,1,RI,{rot:[0,.38,0]}),limb([[-.03,.1,.76,.09],[-.3,.27,.68,.12],[-.7,.42,.2,.05]],BN,{n:5}),limb([[-.12,-.25,.68,.07],[-.4,-.18,.52,.1],[-.6,.0,.1,.05]],BN,{n:5}),wire([[.03,.12,.78],[.3,.3,.7],[.7,.44,.2]],.055),wire([[.12,-.25,.7],[.4,-.18,.54],[.6,0,.1]],.035),mesh(poly([[0,-.05],[-.1,-.26],[0,-.2]]),'#140f16',{at:[-.01,0,.69]}),wire([[.02,-.05,.7],[.1,-.26,.7],[.02,-.2,.7]],.02));
  for(const s of [-1,1])for(let i=0;i<5;i++){const x=s*(.05+i*.085),z=.68-i*.05,l=i===2?.36:.22,m=i===3?.3:.18;if(s<0)h.add(horn([x,-.42+i*.01,z],[0,-1,.03],l,.055,'#eee2c0',{rings:3,curl:[0,0,0]}),horn([x,-.8+i*.035,z-.05],[0,1,.03],m,.05,'#eee2c0',{rings:3,curl:[0,0,0]}));else h.add(wire([[x-.035,-.42,z],[x,-.42-l,z+.01],[x+.035,-.42,z]],.014,RI2),wire([[x-.035,-.8+i*.035,z-.05],[x,-.8+m,z-.04],[x+.035,-.8+i*.035,z-.05]],.014,RI2));}
  const Hn=curve([[.42,.42,-.1],[1.0,.6,-.15],[1.3,1.05,.0],[1.15,1.6,.15]],6);h.add(mesh(tube(Hn.map((p,i)=>[-p[0],p[1],p[2],i===6?0:.21*(1-i*.13)*(i%2?1.12:1)]),{n:6}),INK2,{kind:'metal',seed:4}),frame(Hn.map((p,i)=>[...p,i===6?.005:.2*(1-i*.13)]),{n:4,t:.022}));
  h.add(horn([-.3,.55,-.05],[-.35,1,-.1],.55,.11,INK2,{kind:'metal'}),limb([[0,.7,-.4,.04],[0,.72,.05,.05],[0,.54,.44,.05],[0,.25,.7,.04]],C.brass,{kind:'metal',n:4}));for(let i=0;i<4;i++)h.add(bar([-.08,.62-i*.02-(i>1?.1*(i-1):0),-.2+i*.2],[.07,.64-i*.02-(i>1?.1*(i-1):0),-.17+i*.2],.018,INK));
  add(place(h,[0,4.65,.85],[.14,.12,.03],1.35));
  /* loose pages lifted off the tome */
  for(const [x,y,z,a] of [[-1.35,.85,.0,.5],[1.3,.8,.1,-.5],[-.9,.75,-.5,.3],[.9,.8,-.5,-.3]])add(place(page(.7,.85,{seed:x*10+40,lines:5,curl:.25}),[x,y+.35,z],[-.25,a*-.6,a]));
  add(motes(14,1,1.8,.9,5.8,RI2,{size:.045}));return {root,az:.2,el:-.06};}
