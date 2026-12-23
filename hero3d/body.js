/* The hero's body: an original lean adventurer. Joints are groups; every limb hangs down -y from its joint.
   MEASURES (units, hero 3.2 tall, faces +z):
     joint       local origin                         what hangs there
     hips        y 1.60, body centre                  pelvis: y -.16..+.14, half width .27, half depth .17
     torso       hips +.12                            waist y0 (rx .23 rz .16) -> ribs y.42 (rx .33 rz .21) -> shoulders y.70 (rx .36 rz .19)
     neck/head   torso +.74 / head origin = chin      head: y 0..+.46, rx .19 rz .21, face at z +.2; eyes y .22
     armL/armR   torso (+-.385, .645, 0)                upper arm length .46, r .10 -> .08
     foreL/R     arm -.46                             forearm length .42, r .08 -> .055
     handL/R     fore -.42                            fist centre y -.09, r .085. Weapons are held in handR, grip along local z
     legL/R      hips (+-.15, -.08, 0)                thigh length .70, r .14 -> .10
     shinL/R     leg -.70                             shin length .66, r .105 -> .065
     footL/R     shin -.66                            sole y -.16, toe z +.30, heel z -.10, half width .085
     back        torso (0,.45,-.2)                    capes, quivers, shields, a weapon on the back
     belt        hips (0,.12,0)                       belts and pouches: rx .28 rz .19
   L = +x side (the hero's own left), R = -x side. */
import {THREE,C,loft,plate,mesh,group,cloth,place,rock,box} from './kit.js';
export function rig(){const J={},mk=(n,p,at)=>{const g=new THREE.Group();g.name=n;g.position.set(...at);J[n]=g;if(p)J[p].add(g);return g;};
  mk('root',null,[0,0,0]);mk('hips','root',[0,1.6,0]);mk('torso','hips',[0,.12,0]);mk('head','torso',[0,.8,.02]);mk('back','torso',[0,.45,-.2]);mk('belt','hips',[0,.12,0]);
  [['L',1],['R',-1]].forEach(([s,d])=>{mk('arm'+s,'torso',[d*.385,.645,0]);mk('fore'+s,'arm'+s,[0,-.46,0]);mk('hand'+s,'fore'+s,[0,-.42,0]);mk('leg'+s,'hips',[d*.15,-.08,0]);mk('shin'+s,'leg'+s,[0,-.70,0]);mk('foot'+s,'shin'+s,[0,-.66,0]);});
  /* resting pose: relaxed, ready, weight on one leg */
  J.armL.rotation.set(.10,0,.30);J.foreL.rotation.set(-.42,0,-.10);J.armR.rotation.set(-.06,0,-.34);J.foreR.rotation.set(-.55,0,.10);
  J.legL.rotation.set(-.10,.20,.10);J.shinL.rotation.set(.10,0,-.06);J.legR.rotation.set(.04,-.28,-.12);J.shinR.rotation.set(.06,0,.06);
  J.footL.rotation.set(0,.12,-.04);J.footR.rotation.set(-.1,-.12,.06);J.torso.rotation.set(.03,.06,0);J.head.rotation.set(.03,-.12,0);
  return J;}
