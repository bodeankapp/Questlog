/* The Shiny Object Magpie: a hunched carrion king of a bird, armoured in stolen treasure. This file is the example for the other bosses. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cracks,hull} from '../bosskit.js';
export const accent='#ffb52e';
export function build(){const K='#23222f',K2='#34354a',W='#cfc8b6',G=C.gold,root=group(),r=rng(4),add=(...m)=>root.add(...m);
  /* hunched body: heavy chest forward, back high */
  add(mesh(loft([{y:1.05,rx:.5,rz:.55,z:-.1},{y:1.5,rx:.95,rz:.95,z:0},{y:2.2,rx:1.22,rz:1.12,z:.12},{y:2.9,rx:1.12,rz:.95,z:.02},{y:3.35,rx:.62,rz:.6,z:.18}],{n:9,jag:.05,seed:2}),K,{seed:2}));
  for(let row=0;row<4;row++)for(let i=0;i<7;i++){const u=i/6-.5,y=2.95-row*.42;add(aim(mesh(spike(.42,.75,{d:.4,n:4}),row%2?W:'#b3ab99',{seed:row*9+i}),[u*1.5,y,1.02-Math.abs(u)*.7-row*.05],[u*.7,-1,.42]));}
  /* wings: cloak of blades, half spread */
  for(const s of [-1,1]){add(limb([[s*.85,3.05,-.1,.42],[s*1.75,3.55,-.25,.32],[s*2.35,2.75,.05,.2]],K2,{seed:5}));for(let i=0;i<9;i++){const u=i/8,x=s*(1.0+u*1.45),y=3.35-Math.abs(u-.5)*.5-u*.25,l=2.5-u*.9+(i%2)*.25;add(aim(mesh(spike(.52,l,{d:.18,n:4,bend:.15}),i%3===1?'#2c3f63':K,{seed:i+20,kind:i%3===1?'metal':'matte'}),[x,y,-.22+u*.28],[s*(.16+u*.62),-1,.1]));}
    for(let i=0;i<5;i++)add(aim(mesh(spike(.44,.95,{d:.3,n:4}),K2,{seed:i+40}),[s*(1.05+i*.3),3.5-i*.12,.12],[s*.5,-1,.35]));
    /* legs and talons */
    add(limb([[s*.5,1.45,0,.44],[s*.72,.85,.18,.26],[s*.62,.28,.1,.15]],K,{seed:6}));add(limb([[s*.62,.45,.1,.15],[s*.62,.12,.16,.17]],'#7d6a48',{seed:7}));for(const a of [-.6,0,.6,3.1])add(limb([[s*.62,.12,.16,.13],[s*.62+Math.sin(a)*.42,.13,.16+Math.cos(a)*.42,.1]],'#7d6a48',{seed:8}),horn([s*.62+Math.sin(a)*.42,.12,.16+Math.cos(a)*.42],[Math.sin(a),0,Math.cos(a)],.36,.09,'#1b1920',{curl:[0,-.5,0],rings:3}));}
  /* tail */
  for(let i=0;i<5;i++)add(aim(mesh(spike(.4,2.3,{d:.15}),i%2?'#2c3f63':K,{seed:i+60}),[(i-2)*.16,1.4,-.7],[(i-2)*.22,-.55,-1]));
  /* neck ruff, head low and forward */
  for(let i=0;i<11;i++){const a=(i/10-.5)*3.5;add(aim(mesh(spike(.5,.95,{d:.4}),i%2?K2:K,{seed:i+70}),[Math.sin(a)*.5,3.3,.35+Math.cos(a)*.3],[Math.sin(a),.12-Math.cos(a)*.35,Math.cos(a)*.5]));}
  const h=group();h.add(mesh(hull([{z:-.6,h:[[0,.42],[.34,.3],[.42,-.05],[.2,-.4],[0,-.42]]},{z:0,h:[[0,.58],[.44,.38],[.52,-.02],[.28,-.4],[0,-.44]]},{z:.45,h:[[0,.42],[.34,.26],[.36,-.05],[.2,-.28],[0,-.3]]}],{jag:.05,seed:3}),K,{seed:3}));
  h.add(mesh(hull([{z:.38,h:[[0,.34],[.27,.16],[.3,-.06],[.14,-.1],[0,-.1]]},{z:.95,h:[[0,.22],[.17,.06],[.18,-.1],[.08,-.13],[0,-.13]]},{z:1.5,h:[[0,-.02],[.07,-.12],[.06,-.24],[.03,-.28],[0,-.28]]},{z:1.62,h:[[0,-.26],[.012,-.3],[.012,-.36],[.01,-.38],[0,-.4]]}],{seed:4}),'#3a3640',{kind:'metal',seed:4}));
  h.add(place(mesh(hull([{z:.3,h:[[0,.05],[.22,.03],[.2,-.08],[.1,-.14],[0,-.15]]},{z:1.15,h:[[0,.03],[.08,.02],[.07,-.04],[.03,-.07],[0,-.08]]}],{seed:5}),'#2b2830',{kind:'metal',seed:5}),[0,-.2,0],[.42,0,0]));h.add(limb([[0,-.2,.35,.12],[0,-.3,.75,.08],[0,-.28,1.0,0]],'#a8402f',{seed:6}));
  for(const s of [-1,1]){h.add(glare([s*.36,.1,.36],.36,s,'#ffc93a',{rot:[0,s*.75,0]}));h.add(aim(mesh(spike(.3,.7,{d:.35}),K2,{seed:80}),[s*.2,.36,.42],[s*.75,.32,-.85]));}
  /* crooked stolen crown */
  const cr=group(mesh(ring(.4,.07,{n:9}),G,{kind:'metal',rot:[Math.PI/2,0,0]}));for(let i=0;i<7;i++){const a=i/7*6.283;cr.add(place(aim(mesh(spike(.2,.42+(i%2)*.2,{d:.4}),G,{kind:'metal',seed:i}),[Math.cos(a)*.4,0,Math.sin(a)*.4],[Math.cos(a)*.2,1,Math.sin(a)*.2])));if(i%2)cr.add(mesh(gem(.08,1.3),'#ff4a3a',{kind:'glow',at:[Math.cos(a)*.46,.08,Math.sin(a)*.46]}));}h.add(place(cr,[.08,.55,-.12],[-.12,.3,-.24]));
  add(place(h,[0,3.45,.75],[.24,-.1,.08],1.12));
  /* loot: chains, a glowing jewel it guards, coins and blades under its feet */
  for(let i=0;i<13;i++){const a=(i/12-.5)*2.5;add(mesh(ring(.13,.04,{n:6}),G,{kind:'metal',at:[Math.sin(a)*.95,2.75-Math.cos(a)*.75,.95+Math.cos(a)*.32],rot:[0,i%2?1.2:.2,a]}));}add(mesh(gem(.26,1.3),'#ffcf4a',{kind:'glow',at:[0,1.85,1.42]}),mesh(ring(.31,.06,{n:7}),G,{kind:'metal',at:[0,1.85,1.38]}));
  add(ground(2.1,'#4b4450'));for(let i=0;i<54;i++){const a=r()*6.283,q=Math.sqrt(r())*1.75;add(mesh(ring(.09,.055,{n:7,m:3}),i%5?G:C.steel,{kind:'metal',seed:i,at:[Math.cos(a)*q,.05+r()*.22*(1.8-q),Math.sin(a)*q*.8+.1],rot:[1.2+r()*.7,r(),r()]}));}
  add(place(group(mesh(plate([[-.07,0],[.07,0],[.06,1.1],[0,1.3],[-.06,1.1]],.05,{bevel:.015}),C.steel,{kind:'metal'}),mesh(plate([[-.26,-.05],[.26,-.05],[.2,.05],[-.2,.05]],.09),G,{kind:'metal'}),mesh(ring(.03,.05,{n:5}),C.leatherDark,{at:[0,-.18,0],scale:[1,3,1]})),[-1.35,.95,.6],[2.75,0,.35]));
  add(motes(16,1.6,2.6,.4,3.8,'#ffc23a',{size:.05}));
  return {root,az:.42,el:-.02};}
