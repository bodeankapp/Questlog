/* The Old Grudge: a knuckle-walking stone brute, bent under the boulder it refuses to put down */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,cracks,hull,fur} from '../bosskit.js';
import {eye,face,grin,sm,chain,skull,sword,tuft} from './_small3.js';
export const accent='#ff6a24';
export function build(){const H='#7a6a58',H2='#574a40',H3='#94826a',M='#5f6f35',M2='#46552b',S='#6a6a70',S2='#4c4d56',root=group(),add=(...m)=>root.add(...m),r=rng(12);
  const hide=(x,y,z,q)=>q>.75?H3:q<.25?H2:null,stone=(x,y,z,q)=>q>.8?'#83828a':q<.3?S2:null;
  /* short legs, heavy trunk leaning forward */
  for(const s of [-1,1]){add(fur(tube(sm([[s*.55,1.5,-.45,.55],[s*.95,1.0,-.1,.48],[s*.85,.45,-.35,.33],[s*.88,.15,-.2,.38]],8),{n:8,jag:.08,seed:3}),H,hide,{seed:3}));for(let i=0;i<3;i++)add(horn([s*.88+(i-1)*.22,.16,.08],[(i-1)*.25,.05,1],.36,.14,'#3a3029',{curl:[0,-.4,0],rings:3}));add(mesh(ring(.4,.09,{n:8}),'#5c5148',{kind:'metal',at:[s*.86,.5,-.32],rot:[1.4,0,0]}));}
  add(fur(loft([{y:1.1,rx:.8,rz:.7,z:-.4},{y:1.6,rx:1.0,rz:.85,z:-.25},{y:2.2,rx:1.25,rz:1.0,z:0},{y:2.8,rx:1.45,rz:1.02,z:.1},{y:3.25,rx:1.2,rz:.85,z:-.05},{y:3.5,rx:.6,rz:.5,z:-.2}],{n:11,jag:.06,seed:2}),H,hide,{seed:2}));
  /* old wounds that never closed */
  add(cracks([[[-.75,2.75,.98],[-.45,2.4,1.1],[-.55,2.1,1.06],[-.2,1.75,.86]],[[.35,2.5,1.12],[.5,2.2,1.05],[.35,1.95,.98]],[[-.2,2.3,1.12],[.1,2.1,1.08]]],'#ff8a3a',.06));
  for(let i=0;i<5;i++)add(mesh(tube([[-.86+i*.14,2.72-i*.17,1.02,.03],[-.7+i*.14,2.66-i*.17,1.17,.035],[-.5+i*.14,2.6-i*.17,1.1,.03]],{n:4}),'#2b221d'));
  /* arms: tree-thick, knuckles on the floor */
  for(const s of [-1,1]){add(fur(tube(sm([[s*1.05,2.95,0,.66],[s*1.62,2.4,.35,.55],[s*1.68,1.6,.75,.42],[s*1.42,.75,.95,.5],[s*1.36,.45,1.05,.42]],10),{n:9,jag:.08,seed:5+s}),H,hide,{seed:5}));
    add(fur(rock(.72,8+s,.18),S,stone,{at:[s*1.28,3.05,.02],scale:[1.05,.9,1.05]}));for(let i=0;i<3;i++)add(aim(mesh(spike(.46,.72,{n:5}),i%2?S2:S,{seed:i}),[s*(1.35+.12*i),3.35-.28*i,.1+.12*i],[s*(.55+.35*i),.9-.4*i,.15]));
    add(tuft([s*1.3,3.55,.35],[s*.3,-.6,.8],9,.55,.17,[M,M2,'#7a8a42'],{seed:3+s}));
    for(let i=0;i<4;i++){const x=s*1.36+(i-1.5)*.23;add(fur(tube([[x,.52,1.2,.17],[x,.34,1.5,.19],[x,.12,1.42,.15],[x,.1,1.15,.1]],{n:6,jag:.08,seed:i}),H3,hide),aim(mesh(spike(.18,.26),C.bone),[x,.4,1.62],[0,.35,1]));}
    for(let i=0;i<4;i++)add(aim(mesh(ring(.52-.03*i,.065,{n:9}),'#4a4038',{kind:'metal',seed:i}),[s*(1.62-.05*i),1.5-.2*i,.8+.04*i],[-s*.25,-1,.25]).rotateX(1.57));add(aim(mesh(spike(.3,.75),'#8b8f94',{kind:'metal'}),[s*1.95,1.35,.75],[s*.8,.5,.1]));}
  /* the boulder: carved with tallies, chained on, weapons still in it */
  const b=group(fur(loft([{y:-.9,rx:.7,rz:.6},{y:-.45,rx:1.35,rz:1.05},{y:.2,rx:1.52,rz:1.2},{y:.85,rx:1.3,rz:1.05,x:.05},{y:1.35,rx:.8,rz:.7,x:.12},{y:1.55,rx:.2,rz:.2,x:.15}],{n:10,jag:.09,seed:7}),S,stone,{seed:7}));
  for(let i=0;i<7;i++)b.add(fur(rock(.3+r()*.2,i+3,.25),i%2?S:S2,stone,{at:[Math.cos(i*.95)*1.2,-.2+r()*1.2,.35+Math.sin(i*.95)*.55]}));
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;b.add(tuft([Math.sin(a)*1.0,1.05+(i%3)*.12,Math.cos(a)*.75],[Math.sin(a)*.5,-.8,.6],6,.55,.16,[M,M2,'#7a8a42'],{seed:i}));}
  for(let i=0;i<6;i++){const x=-.35+i*.17;b.add(mesh(tube([[x,.52,1.17,.02],[x+.03,.3,1.23,.035],[x,.05,1.24,0]],{n:4}),i===5?'#ff8a3a':'#2b2a30',{kind:i===5?'glow':'matte'}));}b.add(mesh(tube([[-.45,.1,1.25,.02],[0,.3,1.26,.035],[.38,.48,1.18,0]],{n:4}),'#2b2a30'));
  for(const [x,y,z,a,c,l,w] of [[-.75,1.75,.1,.1,.42,1.6,.26],[.1,2.15,.05,-.1,-.08,1.5,.3],[.85,1.7,.1,.05,-.5,1.7,.24]])b.add(place(sword(l,w,{metal:'#8d8a86',trim:'#8a5a34'}),[x,y,z],[a,.3,c]));
  /* axe and arrows */
  b.add(place(group(mesh(tube([[0,-.2,0,.06],[0,1.3,0,.05]],{n:5}),C.wood),mesh(plate([[-.05,.25],[.05,-.02],[.5,-.2],[.62,.25],[.45,.62]],.1,{bevel:.03}),'#8d8a86',{kind:'metal'})),[1.15,1.2,.35],[.4,.2,-1.0]));
  for(const [x,y,c] of [[-1.15,1.0,.75],[-1.32,.65,.95],[-.4,1.4,.25]])b.add(place(group(mesh(tube([[0,-.2,0,.03],[0,.95,0,.03]],{n:4}),C.wood),mesh(plate([[-.11,.95],[0,.75],[.11,.95],[.11,1.2],[0,1.05],[-.11,1.2]],.03),'#b0452a')),[x,y,.4],[.35,0,c]));
  add(place(b,[0,4.1,-.45],[.12,.1,-.07]));
  add(chain([[-1.25,2.6,.85],[-1.3,3.5,.75],[-.85,4.3,.85],[.1,4.75,.85],[1.05,4.85,.45]],.15,'#7a6656'),chain([[1.25,2.6,.85],[1.4,3.4,.75],[1.35,4.2,.55],[1.1,4.9,.2]],.15,'#7a6656'),chain([[-1.2,2.55,.9],[-.5,2.05,1.2],[.4,2.0,1.22],[1.2,2.55,.9]],.13,'#7a6656'));
  /* head: sunk between the shoulders, under the stone */
  const h=group();h.add(fur(loft([{y:-.7,rx:.55,rz:.5},{y:-.2,rx:.8,rz:.65},{y:.3,rx:.76,rz:.62},{y:.7,rx:.45,rz:.42}],{n:9,jag:.05}),H2,hide,{at:[0,0,-.35]}));
  const f=face({w:1.5,h:1.6,d:.34,jaw:.82,color:H3,dark:'#1d1410',brow:2.4,cheek:1.7,nose:.75,sock:1.5,anger:1.6,seed:6,paint:(u,v,q)=>v>.42?(q>.4?M2:M):q>.78?H:q<.18?H2:null});h.add(f.m);
  h.add(place(fur(hull([{z:-.4,h:[[0,.12],[.62,.16],[.7,-.1],[.42,-.34],[0,-.36]]},{z:.25,h:[[0,.05],[.52,.12],[.56,-.1],[.34,-.32],[0,-.34]]},{z:.5,h:[[0,.02],[.3,.06],[.32,-.1],[.2,-.24],[0,-.26]]}],{jag:.05,seed:4}),H,hide,{seed:4}),[0,-.62,.25]));
  h.add(fangs([0,-.55,.72],.85,8,.24,{dir:1,bow:.06,seed:3,color:'#d6c597'}));h.add(mesh(tube([[-.5,-.44,.5,.06],[0,-.4,.7,.09],[.5,-.44,.5,.06]],{n:5}),'#241512'));
  for(const s of [-1,1]){h.add(horn([s*.52,-.58,.58],[s*.5,1,.3],.72,.13,C.bone,{curl:[-s*.15,.2,-.1]}));h.add(eye(f,.31,.06,.48,s,'#ff9a3a',{lift:.05}));h.add(place(fur(rock(.32,4,.15),S,stone),[s*.36,.38,.5],[.2,0,s*.38],[1.35,.45,.8]));h.add(horn([s*.6,.35,-.1],[s*1,.35,.1],.95,.2,'#8a7a60',{curl:[-s*.3,.8,.35]}));}
  h.add(tuft([0,-.9,.45],[0,-1,.25],16,.75,.2,[M,M2,'#7a8a42','#6b5a40'],{fan:.45,seed:8}));h.add(mesh(ring(.13,.035,{n:7}),C.brass,{kind:'metal',at:[0,-.3,f.z(0,-.25)+.02]}));
  add(place(h,[0,2.95,1.12],[.14,0,.05],1.08));
  add(ground(2.15,'#4c463f'));for(let i=0;i<16;i++)add(fur(rock(.08+r()*.16,i,.25),S,stone,{at:[(r()-.5)*3.6,.06,.4+r()*1.2]}));add(place(sword(1.1,.2,{metal:'#8d8a86',trim:'#8a5a34'}),[.35,.95,1.25],[.2,.4,.2]));
  add(motes(14,1.4,2.1,.3,5.2,accent,{size:.05}));return {root,az:.24,el:-.05};}