/* named pieces, so gear can hide what it covers: face hair torso upper fore hand pelvis thigh shin foot scarf */
export function body(colors){const c={accent:colors.accent||C.orange,cloth:colors.cloth2||C.cloth,skin:C.skin,hair:C.hair},o={};const S=(n,a,...k)=>{(o[n]=o[n]||[]).push([a,group(...k)]);};
  /* head: faceted jaw, brow, nose; eyes sit in shadow */
  S('face','head',
    mesh(loft([{y:-.10,rx:.085,rz:.085},{y:.03,rx:.09,rz:.09}],{n:6}),c.skin,{grad:.35}),
    mesh(loft([{y:0,rx:.07,rz:.09,z:.07},{y:.07,rx:.13,rz:.155,z:.03},{y:.20,rx:.172,rz:.19},{y:.33,rx:.175,rz:.19,z:-.01},{y:.43,rx:.11,rz:.13,z:-.02}],{n:8,rot:Math.PI/8}),c.skin,{jit:.06,grad:.22}),
    mesh(loft([{y:.12,pts:[[-.032,.0],[.032,0],[0,.065]]},{y:.24,pts:[[-.018,0],[.018,0],[0,.02]]}]),'#c88f60',{at:[0,0,.17],jit:.03}),
    mesh(box(.27,.035,.05),C.hair,{at:[0,.265,.175],rot:[-.2,0,0]}),
    ...[-1,1].map(s=>mesh(box(.05,.026,.02),'#1d1712',{at:[s*.068,.222,.187]})),
    ...[-1,1].map(s=>mesh(box(.018,.02,.012),'#f3e8d0',{kind:'glow',at:[s*.062,.224,.198]})),
    mesh(box(.07,.012,.02),'#8a5338',{at:[0,.085,.176]}));
  S('hair','head',mesh(loft([{y:.20,rx:.195,rz:.205,z:-.035},{y:.36,rx:.205,rz:.215,z:-.03},{y:.49,rx:.12,rz:.13,z:-.03}],{n:8,rot:.2,jag:.05,seed:4}),c.hair,{jit:.14}),
    ...[[-.13,.40,.13,.5],[-.05,.43,.17,.25],[.05,.44,.17,-.2],[.13,.40,.13,-.5]].map((p,i)=>mesh(loft([{y:-.10,rx:.012,rz:.012,z:.03},{y:0,rx:.055,rz:.045},{y:.07,rx:.03,rz:.04,z:-.05}],{n:4,seed:i}),c.hair,{at:[p[0],p[1]-.02,p[2]],rot:[.1,0,p[3]],jit:.14,seed:i+9})));
  /* torso: linen shirt with an open collar, sleeves to the elbow */
  S('torso','torso',mesh(loft([{y:-.06,rx:.235,rz:.165},{y:.14,rx:.245,rz:.17},{y:.42,rx:.325,rz:.215},{y:.62,rx:.36,rz:.20},{y:.74,rx:.20,rz:.14},{y:.79,rx:.11,rz:.105}],{n:10,rot:.31,jag:.015}),c.cloth,{grad:.28}),
    mesh(plate([[-.075,.74],[.075,.74],[0,.48]],.02),c.skin,{at:[0,.02,.165],rot:[-.16,0,0]}));
  ['L','R'].forEach((s,i)=>{const d=i?-1:1;
    S('upper','arm'+s,mesh(loft([{y:-.47,rx:.10,rz:.10},{y:-.30,rx:.115,rz:.115},{y:-.04,rx:.13,rz:.13},{y:.07,rx:.075,rz:.09,x:-d*.03}],{n:7,rot:i*.4,jag:.03,seed:i+2}),c.cloth,{seed:i+3}));
    S('fore','fore'+s,mesh(loft([{y:-.42,rx:.052,rz:.055},{y:-.14,rx:.083,rz:.085},{y:.05,rx:.07,rz:.07}],{n:6,rot:i}),c.skin,{seed:i+5}),mesh(loft([{y:-.40,rx:.064,rz:.066},{y:-.30,rx:.072,rz:.074}],{n:6}),C.strap,{jit:.12}));
    S('hand','hand'+s,mesh(loft([{y:-.17,rx:.055,rz:.062},{y:-.10,rx:.075,rz:.085},{y:0,rx:.05,rz:.05}],{n:6,rot:.5,jag:.04,seed:i+8}),c.skin,{seed:i+7}),mesh(box(.035,.075,.04),c.skin,{at:[-d*.05,-.08,.06],rot:[.5,0,d*.3]}));
    S('thigh','leg'+s,mesh(loft([{y:-.72,rx:.095,rz:.10},{y:-.38,rx:.125,rz:.13},{y:-.05,rx:.15,rz:.155},{y:.08,rx:.12,rz:.14}],{n:7,rot:i*.3,jag:.03,seed:i+12}),C.moss,{seed:i+11,grad:.25}));
    S('shin','shin'+s,mesh(loft([{y:-.60,rx:.07,rz:.075},{y:-.22,rx:.10,rz:.11,z:-.012},{y:.04,rx:.095,rz:.10}],{n:7,rot:i*.3,jag:.03,seed:i+14}),C.moss,{seed:i+13,grad:.3}));
    S('foot','foot'+s,mesh(loft([{y:-.02,pts:[[.07,-.08],[.07,.05],[0,.09],[-.07,.05],[-.07,-.08],[0,-.11]]},{y:.12,pts:[[.075,-.075],[.075,.05],[0,.08],[-.075,.05],[-.075,-.075],[0,-.10]]}]),C.leatherDark),
      mesh(loft([{y:-.16,pts:[[.08,-.10],[.09,.12],[.045,.30],[-.045,.30],[-.09,.12],[-.08,-.10]]},{y:-.09,pts:[[.075,-.10],[.085,.12],[.04,.28],[-.04,.28],[-.085,.12],[-.075,-.10]]},{y:.01,pts:[[.06,-.08],[.06,.05],[.03,.10],[-.03,.10],[-.06,.05],[-.06,-.08]]}]),C.leather,{seed:i+17}));});
  S('pelvis','hips',mesh(loft([{y:-.20,rx:.20,rz:.15},{y:-.04,rx:.275,rz:.185},{y:.15,rx:.245,rz:.17}],{n:9,rot:.2,jag:.02}),C.moss,{grad:.3}));
  S('beltbase','belt',mesh(loft([{y:-.045,rx:.275,rz:.198},{y:.045,rx:.262,rz:.19}],{n:10,rot:.31}),C.strap,{jit:.12}),mesh(plate([[-.06,-.055],[.06,-.055],[.06,.055],[-.06,.055]],.03,{bevel:.008}),C.brass,{kind:'metal',at:[0,0,.2]}),mesh(box(.13,.14,.08,{top:.9}),C.leather,{at:[.2,-.07,.13],rot:[0,.7,0]}),mesh(box(.10,.11,.07,{top:.9}),C.leatherDark,{at:[-.21,-.06,.12],rot:[0,-.7,0]}));
  /* the scarf carries the player's accent colour */
  S('scarf','torso',mesh(loft([{y:.66,rx:.26,rz:.225,z:.01},{y:.74,rx:.235,rz:.215,z:.015},{y:.84,rx:.15,rz:.16}],{n:8,rot:.2,jag:.09,seed:6}),c.accent,{jit:.13}),mesh(cloth(.20,.50,{nx:3,ny:4,torn:.35,seed:3,wave:.05}),c.accent,{at:[.13,.70,-.19],rot:[.32,Math.PI+.25,.12],jit:.13}));
  return o;}
