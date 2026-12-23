/* Midnight Scroller: a starved night thing squatting on the glow it cannot leave */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,thorn,aim,limb,horn,claw,glare,fangs,motes,ground,rock,geo,poly,oval,cracks,hull,fur,bar,curve,PointLight} from './_small2.js';
export const accent='#45c8ff';
function ear(s){/* ragged bat ear, tall */const o=[[.05,-.1],[.6,.1],[1.05,.5],[.95,.8],[1.2,1.0],[1.02,1.3],[1.22,1.62],[1.05,2.35],[.55,1.95],[.1,1.35],[-.2,.65],[-.22,.1]].map(p=>[p[0]*s,p[1]]),i=o.map(p=>[p[0]*.72+.04*s,p[1]*.8+.15]);if(s<0){o.reverse();i.reverse();}const g=group(mesh(plate(o,.12,{bevel:.03}),'#46506e',{seed:4}),mesh(poly(i,.075),'#9a5f6e',{seed:3,jit:.12}));for(let k=0;k<4;k++)g.add(bar([s*.02,.25,.1],[s*(.95-k*.12),.75+k*.36,.1],.035,'#6b3f52',{r2:.012}));g.add(mesh(ring(.1,.03,{n:6}),C.steel,{kind:'metal',at:[s*1.05,1.15,.08],rot:[0,1.2,0]}));return g;}
export function build(){const root=group(),r=rng(6),add=(...m)=>root.add(...m),H='#5a5f78',H2='#414660',PA='#a7a39a',SC='#7fe6ff';
  /* the slab: a cracked screen, tilted to the viewer */
  const ph=group(mesh(box(3.3,.28,4.0),'#2b303c',{kind:'metal'}),mesh(box(3.4,.12,4.1),'#566074',{kind:'metal',at:[0,-.02,0]}),mesh(box(2.95,.03,3.6),'#12506e',{kind:'glow',at:[0,.15,0]}));
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=(j-1)*.95,z=1.4-i*.92,c=['#55c4e8','#2380ad','#8adcf2','#3f55b8','#2fa0c4'][(i*2+j)%5];ph.add(mesh(box(.84,.03,.8),c,{kind:'glow',at:[x,.18,z]}));if((i+j)%2===0)ph.add(mesh(geo([x-.12,.21,z-.17,x-.12,.21,z+.17,x+.2,.21,z]),'#123048',{jit:0}));}
  for(let i=0;i<9;i++){const a=i*.7;ph.add(bar([.5,.215,1.3],[.5+Math.cos(a)*1.0,.215,1.3+Math.sin(a)*(.5+r()*1.2)*.5],.028,'#0c1a26',{r2:.006,n:3}));}
  add(place(ph,[0,.42,.15],[.2,0,0]));add(place(ground(2.0,'#3a3d4e'),[0,-.02,0]));
  /* folded hind legs, knees beside the head */
  for(const s of [-1,1]){add(limb([[s*.55,1.35,-.65,.5],[s*1.6,3.1,-.25,.32],[s*1.68,3.2,-.15,.27],[s*1.5,1.7,-.45,.2],[s*1.35,.75,-.1,.17]],H,{seed:5}),mesh(rock(.34,4,.2),PA,{at:[s*1.68,3.2,-.12]}),horn([s*1.7,3.3,-.15],[s*.3,1,-.1],.65,.16,C.bone));for(let i=0;i<4;i++)add(limb([[s*1.35,.72,-.1,.12],[s*1.35+(i-1.5)*.2,.62,.35,.09]],H2,{n:5}),horn([s*1.35+(i-1.5)*.2,.64,.33],[(i-1.5)*.3,.1,1],.42,.08,'#d8d3c4',{curl:[0,-.6,0],rings:3}));
    for(let i=0;i<4;i++)add(aim(mesh(spike(.25,.55,{d:.3}),H2,{seed:i}),[s*(1.3-i*.17),2.4-i*.24,-.35-i*.06],[s*.5,.1,-1]));}
  /* spine and starved chest */
  add(mesh(loft([{y:1.0,rx:.7,rz:.55,z:-.7},{y:1.6,rx:.62,rz:.5,z:-.6},{y:2.4,rx:.85,rz:.65,z:-.4},{y:3.1,rx:1.05,rz:.72,z:-.12},{y:3.6,rx:.8,rz:.6,z:.12},{y:3.9,rx:.4,rz:.4,z:.3}],{n:10,jag:.05,seed:4}),H,{seed:4}));
  add(mesh(loft([{y:1.3,rx:.42,rz:.25,z:-.22},{y:2.3,rx:.6,rz:.3,z:.05},{y:3.2,rx:.62,rz:.3,z:.4}],{n:8,jag:.05}),'#343a55',{seed:5}));for(const s of [-1,1])for(let i=0;i<6;i++){const y=3.25-i*.28,q=.86-i*.055;add(limb([[s*q,y+.12,-.15-i*.06,.07],[s*q*.72,y-.05,.5-i*.09,.075],[s*.1,y-.2,.68-i*.1,.05]],PA,{n:5,seed:i}));}
  for(let i=0;i<8;i++){const u=i/7;add(horn([0,1.7+u*2.1,-1.08+u*.85+Math.sin(u*3)*-.1],[0,.45,-1],.75-Math.abs(u-.6)*.4,.17,PA,{curl:[0,.5,0]}));}
  /* arms: long; one finger on the screen, the other hand braced */
  add(mesh(rock(.5,3,.12),H,{at:[-1.0,3.35,.05]}),limb([[-1.0,3.4,.05,.36],[-1.75,2.4,.55,.24],[-1.7,2.3,.7,.22],[-.75,1.35,1.55,.14]],H,{seed:6}));
  const hand=(x,y,z,s,F)=>{add(mesh(rock(.24,5,.15),H2,{at:[x,y,z]}));F.forEach((f,i)=>add(limb([[x+(i-1.5)*.13,y,z+.1,.085],[x+f[0]*.55,y+f[3],z+f[2]*.5,.075],[x+f[0],y+f[1],z+f[2],.055]],H2,{n:5,seed:i}),horn([x+f[0],y+f[1],z+f[2]],[f[0]*.3,-1,.35],.36,.06,'#e4dfce',{curl:[0,-.1,.1],rings:3})));};
  hand(-.72,1.3,1.58,-1,[[-.55,-.38,.35,.28],[-.2,-.3,.62,.42],[.12,-.72,.75,.3],[.45,-.3,.42,.3]]);
  add(mesh(rock(.5,3,.12),H,{at:[1.0,3.35,.05]}),limb([[1.0,3.4,.05,.36],[1.85,2.35,.45,.24],[1.85,2.2,.6,.22],[1.2,1.15,1.5,.14]],H,{seed:7}));hand(1.18,1.05,1.55,1,[[-.4,-.5,.42,.3],[-.1,-.55,.65,.35],[.22,-.52,.6,.3],[.5,-.42,.3,.25]]);
  for(const s of [-1,1])for(let i=0;i<5;i++)add(aim(mesh(spike(.3,.7,{d:.3}),i%2?H2:H,{seed:i}),[s*(1.0+i*.16),3.5-i*.24,-.2+i*.04],[s*.8,.15,-.8]));
  /* head: hollow, wide mouth, ears like torn sails */
  add(limb([[0,3.55,.1,.42],[0,3.65,.55,.34],[0,3.6,.9,.36]],H));
  const h=group(mesh(hull([{z:-.6,h:[[0,.45],[.4,.34],[.5,0],[.3,-.28],[0,-.32]]},{z:-.05,h:[[0,.62],[.5,.46],[.7,.1],[.52,-.26],[0,-.3]]},{z:.42,h:[[0,.5],[.4,.38],[.56,.06],[.44,-.2],[0,-.22]]},{z:.72,h:[[0,.18],[.2,.12],[.3,-.06],[.24,-.2],[0,-.2]]}],{jag:.05,seed:4}),H,{seed:4}));
  for(const s of [-1,1]){h.add(mesh(oval(.56,.5,8),'#6b3f52',{at:[s*.31,.08,.61],rot:[-.25,s*.5,0]}),mesh(oval(.44,.38,7),'#0b0a12',{at:[s*.31,.08,.635],rot:[-.25,s*.5,0]}),glare([s*.31,.07,.665],.42,s,SC,{rot:[-.1,s*.42,0]}),limb([[s*.05,.2,.76,.09],[s*.34,.4,.62,.11],[s*.66,.42,.28,.06]],H2,{n:5}),limb([[s*.12,-.12,.74,.05],[s*.36,-.17,.6,.06],[s*.56,-.02,.4,.04]],PA,{n:4}));
    h.add(place(ear(s),[s*.42,.35,-.2],[-.12,s*-.2,s*-.42],[.8,.72,.8]),mesh(poly([[0,.05],[.05,-.05],[-.04,-.06]]),'#0b0a12',{at:[s*.07,.0,.79]}));for(let i=0;i<3;i++)h.add(aim(mesh(spike(.2,.55,{d:.3}),H2,{seed:i}),[s*.6,-.02-i*.12,.05],[s*1,-.3-i*.2,-.3]));}
  h.add(mesh(rock(.4,3,.1),'#1a0f1c',{at:[0,-.42,.28],scale:[1.15,.9,.9]}),mesh(hull([{z:-.3,h:[[0,-.6],[.4,-.55],[.46,-.72],[.3,-.86],[0,-.88]]},{z:.3,h:[[0,-.78],[.4,-.72],[.44,-.86],[.28,-1.0],[0,-1.02]]},{z:.66,h:[[0,-.86],[.18,-.84],[.2,-.94],[.1,-1.0],[0,-1.0]]}],{seed:6}),H2,{seed:6}));for(const s of [-1,1])h.add(limb([[s*.58,-.1,-.05,.12],[s*.52,-.7,.0,.12]],H2,{n:5}));
  h.add(fangs([0,-.2,.5],.92,11,.34,{bow:.24,seed:8,long:[2,8]}),fangs([0,-.82,.36],.76,10,.3,{dir:1,bow:.28,seed:9,long:[1,8]}));for(let i=0;i<3;i++)h.add(bar([(i-1)*.22,-.95,.6-Math.abs(i-1)*.15],[(i-1)*.23,-1.3-(i%2)*.2,.62-Math.abs(i-1)*.15],.03,'#9deaff',{r2:.008,kind:'glow'}));
  add(place(h,[0,3.7,1.0],[.2,-.05,.06],1.5));
  /* matted mane, scars and a second feed clutched in the shoulder */
  for(let i=0;i<15;i++){const a=(i/14-.5)*3.6;add(aim(mesh(spike(.42,1.0+(i%2)*.4,{d:.35}),i%3?H2:'#6e7288',{seed:i}),[Math.sin(a)*.85,3.45+Math.cos(a)*.35,-.15],[Math.sin(a)*1.1,.35+Math.cos(a)*.75,-.45]));}
  for(const s of [-1,1])for(let i=0;i<4;i++)add(mesh(ring(.27-i*.012,.03,{n:7}),'#c9ccd4',{at:[s*(1.55+i*.045),2.75-i*.13,.36+i*.05],rot:[1.2,s*.5,0]}));
  add(cracks([[[-1.35,3.05,.42],[-1.5,2.75,.62],[-1.7,2.55,.72]],[[1.4,3.0,.4],[1.62,2.7,.58]]],SC,.03));
  /* charging cable for a tail */
  add(mesh(tube(curve([[0,1.1,-1.1],[.9,.6,-1.6],[1.9,.9,-1.0],[2.05,1.9,-.6],[1.75,2.9,-.8],[2.0,3.7,-.7]],18).map(p=>[...p,.075]),{n:5}),'#c9ccd4'),place(group(mesh(box(.26,.36,.18),'#c9ccd4'),mesh(box(.16,.26,.08),C.steel,{kind:'metal',at:[0,.28,0]})),[2.02,3.85,-.68],[0,0,-.2]));
  const L=new PointLight('#4fd0ff',11,5);L.position.set(0,1.2,2.2);add(L);add(motes(16,.8,1.9,.8,4.8,'#8feaff',{size:.045}));
  return {root,az:.3,el:.1};}
