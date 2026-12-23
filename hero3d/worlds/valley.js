/* Sunlit Valley: bright meadow under the old tree, lake, pagoda over the falls */
import * as K from './_kit.js';import * as O from './_o.js';
const {at,k,mix,noise}=K,HZ='#9cc8ec',LF=['#205840','#5cac40','#d8f068'],PK=['#a03c8c','#ea70b8','#ffc0dc'];
export const look={key:['#fff0c4',3.7,[-3.6,5,-2.6]],fill:['#b8d0f0',2.3,[3,2.4,5]],rim:['#fff0b8',2.8,[-2.6,3.4,-4.6]],rim2:['#a0d0ff',1.6,[4,2,-3.5]],sky:'#c0dcf8',ground:'#5c7a3c',hemi:1.15,exp:1.04,shade:['#0a1c20',.45],pool:.6,amb:'#40505c',edge:'#90a070',haze:[HZ,16,100],reach:13,bloom:.55,top:.36,low:.35};
export function build(){const g=O.G(),N=noise(66),r=K.rng(91);
  g.add(K.sky([[1.2,'#e4f4f8'],[2.0,'#a4daf4'],[2.9,'#54aaee'],[3.8,'#2c7cd8'],[5,'#1c54ac']],{side:[['#fffbe0',.55,-1.2,2.85,1.0,.9]]}));
  g.add(K.disc(-1.2,2.92,.54,'#fff8d4',{edge:'#fff0b4'}),K.halo(-1.2,2.92,-111,1.3,1.3,'#fff0b0',.38),O.streaks([[-1.4,2.72,1.3,.05],[-.9,3.12,1.0,.04]],'#ffe8d0','#f0d0c8',{z:-106,seed:3}),O.streaks([[.8,3.5,2.6,.10,.10],[2.6,3.85,2.4,.12,.10],[-2.6,3.3,2,.10,.06]],'#ffffff','#a4d0f4',{seed:5}));
  [[-3.2,2.35,2.8,.5,1],[.7,2.35,1.6,.4,2],[2.9,3.05,2.8,.6,3],[1.0,2.05,2.6,.34,4],[-1.6,2.08,2.4,.3,5],[4.2,2.4,2,.5,6]].forEach(([x,y,w,h,s])=>g.add(K.cloud(x,y,-104,w,h,'#ffffff','#98bce8',{n:13,seed:s,L:[-.6,.7,.3],flatten:.7})));
  g.add(K.ridge(-94,O.peaks([[-3.7,2.7,.6],[-2.9,2.5,.45],[-2.1,2.85,.5],[-1.6,2.3,.35],[-.4,2.2,.4],[.5,2.55,.45],[.95,2.3,.3],[2.6,2.8,.6],[3.6,3.15,.7]],1.65,{seed:6}),'#a8ccf0','#4c78b8',{base:'#c8e4f8',foot:1.4,n:150,rows:9,L:[-.7,.4,.35],seed:3,baseTo:.55}),K.mist(-86,1.65,2.2,'#f0f8fc',.75,{seed:3}));
  g.add(K.ridge(-64,O.peaks([[-3.4,2.45,.9],[-2.2,2.15,.7],[-1.1,1.95,.5],[.4,1.95,.5],[1.1,2.3,.7],[3.2,2.6,1.1]],1.6,{seed:9,p:.8}),'#7cb488','#2c6480',{base:'#8cc0c8',foot:1.2,n:130,rows:8,L:[-.7,.5,.3],seed:7,baseTo:.55}),K.mist(-56,1.55,1.95,'#e4f4fc',.65,{seed:5}));
  g.add(O.fall(-1.62,2.15,1.6,-60,.06,{seed:3}),O.fall(.92,2.05,1.6,-60,.05,{seed:4}));
  /* lake */
  const SH=x=>-5.4+.8*N(x*.4,3)+.10*x,H=(x,z)=>K.free0(x,z,1.8,4)*(.20*N(x*.45,z*.45)+.45*K.smooth(2.4,5.5,Math.abs(x+.3)))-1.3*K.smooth(-.3,1.2,SH(x)-z);
  g.add(K.water({y:-.42,z0:-3,z1:-78,tint:'#1c5c94',refl:.66,rough:.014,rows:150,glint:'#e8f8ff'}));
  /* far shore with small temples, bridge, great pagoda */
  {const z=-40,q=k(z);[[-2.35,.75,.42,3,1],[-1.75,.5,.36,2,2]].forEach(([x,h,w,t,s])=>{const c=at(x,1.62,z);g.add(O.crag(c[0],c[1],z,.42*q,.24*q,-3,'#5c7494','#5c9850',{n:9,seed:s}),O.pagoda([c[0],c[1],z],h*q,w*q,{tiers:t,rf:'#38507c',wall:'#8c6050',seed:s}));});g.add(O.foliage(Array.from({length:14},(_,i)=>[...at(-3.4+i*.17,1.55+.05*(i%3),z+2),.55+.3*(i%3)]),LF,{seed:3,loose:10,sub:2}));}
  {const z=-27,a=at(-1.0,1.46,z),b=at(1.05,1.46,z);g.add(O.crag(a[0]-1.4,a[1],z,2.0,1.5,-3,'#54688c','#5c9c4c',{n:10,seed:9}),O.bridge(a,b,-.5,4,'#6c7890',{t:.36,d:1.2,hump:.35}),O.pagoda([a[0]-1.4,a[1],z],2.4,2.1,{tiers:2,rf:'#34487c',wall:'#8c5040',seed:5}),O.tree(a[0]-.1,a[1],z+.8,1.5,.7,PK,{seed:4}),O.foliage([0,1,2,3].map(i=>[a[0]-2.8+i*.8,a[1]-.1,z+1.4,.42]),LF,{seed:5,loose:10}));}
  g.add(O.templeCliff({z:-21,px:1.9,py:1.80,foot:-1,rock:'#5c6c94',moss:'#64a04c',leaves:LF,bloom:PK,rf:'#2f4478',trim:'#8ca0c8',wall:'#8a4a3c',water0:1.10,falls:[[-.74,.13],[.16,.22]],h:1.76,fallC:['#ffffff','#c0e0fc','#88b8f0']}));
  g.add(O.banner(at(1.10,1.70,-17.2),2.9,{c:'#c82c3c'}),O.banner(at(2.52,1.70,-17.2),2.9,{c:'#c82c3c',seed:3}));
  /* meadow */
  g.add(K.terrain({h:H,z1:-11,seed:9,jit:.06,color:(x,z,y,s,q)=>{const n=N(x*.7,z*.7);return y<-.3?mix('#6c6c54','#84806a',q):s>.4?mix('#6a6a58','#848070',q):n>.2?mix('#7cac38','#a4c84c',q):n<-.25?mix('#3c7c38','#54923c',q):mix('#5c9a38','#7cb444',q);}}));
  g.add(K.paving({x0:-2,x1:2,z0:3.4,z1:-5,s:[.62,.5],inside:(x,z)=>Math.abs(x+.12*z-.2*N(z*.9,1))<.66+.2*N(z*2,8)&&r()>.10,color:q=>mix('#8c94a0','#b0b4b4',q),seed:5,h:.1,y:.008,skew:.34,gap:.04}));
  g.add(O.lantern([-1.75*k(-1.9),.02,-1.9],1.95,{c:'#7c8494',rf:'#3c4870',light:5,dist:4,seed:2}));
  g.add(O.fence([[-6,.3,-3.2],[-4.7,.2,-3.4],[-3.4,.1,-3.7],[-2.2,.02,-4.1],[-1.15,-.02,-4.4]],.78,'#8a5a48',{seed:3}));
  /* old tree, left and over the picture */
  {const z=-1.7,T='#6a4838';g.add(O.limb([[-3.8,-.3,z,.42],[-3.42,.7,z,.31],[-3.4,1.7,z,.27],[-3.0,2.6,z,.22],[-2.5,3.15,z,.16],[-1.9,3.42,z,.10],[-1.25,3.48,z+.3,.04]],T,{seed:2,n:9}),O.limb([[-3.1,2.5,z,.16],[-3.6,3.2,z,.12],[-4.1,3.7,z,.07]],T,{seed:3}),O.limb([[-2.9,2.65,z,.09],[-2.4,2.6,z+.3,.05],[-2.1,2.55,z+.4,.02]],T,{seed:5}));[0,1,2,3].forEach(i=>g.add(O.limb([[-3.75+.1*i,.2,z,.2],[-3.5+.28*i,-.02,z+.4,.13],[-3.35+.42*i,-.12,z+.8,.04]],T,{seed:i+8})));
    g.add(O.crown([[-1.25,3.5,z+.3,.30],[-1.7,3.66,z,.38],[-2.15,3.45,z+.2,.34],[-2.5,3.85,z-.2,.5],[-1.75,4.1,z-.3,.45],[-2.1,2.55,z+.4,.24],[-2.5,2.75,z+.2,.28],[-3.1,3.6,z-.2,.55],[-3.7,3.3,z,.55],[-3.4,4.1,z,.65],[-4.2,2.6,z,.5]],LF,{seed:5,loose:64,leaf:.05,sub:5}));}
  g.add(O.foliage([[-2.8,.18,.4,.40],[-3.5,.35,-.1,.6],[3.2,.3,-.6,.5],[3.9,.45,-1.1,.7],[2.55,.12,1.7,.32]],LF,{seed:8,loose:50,leaf:.05}));{const q=K.rng(4);[[-2.8,.42,.55],[-3.4,.75,.2],[3.15,.62,-.35],[3.7,.85,-.7],[2.6,.32,1.85]].forEach(([x,y,z])=>{for(let i=0;i<9;i++)g.add(K.W(K.gem(.05+.03*q(),.6),q()<.5?'#f07ac0':'#ffc0e0',{at:[x+(q()-.5)*.8,y+(q()-.6)*.4,z+.15+.3*q()],seed:i,rot:[q(),q()*3,q()]}));});}
  [[-2.1,.05,-.4,.32,3],[2.2,.05,-1.3,.36,4],[-2.8,.1,1.6,.5,5],[2.9,.05,1.0,.36,6],[1.6,0,-4.6,.4,9],[2.7,.0,-4.6,.55,10]].forEach(([x,y,Z,q,s])=>g.add(O.stone(q,'#7c8494',{seed:s,at:[x,y,Z],moss:'#6ca03c'})));
  const free=(x,z)=>Math.abs(x+.12*z)>.82&&Math.hypot(x,z)>1.05&&H(x,z)>-.2;
  g.add(K.meadow(330,q=>{const x=(-4+8*q()),z=3-8.6*q();return free(x,z)?[x,z,.13+.17*q(),H(x,z)]:null;},q=>mix('#4c8c34','#94c040',q),{seed:2,tip:'#dcf07c'}));
  for(let i=0;i<120;i++){const x=-3.8+7.6*r(),z=2.8-7.8*r();if(free(x,z)&&N(x*1.1+4,z*1.1)>-.12)g.add(K.flower(x,z,.15+.13*r(),['#ff8ac0','#ffffff','#ffd84c','#b48cf0'][Math.floor(r()*4)],{seed:i,s:.052,y:H(x,z)}));}
  [[-1.5,-6.6],[.4,-7.2],[1.9,-6.7],[2.6,-7.6],[-.6,-8.4]].forEach(([x,z],i)=>{for(let j=0;j<3;j++)g.add(K.W(K.poly(Array.from({length:8},(_,e)=>{const a=-(.35+e*.8);return [Math.cos(a)*.30,Math.sin(a)*.24];})),'#5ca44c',{at:[x+.5*Math.sin(j*2.2),-.405,z+.4*Math.cos(j*2.2)],rot:[Math.PI/2,0,j],seed:j}));g.add(K.flower(x,z,.10,'#ff94cc',{seed:i,s:.15,y:-.42}));});
  return {root:g};}
export const near=()=>K.live(O.grass(9,'#5c9a38','#dcf07c'),K.motes(9,{color:['#fffbe0','#ffe070'],size:.013,dir:[.08,.05,0],wob:.25,flick:.8,seed:5}),K.motes(4,{color:['#ff9ad0'],size:.026,shape:.35,kind:'matte',dir:[.16,-.10,0],flick:0,seed:9}));
