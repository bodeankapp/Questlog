/* The People Pleaser: a bowing jester-servant with a sewn-on smile, a tray in front and a knife behind its back */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,fur,cloth} from '../bosskit.js';
import {eye,face,grin,sm,chain,skull,sword,hand,bell} from './_small3.js';
export const accent='#ff4f9e';
export function build(){let tgt;const A='#7a2f55',A2='#4a1f3c',Y='#b98a35',Y2='#84602a',W='#dccdb2',root=group(),legs=group(),up=group(),add=(...m)=>tgt.add(...m),r=rng(6);
  /* long legs in motley, bent at the knee, curled blade shoes */
  tgt=legs;for(const s of [-1,1]){const c=s>0?A:Y;add(limb([[s*.34,2.0,-.25,.31],[s*.72,1.15,.3,.2],[s*.6,.32,-.05,.13]],c,{seed:4}),mesh(rock(.23,3,.15),s>0?Y2:A2,{at:[s*.72,1.15,.36]}),aim(mesh(spike(.22,.5),C.bone),[s*.74,1.16,.5],[s*.5,.45,1]));for(let i=0;i<3;i++)add(mesh(ring(.16+.02*i,.035,{n:7}),W,{at:[s*(.61+.03*i),.42+.2*i,.0+.09*i],rot:[1.3,0,0]}));add(mesh(tube(sm([[s*.6,.28,-.15,.16],[s*.64,.17,.25,.2],[s*.7,.13,.75,.13],[s*.74,.42,1.08,.07],[s*.72,.66,.9,0]],10),{n:6}),s>0?Y:A,{seed:7}));add(place(bell(.24),[s*.72,.62,.9]));}
  legs.scale.y=1.32;up.position.y=.62;root.add(legs,up);tgt=up;
  /* hunched torso: tight ribs under a split coat */
  add(fur(loft([{y:1.75,rx:.5,rz:.42,z:-.3},{y:2.2,rx:.46,rz:.4,z:-.25},{y:2.8,rx:.78,rz:.62,z:-.1},{y:3.35,rx:1.0,rz:.78,z:0},{y:3.8,rx:.85,rz:.72,z:.05},{y:4.1,rx:.4,rz:.42,z:.2}],{n:10,jag:.04,seed:2}),A,(x,y,z,q)=>(x>0)!==(Math.floor(y*1.8)%2===0)?(q>.5?Y:Y2):q>.7?A2:null,{seed:2}));
  for(let i=0;i<5;i++)add(mesh(tube([[-.5+.02*i,2.35+i*.24,.32+i*.04,.03],[0,2.28+i*.24,.42+i*.075,.05],[.5+.02*i,2.35+i*.24,.32+i*.04,.03]],{n:4}),W),mesh(gem(.07,1),'#ff7ab8',{kind:'glow',at:[0,2.3+i*.24,.5+i*.075]}));
  /* slashed shoulder puffs, sleeve bands, dangling threads and a patched, stitched chest */
  for(const s of [-1,1]){for(let i=0;i<11;i++){const a=i/11*6.283;add(aim(mesh(spike(.36,.72+(i%2)*.16,{d:.4}),i%2?(s>0?Y:A):(s>0?A2:Y2),{seed:i}),[s*.92,3.72,.05],[s*(.75+.35*Math.cos(a)),Math.sin(a)*.95+.15,Math.cos(a)*.95]));}
    for(let i=0;i<4;i++){const x=s*(.3+.02*i),y=3.0+i*.17;add(mesh(tube([[x-.09,y-.03,.6+i*.05,.02],[x,y,.7+i*.05,.026],[x+.09,y+.05,.6+i*.05,.02]],{n:4}),'#1d0d14'));}}
  for(const [x,y,z,c] of [[-.5,2.95,.58,A],[.55,3.3,.72,Y],[-.55,3.45,.72,A2]])add(place(mesh(plate([[-.17,0],[0,-.24],[.17,0],[0,.24]],.05,{bevel:.015}),c),[x,y,z],[-.15,x*.9,0]));
  /* coat tails and spine of needles */
  for(let i=0;i<9;i++){const a=(i/8-.5)*4.6;add(aim(mesh(spike(.52,1.5+(i%2)*.35,{d:.16}),i%2?A2:i%4?A:Y2,{seed:i}),[Math.sin(a)*.42,2.2,-.25+Math.cos(a)*.32],[Math.sin(a)*.42,-1,Math.cos(a)*.3-.05]));}
  for(let i=0;i<5;i++)add(aim(mesh(spike(.2,.75),C.steel,{kind:'metal'}),[(i-2)*.1,2.9+i*.27,-.72+i*.04],[(i-2)*.2,.7,-1]));
  add(mesh(ring(.5,.09,{n:9}),Y2,{at:[0,2.12,-.26],rot:[1.5,0,0],scale:[1,.88,1]}));
  /* ruff of torn paper points */
  for(let i=0;i<17;i++){const a=i/17*6.283;add(aim(mesh(spike(.36,.85,{d:.22}),i%2?W:'#a99a80',{seed:i}),[Math.sin(a)*.36,3.92,.25+Math.cos(a)*.34],[Math.sin(a),-.2+(i%2)*.14,Math.cos(a)]));}
  /* masks for every guest, worn on the belt */
  const small=(s,smile,c,b)=>{const f=face({w:.62*s,h:.85*s,d:.3,nx:8,ny:10,color:c,dark:'#1a0c12',brow:.8,anger:smile?-.8:1.4});f.m.add(grin({w:.36*s,h:.12*s,curve:smile?.09*s:-.08*s,y:-.22*s,on:f.z,n:5}));if(b)f.m.add(cracks([[[.1*s,.4*s,f.z(0,.4*s)+.02],[.16*s,.2*s,f.z(.16*s,.2*s)+.03],[.08*s,.05*s,f.z(.08*s,.05*s)+.03]]],'#ff7ab8',.02));return f.m;};
  add(place(small(.95,1,W),[-.38,1.72,.35],[.1,-.35,.15]),place(small(.85,0,'#b98f86',1),[.32,1.62,.38],[.1,.4,-.18]),place(small(.75,1,'#c7a660'),[0,1.3,.42],[.15,0,.05]));
  /* four arms */
  const arm=(p,c,seed)=>{add(limb(p,c,{seed,muscle:.08}));const e=p[p.length-1],d=p[p.length-2],t=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];for(let i=0;i<7;i++){const a=i*.9;const m=aim(mesh(spike(.16,.34,{d:.25}),i%2?W:'#a99a80'),[d[0]+t[0]*.86,d[1]+t[1]*.86,d[2]+t[2]*.86],t);m.rotateY(a);m.rotateX(.75);add(m);}};
  arm([[-.85,3.55,.1,.31],[-1.5,2.1,.35,.2],[-1.12,2.25,1.35,.12]],Y,11);add(hand([-1.12,2.25,1.35],[.1,.45,1],.62,W,{side:-1,curl:.15,nail:'#5c2438'}));
  /* the tray with its gift */
  const tr=group(mesh(loft([{y:-.05,rx:.42,rz:.42},{y:0,rx:.72,rz:.72},{y:.08,rx:.78,rz:.78},{y:.03,rx:.62,rz:.62}],{n:12}),C.steel,{kind:'metal'}),place(small(.98,1,'#e8dcc4',1),[0,.42,.06],[-.25,.05,0]));for(let i=0;i<7;i++){const a=i*.9;tr.add(aim(mesh(spike(.12,.3),'#c02a5a'),[Math.cos(a)*.42,.06,Math.sin(a)*.42],[Math.cos(a),.5,Math.sin(a)]));}add(place(tr,[-1.0,2.78,1.75],[.12,0,.06]));
  arm([[.85,3.55,.1,.31],[1.35,2.65,.4,.2],[.5,2.75,1.0,.12]],A,12);add(hand([.5,2.75,1.0],[-1,.35,.1],.62,W,{side:1,curl:.35,nail:'#5c2438',roll:.6}));
  arm([[.75,3.75,-.3,.31],[1.55,4.25,-.55,.2],[1.6,5.25,-.35,.12]],Y,13);add(hand([1.6,5.2,-.35],[-.15,1,.1],.66,W,{side:-1,curl:.75,nail:'#5c2438'}));
  add(place(sword(1.75,.3,{metal:'#c9d2d8',trim:Y}),[1.42,5.72,-.05],[.35,-.2,1.95]));
  arm([[-.75,3.75,-.3,.31],[-1.6,3.7,-.3,.2],[-1.8,4.35,.3,.12]],A,14);add(hand([-1.8,4.3,.3],[.1,1,.1],.62,W,{side:1,curl:.7,nail:'#5c2438'}));add(mesh(tube([[-1.8,4.0,.5,.04],[-1.72,5.2,.5,.045]],{n:5}),Y2),place(small(1.15,0,'#b98f86'),[-1.7,5.45,.52],[0,.25,.1]));
  /* head: huge, tilted, smile cut from ear to ear */
  const h=group();h.add(mesh(loft([{y:-.85,rx:.4,rz:.4},{y:-.3,rx:.72,rz:.62},{y:.3,rx:.8,rz:.68},{y:.75,rx:.62,rz:.55},{y:1.0,rx:.2,rz:.2}],{n:9}),A2,{at:[0,0,-.32]}));
  const f=face({w:1.62,h:1.95,d:.36,jaw:.42,color:W,dark:'#3a1426',brow:1.5,cheek:1.8,nose:1.35,mouth:.3,anger:1.3,seed:5,paint:(u,v,q)=>Math.abs(Math.abs(u)-.4)<.09&&v<-.02&&v>-.3?'#7a1f45':Math.abs(u)>.62&&v<0&&v>-.3?'#c48a86':null});h.add(f.m);
  h.add(grin({w:1.42,h:.44,curve:.36,y:-.62,on:f.z,off:.03,n:14,color:'#e9d9a6',inside:'#2b0714',stitch:'#1d0d14',lip:'#7a1f3c',sharp:.45}));
  for(const s of [-1,1]){h.add(eye(f,.33,.1,.52,s,'#ff6ab0',{tilt:.46}));h.add(aim(mesh(spike(.22,.62,{d:.5}),A2),[s*.08,.3,f.z(.1,.3)+.05],[s*.85,.66,-.12]));
    h.add(mesh(tube([[s*.72,-.16,f.z(s*.6,-.2)-.02,.02],[s*.78,.35,.1,.02],[s*.7,.7,.0,.02]],{n:4}),'#1d0d14'));}
  /* cowl with three horned points */
  h.add(mesh(ring(.78,.12,{n:12}),Y,{at:[0,.12,-.05],scale:[1.05,1.22,1.3]}));const pt=(p,c,k)=>{h.add(fur(tube(sm(p,10),{n:7,jag:.05,seed:k}),c,(x,y,z,q)=>q>.7?(c===A?A2:Y2):null,{seed:k}));const e=p[p.length-1];h.add(place(bell(.42),[e[0],e[1]-.05,e[2]]));};
  pt([[-.45,.5,-.3,.5],[-.95,1.35,-.35,.34],[-1.4,1.6,-.2,.2],[-1.75,1.3,-.05,.05]],A,1);pt([[.45,.5,-.3,.5],[1.0,1.3,-.35,.34],[1.45,1.25,-.2,.2],[1.62,.7,-.05,.05]],Y,2);pt([[0,.7,-.35,.52],[.05,1.45,-.35,.34],[-.12,1.95,.05,.2],[-.2,1.7,.5,.05]],A,3);
  add(place(h,[0,4.42,.85],[.2,.08,-.16],.96));
  tgt=root;add(ground(1.75,'#51424c'));for(let i=0;i<9;i++)add(place(mesh(cloth(.22,.3,{nx:2,ny:2,seed:i}),i%2?'#8d2f55':W),[(r()-.5)*2.8,.05,.7+r()*.5],[-1.5,0,r()*6]));
  add(motes(14,1,1.8,.5,5.6,accent,{size:.045}));return {root,az:.2,el:-.03};}
