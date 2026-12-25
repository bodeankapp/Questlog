/* Stage Fright: a bat whose wings are the curtains of a dead theatre. In his open ribs sits the audience, and it does not blink. */
import {THREE,C,rng,geo,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,hull,poly} from '../bosskit.js';
import {spline,orient,crag,V} from './_big1.js';
import {bag,coat} from './_jf.js';
export const accent='#ff9a3d';
const CU=['#a5242f','#7a1826','#c43a3c','#5a1020'],GO='#d9a548',GO2='#a3742c',FU='#4a4150',FU2='#352e3c',FU3='#665a68',SK='#6b4a4e',SK2='#8c6260',BO='#e6d8b6',MA='#efe8da',WO='#6d4a34',WO2='#533626';
const mixv=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t);
/* tassel hanging from p */
const tassel=(p,s)=>{const g=group(mesh(gem(.10*s,1),GO,{kind:'metal'}),mesh(loft([{y:-.42*s,rx:.13*s,rz:.13*s},{y:-.16*s,rx:.09*s,rz:.09*s},{y:-.08*s,rx:.05*s,rz:.05*s}],{n:7,jag:.08,seed:3}),GO2),mesh(ring(.075*s,.026*s,{n:7,m:3}),GO,{kind:'metal',at:[0,-.14*s,0],rot:[1.57,0,0]}));g.position.set(...p);return g;};
const rope=(P,t,n)=>{const g=group(),q=spline(P.map(p=>[...p,t]),n);g.add(mesh(tube(q,{n:5,jag:.10,seed:2}),GO,{jit:.2,kind:'metal'}));return g;};
/* curtain cloth between two rays from the wrist: pleats fan out, hem hangs in a bow with a gold fringe */
function drape(B,a0,a1,b0,b1,o){const {pl=6,ny=6,seed=1,hang=.12,holes=[],deep=.13,fringe=true}=o,r=rng(seed),nx=pl*2,P=[];for(let j=0;j<=ny;j++){P[j]=[];for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,T=mixv(a0,b0,u),E=mixv(a1,b1,u),bow=1-hang*Math.sin(u*Math.PI)*v,p=mixv(T,E,v*bow);p[2]+=(i%2?1:-1)*deep*(.25+.75*v)+.22*Math.sin(u*3.14)*Math.sin(v*2.6);if(j===ny&&i%2)p[1]-=.06;p[0]+=(r()-.5)*.03;P[j][i]=p;}}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(holes.some(h=>h[0]===i&&h[1]===j))continue;const c=i%2?CU[j===ny-1?1:0]:CU[j===ny-1?3:1],k=(i+j*3)%7===0&&i%2?CU[2]:c,h2=holes.some(h=>h[0]===i&&h[1]===j+1),A=P[j][i],Q=P[j][i+1],D=P[j+1][i+1],E=P[j+1][i];if(h2){const m=mixv(E,D,.4);m[1]+=.12;B.tri(k,A,E,m,A,m,Q,Q,m,D);}else B.tri(k,A,E,D,A,D,Q);}
  if(fringe)for(let i=0;i<nx;i++){if(holes.some(h=>h[0]===i&&h[1]===ny-1))continue;const a=P[ny][i],b=P[ny][i+1],up=mixv(a,P[ny-1][i],.10),uq=mixv(b,P[ny-1][i+1],.10),z=.03,Z=p=>[p[0],p[1],p[2]+z];B.tri(GO,Z(up),Z(a),Z(b),Z(up),Z(b),Z(uq));for(const [e,f] of [[0,.5],[.5,1]]){const s=mixv(a,b,e),t=mixv(a,b,f),m=mixv(s,t,.5);m[1]-=.16+.07*r();B.tri(i%2?GO:GO2,Z(s),m,Z(t));}}
  return P;}
