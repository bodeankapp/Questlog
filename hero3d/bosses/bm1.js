/* Echo of the Missed Call: a scorpion grown out of a dead rotary telephone. The dial is its throat, the receiver its sting. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,fangs,box,poly,oval,cracks} from '../bosskit.js';
import {curve,coil,beam,arcPlate,waves,shards} from './_beyond.js';
export const accent='#35f59a';
function receiver(col,B,s=1){const g=group(mesh(tube(curve([[-1.02,0,0],[-.55,.4,-.12],[0,.52,-.16],[.55,.4,-.12],[1.02,0,0]],8,u=>.2+.05*Math.cos(u*12.5)),{n:7,seed:3}),col,{kind:'metal',seed:3}));
  for(const q of [-1,1]){const c=group(mesh(loft([{y:-.42,rx:.5,rz:.5},{y:-.3,rx:.56,rz:.56},{y:.02,rx:.4,rz:.4},{y:.26,rx:.2,rz:.2}],{n:9,jag:.02,seed:q+4}),col,{kind:'metal',seed:q+4}),mesh(ring(.5,.05,{n:9}),B,{kind:'metal',at:[0,-.36,0],rot:[1.57,0,0]}),mesh(oval(.8,.8,9),'#0a1210',{at:[0,-.435,0],rot:[1.57,0,0]}),mesh(oval(.34,.34,7),accent,{kind:'glow',at:[0,-.45,0],rot:[1.57,0,0]}));
    for(let i=0;i<9;i++){const a=i/9*6.283;c.add(aim(mesh(spike(.17,.42+(i%3)*.1,{d:.6}),C.bone,{seed:i}),[Math.cos(a)*.42,-.4,Math.sin(a)*.42],[-Math.cos(a)*.35,-1,-Math.sin(a)*.35]));}
    g.add(place(c,[q*1.05,-.05,0],[0,0,q*.22]));}
  return place(g,null,null,s);}
export function build(){const K='#6b2c2b',K2='#48232a',B='#b98f45',I='#d8cba6',D='#2b2229',root=group(),add=(...m)=>root.add(...m),r=rng(3);
  /* the bakelite body: flared foot, narrow neck */
  add(mesh(loft([{y:1.0,rx:.85,rz:.8,sq:.7,z:-.1},{y:1.22,rx:1.3,rz:1.12,sq:.7},{y:1.5,rx:1.28,rz:1.1,sq:.7},{y:2.3,rx:1.0,rz:.78,sq:.6,z:-.18},{y:3.1,rx:.95,rz:.66,sq:.6,z:-.24},{y:3.45,rx:.66,rz:.45,sq:.5,z:-.34}],{n:12,rot:.26,jag:.02,seed:2}),K,{kind:'metal',seed:2}));
  add(mesh(loft([{y:1.26,rx:1.36,rz:1.18,sq:.7},{y:1.36,rx:1.37,rz:1.19,sq:.7}],{n:12,rot:.26}),B,{kind:'metal'}));
  for(let i=0;i<5;i++)for(const s of [-1,1])add(aim(mesh(spike(.34,.72-i*.06,{d:.4,bend:.1}),i%2?K2:K,{kind:'metal',seed:i}),[s*(1.02-i*.05),1.55+i*.33,-.1-i*.05],[s*1,.55,-.35]));
  /* dial = throat */
  const d=group(mesh(ring(.88,.11,{n:16,m:5}),B,{kind:'metal'}),mesh(arcPlate(.43,.86,0,6.283,.1,20),I,{seed:5}));
  for(let i=0;i<10;i++){const a=.5+i*.56,x=Math.cos(a)*.64,y=Math.sin(a)*.64;d.add(mesh(ring(.125,.03,{n:8,m:3}),'#7a5a30',{kind:'metal',at:[x,y,.07]}),mesh(oval(.21,.21,7,.065,x,y),'#0b1512',{jit:.02}));if(i!==3&&i!==7)d.add(mesh(oval(.11,.13,6,.085,x,y),accent,{kind:'glow'}));}
  d.add(mesh(oval(.92,.92,12,.06),'#07100d'),mesh(oval(.4,.4,8,.07),'#0f6b45',{kind:'glow'}),mesh(oval(.16,.2,7,.085),'#c9ffe4',{kind:'glow'}),mesh(ring(.44,.055,{n:12}),'#5d1f24',{at:[0,0,.08]}));
  for(let k=0;k<2;k++)for(let i=0;i<13;i++){const a=i/13*6.283+k*.24,q=.45-k*.07;d.add(aim(mesh(spike(.12,.3-k*.06+(i%3)*.05,{d:.6}),C.bone,{seed:i}),[Math.cos(a)*q,Math.sin(a)*q,.12-k*.04],[-Math.cos(a),-Math.sin(a),.5-k*.3]));}
  d.add(place(mesh(plate([[-.05,0],[.09,0],[.05,.5],[-.12,.42]],.06),C.steel,{kind:'metal'}),[.72,-.72,.12],[0,0,.7]));
  add(place(d,[0,1.86,1.08],[-.26,0,.14],.93));
  /* angry brow over it */
  for(const s of [-1,1]){add(glare([s*.42,2.98,.6],.68,s,accent,{h:.36,rot:[-.1,s*.3,0]}));add(aim(mesh(spike(.44,1.3,{d:.5}),K,{kind:'metal',seed:8}),[s*.02,3.06,.66],[s*1,.52,-.25]));
    /* cradle prongs grown into horns */
    add(horn([s*.5,3.3,-.2],[s*.75,.8,.25],1.5,.2,B,{kind:'metal',curl:[-s*.35,.5,.2]}),horn([s*.4,3.3,-.45],[s*.6,.9,-.4],1.1,.16,K2,{kind:'metal',curl:[-s*.3,.4,0]}));
    /* legs */
    [[.75,.55,2.35,1.35,1.3],[.1,.2,3.15,1.95,.1],[-.6,-.2,3.6,1.55,-1.5]].forEach(([z,y,ky,fx,fz],i)=>{const a=[s*1.05,1.35,z*.9],b=[s*(1.5+i*.12),ky*.72,z*1.2],c=[s*(1.72+i*.1),ky,z*1.4],e=[s*fx*1.02,.62,fz];
      add(limb([[...a,.2],[...b,.16],[...c,.2]],K2,{seed:i,kind:'metal'}),limb([[...c,.19],[(c[0]+e[0])/2+s*.12,(c[1]+e[1])/2,(c[2]+e[2])/2,.15],[...e,.1]],K,{seed:i+4,kind:'metal'}),mesh(spike(.2,.72),'#cbb98f',{at:e,rot:[Math.PI,0,0]}),mesh(ring(.17,.05,{n:7}),B,{kind:'metal',at:[(c[0]+e[0])/2+s*.12,(c[1]+e[1])/2,(c[2]+e[2])/2],rot:[1.57,0,0]}),aim(mesh(spike(.24,.55),K2,{kind:'metal'}),c,[s*.5,1,0]));
      add(mesh(coil([a,b,c],.2,.035,5,{seg:6,n:3}),D));});
    /* pincers: split handsets */
    const p=group();p.add(mesh(rock(.34,6,.15),K,{kind:'metal'}),aim(mesh(spike(.52,1.25,{d:.6,bend:.3}),K,{kind:'metal'}),[.16,.1,0],[.5,1,.25]),aim(mesh(spike(.36,.95,{d:.6,bend:.25}),K2,{kind:'metal'}),[-.2,.1,0],[-.55,1,.3]));for(let i=0;i<4;i++)p.add(aim(mesh(spike(.12,.24),C.bone,{seed:i}),[.2+i*.06,.3+i*.2,.16],[-1,.1,.3]));p.add(mesh(oval(.3,.3,7,.33),accent,{kind:'glow'}),mesh(ring(.2,.05,{n:8}),B,{kind:'metal',at:[0,0,.3]}));
    add(limb([[s*.95,1.6,.75,.2],[s*1.55,1.35,1.35,.17],[s*1.72,2.15,1.55,.15]],K2,{seed:3,kind:'metal'}),place(p,[s*1.72,2.42,1.6],[.1,0,-s*.12],[s*.95,.95,.95]),mesh(coil([[s*.95,1.6,.75],[s*1.55,1.35,1.35],[s*1.72,2.15,1.55]],.2,.04,8,{seg:6,n:3}),D));}
  /* cord tail over the back, the receiver as sting */
  const T=[[0,1.5,-.9],[.3,1.9,-2.0],[.85,3.4,-2.35],[.75,5.1,-1.7],[.15,5.95,-.6],[-.1,5.7,.15]];
  add(mesh(tube(curve(T,18,u=>.2-.05*u),{n:6}),'#221c24'),mesh(coil(T,u=>.36-.1*u,.085,19,{n:5,seg:9}),'#54303a',{kind:'metal'}));
  curve(T,9).slice(1,9).forEach((p,i,a)=>{const n=a[Math.min(7,i+1)],m=a[Math.max(0,i-1)];add(aim(mesh(spike(.3,.75-i*.03,{d:.4}),B,{kind:'metal',seed:i}),p.slice(0,3),[0,(m[2]-n[2])*-1+.2,(m[1]-n[1])*1]));});
  add(place(receiver('#7d3430',B,1.02),[-.1,5.2,.42],[-.62,.15,.2]));
  add(waves([-1.1,4.7,1.0],[-.4,-.3,0],[[.62,3.3,4.6],[.85,3.4,4.5],[1.08,3.5,4.4]],accent),waves([.95,5.1,1.0],[-.4,.3,0],[[.6,4.9,6.1],[.82,5.0,6.0]],accent));
  /* torn lines */
  for(let i=0;i<7;i++){const a=i*.9,x=Math.cos(a),z=Math.sin(a);add(mesh(tube(curve([[x*.7,1.05,z*.5],[x*.8+.1,.5,z*.8],[x*1.1,.1,z*1.05],[x*1.5,.07,z*1.2+.2]],8,.05),{n:4}),i%2?D:'#5b2b30'));for(let k=0;k<3;k++)add(beam([x*1.5,.07,z*1.2+.2],[x*1.5+(r()-.5)*.3+x*.2,.05+r()*.2,z*1.2+.2+(r()-.5)*.3],.015,'#d99a55',{kind:'metal'}));}
  add(ground(2.05,'#3f4a4c'),motes(14,1.2,2,.4,5,accent,{size:.045}));
  return {root,az:.36,el:-.02};}
