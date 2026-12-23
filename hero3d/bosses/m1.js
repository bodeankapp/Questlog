/* Sock Drawer Gremlin, Keeper of Lost Plans: too big for the dresser it burst out of. */
import {THREE,C,rng,loft,box,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,fangs,claw,motes,ground,poly} from '../bosskit.js';
import {plank,brute,sock,chain,envelope} from './_small1.js';
export const accent='#b4e53a';
export function build(){const root=group(),r=rng(14),add=(...m)=>root.add(...m),S='#5f6b3a',S2='#454f2c',B='#8f8f5e',W='#84502d',W2='#613820',WD='#3a2115',G=C.brass;
  add(ground(1.95,'#47434a'));
  /* smashed dresser */
  add(mesh(box(2.4,1.5,1.35),'#1a100c',{at:[0,1.0,0]}));
  for(const s of [-1,1]){for(let i=0;i<3;i++)add(plank(.5,1.7+r()*.7,.13,i%2?W:W2,{seed:i+s*3+9,flat:0,at:[s*1.25,.3,-.48+i*.48],rot:[0,s*Math.PI/2,s*-.05]}));
    add(mesh(box(.24,1.85,.24),W2,{at:[s*1.22,1.05,.72],seed:3}),mesh(tube([[s*1.22,.34,.72,.19],[s*1.36,.18,.86,.2],[s*1.4,0,1.0,.13]],{n:5}),WD));for(let k=-1;k<2;k++)add(horn([s*1.4+k*.09,.08,1.02],[k*.4,0,1],.3,.07,C.bone,{curl:[0,-.4,0],rings:3}));
    for(let k=0;k<4;k++)add(mesh(gem(.055,1),G,{kind:'metal',at:[s*1.22,.45+k*.42,.86]}));add(mesh(box(.3,.12,.3),G,{kind:'metal',at:[s*1.22,.42,.72]}));}
  for(let i=0;i<5;i++)add(plank(.44,1.7+r()*.9,.12,i%2?W2:W,{seed:i+30,at:[-1+i*.5,.4,-.72],rot:[-.12,0,(i-2)*-.07]}));
  add(mesh(box(2.5,.16,.2),W,{at:[0,.36,.72]}),mesh(box(2.5,.13,.16),W2,{at:[0,1.03,.72]}));
  /* drawers: the open lips are lined with fangs, socks hang out as tongues */
  const drawer=(y,out,rot,sd)=>{const d=group(mesh(box(2.12,.56,.16),'#96623a',{seed:sd,jit:.13}),mesh(box(1.8,.36,.05),W2,{at:[0,0,.1],seed:sd+1}),mesh(plate([[-.09,-.1],[.09,-.1],[.11,.08],[0,.15],[-.11,.08]],.06),G,{kind:'metal',at:[0,0,.14]}),mesh(box(.045,.1,.02),'#120a08',{at:[0,-.01,.18]}),mesh(box(2.0,.4,.9),WD,{at:[0,-.06,-.5]}),mesh(box(2.2,.09,.22),W2,{at:[0,.29,0]}));
    for(const s of [-1,1])d.add(mesh(tube([[s*.78,.05,.1,.05],[s*.7,-.1,.26,.06],[s*.44,-.1,.26,.06],[s*.36,.05,.1,.05]],{n:5}),G,{kind:'metal'}),mesh(box(.16,.16,.05),G,{kind:'metal',at:[s*.98,.18,.1],rot:[0,0,.2]}));
    d.add(fangs([0,.3,.03],2.0,11,.34,{dir:1,bow:.02,seed:sd,long:[1,9,5]}));return place(d,[0,y,out],rot);};
  add(drawer(.66,.82,[0,0,0],4),drawer(1.42,1.12,[.16,-.05,-.07],8));
  add(fangs([0,1.99,.78],2.0,10,.3,{dir:-1,bow:.02,seed:6,long:[2,7]}));
  add(place(sock(.75,.2,'#a83a2c','#ddcba0',1),[-.62,1.7,1.36],[.08,-.9,.08]),place(sock(.55,.17,'#3f5f86','#d6c49a',3),[.2,1.66,1.38],[.05,.8,-.1]),place(sock(.42,.16,'#c08a35','#4b3a52',5),[.78,.93,1.05],[.05,.9,-.15]));
  /* hunched body */
  add(mesh(loft([{y:1.5,rx:.95,rz:.6,z:0},{y:2.1,rx:1.12,rz:.8,z:.08},{y:2.75,rx:1.42,rz:.98,z:.05},{y:3.35,rx:1.2,rz:.92,z:-.02},{y:3.8,rx:.62,rz:.55,z:.05}],{n:10,jag:.06,seed:3}),S,{seed:3,jit:.13}));
  for(let i=0;i<4;i++)for(const s of [-1,1])add(mesh(tube([[0,2.02+i*.2,.98,.05],[s*.4,2.08+i*.21,.93,.1],[s*.85,2.0+i*.24,.62,.04]],{n:5,seed:i}),B,{seed:i}));
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.5;add(aim(mesh(spike(.34,.75+(i%3)*.2,{d:.4,bend:-.12}),i%2?S2:WD,{seed:i}),[Math.sin(a)*.95,3.45+Math.cos(a)*.15,-.35],[Math.sin(a)*.8,1,-.55]));}
  /* arms: one crushes the dresser, one lifts what you were looking for */
  add(limb([[1.05,3.2,.1,.52],[1.75,2.5,.35,.4],[1.42,1.95,1.05,.3]],S,{seed:5}),claw([1.4,2.02,1.05],[-.05,-.75,.75],.95,S2,C.bone,{side:1,n:3,curl:.55}));
  add(limb([[-1.0,3.25,.1,.52],[-1.72,2.6,.4,.42],[-1.72,3.05,1.05,.3]],S,{seed:6}),claw([-1.72,3.0,1.05],[.02,1,.2],.88,S2,C.bone,{side:-1,n:3,curl:.75}));
  for(const s of [-1,1])for(let i=0;i<4;i++)add(aim(mesh(spike(.3,.5,{d:.4}),S2,{seed:i}),[s*(1.0+i*.16),3.55-i*.13,-.05],[s*.8,.8,-.3]));
  for(const [x,y,z,a] of [[1.6,2.32,.58,.5],[-1.9,2.88,.62,.1]])for(let i=0;i<3;i++)add(mesh(ring(.36-.01*i,.055,{n:8,m:4}),i%2?'#ddcba0':'#a83a2c',{at:[x,y+i*.085*(x<0?1:-1),z+i*.05],rot:[1.35,a,0]}));
  const key=(sc,c)=>{const g=group(mesh(ring(.16,.045,{n:7}),c,{kind:'glow'}),mesh(box(.07,.5,.05),c,{kind:'glow',at:[0,-.4,0]}),mesh(box(.17,.07,.05),c,{kind:'glow',at:[.09,-.6,0]}),mesh(box(.13,.07,.05),c,{kind:'glow',at:[.08,-.48,0]}));g.scale.setScalar(sc);return g;};
  add(mesh(ring(.3,.04,{n:9}),G,{kind:'metal',at:[-1.52,3.37,1.55],rot:[.2,.3,0]}),place(key(1.0,'#e2ff6a'),[-1.6,2.95,1.6],[0,.2,-.15]),place(key(.8,'#b4e53a'),[-1.3,3.05,1.58],[0,-.2,.35]));
  /* head, low between the shoulders */
  const h=brute({skin:S,skin2:S2,eye:'#c8f03c',jaw:.55,seed:5,wide:1.18,eyeW:.42,tl:.34,teeth:9});
  for(const s of [-1,1]){const e=group(mesh(plate([[0,-.2],[.5,-.02],[.9,.38],[1.35,1.0],[.85,.82],[.72,.6],[.55,.72],[.42,.5],[.2,.52],[0,.25]],.09,{bevel:.03}),S,{seed:9}),mesh(poly([[.1,-.02],[.5,.12],[1.05,.72],[.55,.45],[.12,.22]],.06),'#8b5a48'));if(s>0)e.add(mesh(ring(.12,.03,{n:6}),G,{kind:'metal',at:[.52,-.04,.02]}),mesh(poly([[.7,.66],[.86,.8],[.8,.5]],.07),'#1a120c'));const q=group(e);e.position.x=.55;e.rotation.set(.1,.35,.22);q.scale.x=s;h.add(place(q,[0,.12,-.15]));q.scale.x=s;
    h.add(horn([s*.36,.42,.2],[s*.35,1,.1],1.0,.17,'#cdbb8c',{curl:[s*-.1,.1,.35]}));}
  for(let i=0;i<5;i++)h.add(aim(mesh(spike(.2,.5,{d:.4}),WD,{seed:i}),[(i-2)*.14,.55,-.05-i%2*.1],[(i-2)*.25,1,-.6]));
  add(place(h,[.1,3.72,.98],[.14,.06,.06],1.36));
  /* scars and drool */
  for(let i=0;i<3;i++)h.add(mesh(tube([[.34+i*.13,.56-i*.03,.2,0],[.42+i*.12,.4-i*.03,.5,.026],[.5+i*.1,.22,.52,0]],{n:3}),'#b98a72'));
  /* trophies: rolled plans, keys */
  add(chain([-.85,2.95,.85],[.95,2.9,.85],11,.32,G,{s:.1}));for(const [x,y,c] of [[-.35,2.28,0],[.4,2.3,1]])add(place(group(mesh(tube([[-.25,0,0,.085],[.25,0,0,.085]],{n:6}),'#dcc99a'),mesh(tube([[-.05,0,0,.1],[.05,0,0,.1]],{n:6}),'#a83a2c')),[x,y,1.12],[0,0,c?.9:-1.0]));
  add(place(envelope(.42,.28,{seal:'#b4e53a',glow:1}),[-.95,.09,1.25],[-1.2,0,.4]),place(sock(.4,.17,'#5a7a46','#dcc99a',7),[1.0,.18,1.35],[-1.4,0,1.1]));
  add(motes(14,1.3,2.0,.6,4.4,accent,{size:.045}));
  return {root,az:.26,el:-.05,exposure:1.25};}
