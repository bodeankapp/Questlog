/* The Tab Horde: a many-legged phalanx beast that hides behind seventy window shields. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly,hull,cracks} from '../bosskit.js';
export const accent='#3f86ff';
/* window shield, w x h, centred, faces +z */
function win(w,h,i,{eye=0,broke=0}={}){const c=['#7f8896','#5f7488','#8f7a52','#6a6f7c'][i%4],t=.07,b=Math.min(w,h)*.085,g=group(mesh(box(w,h,t),['#1d2a44','#23304a','#1a2338'][i%3],{seed:i,jit:.16,kind:'metal'}));
  g.add(mesh(box(b,h+b,.16),c,{kind:'metal',at:[-w/2,0,.03],seed:i}),mesh(box(b,h+b,.16),c,{kind:'metal',at:[w/2,0,.03],seed:i+1}),mesh(box(w,b,.16),c,{kind:'metal',at:[0,-h/2,.03],seed:i+2}),mesh(box(w+b*1.2,h*.19,.19),c,{kind:'metal',at:[0,h/2-h*.05,.04],seed:i+3}));
  /* the tabs that give it its name */
  for(let k=0;k<3;k++)g.add(mesh(plate([[-w*.14,0],[-w*.10,h*.11],[w*.10,h*.11],[w*.14,0]],.12),k===i%3?'#c9b98f':'#4a5468',{kind:'metal',at:[-w*.33+k*w*.27,h/2+h*.045,.02+k*.01],seed:k}));
  ['#e0483a','#e0a83a','#4fae5a'].forEach((q,k)=>g.add(mesh(gem(h*.034,1),q,{kind:'glow',at:[-w*.4+k*w*.09,h/2-h*.05,.15]})));g.add(mesh(box(w*.4,h*.05,.03),'#1d2333',{at:[w*.18,h/2-h*.05,.145]}));
  if(eye)g.add(glare([0,-h*.06,.1],w*.55,i%2?1:-1,'#6fb0ff',{h:.42}));else for(let k=0;k<3;k++)g.add(mesh(box(w*(.62-k*.13-(i%2)*.08),h*.04,.02),'#4f7fc8',{at:[-w*.08-k*w*.05,h*.17-k*h*.13,.05]}));
  if(broke){g.add(mesh(poly([[-.3,-.1],[-.05,.05],[0,.28],[.08,.06],[.34,.1],[.12,-.05],[.16,-.3],[0,-.1]].map(p=>[p[0]*w,p[1]*h]),.05),'#070a12',{jit:0}),...[[-.3,-.1],[0,.28],[.34,.1],[.16,-.3]].map(p=>mesh(tube([[0,0,.06,.016],[p[0]*w*.8,p[1]*h*.8,.06,.012],[p[0]*w*1.4,p[1]*h*1.35,.06,0]],{n:3}),'#8fc0ff',{kind:'glow'})));}
  for(const x of [-1,1])for(const y of [-1,1])g.add(mesh(gem(b*.55,.8),C.brass,{kind:'metal',at:[x*w/2,y*h/2,.12]}));return g;}
