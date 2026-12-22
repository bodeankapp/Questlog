/* The hero's body: an original stocky wanderer. Joints are groups; every limb hangs down -y from its joint.
   MEASURES (units; hero about 3.1 tall, stands on y 0, faces +z). Heavy, stylised proportions: big hands, boots and shoulders.
     joint       local origin                         what hangs there
     hips        y 1.44, body centre                  pelvis: y -.20..+.16, half width .32, half depth .23
     torso       hips +.12                            waist y0 (rx .30 rz .22) -> ribs y.46 (rx .42 rz .29) -> shoulders y.76 (rx .43 rz .25)
     head        torso (0,.90,.04), origin = chin     head: y 0..+.50, rx .21 rz .23, face at z +.21; eyes y .24. Neck y -.14..+.05 r .12
     armL/armR   torso (+-.46, .74, 0)                upper arm length .46, r .155 -> .125
     foreL/R     arm -.46                             forearm length .44, r .125 -> .095
     handL/R     fore -.44                            fist centre y -.11, r .125. Weapons are held in handR, grip along local z
     legL/R      hips (+-.18, -.10, 0)                thigh length .60, r .20 -> .15
     shinL/R     leg -.60                             shin length .56, r .15 -> .11
     footL/R     shin -.56                            sole y -.17, toe z +.36, heel z -.15, half width .13
     back        torso (0,.55,-.27)                   capes, quivers, shields, a weapon on the back
     belt        hips (0,.14,0)                       belts and pouches: rx .335 rz .25
   L = +x side (the hero's own left), R = -x side. */
import {THREE,C,loft,plate,mesh,group,cloth,place,rock,box,ring} from './kit.js';
export function rig(){const J={},mk=(n,p,at)=>{const g=new THREE.Group();g.name=n;g.position.set(...at);J[n]=g;if(p)J[p].add(g);return g;};
  mk('root',null,[0,0,0]);mk('hips','root',[0,1.44,0]);mk('torso','hips',[0,.12,0]);mk('head','torso',[0,.90,.04]);mk('back','torso',[0,.55,-.27]);mk('belt','hips',[0,.14,0]);
  [['L',1],['R',-1]].forEach(([s,d])=>{mk('arm'+s,'torso',[d*.46,.74,0]);mk('fore'+s,'arm'+s,[0,-.46,0]);mk('hand'+s,'fore'+s,[0,-.44,0]);mk('leg'+s,'hips',[d*.18,-.10,0]);mk('shin'+s,'leg'+s,[0,-.60,0]);mk('foot'+s,'shin'+s,[0,-.56,0]);});
  /* resting pose: feet planted wide, chest forward, arms away from the body, head a little down */
  J.torso.rotation.set(.07,.10,0);J.head.rotation.set(.05,-.16,0);
  J.armL.rotation.set(.12,0,.36);J.foreL.rotation.set(-.50,0,-.16);J.armR.rotation.set(-.02,0,-.40);J.foreR.rotation.set(-.55,0,.18);
  J.legL.rotation.set(-.16,.30,.20);J.shinL.rotation.set(.16,0,-.08);J.footL.rotation.set(0,.10,-.12);
  J.legR.rotation.set(.06,-.36,-.21);J.shinR.rotation.set(.08,0,.08);J.footR.rotation.set(-.14,-.10,.13);
  return J;}