/* the white mask */
function mask(){const g=group(),mz=(x,y)=>.42-1.15*x*x-.55*y*y+.14*Math.exp(-(x*x/.012+(y+.02)*(y+.02)/.05)),pt=(x,y,o=0)=>[x,y,mz(x,y)+o],edge=a=>{const c=Math.cos(a),q=Math.sin(a);return [c*(q<0?.46*(1-.45*q*q):.46),q>0?q*.50:q*.62];},v=[],w=[],N=20,R=6;
  for(let j=0;j<R;j++)for(let i=0;i<N;i++){if(j>3&&(i===3||i===4||(i===5&&j===5)))continue;const q=(i,j)=>{const [x,y]=edge(i/N*6.283);return pt(x*j/R,y*j/R);};v.push(...q(i,j),...q(i+1,j),...q(i+1,j+1),...q(i,j),...q(i+1,j+1),...q(i,j+1));if(j===R-1){const a=q(i,R),b=q(i+1,R),c=[b[0],b[1],b[2]-.10],d=[a[0],a[1],a[2]-.10];w.push(...a,...b,...c,...a,...c,...d);}}
  g.add(mesh(geo(v),MA,{jit:.04,grad:.1}),mesh(geo(w),'#a99a86'));const fan=(e,o,c)=>{const cx=e.reduce((s,p)=>s+p[0]/e.length,0),cy=e.reduce((s,p)=>s+p[1]/e.length,0),q=[];e.forEach((p,i)=>{const n=e[(i+1)%e.length];q.push(...pt(cx,cy,o),...pt(p[0],p[1],o),...pt(n[0],n[1],o));});g.add(mesh(geo(q),c,{jit:.03,grad:0}));};
  for(const s of [-1,1]){fan([[.07,.06],[.12,.16],[.24,.15],[.34,.04],[.24,.0],[.13,.0]].map(p=>[p[0]*s,p[1]]),.02,'#17101a');fan([[.17,-.02],[.22,-.02],[.20,-.26]].map(p=>[p[0]*s,p[1]]),.02,'#8d2a30');fan([[.06,.24],[.2,.33],[.34,.25],[.2,.28]].map(p=>[p[0]*s,p[1]]),.02,'#7a6a5c');}
  fan([[-.20,-.42],[-.12,-.31],[0,-.27],[.12,-.31],[.20,-.42],[.1,-.36],[0,-.34],[-.1,-.36]],.02,'#17101a');
  const seam=(l,t)=>g.add(mesh(tube(l.map((p,i)=>[...pt(p[0],p[1],.012),i===l.length-1?0:t]),{n:3}),'#2a1c22',{jit:0,grad:0}));seam([[.18,.4],[.08,.3],[.11,.2],[.02,.1],[.05,.02]],.014);seam([[.02,.1],[-.1,.05],[-.14,-.1]],.010);seam([[-.34,-.1],[-.22,-.2],[-.26,-.32]],.010);return g;}
