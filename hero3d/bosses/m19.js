/* Analysis Paralysis: a six-armed bronze idol, its skull split between two verdicts, with a balance grown through its head as horns */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks} from '../bosskit.js';
import {eye,face,grin,chain,skull,sword,hourglass,hand,sm} from './_small3.js';
export const accent='#3fe8d2';
export function build(){const V='#3c7f78',V2='#27514f',B='#b98a3e',B2='#7c5626',root=group(),add=(...m)=>root.add(...m),M={kind:'metal'},r=rng(8);
  /* folded legs, waist, ribbed chest */
  for(const s of [-1,1]){add(limb([[s*.45,1.25,0,.42],[s*1.35,1.0,.5,.4],[s*.95,.82,.98,.26],[-s*.3,.82,1.2,.2]],V,{...M,seed:4}),mesh(rock(.36,5,.15),B,{...M,at:[s*1.4,1.02,.6],scale:[1,.9,1]}),aim(mesh(spike(.34,.7),B,M),[s*1.45,1.05,.6],[s*.9,.8,.5]));
    for(let i=0;i<3;i++)add(aim(mesh(ring(.4-.03*i,.05,{n:8}),B,M),[s*(.75+.25*i),1.17-.07*i,.18+.14*i],[s,-.28,.55]));}
  add(mesh(loft([{y:1.0,rx:.72,rz:.58},{y:1.4,rx:.6,rz:.5},{y:1.75,rx:.5,rz:.42},{y:2.2,rx:.82,rz:.58,z:.05},{y:2.75,rx:1.12,rz:.66,z:.05},{y:3.1,rx:.92,rz:.55},{y:3.35,rx:.36,rz:.34}],{n:10,jag:.03,seed:2}),V,{...M,seed:2}));
  for(let i=0;i<4;i++)for(const s of [-1,1])add(mesh(tube([[s*.06,2.62-i*.2,.72-i*.02,.05],[s*.45,2.66-i*.2,.62-i*.03,.065],[s*(.86-i*.09),2.78-i*.2,.26,.03]],{n:5}),i%2?B2:B,M));
  add(mesh(gem(.24,1.5),'#7ffff0',{kind:'glow',at:[0,2.72,.78]}),mesh(ring(.3,.07,{n:8}),B,{...M,at:[0,2.72,.74],scale:[1,1.35,1]}));
  add(cracks([[[.1,2.3,.72],[.22,2.05,.62],[.12,1.85,.54],[.25,1.6,.52]],[[-.2,1.95,.55],[-.36,1.75,.48]]],'#5ff5e2',.035));
  /* loincloth plates */
  for(let i=0;i<5;i++)add(aim(mesh(spike(.44,1.15-Math.abs(i-2)*.2,{d:.25}),i%2?'#7d2f3a':'#93394a',{seed:i}),[(i-2)*.24,1.45,.55],[(i-2)*.1,-1,.62]));
  add(mesh(ring(.62,.09,{n:10}),B,{...M,at:[0,1.42,.02],rot:[1.57,0,0],scale:[1,.88,1]}));
  /* collar of weights */
  for(let i=0;i<13;i++){const a=(i/12-.5)*3.7;add(aim(mesh(spike(.27,.52+(i%2)*.14,{d:.35}),i%2?B:B2,{...M,seed:i}),[Math.sin(a)*.72,3.22,Math.cos(a)*.52],[Math.sin(a)*.9,-.45,Math.cos(a)*.9]));}
  /* six arms: [shoulder, elbow, wrist, hand dir, roll] */
  const A=(s,p,dir,o={})=>{const [a,b,c]=p.map(q=>[q[0]*s,q[1],q[2]]);add(limb([[...a,.33],[...b,.235],[...c,.15]],V,{...M,seed:7}));const t=[c[0]-b[0],c[1]-b[1],c[2]-b[2]];add(aim(mesh(ring(.2,.055,{n:8}),B,{...M}),[b[0]+t[0]*.75,b[1]+t[1]*.75,b[2]+t[2]*.75],t).rotateX(1.57));add(mesh(rock(.27,6,.15),B2,{...M,at:b}),aim(mesh(spike(.24,.5),B,M),b,[s*1,-.25,-.3]));add(hand(c,[dir[0]*s,dir[1],dir[2]],.72,V,{side:-s,nail:'#e2d3ae',curl:.5,...o}));};
  for(const s of [-1,1]){add(mesh(rock(.5,9,.12),V2,{...M,at:[s*1.05,2.98,0],scale:[1,.95,1]}));for(let i=0;i<3;i++)add(aim(mesh(spike(.36,.62-.1*i,{d:.4}),i%2?B2:B,M),[s*(1.02+.13*i),3.3-.2*i,.05],[s*(.5+.4*i),.9-.35*i,.1]));}
  A(1,[[1.0,3.1,-.15],[1.68,3.55,-.15],[1.5,4.3,.1]],[-.12,1,.1]);A(-1,[[1.0,3.1,-.15],[1.68,3.45,-.15],[1.5,4.15,.1]],[-.12,1,.1]);
  A(1,[[1.02,2.85,.1],[1.72,2.35,.45],[1.42,2.55,1.15]],[0,.5,.9]);A(-1,[[1.02,2.85,.1],[1.72,2.35,.45],[1.42,2.55,1.15]],[0,.5,.9]);
  A(1,[[.8,2.5,.15],[1.3,1.72,.4],[.55,1.62,1.1]],[-1,.35,.35]);A(-1,[[.8,2.5,.15],[1.3,1.72,.4],[.62,1.75,1.1]],[-.9,.5,.4]);
  /* held: knife, hourglass, a skull it still weighs */
  add(place(sword(1.25,.2),[-1.5,3.02,1.6],[2.95,.2,-.15]),place(hourglass(.95,B,'#5ff5e2'),[1.42,3.25,1.5],[.1,0,-.12]),place(skull(.62,C.bone,'#5ff5e2'),[0,2.05,1.35],[.05,0,.1]));
  /* head: left half green bronze, right half brass, glowing split; side faces look away */
  const h=group();h.add(mesh(loft([{y:-.72,rx:.36,rz:.36},{y:-.3,rx:.6,rz:.56},{y:.25,rx:.68,rz:.62},{y:.7,rx:.5,rz:.5},{y:.95,rx:.2,rz:.22}],{n:9,jag:.03}),V2,{...M,at:[0,0,-.2]}));
  const f=face({w:1.3,h:1.72,d:.34,jaw:.42,color:V,dark:'#0d1c1c',kind:'metal',brow:1.6,cheek:1.7,nose:1.1,anger:1.5,paint:(u,v)=>Math.abs(Math.abs(u)-.4)<.22&&Math.abs(v-.05)<.13?null:u>0?(v>.55?B2:B):null});h.add(f.m);
  h.add(grin({w:.78,h:.34,curve:-.13,y:-.46,on:f.z,off:.02,n:9,sharp:.2,color:'#efe2bd'}));
  for(const s of [-1,1]){h.add(eye(f,.27,.07,.42,s,'#5ffbe6'));h.add(aim(mesh(spike(.26,.6,{d:.5}),s>0?B:V,M),[s*.07,.25,f.z(.1,.24)+.03],[s*.9,.5,-.12]));
    const g=face({w:.85,h:1.25,d:.3,color:s>0?B2:V2,dark:'#0d1c1c',kind:'metal',brow:1.5,cheek:1.6,nx:10,ny:12});g.m.add(eye(g,.17,.04,.26,1,'#5ffbe6'),eye(g,.17,.04,.26,-1,'#5ffbe6'),grin({w:.42,h:.16,curve:-.08,y:-.36,on:g.z,n:6}));h.add(place(g.m,[s*.42,-.02,-.2],[0,s*1.35,0]));}
  h.add(mesh(tube(sm([[-.6,.36,.0,.05],[-.4,.52,.24,.07],[0,.46,f.z(0,.46)+.02,.09],[.4,.52,.24,.07],[.6,.36,.0,.05]],10),{n:5}),B2,M));for(let i=0;i<5;i++)h.add(aim(mesh(spike(.17,.46-Math.abs(i-2)*.07),i<2?V:B,M),[(i-2)*.2,.5,.3-Math.abs(i-2)*.06],[(i-2)*.16,1,.25]));
  h.add(cracks([[[0,.84,f.z(0,.84)+.02],[.05,.6,f.z(0,.6)+.03],[-.03,.4,f.z(0,.4)+.03],[.02,.2,f.z(0,.2)+.04],[0,.02,f.z(0,.02)+.03],[.02,-.12,f.z(0,-.12)+.03]]],'#aafff4',.045));
  add(place(h,[0,3.98,.32],[.12,0,.03]));
  /* the balance: a beam of horn that has tipped, pans on chains */
  const beam=group();for(const s of [-1,1]){beam.add(mesh(tube(sm([[0,0,0,.2],[s*.7,.12,0,.17],[s*1.3,.02,0,.12],[s*1.72,.28,0,.07],[s*1.66,.72,0,0]],12),{n:6,jag:.05}),B,M));for(let i=0;i<4;i++)beam.add(aim(mesh(ring(.17-.012*i,.035,{n:7}),V2,M),[s*(.35+.25*i),.09,0],[s,0,0]).rotateX(1.57));}
  beam.add(mesh(tube([[0,-.1,0,.2],[0,.5,0,.13],[0,1.15,0,0]],{n:5}),B,M),mesh(gem(.17,1.5),'#7ffff0',{kind:'glow',at:[0,.32,.18]}));for(const s of [-1,1])beam.add(aim(mesh(spike(.2,.75),B2,M),[s*.16,.1,0],[s*.45,1,0]));
  add(place(beam,[0,5.0,.05],[0,0,-.13]));
  for(const [x,y,k] of [[1.62,4.05,1],[-1.62,4.62,0]]){const t=k?5.0:5.28;const X=k?1.6:-1.66;for(let i=0;i<3;i++){const a=i*2.094+.5;add(chain([[X,t,.1],[X+Math.cos(a)*.38,y-.05,.12+Math.sin(a)*.34]],.055,B));}}
  add(place(group(mesh(loft([{y:-.2,rx:.12,rz:.12},{y:-.1,rx:.38,rz:.36},{y:0,rx:.48,rz:.46},{y:-.02,rx:.4,rz:.4}],{n:10}),B2,M),place(skull(.42),[-.1,.18,.05],[0,.4,0]),place(skull(.38),[.2,.16,.1],[0,-.3,.2])),[1.6,4.0,.12]));
  add(place(group(mesh(loft([{y:-.2,rx:.12,rz:.12},{y:-.1,rx:.38,rz:.36},{y:0,rx:.48,rz:.46},{y:-.02,rx:.4,rz:.4}],{n:10}),B2,M),mesh(gem(.13,1.7),'#7ffff0',{kind:'glow',at:[0,.2,0]})),[-1.66,4.58,.12]));
  /* throne of expired hourglasses and dust */
  add(mesh(loft([{y:.0,rx:1.55,rz:1.3},{y:.28,rx:1.62,rz:1.35},{y:.34,rx:1.42,rz:1.18},{y:.66,rx:1.36,rz:1.12},{y:.76,rx:1.5,rz:1.25}],{n:10,jag:.03,seed:6}),'#5a5a63',{seed:6}));
  for(let i=0;i<10;i++){const a=-.4+i/9*3.95;add(place(group(mesh(plate([[-.16,-.12],[.16,-.12],[.11,.13],[-.11,.13]],.1),B2,M),mesh(gem(.05,1.3),'#5ff5e2',{kind:'glow',at:[0,0,.08]})),[Math.cos(a)*1.42,.5,Math.sin(a)*1.17],[0,1.57-a,0]));}
  add(ground(2.0,'#474a55'));for(const [x,z,a,b] of [[-1.5,.95,1.45,.5],[1.35,1.15,1.6,-.9],[1.75,.3,.2,.1]])add(place(hourglass(.6,B2,'#6d5f46'),[x,.22,z],[a,0,b]));
  for(let i=0;i<14;i++)add(mesh(rock(.05+r()*.08,i),'#a58a55',{at:[(r()-.5)*3,.04,1.1+r()*.35]}));
  add(motes(16,1,1.9,.6,5.4,accent,{size:.045}));return {root,az:.24,el:-.06};}
