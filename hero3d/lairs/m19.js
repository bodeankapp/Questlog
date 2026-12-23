/* The hall of doors nobody took: every storey full of them, those who could not choose sit where they stopped, and the great balance weighs what is left */
import * as K from '../worlds/_kit.js';import * as S from './_small3.js';
const {W,metal,glow,mix,rng}=K;
export const look={key:['#ffe2b4',2.3,[-3.5,6,4]],fill:['#6a6c80',.7,[4,2,5]],rim:['#ffc070',.9,[3,3,-5]],rim2:['#a08868',.7,[-4,3,-4]],sky:'#6c6a72',ground:'#2c261f',hemi:.6,exp:1.0,amb:'#211e20',edge:'#5a4c38',haze:['#4a3a22',10,27],top:.45,low:.45,bloom:.9};
export function build(){const {g,add}=S.scene(),r=rng(19),ST=['#6a655e','#57534f','#7a7264'];
  add(S.shell({rx:7.4,rz:10.4,z0:1.5,h:13,amp:.15,color:'#4a4744',dark:'#1e1c1e',dome:.1,seed:3,hole:(x,y,z)=>Math.abs(x)<1.55&&y<6.4&&z<-4}));
  /* tiers of doors on a round wall */
  const door=(a,y,q,i)=>{const d=K.group(),open=i%4===1,lit=i%7===3;d.add(K.arch([0,0,0],1.15,1.75,.26,.5,ST[i%3],{n:7,seed:i,legN:3}),W(K.box(1.3,2.5,.05),lit?'#8a3412':'#0c0809',{at:[0,1.2,-.22]}));
    const leaf=K.group();for(let j=0;j<4;j++)leaf.add(W(K.box(.27,2.1-Math.abs(j-1.5)*.16,.09),j%2?'#4c3020':'#3a2419',{at:[.14+j*.285,1.03,0],seed:i+j}));for(const b of [.45,1.5])leaf.add(metal(K.box(1.12,.1,.13),'#4a4038',{at:[.56,b,0]}));leaf.add(metal(K.ring(.09,.025,{n:7}),'#a87c38',{at:[.95,1.0,.09]}));leaf.position.set(-.57,0,.02);leaf.rotation.y=open?-1.15:lit?-.5:0;d.add(leaf);if(lit)d.add(glow(K.box(.5,1.9,.03),'#ffb040',{at:[.35,1,-.17]}));
    d.add(K.slab(1.9,.16,.7,ST[(i+1)%3],[0,-.08,.12],{seed:i}));if(i%5===2)for(const e of [-.4,.4])d.add(W(K.box(.18,2.5,.08),'#5a3c26',{at:[0,1.1,.36],rot:[0,0,e*2]}));
    const R=6.6;d.position.set(Math.sin(a)*R,y,1.2-Math.cos(a)*9.2);d.rotation.y=-a;d.scale.setScalar(q);return d;};let i=0;
  for(let t=0;t<4;t++)for(let c=-5;c<=5;c++){i++;if(Math.abs(c)<1&&t<2)continue;add(door(c*.262+(c<0?-.06:.06)*(t<2?1:0),.02+t*2.75,1.02,i));}
  /* the great gate in the middle: dust-gold dark, where the way splits */
  add(K.arch([0,0,-7.6],3.0,3.6,.55,1.1,'#746a5c',{n:13,seed:4,pointed:.25}),K.halo(0,2.4,-9.5,2.0,2.2,'#e8a040',.75),K.halo(0,1.5,-8.6,1.4,.9,'#ffb050',.4));add(W(K.box(12,12,.1),'#5a3a14',{at:[0,4,-13.5]}));
  for(const s of [-1,1])add(K.place(K.stairs([0,0,0],1.7,9,.3,.42,()=>'#3a2a22',{seed:3}),[s*1.4,0,-9],[0,-s*.7,0]));
  /* the balance: a beam in the dark above, pans hung with the undecided */
  const Z=-2.6;add(metal(K.tube(S.sm([[-3.5,5.15,Z,.05],[-2.6,4.95,Z,.13],[0,5.2,Z,.24],[2.6,5.5,Z,.13],[3.5,5.75,Z,.05]],12),{n:6}),'#8a5e28'),S.P(S.chain([[0,5.3,Z],[0,11,Z]],.22,'#4a3a2c')),metal(K.gem(.42,1.6),'#a87434',{at:[0,5.15,Z+.05]}));
  for(const [s,y,t] of [[-1,1.55,4.95],[1,2.45,5.55]]){const x=s*3.05;for(let j=0;j<4;j++){const a=j*1.57+.6;add(S.P(S.chain([[x,t,Z],[x+Math.cos(a)*.95,y+.05,Z+Math.sin(a)*.95]],.085,'#8a6632')));}add(metal(K.loft([{y:-.42,rx:.3,rz:.3},{y:-.25,rx:.8,rz:.8},{y:0,rx:1.12,rz:1.12},{y:.03,rx:1.2,rz:1.2},{y:-.05,rx:1.0,rz:1.0}],{n:14}),'#8a5e28',{at:[x,y,Z]}));for(let j=0;j<6;j++)add(K.place(S.aim(metal(S.spike(.2,.5),'#5a3c1c'),[0,0,0],[Math.cos(j),-1,Math.sin(j)]),[x+Math.cos(j)*.6,y-.25,Z+Math.sin(j)*.6]));
    if(s<0){add(K.place(S.skel('sit',{seed:4,rag:'#5a2c20',eye:'#ff9a30'}),[x+.05,y+.12,Z+.1],[0,.5,0],1.15),S.litter(8,q=>[x+(q()-.5)*1.3,Z+(q()-.5)*1.2,y],{seed:3}));}else add(K.place(S.skel('sit',{seed:9,rag:'#3a3440'}),[x-.2,y+.12,Z],[0,-.6,0],1.1),S.P(S.hourglass(.8,'#8a5e28','#ffb050'),[x+.5,y+.4,Z+.35],[0,0,.2]));}
  /* sand: time running down on both sides */
  const f=[[-4.5,-4.2],[4.7,-5.2]];f.forEach(([x,z],j)=>{const m=S.mound(x,z,2.5,1.5,1.9,'#8e7c5a',{seed:j+3});add(m.g,W(K.tube([[x,1.2,z,.16],[x+.03,5,z,.09],[x,11,z,.06]],{n:5,jag:.3}),'#b09a6c'),K.halo(x/K.k(z),2.4,z+.2,.22,2.6,'#ffb050',.22),S.litter(9,q=>{const a=x+(q()-.5)*3,b=z+q()*1.5;return [a,b,m.h(a,b)];},{seed:j,skulls:.6}));});
  for(const [x,z,p,ry,s] of [[-2.35,-.9,'sit',.7,2],[2.5,-1.2,'kneel',-.6,5],[-3.4,.5,'sit',1.2,7],[3.5,.4,'sit',-1.1,8],[-1.9,-4.4,'kneel',.3,11],[2.0,-4.9,'stand',-.2,12]])add(K.place(S.skel(p,{seed:s,rag:['#4a2c22','#3c3a44','#544028'][s%3],helm:s%2?'#6a6058':null}),[x,p==='sit'?.12:p==='kneel'?.36:.9,z],[0,ry,0],1.05));
  /* floor with two brass ways that part under him */
  add(K.paving({x0:-9,x1:9,z0:4.6,z1:-13,s:[.95,.7],color:q=>mix('#33302f','#504b45',q),seed:6,round:.03}));for(const s of [-1,1])for(let j=0;j<9;j++){const u=j/8;add(metal(K.box(.1,.03,.6),'#584a34',{at:[s*(1.6+u*u*2.2),.012,-1.6-u*4.4],rot:[0,-s*(.25+u*.35),0]}));}
  for(const [x,z,a] of [[-2.9,1.3,1.4],[2.75,1.2,-1.5],[3.6,-1.8,1.1]])add(S.P(S.hourglass(.75,'#7a5226','#8a6a3c'),[x,.28,z],[a,.4,.3]));
  add(K.spot(0,-3.6,2.8,2.4,'#ffc060',.22),K.lamp([0,2.4,-7],'#ffb860',34,13),K.lamp([-3.6,2.6,-1.4],'#ffc070',7,5),K.lamp([3.8,1.2,-3],'#ffc070',7,5),K.mist(-7,1.0,1.8,'#a88040',.25,{seed:3}),K.mist(-2.2,.35,.8,'#a86428',.13,{seed:5}));
  return {root:g};}
