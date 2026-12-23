/* Overcommitment Octopus: a kraken nailed full of signed promises, every arm already pulled somewhere else */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,fur,oval} from '../bosskit.js';
import {sm,chain,skull,bell,hourglass,deed,sword} from './_small3.js';
export const accent='#35c8ff';
export function build(){const R='#8e3440',R2='#5b2035',R3='#b5524a',P='#d3a489',root=group(),add=(...m)=>root.add(...m),r=rng(5);
  const skin=(x,y,z,q)=>q>.78?R3:q<.24?R2:null;
  /* mantle: a leaning, scarred bulk with ridges */
  add(fur(loft([{y:1.1,rx:.8,rz:.75},{y:1.6,rx:1.12,rz:1.0,z:.05},{y:2.15,rx:1.08,rz:.98,z:.1},{y:2.6,rx:.98,rz:.86,z:0},{y:3.1,rx:1.22,rz:1.05,z:-.22},{y:3.7,rx:1.3,rz:1.12,z:-.42},{y:4.3,rx:1.05,rz:.95,z:-.6},{y:4.8,rx:.62,rz:.6,z:-.72},{y:5.15,rx:.16,rz:.18,z:-.85}],{n:12,jag:.06,seed:3}),R,skin,{seed:3}));
  for(let i=0;i<5;i++)add(mesh(tube(sm([[(i-2)*.32,2.75,.72,.05],[(i-2)*.5,3.35,.74-Math.abs(i-2)*.13,.15],[(i-2)*.46,4.0,.5-Math.abs(i-2)*.12,.13],[(i-2)*.24,4.65,-.1,.04]],8),{n:5,jag:.12,seed:i}),i%2?R2:'#6f2740',{seed:i}));
  for(const s of [-1,1])for(let i=0;i<4;i++)add(horn([s*(.98-.12*i),3.15+i*.42,-.15-.13*i],[s*.9,.75,-.1],.75-.1*i,.17,P,{curl:[-s*.1,.5,0],seed:i}));
  /* brow, eyes, beak */
  for(const s of [-1,1]){add(place(fur(rock(.42,6,.14),R3,skin),[s*.5,2.52,.68],[.1,0,s*.35],[1.25,.55,.95]));add(glare([s*.44,2.2,1.09],.62,s,'#5fdcff',{rot:[-.05,s*.35,0],tilt:.32,h:.35}));add(aim(mesh(spike(.38,.95,{d:.5}),'#a0604e'),[s*.12,2.38,1.12],[s*.9,.42,-.12]));add(mesh(tube(sm([[s*.22,1.95,1.1,.05],[s*.52,1.84,1.03,.09],[s*.82,2.02,.72,.05]],6),{n:5}),R2));}
  add(cracks([[[-.75,3.3,.72],[-.52,2.95,.86],[-.6,2.62,1.02],[-.5,2.36,1.13]]],'#e9b49a',.05));
  add(mesh(ring(.43,.13,{n:10,m:5}),R2,{at:[0,1.48,1.0],scale:[1.1,.95,1]}),mesh(oval(.86,.72,10,0),'#120609',{at:[0,1.48,1.05]}));
  for(let i=0;i<14;i++){const a=i/14*6.283;add(horn([Math.cos(a)*.44,1.48+Math.sin(a)*.37,1.06],[-Math.cos(a),-Math.sin(a),.5],.24,.06,C.ivory,{rings:2,n:4,curl:[0,0,0],seed:i}));}
  add(place(mesh(hull([{z:0,h:[[0,.24],[.2,.12],[.22,-.04],[0,-.04]]},{z:.3,h:[[0,.14],[.12,.03],[.12,-.08],[0,-.06]]},{z:.5,h:[[0,-.14],[.02,-.18],[.02,-.24],[0,-.26]]}],{seed:2}),'#3a2f38',{kind:'metal'}),[0,1.52,.98]),place(mesh(hull([{z:0,h:[[0,0],[.18,.02],[.16,-.1],[0,-.16]]},{z:.32,h:[[0,.02],[.03,.02],[.03,-.02],[0,-.04]]}],{seed:2}),'#2a2229',{kind:'metal'}),[0,1.34,1.0],[.2,0,0]));
  /* arms: raised ones first (each clutches a promise), then the ones that carry the weight */
  const arm=(p,seed,up)=>{const q=sm(p,20);add(fur(tube(q,{n:7,jag:.06,seed}),R,skin,{seed}));for(let i=2;i<18;i++){const a=q[i],b=q[i+1],w=a[3];if(w<.05)continue;const T=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),n=new THREE.Vector3(up?-a[0]*.5:0,up?.1:-.15,1).projectOnPlane(T).normalize(),o=new THREE.Vector3().crossVectors(T,n);for(const s of [-1,1]){const k=[a[0]+n.x*w*.86+o.x*s*w*.42,a[1]+n.y*w*.86+o.y*s*w*.42,a[2]+n.z*w*.86+o.z*s*w*.42],m=mesh(tube([[0,0,0,w*.36],[0,w*.28,0,w*.3],[0,w*.14,0,0]],{n:6}),P,{seed:i,grad:0});add(aim(m,k,[n.x+o.x*s*.4,n.y+o.y*s*.4,n.z+o.z*s*.4]));}if(i%3===0)add(aim(mesh(spike(w*.7,w*1.3),R2),[a[0]-n.x*w*.7,a[1]-n.y*w*.7,a[2]-n.z*w*.7],[-n.x+T.x,-n.y+T.y,-n.z+T.z]));}};
  arm([[-.85,1.5,.3,.4],[-1.6,1.9,.5,.33],[-1.9,2.9,.4,.26],[-1.45,3.8,.45,.2],[-1.75,4.7,.35,.14],[-1.35,5.15,.4,.09],[-1.15,4.85,.5,.04]],11,1);
  arm([[.85,1.5,.3,.4],[1.65,2.0,.5,.33],[1.75,3.0,.3,.26],[1.5,4.0,.2,.2],[1.85,4.8,.2,.14],[1.5,5.35,.3,.09],[1.2,5.1,.4,.04]],12,1);
  arm([[-.6,1.3,.5,.36],[-1.25,1.05,1.15,.29],[-1.75,1.6,1.35,.22],[-1.65,2.35,1.3,.16],[-1.25,2.55,1.4,.09],[-1.15,2.3,1.5,.04]],13,1);
  arm([[.6,1.3,.5,.36],[1.3,1.1,1.1,.29],[1.8,1.75,1.2,.22],[1.62,2.5,1.2,.16],[1.2,2.7,1.35,.09],[1.12,2.45,1.45,.04]],14,1);
  arm([[-.4,1.1,.6,.38],[-.7,.4,1.2,.32],[-1.35,.22,1.4,.24],[-1.75,.3,1.0,.17],[-1.6,.62,.7,.1],[-1.35,.6,.85,.04]],15);arm([[.35,1.1,.6,.38],[.45,.42,1.3,.32],[.95,.2,1.7,.25],[1.6,.2,1.5,.17],[1.75,.4,1.05,.1],[1.5,.5,1.0,.04]],16);
  arm([[-.6,1.2,-.2,.4],[-1.3,.5,-.2,.34],[-1.9,.25,.2,.22],[-2.05,.5,.6,.1],[-1.9,.75,.6,.04]],17);arm([[.6,1.2,-.2,.4],[1.3,.5,-.2,.34],[1.9,.25,.1,.22],[2.1,.55,.4,.1],[1.95,.8,.45,.04]],18);
  /* what the arms promised */
  add(place(deed(.8,1.15,'#2d7fb8',3),[-1.2,4.78,.62],[.05,.1,.1]),mesh(tube([[-1.62,4.8,.6,.06],[-.8,4.72,.62,.06]],{n:6}),C.wood));
  const L=group(mesh(loft([{y:-.32,rx:.26,rz:.26},{y:.2,rx:.3,rz:.3}],{n:6}),'#8fe9ff',{kind:'glow'}),mesh(loft([{y:.18,rx:.38,rz:.38},{y:.34,rx:.3,rz:.3},{y:.5,rx:.06,rz:.06}],{n:6}),C.brass,{kind:'metal'}),mesh(loft([{y:-.42,rx:.32,rz:.32},{y:-.3,rx:.36,rz:.36}],{n:6}),C.brass,{kind:'metal'}));for(let i=0;i<6;i++){const a=i*1.047;L.add(mesh(tube([[Math.cos(a)*.31,-.34,Math.sin(a)*.31,.035],[Math.cos(a)*.34,.22,Math.sin(a)*.34,.035]],{n:4}),C.brass,{kind:'metal'}));}
  add(chain([[1.22,5.1,.42],[1.22,4.75,.45]],.07,C.brass),place(L,[1.22,4.25,.45],[0,.2,.08]));
  add(place(hourglass(.95,C.brass,'#5fdcff'),[-1.12,2.0,1.75],[.1,.2,.22]));
  add(place(bell(.85),[1.1,2.18,1.62],[0,0,-.2]));
  add(place(skull(.55,C.bone,'#5fdcff'),[-1.3,.95,1.35],[-.1,-.3,.2]));
  /* a weight chained to the front arm */
  add(chain([[.7,.55,1.45],[.35,.3,1.9],[.05,.42,1.75]],.09,C.iron),place(group(mesh(loft([{y:0,rx:.36,rz:.36},{y:.5,rx:.28,rz:.28}],{n:6}),'#4a5160',{kind:'metal'}),mesh(ring(.13,.05,{n:6}),C.iron,{kind:'metal',at:[0,.58,0]})),[-.05,.02,1.65]));
  /* deeds pinned into the flesh, a harpoon, barnacles */
  for(const [x,y,z,s,a,b] of [[.5,3.85,.75,.62,.3,-.18],[-.35,4.25,.52,.55,-.2,.2],[.05,3.2,.95,.5,0,-.08]]){add(place(deed(.8*s*1.3,1.1*s*1.3,x>0?'#b3262a':'#2d7fb8',Math.round(y*9)),[x,y,z],[-.28,a,b]),aim(mesh(spike(.09,.3),C.iron,{kind:'metal'}),[x,y-.02,z-.05],[0,.3,1]));}
  add(place(sword(1.5,.17),[-.55,4.75,.1],[-.35,0,-.45]));
  for(let i=0;i<16;i++){const a=r()*3.14,y=2.9+r()*1.5;add(mesh(loft([{y:0,rx:.1,rz:.1},{y:.1,rx:.055,rz:.055},{y:.05,rx:.03,rz:.03}],{n:5}),'#b8ab92',{seed:i,at:[Math.cos(a)*1.18,y,Math.sin(a)*1.0-.3],rot:[1.2,0,-Math.cos(a)]}));}
  add(ground(2.0,'#3f4654'));for(let i=0;i<12;i++)add(mesh(rock(.08+r()*.12,i),'#59606c',{at:[(r()-.5)*3.2,.05,1.0+r()*.5]}));
  add(motes(16,1.2,2,.5,5.2,accent,{size:.045}));return {root,az:.2,el:-.04};}