/* spear with a pointer-arrow head */
function spear(l,s=1,glow=0){const g=group(mesh(tube([[0,-l,0,.05],[0,0,0,.05]],{n:5}),'#6b4a30'),mesh(plate([[0,.85],[.42,.05],[.16,.08],[.22,-.24],[.07,-.28],[0,.02],[-.07,-.0],[-.3,-.12]],.11,{bevel:.04}),glow?'#d3dcea':'#aeb8c8',{kind:'metal',scale:s}),glow&&mesh(poly([[0,.62],[.2,.2],[0,.14],[-.14,.06]]),'#4f9bff',{kind:'glow',at:[0,.0,.09]}),mesh(ring(.075,.035,{n:6}),C.brass,{kind:'metal',at:[0,-.3,0],rot:[1.57,0,0]}));return g;}
export function build(){const root=group(),r=rng(77),add=(...m)=>root.add(...m),S='#4c4a63',S2='#34334a',L='#6d4227',G='#b48d48';
  add(ground(2.0,'#3f4152'));
  /* body and the pack of helmets behind it */
  add(mesh(loft([{y:.85,rx:1.0,rz:.8,z:-.2},{y:1.5,rx:1.3,rz:.95,z:-.15},{y:2.5,rx:1.4,rz:.95,z:-.1},{y:3.3,rx:1.15,rz:.8,z:0},{y:3.8,rx:.6,rz:.5,z:.15}],{n:10,jag:.06,seed:5}),S2,{seed:5}));
  /* six armoured legs */
  for(const s of [-1,1])for(let i=0;i<3;i++){const x=s*(.4+i*.42),z=.55-i*.5,fx=s*(.5+i*.62),fz=z+.35;add(limb([[x,1.1,z-.2,.3],[fx*1.12,1.05+i*.16,fz+.12,.21],[fx*1.12,.6,fz-.12,.14],[fx*1.22,.16,fz,.12]],S,{n:6,seed:i}),mesh(loft([{y:.16,rx:.17,rz:.18,x:s*.2*(.5+i*.4)},{y:.6,rx:.17,rz:.2,x:s*.1,z:-.1},{y:1.0+i*.14,rx:.25,rz:.25,x:s*.1,z:.1},{y:1.2+i*.14,rx:.08,rz:.08,x:s*.1,z:.16}],{n:6}),G,{kind:'metal',at:[fx*.97,0,fz+.03],seed:i}),aim(mesh(spike(.16,.45,{d:.6}),G,{kind:'metal'}),[fx*1.1,1.05+i*.14,fz+.2],[s*.3,.6,1]));for(let k=-1;k<2;k++)add(horn([fx*1.22+k*.08,.1,fz+.05],[k*.45,-.02,1],.34,.08,C.bone,{curl:[0,-.3,0],rings:3}));}
  /* spears of the ranks behind */
  [[-1.0,5.0,-.5,-.17],[-.55,5.6,-.65,-.08],[.75,5.55,-.65,.12],[1.2,4.95,-.5,.22]].forEach(([x,y,z,a],i)=>add(place(spear(3.2,.85),[x,y,z],[-.05,0,-a])));
  /* shield wall: overlapping rows, one or two with something looking through */
  const W=[[-.92,2.72,.78,.85,1.0,.16,1,0],[.98,2.72,.7,.9,.95,-.12,0,1],[-1.28,1.85,.5,.8,1.0,.1,0,1],[1.32,1.85,.42,.8,1.0,-.14,1,0],[.05,2.42,1.0,.95,.9,-.04,0,0],[-.62,1.5,1.08,1.05,1.1,.07,0,0],[.6,1.45,1.12,1.05,1.12,-.06,1,0],[-1.2,3.5,.12,.75,.85,.3,0,0],[1.25,3.5,.05,.75,.85,-.35,0,0],[-1.62,2.6,-.05,.7,.85,.28,0,0],[1.7,2.55,-.1,.7,.85,-.26,0,0],[-.95,4.25,-.45,.72,.8,.22,1,0],[.95,4.3,-.5,.72,.8,-.2,0,1],[-1.5,3.95,-.4,.6,.7,.4,0,1],[0,4.75,-.6,.8,.85,.05,0,0]];
  W.forEach(([x,y,z,w,h,a,e,b],i)=>add(place(win(w,h,i,{eye:e,broke:b}),[x,y,z],[-.16+(y<2?.22:0),x*.42,a])));
  /* thin eyes in the cracks between shields */
  for(const [x,y,z] of [[-.02,1.92,1.12],[-.02,1.02,1.0],[.45,3.12,.85]])for(const s of [-1,1])add(glare([x+s*.13,y,z+.12],.19,s,'#8fc0ff'));
  /* arms */
  add(limb([[1.05,3.35,.1,.42],[1.95,3.05,.3,.32],[1.85,3.85,.75,.24]],S,{seed:3}),claw([1.85,3.8,.75],[-.1,.6,.7],.72,S2,C.bone,{side:1,curl:.9}),place(spear(2.6,1.25,1),[1.85,5.2,1.1],[-.06,0,.04]));
  add(limb([[-1.05,3.35,.1,.42],[-1.7,2.7,.55,.32],[-1.3,2.05,1.25,.25]],S,{seed:4}),claw([-1.3,2.15,1.2],[.2,-.8,.6],.85,S2,C.bone,{side:-1,curl:.6}));
  for(const s of [-1,1])for(let i=0;i<3;i++)add(aim(mesh(plate([[-.4,0],[-.34,.4],[0,.62],[.34,.4],[.4,0]],.12,{bevel:.03}),i%2?S:G,{kind:'metal',seed:i}),[s*(.95+i*.24),3.72-i*.2,.12],[s*.8,.5,.1],s*1.0));
  /* helmeted head: closed bronze helm, tab crest */
  const h=group(mesh(rock(.55,3,.05),'#0b0c14',{at:[0,-.02,.05]}));h.add(mesh(hull([{z:-.62,h:[[0,.4],[.3,.3],[.42,0],[.36,-.4],[0,-.45]]},{z:-.1,h:[[0,.72],[.45,.5],[.62,0],[.56,-.5],[0,-.4]]},{z:.32,h:[[0,.62],[.42,.42],[.58,.12],[.5,.1],[0,.12]]},{z:.52,h:[[0,.42],[.28,.32],[.42,.16],[.3,.13],[0,.14]]}],{seed:4,jag:.03}),G,{kind:'metal',seed:4,jit:.13}));
  for(const s of [-1,1]){h.add(mesh(plate([[0,.16],[.3,.12],[.42,.2],[.44,-.5],[.2,-1.0],[.12,-.55],[.2,-.22],[.1,-.12],[.05,-.1]].map(p=>[p[0]*s,p[1]]),.1,{bevel:.025}),'#9c7738',{kind:'metal',at:[s*.12,.0,.5],rot:[0,s*.5,0]}),glare([s*.27,.04,.56],.36,s,'#6fb0ff',{rot:[0,s*.35,0]}),mesh(tube([[s*.03,.1,.72,.05],[s*.28,.24,.64,.08],[s*.58,.4,.4,.05],[s*.72,.55,.2,0]],{n:4}),'#d9b566',{kind:'metal'}));h.add(horn([s*.5,.3,-.05],[s*1,.35,.1],.95,.15,'#d8c9a0',{curl:[s*-.35,.75,.3]}));}
  h.add(mesh(tube([[0,.45,.58,.06],[0,.05,.72,.07],[0,-.32,.68,.02]],{n:4}),'#d9b566',{kind:'metal'}),fangs([0,-.3,.5],.5,6,.24,{long:[1,4],seed:3}),fangs([0,-.68,.46],.42,5,.2,{dir:1,seed:5}),mesh(hull([{z:-.2,h:[[0,.1],[.3,.1],[.36,0],[.2,-.12],[0,-.14]]},{z:.5,h:[[0,.06],[.2,.06],[.25,0],[.15,-.12],[0,-.14]]}],{}),S,{at:[0,-.72,0]}));
  for(let i=0;i<9;i++){const a=(i/8-.36)*2.7,c=[Math.sin(a)*-.62,Math.cos(a)*.66];h.add(place(group(mesh(plate([[-.13,0],[-.09,.5],[.09,.5],[.13,0]],.08,{bevel:.015}),i%3===1?'#6fa8ff':i%2?'#2f55a0':'#c9b98f',{kind:i%3===1?'glow':'matte',seed:i})),[0,c[1]+.02,c[0]+.02],[-(-a),Math.PI/2*0+.0,0]));}
  add(place(h,[0,3.78,.82],[.14,0,.04],1.18));
  add(motes(14,1.2,1.9,.4,5.2,accent,{size:.045}));
  return {root,az:.28,el:-.05,exposure:1.25};}
