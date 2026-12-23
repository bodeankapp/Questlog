/* The endless burrow: ring behind ring behind ring. Shed skins, dinner bells, and the runners chained into his circle until they dropped */
import * as K from '../worlds/_kit.js';import * as S from './_small3.js';
const {W,metal,glow,mix,rng}=K;
export const look={key:['#e8d8f0',2.0,[-3,6,4.5]],fill:['#605a7c',.7,[4,2,5]],rim:['#e850a0',1.0,[3,3,-5]],rim2:['#8060c0',.9,[-4,3,-4]],sky:'#565064',ground:'#241c28',hemi:.55,exp:1.0,amb:'#1e1a24',edge:'#4e3450',haze:['#3a1436',10,28],top:.45,low:.45,bloom:.9};
export function build(){const {g,add}=S.scene(),r=rng(20),cy=2.15,A='#575058',B='#241f2a';
  add(S.shell({rx:6.2,rz:7.2,z0:1.5,h:11,amp:1.1,color:A,dark:B,dome:.55,seed:5,hole:(x,y,z)=>Math.hypot(x,y-cy)<3.05&&z<-3}));
  /* the tunnel: a gullet of rib rings, each a bit turned */
  const v=[],N=K.noise(4);for(let j=0;j<16;j++)for(let i=0;i<22;i++){const q=(i,j)=>{const a=i/22*6.283+j*.1,R=3.05*(1+.10*N(i*.9,j*.7))-(j%2)*.16;return [Math.cos(a)*R,cy+Math.sin(a)*R,-4.6-j*1.35];},a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1);v.push(...a,...b,...c,...a,...c,...d);}add(S.tint(W(K.geo(v),A,{seed:3}),(x,y,z,q)=>mix('#4c344c','#251528',q),2));
  for(let j=0;j<9;j++){const z=-4.7-j*2.3,R=2.95,t=j*.35;add(W(K.ring(R,.24-.008*j,{n:26,m:5}),j%2?'#a89a80':'#8a7c70',{at:[0,cy,z],rot:[0,0,t],seed:j}));for(let i=0;i<13;i++){const a=i/13*6.283+t,c=Math.cos(a),s=Math.sin(a);if(s<-.62)continue;add(S.aim(W(S.spike(.34,.85+.35*(i%2)),j%2?'#c0b090':'#9c8e78',{seed:i+j}),[c*R*.98,cy+s*R*.98,z],[-c+s*.5,-s-c*.5,.25]));}}
  add(K.halo(0,2.1,-24,1.0,1.0,'#ff4ca8',.9),K.halo(0,2.1,-17,1.25,1.25,'#c02c90',.6),K.halo(0,2.0,-9,1.8,1.6,'#8a1c70',.35),W(K.box(9,9,.1),'#8a1c60',{at:[0,cy,-26.5]}));
  /* ragged stone lip with fangs */
  for(let i=0;i<17;i++){const a=-.35+i/16*3.84,R=3.35;add(K.boulder(.62+.3*r(),i%2?A:'#3a2c40',{seed:i,at:[Math.cos(a)*R,cy+Math.sin(a)*R,-4.35]}));}
  /* shed skins: a pale empty coil hung over the rocks on each side */
  const skin=(p,s)=>{const q=S.sm(p,40);add(S.tint(W(K.tube(q,{n:11,jag:.03,seed:s}),'#b0a88a'),(x,y,z,t)=>t>.7?'#ccc4a4':t<.25?'#8c866e':null,s));for(let i=1;i<39;i++){const [x,y,z,w]=q[i],n=q[i+1],d=[n[0]-x,n[1]-y,n[2]-z];add(S.aim(W(K.ring(w*1.05,.045,{n:11,m:3}),'#5c5648'),[x,y,z],d).rotateX(1.57));if(i%2)add(S.aim(W(S.spike(w*.55,w*1.1,{d:.3}),'#948c70',{seed:i}),[x,y+w*.7,z],[d[0],.8,d[2]]));}};
  skin([[-3.9,6.2,-2.6,.36],[-2.9,4.6,-3.2,.42],[-3.5,3.1,-2.9,.46],[-2.75,1.75,-2.7,.46],[-3.2,.75,-1.9,.44],[-2.7,.38,-.9,.36],[-3.6,.3,.3,.28],[-4.8,.25,1.2,.12]],1);skin([[4.4,6.0,-2.4,.3],[3.3,5.0,-3.2,.4],[3.0,3.5,-3.3,.45],[3.9,2.2,-2.6,.46],[3.0,1.05,-2.5,.46],[3.3,.45,-1.4,.42],[2.75,.32,-.3,.3],[3.6,.25,.9,.16]],2);
  /* bells that call him to eat */
  [[-2.55,3.1,-2.2,1.0],[2.45,3.5,-2.6,1.25],[-1.75,4.5,-3.2,.8],[1.5,4.9,-3.4,.7],[-3.35,2.3,-.8,.7],[3.2,2.35,-.9,.65],[.4,5.6,-3.4,1.1]].forEach(([x,y,z,s],i)=>add(S.P(S.bell(s,i%2?'#6e5230':'#86643a'),[x,y,z],[.1,0,(r()-.5)*.35]),S.P(S.chain([[x,y+.2*s,z],[x+.1,y+7,z]],.07*s+.03,'#4a3e44'))));
  /* the worn ring in the floor and the runners */
  add(K.paving({x0:-7,x1:7,z0:4.6,z1:-14,s:[.7,.55],color:q=>mix('#2e2a30','#48424a',q),seed:3,skew:.3,inside:(x,z)=>Math.abs(Math.hypot(x,z*1.15)-2.75)>.42}),W(K.box(16,.1,20),'#1a1020',{at:[0,-.2,-5]}));
  for(let i=0;i<30;i++){const a=i/30*6.283;add(W(K.rock(.09+.09*r(),i),'#5a4a58',{at:[Math.cos(a)*(2.75+.5*(i%2?1:-1)),.02,Math.sin(a)*2.4],seed:i}));}add(glow(K.ring(2.75,.022,{n:48,m:3}),'#8a1c58',{at:[0,-.11,0],rot:[1.57,0,0],scale:[1,.87,1]}));
  [[2.9,1],[3.5,3],[.15,2],[-.42,4],[-.95,5],[4.05,6]].forEach(([a,s])=>{const x=Math.cos(a)*2.8,z=Math.sin(a)*2.45;add(K.place(S.skel(s%3===1?'crawl':'kneel',{seed:s,rag:['#4a2c44','#3a3a48','#5a4030'][s%3],eye:s%2?'#ff5ab0':null}),[x,.34,z],[0,-a,0],1.0),S.P(S.chain([[x,.08,z],[Math.cos(a+.3)*2.8,.03,Math.sin(a+.3)*2.45],[Math.cos(a+.55)*2.8,.1,Math.sin(a+.55)*2.45]],.075,'#5a4c50')));});
  add(S.litter(26,q=>[(q()-.5)*8,1.8-q()*5.5],{seed:5}));
  for(let i=0;i<9;i++)add(S.fang([(i-4)*1.1+r()*.4,7.2+r(),-1-r()*2.5],1.6+r()*1.8,.35,i%2?'#3a2c40':A,i));
  add(K.spot(0,-3.2,2.6,2.2,'#e0308c',.2),K.lamp([0,2.2,-7.5],'#ff4c9c',20,10),K.lamp([0,2.2,-15],'#ff50a0',30,12),K.lamp([-2.2,1.2,-3.2],'#e070a0',5,5),K.lamp([2.4,1.0,-3.2],'#e070a0',5,5),K.mist(-5.5,.8,1.5,'#8a2c60',.2,{seed:2}),K.mist(-1.8,.25,.65,'#803070',.14,{seed:6}));
  return {root:g};}
