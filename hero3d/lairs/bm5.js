/* The Heavy Inbox: a sorting hall with no end. A slot in the sky keeps feeding it; the clerks are under there somewhere. */
import * as K from './_beyond.js';const {W,metal,glow,put,stand,rng,mix,noise,group,box}=K;
export const look={key:['#b8a8ff',2.6,[-.6,5.2,-4.6]],fill:['#948ca8',2.3,[-3,3,5]],rim:['#8a78ff',2.0,[3,3,-4]],rim2:['#5a50c0',1.6,[-4,2,-3]],sky:'#54509a',ground:'#0c0a18',hemi:.95,exp:1.05,amb:'#161330',edge:'#38306c',haze:['#262054',10,38],top:.4,low:.5,bloom:.9};
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(12),N=noise(8),cl=['#7a7698','#5c587e','#8c86a0','#4a4670','#6a5a78'],pick=()=>cl[Math.floor(r()*5)];
  add(K.sky([[-1.2,'#060410'],[1.2,'#14102c'],[2.3,'#3a3278'],[3.6,'#2c2660'],[4.6,'#100c26']],{side:[['#7a68e0',.55,0,2.4,1.5,1.2]]}));
  /* the slot */
  const S=group(metal(K.plate([[-1.7,-.42],[1.7,-.42],[1.82,0],[1.7,.42],[-1.7,.42],[-1.82,0]],.3,{bevel:.08}),'#4c4680'),glow(K.plate([[-1.4,-.12],[0,-.17],[1.4,-.12],[1.4,.1],[0,.15],[-1.4,.1]],.36),'#cfc4ff'),...[-1.6,1.6].map(x=>metal(K.gem(.09,1),'#8078b8',{at:[x,0,.2]})));
  add(K.halo(0,3.95,-19,2.4,.9,'#a898ff',.6),put(S,0,4.0,-18,.86,[.12,0,.02]),K.beam([0,3.95],[0,.9],2.2,3.0,-15,'#8a7aff',.2));
  for(let i=0;i<90;i++){const u=r(),x=(r()-.5)*(2.2+2.4*u);if(Math.abs(x)<.75&&u>.35&&r()<.8)continue;add(put(K.envelope(1,.66,mix('#a49cc8','#5a5490',r()),'#8a2a3c',i),x,3.8-2.7*u,-15+11*r()*u,.06+.12*u,[r()*6,r()*6,r()*6]));}
  /* towers of pigeonholes, bent under what is stuffed in them */
  const tower=(w,h,dx,seed,dens)=>{const q=rng(seed),o=group(),nx=Math.round(w/.42),ny=Math.round(h/.36);o.add(W(box(w+.1,h,.3),'#15112a',{at:[0,h/2,-.32]}));for(let i=0;i<=nx;i++)o.add(W(box(.06,h,.62),mix('#3e365e','#2a2446',q()),{at:[(i/nx-.5)*w,h/2,0],seed:i}));for(let j=0;j<=ny;j++)o.add(W(box(w+.1,.055,.66),mix('#4a4170','#2c264a',q()),{at:[0,j/ny*h,0],seed:j,rot:[0,0,(q()-.5)*.03]}));
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=((i+.5)/nx-.5)*w,y=(j+.5)/ny*h;if(q()<dens){const n=1+Math.floor(q()*3);for(let m=0;m<n;m++)o.add(W(box(.3,.035+.04*q(),.5),cl[Math.floor(q()*5)],{at:[x+(q()-.5)*.06,y-.1+m*.075,.1+.22*q()],rot:[(q()-.3)*.4,(q()-.5)*.4,(q()-.5)*.3],seed:i*9+j+m}));}else if(q()<.10){const e=K.eyes(.26,'#ffb84a');e.position.set(x,y,-.1);o.add(e);}}return o;};
  add(stand(tower(2.1,6.4,0,3,.62),-2.75,-2.2,.9,[0,.55,.05]),stand(tower(2.1,6.4,0,4,.62),2.8,-2.4,.9,[0,-.55,-.07]),stand(tower(1.7,6.2,0,5,.6),-1.95,-6.5,.72,[0,.4,-.05]),stand(tower(1.7,5.6,0,6,.6),2.0,-7,.72,[0,-.42,.07]),stand(tower(1.6,6.4,0,7,.5),-1.35,-13,.5,[0,.25,.04]),stand(tower(1.6,6.4,0,8,.5),1.4,-14,.5,[0,-.25,-.03]));
  /* floor and drifts of letters */
  const H=(x,z)=>K.free0(x,z,1.7,3.1)*(.95*K.smooth(1.7,3.6,Math.abs(x)+.4*N(z*.7,3))*(z<1.6?1:.4)+.15*N(x,z))+.5*K.smooth(-5,-11,z);
  add(K.terrain({h:H,z1:-30,seed:6,color:(x,z,y,s,q)=>mix(pick(),'#2a2448',.45+.3*q)}));
  for(let i=0;i<330;i++){const z=3-10*r()*(.4+.6*r()),x=(r()<.5?-1:1)*(1.55+2.6*r());if(z>1.8&&Math.abs(x)<2)continue;const w=.26+.2*r(),e=K.envelope(w,w*.66,mix(pick(),'#d0c8e0',.12*r()),r()<.3?'#ff8a2a':'#6a2038',i);e.position.set(x,H(x,z)+.04+.07*r(),z);e.rotation.set(-1.35+r()*.9,(r()-.5)*1.4,r()*6);add(e);}
  for(let i=0;i<12;i++){const s=i%2?1:-1,x=s*(2+1.2*r()),z=1-5*r(),b=.3+.25*r();add(W(box(b*1.3,b,b),'#4c3c4c',{at:[x,H(x,z)+b*.3,z],rot:[r()*.4,r()*3,r()*.4],seed:i}),W(box(b*1.32,b*1.03,.05),'#8a7a70',{at:[x,H(x,z)+b*.3,z],rot:[0,r()*3,0]}));}
  /* clerks: hands and a face above the drift */
  [[-1.95,-.55,.42,.3],[2.05,-.25,.44,-.25],[2.75,.55,.5,.2],[-2.75,.45,.52,-.2],[-1.6,-3.6,.4,.1],[1.65,-3.3,.42,-.1]].forEach(([x,z,s,t],i)=>{const h=K.bigHand('#8f869a','#d8d0dc',{seed:i,side:i%2?1:-1,curl:.4});h.position.set(x,H(x,z)+.2*s,z);h.scale.setScalar(s);h.rotation.set(.1,(i%2?-.4:.4),t);add(h);});
  [[-2.35,-1.0],[2.45,-1.1]].forEach(([x,z],i)=>{const q=K.skull('#a59cae',{seed:i+5,jaw:.22});q.scale.setScalar(.42);q.position.set(x,H(x,z)+.2,z+.1);q.rotation.set(-.5,x>0?-.4:.4,.3);add(q);});
  /* pneumatic pipes overhead */
  for(const s of [-1,1]){add(metal(K.tube(K.curve([[s*4.6,5.8,1],[s*3.0,5.9,-1],[s*2.3,5.2,-3],[s*2.2,4.5,-3.3]],10,.3),{n:8}),'#3a3462'),metal(K.ring(.34,.08,{n:9}),'#6a60a0',{at:[s*2.2,4.5,-3.3],rot:[1.5,0,0]}));for(let i=0;i<9;i++){const e=K.envelope(.34,.22,pick(),'#6a2038',i);e.position.set(s*2.2+(r()-.5)*.5,4.3-i*.36,-3.2+(r()-.5)*.4);e.rotation.set(r()*6,r()*6,r()*6);add(e);}}
  add(K.lamp([-2.3,2.8,.8],'#d8d0f0',5,5),K.lamp([2.3,2.8,.8],'#d8d0f0',5,5));
  add(stand(K.sword('#7c78a0','#8a7050'),1.7,-1.75,.95,[0,.4,2.9],1.3),K.halo(0,1.8,-8,1.4,1.4,'#7a68f0',.28),K.mist(-10,.9,1.7,'#4a40a0',.5,{seed:3}),K.mist(-3.4,.4,.9,'#5a50b0',.22,{seed:5}));
  return {root:g};}
