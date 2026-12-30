/* The First Sunrise (set Dawnbreaker, from Mountain Dawn): a giant low sun with rays, exactly behind the hero, over a sea of golden clouds. A round sundial of pale stone on the highest ledge. */
import * as K from './_kit.js';import * as O from './_o.js';import {orb,rays,bird,pic,pair,TAU} from './_S.js';
const {at,k,mix,noise,smooth,W,metal,glow,THREE}=K,SX=0,SY=2.32,SR=1.34;
import {trace,stand} from './_trace.js';
export const look={key:['#ffcf86',3.7,[-.9,4.4,-5.2]],fill:['#c0a4e0',2.15,[3,2.6,5]],rim:['#ffb04a',4.0,[-3.4,3,-4.4]],rim2:['#ffa45c',3.2,[3.8,2.8,-4.2]],sky:'#c890b8',ground:'#5a3850',hemi:.95,exp:1.09,shade:['#1a0a24',.52],pool:.6,amb:'#4a3458',edge:'#a8605c',haze:['#b0689c',13,80],reach:13,bloom:.8,top:.40,low:.42};
export const near=()=>K.live([...O.grass(4,'#6a6078','#ffd890',{h:.11}),...K.pebbles(9,['#8a7a98','#6a5c7c'],{seed:3,s:.034})],K.motes(18,{color:['#ffd27a','#fff0c0','#ffb04a'],size:.013,box:[2.6,3.5,1.6],dir:[.03,.12,0],wob:.2,flick:.9,seed:4}));
export function build(hv){const g=O.G(),N=noise(14),r=K.rng(31),add=(...a)=>a.forEach(x=>g.add(x));
  add(K.sky([[1.2,'#ffc05a'],[1.9,'#ff9444'],[2.6,'#e8605a'],[3.3,'#9c3f86'],[4.0,'#51307c'],[5,'#241a52']],{side:[['#ffb04a',.75,SX,SY,2.5,1.9]]}),K.stars(60,{y0:3.6,avoid:[SX,SY,2]}));
  add(rays(SX,SY,-104,26,1.42,4.6,'#ffb648',.34,{seed:4,w:.62}),rays(SX,SY,-103,13,1.42,3.3,'#ffe08a',.30,{seed:9,w:.42,a0:.12,a1:TAU+.12}));
  add(K.halo(SX,SY,-105,2.7,2.5,'#ffae44',.5),orb(SX,SY,SR,'#fff4c0','#ffc95c',{z:-100,seed:5,jit:.03}),K.halo(SX,SY,-98,1.9,1.8,'#ffb03c',.30));
  /* clouds that cross the sun low down, and long ones above */
  add(O.streaks([[-2.9,3.25,2.4,.14,.03],[2.9,3.05,2.4,.14,.03],[-2.4,2.6,1.6,.09],[2.5,2.45,1.7,.09],[-3.4,3.85,2.2,.12],[3.3,3.75,2.2,.12]],'#ffb070','#a0407e',{seed:6}));
  for(const [x,y,z,w,h,s] of [[-1.55,1.92,-92,1.9,.24,1],[1.6,1.86,-92,2.0,.26,2],[-3.3,2.05,-90,2.6,.42,3],[3.4,2.1,-90,2.6,.42,4]])add(K.cloud(x,y,z,w,h,'#ffd890','#d8627a',{n:12,seed:s,L:[-x*.4,.7,.3],flatten:.6}));
  add(K.ridge(-70,O.peaks([[-3.5,3.1,.9],[-2.55,2.75,.55],[-1.95,2.25,.4],[2.0,2.35,.42],[2.75,2.95,.6],[3.7,3.2,.9]],1.35,{seed:5,p:.88,rough:.09}),'#ffb27a','#5c3472',{base:'#d87c84',foot:1.1,n:170,rows:12,L:[0,.35,.45],seed:4,baseTo:.55,depth:.9,jag:.6}),K.mist(-64,1.45,1.95,'#ffc07c',.85,{seed:3}));
  [[-2.4,1.62,-54,2.6,.30,5],[0,1.52,-50,2.8,.26,6],[2.5,1.60,-52,2.8,.30,7],[-1.0,1.36,-36,2.8,.28,8],[1.6,1.34,-34,2.8,.28,9],[-3.5,1.42,-34,2.4,.36,10],[3.8,1.42,-34,2.2,.36,11],[.3,1.10,-22,3.2,.28,12],[-2.4,1.10,-21,2.6,.32,13],[2.7,1.10,-21,2.6,.32,14]].forEach(([x,y,z,w,h,s])=>add(K.cloud(x,y,z,w,h,s>11?'#ffc088':'#ffd48c',s>11?'#a0527e':'#cc6a80',{n:13,seed:s,L:[-x*.3,.8,.1]})));
  add(K.mist(-24,.95,1.30,'#e88c80',.8,{seed:4,lower:1}),K.mist(-14,.60,.95,'#b0628c',.8,{seed:6,lower:1}));
  /* the ledge: a sundial of pale stone with golden inlay */
  const E=x=>-4.4+.5*N(x*.5,4)-.5*smooth(1,3,Math.abs(x)),H=(x,z)=>K.free0(x,z,2.6,4.6)*(.20*N(x*.6,z*.6)+.5*smooth(2.6,5,Math.abs(x)))-9*smooth(0,2.2,E(x)-z);
  add(K.terrain({h:(x,z)=>H(x,z)-.05,z1:-10,seed:6,color:(x,z,y,s,q)=>{const n=N(x*.7,z*.7);return s>.34?mix('#6a4468','#8a5c78',q):n>.1?mix('#5f6a5c','#8c8a5c',q):n<-.25?mix('#6a5678','#80688c',q):mix('#4a5a5c','#647458',q);}}));
  const dial=(R0,R1,n,c,off,y)=>{const q=K.rng(n);for(let i=0;i<n;i++){const a=(i+off)/n*TAU+.012/R1,b=(i+1+off)/n*TAU-.012/R1,m=Math.max(1,Math.round(8/n*3)),P=[];for(let j=0;j<=m;j++){const t=a+(b-a)*j/m;P.push([Math.cos(t)*R1,Math.sin(t)*R1]);}for(let j=m;j>=0;j--){const t=a+(b-a)*j/m;P.push([Math.cos(t)*R0,Math.sin(t)*R0]);}const e=P.map(p=>[p[0]*.997,p[1]*.997]);add(W(K.loft([{y:-.2,pts:P.slice().reverse()},{y:-.012,pts:P.slice().reverse()},{y:0,pts:e.slice().reverse()}]),c(q()),{at:[0,y,0],seed:i+n,jit:.05,grad:.06}));}};
  const st=q=>mix('#8c7a9c','#b49cb0',q);dial(.03,.62,8,st,0,-.004);dial(.72,1.42,12,st,.5,-.004);dial(1.56,2.35,16,q=>mix('#7c6a90','#a288a4',q),0,-.004);
  add(metal(new THREE.RingGeometry(.61,.73,48,1),'#e8a83c',{at:[0,-.022,0],rot:[-Math.PI/2,0,0]}),metal(new THREE.RingGeometry(1.41,1.57,64,1),'#e8a83c',{at:[0,-.022,0],rot:[-Math.PI/2,0,0]}),metal(new THREE.RingGeometry(2.35,2.46,64,1),'#d8962e',{at:[0,-.03,0],rot:[-Math.PI/2,0,0]}));
  for(let i=0;i<12;i++){const a=i/12*TAU,q=i%3===0?1.5:1;add(metal(K.poly([[0,.13*q],[.055*q,0],[0,-.13*q],[-.055*q,0]]),'#ffc458',{at:[Math.cos(a)*1.95,.012,Math.sin(a)*1.95],rot:[-Math.PI/2,0,-a+Math.PI/2],jit:.2}));}
  /* sun posts: two stone pillars with golden suns, and smaller ones behind */
  const sun=(p,s)=>{const q=O.G(metal(K.loft([{y:-.05,rx:.22,rz:.22},{y:.05,rx:.22,rz:.22}],{n:12}),'#ffc14e',{rot:[Math.PI/2,0,0]}));for(let i=0;i<12;i++){const a=i/12*TAU,l=i%2?.16:.26;q.add(metal(K.plate([[-.045,.25],[.045,.25],[0,.25+l]],.05,{bevel:.012}),'#ffb03a',{rot:[0,0,a],seed:i}));}q.position.set(...p);q.scale.setScalar(s);return q;};
  [[-2.55,-1.5,2.5,1.15],[2.55,-1.5,2.5,1.15],[-2.05,-4.0,1.9,.8],[2.05,-4.0,1.9,.8]].forEach(([x,z,h,s],i)=>add(K.pillar([x,H(x,z)-.05,z],h,.19*s,'#94809c',{seed:i+2,drums:4,n:8}),sun([x,h+.28*s,z],s*1.05),K.halo(x*8/(8-z),(h+.28*s-1.95)*8/(8-z)+1.95,z+.4,.42,.42,'#ffb040',.34)));
  /* wind-bent pines at the edges */
  const cr=['#3c2c4c','#7a5a4c','#f0a04c'];[[-1,-4.05,-1.9],[1,3.6,-2.3]].forEach(([s,x,z],i)=>{const T='#54344a';add(O.limb([[x,-.2,z,.18],[x+.25*s,1.1,z,.13],[x-.02*s,2.0,z,.11],[x-.35*s,2.75,z,.08],[x-.8*s,3.1,z,.03]],T,{seed:3+i}),O.limb([[x+.02*s,1.95,z,.06],[x+.5*s,2.3,z,.05],[x+.8*s,2.35,z,.02]],T,{seed:5+i}));add(O.crown([[x-.8*s,3.18,z,.30],[x-.4*s,3.05,z,.34],[x-.05*s,2.95,z,.30],[x+.7*s,2.42,z,.34],[x+.35*s,2.38,z,.28]],cr,{seed:7+i,loose:70,sub:5,flat:.40,lit:[-s*.6,.6,-.1]}));});
  [[-2.62,.05,.10,.44,5],[3.0,.05,.7,.52,6],[-1.75,0,-2.9,.24,9],[1.85,0,-3.0,.26,10],[-4.1,.2,-.6,.8,7],[4.2,.2,-.7,.8,8]].forEach(([x,y,z,q,s])=>add(O.stone(q,'#735c84',{seed:s,at:[x,y,z],moss:'#7a7a54'})));
  add(K.meadow(200,q=>{const x=-4.6+9.2*q(),z=3-7.2*q();return Math.hypot(x,z)<2.55||z<E(x)?null:[x,z,.10+.16*q(),H(x,z)-.03];},q=>mix('#5c6456','#a08c50',q),{seed:4,tip:'#ffd080',lean:[.25,0]}));
  for(let i=0;i<40;i++){const x=-4.2+8.4*r(),z=2.6-6.4*r();if(Math.hypot(x,z)>2.6&&z>E(x))add(K.flower(x,z,.13+.1*r(),r()<.6?'#ffb04c':'#e088b8',{seed:i,s:.045,y:H(x,z)-.03}));}
  add(K.spot(0,-3.0,2.6,1.9,'#ffb040',.42,.05),K.spot(0,-.6,1.5,1.6,'#ffd080',.20,.04));
  [[-1.62,3.12,.13],[-1.84,2.98,.09],[1.72,3.22,.12],[1.55,3.38,.08]].forEach(([x,y,s],i)=>add(bird(x,y,s,'#6a2c58',-40,{up:i%2?-.4:1,dir:i<2?1:-1})));
  /* the trace of the set: its weapon waits here */
  add(stand(hv,[-2.62,.10],{to:[-.94,-.3],s:.74,y:-.20},trace('snooze','sword',{at:[-2.62,.34,.10],down:true,sink:.30,neck:[.08,.42,'#c9704e'],rot:[0,.35,hv?.05:.16]}),K.lamp([-2.3,1.3,.9],'#ffe6c0',4,3)));
  return {root:g};}
