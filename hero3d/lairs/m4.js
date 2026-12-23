/* The Belfry Hive: a broken bell tower overgrown with wax and comb, cold moonlight from the hole they came in by. */
import {THREE,rng,W,metal,glow,at,k,mix,noise,smooth,tube,poly,loft,ring,rock,gem,halo,mist,beam,spot,lamp,plates,G,put,B,M,bone,dark,gnd,chain,skull,sword,shell,fallen,TAU,cable} from './_small1.js';
export const look={key:['#acd7ff',2.80,[-.6,5.5,-4]],fill:['#adadc2',1.7,[2,3,6]],rim:['#7ab4ff',2.2,[4,3,-4]],rim2:['#5a9ae8',2.2,[-4,3,-4]],sky:'#4a6284',ground:'#2c1418',hemi:1.0,exp:1.05,amb:'#1c2030',edge:'#34466a',haze:['#16283e',10,30],bloom:.85,top:.2,low:.45};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(21),N=noise(5),WX='#6a4436',WD='#38242c',BZ='#6a5434';
  add(dark('#1c4060','#3c749c','#7ab4d4',{side:[['#c8ecff',.7,0,4.2,1.6,1.2]]}));
  add(plates({x0:-7,x1:7,z0:4.8,z1:-7,s:.5,gap:.035,color:q=>mix('#332430','#4c3438',q),lift:(x,z)=>.12*smooth(1.8,4,Math.hypot(x,z))*N(x,z),jag:.06,seed:3}),gnd('#4a1c14','#2c1012','#6a2818',{h:()=>-.10,z1:-20}));
  /* two layers of waxed rock around the hole */
  add(shell({z:-9,cx:0,cy:2.3,r:a=>[1.2,1.0+.75*Math.max(0,Math.sin(a))],depth:4,color:(u,a,q)=>mix(mix('#4a4a5e','#2a2434',q),'#120e18',u),teeth:9,tooth:.7,seed:4}));
  add(shell({z:-3.6,cx:0,cy:2.0,r:a=>[2.75,2.35],depth:4,out:4,color:(u,a,q)=>mix(mix(WX,WD,q),'#0c080c',smooth(0,.5,u)),teeth:13,tooth:.55,seed:8,rough:.7}));
  /* comb: hex cells in the wall, some with something in them */
  const comb=(px,py,Z,nx,ny,s,ry,sd)=>{const q=rng(sd),c=G();for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if((i===0||i===nx-1||j===0||j===ny-1)&&q()<.38)continue;const x=(i-(nx-1)/2+(j%2)*.5)*s*1.78,y=(j-(ny-1)/2)*s*1.54,o=(q()-.5)*.14;const P=f=>Array.from({length:6},(_,a)=>[Math.cos((a+.5)*TAU/6)*s*f,Math.sin((a+.5)*TAU/6)*s*f]);
      for(let a=0;a<6;a++){const A=P(1)[a],E=P(1)[(a+1)%6];c.add(B(s*1.06,s*.26,s*.9,mix('#8a5a34','#5a3428',q()),[x+(A[0]+E[0])/2,y+(A[1]+E[1])/2,o],[0,0,Math.atan2(E[1]-A[1],E[0]-A[0])]));}
      const t=q();c.add(W(poly(P(.98)),'#0c0608',{at:[x,y,o-s*.35],jit:0}));if(t<.24)c.add(glow(poly(P(.62)),'#8a1a1c',{at:[x,y,o-s*.3]}),glow(poly(P(.26)),'#ff4a3a',{at:[x,y,o-s*.27]}));else if(t<.42)c.add(W(rock(s*.72,i+j,.12),'#a87a4c',{at:[x,y,o],scale:[1,1,.6]}));else if(t<.5)c.add(skull([x,y+.03,o+.02],s*1.05,[0,(q()-.5)*.6,.1]));}
    return put(c,at(px,py,Z),[0,ry,0]);};
  add(comb(-2.45,2.2,-3.0,5,9,.29,.75,3),comb(2.5,2.35,-3.0,5,9,.29,-.75,8),comb(-1.75,.85,-4.5,5,4,.27,.3,5),comb(1.8,.9,-4.5,5,4,.27,-.3,6));
  /* bells: one split open, one fallen, some far up */
  const bell=(p,s,rot,sd,crack=1)=>{const b=G(metal(loft([{y:-1.0,rx:1.0,rz:1.0},{y:-.82,rx:.86,rz:.86},{y:-.4,rx:.64,rz:.64},{y:.25,rx:.54,rz:.54},{y:.55,rx:.40,rz:.40},{y:.66,rx:.12,rz:.12}],{n:14,cap:false,seed:sd,jag:.015}),BZ,{seed:sd,jit:.14}),metal(ring(.97,.07,{n:14}),'#8a6c3c',{at:[0,-.98,0],rot:[Math.PI/2,0,0]}),metal(ring(.57,.05,{n:14}),'#8a6c3c',{at:[0,.2,0],rot:[Math.PI/2,0,0]}),metal(ring(.16,.05,{n:8}),'#3a3038',{at:[0,.78,0]}),W(tube([[0,.3,0,.05],[0,-.9,0,.07],[0,-1.05,0,.18],[0,-1.25,0,.06]],{n:7}),'#2c2028'));if(crack)b.add(W(poly([[.1,-1.0],[.02,-.6],[.14,-.3],[.0,.1],[-.06,-.3],[-.12,-.62],[-.08,-1]]),'#07060a',{at:[.05,0,.82],rot:[-.28,.05,0],jit:0}));return put(b,p,rot,s);};
  for(const [px,py,Z,s,a,q] of [[-1.75,3.55,-2.6,.88,.18,1],[1.95,3.75,-3.4,.95,-.12,2],[-.95,4.15,-6.4,.8,.1,3],[.95,4.3,-7,.7,-.1,4]]){const p=at(px,py,Z);add(bell(p,s,[.12,q,a],q),chain([p[0]-a,p[1]+.8*s,Z],[p[0]-a*3,9.5,Z],.2,'#342c38'));}
  add(bell([2.75,.55,-1.0],.85,[.5,.4,1.15],7));
  add(B(9,.4,.5,'#2a1c20',[0,6.6,-4.6],[0,0,.04]),B(8,.35,.45,'#241820',[0,6.0,-7],[0,0,-.06]));
  /* the great bell, down behind the hole, and ribs of the tower */
  for(const [px,l] of [[-1.35,1.5],[-.9,.8],[.75,.7],[1.2,1.3],[1.6,1.9],[-1.75,2.1]]){const p=at(px,4.7,-6.5);add(W(tube([[p[0],p[1],p[2],.5],[p[0]+.1,p[1]-l*.9,p[2],.28],[p[0],p[1]-l*1.8,p[2],0]],{n:7,jag:.12,seed:Math.round(px*9)+30}),'#4a3436'));}
  for(let i=0;i<22;i++){const x=(r()*2-1)*4.2,l=.5+r()*r()*2.6+Math.abs(x)*.45,w=.4+r()*.5;add(W(loft([{y:-.2,rx:w,rz:w},{y:l*.35,rx:w*.5,rz:w*.5},{y:l*.7,rx:w*.22,rz:w*.22,x:(r()-.5)*.2},{y:l,rx:.04,rz:.04,x:(r()-.5)*.3}],{n:7,jag:.18,seed:i}),'#3a2c38',{at:[x,0,-7.4-r()*2.5],seed:i}));}
  /* prey in wax */
  for(const [px,py,Z,s,q] of [[-2.55,2.9,-1.2,.62,1],[2.75,2.75,-1.4,.6,2],[1.45,3.3,-4.6,.62,3]]){const p=at(px,py,Z),c=G(W(tube([[0,1.6,0,.08],[0,1.0,0,.2],[0,.6,0,.42],[.03,-.1,0,.5],[0,-.8,0,.34],[0,-1.3,0,.12],[0,-1.6,0,0]],{n:8,jag:.10,seed:q}),'#8a6248',{seed:q,jit:.12}));for(let i=0;i<6;i++)c.add(W(tube(Array.from({length:7},(_,j)=>{const a=-1.6+j*.55;return [Math.sin(a)*.49*(1-Math.abs(i-2.4)*.13),.7-i*.32+j*.05,Math.cos(a)*.49*(1-Math.abs(i-2.4)*.13),.035];}),{n:4}),'#a88258'));c.add(skull([0,.62,.33],.42,[.25,(q-2)*.4,.15],q),sword([.25,-1.0,.36],1.25,[0,-.2],{seed:q}));add(put(c,p,[0,0,.06*(q-2)],s),cable([[p[0],p[1]+1.5*s,Z],[p[0]+.1,9,Z]],.05,'#5a3c34'));}
  /* wax: drips and stalagmites */
  for(let i=0;i<30;i++){const e=i%2?1:-1,x=e*(1.95+r()*2.2),z=-3.6+r()*4.2,l=.25+r()*(z<-1.4?1.2:.4);add(W(loft([{y:-.05,rx:.2+.16*l,rz:.2+.16*l},{y:l*.4,rx:.10+.06*l,rz:.10+.06*l},{y:l,rx:.05,rz:.05}],{n:7,jag:.12,seed:i}),mix(WX,'#8a5c3c',r()),{at:[x,0,z],seed:i}));}
  add(fallen(-1.95,-.2,.85,4,{c:'#7a3a30'}),skull([1.8,.15,.3],.28,[-.2,-.5,.3]));
  /* workers in the shaft */
  for(let i=0;i<26;i++){const a=r()*TAU,py=2.6+r()*1.9,px=(r()-.5)*3.2;if(Math.abs(px)<.8&&py<3.5)continue;const s=.10+r()*.07;add(put(G(W(rock(.6,i),'#1a141c'),[-1,1].map(e=>W(poly([[0,0],[e*1.5,.9],[e*1.9,.2],[e*.5,-.3]]),'#2c3850')),glow(gem(.16,1),'#ff3a3a',{at:[0,-.1,.6]})),at(px,py,-3-r()*3),[r(),r()*2,r()*2],s*1.4));}
  add(beam([0,5.0],[0,.1],1.3,3.4,-3.2,'#9cd4ff',.26),halo(0,2.9,-6,1.7,1.9,'#6ab8f0',.34),spot(0,-1.6,2.4,2.6,'#6aa8e8',.34),lamp([0,5,-4],'#8cc8ff',11,11),lamp([-3.2,1.2,-1.4],'#ff3a2a',4,4),lamp([3.2,1.4,-1.6],'#ff3a2a',4,4));
  add(mist(-5.6,.6,1.8,'#4a86b0',.34,{seed:4}),mist(-2,.05,.6,'#4a4a6a',.32,{seed:7}));
  return {root:g};}
