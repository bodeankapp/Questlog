/* The Shop: a small market stall with a striped roof, faceted and hand painted like the chests (kit.js). Few and wide stripes, big goods: it is shown at 58 px.
   build() -> root, faces +z, stands on y 0. Rendered by dev/stall.mjs to icons3d/shop.webp */
import {THREE,geo,box,gem,mesh,group,loft,ring,tube,plate} from './bosskit.js';
const RED='#c02f33',CREAM='#ead2a4',WOOD=['#8a5a36','#77492a','#9a6a42'],GOLD='#e0a01e';
/* one stripe of the roof: from the ridge at the back down to the front, with a rounded flap hanging over the edge */
function stripe(i,n,w){const x0=-w+2*w*i/n,x1=-w+2*w*(i+1)/n,f=1.06,a0=x0*f,a1=x1*f,col=i%2?CREAM:RED,v=[],t=(a,b,c)=>v.push(...a,...b,...c),q=(a,b,c,d)=>{t(a,b,c);t(a,c,d);};
  const B=[[x0,2.98,-.72],[x1,2.98,-.72]],M=[[x0*1.02,2.8,.1],[x1*1.02,2.8,.1]],F=[[a0,2.4,.98],[a1,2.4,.98]];q(B[0],M[0],M[1],B[1]);q(M[0],F[0],F[1],M[1]);
  const g=group(mesh(geo(v),col,{seed:i+3,jit:.06,grad:.08})),h=.36,k=6,m=(a0+a1)/2,r=(a1-a0)/2,p=[[a0,0],[a0,-h*.45]];for(let j=1;j<k;j++){const u=j/k*Math.PI;p.push([m-Math.cos(u)*r,-h*.45-Math.sin(u)*h*.62]);}p.push([a1,-h*.45],[a1,0]);
  g.add(mesh(plate(p.reverse(),.09,{bevel:.015}),col,{seed:i+20,jit:.05,grad:.16,at:[0,2.42,.97],rot:[-.06,0,0]}));return g;}
const coin=(x,y,z,s,r=.17)=>mesh(loft([{y:-.035,rx:r,rz:r},{y:.035,rx:r,rz:r}],{n:9}),s%2?'#f2bd3a':GOLD,{kind:'metal',seed:s,at:[x,y,z],rot:[(s%3-1)*.07,s,(s%2)*.08]});
export function build(){const root=group(),add=(...o)=>o.forEach(x=>root.add(x)),W=1.25;
  /* counter */
  for(let i=0;i<5;i++)add(mesh(box(W*2/5-.03,.84,.12,{y:.43}),WOOD[i%3],{seed:i+2,jit:.1,at:[-W+(i+.5)*W*2/5,0,.62]}));[1,-1].forEach(s=>add(mesh(box(.12,.84,1.1,{y:.43}),WOOD[1],{seed:s+8,at:[s*(W-.04),0,.1]})));
  add(mesh(box(W*2+.02,.14,.1,{y:.16}),'#5d3820',{at:[0,0,.7]}),mesh(box(W*2+.34,.17,1.42,{y:.91}),'#b07c4c',{seed:5,jit:.08,at:[0,0,.18]}));
  add(mesh(box(W*2,1.8,.08,{y:1.8}),'#4a2d1c',{at:[0,0,-.66],grad:.3})); /* dark back wall, so the goods stand out */
  [1,-1].forEach(s=>{add(mesh(box(.16,2.36,.16,{y:1.18}),'#6d4227',{seed:s+4,at:[s*(W+.03),0,.72]}),mesh(box(.16,2.8,.16,{y:1.4}),'#5d3820',{seed:s+6,at:[s*(W+.03),0,-.66]}));});
  const n=5;for(let i=0;i<n;i++)add(stripe(i,n,W+.18));add(mesh(tube([[-W-.24,3,-.72,.07],[W+.24,3,-.72,.07]],{n:6}),GOLD,{kind:'metal'}));
  /* goods: a potion, a gem and gold */
  const T=1.0;add(mesh(loft([{y:0,rx:.17,rz:.17},{y:.1,rx:.29,rz:.29},{y:.27,rx:.31,rz:.31},{y:.42,rx:.2,rz:.2},{y:.5,rx:.1,rz:.1}],{n:9}),'#ff4d5e',{kind:'glow',at:[-.76,T,.5]}),mesh(loft([{y:0,rx:.1,rz:.1},{y:.14,rx:.1,rz:.1}],{n:8}),'#dfe9f2',{at:[-.76,T+.48,.5]}),mesh(loft([{y:0,rx:.11,rz:.11},{y:.12,rx:.13,rz:.13}],{n:7}),'#a5774a',{at:[-.76,T+.6,.5]}),mesh(ring(.13,.035,{n:8}),GOLD,{kind:'metal',at:[-.76,T+.5,.5],rot:[Math.PI/2,0,0]}));
  add(mesh(gem(.31,1.42),'#a86bff',{kind:'glow',at:[-.03,T+.47,.42],rot:[0,.5,0]}),mesh(loft([{y:0,rx:.26,rz:.22},{y:.08,rx:.2,rz:.17}],{n:7}),GOLD,{kind:'metal',at:[-.03,T,.42]}));
  [[.6,.035,.6],[.92,.035,.52],[.76,.035,.3],[.62,.11,.52],[.88,.11,.44],[.75,.185,.48],[.73,.26,.49]].forEach((c,i)=>add(coin(c[0],T+c[1],c[2],i+1)));
  return root;}
