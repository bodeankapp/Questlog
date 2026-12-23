/* Moonlit Forest: tall pines, a clearing under a big moon, a stag on a rock */
import * as K from './_kit.js';import * as O from './_o.js';
const {at,k,mix,noise}=K,HZ='#2f5f80';
export const look={key:['#b4d4ff',2.9,[3.2,5,-2.8]],fill:['#5c8cc0',1.9,[-3,2,5]],rim:['#a8d8ff',3.2,[2.4,3.4,-4.6]],rim2:['#4a8cc0',1.1,[-4,1.5,-4]],sky:'#5c86b4',ground:'#152430',hemi:.95,exp:1.12,shade:['#02080f',.5],pool:.65,amb:'#26384a',edge:'#4a7090',haze:[HZ,9,48],reach:14,bloom:.9,top:.3,low:.4};
export function build(){const g=O.G(),N=noise(6),r=K.rng(11);
  g.add(K.sky([[1.2,'#6fa8b8'],[1.9,'#4a86a4'],[2.8,'#28587e'],[3.8,'#153358'],[5,'#0a1a36']],{side:[['#b8e0ea',.75,1.3,2.95,1.1,1.0]]}),K.stars(110,{y0:2.6,avoid:[1.3,2.95,.8]}));
  g.add(K.disc(1.3,2.98,.50,'#e4eeea',{spots:'#b4ccd4',edge:'#d2e6ec'}),K.halo(1.3,2.98,-112,1.4,1.4,'#8cc4e0',.34),O.streaks([[1.75,2.72,1.3,.06],[.6,3.25,1.4,.05],[-2,3.2,2,.08],[3.4,3.5,2,.08]],'#7fb0c8','#2f6488',{z:-100,seed:4}));
  /* pines behind pines, lighter with the distance */
  const row=(z,c,sh,b,h0,h1,n,s,gap)=>{const q=K.rng(s);for(let i=0;i<n;i++){const x=-5.2+10.4*(i+q()*.7)/n;if(gap&&Math.abs(x-gap[0])<gap[1]&&q()<.86)continue;const w=at(x,O.gy(z)-.1,z);g.add(K.pine(w[0],z,(h0+(h1-h0)*q())*k(z),c,{y:w[1],seed:s*20+i,trunk:sh,flatTo:[sh,[.6,.5,.4],b]}));}};
  g.add(K.ridge(-90,x=>2.0+.35*N(x*.8,1)+.12*N(x*5,2)-.25*Math.exp(-((x-1.2)**2)),'#5c94ac','#3a708e',{base:'#7cb4c0',n:110,foot:1.3}));
  row(-48,'#4a86a0','#2f6684','#6aa6b6',.55,1.0,34,3,[1.2,.35]);g.add(K.mist(-40,1.55,2.0,'#8cc0c8',.6,{seed:3}));row(-32,'#34708c','#1f4e6a','#5a98ac',.8,1.55,24,4,[1.2,.6]);g.add(K.mist(-26,1.45,1.95,'#7cb4c4',.55,{seed:5}));row(-19,'#235670','#133a54','#4888a0',1.2,2.3,15,5,[1.05,.85]);g.add(K.mist(-15,1.25,1.8,'#6aa8bc',.5,{seed:7}));
  const H=(x,z)=>K.free0(x,z,1.8,4)*(.22*N(x*.45,z*.45)+.45*K.smooth(2.2,5,Math.abs(x-.05*z))),path=(z)=>.35*Math.sin(z*.42)-.10*z;
  g.add(K.terrain({h:H,seed:5,color:(x,z,y,s,q)=>{const d=Math.abs(x-path(z))-.75-.2*N(z,2),n=N(x*.8,z*.8);return d<0?mix('#4c5c68','#647680',q):n>.2?mix('#2c5648','#3e6e56',q):n<-.3?mix('#2c3c42','#3c4c4e',q):mix('#28503f','#35644a',q);}}));
  /* near trunks frame the clearing */
  [[-2.55,-3.2,7.5,.30,1],[-1.75,-6.8,9,.30,2],[2.95,-3.6,8,.32,3],[3.9,-6,9,.3,4],[-4.2,-5,9,.36,5],[2.35,-8.5,10,.30,6],[-3.0,-9,10,.3,7]].forEach(([px,z,h,w,s])=>{const x=px*k(z),y=H(x,z);g.add(K.W(K.tube([[x,y-.2,z,w*1.7],[x,y+.35,z,w*1.05],[x+.1,y+h*.5,z,w*.85],[x+.05,y+h,z,w*.5]],{n:8,jag:.08,seed:s}),'#4a4a52',{seed:s,jit:.16}));for(let i=0;i<5;i++){const a=s+i*1.3;g.add(K.W(K.tube([[x+Math.cos(a)*w*.6,y+.25,z+Math.sin(a)*w*.6,w*.45],[x+Math.cos(a)*w*2,y+.05,z+Math.sin(a)*w*2,w*.28],[x+Math.cos(a)*w*3.2,y-.1,z+Math.sin(a)*w*3.2,w*.1]],{n:5,seed:i}),'#464850',{seed:i}));}
    for(let i=0;i<7;i++){const yy=y+h*(.30+.10*i),a=s*2+i*2.2,l=(1.9-.14*i)*(1+.2*Math.sin(i*7)),e=[x+Math.cos(a)*l,yy-.35*l*.5,z+Math.sin(a)*l*.6];g.add(K.W(K.tube([[x,yy,z,w*.22],[...e,w*.05]],{n:4}),'#3e4048'));g.add(O.foliage([0,1,2].map(j=>{const t=.45+j*.3;return [x+(e[0]-x)*t,yy+(e[1]-yy)*t-.08,z+(e[2]-z)*t,.46-.09*j];}),['#122c34','#255646','#4a8e74'],{seed:s*9+i,loose:22,sub:2,flat:.42,lit:[.6,.7,.3],leaf:.06}));}});
  /* the rock with the stag, under the moon */
  {const z=-6.6,p=at(1.38,1.32,z);g.add(O.crag(p[0]+.1,p[1],z,.95,.7,-.4,'#56707e','#4a7a62',{n:11,seed:3,drop:.55,size:.5}));g.add(O.stag([p[0]-.05,p[1],z+.1],.98,'#7a6250',{dir:-1,ry:.25,light:'#cdbda0'}));g.add(K.beam([1.3,2.7],[1.15,.9],.7,1.9,z+.5,'#9cd4ee',.20));}
  /* fallen trunk, ferns, stones, mushrooms */
  g.add(K.W(K.tube([[-3.2,.28,-1.7,.30],[-2.3,.26,-2.1,.27],[-1.55,.22,-2.6,.24]],{n:8,jag:.08,seed:4}),'#4e4a4c',{seed:4,jit:.15}),K.W(K.tube([[-1.56,.22,-2.59,.25],[-1.53,.22,-2.61,.2]],{n:8}),'#a08a70'));g.add(O.foliage([[-2.9,.52,-1.8,.2],[-2.3,.48,-2.1,.17]],['#1c4034','#357052','#6aa878'],{seed:4,loose:16,flat:.4}));
  [[-2.0,-1.0,.5,1],[2.35,-1.4,.6,2],[-2.75,.4,.6,3],[2.9,.3,.65,4],[1.75,-3.4,.55,5],[-1.4,-4.2,.6,6],[3.6,-2,.7,7]].forEach(([x,z,s,e])=>g.add(K.fern(x,z,s,'#3a7a5c',{seed:e,y:H(x,z)})));
  [[2.0,.02,-2.1,.3,2],[-2.3,.05,1.2,.4,3],[2.5,.05,1.4,.36,4],[1.5,0,-5.0,.35,6],[-1.0,0,-5.2,.25,7]].forEach(([x,y,z,q,s])=>g.add(O.stone(q,'#5c7482',{seed:s,at:[x,y,z],moss:'#3c6e54'})));
  for(let i=0;i<9;i++)g.add(O.shroom(-2.5+i*.13+r()*.1,.42*(i%2?1:0)*0+.02,-1.35+r()*.3,.12+.1*r(),'#8ff0e0',{seed:i}));for(let i=0;i<5;i++)g.add(O.shroom(1.7+i*.12,.02,-1.75+r()*.2,.12+.1*r(),'#8ff0e0',{seed:i+20}));g.add(K.lamp([-2,.4,-1],'#6fe8d8',2.2,3));
  g.add(K.meadow(330,q=>{const z=3-11*q(),x=(-3.6+7.2*q())*Math.max(1,k(z)*.9);return Math.abs(x-path(z))<.8||Math.hypot(x,z)<1.0?null:[x,z,.14+.18*q(),H(x,z)];},q=>mix('#2f6450','#5a9a7c',q),{seed:3,tip:'#a8dcc8'}));
  g.add(K.meadow(26,q=>{const z=2.6-6*q();return [path(z)+(q()-.5)*1.4,z,.05+.05*q(),0];},'#4a7a62',{seed:9,n:4}));
  g.add(K.mist(-5.2,.85,1.25,'#6fb0c4',.30,{seed:9,lower:.2}));g.add(K.spot(.9,-3.4,2.4,1.8,'#9fd4f4',.22));
  for(let i=0;i<22;i++)g.add(K.glow(K.gem(.022+.014*r(),1),'#d8ff9a',{at:[-4+8*r(),.4+2*r(),-1.5-5*r()],seed:i}));
  return {root:g};}
export const near=()=>K.live(O.grass(8,'#2f6450','#8cc4b0'),K.motes(12,{color:'#d8ff9a',size:.018,dir:[.01,.04,0],wob:.3,flick:1,seed:2}));
