/* Skipped Workout Specter: the gym bag you left by the door, haunted, dragging the weights you never lifted. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,cloth,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly,hull} from '../bosskit.js';
import {hood,chain,ribbon} from './_small1.js';
export const accent='#45f0a8';
export function build(){const root=group(),r=rng(66),add=(...m)=>root.add(...m),K='#3f5a5c',K2='#27363c',T='#7c3a34',B='#cfc29a',I='#6f7780',I2='#4a5058';
  add(ground(1.65,'#3c4448'));
  /* robe of torn towels, hollow, drifting to the floor */
  for(let L=0;L<3;L++)for(let i=0;i<11;i++){const a=(i+L*.5)/11*6.283,R=.55+L*.12,y=2.35-L*.05,l=[1.8,1.35,.8][L]+(i%2)*.3;if(L&&Math.cos(a)<-.5)continue;const c=[K2,K,i%4===1?T:'#5d7076'][L];add(place(mesh(cloth(.62,l,{nx:3,ny:5,torn:.28,bow:.1,flare:.7,wave:.1,seed:i+L*20}),c,{seed:i,jit:.12}),[Math.sin(a)*R,y,Math.cos(a)*R*.8],[-.34-r()*.1,a,0,'YXZ']));}
  for(let i=0;i<9;i++){const a=(i-4)*.42;add(place(mesh(tube([[0,0,0,.13],[Math.sin(a)*.25,-.8,.2,.1],[Math.sin(a)*.3+(i%2?.12:-.12),-1.4,.3,.08],[Math.sin(a)*.6,-1.98,.55,0]],{n:4,flat:.4,jag:.15,seed:i}),i%3?K:T,{seed:i}),[Math.sin(a)*.78,2.05,Math.cos(a)*.66]));}
  for(let i=0;i<6;i++){const a=i*1.05;add(place(mesh(tube([[0,0,0,.09],[.1,-.9,.12,.06],[-.08,-1.7,.3,0]],{n:4}),accent,{kind:'haze'}),[Math.sin(a)*.4,1.8,Math.cos(a)*.35]));}
  /* gym bag torso: a zip that became a rib cage */
  add(mesh(loft([{y:2.05,rx:.5,rz:.42},{y:2.4,rx:.82,rz:.62},{y:3.0,rx:1.1,rz:.72,z:.04},{y:3.5,rx:1.08,rz:.66,z:.06},{y:3.85,rx:.62,rz:.45,z:.05}],{n:11,jag:.04,seed:5}),'#8a5a34',{seed:5,jit:.12}));
  for(const y of [2.62,3.62])add(mesh(tube(Array.from({length:12},(_,i)=>{const a=(i/11-.5)*4.4,q=y>3?1:.86;return [Math.sin(a)*1.1*q,y,Math.cos(a)*.7*q+.05,.05];}),{n:4}),'#d9cda8'));for(const s of [-1,1])add(place(group(mesh(box(.42,.5,.14),'#6d4227',{seed:3}),mesh(box(.46,.14,.17),'#a06a3c',{at:[0,.2,0]}),mesh(gem(.05,1),I,{kind:'metal',at:[0,.12,.1]})),[s*.82,2.92,.52],[0,s*.7,0]));
  const Z=[[0,3.68],[.2,3.4],[.3,3.0],[.2,2.55],[0,2.2],[-.2,2.55],[-.3,3.0],[-.2,3.4]];add(mesh(poly(Z,.80),'#08140f',{jit:0}),mesh(poly(Z.map(p=>[p[0]*.5,2.95+(p[1]-2.95)*.72]),.815),'#1f9c6c',{kind:'glow'}),mesh(poly(Z.map(p=>[p[0]*.22,2.95+(p[1]-2.95)*.5]),.83),'#b8ffe0',{kind:'glow'}));
  for(const s of [-1,1]){for(let i=0;i<10;i++){const y=3.55-i*.135,x=.06+.27*Math.sin((3.68-y)/1.48*3.14);add(aim(mesh(tube([[0,0,0,.05],[0,.24,0,0]],{n:4}),C.brass,{kind:'metal',seed:i}),[s*(x+.06),y,.80],[-s,-.15,.35]));}
    add(mesh(tube(Z.slice(0,5).map(p=>[s*(Math.abs(p[0])+.05),p[1],.8,.05]),{n:5,jag:.1}),'#231c1c'));
    for(let i=0;i<4;i++)add(mesh(tube([[s*.36,3.42-i*.28,.78,.045],[s*.75,3.48-i*.27,.66,.07],[s*1.08,3.3-i*.25,.2,.03]],{n:5,seed:i}),B,{seed:i}));
    /* bag straps */
    add(mesh(tube([[s*.55,3.85,.3,.07],[s*.62,3.5,.72,.075],[s*.5,2.7,.72,.07],[s*.42,2.2,.5,.06]],{n:4,flat:.45}),T),mesh(box(.2,.16,.1),I,{kind:'metal',at:[s*.63,3.3,.78]}));}
  add(mesh(box(.12,.26,.05),I,{kind:'metal',at:[0,2.12,.86],rot:[0,0,.2]}));
  /* yoke: the bar it never lifted, bent by its own weight */
  const plt=(R,t,c,sd)=>group(mesh(loft([{y:-t,rx:R*.9,rz:R*.9},{y:-t*.6,rx:R,rz:R},{y:t*.6,rx:R,rz:R},{y:t,rx:R*.9,rz:R*.9}],{n:12,seed:sd,jag:.02}),c,{kind:'metal',seed:sd}),mesh(ring(R*.84,.05,{n:12}),T,{kind:'metal',at:[0,t+.005,0],rot:[Math.PI/2,0,0]}),mesh(ring(R*.62,.04,{n:12}),'#98a2aa',{kind:'metal',at:[0,t+.01,0],rot:[Math.PI/2,0,0]}),mesh(loft([{y:0,rx:R*.3,rz:R*.3},{y:t+.08,rx:R*.24,rz:R*.24}],{n:8}),'#98a2aa',{kind:'metal'}),...[0,1,2,3,4,5].map(i=>mesh(gem(.05,1),accent,{kind:i%2?'metal':'glow',at:[Math.cos(i*1.047)*R*.48,t+.02,Math.sin(i*1.047)*R*.48]})));
  add(mesh(tube([[-1.9,3.72,.0,.075],[-1,4.0,-.18,.075],[0,4.1,-.25,.075],[1,4.0,-.18,.075],[1.9,3.72,.0,.075]],{n:6}),'#98a2aa',{kind:'metal'}));
  for(const s of [-1,1]){add(place(plt(.78,.1,I2,3),[s*1.5,3.86,-.06],[0,s*-.25,s*-(1.57-.25)]),place(plt(.58,.09,I,4),[s*1.72,3.79,.0],[0,s*-.25,s*-(1.57-.25)]));for(let i=0;i<5;i++)add(aim(mesh(spike(.2,.5,{d:.5}),I2,{kind:'metal',seed:i}),[s*1.42,3.9+Math.cos(i*.6-1.2)*.72,-.05+Math.sin(i*.6-1.2)*.72],[0,Math.cos(i*.6-1.2),Math.sin(i*.6-1.2)]));}
  /* arms: bone in unravelling wraps */
  const arm=(A,s,d,q)=>{add(limb(A,B,{n:6,seed:4}));for(let i=0;i<12;i++){const u=.15+i*.15,k=Math.min(1,Math.floor(u)),f=u-k,p=[0,1,2].map(j=>A[k][j]*(1-f)+A[k+1][j]*f);if(i%5===4)continue;const D=[0,1,2].map(j=>A[k+1][j]-A[k][j]);add(aim(mesh(tube([[0,-.06,0,.2-u*.03],[0,.06,0,.21-u*.03]],{n:6,jag:.08,seed:i}),i%2?'#8f3f37':T,{seed:i}),p,D));}add(aim(mesh(spike(.16,.9,{d:.2,bend:.3}),T),A[1].slice(0,3),[s*.2,-1,-.1]),claw(A[2].slice(0,3),d,.82,B,'#3a3f3c',{side:s,n:4,curl:q}));};
  arm([[1.0,3.5,.15,.2],[1.75,2.95,.35,.15],[1.6,2.2,1.05,.12]],1,[-.25,-.1,1],.5);arm([[-1.0,3.5,.15,.2],[-1.55,2.75,.45,.15],[-1.35,1.95,.95,.12]],-1,[.0,-1,.3],.9);
  /* kettlebell flail with a grin of its own */
  add(chain([-1.33,1.5,1.12],[-1.05,1.05,1.15],5,-.02,I));const kb=group(mesh(rock(.42,6,.07),I2,{kind:'metal'}),mesh(tube([[-.2,.3,0,.07],[-.24,.6,0,.07],[0,.74,0,.075],[.24,.6,0,.07],[.2,.3,0,.07]],{n:5}),I,{kind:'metal'}),glare([-.14,.05,.42],.2,-1,accent),glare([.14,.05,.42],.2,1,accent));for(let i=0;i<8;i++)kb.add(aim(mesh(spike(.15,.34,{d:.7}),'#98a2aa',{kind:'metal'}),[Math.cos(i*.785)*.36,Math.sin(i*.785)*.36-.02,0],[Math.cos(i*.785),Math.sin(i*.785),0]));add(place(kb,[-1.02,.66,1.15],[0,.1,.15]));
  /* skull in a hood, sweatband on */
  const h=group(hood(.54,.58,.85,K,{seed:5,peak:.32,rim:'#74888c'}));
  h.add(mesh(hull([{z:-.3,h:[[0,.42],[.32,.3],[.4,0],[.25,-.25],[0,-.25]]},{z:.25,h:[[0,.42],[.32,.3],[.43,.02],[.26,-.22],[0,-.24]]},{z:.45,h:[[0,.3],[.24,.22],[.33,.0],[.2,-.22],[0,-.22]]}],{jag:.04,seed:3}),B,{seed:3,jit:.1}),mesh(hull([{z:-.05,h:[[0,.05],[.26,.08],[.32,0],[.18,-.14],[0,-.16]]},{z:.44,h:[[0,.02],[.16,.05],[.2,-.02],[.13,-.16],[0,-.18]]}],{seed:4}),B,{at:[0,-.5,.0],rot:[.42,0,0],scale:[1.12,1,1.05]}),...[-1,1].map(s=>mesh(poly([[s*.2,-.1],[s*.33,-.06],[s*.24,-.24],[s*.17,-.2]],.44),'#3a3a2c',{jit:0})),mesh(poly([[-.05,-.08],[0,.06],[.05,-.08],[0,-.04]]),'#0c100e',{jit:0,at:[0,-.08,.475]}),mesh(tube([[-.42,.27,.14,.07],[-.27,.31,.42,.075],[0,.32,.48,.08],[.27,.31,.42,.075],[.42,.27,.14,.07]],{n:5}),'#a8433a'));
  for(const s of [-1,1])h.add(horn([s*.42,.42,.05],[s*.9,.8,.1],.85,.15,'#8f8a72',{curl:[s*-.3,.35,.3],rings:6,ridge:.2}),mesh(poly([[s*.03,-.03],[s*.12,-.08],[s*.33,-.02],[s*.37,.12],[s*.3,.24],[s*.05,.1]],.462),'#0a1210',{jit:0,grad:0}),mesh(tube([[s*.2,-.12,.47,.03],[s*.35,-.03,.42,.06],[s*.43,.05,.2,.03]],{n:4}),B));
  for(const s of [-1,1])h.add(glare([s*.185,.08,.475],.31,s,'#7dffcb',{h:.34,tilt:.48,rot:[0,s*.3,0]}),mesh(tube([[s*.02,.07,.54,.045],[s*.2,.2,.53,.065],[s*.44,.31,.36,.0]],{n:4}),'#b7aa86'));
  h.add(fangs([0,-.2,.43],.38,6,.18,{seed:2,bow:.06,long:[1,4]}),fangs([0,-.62,.4],.36,5,.17,{dir:1,seed:4,bow:.05}));
  add(place(h,[0,4.38,.55],[.16,.08,.07],1.22));
  for(const s of [-1,1])add(place(mesh(cloth(.95,1.0,{torn:.35,seed:s+5,bow:.2}),K,{seed:3}),[s*.55,3.95,.42],[-.35,s*.55,s*.3]));
  add(motes(18,.9,1.7,.3,5,accent,{size:.045}));
  return {root,az:.26,el:-.08,exposure:1.25};}
