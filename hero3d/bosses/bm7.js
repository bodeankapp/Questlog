/* Echo of the Late Night: a moon that sits up with you. It has all the hours you gave it, and it can wait. */
import {THREE,C,rng,geo,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cloth,oval,poly,box,fur,cracks,fangs} from '../bosskit.js';
import {curve,beam,shards,arcPlate,fingers,sheet,faceGeo} from './_beyond.js';
export const accent='#8d86ff';
export function build(){const N='#4a5386',N2='#323862',B='#a98a52',M='#cfcbbd',S='#ffc35c',root=group(),add=(...m)=>root.add(...m),r=rng(14);
  /* broken clock face behind it */
  const ck=group();[[.1,1.0],[1.15,2.5],[2.7,3.6],[3.9,5.1],[5.35,5.95]].forEach(([a,b],i)=>ck.add(place(mesh(arcPlate(1.62,2.12,a,b,.16,5,.06,i),i%2?'#6d6a7c':'#7d7a88',{seed:i}),[Math.cos((a+b)/2)*.06*i,Math.sin((a+b)/2)*.1,-(i%2)*.12]),mesh(arcPlate(2.1,2.2,a,b,.24,5),B,{kind:'metal'})));
  for(let i=0;i<12;i++){const a=i/12*6.283;ck.add(place(group(...(i%3?[0]:[-.09,.09]).map(q=>mesh(box(.07,.36,.08),i%3?B:'#e0c178',{kind:'metal',at:[q,0,0]}))),[Math.cos(a)*1.87,Math.sin(a)*1.87,.12],[0,0,a-1.57]));if(i%2)ck.add(aim(mesh(spike(.26,.6+(i%4)*.12,{d:.4}),B,{kind:'metal'}),[Math.cos(a)*2.15,Math.sin(a)*2.15,0],[Math.cos(a),Math.sin(a),0]));}
  add(place(ck,[0,4.6,-1.2],[-.05,0,.12],1.08));
  /* seat: worn stone steps of a tower */
  add(mesh(loft([{y:0,rx:1.75,rz:1.2,sq:.6},{y:.4,rx:1.7,rz:1.15,sq:.6}],{n:10,jag:.05}),'#4d4c63'),mesh(loft([{y:.4,rx:1.4,rz:.9,sq:.6,z:-.2},{y:1.35,rx:1.3,rz:.8,sq:.6,z:-.25}],{n:10,jag:.05}),'#5a586f'));
  /* hourglass ribcage */
  const hg=group();for(const y of [0,1.9])hg.add(mesh(loft([{y:y-.1,rx:.66,rz:.56},{y:y+.02,rx:.74,rz:.62},{y:y+.12,rx:.64,rz:.54}],{n:9}),B,{kind:'metal'}));
  hg.add(mesh(loft([{y:.1,rx:.5,rz:.42},{y:.3,rx:.44,rz:.37},{y:.72,rx:.05,rz:.05}],{n:9,jag:.05}),S,{kind:'glow'}),mesh(tube([[0,.6,0,.035],[0,1.05,0,.035]],{n:5}),S,{kind:'glow'}),mesh(loft([{y:1.0,rx:.04,rz:.04},{y:1.3,rx:.36,rz:.3},{y:1.42,rx:.38,rz:.32}],{n:9}),S,{kind:'glow'}));
  for(const s of [-1,1])for(const z of [.2,-.2])hg.add(mesh(tube([[s*.56,.1,z,.03],[s*.5,.5,z,.03],[s*.1,.93,z*.3,.045],[s*.5,1.36,z,.03],[s*.56,1.8,z,.03]],{n:4}),'#a9a4e6',{kind:'metal'}));
  for(let i=0;i<4;i++)for(const s of [-1,1])hg.add(mesh(tube(curve([[s*.68,1.62-i*.42,.52],[s*.86,1.68-i*.42,.2],[s*.7,1.78-i*.42,-.3]],5,u=>.09*(1-u*.4)),{n:4}),M,{seed:i}));
  for(const s of [-1,1])for(const z of [-.36,.44])hg.add(mesh(tube([[s*.62,.05,z,.05],[s*.62,.5,z,.075],[s*.62,.95,z,.045],[s*.62,1.4,z,.075],[s*.62,1.85,z,.05]],{n:6}),B,{kind:'metal'}));
  hg.add(place(mesh(sheet([[[-.7,0,-.3],[0,0,-.5],[.7,0,-.3]],[[-.7,1.9,-.3],[0,1.9,-.5],[.7,1.9,-.3]]]),'#15152a')));
  add(place(hg,[0,1.62,.22],[-.04,0,0],[1.05,1.06,1.05]));
  /* robe: over shoulders, open in front, pooling over the knees */
  for(const s of [-1,1]){add(mesh(sheet([[[s*.3,4.0,.45],[s*.75,4.12,.2],[s*1.2,3.75,-.05],[s*.9,3.5,-.6]],[[s*.72,3.3,.62],[s*1.05,3.35,.45],[s*1.42,3.0,.0],[s*1.0,2.9,-.7]],[[s*.8,2.2,.7],[s*1.1,2.2,.55],[s*1.45,2.0,.0],[s*1.05,2.0,-.7]],[[s*.72,1.45,.75],[s*1.2,1.4,.6],[s*1.6,1.1,.0],[s*1.2,1.0,-.7]]]),N,{seed:3}));
    add(mesh(tube(curve([[s*.32,3.95,.5],[s*.74,3.25,.68],[s*.82,2.2,.76],[s*.72,1.5,.8]],7,.06),{n:4}),B,{kind:'metal'}));
    /* thighs, shins under cloth, clawed feet on the step */
    add(limb([[s*.55,1.55,.1,.44],[s*1.02,1.75,1.05,.36]],N,{seed:5}),mesh(loft([{y:.38,rx:.48,rz:.4,x:s*1.08,z:1.12},{y:1.0,rx:.36,rz:.32,x:s*1.05,z:1.08},{y:1.95,rx:.33,rz:.33,x:s*1.0,z:1.02}],{n:9,jag:.1,seed:6}),N,{seed:6}));
    for(let i=0;i<4;i++)add(place(mesh(cloth(.42,1.35,{nx:2,ny:4,torn:.25,seed:i+(s>0?9:0)}),i%2?N2:'#4b538a',{seed:i}),[s*(.78+i*.17),1.85-Math.abs(i-1.5)*.08,1.42-Math.abs(i-1.5)*.1],[-.04,s*(i-1.5)*.35,0]));
    for(let i=0;i<3;i++)add(horn([s*1.08+(i-1)*.18,.45,1.4],[(i-1)*.3,-.05,1],.45,.1,M,{curl:[0,-.4,0],rings:3}));
    for(let i=0;i<4;i++)add(aim(mesh(spike(.42,.95-i*.1,{d:.3}),i%2?B:N2,{kind:i%2?'metal':'matte',seed:i}),[s*(.75+i*.17),4.05-i*.17,-.05],[s*(.7+i*.2),.75-i*.25,-.1]));}
  add(place(mesh(cloth(1.1,1.15,{nx:4,ny:4,torn:.3,seed:8}),N2),[0,1.62,.85],[-.1,0,0]));
  /* a few cold stars stitched in the robe */
  for(const [x,y,z] of [[1.2,2.7,.42],[-1.2,2.55,.44],[1.25,1.95,.45],[-1.12,3.05,.46],[1.0,1.3,1.46],[-1.05,1.1,1.5]])add(mesh(gem(.05,1.7),'#d9d6ff',{kind:'glow',at:[x,y,z]}));
  /* arms: one keeps the hour hand, one lets the sand run */
  add(limb([[-1.1,3.75,0,.3],[-1.62,2.75,.35,.2],[-1.45,3.0,1.15,.12]],N,{seed:7}),mesh(limb([[-1.6,2.8,.4,.1],[-1.45,3.0,1.2,.1]],M).geometry,M),claw([-1.45,3.0,1.15],[0,.7,.6],.6,M,'#3a3754',{n:4,side:-1,curl:.9}));
  const sp=group(mesh(tube([[0,-2.7,0,.05],[0,1.5,0,.07]],{n:6}),'#4d4c63',{kind:'metal'}),mesh(plate([[-.1,1.3],[.1,1.3],[.42,2.0],[.12,2.25],[.1,2.5],[0,3.45],[-.1,2.5],[-.12,2.25],[-.42,2.0]],.12,{bevel:.04}),'#c9b27a',{kind:'metal'}),mesh(ring(.17,.05,{n:7}),B,{kind:'metal',at:[0,1.25,0]}),mesh(gem(.1,1.6),accent,{kind:'glow',at:[0,2.0,.1]}),mesh(plate([[-.05,-2.3],[.05,-2.3],[0,-3.0]],.08),'#c9b27a',{kind:'metal'}));add(place(sp,[-1.5,3.15,1.35],[0,0,.06]));
  add(limb([[1.1,3.75,0,.3],[1.72,2.75,.3,.2],[1.3,2.35,1.15,.12]],N,{seed:9}),claw([1.3,2.35,1.1],[-.05,-.1,1],.62,M,'#3a3754',{n:4,side:1,curl:-.3}));for(let i=1;i<3;i++)add(mesh(tube([[1.12+i*.11,2.3,1.55+(i%2)*.12,.03],[1.12+i*.12,1.4-i*.1,1.62+(i%2)*.1,.022],[1.12+i*.12,.5,1.65,0]],{n:4}),S,{kind:'glow'}));if(0)add(mesh(loft([{y:.4,rx:.3,rz:.22,x:1.25,z:1.72},{y:.62,rx:.03,rz:.03,x:1.25,z:1.7}],{n:8}),S,{kind:'glow'}));
  for(const s of [-1,1])add(place(mesh(cloth(.6,1.5,{nx:3,ny:4,torn:.4,seed:s+5}),'#4b538a'),[s*1.62,2.9,.55],[0,s*.5,0]));
  /* the moon is a skull: cratered, split open, its jaw a bow of cold stars */
  const h=group(),R=1.18,sph=new THREE.IcosahedronGeometry(1,6),P=sph.attributes.position,vs=[],dirs=[[-.62,.62,.5,.3],[-.2,.95,.42,.2],[-.95,.12,.4,.24],[.12,.62,.8,.17],[.9,-.15,.5,.22],[-.72,-.42,.62,.15],[.25,1,.1,.24]].map(c=>[new THREE.Vector3(...c).normalize(),c[3]]),gap=new THREE.Vector3(.66,.72,.42).normalize();
  const f=v=>{let q=1;for(const [c,w] of dirs){const d=v.distanceTo(c)/w;if(d<.8)q-=.1;else if(d<1.25)q+=.045;}let x=v.x,y=v.y,z=v.z;
    for(const s of [-1,1]){const d=Math.hypot((x-s*.38)/.30,(y-.02-s*x*.18)/.25);if(z>0&&d<1)q-=.46*Math.min(1,(1-d)*2.6);else if(z>0&&d<1.4&&y>0)q+=.09;}
    if(z>0&&Math.hypot(x/.13,(y+.34)/.17)<1)q-=.28;const k=y<-.3?1-(-.3-y)*.55:1;return [x*q*R*k*.96,Math.max(-.78,y*q)*R*1.04,z*q*R*(y<-.3?1+(y+.3)*.1:1)*.92];};
  for(let i=0;i<P.count;i+=3){const t=[0,1,2].map(k=>new THREE.Vector3().fromBufferAttribute(P,i+k)),m=t[0].clone().add(t[1]).add(t[2]).divideScalar(3);if(m.distanceTo(gap)<.36+.07*Math.sin(m.x*31+m.y*17))continue;t.forEach(v=>vs.push(...f(v)));}
  h.add(fur(geo(vs),'#d6d1c0',(x,y,z,q)=>{const X=x/R/.96,Y=y/R/1.04;for(const s of [-1,1])if(z>.05&&Math.hypot((X-s*.36)/.27,(Y-.02-s*X*.18)/.23)<.98)return '#17142a';if(z>.3&&Math.hypot(X/.13,(Y+.33)/.16)<1)return '#17142a';for(const [c,w] of dirs)if(new THREE.Vector3(x,y,z).normalize().distanceTo(c)<w*.75)return '#8d899c';return X+Y*.2>.5?'#77749c':q>.8?'#b0aba0':null;},{seed:4,jit:.05}));
  h.add(mesh(rock(.74,4,.15),'#5a50d8',{kind:'glow',at:[.2,.3,-.05]}),mesh(gem(.2,1.3),'#e4e1ff',{kind:'glow',at:[.62,.78,.42]}));
  h.add(shards([[1.08,1.12,.5,.17],[1.3,.82,.45,.11],[.82,1.42,.42,.13],[1.12,1.5,.3,.08]],'#d6d1c0'));
  h.add(cracks([[[.32,.72,.98],[.16,.6,1.1],[.2,.42,1.13]],[[-.42,1.0,.72],[-.5,.74,.86],[-.36,.52,1.04]],[[.98,.3,.6],[1.02,.02,.6],[.86,-.2,.76]]],accent,.035));
  for(const s of [-1,1]){h.add(glare([s*.39,.06,.8],.42,s,s<0?S:'#b9b4ff',{h:.34,tilt:.5,socket:'#17142a',rot:[0,s*.2,0]}));h.add(aim(mesh(spike(.36,1.0,{d:.6}),s<0?'#c9c4b3':'#77749c'),[s*.08,.2,1.1],[s*1,.42,-.42]),aim(mesh(spike(.26,.75,{d:.5}),s<0?'#d6d1c0':'#77749c'),[s*.3,-.42,.95],[s*1,.25,-.55]));}
  for(let i=0;i<9;i++){const u=(i-4)/4;h.add(aim(mesh(spike(.18,[.62,.5,.42,.36,.36,.36,.42,.5,.62][i],{d:.7}),C.bone,{seed:i}),[u*.56,-.72,.86-u*u*.34],[u*.08,-1,.06]));}
  /* the jaw hangs loose underneath */
  h.add(mesh(tube(curve([[-.98,-.55,.05],[-.86,-1.25,.3],[-.42,-1.62,.86],[0,-1.7,1.0],[.42,-1.62,.86],[.86,-1.25,.3],[.98,-.55,.05]],14,u=>.1+.09*Math.sin(u*3.14)),{n:6,jag:.07}),'#b7b2a8',{seed:7}),mesh(poly([[-.75,-.65],[.75,-.65],[.72,-1.2],[.35,-1.6],[-.35,-1.6],[-.72,-1.2]],.35),'#0d0b1c',{jit:.01}));
  for(let i=0;i<9;i++){const u=(i-4)/4,l=.3+.16*(i%2);h.add(aim(mesh(spike(.17,l+.12,{d:.6}),i%2?'#fff0c0':'#cfcaff',{kind:'glow',seed:i}),[u*.66,-1.55+u*u*.38,.95-u*u*.5],[u*.1,1,.08]));}
  for(let i=0;i<9;i++)h.add(mesh(gem(.035+.02*(i%2),1.6),'#fff3d0',{kind:'glow',at:[(i-4)*.14,-1.0+Math.sin(i*2.2)*.12,.4]}));
  /* dark crescent horns, gilded on the edge */
  for(const s of [-1,1]){const Q=curve([[s*.85,.35,-.3],[s*1.5,.75,-.25],[s*1.72,1.6,-.1],[s*1.36,2.45,.15],[s*.72,2.95,.35]],12,u=>u>.99?0:.3*Math.pow(1-u,.75));h.add(mesh(tube(Q,{n:6,jag:.05}),'#4b4470',{kind:'metal',seed:5}));for(let i=1;i<6;i++)h.add(mesh(ring(Q[i*2-1][3]*1.02,.03,{n:7,m:3}),B,{kind:'metal',at:Q[i*2-1].slice(0,3),rot:[1.2,0,s*(-1.1+i*.36)]}));}
  /* hood: night itself leaning over */
  const hood=[[[-1.35,-1.75,.1],[-1.5,-.6,.35],[-1.42,.5,.55],[-.95,1.32,.85],[0,1.85,1.12],[.95,1.32,.85],[1.42,.5,.55],[1.5,-.6,.35],[1.35,-1.75,.1]],[[-1.5,-1.9,-.3],[-1.72,-.6,-.2],[-1.55,.7,-.15],[-1.0,1.65,.0],[0,2.15,.1],[1.0,1.65,.0],[1.55,.7,-.15],[1.72,-.6,-.2],[1.5,-1.9,-.3]],[[-1.2,-1.9,-.9],[-1.3,-.6,-1.1],[-1.15,.6,-1.15],[-.7,1.3,-1.1],[0,1.6,-1.0],[.7,1.3,-1.1],[1.15,.6,-1.15],[1.3,-.6,-1.1],[1.2,-1.9,-.9]]];
  h.add(mesh(sheet(hood),N,{seed:8,jit:.13}),mesh(sheet(hood.map(w=>w.map(p=>[p[0]*.96,p[1]*.97-.01,p[2]-.03]))),'#1c1a38'),mesh(tube(hood[0].map(p=>[...p,.05]),{n:4}),B,{kind:'metal'}));
  add(limb([[0,3.7,-.1,.5],[0,4.2,.0,.4]],N2),place(h,[0,5.35,.62],[.2,-.05,.06],1.02));
  /* candles burned to the end */
  [[-1.5,.4,.9,.5],[-1.25,.4,1.35,.3],[1.6,.4,.7,.6],[-.35,.4,1.35,.22],[.35,.4,1.4,.35],[.05,.4,1.3,.5]].forEach(([x,y,z,l],i)=>add(mesh(loft([{y:0,rx:.17,rz:.17},{y:.06,rx:.1,rz:.1},{y:l,rx:.085,rz:.085}],{n:7,jag:.1,seed:i}),'#d8ccb0',{at:[x,y,z]}),mesh(spike(.09,.26),i%3?S:accent,{kind:'glow',at:[x,y+l,z]})));
  add(motes(14,1.2,2,1,6.5,'#cfcbff',{size:.045}));
  return {root,az:.28,el:-.07};}
