/* Cold Coffee Elemental: a frozen torrent of old coffee rising out of its broken mug. */
import {THREE,C,rng,loft,box,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,cracks,poly,geo,hull} from '../bosskit.js';
export const accent='#3fd9ee';
export function build(){const root=group(),r=rng(8),add=(...m)=>root.add(...m),K='#4a2c1c',K2='#2f1b12',F='#8f6642',M='#d6c7a8',B='#3f6f8c',I='#8fdcea';
  add(ground(1.9,'#454048'));
  /* the mug: wall of shards, broken at the front */
  const n=14,H=i=>[1.5,1.15,.95,1.45,1.95,1.75,2.0,1.8,2.05,1.7,1.9,2.0,1.65,1.75][i%n];
  for(let i=0;i<n;i++){const a=i/n*6.283+Math.PI/2-.55,b=(i+1)/n*6.283+Math.PI/2-.55,off=.02+r()*.05,R0=1.12+off,R1=1.42+off,p=(q,R,y)=>[Math.cos(q)*R,y,Math.sin(q)*R],h0=H(i),h1=H(i)-.22+r()*.3,v=[],T=(x,y,z)=>v.push(...x,...y,...z),qd=(x,y,z,w)=>{T(x,y,z);T(x,z,w);};
    const a0=a+.012,b0=b-.012,o=[p(a0,R0,.08),p(b0,R0,.08),p(b0,R0+(R1-R0)*h1/1.8,h1),p(a0,R0+(R1-R0)*h0/1.8,h0)],q=[p(a0,R0-.14,.08),p(b0,R0-.14,.08),p(b0,R0-.16+(R1-R0)*h1/1.8,h1),p(a0,R0-.16+(R1-R0)*h0/1.8,h0)];qd(...o);qd(...q);for(let k=0;k<4;k++)qd(o[k],o[(k+1)%4],q[(k+1)%4],q[k]);add(mesh(geo(v),M,{seed:i,jit:.07}));
    const v2=[],T2=(R,y)=>[p(a0,R,y),p(b0,R,y)];const [x1,x2]=T2(R0+.085,.4),[x3,x4]=T2(R0+.13,.68);v2.push(...x1,...x2,...x4,...x1,...x4,...x3);add(mesh(geo(v2),B,{seed:i}));}
  add(mesh(tube([[1.2,1.6,.2,.18],[1.75,1.65,.3,.19],[2.0,1.15,.35,.18],[1.75,.6,.3,.17],[1.15,.45,.2,.15]],{n:6,jag:.05}),M,{seed:2}));
  add(cracks([[[-.8,1.7,1.12],[-.92,1.3,.93],[-.76,.95,.98],[-.9,.5,.76]],[[.72,1.5,1.18],[.6,1.1,1.16],[.78,.8,.98],[.64,.3,1.02]],[[.6,1.1,1.16],[.35,.85,1.24],[.3,.6,1.21]]],accent,.03));
  /* spilled, frozen puddle and drips over the broken lip */
  add(mesh(loft([{y:.0,rx:1.5,rz:1.35,z:.3},{y:.09,rx:1.3,rz:1.15,z:.3}],{n:11,jag:.12,seed:4}),K2,{seed:4}));
  for(let i=0;i<5;i++){const x=-.36+i*.17,l=.9+(i*3%4)*.22;add(mesh(tube([[x,1.35,.9,.15],[x*1.05,1.28,1.36,.14],[x*1.08,1.28-l*.5,1.4,.08],[x*1.08,1.28-l*.8,1.38,.1],[x*1.08,1.28-l,1.38,0]],{n:5,seed:i,jag:.12}),i%3?K:F,{seed:i}));}
  /* torrent body: twisting, leaning over you */
  add(mesh(loft([{y:.7,rx:.9,rz:.85},{y:1.3,rx:.92,rz:.82,rot:.2},{y:1.9,rx:.72,rz:.66,z:-.1,rot:.5},{y:2.5,rx:.95,rz:.75,z:-.08,rot:.8},{y:3.15,rx:1.3,rz:.9,z:.02,rot:1.1},{y:3.6,rx:1.0,rz:.75,z:.1,rot:1.3},{y:3.95,rx:.45,rz:.4,z:.2,rot:1.5}],{n:9,jag:.08,seed:7}),K,{seed:7,jit:.15}));
  for(let k=0;k<7;k++){const P=[],a0=k*.9;for(let i=0;i<8;i++){const u=i/7,a=a0+u*2.3,R=[.95,.97,.84,.78,.9,1.1,1.3,1.1][i];P.push([Math.cos(a)*R,.9+u*2.45,Math.sin(a)*R*.8,.06+.09*Math.sin(u*3.1)]);}P[7][3]=0;add(mesh(tube(P,{n:5,jag:.1,seed:k}),k%3===0?F:k%3===1?K2:'#74472a',{seed:k}));}
  /* chest: cold light through the cracks */
  add(cracks([[[-.05,2.95,.98],[.12,2.7,.9],[-.05,2.45,.8],[.1,2.15,.72]],[[.12,2.7,.9],[.42,2.78,.82],[.65,2.6,.62]],[[-.05,2.45,.8],[-.4,2.5,.76],[-.6,2.3,.56]]],accent,.055));
  /* arms: huge, dripping. mug shards as armour, ice on the shoulders */
  const arm=(A,s,d)=>{add(limb(A,K,{seed:11+s,jag:.09,muscle:.2}));for(let i=0;i<8;i++){const u=.2+i*.23,k=Math.min(1,Math.floor(u)),f=u-k,p=[0,1,2].map(j=>A[k][j]*(1-f)+A[k+1][j]*f);p[1]-=.15;add(aim(mesh(tube([[0,0,0,.14],[0,.22,0,.08],[0,.42+(i%3)*.16,0,.09],[0,.55+(i%3)*.18,0,0]],{n:5}),i%2?K2:'#74472a',{seed:i}),p,[0,-1,0]));}add(claw(A[2].slice(0,3),d,1.15,K,I,{side:s,n:3,curl:.6,seed:4}));};
  arm([[1.05,3.4,.1,.5],[1.85,2.95,.4,.42],[1.55,2.65,1.15,.33]],1,[-.25,.1,1]);arm([[-1.05,3.4,.1,.5],[-1.75,2.9,.45,.44],[-1.45,2.5,1.0,.36]],-1,[.3,-.5,.8]);
  for(const s of [-1,1]){for(let i=0;i<3;i++)add(aim(mesh(plate([[-.36,0],[-.42,.35],[-.1,.62],[.12,.5],[.38,.6],[.4,.1],[.1,-.1]],.12,{bevel:.03}),M,{seed:i}),[s*(1.05+i*.22),3.62-i*.22,.32-i*.05],[s*.55,.8,-.25],s*(.7)));
    for(let i=0;i<6;i++)add(aim(mesh(spike(.26+r()*.12,.65+r()*.75,{d:.8,n:5}),i%2?I:'#5fb4cc',{seed:i,kind:'metal'}),[s*(.62+i*.13),3.6-i*.07,-.3-(i%2)*.15],[s*(.25+i*.13),1,-.4+r()*.2]));}
  /* head: a breaking wave with a face */
  const h=group();h.add(mesh(hull([{z:-.7,h:[[0,.5],[.3,.35],[.4,0],[.2,-.3],[0,-.35]]},{z:-.15,h:[[0,.82],[.45,.5],[.62,0],[.42,-.42],[0,-.42]]},{z:.35,h:[[0,.66],[.42,.44],[.58,.02],[.46,-.28],[0,-.16]]},{z:.72,h:[[0,.28],[.26,.18],[.4,-.06],[.36,-.24],[0,-.12]]}],{jag:.07,seed:5}),K,{seed:5,jit:.14}));
  h.add(mesh(hull([{z:-.2,h:[[0,.05],[.4,.05],[.5,-.05],[.35,-.25],[0,-.28]]},{z:.72,h:[[0,-.02],[.24,.0],[.32,-.08],[.2,-.24],[0,-.28]]}],{jag:.08,seed:6}),K2,{at:[0,-.56,0],rot:[.42,0,0],seed:6}),mesh(rock(.42,3,.1),'#0f6f86',{kind:'glow',at:[0,-.36,.1],scale:[1,.6,1]}));
  h.add(fangs([0,-.2,.66],.74,6,.36,{color:I,bow:.14,long:[1,4],seed:6}),fangs([0,-.8,.72],.56,5,.26,{dir:1,color:I,bow:.12,seed:8}));
  for(let i=0;i<4;i++){const x=(i-1.5)*.2;h.add(mesh(tube([[x,-.24,.56,.045],[x*.95,-.45,.52,.022],[x*.9,-.7,.5,.04]],{n:4}),K2));}
  for(const s of [-1,1]){h.add(glare([s*.27,.13,.75],.44,s,'#7ff0ff',{h:.32,tilt:.46,rot:[-.35,s*.45,0]}));h.add(mesh(tube([[s*.03,.17,.86,.05],[s*.25,.38,.76,.1],[s*.52,.52,.5,.11],[s*.8,.72,.1,0]],{n:5,jag:.1}),F,{seed:4}));h.add(horn([s*.46,.4,.0],[s*.7,.8,-.1],1.0,.17,I,{kind:'metal',curl:[s*-.25,.45,.25]}),horn([s*.55,.1,-.05],[s*1,.3,0],.55,.12,'#5fb4cc',{kind:'metal',curl:[0,.5,.2]}));}
  for(let i=0;i<7;i++)h.add(mesh(tube([[(i-3)*.14,.55,.2,.12],[(i-3)*.2,.95-Math.abs(i-3)*.06,-.15,.13],[(i-3)*.26,1.15-Math.abs(i-3)*.1,-.6,.08],[(i-3)*.3,1.0,-.95,0]],{n:5,seed:i,jag:.1}),i%2?F:'#74472a',{seed:i}));
  add(place(h,[0,3.72,.85],[.18,.06,.04],1.22));
  /* old beans */
  for(let i=0;i<14;i++){const a=r()*6.283,q=1.35+r()*.4;add(place(group(mesh(rock(.12,i,.1),'#6b3d22',{scale:[1,.7,.7],seed:i}),mesh(box(.2,.02,.03),'#1d0f0a',{at:[0,.085,0]})),[Math.cos(a)*q,.09,Math.sin(a)*q*.85],[r(),r()*6,r()]));}
  for(let i=0;i<8;i++)add(aim(mesh(spike(.2,.45+r()*.4,{d:.8,n:5}),I,{kind:'metal',seed:i}),[Math.cos(i*.8)*1.35,.03,Math.sin(i*.8)*1.1+.1],[Math.cos(i*.8)*.5,1,Math.sin(i*.8)*.4]));
  add(motes(16,1.1,1.8,.6,4.8,accent,{size:.05}));
  return {root,az:.24,el:-.06,exposure:1.2};}
