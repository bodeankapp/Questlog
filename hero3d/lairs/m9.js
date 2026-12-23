/* The Hall of Masks: a den under the roots of a dead tree. Every face he ever wore still watches. */
import {THREE,rng,W,metal,glow,at,k,mix,noise,smooth,tube,poly,plate,loft,rock,gem,halo,mist,beam,spot,lamp,boulder,flame,G,put,B,M,bone,dark,gnd,chain,skull,sword,shell,fallen,claws,TAU,free0,cable} from './_small1.js';
export const look={key:['#88f4e3',2.40,[.3,3.8,-6]],fill:['#b6b0c2',1.7,[2,3,6]],rim:['#4ad8c8',2.3,[4,3,-4]],rim2:['#3aa8c8',2.1,[-4,3,-4]],sky:'#3c5c64',ground:'#1c1c20',hemi:1.0,exp:1.05,amb:'#182428',edge:'#24504e',haze:['#0e2c30',10,34],bloom:.85,top:.3,low:.45};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(97),N=noise(7),RT='#40343a',RT2='#594650',RD='#6a2c24';
  add(dark('#1c625e','#268076','#0a3038',{side:[['#90e0d0',.6,0,3.0,1.0,1.0]]}));
  const h=(x,z)=>free0(x,z,1.8,4.5)*(.25*N(x*.6,z*.6)+.4*smooth(2.2,5,Math.abs(x)));add(gnd('#26242a','#302b30','#1a2426',{h,z1:-40,jit:.12}));
  add(shell({z:-13,cx:0,cy:2.2,r:a=>[1.7,1.75],depth:5,color:(u,a,q)=>mix(mix('#2c3c40','#1c262c',q),'#0a1014',u),teeth:7,tooth:.5,seed:6}),shell({z:-4,cx:0,cy:2.0,r:a=>[2.95,2.55],depth:4,out:4,color:(u,a,q)=>mix(mix('#3a3036','#2a2228',q),'#0a080c',smooth(0,.45,u)),teeth:11,tooth:.35,seed:9}));
  /* the pale thing at the end of the road */
  add(halo(0,2.9,-14,1.6,1.7,'#6affe8',.45),halo(0,2.8,-6,1.8,1.7,'#2ab8a8',.28),lamp([0,3,-6],'#4aecd4',11,12),spot(0,-3,1.9,4.6,'#3ad8c4',.32));
  /* crooked gates, one behind the other */
  const gate=(z,w,H,rz,sd)=>{const c=mix(RD,'#3a1c1e',Math.min(.8,-z*.045));return put(G([-1,1].map(e=>G(W(tube([[e*w*1.08,-.3,0,.26],[e*w*1.02,H*.5,0,.22],[e*w*.95,H,0,.2]],{n:7,jag:.05,seed:sd+e}),c),W(tube([[e*w*1.08,-.2,0,.33],[e*w*1.06,.45,0,.29]],{n:7}),'#1c181c'),claws([e*w-.1,H*.62,.23],1.1,[0,0,e*.1],'#140a0c'))),W(tube([[-w*1.7,H+.55,0,0],[-w*1.3,H+.18,0,.2],[0,H-.02,0,.24],[w*1.3,H+.18,0,.2],[w*1.7,H+.55,0,0]],{n:5,jag:.04}),c),W(tube([[-w*1.2,H-.72,0,.12],[w*1.2,H-.72,0,.12]],{n:4}),c)),[Math.sin(z*.5)*.15,0,z],[0,0,rz]);};
  add(gate(-3.4,2.75,5.0,.03,1),gate(-6.4,2.7,5.2,-.05,2),gate(-9.6,2.6,5.0,.06,3),gate(-13,2.4,4.6,-.05,4));
  /* roots: ribs of the den */
  const root=(pts,s,c=RT)=>add(W(tube(pts.map(p=>[...at(p[0],p[1],p[2]),p[3]]),{n:8,jag:.12,seed:s}),c,{seed:s,jit:.14}));
  for(const e of [-1,1]){root([[e*3.9,-.6,.4,.55],[e*3.0,1.0,-.3,.42],[e*2.85,2.6,-.6,.38],[e*2.1,3.9,-1.0,.34],[e*.6,4.75,-1.4,.3]],3+e,RT2);root([[e*3.1,-.4,-1.8,.4],[e*2.35,.9,-2.2,.3],[e*2.5,2.3,-2.4,.28],[e*1.75,3.5,-2.6,.24],[e*1.9,4.8,-2.8,.3]],7+e);root([[e*2.9,3.3,-.5,.2],[e*2.25,2.75,-.6,.14],[e*2.3,2.1,-.5,.09],[e*2.05,1.65,-.5,0]],11+e,RT2);root([[e*1.7,4.6,-2,.18],[e*1.25,3.95,-2,.12],[e*1.45,3.45,-2,.08],[e*1.3,3.05,-2,0]],15+e);root([[e*3.6,.0,.9,.26],[e*2.5,-.02,.8,.17],[e*1.95,-.12,1.2,.08],[e*1.6,-.2,1.6,0]],19+e,RT2);}
  /* masks */
  const T=[[[0,-.5],[.26,-.26],[.36,.12],[.46,.6],[.16,.36],[-.16,.36],[-.46,.6],[-.36,.12],[-.26,-.26]],[[0,-.55],[.3,-.2],[.34,.25],[.2,.48],[-.2,.48],[-.34,.25],[-.3,-.2]],[[0,-.42],[.34,-.3],[.42,.1],[.62,.55],[.24,.36],[0,.46],[-.24,.36],[-.62,.55],[-.42,.1],[-.34,-.3]]];
  const mask=(p,s,rot,i,lit)=>{const c=['#a89c86','#8a7c74','#9a6a5a','#7a8480'][i%4],E=lit?(q,o)=>glow(q,'#4affe0',o):(q,o)=>W(q,'#07090b',{jit:0,...o}),d=.07;return put(G(W(plate(T[i%3],.12,{bevel:.04}),c,{seed:i,jit:.1}),[-1,1].map(e=>E(poly([[e*.05,.02],[e*.17,.16],[e*.28,.14],[e*.18,.02]]),{at:[0,0,d]})),E(poly(i%2?[[-.17,-.12],[0,-.2],[.17,-.12],[.07,-.3],[-.07,-.3]]:[[-.17,-.27],[0,-.16],[.17,-.27],[.05,-.22],[-.05,-.22]]),{at:[0,0,d]}),W(poly([[0,.32],[.05,.18],[0,.08],[-.05,.18]]),'#6a2420',{at:[0,0,d]}),i%4===1?W(poly([[.05,.45],[.12,.1],[.02,-.1],[.2,-.3],[.09,0],[.16,.2]]),'#07090b',{at:[.04,0,d+.005],jit:0}):null),p,rot,s);};
  let id=0;for(const e of [-1,1])for(let i=0;i<21;i++){const col=i%3,row=Math.floor(i/3),px=e*(1.72+col*.55+(row%2)*.22+(r()-.5)*.12),py=.75+row*.52+(r()-.5)*.15,Z=-2.7-(2-col)*.9;if(py>4.2)continue;const p=at(px,py,Z),s=.55+r()*.28;add(mask(p,s*k(Z)*.72,[(r()-.5)*.2,-e*.4,(r()-.5)*.4],id,id%6===2),i%3===1?cable([[p[0],p[1]+.4,Z-.08],[p[0]+.1,p[1]+2,Z-.1]],.02,'#2a2024'):null);id++;}
  for(const [px,py,Z,s,e] of [[-2.65,1.75,-.1,.75,1],[2.72,2.0,-.1,.8,2],[-2.3,3.35,-.9,.6,5],[2.2,3.55,-.9,.6,8]])add(mask(at(px,py,Z),s,[0,px<0?.4:-.4,px*.08],e+2,e===2||e===5));
  /* seven blades: his altar */
  for(let i=0;i<7;i++){const u=i/6*2-1;add(sword([u*2.15,.0,-2.6-(1-Math.abs(u))*.7],2.7-Math.abs(u)*.5,[-.05,-u*.22],{seed:i,blade:'#7a9094',hilt:'#6a4c30'}));}
  add(chain([-2.1,1.7,-2.6],[-1.3,1.9,-2.9],.13,'#4a4448',{sag:.4}),chain([2.1,1.7,-2.6],[1.3,1.9,-2.9],.13,'#4a4448',{sag:.4}));
  /* foxfire and bones */
  for(const [x,y,z,s] of [[-2.35,.1,-.8,.42],[2.45,.1,-.9,.46],[-1.75,.02,-2.0,.3],[1.8,.02,-2.1,.3]])add(flame([x,y,z],s,{c:['#148a86','#2adcc4','#d0fff0'],seed:Math.round(x*9)+30}),halo(x/k(z),1.95+(y+.3-1.95)/k(z),z+.1,.6,.6,'#2ad8c4',.22),spot(x,z,.9,.7,'#2ad8c4',.3,.06));
  add(lamp([-2.4,.8,-.3],'#3aecd4',4.5,4),lamp([2.4,.8,-.3],'#3aecd4',4.5,4));
  add(fallen(-1.95,.15,.8,31,{c:'#7a4a2c'}),skull([1.85,.15,.25],.3,[-.2,-.5,.2]),bone([2.15,.06,.5],.6,[0,.5,1.5]),bone([1.7,.06,.7],.45,[0,-.4,1.6]));for(let i=0;i<18;i++){const e=i%2?1:-1,x=e*(1.9+r()*1.7),z=1.8-r()*5,s=.1+r()*.22;add(boulder(s,'#3a343a',{seed:i,at:[x,h(x,z)+s*.2,z]}));}
  add(mist(-8,.8,2.0,'#2aa89c',.32,{seed:4}),mist(-3,.2,.95,'#2a6a6c',.32,{seed:9}),mist(-1.2,.0,.45,'#3a5a62',.26,{seed:7}));
  return {root:g};}
