/* Crystal Hollow: a wide blue cave by a still lake. Giant pale-blue crystal pillars, light from an opening far behind. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,beam,terrain,boulder,noise,mix,smooth,free0,at,k,spot,lamp,water,motes,live,pebbles,tube,fern,tuft} from './_kit.js';
import {S,shell,stalac,shard,cluster,crust} from './_D.js';
const N=noise(21),A='#3a4c72',B='#28355a',C='#4c638c',CR=['#3f9fe0','#2f7fd0','#5fc4f0','#3a8ad8'];
export const look={key:['#a8ecff',3.0,[2.4,5.2,-4.4]],fill:['#b4ccff',2.05,[-3.4,3.4,5]],rim:['#5fdcff',3.4,[3.8,3,-4]],rim2:['#6a9cff',2.6,[-4,3,-4]],sky:'#7fb0e8',ground:'#2f5a8a',hemi:.9,exp:1.08,amb:'#2c4068',edge:'#3f86c0',shade:['#040a1e',.6],pool:.6,haze:['#1f5f98',11,50],top:.38,low:.42};
export function near(){const o=pebbles(15,['#4a6088','#34456c','#6f8ab4'],{seed:4,s:.040});return live(o,motes(15,{color:['#a8f0ff','#6fd0ff','#e8fcff'],size:.013,box:[2.6,3.2,1.5],dir:[.02,.07,0],wob:.24,seed:7,flick:1.6}));}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(4);
  add(sky([[1.0,'#2f9cc8'],[1.9,'#38a8d4'],[2.7,'#2b84bc'],[3.4,'#1d5a98'],[4.8,'#123a70']],{jit:.03,side:[['#6fdcf0',.55,1.55,2.3,.7,.7],['#1f64b0',.5,-3.6,2.8,1.8,1.6]]}));
  /* far crystal forest in the light, painted */
  for(let i=0;i<34;i++){const z=-60+18*r(),K=k(z),x=-4.6+9.2*r(),h=(.35+1.0*r()*r()+.35*smooth(1,4,Math.abs(x)))*K,w=(.05+.09*r())*K,p=at(x,1.62,z);if(Math.abs(x-.1)<.55&&h>.8*K)continue;add(flat(loft([{y:0,rx:w,rz:w},{y:h*.8,rx:w*.85,rz:w*.85},{y:h,rx:.02,rz:.02,x:w*.3}],{n:6,jag:.06,seed:i}),mix('#62c0e4','#459ccc',r()),mix('#24689f','#1d5288',r()),{at:p,rot:[0,i,(r()-.5)*.35],base:'#3a9cc8',seed:i,L:[.6,.6,.4]}));}
  add(mist(-39,1.62,2.1,'#3fa4cc',.45,{seed:3}));
  const cav=(z,c1,c2,rx,ry,o={})=>shell({z,cx:.25,cy:1.5,r:a=>[rx*(1+.10*Math.sin(a*3+z)),ry*(1+.07*Math.sin(a*5+z))],color:(u,a,q)=>mix(c1,c2,Math.pow(u,.6)+.2*(q-.5)),...o});
  /* the back of the cave: rock with a small way out, half hidden by a crystal */
  add(shell({z:-42,cx:1.5,cy:1.75,r:a=>[.80*(1+.15*Math.sin(a*3)),.95*(1+.12*Math.sin(a*5))],color:(u,a,q)=>mix('#2f7fae','#16305e',Math.pow(u,.45)+.2*(q-.5)),seed:14,teeth:7,tooth:.3,depth:12,out:6,rough:1.1,rows:12}));
  [[1.02,-38,1.5,.10,.12],[2.12,-37,1.9,.13,-.14],[1.34,-36,.8,.07,.3]].forEach(([px,z,l,w,t],i)=>add(shard([px*k(z),0,z],[t,1,0],l*k(z)*.75,w*k(z),'#2f7fb8',{seed:i+50,tip:'#8fdcf0'})));
  add(cav(-26,'#2f78ac','#1a3a70',2.9,2.15,{seed:3,teeth:9,tooth:.6,depth:9,out:4}),cav(-11,'#285a92','#142650',3.35,2.55,{seed:6,teeth:8,tooth:.75,depth:7,out:4,rough:.8}));
  /* lake */
  const shore=(x,z)=>z+2.7+.55*N(x*.9,2)+.35*Math.sin(x*1.1)-.12*Math.abs(x)*(x<0?1:.6);const lake=(x,z)=>shore(x,z)<0;
  add(water({y:-.10,z0:-1.2,z1:-70,tint:'#0c2c5c',refl:.62,rough:.014,seed:4,glint:'#4fb0e0',streak:2.4}));
  const h=(x,z)=>free0(x,z,1.7,4)*(.16*N(x*.7,z*.7,2)+.5*smooth(2.5,6,Math.abs(x)))-.45*smooth(.35,-.35,shore(x,z));
  add(terrain({h:(x,z)=>h(x,z)-.035,z1:-7,cols:46,rows:50,jit:.05,color:(x,z)=>mix(mix(mix(A,B,smooth(-.3,.4,N(x*.8,z*.8))),C,smooth(.15,.6,N(x*1.8,z*1.8+4))),'#5fc0e8',.3*smooth(.5,.0,Math.abs(shore(x,z))))}));
  add(crust({z1:-4.5,s:.78,gap:.045,h,seed:4,bump:.035,ok:(x,z)=>shore(x,z)>.35&&N(x*.8+1,z*.8)>-.35,color:(x,z,q)=>mix(mix(mix(A,B,smooth(-.3,.4,N(x*.8,z*.8))),C,smooth(.15,.6,N(x*1.8,z*1.8+4))),q<.5?'#243258':'#5f7aa6',.4*q)}));
  /* shore walls left and right deep in the cave */
  [-1,1].forEach(s=>{for(let i=0;i<9;i++){const z=-4.5-i*2.3,x=s*(3.6+(-z)*.30+r()*.8);add(boulder(.8+.7*r(),mix('#35507f','#2f6aa8',i/9),{seed:i*3+s+4,at:[x,.05,z],sq:[1,.9,1]}));}});
  /* giant crystals */
  const big=(p,d,l,w,c,s)=>add(shard(p,d,l,w,c,{seed:s,tip:'#a8ecff'}));
  big([-3.35,-.2,-3.8],[.30,1,-.05],4.6,.50,'#2f86d8',3);big([-4.15,-.2,-3.6],[-.10,1,0],3.6,.46,'#3a9ae4',5);big([-2.75,-.1,-3.4],[.62,1,.1],2.1,.28,'#5fc4f0',7);big([-3.9,-.1,-2.7],[-.5,1,.2],1.9,.28,'#2f7fd0',9);big([-2.6,-.1,-4.5],[.05,1,0],1.7,.24,'#4fb4ec',11);
  big([3.75,-.2,-4.6],[-.36,1,0],4.2,.44,'#2f86d8',13);big([4.6,-.2,-4.2],[-.06,1,0],4.9,.55,'#2a74c8',15);big([3.05,-.1,-4.3],[-.72,1,.1],1.8,.25,'#5fc4f0',17);big([4.0,-.1,-3.2],[.3,1,.2],1.8,.26,'#3a9ae4',19);
  add(cluster([-2.5,-.05,-1.0],7,.85,.13,CR,{seed:3,tip:'#e8ffff',spread:.8}),cluster([2.7,-.05,-1.5],8,1.05,.15,CR,{seed:6,tip:'#e8ffff',spread:.75}),cluster([3.6,0,.5],6,.7,.12,CR,{seed:8,tip:'#d8fbff'}),cluster([-3.7,.05,.5],7,.8,.13,CR,{seed:11,tip:'#d8fbff'}),cluster([-1.75,-.1,-3.0],5,.55,.09,CR,{seed:13,tip:'#e8ffff'}),cluster([1.7,-.1,-3.1],4,.45,.08,CR,{seed:15,tip:'#e8ffff'}));
  /* crystals standing in the lake and hanging from the roof */
  [[-1.55,-12,.75],[1.55,-15,1.0],[1.95,-13,.55],[-2.0,-17,1.2],[-.95,-20,.5]].forEach(([px,z,s],i)=>add(cluster([px*k(z),-.2,z],6,s*1.5*Math.sqrt(k(z)),.16*Math.sqrt(k(z))*s*1.6,['#4fb0ea','#6fcdf4','#3a90dc'],{seed:i+20,tip:'#e0fcff',spread:.55})));
  [[-1.7,3.75,-9,.55,.09],[-2.35,3.6,-8,.75,.11],[.85,3.95,-9,.5,.08],[1.5,3.8,-8,.8,.11],[2.4,3.5,-8,.6,.1],[-1.05,4.0,-10,.4,.07]].forEach(([x,y,z,l,w],i)=>{const m=shard(at(x,y+.2,z),[(r()-.5)*.2,-1,0],l*k(z),w*k(z),CR[i%4],{seed:i+31,tip:'#d8fbff'});m.userData.cast=false;add(m);add(halo(x,y-.2,z+.4,.3,.45,'#5fd0ff',.28));});
  /* dark frame near the camera */
  {const m=shell({z:-3.5,cx:0,cy:1.6,r:a=>[4.3,2.85],color:(u)=>mix('#182448','#0b1228',u),seed:9,teeth:10,tooth:.55,depth:4,out:3});add(m);}
  add(halo(1.6,2.25,-30,1.1,1.0,'#2fa8dc',.30),halo(-2.1,1.9,-3.0,1.1,1.6,'#3fb4ff',.26),halo(2.3,1.9,-3.4,1.0,1.5,'#3fb4ff',.24),beam([1.2,3.7],[-.4,1.1],.4,1.5,-9,'#7fdcf4',.12),beam([1.6,3.7],[2.2,1.1],.3,1.2,-9,'#7fdcf4',.10));
  add(lamp([-2.6,1.4,-2.2],'#4fc4ff',14,6),lamp([2.9,1.4,-2.6],'#4fc4ff',14,6),lamp([0,5,-12],'#4fb0e8',20,14),spot(-2.6,-1.0,1.5,1.0,'#3fb0ff',.32),spot(2.8,-1.3,1.6,1.0,'#3fb0ff',.32));
  for(let i=0;i<40;i++){const z=3-5.4*r(),x=(r()-.5)*2*(3+(8-z)*.3);if(Math.hypot(x,z)<1.7||lake(x,z))continue;const s=.05+.2*r()*r();add(boulder(s,'#43587f',{seed:i,at:[x,h(x,z)+s*.2,z]}));if(i%4===0)add(shard([x+.1,h(x,z),z],[(r()-.5),1,.2],.2+.2*r(),.045,CR[i%3],{seed:i,tip:'#e8ffff'}));}
  for(let i=0;i<54;i++)add(glow(gem(.008+.014*r()*r(),1.4),'#c8f8ff',{at:at(-3.4+6.8*r(),.8+3*r(),-1-7*r())}));
  return {root:g};}