export function build(){const root=group(),add=(...m)=>root.add(...m),B=bag(),r=rng(5),A=accent;
  /* ---- the stage: splintered boards and footlights ---- */
  const Y=.42;for(let i=0;i<13;i++){const x=-2.2+i*.366,l=1.9+.5*r()-Math.abs(x)*.22,z=.25+(r()-.5)*.2;if(i===9)continue;const q=[[-.17,-l],[.17,-l*(.9+.1*r())],[.17,l*(.8+.15*r())],[.05,l*.84],[-.03,l],[-.17,l*.88]],b=mesh(plate(q,.12),i%3?WO:WO2,{seed:i,jit:.14});add(place(group(b),[x,Y-.06-(i%4===2?.03:0),z],[-1.5708+(r()-.5)*.03,(r()-.5)*.03,0]));for(const e of [-1,1])add(mesh(gem(.03,.6),C.iron,{at:[x+.07,Y+.01,z+e*l*.55]}));}
  for(const z of [-.7,1.25])add(mesh(box(4.0,.2,.2),WO2,{at:[0,Y-.2,z],seed:z*9}));for(const x of [-1.7,0,1.7])for(const z of [-.7,1.25])add(mesh(box(.2,.32,.2),WO2,{at:[x,.16,z],seed:x*3+z}));
  for(let i=0;i<5;i++){const u=(i-2)/2,x=u*1.7,z=2.12-.32*u*u,ry=u*.3;if(i===3){/* one light has gone out */}const on=i!==3;add(place(group(mesh(loft([{y:0,rx:.2,rz:.16},{y:.08,rx:.22,rz:.18}],{n:8}),GO2,{kind:'metal'}),mesh(geo([0,1,2,3,4,5].flatMap(k=>{const a=k/6*3.1416,b=(k+1)/6*3.1416,P=(a,q,z)=>[Math.cos(a)*q,.06+Math.sin(a)*q*1.1,z];return [...P(a,.10,.02),...P(b,.10,.02),...P(b,.28,.20),...P(a,.10,.02),...P(b,.28,.20),...P(a,.28,.20)];})),GO,{kind:'metal',at:[0,.02,-.02]}),mesh(gem(.095,1.1),on?'#ffd27a':'#4a3a3a',{kind:on?'glow':'matte',at:[0,.17,-.03]})),[x,Y,z],[0,ry,0]));}
  /* ---- wings ---- */
  for(const s of [-1,1]){const X=(x,y,z)=>[x*s,y,z],SH=X(.85,5.05,-.25),EL=X(1.55,5.95,-.6),W=X(2.05,7.45,-.35),F=[X(3.05,6.15,-.3),X(3.1,4.1,-.1),X(2.55,2.05,.05),X(1.35,1.15,-.25),X(.75,2.6,-.5)],w0=(i,t)=>mixv(W,F[i],t);
    drape(B,w0(0,.06),F[0],w0(1,.06),F[1],{pl:4,seed:2,hang:.20,holes:s>0?[[4,4],[3,2]]:[[5,3]]});drape(B,w0(1,.06),F[1],w0(2,.06),F[2],{pl:5,seed:3,hang:.16,holes:s>0?[[2,3]]:[[6,4],[6,5],[7,5]]});drape(B,w0(2,.06),F[2],w0(3,.06),F[3],{pl:5,seed:4,hang:.10,holes:s>0?[[5,4],[5,5],[4,5]]:[[3,2]]});drape(B,w0(3,.06),F[3],EL,F[4],{pl:4,seed:5,hang:.10});
    /* the arm and four finger rods, gilded like curtain rails */
    add(limb([[...SH,.36],[...EL,.24],[...W,.17]],FU,{seed:4,n:7}));coat(B,SH,[.45,.45,.45],50,(p,u,q)=>q<.5?FU:q<.8?FU3:FU2,{len:.5,w:.26,seed:6});coat(B,mixv(EL,W,.3),[.27,.5,.27],30,(p,u,q)=>q<.6?FU:FU3,{len:.4,w:.2,seed:8});
    F.slice(0,4).forEach((e,i)=>{const m=mixv(W,e,.5);m[2]+=.24;m[0]+=s*(i<2?.22:.12);const P=spline([[...W,.13],[...m,.085],[e[0],e[1],e[2]+.14,.06]],7);add(mesh(tube(P,{n:6,jag:.05}),GO2,{kind:'metal',seed:i}));[2,4].forEach(k=>add(orient(mesh(rock(.15-.015*k,3,.05),GO,{kind:'metal'}),P[k].slice(0,3),[0,1,0])));add(horn([e[0],e[1],e[2]+.14],V(e).sub(V(m)).toArray(),.55,.085,BO,{rings:3,curl:[0,-.2,0]}));if(i<3)add(tassel([e[0]-s*.05,e[1]-.02,e[2]+.24],.9));});
    /* pelmet: swags along the top of the wing, with rope and tassels */
    const tops=[mixv(SH,EL,.7),mixv(EL,W,.55),W];/* thumb claws */
    add(mesh(crag(.27,3),FU2,{at:W}),horn(W,[s*.15,1,.25],1.15,.16,BO,{curl:[-s*.35,-.1,.3]}),horn(W,[-s*.7,.65,.4],.7,.11,BO,{curl:[0,-.4,.2],rings:4}),mesh(ring(.25,.06,{n:9,m:4}),GO,{kind:'metal',at:[W[0],W[1]-.22,W[2]],rot:[1.35,0,s*.2]}));
    add(rope([[W[0],W[1]-.3,W[2]+.28],[s*1.6,5.8,.12],[s*1.15,5.0,.35]],.055,10),tassel([s*1.18,4.98,.42],1.35));add(rope([[W[0]+s*.12,W[1]-.25,W[2]+.25],[s*2.55,6.35,.25],[s*2.95,5.9,.1]],.045,8),tassel([s*2.55,6.32,.32],1.15));}
  /* ---- body: hunched, ribs open like a proscenium ---- */
  add(mesh(hull([{z:-.85,y:4.3,h:[[0,.75],[.6,.5],[.7,-.3],[0,-.9]]},{z:-.25,y:4.1,h:[[0,1.25],[1.0,.8],[1.05,-.6],[.6,-1.45],[0,-1.6]]},{z:.45,y:3.9,h:[[0,1.2],[.85,.8],[.95,-.5],[.55,-1.35],[0,-1.5]]}],{jag:.04,seed:3}),FU2,{seed:3}));
  const fur=(p,u,q)=>q<.45?FU:q<.75?FU2:FU3;coat(B,[0,4.45,-.15],[1.12,1.0,.85],150,(p,u,q)=>Math.abs(u[0])<.72&&u[2]>.35&&u[1]<.55?null:fur(p,u,q),{len:.62,w:.32,seed:2});coat(B,[0,3.0,.0],[.88,.95,.75],100,(p,u,q)=>Math.abs(u[0])<.6&&u[2]>.5&&u[1]>-.05?null:fur(p,u,q),{len:.6,w:.3,seed:3});
  /* the box with the audience */
  const cv=(x,y,z)=>[x,3.72+y,.50+z],O=[];for(let i=0;i<=16;i++){const a=i/16*6.283+1.571,c=Math.cos(a),q=Math.sin(a);O.push([c*(.74+.05*(q<0)),q>0?q*.80:q*1.02]);}
  add(mesh(poly(O.slice(0,16)),'#150b10',{at:[0,3.72,.50],jit:.03,grad:0}));{const v=[];for(let i=0;i<16;i++){const a=O[i],b=O[i+1];v.push(...cv(a[0]*1.12,a[1]*1.1,.36),...cv(b[0]*1.12,b[1]*1.1,.36),...cv(b[0],b[1],0),...cv(a[0]*1.12,a[1]*1.1,.36),...cv(b[0],b[1],0),...cv(a[0],a[1],0));}add(mesh(geo(v),'#5a1a22',{jit:.2}));}
  add(mesh(tube(O.map(p=>[...cv(p[0]*1.13,p[1]*1.11,.38),.085]),{n:6,jag:.08}),GO,{kind:'metal',jit:.14}));
  /* eyes in rows, the back rows smaller */
  const sit=[[.52,5,.115],[.27,6,.13],[-.0,6,.145],[-.30,6,.155],[-.62,4,.165]];sit.forEach(([y,n,w],j)=>{for(let i=0;i<n;i++){const u=(i-(n-1)/2),x=u*(1.28/6.2)+(j%2?.03:0),z=.06+j*.055,e=[[-.5,0],[-.15,.3],[.25,.26],[.5,-.02],[.15,-.26],[-.25,-.22]].map(p=>[p[0]*w*1.18*(u<0?-1:1),p[1]*w*1.5]),c=(i*3+j)%5===0?'#ffd88a':'#ffb04a';add(place(group(mesh(poly(e.map(p=>[p[0]*1.35,p[1]*1.6]),-.01),'#3a1a16',{jit:0}),mesh(poly(e),c,{kind:'glow'}),mesh(poly([[0,.28*w],[.09*w,0],[0,-.28*w],[-.09*w,0]],.012),'#1a0808',{jit:0,grad:0})),cv(x,y+.03*Math.sin(i*2.1+j),z),[0,0,(u<0?-1:1)*-.22]));}});
  /* ribs reach over the opening like fingers */
  for(const s of [-1,1])for(let i=0;i<5;i++){const y=.62-i*.36,x0=.98-.05*Math.abs(i-2);add(mesh(tube(spline([[s*(x0+.12),3.72+y+.1,.45,.10],[s*x0,3.72+y+.03,.98,.10],[s*(.60-.02*i),3.72+y-.10,1.12,.065],[s*.44,3.72+y-.2,1.06,.0]],7),{n:5,jag:.05,seed:i}),BO,{seed:i,grad:.1}));}
  /* swag of curtain over the arch */
  for(let i=0;i<4;i++){const x0=-.86+i*.43,x1=x0+.43,y=4.62-.13*Math.pow(i-1.5,2)*.55,z=1.0;for(let k=0;k<3;k++){const l=.12+k*.12,m=(x0+x1)/2;B.tri(CU[k===1?0:k===0?2:1],[x0,y+.12-k*.05,z+.02*k],[m,y-l,z+.13],[m,y+.14-k*.10,z+.12],[m,y+.14-k*.10,z+.12],[m,y-l,z+.13],[x1,y+.12-k*.05,z+.02*k]);}add(tassel([x0,y+.1,z+.08],.62));if(i===3)add(tassel([x1,y+.1,z+.08],.62));}
  /* ---- legs: crouched, claws in the boards ---- */
  for(const s of [-1,1]){const f=s<0?.35:.0;add(limb([[s*.55,2.75,.1,.52],[s*1.05,1.95,.62+f,.42],[s*.92,1.05,.1+f,.24],[s*.98,Y+.16,.42+f,.19]],FU2,{seed:7,n:7}));coat(B,[s*.86,2.25,.4+f*.6],[.48,.62,.52],60,fur,{len:.5,w:.26,seed:11+s});coat(B,[s*.95,1.2,.2+f],[.26,.42,.28],26,fur,{len:.36,w:.18,seed:13+s});
    for(let i=0;i<4;i++){const a=i===3?2.9:(i-1)*.5+s*.15,x=Math.sin(a),z=Math.cos(a),l=i===3?.3:.5,E=[s*.98,Y+.16,.42+f];const e=[E[0]+x*l,Y+.12,E[2]+z*l];add(mesh(tube([[...E,.15],[E[0]+x*l*.5,Y+.24,E[2]+z*l*.5,.13],[...e,.10]],{n:5}),SK,{seed:i}),horn(e,[x,.12,z],.46,.10,BO,{rings:3,curl:[0,-.5,0]}));}}
  /* ---- arms: long, one hand flat on the boards, one reaching for you ---- */
  const hand=(at,dir,s,face,q)=>{const g=group(mesh(crag(.27,3),SK,{at:[0,.16,0],scale:[1.1,1,.7]}));for(let i=0;i<4;i++){const u=(i-1.5)/1.5;g.add(mesh(tube([[u*.2,.26,0,.10],[u*.40,.68-.07*Math.abs(u),.16,.085],[u*.42,1.0-.1*Math.abs(u),.02+.4*q,.06]],{n:5}),SK2,{seed:i}),horn([u*.42,.98-.1*Math.abs(u),.02+.4*q],[u*.15,.7,.5+q*.5],.72,.075,BO,{rings:4,curl:[0,-.45,.1]}));}g.add(mesh(tube([[-s*.18,.1,0,.10],[-s*.42,.3,.2,.08]],{n:5}),SK2),horn([-s*.42,.3,.2],[-s*.4,.6,.7],.5,.07,BO,{rings:3}));return orient(g,at,dir,face);};
  const arm=(s,P,sd)=>{add(limb(P,FU,{seed:sd,n:7}));for(let i=0;i<2;i++){const c=mixv(P[i],P[i+1],.45);coat(B,c,[.32,.5,.32],34,fur,{len:.44,w:.2,seed:sd+i,back:-.9});}add(mesh(ring(P[2][3]*1.35,.055,{n:8,m:4}),GO,{kind:'metal',at:P[2].slice(0,3),rot:[1.2,0,0]}));};
  arm(1,[[1.0,4.75,.3,.36],[1.75,3.5,.75,.25],[1.72,2.35,1.55,.15]],21);add(hand([1.72,2.35,1.58],[.02,-.72,.7],1,[0,.7,.7],.4));arm(-1,[[-1.0,4.75,.3,.36],[-1.78,3.55,.8,.25],[-1.55,3.75,1.75,.15]],25);add(hand([-1.55,3.75,1.78],[-.05,.9,.45],-1,[.15,-.3,1],.5));
  /* ---- head ---- */
  const h=group(),H=bag();h.add(mesh(hull([{z:-.55,h:[[0,.35],[.36,.22],[.40,-.1],[0,-.4]]},{z:-.05,h:[[0,.52],[.52,.34],[.60,-.05],[.36,-.42],[0,-.45]]},{z:.35,h:[[0,.38],[.38,.28],[.48,-.05],[.30,-.32],[0,-.34]]},{z:.62,h:[[0,.12],[.17,.08],[.26,-.10],[.2,-.27],[0,-.28]]}],{jag:.03,seed:3}),FU2,{seed:3}));
  coat(H,[0,0,-.1],[.58,.52,.52],90,(p,u,q)=>u[2]>.42?null:fur(p,u,q),{len:.5,w:.22,seed:4,dir:[0,-.4,-1],back:-1});
  /* snout with a torn nose leaf */
  h.add(mesh(hull([{z:.45,h:[[0,.12],[.22,.06],[.28,-.12],[.2,-.27],[0,-.28]]},{z:.82,h:[[0,.02],[.16,.02],[.22,-.12],[.15,-.22],[0,-.2]]}],{}),SK2,{seed:2}),mesh(plate([[-.13,-.1],[0,-.16],[.13,-.1],[.16,.05],[.07,.1],[.0,.42],[-.07,.1],[-.16,.05]],.06,{bevel:.015}),SK,{at:[0,.02,.82],rot:[-.35,0,0]}));for(const s of [-1,1])h.add(mesh(gem(.045,.8),'#1a0c10',{at:[s*.065,-.03,.88]}));
  /* open jaw with throat light */
  const J=group(mesh(hull([{z:-.05,h:[[0,.0],[.36,.05],[.38,-.12],[.2,-.22],[0,-.22]]},{z:.45,h:[[0,-.02],[.24,.03],[.27,-.08],[.16,-.17],[0,-.17]]},{z:.72,h:[[0,.0],[.12,.03],[.14,-.05],[.08,-.11],[0,-.11]]}],{}),FU2),mesh(poly([[-.24,.0],[.24,.0],[.12,.62],[-.12,.62]]),'#7a1c1c',{at:[0,.055,.02],rot:[1.57,0,0]}),mesh(gem(.17,.35),A,{kind:'glow',at:[0,.09,.05],scale:[1,1,1.2]}));J.add(fangs([0,.0,.62],.30,4,.17,{dir:1,bow:.08}));for(const s of [-1,1]){J.add(horn([s*.20,.0,.52],[s*.1,1,.2],.36,.06,BO,{rings:3}));for(let i=0;i<3;i++)J.add(horn([s*(.27+.02*i),.0,.36-i*.13],[s*.1,1,.1],.15,.04,BO,{rings:2}));}
  h.add(place(J,[0,-.36,.12],[.52,0,0]),mesh(poly([[-.3,-.3],[.3,-.3],[.26,.05],[-.26,.05]]),'#2a0c10',{at:[0,-.42,.28],jit:.02}));h.add(fangs([0,-.22,.74],.30,4,.13,{dir:-1,bow:.08}));
  for(const s of [-1,1]){h.add(horn([s*.19,-.2,.72],[s*.05,-1,.12],.50,.075,BO,{rings:4,curl:[0,0,-.15]}));for(let i=0;i<3;i++)h.add(horn([s*(.27+.035*i),-.2,.55-i*.15],[s*.1,-1,.1],.2-i*.03,.045,BO,{rings:2}));
    h.add(glare([s*.27,.10,.53],.44,s,A,{h:.46,tilt:.42,socket:'#160a0c',rot:[-.12,s*.52,0]}));
    /* heavy brow, cheek ruff */
    h.add(mesh(tube([[s*.05,.10,.70,.05],[s*.22,.27,.60,.095],[s*.48,.42,.30,.08],[s*.66,.52,.05,.0]],{n:5,jag:.08}),FU3));for(let i=0;i<5;i++)h.add(aim(mesh(spike(.26,.62-i*.05,{d:.35}),i%2?FU3:FU,{seed:i}),[s*(.50-i*.03),-.02-i*.1,.1-i*.05],[s*1,-.15-i*.25,-.15]));
    /* ears: huge, ribbed, torn, a gold ring in each */
    const e=(x,y,z)=>[s*x,y,z],o=[e(.22,.36,.0),e(.58,.22,-.02),e(.98,.85,-.18),e(1.05,1.65,-.3),e(.62,1.25,-.24),e(.34,.9,-.14)],c=e(.55,.62,-.22),v=[],w=[];o.forEach((p,i)=>{const n=o[(i+1)%o.length];v.push(...p,...n,...c);});h.add(mesh(geo(v),FU2,{jit:.12}));o.forEach((p,i)=>{const n=o[(i+1)%o.length],q=p=>{const t=mixv(p,c,.22);t[2]+=.05;return t;},m=c.slice();m[2]+=.06;w.push(...q(p),...q(n),...m);});h.add(mesh(geo(w),SK2,{jit:.12}));for(let i=0;i<3;i++)h.add(mesh(tube([[...e(.45+.06*i,.42,-.02),.03],[...e(.60+.1*i,.80,-.14),.022],[...e(.62+.17*i,1.12+.1*i,-.2),0]],{n:3}),SK));h.add(mesh(ring(.11,.028,{n:8,m:4}),GO,{kind:'metal',at:e(.74,.50,-.05),rot:[0,.4,0]}));}
  /* the mask pushed up on his forehead */
  h.add(place(mask(),[.0,.60,.12],[-.52,0,.10],1.02));h.add(rope([[-.40,.52,.34],[-.50,.38,.02],[-.36,.30,-.4]],.022,5),rope([[.40,.58,.34],[.50,.40,.02],[.36,.30,-.4]],.022,5));
  h.add(H.out());add(place(h,[0,5.55,.95],[.14,-.24,-.05],1.62));
  /* mane between head and shoulders */
  coat(B,[0,5.1,.25],[.95,.7,.7],90,fur,{len:.62,w:.30,seed:17});
  add(B.out(),motes(18,.9,2.3,.8,7,A,{size:.045}));
  return {root,az:.16,el:-.05,exposure:1.2};}
