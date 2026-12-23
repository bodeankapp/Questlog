/* Streak Breaker: an executioner who ends every long run with one swing */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,claw,glare,fangs,motes,ground,rock,cloth,cracks,hull,poly,bar,chain,robe,hood,flame,curve,PointLight} from './_small2.js';
export const accent='#ff5a1e';
/* a chain link that was torn open; the torn ends glow */
function snapped(R,t,c,{gap=.7,hot='#ff7a22',n=11}={}){const p=[];for(let i=0;i<=n;i++){const a=gap/2+(Math.PI*2-gap)*i/n+Math.PI/2;p.push([Math.cos(a)*R,Math.sin(a)*R*1.35,0,t*(i%2?1.08:.94)]);}const e=[p[0],p[n]];return group(mesh(tube(p,{n:6}),c,{kind:'metal'}),...e.map((q,i)=>place(aim(mesh(spike(t*2.3,t*2.6,{d:.9}),hot,{kind:'glow',seed:i}),[q[0],q[1],0],[i?1:-1,.25,0]))));}
export function build(){const root=group(),r=rng(8),add=(...m)=>root.add(...m),SK='#85706a',SK2='#66524e',IR='#5d6470',IR2='#7f8793',LE='#54342a',RD='#6a2422';
  add(ground(2.0,'#4b4040'));
  /* legs, wide stance */
  for(const s of [-1,1]){const x=s*.95,z=s>0?.55:-.1;add(limb([[s*.5,2.55,0,.55],[x*.95,1.55,z*.7+.2,.42],[x,.75,z,.32],[x,.25,z,.28]],'#4a3d44',{seed:4}));add(mesh(loft([{y:.2,rx:.4,rz:.42},{y:.8,rx:.38,rz:.38},{y:1.35,rx:.5,rz:.5},{y:1.45,rx:.42,rz:.42}],{n:8,jag:.04}),IR,{kind:'metal',at:[x,0,z]}),horn([x,1.45,z+.4],[s*.1,.6,1],.42,.16,IR2,{kind:'metal'}),mesh(hull([{z:-.35,h:[[0,.42],[.3,.36],[.36,0]]},{z:.25,h:[[0,.4],[.32,.3],[.4,0]]},{z:.8,h:[[0,.16],[.22,.12],[.28,0]]}]),IR,{kind:'metal',at:[x,0,z]}));for(let i=0;i<3;i++)add(horn([x+(i-1)*.2,.1,z+.72],[(i-1)*.3,0,1],.3,.09,IR2,{kind:'metal',rings:3}));for(const y of [.55,1.05])add(mesh(ring(.4,.05,{n:8}),C.brass,{kind:'metal',at:[x,y,z],rot:[1.57,0,0]}));}
  /* torso: scarred V, bare */
  add(mesh(loft([{y:2.2,rx:.72,rz:.5},{y:2.8,rx:.74,rz:.52,z:.05},{y:3.5,rx:1.05,rz:.68,z:.08},{y:4.15,rx:1.38,rz:.78,z:.02},{y:4.6,rx:1.15,rz:.66,z:-.1},{y:4.95,rx:.5,rz:.45,z:.0}],{n:11,jag:.03,seed:5}),SK,{seed:5}));
  for(const s of [-1,1]){add(mesh(rock(.62,3,.08),'#93807a',{at:[s*.5,4.0,.5],scale:[1.02,.68,.5],rot:[.1,s*.25,s*-.12]}));for(let i=0;i<2;i++)add(mesh(rock(.25,i+2,.1),i%2?SK:'#93807a',{at:[s*.23,3.35-i*.34,.58-i*.02],scale:[.95,.68,.45]}));for(let i=0;i<4;i++)add(limb([[s*1.12,3.75-i*.22,.3,.07],[s*.75,3.5-i*.22,.6,.08]],SK2,{n:4}));
    /* trapezius */add(limb([[s*.25,5.05,-.05,.34],[s*.95,4.75,-.1,.44],[s*1.5,4.45,0,.4]],SK,{seed:7}));}
  /* tally of ended streaks cut into the chest */
  for(let k=0;k<3;k++){const x=-.72+k*.52,y=4.05-(k===1?.14:0);add(cracks([0,1,2,3].map(i=>[[x+i*.09,y+.17,.86-Math.abs(x+i*.09)*.18],[x+i*.09+.01,y-.17,.88-Math.abs(x+i*.09)*.18]]).concat([[[x-.08,y-.12,.9-Math.abs(x)*.18],[x+.37,y+.12,.9-Math.abs(x+.3)*.18]]]),'#ff6a2a',.022));}
  /* chain harness and riveted straps */
  for(const s of [-1,1]){add(limb([[s*1.15,4.55,.45,.1],[s*.75,3.9,.86,.11],[s*.32,3.2,.8,.11],[s*.1,2.75,.72,.1]],LE,{n:4,muscle:0}));for(let i=0;i<5;i++)add(mesh(rock(.05,i),C.brass,{kind:'metal',at:[s*(1.0-i*.18),4.33-i*.33,.72+Math.sin((i+.6)*.8)*.24]}));}
  add(place(group(mesh(loft([{y:-.06,rx:.3,rz:.3},{y:.06,rx:.24,rz:.24}],{n:8}),IR,{kind:'metal',rot:[1.57,0,0]}),mesh(ring(.15,.04,{n:7}),IR2,{kind:'metal',at:[0,0,.08]}),mesh(gem(.09,1.2),'#ff7a22',{kind:'glow',at:[0,0,.09]})),[0,3.12,.86]));
  /* belt, apron, trophies: other people's flames in cages */
  add(mesh(ring(.78,.15,{n:12}),LE,{at:[0,2.42,.03],rot:[1.57,0,0],scale:[1.05,.78,1.5]}),place(snapped(.3,.085,IR2,{gap:.8}),[0,2.42,.86],[0,0,.35]),mesh(rock(.13,2,.1),'#ff7a22',{kind:'glow',at:[0,2.42,.8]}),mesh(cloth(1.25,1.9,{torn:.25,bow:.22,flare:.25,seed:4,ny:5}),LE,{at:[0,2.35,.72],seed:4}),mesh(cloth(.55,1.55,{torn:.4,bow:.05,seed:6}),RD,{at:[0,2.3,.86]}));
  for(let i=0;i<8;i++)add(mesh(rock(.05,i),C.brass,{kind:'metal',at:[(i-3.5)*.21,2.42,.78-Math.abs(i-3.5)*.05]}));
  for(const x of [-.95,.95]){const y=1.75,z=x>0?1.15:.8;add(chain([[x*.8,2.4,.55],[x,2.15,z]],.16,IR2),mesh(ring(.2,.035,{n:6}),IR,{kind:'metal',at:[x,y+.32,z],rot:[1.57,0,0]}),mesh(ring(.24,.04,{n:6}),IR,{kind:'metal',at:[x,y-.2,z],rot:[1.57,0,0]}),place(flame(.42,'#ff8a2a','#ffe08a'),[x,y-.16,z]));for(let i=0;i<6;i++){const a=i*1.047;add(bar([x+Math.cos(a)*.24,y-.2,z+Math.sin(a)*.24],[x+Math.cos(a)*.2,y+.32,z+Math.sin(a)*.2],.02,IR,{kind:'metal'}));}add(horn([x,y+.3,z],[0,1,0],.18,.1,IR,{kind:'metal',rings:2}));}
  /* yoke: one huge snapped link on his back */
  add(place(snapped(1.15,.21,IR,{gap:.8,n:13}),[0,5.05,-.75],[.12,0,.12]));for(let i=0;i<7;i++){const a=-.3+i/6*3.75;if(i===3)continue;add(horn([Math.cos(a)*1.3,5.05+Math.sin(a)*1.72,-.75],[Math.cos(a),Math.sin(a),0],.5,.16,IR2,{kind:'metal',rings:3}));}
  /* raised arm with the breaker axe */
  add(mesh(rock(.62,5,.1),SK,{at:[1.55,4.6,.05]}),limb([[1.55,4.65,.05,.45],[2.05,5.35,.15,.4],[1.85,6.1,.6,.3],[1.75,6.35,.75,.22]],SK,{seed:8,muscle:.22}));add(claw([1.76,6.3,.72],[-.35,.75,.5],.68,SK2,'#241a1a',{n:4,curl:.9}));
  for(let i=0;i<4;i++)add(mesh(ring(.36-i*.015,.075,{n:8}),i%2?IR:IR2,{kind:'metal',at:[1.98-i*.05,5.6+i*.16,.3+i*.1],rot:[1.1,.25,0]}));
  add(place(group(mesh(plate([[-.7,-.2],[.75,-.2],[.95,.15],[.6,.5],[-.35,.6],[-.75,.25]],.8,{bevel:.12}),IR,{kind:'metal'}),...[0,1,2].map(i=>horn([-.35+i*.4,.5,0],[-.25+i*.3,1,0],.6-(i%2)*.12,.17,IR2,{kind:'metal'}))),[1.6,4.75,.05],[0,.1,-.35],.85));
  const ax=group(bar([0,-1.6,0],[0,2.35,0],.085,'#5a3a2a',{n:6}));for(let i=0;i<6;i++)ax.add(mesh(ring(.09,.035,{n:6}),C.leather,{at:[0,-.5+i*.16,0],rot:[1.57,.2,0]}));
  ax.add(place(snapped(.42,.13,IR2,{gap:.9}),[0,1.75,0],[0,0,.0]));for(const s of [-1,1])ax.add(mesh(plate([[s*.32,.42],[s*.75,.62],[s*1.05,1.0],[s*1.22,.35],[s*1.24,-.25],[s*1.0,-.95],[s*.7,-.5],[s*.32,-.38]].slice()[s>0?'slice':'reverse'](),.13,{bevel:.045}),IR2,{kind:'metal',at:[0,1.75,0],scale:[s>0?1:.72,1,1]}),mesh(plate([[s*.42,.28],[s*.72,.4],[s*.82,.1],[s*.72,-.38],[s*.42,-.24]][s>0?'slice':'reverse'](),.17),'#4a4f5a',{kind:'metal',at:[0,1.75,0],scale:[s>0?1:.72,1,1]}));ax.add(horn([0,2.3,0],[0,1,0],.55,.12,IR2,{kind:'metal'}),place(group(cracks([[[.1,.5,.1],[.5,.2,.1],[.7,.3,.1],[1.1,-.1,.1]],[[.7,.3,.1],[.85,.6,.1]]],'#ff7a2a',.035)),[0,1.7,0]));
  add(place(ax,[1.45,6.5,1.05],[.12,-.15,1.12],1.05));
  /* low arm with the chain whip */
  add(mesh(rock(.6,6,.1),SK,{at:[-1.55,4.5,.05]}),limb([[-1.55,4.5,.05,.46],[-2.0,3.65,.15,.4],[-1.95,2.85,.65,.32],[-1.9,2.55,.85,.22]],SK,{seed:9,muscle:.2}),claw([-1.9,2.6,.85],[.15,-1,.35],.78,SK2,'#241a1a',{n:4,side:-1,curl:.8}));
  add(mesh(loft([{y:-.35,rx:.62,rz:.6},{y:-.1,rx:.72,rz:.68},{y:.25,rx:.5,rz:.5},{y:.4,rx:.2,rz:.2}],{n:8,jag:.05}),IR,{kind:'metal',at:[-1.6,4.7,.02],rot:[0,0,.4]}));
  const w=[];for(let i=0;i<15;i++){const u=i/14,a=i*1.45;w.push([-1.97+Math.cos(a)*.42,3.5-u*.9,.35+u*.45+Math.sin(a)*.42]);}add(chain(w,.27,IR2),chain([[-1.75,2.35,1.15],[-1.75,1.4,1.35],[-1.55,.5,1.45],[-.8,.12,1.55],[.05,.2,1.6],[.3,.55,1.6]],.36,IR,{hot:'#ff7a22',hotN:1}));
  add(place(snapped(.24,.07,IR2),[-.35,.14,1.75],[-1.4,0,.6]),place(snapped(.22,.07,IR),[1.75,.12,.9],[-1.4,0,2]),place(snapped(.2,.06,IR2),[-1.6,.12,.7],[-1.45,0,1]));
  /* head: pointed executioner hood over an iron muzzle */
  const h=group(mesh(rock(.52,3,.08),'#0f0a0b',{at:[0,-.02,-.05],scale:[.95,1.1,.9]}),hood(.58,.68,1.2,RD,{peak:.45,drop:.5,trim:'#4d1614',seed:6}),mesh(hull([{z:.1,h:[[0,.95],[.3,.62],[.52,.2],[.5,0],[0,0]]},{z:.5,h:[[0,.8],[.2,.55],[.42,.22],[.3,.1],[0,.04]]},{z:.6,h:[[0,.5],[.1,.4],[.2,.24],[.12,.14],[0,.1]]}],{seed:4}),RD,{seed:4}));
  h.add(mesh(hull([{z:.1,h:[[0,.62],[.4,.5],[.5,.1],[.4,-.05],[0,0]]},{z:.5,h:[[0,.5],[.3,.38],[.42,.22],[.25,.12],[0,.04]]}]),'#742824',{seed:5}));
  for(const s of [-1,1])h.add(glare([s*.23,.0,.56],.42,s,'#ff8a2a',{rot:[0,s*.3,0]}),limb([[s*.02,.06,.68,.07],[s*.26,.2,.6,.09],[s*.52,.34,.35,.04]],'#4d1614',{n:4}));
  h.add(mesh(hull([{z:.0,h:[[0,-.15],[.42,-.12],[.44,-.45],[.25,-.72],[0,-.74]]},{z:.5,h:[[0,-.12],[.26,-.2],[.32,-.45],[.2,-.66],[0,-.7]]},{z:.66,h:[[0,-.24],[.12,-.28],[.16,-.45],[.1,-.58],[0,-.6]]}]),IR,{kind:'metal'}));for(let i=0;i<5;i++)h.add(mesh(box(.05,.3-Math.abs(i-2)*.05,.05),'#ff7a2a',{kind:'glow',at:[(i-2)*.11,-.42,.655-Math.abs(i-2)*.055]}));for(const s of [-1,1])h.add(horn([s*.36,-.5,.3],[s*.8,-.1,.7],.45,.12,IR2,{kind:'metal',curl:[0,.7,0]}));
  add(mesh(ring(.52,.14,{n:10}),IR,{kind:'metal',at:[0,4.92,.12],rot:[1.35,0,0]}));for(let i=0;i<9;i++){const a=i/9*6.28;add(horn([Math.cos(a)*.58,4.92,.12+Math.sin(a)*.55],[Math.cos(a),.15,Math.sin(a)],.32,.09,IR2,{kind:'metal',rings:2}));}
  add(place(h,[0,5.5,.5],[.16,-.05,0],1.38));
  add(motes(18,1.2,2,.3,6.6,'#ff8a3a',{size:.05}));return {root,az:.26,el:-.12};}