/* named pieces, so gear can hide what it covers: face hair torso upper fore hand pelvis thigh shin foot scarf beltbase skirt */
export function body(colors){const c={accent:colors.accent||C.orange,skin:C.skin,hair:C.hair},o={};const S=(n,a,...k)=>{(o[n]=o[n]||[]).push([a,group(...k)]);};const sh='#7b7a5a',trou='#56583a',coat='#434a5c';
  /* head */
  S('face','head',mesh(loft([{y:-.16,rx:.12,rz:.12,z:-.03},{y:.06,rx:.125,rz:.125,z:-.02}],{n:7}),c.skin,{grad:.45}),
    mesh(loft([{y:0,pts:[[.06,.15],[-.06,.15],[-.12,.02],[-.09,-.10],[.09,-.10],[.12,.02]].reverse()},{y:.10,pts:[[.095,.185],[-.095,.185],[-.185,.03],[-.14,-.16],[.14,-.16],[.185,.03]].reverse()},{y:.24,pts:[[.105,.175],[-.105,.175],[-.205,.03],[-.16,-.19],[.16,-.19],[.205,.03]].reverse()},{y:.29,pts:[[.115,.205],[-.115,.205],[-.21,.03],[-.16,-.19],[.16,-.19],[.21,.03]].reverse()},{y:.44,pts:[[.08,.13],[-.08,.13],[-.15,.02],[-.11,-.14],[.11,-.14],[.15,.02]].reverse()}]),c.skin,{jit:.07,grad:.30}),
    mesh(loft([{y:.13,pts:[[.042,0],[0,.085],[-.042,0]].reverse()},{y:.27,pts:[[.022,0],[0,.03],[-.022,0]].reverse()}]),'#c98d5e',{at:[0,0,.178],jit:.04}),
    ...[-1,1].flatMap(s=>[mesh(box(.082,.04,.03),'#20170f',{at:[s*.068,.238,.176]}),mesh(box(.024,.026,.012),'#fff3d6',{kind:'glow',at:[s*.06,.238,.193]}),mesh(loft([{y:-.016,pts:[[-.055,0],[-.05,.035],[.05,.03],[.05,0]]},{y:.018,pts:[[-.05,0],[-.045,.02],[.045,.015],[.045,0]]}]),c.hair,{at:[s*.072,.288,.19],rot:[0,0,s*.16]}),mesh(loft([{y:0,rx:.02,rz:.035},{y:.10,rx:.026,rz:.045}],{n:5}),c.skin,{at:[s*.21,.19,.0]})]),
    /* short beard: gives the jaw weight */
    mesh(loft([{y:-.035,pts:[[.05,.15],[-.05,.15],[-.10,.03],[.10,.03]].reverse()},{y:.06,pts:[[.10,.20],[-.10,.20],[-.18,.03],[.18,.03]].reverse()},{y:.12,pts:[[.045,.205],[-.045,.205],[-.195,.04],[.195,.04]].reverse()}]),c.hair,{jit:.16}),mesh(box(.07,.014,.02),'#7a4a30',{at:[0,.112,.2]}));
  S('hair','head',mesh(loft([{y:.17,rx:.21,rz:.17,z:-.09},{y:.33,rx:.235,rz:.225,z:-.045},{y:.48,rx:.19,rz:.195,z:-.03},{y:.56,rx:.09,rz:.10,z:-.05}],{n:8,rot:.3,jag:.06,seed:4}),c.hair,{jit:.18}),
    ...[[-.17,.42,.13,.75,1],[-.07,.47,.18,.35,1.25],[.06,.49,.18,-.1,1.35],[.17,.43,.12,-.7,1.05],[-.12,.52,-.02,.5,1.1],[.10,.55,-.02,-.4,1.2],[0,.45,-.22,3.0,1.2],[.14,.36,-.2,3.4,1.1],[-.14,.36,-.2,2.8,1.1]].map((p,i)=>mesh(loft([{y:-.05,rx:.075,rz:.06},{y:.05,rx:.06,rz:.05,z:.02},{y:.17,rx:.006,rz:.006,z:.05}],{n:4,seed:i,rot:i}),c.hair,{at:[p[0],p[1],p[2]],rot:[p[2]>0?.75:-.3,0,p[3]],scale:p[4],jit:.18,seed:i+9})),
    mesh(loft([{y:-.10,rx:.04,rz:.04},{y:.02,rx:.055,rz:.055},{y:.07,rx:.03,rz:.03}],{n:5}),c.hair,{at:[0,.40,-.29],rot:[.9,0,0],jit:.18}));
  /* torso: thick linen shirt, padded vest over it with a diagonal strap */
  S('torso','torso',mesh(loft([{y:-.08,rx:.31,rz:.23},{y:.12,rx:.32,rz:.235},{y:.46,rx:.41,rz:.285},{y:.68,rx:.435,rz:.27},{y:.82,rx:.30,rz:.20},{y:.90,rx:.14,rz:.14}],{n:10,rot:.31,jag:.02}),sh,{grad:.35}),
    ...[-1,1].map(s=>mesh(loft([{y:-.12,pts:[[s*.05,.235],[s*.30,.13],[s*.345,-.05],[s*.24,-.20],[s*.04,-.245]]},{y:.20,pts:[[s*.06,.285],[s*.33,.17],[s*.375,-.05],[s*.27,-.235],[s*.04,-.275]]},{y:.50,pts:[[s*.115,.335],[s*.375,.21],[s*.445,-.03],[s*.32,-.27],[s*.05,-.325]]},{y:.78,pts:[[s*.19,.235],[s*.36,.15],[s*.42,-.02],[s*.32,-.20],[s*.07,-.24]]}].map(q=>({y:q.y,pts:s>0?q.pts:q.pts})),{cap:false}),coat,{jit:.12,grad:.3,seed:s+5})),
    mesh(plate([[-.47,.80],[-.36,.86],[.40,.02],[.32,-.08]],.05),C.leather,{at:[0,0,.315],rot:[-.05,0,0],jit:.12}),mesh(plate([[-.055,-.07],[.055,-.07],[.055,.07],[-.055,.07]],.03,{bevel:.01}),C.brass,{kind:'metal',at:[-.03,.40,.35],rot:[-.05,0,.80]}));
  ['L','R'].forEach((s,i)=>{const d=i?-1:1;
    S('upper','arm'+s,mesh(loft([{y:-.42,rx:.15,rz:.15},{y:-.30,rx:.185,rz:.18},{y:-.05,rx:.18,rz:.185},{y:.09,rx:.11,rz:.13,x:-d*.04}],{n:7,rot:i*.4,jag:.05,seed:i+2}),sh,{seed:i+3,jit:.12,grad:.3}),mesh(loft([{y:-.50,rx:.115,rz:.115},{y:-.36,rx:.13,rz:.13}],{n:7}),c.skin),
      /* layered shoulder flap */
      mesh(loft([{y:-.19,rx:.225,rz:.225,x:d*.02},{y:-.02,rx:.20,rz:.215},{y:.115,rx:.09,rz:.12,x:-d*.05}],{n:7,rot:.2,jag:.10,seed:i+31,cap:false}),coat,{seed:i+33,jit:.13}));
    S('fore','fore'+s,mesh(loft([{y:-.42,rx:.085,rz:.09},{y:-.16,rx:.13,rz:.13},{y:.05,rx:.115,rz:.115}],{n:7,rot:i}),c.skin,{seed:i+5}),
      /* leather bracer with straps */
      mesh(loft([{y:-.43,rx:.115,rz:.12},{y:-.30,rx:.128,rz:.133},{y:-.10,rx:.168,rz:.172}],{n:7,rot:.2,jag:.03,seed:i+6}),C.leatherDark,{jit:.14,seed:i+6}),...[-.16,-.29].map((y,k)=>mesh(loft([{y:y-.022,rx:.163-k*.022,rz:.168-k*.022},{y:y+.022,rx:.168-k*.022,rz:.173-k*.022}],{n:7,rot:.2}),C.strap,{jit:.12})));
    S('hand','hand'+s,mesh(loft([{y:-.235,rx:.075,rz:.085},{y:-.16,rx:.118,rz:.125},{y:-.06,rx:.115,rz:.12},{y:.03,rx:.085,rz:.09}],{n:6,rot:.5,jag:.04,seed:i+8}),C.leather,{seed:i+7,jit:.12}),...[-1,0,1].map(k=>mesh(box(.045,.10,.06),c.skin,{at:[k*.052,-.205,.085],rot:[.5,0,0],seed:k+4})),mesh(box(.055,.12,.06),c.skin,{at:[-d*.095,-.12,.075],rot:[.6,0,d*.35]}));
    /* baggy trousers gathered above the boots, knee wrap */
    S('thigh','leg'+s,mesh(loft([{y:-.62,rx:.165,rz:.17},{y:-.42,rx:.215,rz:.21},{y:-.10,rx:.225,rz:.235},{y:.10,rx:.17,rz:.20}],{n:8,rot:i*.3,jag:.05,seed:i+12}),trou,{seed:i+11,grad:.35,jit:.13}));
    S('shin','shin'+s,mesh(loft([{y:-.50,rx:.115,rz:.12},{y:-.26,rx:.165,rz:.17},{y:-.05,rx:.18,rz:.185},{y:.08,rx:.16,rz:.165}],{n:7,rot:i*.3,jag:.05,seed:i+14}),trou,{seed:i+13,grad:.35,jit:.13}),mesh(loft([{y:-.10,rx:.186,rz:.196},{y:.04,rx:.182,rz:.192}],{n:7,rot:i*.3,jag:.04,seed:i+15}),C.linen,{jit:.12}));
    /* chunky boots with folded cuffs */
    S('foot','shin'+s,mesh(loft([{y:-.60,rx:.13,rz:.14},{y:-.42,rx:.14,rz:.15},{y:-.22,rx:.185,rz:.19}],{n:7,rot:.25,jag:.03,seed:i+20}),C.leather,{jit:.13,seed:i+21}),mesh(loft([{y:-.33,rx:.225,rz:.23},{y:-.24,rx:.232,rz:.238},{y:-.17,rx:.19,rz:.195}],{n:7,rot:.25,jag:.10,seed:i+22}),'#a87443',{jit:.13,seed:i+23}),mesh(loft([{y:-.50,rx:.15,rz:.162},{y:-.45,rx:.152,rz:.164}],{n:7,rot:.25}),C.strap));
    S('foot','foot'+s,mesh(loft([{y:-.17,pts:[[.10,-.15],[.13,.10],[.10,.34],[-.10,.34],[-.13,.10],[-.10,-.15]].reverse()},{y:-.115,pts:[[.105,-.155],[.135,.10],[.105,.35],[-.105,.35],[-.135,.10],[-.105,-.155]].reverse()}]),'#2f2118'),mesh(loft([{y:-.115,pts:[[.095,-.14],[.125,.10],[.09,.33],[-.09,.33],[-.125,.10],[-.095,-.14]].reverse()},{y:-.02,pts:[[.10,-.14],[.125,.09],[.075,.28],[-.075,.28],[-.125,.09],[-.10,-.14]].reverse()},{y:.10,pts:[[.10,-.13],[.115,.05],[.06,.14],[-.06,.14],[-.115,.05],[-.10,-.13]].reverse()}]),C.leatherDark,{seed:i+17,jit:.13}));});
  S('pelvis','hips',mesh(loft([{y:-.24,rx:.24,rz:.19},{y:-.06,rx:.33,rz:.24},{y:.18,rx:.315,rz:.235}],{n:9,rot:.2,jag:.02}),trou,{grad:.3}));
  /* torn coat skirt in four panels, linen loincloth in front */
  S('skirt','belt',...[[.27,.17,.85,.44,.66],[-.27,.17,-.85,.44,.60],[.26,-.16,2.35,.46,.72],[-.26,-.16,-2.35,.46,.78]].map((p,i)=>mesh(cloth(p[3],p[4],{nx:4,ny:4,torn:.34,flare:.5,bow:.07,wave:.05,seed:i+40}),coat,{at:[p[0],-.01,p[1]],rot:[-.30,p[2],0],seed:i+41,jit:.15,grad:.3})),
    mesh(cloth(.24,.60,{nx:3,ny:4,torn:.18,flare:.15,bow:.02,wave:.03,seed:50}),C.linen,{at:[0,-.02,.262],rot:[-.13,0,0],jit:.10}),mesh(plate([[-.13,0],[-.08,.05],[-.03,0],[.03,.05],[.08,0],[.13,.05],[.13,.0],[.08,-.05],[.03,0],[-.03,-.05],[-.08,0],[-.13,-.05]],.012),c.accent,{at:[0,-.46,.335],rot:[-.13,0,0]}));
  S('beltbase','belt',mesh(loft([{y:-.075,rx:.352,rz:.268},{y:.065,rx:.335,rz:.255}],{n:10,rot:.31}),C.leather,{jit:.14}),mesh(plate([[-.10,-.09],[.10,-.09],[.10,.09],[-.10,.09]],.035,{bevel:.012}),C.bone,{kind:'metal',at:[0,0,.272]}),mesh(plate([[-.05,-.045],[.05,-.045],[.05,.045],[-.05,.045]],.045),C.leatherDark,{at:[0,0,.276]}),
    ...[[.255,.16,.75,.19],[-.255,.16,-.75,.19],[-.355,-.03,-1.6,.16]].flatMap(([x,z,ry,w],i)=>[mesh(box(w,.21,.13,{top:.92}),C.leather,{at:[x,-.105,z],rot:[0,ry,0],seed:i+60,jit:.13}),mesh(box(w+.025,.085,.15,{top:.86}),C.leatherDark,{at:[x,-.025,z],rot:[0,ry,0],seed:i+63}),mesh(box(.03,.05,.16),C.brass,{kind:'metal',at:[x,-.085,z],rot:[0,ry,0]})]));
  /* mantle and scarf in the player's accent colour, torn tails blowing back */
  S('scarf','torso',mesh(loft([{y:.60,rx:.43,rz:.34,z:.01},{y:.74,rx:.42,rz:.335,z:.01},{y:.86,rx:.29,rz:.27,z:.02},{y:.965,rx:.215,rz:.225,z:.02}],{n:9,rot:.2,jag:.10,seed:6,cap:false}),c.accent,{jit:.16,grad:.3}),mesh(loft([{y:.85,rx:.265,rz:.265,z:.03},{y:.93,rx:.275,rz:.285,z:.035},{y:1.0,rx:.20,rz:.215,z:.02}],{n:8,rot:.5,jag:.09,seed:16,cap:false}),c.accent,{jit:.16,seed:12}),
    mesh(cloth(.30,.85,{nx:3,ny:6,torn:.35,flare:.5,seed:3,wave:.10,bow:.03}),c.accent,{at:[.20,.86,-.25],rot:[.85,Math.PI-.55,.25],jit:.16}),mesh(cloth(.22,.62,{nx:3,ny:5,torn:.4,flare:.4,seed:13,wave:.09,bow:.03}),c.accent,{at:[.08,.86,-.27],rot:[.62,Math.PI-.15,.1],jit:.16,seed:14}));
  return o;}
