/* The Dropped Streak: the forge where a thousand days were hammered into one chain. The fire is dying, the tally stops. */
import * as K from './_beyond.js';const {W,metal,glow,put,stand,rng,mix,noise,group,box}=K;
export const look={key:['#ff9a48',2.7,[1.0,3.6,-5]],fill:['#a88a80',2.3,[-3,3,5]],rim:['#ff6a20',2.4,[3,2.4,-4]],rim2:['#d04a20',1.8,[-4,2,-3]],sky:'#5c3a30',ground:'#3a1408',hemi:.95,exp:1.05,amb:'#221210',edge:'#5c2814',haze:['#3c170c',10,34],top:.5,low:.45,bloom:1};
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(6),I='#4c3e3c';
  add(K.sky([[-1.2,'#5a1c08'],[.6,'#7a2a0c'],[1.8,'#5a200e'],[3,'#280f0c'],[4.6,'#0b0506']],{side:[['#ff7a24',.6,0,1.5,1.5,1.0]]}));
  /* iron floor plates over the fire */
  add(K.plates({x0:-7,x1:7,z0:5,z1:-7.5,s:.62,gap:.045,h:.22,color:q=>mix('#40322f','#241c1e',q),inside:(x,z)=>z>-6.4+.7*Math.sin(x*1.7)&&!(Math.hypot(x,z)>3&&r()<.05),lift:(x,z)=>-.06*r(),seed:3,kind:'wmetal'}),glow(box(13,.02,12.5),'#c23c0c',{at:[0,-.26,-1]}));
  /* furnace: a mouth with iron teeth, almost cold */
  const z=-11,F=group();F.add(K.wall({x0:-4.6,x1:4.6,y0:-1.6,y1:8.6,z:0,s:[.95,.6],d:.9,color:q=>mix('#3c2c2a','#241a1c',q),holes:(x,y)=>(x*x/7.4+Math.pow(Math.max(0,y-1.6)/3.1,2)<1&&y<4.7)||(y>6.8&&r()<.35),seed:4}),K.arch([0,-1.6,.3],5.3,3.4,.6,1.0,'#5a4038',{n:15,seed:5}),glow(box(5.6,1.6,.1),'#ff6a1a',{at:[0,-.5,-2.4]}),W(box(6,7,.1),'#5a1c0c',{at:[0,2,-3]}));
  for(let i=0;i<16;i++){const x=(i/15-.5)*5;F.add(W(K.rock(.5,i,.3),i%3?'#1c1214':'#2a1612',{at:[x,.1+.3*r(),-1.2+r()*.6]}));if(i%2)F.add(K.flame([x,.3,-1.7],.5+.5*r(),{seed:i,c:['#c23c0c','#ff7a1e','#ffc04a']}));}
  for(let i=0;i<9;i++){const x=(i/8-.5)*4.6;F.add(metal(K.tube([[x,4.6-.38*x*x*.5,.4,.2],[x,3.7-.38*x*x*.5,.55,.13],[x,2.9-.38*x*x*.5,.6,0]],{n:5}),'#54443f',{seed:i}));}
  F.position.set(0,0,z);add(K.lamp([-2.4,2.4,1.2],'#ffa070',9,5),K.lamp([2.4,2.4,1.2],'#ffa070',9,5),F,K.lamp([0,1.6,z+1.6],'#ff7a28',50,11),K.halo(0,1.7,z+1.5,1.9,1.4,'#ff6a1a',.4));
  /* slabs with the days scratched in; every fifth crossed, the last row stops */
  for(const s of [-1,1])[[0,-1.6,2.62,3.7,1.9],[1,-4.6,2.25,4.3,2.0]].forEach(([q,zz,px,h,w],n)=>{const o=group(W(K.loft([{y:-.2,rx:w*.72,rz:.35,sq:.9},{y:h*.8,rx:w*.68,rz:.3,sq:.9},{y:h,rx:w*.5,rz:.22,sq:.9,x:.15*s}],{n:4,rot:.785,jag:.05,seed:n+s+3}),'#6a5850',{seed:n+3,jit:.12,grad:.4}));const rows=Math.floor(h/.36)-1;for(let j=0;j<rows;j++)for(let i=0;i<4;i++){if(s>0&&!n&&j<2&&i>j)continue;const x0=-w*.42+i*w*.23,y=h*.9-.25-j*.36,lit=r()<.18;for(let q=0;q<4;q++)o.add((lit?glow:W)(box(.022,.2+.04*r(),.03),lit?'#ff7a2a':'#0f0a0c',{at:[x0+q*.075,y,w*.34*0+.36],rot:[0,0,(r()-.5)*.2],jit:.02}));o.add((lit?glow:W)(box(.022,.36,.03),lit?'#ff7a2a':'#0f0a0c',{at:[x0+.11,y,.37],rot:[0,0,1.15],jit:.02}));}add(stand(o,s*px,zz,.92,[-.03,-s*.45,s*.04]));});
  /* the great chains, from out of the dark to the floor; one has snapped */
  const P=(x,y,zz)=>K.at(x,y,zz);
  add(K.chain([P(-3.4,5.0,.2),P(-2.6,3.7,-.4),P(-1.62,2.6,-1.4),P(-1.5,.45,-2.4)],.3,'#8c7870',{alt:'#7a4028'}),K.chain([P(3.5,4.4,.4),P(2.6,3.55,-.4),P(1.7,3.5,-1.2),P(.8,5.0,-2)],.28,'#8c7870',{alt:'#7a4028'}),K.chain([P(1.62,5.2,-6),P(1.6,3.4,-6),P(1.55,2.3,-6)],.4,'#7c6860'),K.chain([P(-.9,5.2,-8),P(-1.1,4.1,-8),P(-1.0,3.2,-8)],.4,'#7c6860'));
  add(put(metal(K.ring(.3,.1,{n:9,arc:4.2}),'#8a5a40'),1.55,2.0,-6,.95,[0,.2,2.2]),put(glow(K.gem(.09,1.4),'#ffc04a'),1.6,1.75,-5.9));
  /* hung up by their own streak */
  [[-2.35,2.35,-.8,.8],[2.35,2.9,-.9,.78]].forEach(([x,y,zz,s],i)=>{const c=K.corpse('#a08a72',{seed:i+3,arm:i?1:-1,cloth:'#4a2018'});add(put(c,x,y-1.2,zz,s,[0,i?-.4:.4,.05]));const a=i?.36:-.36;add(K.chain([[...K.at(x+a*s,y-1.2+1.7*s,zz)],[...K.at(x+a*s,5.4,zz)]].map((p,j)=>j?p:[p[0],p[1],p[2]+.1]),.1,'#6a5650'));});
  /* anvil with the last link still on it */
  const A=group(W(K.loft([{y:0,rx:.5,rz:.4},{y:.55,rx:.42,rz:.34}],{n:8,jag:.06}),'#2c1c18'),metal(K.loft([{y:.55,rx:.4,rz:.24,sq:.8},{y:.72,rx:.24,rz:.16,sq:.8},{y:.86,rx:.52,rz:.22,sq:.8},{y:1.05,rx:.56,rz:.24,sq:.8}],{n:8,rot:.39}),'#5c5252'),metal(K.tube([[.45,.98,0,.16],[.75,1.0,0,.11],[1.0,1.02,0,0]],{n:6}),'#5c5252'),metal(K.ring(.24,.08,{n:9,arc:4.6}),'#a05a34',{at:[-.05,1.16,0],rot:[1.4,0,.5]}),glow(K.gem(.05,1.2),'#ffb040',{at:[.12,1.2,.18]}),metal(box(.42,.24,.24),'#6a5c58',{at:[-.5,.12,.62],rot:[0,.5,0]}),W(K.tube([[-.4,.14,.6,.04],[.5,.05,1.0,.04]],{n:5}),'#4a2c1c'));add(stand(A,2.15,-.5,.95,[0,-.5,0]));
  /* dropped links, slag, gear of smiths */
  for(let i=0;i<34;i++){const s=i%2?1:-1,x=s*(1.75+1.9*r()),zz=2.2-6*r();add(metal(K.ring(.13+.1*r(),.05,{n:8,arc:r()<.4?4.4:6.283}),r()<.3?'#8a4a2c':'#5c4c48',{at:[x,.06+.1*r(),zz],rot:[1.35+r()*.4,r()*.6,r()*6],scale:[1,1.35,1],seed:i}));}
  {const c=K.chain([[-3.2,.12,1.4],[-2.3,.12,.9],[-1.9,.12,-.1],[-2.4,.12,-.9],[-3.3,.12,-1.2]],.17,'#5c4c48',{alt:'#8a4a2c'});add(c);}add(stand(K.shield('#4a2018','#7a5434',5),-2.75,.5,.72,[-.5,.4,-.25],.3),stand(K.sword('#7a6a66','#7a5434',{broken:true}),-1.7,-1.4,.9,[.1,.3,-.3]));
  for(let i=0;i<40;i++)add(put(glow(K.gem(.014+.014*r(),1.6),r()<.5?'#ff9a3a':'#ff6a20'),-3+6*r(),.6+3.4*r(),-1-6*r()));
  add(K.mist(-9,.8,1.5,'#b0481a',.35,{seed:3}),K.mist(-3,.2,.6,'#a03c14',.2,{seed:5}),K.debris(10,q=>[(q()<.5?-1:1)*(1.6+1.4*q()),4+.6*q(),-6-3*q(),.15+.2*q()],'#2c2022',4));
  return {root:g};}
