/* The Heavy Blanket: too cold, too dark, stay in bed. A bear that never got up, risen with the whole bed still on its back. */
import {THREE,C,rng,geo,loft,gem,box,ring,rock,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,cracks,hull,poly} from '../bosskit.js';
import {spline,orient,crag,chain,V} from './_big1.js';
import {bag,coat} from './_jf.js';
import {patchwork,pillow,feathers,paw} from './_novdec.js';
export const accent='#e0846a';
const HOT='#ff9a5c',F1='#6a5040',F2='#4d3a30',F3='#86694f',F4='#2c211c',Q=['#7a4f78','#5d6a40','#76584a','#936a86','#584068','#76825e','#8f5148','#a89878'],Q2=['#5d3e62','#4b5638','#5f4a40','#754f5c','#443552','#7d6e58'],WD='#6b4527',WD2='#855a35',IR='#59606c',FE=['#efe6d2','#d8ccb4','#fbf5e6'],BN='#e4d4ae';
export function build(){const root=group(),r=rng(9),add=(...m)=>root.add(...m),B=bag(),sin=Math.sin,cos=Math.cos,PI=Math.PI;
  /* ---- the bed: frame, mattress, broken footboard ---- */
  add(mesh(box(4.3,.55,3.6),'#b7a27c',{at:[0,1.0,-.1],jit:.1}),mesh(box(4.6,.42,3.9),WD,{at:[0,.62,-.1],jit:.13}));
  for(let i=0;i<9;i++)add(mesh(box(.09,.57,3.63),'#7a6f86',{at:[-1.9+i*.475,1.0,-.1]}));
  const post=(x,z,h,t=1)=>{add(mesh(loft([{y:0,rx:.17*t,rz:.17*t},{y:.14,rx:.27*t,rz:.27*t},{y:.3,rx:.15*t,rz:.15*t},{y:.42,rx:.24*t,rz:.24*t},{y:.95,rx:.24*t,rz:.24*t},{y:1.05,rx:.16*t,rz:.16*t},{y:h-.35,rx:.19*t,rz:.19*t},{y:h-.25,rx:.27*t,rz:.27*t},{y:h-.1,rx:.14*t,rz:.14*t}],{n:8,jag:.02}),WD2,{at:[x,0,z],seed:Math.floor(x*9)}),mesh(crag(.25*t,4),WD2,{at:[x,h+.08,z]}));};
  post(-2.35,1.85,1.95);post(2.35,1.85,1.75);post(-2.3,-1.95,1.4);post(2.3,-1.95,1.4);
  add(mesh(box(4.5,.26,.2),WD2,{at:[0,.66,1.88],jit:.14}));for(const [x,h,a] of [[-1.95,.95,.03],[-1.55,.7,-.05],[1.6,.55,.08],[1.98,.95,-.03]])add(mesh(plate([[-.15,0],[.15,0],[.16,h*.85],[.04,h*.7],[-.03,h],[-.15,h*.8]],.1,{bevel:.015}),WD,{at:[x,.7,1.88],rot:[0,0,a],jit:.13}));
  /* ---- the bear under it all ---- */
  const lump=(c,q,s)=>add(mesh(crag(1,s,{jag:.05,cuts:3}),F4,{at:c,scale:q,seed:s})),shade=(p,u,q)=>q<.38?F1:q<.6?F3:q<.88?F2:F4;
  [[[0,2.75,-.25],[1.75,1.75,1.35],0],[[0,3.65,.15],[1.75,1.25,1.2],0]].forEach(([c,q],i)=>lump(c,q,i+2));coat(B,[0,2.8,-.2],[1.72,1.7,1.4],130,(p,u,q)=>u[2]<.35?null:shade(p,u,q),{len:.75,w:.34,seed:3,out:.2,back:.3});coat(B,[0,3.6,.2],[1.6,1.2,1.2],110,(p,u,q)=>u[2]<.3?null:q<.3?'#a9835a':shade(p,u,q),{len:.8,w:.32,seed:4,out:.25,back:.25});
  /* arms: one raised to pull you back in, one hauling itself up on the footboard */
  const arm=(P,s,sd)=>{add(limb(P,F4,{n:8,seed:sd,muscle:.15,jag:.06}));for(let i=0;i<P.length-1;i++)for(let j=0;j<2;j++){const t=.25+j*.5,a=P[i],b=P[i+1],c=[0,1,2,3].map(k=>a[k]+(b[k]-a[k])*t),d=V(b).sub(V(a)).normalize().toArray();coat(B,c,[c[3]*1.12,c[3]*1.12,c[3]*1.12],38,shade,{len:.6,w:.28,seed:sd+i*3+j,out:.25,dir:[d[0]*.6,d[1]*.6-.6,d[2]*.6],back:-.55});}};
  arm([[-1.75,3.75,.35,.72],[-2.6,3.45,1.05,.62],[-2.55,4.75,1.75,.50]],-1,5);arm([[1.75,3.7,.35,.72],[2.5,2.75,1.05,.60],[1.85,2.0,1.95,.48]],1,8);
  add(place(paw(1.12,F2,BN,{seed:3,k:1.15}),[-2.5,4.95,1.85],[.32,.25,.12]));
  add(orient(paw(1.02,F2,BN,{seed:6}),[1.8,1.95,1.95],[-.1,-.35,1],[0,-1,-.35]));
  /* ---- quilts ---- */
  const prof=(T,v)=>{const x=v*(T.length-1),i=Math.min(T.length-2,Math.floor(x)),f=x-i;return [0,1].map(k=>T[i][k]+(T[i+1][k]-T[i][k])*f);};
  const cape=(T,op,o={})=>(u,v)=>{const a=op+(2*PI-2*op)*u,[R,y]=prof(T,v),w=1+(o.w||.05)*sin(a*9+(o.p||0))*v;return [sin(a)*R*w*(o.x||1),y+(o.s||0)*v*cos(a*2),cos(a)*R*.82*w-.25];};
  add(patchwork(cape([[1.6,4.2],[2.15,3.5],[2.4,2.4],[2.62,1.25]],1.62,{w:.07,p:1}),11,6,Q2,{seed:4,h:.13,hem:.18,out:1}));
  add(patchwork(cape([[1.0,5.0],[1.95,4.78],[2.72,4.05],[2.98,3.05]],.70,{w:.05}),13,4,Q,{seed:7,h:.17,hem:.16,sts:2}));
  /* the lap quilt pours over the footboard onto the floor */
  add(patchwork((u,v)=>{const T=[[1.15,2.75],[1.72,2.15],[2.12,1.75],[2.3,1.0],[2.42,.3],[2.85,.06]],[z,y]=prof(T,v),x=(u-.5)*(3.0+.9*v);return [x-.25,y+.05*sin(u*14)*(1-v),z+.20*sin(u*17+1)*v-.35*(2*u-1)**2*(1-v)];},8,7,Q,{sts:2,seed:12,h:.15,hem:.10}));
  /* fringe of stuffing where the hem is torn */
  for(const [x,y,z] of [[-2.05,3.35,.95],[2.2,3.4,.6],[.75,1.55,2.35]])feathers(B,[x,y,z],[0,-.3,1],9,.32,FE,{seed:Math.floor(x*7+20)});
  /* ---- head ---- */
  const h=group(),H=bag();h.add(mesh(crag(1,5,{jag:.05,cuts:3}),F4,{scale:[1.05,.98,.95]}));
  coat(H,[0,0,0],[1.06,1.0,.95],150,(p,u,q)=>u[2]>.62&&Math.abs(u[0])<.62&&u[1]<.7?null:shade(p,u,q),{len:.62,w:.28,seed:21,out:.3,back:-.35});
  /* face */
  h.add(mesh(hull([{z:.35,h:[[0,.78],[.5,.62],[.82,.12],[.7,-.42],[0,-.5]]},{z:.78,h:[[0,.66],[.42,.52],[.68,.08],[.55,-.38],[0,-.42]]},{z:1.0,h:[[0,.4],[.25,.32],[.44,.0],[.4,-.34],[0,-.36]]}],{jag:.03,seed:3}),F1,{seed:3,jit:.13}));
  h.add(mesh(hull([{z:.8,h:[[0,.34],[.24,.24],[.46,-.05],[.44,-.36],[0,-.34]]},{z:1.25,h:[[0,.22],[.2,.15],[.38,-.08],[.38,-.38],[0,-.34]]},{z:1.62,h:[[0,.13],[.17,.08],[.29,-.1],[.27,-.36],[0,-.33]]},{z:1.74,h:[[0,.02],[.1,.0],[.17,-.12],[.14,-.3],[0,-.3]]}],{jag:.02,seed:6}),F3,{seed:6,jit:.12}));
  h.add(mesh(hull([{z:1.45,h:[[0,.27],[.16,.24],[.24,.1],[.14,-.03],[0,-.05]]},{z:1.76,h:[[0,.2],[.17,.18],[.25,.07],[.12,-.06],[0,-.1]]},{z:1.86,h:[[0,.12],[.09,.11],[.13,.05],[.07,-.02],[0,-.04]]}],{seed:2}),'#1c1413',{jit:.08}));
  /* jaw wide open: a yawn that became a roar */
  const J=group(mesh(hull([{z:.0,h:[[0,.05],[.5,.08],[.58,-.15],[.35,-.36],[0,-.4]]},{z:.75,h:[[0,.0],[.36,.06],[.4,-.12],[.24,-.28],[0,-.3]]},{z:1.3,h:[[0,.05],[.2,.1],[.23,-.05],[.13,-.2],[0,-.22]]}],{seed:4}),F2,{seed:4}),mesh(poly([[-.33,.0],[.33,.0],[.19,1.2],[-.19,1.2]]),'#5a1a1c',{at:[0,.09,.05],rot:[1.57,0,0]}),mesh(tube([[0,.1,.1,.18],[0,.24,.6,.19],[0,.2,1.0,.12],[0,.1,1.25,.0]],{n:6,flat:.45}),'#b0504a'));
  h.add(mesh(crag(.42,3),'#2a0d10',{at:[0,-.5,.62],scale:[1,1,.8]}),mesh(gem(.2,1),HOT,{kind:'glow',at:[0,-.55,.85]}));
  h.add(fangs([0,-.33,1.36],.5,4,.17,{bow:.26,seed:3}));
  for(const s of [-1,1]){h.add(horn([s*.27,-.3,1.45],[s*.05,-1,.08],.52,.1,BN,{curl:[0,0,-.18],rings:4}));for(let i=0;i<4;i++)h.add(horn([s*(.36+.02*i),-.34,1.18-i*.16],[0,-1,0],.2,.07,BN,{rings:2}));J.add(horn([s*.17,.08,1.18],[s*.12,1,.12],.42,.085,BN,{curl:[0,0,-.2],rings:4}));for(let i=0;i<4;i++)J.add(horn([s*(.24+.04*i),.06,.95-i*.17],[0,1,0],.17,.06,BN,{rings:2}));
    /* burning eyes under lids too heavy to lift */
    h.add(glare([s*.38,.2,1.0],.60,s,HOT,{h:.46,tilt:.42,rot:[-.08,s*.42,0]}));
    h.add(place(group(mesh(hull([{z:-.42,h:[[0,.16],[.13,.08],[.15,-.12],[0,-.12]]},{z:0,h:[[0,.24],[.2,.12],[.2,-.13],[0,-.11]]},{z:.42,h:[[0,.16],[.12,.08],[.1,-.13],[0,-.12]]}],{seed:5,jag:.06}),F2,{rot:[s*.12,1.57-s*.42,0]})),[s*.41,.48,.98],[0,0,s*.27]));
    /* bags under the eyes */
    h.add(mesh(tube([[s*.13,-.02,1.05,.03],[s*.38,-.09,1.06,.085],[s*.68,.06,.84,.03]],{n:5}),'#4a2f33'));
    /* ears */
    h.add(place(group(mesh(loft([{y:-.14,rx:.36,rz:.36},{y:.08,rx:.4,rz:.4},{y:.14,rx:.3,rz:.3}],{n:8,jag:.06}),F2,{rot:[1.57,0,0]}),mesh(poly(Array.from({length:7},(_,i)=>[cos(i*.9)*.24,sin(i*.9)*.24])),'#a5665a',{at:[0,0,.16]})),[s*.82,.84,.1],[-.1,s*.35,-s*.35]));for(let i=0;i<6;i++)H.leaf([s*(.62+.1*i),1.05-.12*Math.abs(i-2),.12],[s*(i-1.5)*.3,1,.1],.34,.2,[0,.1,1],i%2?F1:F3);}
  h.add(place(J,[0,-.42,.32],[.62,0,0]),H.out());
  /* the last corner of the quilt stands up round the head like a cowl */
  h.add(patchwork((u,v)=>{const a=(u-.5)*4.5,q=1.02+.80*v+.07*sin(u*22)*v;return [sin(a)*q*1.06,cos(a)*q-.02,-.1-.75*v+.35*v*v];},10,3,Q,{sts:2,seed:31,h:.14,out:-1,hem:.1}));
  add(place(h,[.1,4.95,1.05],[.10,.05,.06],1.22));
  /* ---- pillows as pauldrons, burst ---- */
  for(const s of [-1,1]){add(place(pillow(1.75,1.15,.85,'#d9ceb8',s<0?'#8c7196':'#7f8a66',{seed:s+3}),[s*2.28,4.98,.3],[-.45,s*.35,-s*.45],1.05));feathers(B,[s*2.5,5.3,.6],[s*.6,.9,.5],22,.5,FE,{seed:s+9,spread:.7});}
  /* ---- headboard and bedposts strapped to the back, like horns ---- */
  const hb=group(),bar=(P,t,c=IR)=>hb.add(mesh(tube(P.map(p=>[...p,t]),{n:6}),c,{kind:'metal',jit:.14}));
  for(const s of [-1,1]){const P=spline([[s*1.35,-1,0,.22],[s*1.75,1.7,0,.21],[s*2.0,3.2,.15,.19],[s*2.35,4.3,.45,.15]],14).map((p,i)=>[p[0],p[1],p[2],p[3]*(i%4===2?1.35:i%4===3?.85:1)]);hb.add(mesh(tube(P,{n:8,jag:.04}),WD2,{jit:.14}),horn([s*2.33,4.2,.42],[s*.35,1,.35],1.35,.2,'#4b3020',{curl:[-s*.35,.1,.1],rings:6,ridge:.2}),mesh(ring(.2,.06,{n:8,m:4}),C.brass,{kind:'metal',at:[s*2.33,4.22,.42],rot:[1.3,0,0]}));}
  bar(Array.from({length:9},(_,i)=>{const u=i/8*2-1;return [u*1.95,3.0+.95*(1-u*u),.1];}),.10);bar([[-1.6,1.4,0],[1.6,1.4,0]],.08);bar([[-1.85,2.7,0],[1.85,2.7,0]],.07);
  for(let i=0;i<7;i++){const x=-1.35+i*.45,y=3.0+.95*(1-(x/1.95)**2);if(i===4){bar([[x,1.4,0],[x+.06,2.3,.05],[x+.35,2.75,.35]],.06);continue;}bar([[x,1.4,0],[x,y,.05]],.06);hb.add(horn([x,y+.02,.08],[x*.2,1,0],.6+.2*(3-Math.abs(i-3)),.13,IR,{kind:'metal',rings:3,curl:[0,.1,0]}));if(i%2)hb.add(mesh(gem(.14,1.2),C.brass,{kind:'metal',at:[x,2.7,.05]}));}
  add(place(hb,[0,3.45,-1.4],[-.04,0,0],[1.12,1.05,1]));
  /* straps over the chest that hold it */
  for(const s of [-1,1]){const P=spline([[s*1.3,4.6,.75,0],[s*.75,3.75,1.45,0],[-s*.35,3.0,1.55,0],[-s*1.2,2.3,1.2,0]],9);add(mesh(tube(P.map(p=>[p[0],p[1],p[2]+.08,.12]),{n:5,flat:.45}),s>0?'#6a4128':'#7d4f30',{jit:.12}));}add(mesh(ring(.26,.07,{n:4,m:4}),C.brass,{kind:'metal',at:[.18,3.35,1.72],rot:[-.2,0,.78]}));
  /* ember light in the torn seams, breath and feathers in the air */
  add(cracks([[[-.6,2.55,1.5],[-.45,2.3,1.68],[-.62,2.1,1.78]],[[.75,3.85,1.35],[.6,3.6,1.5],[.78,3.4,1.5]]],HOT,.04));
  for(let i=0;i<16;i++){const a=r()*6.28,q=1.6+r()*1.1;B.leaf([cos(a)*q,3.2+r()*4.2,sin(a)*q*.5+.4],[r()-.5,r()-.5,r()-.5],.34,.13,[r()-.5,r()-.5,1],FE[i%3],{lift:.15,bend:.2,root:.2});}
  for(let i=0;i<9;i++)B.leaf([-2.4+r()*4.8,.05,2.2+r()*.7],[r()-.5,.05,r()-.5],.38,.15,[0,1,.3],FE[i%3],{lift:.15,bend:.2,root:.2});
  add(B.out());add(motes(14,1.6,2.6,1.2,6.8,HOT,{size:.045}));
  return {root,az:.26,el:-.05,exposure:1.2};}
