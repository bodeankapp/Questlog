/* The Dead Letter Vault: every message nobody answered fell down the shaft. He grew on them. */
import {THREE,rng,W,metal,glow,at,k,mix,noise,smooth,tube,poly,loft,plate,rock,gem,halo,mist,beam,spot,lamp,terrain,G,put,B,M,bone,ribs,dark,gnd,chain,skull,sword,shield,fallen,claws,eyes,TAU,cable} from './_small1.js';
export const look={key:['#9facff',2.64,[.2,4.6,-5]],fill:['#b6adb9',1.7,[-2,3,6]],rim:['#6a7cff',2.4,[4,3,-4]],rim2:['#8a6ae8',2.2,[-4,3,-4]],sky:'#4c4e80',ground:'#241c2c',hemi:1.0,exp:1.05,amb:'#1e1c30',edge:'#383c70',haze:['#1c1e44',10,32],bloom:.85,top:.25,low:.45};
const PAL=['#7a7080','#685e70','#8a7e84','#5a5064','#746470'];
/* one letter: flat, cheap */
const env=(w,p,rot,i,c)=>{const h=w*.64,t=.03*w+.012;return put(G(B(w,h,t,c||PAL[i%5],[0,0,0]),W(poly([[-w/2,h/2],[0,-h*.08],[w/2,h/2]]),mix(c||PAL[i%5],'#ffffff',.14),{at:[0,0,t*.55]}),W(poly([[-w/2,h*.46],[0,-h*.14],[w/2,h*.46],[w/2,h*.5],[-w/2,h*.5]]),'#2a2234',{at:[0,0,t*.52],jit:0}),i%3?null:W(rock(w*.09,2,.1),'#7a2430',{at:[0,-h*.08,t*.7],scale:[1,1,.4]})),p,rot);};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(88),N=noise(9),W1='#4c3a3c',W2='#33282e',BR='#7a6040';
  add(dark('#20224c','#2c3478','#5a68c0'));
  /* drifts of paper: hollow in the middle */
  const H=(x,z)=>smooth(1.9,4.6,Math.abs(x)+Math.max(0,-z-1.6)*.42)*(1.1+.5*N(x,z))*(z>1?.55:1);
  add(terrain({h:H,z1:-10,cols:56,rows:70,jit:.12,seed:4,color:(x,z,y,s,q)=>mix(mix('#3a3444','#544a5a',q),'#17141f',smooth(3,8,Math.hypot(x,z)))}));
  let id=0;for(let i=0;i<420;i++){const z=2.6-Math.pow(r(),.8)*8,x=(r()-.5)*2*(3.3+(2-z)*.45),d=Math.hypot(x,z);if(d<1.5&&r()<.6)continue;const w=.34+r()*.24;add(env(w,[x,H(x,z)+.03+r()*.05,z],[-1.5+(r()-.5)*(d<2?.1:.8),(r()-.5)*(d<2?.1:.6),r()*6],id++));}
  /* wall of pigeonholes, bulging, letters bursting out */
  const holes=(nx,ny,w,h,sd)=>{const c=G(),q=rng(sd);c.add(B(nx*w,ny*h,.1,'#0b0a12',[0,ny*h/2,-.5]));for(let x=0;x<=nx;x++)c.add(B(.12,ny*h,.8,mix(W1,W2,q()),[(x-nx/2)*w,ny*h/2,-.1]));for(let y=0;y<=ny;y++)c.add(B(nx*w,.12,.84,mix(W1,W2,q()),[0,y*h,-.1],[0,0,(q()-.5)*.012]));for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const X=(x+.5-nx/2)*w,Y=y*h,t=q();if(t<.62){const n=2+Math.floor(q()*4);for(let i=0;i<n;i++)c.add(B(w*.72,.05,.7+q()*.5,PAL[(x+i)%5],[X+(q()-.5)*.08,Y+.1+i*.075,.05+q()*.2],[0,(q()-.5)*.3,(q()-.5)*.12]));}else if(t<.7)c.add(eyes([X,Y+h*.5,.0],w*.18,'#ffb84a'));else if(t<.78)c.add(skull([X,Y+h*.45,.05],h*.55,[0,(q()-.5)*.7,.1],x));else if(t<.86)c.add(put(env(w*.7,[0,0,0],null,x),[X,Y+h*.35,.35],[.4,q()-.5,q()-.5]));c.add(M(.16,.07,.04,BR,[X,Y-.0,.34]));}return c;};
  add(put(holes(5,9,.98,.84,3),[-4.3,.2,-4.6],[0,.72,0]),put(holes(5,9,.98,.84,5),[4.3,.2,-4.6],[0,-.72,0]),put(holes(4,9,1.0,.84,7),[-5.0,0,-.6],[0,1.25,0]),put(holes(4,9,1.0,.84,8),[5.0,0,-.6],[0,-1.25,0]));
  /* the shaft: brass-lipped slot in the back, a gullet with teeth */
  const z=-8;add(B(16,2.2,.8,W2,[0,9.4,z]),B(6,10,.8,W2,[-5.8,5,z]),B(6,10,.8,W2,[5.8,5,z]));const S=[[-2.7,1.2],[-2.5,5.4],[-1.4,6.5],[1.4,6.5],[2.5,5.4],[2.7,1.2]];S.forEach((p,i)=>{if(i===5)return;const q=S[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);add(M(l+.4,.5,.9,BR,[(p[0]+q[0])/2,(p[1]+q[1])/2,z+.4],[0,0,Math.atan2(q[1]-p[1],q[0]-p[0])]));const n=Math.round(l/.62);for(let j=0;j<n;j++){const u=(j+.5)/n,x=p[0]+(q[0]-p[0])*u,y=p[1]+(q[1]-p[1])*u,cx=-x*.35,cy=(3.6-y)*.35,L=Math.hypot(cx,cy)||1;add(metal(tube([[x,y,z+.6,.2],[x+cx/L*.45,y+cy/L*.45,z+.75,.13],[x+cx/L*1.0,y+cy/L*1.0,z+.7,0]],{n:5}),'#8a7450',{seed:j}));}});
  add(halo(0,2.9,-8.6,2.0,2.2,'#7a8cff',.5),halo(0,2.7,-5.4,1.9,1.9,'#5a64e0',.30),lamp([0,4,-6],'#7a8cff',12,12),spot(0,-1.4,2.4,2.8,'#6a78f0',.30));
  /* letters pouring down and whirling around him */
  for(let i=0;i<150;i++){const u=i/150,a=u*26,py=.5+u*4.1,R=1.55+u*1.15+(r()-.5)*.5,x=Math.cos(a)*R,z0=-2.8+Math.sin(a)*R*.8;if(Math.abs(x)<1.25&&z0>-1.6)continue;add(env(.26+r()*.2,[x*1.15,1.95+(py-1.95)*k(z0),z0],[r()*3,r()*6,r()*3],id++,i%7===0?'#a8a0b8':null));}
  for(let i=0;i<60;i++)add(env(.3+r()*.25,[(r()-.5)*3.2,1.5+r()*5.4,-7.6+r()*2],[r()*3,r()*6,r()*3],id++,'#8a88b0'));
  /* those who tried to answer */
  add(ribs([-2.25,.62,-.9],.62,[.2,.6,.4]),skull([-1.85,.35,-.2],.33,[-.2,.4,.2]),sword([-2.65,.5,-1.2],1.9,[-.1,.25]),sword([2.45,.4,-1.0],2.0,[-.1,-.3]),shield([2.15,.55,-.55],.5,[-.3,-.4,-.3],'#3c3458'),skull([2.75,.95,-1.4],.36,[-.1,-.5,.1],3));
  add(W(tube([[1.9,.1,-.1,.10],[1.98,.55,-.05,.085],[1.9,.85,.0,.09]],{n:6}),'#9a8a70'),[0,1,2,3].map(i=>W(tube([[1.82+i*.055,.9,0,.028],[1.76+i*.09,1.08,.03,.022],[1.76+i*.09,1.16,.12,0]],{n:4}),'#9a8a70')));
  /* mail bags on chains */
  for(const [px,py,Z,q] of [[-2.15,3.5,-2.2,1],[2.2,3.65,-2.6,2]]){const p=at(px,py,Z);add(chain([p[0],p[1]+.9,Z],[p[0],10,Z],.16,'#4a4658'),W(loft([{y:-1,rx:.35,rz:.3},{y:-.7,rx:.62,rz:.5},{y:0,rx:.5,rz:.42},{y:.6,rx:.2,rz:.18},{y:.85,rx:.32,rz:.28}],{n:10,jag:.09,seed:q}),'#4c4248',{at:p,seed:q,jit:.12}),claws([p[0]-.2,p[1]+.1,p[2]+.55],.8,[0,0,.1]));}
  add(mist(-5.8,.7,2.0,'#5a64d8',.28,{seed:4}),mist(-2,.05,.65,'#4a4468',.3,{seed:7}));
  return {root:g};}
