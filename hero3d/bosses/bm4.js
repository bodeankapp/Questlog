/* Echo of the Dropped Streak: a serpent of a thousand links, snapped at the throat, cold fire in the gap. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,motes,ground,fangs,box,hull,fur,cracks} from '../bosskit.js';
import {curve,beam,shards,chain} from './_beyond.js';
export const accent='#3fbcff';
export function build(){const I='#5d5a62',I2='#86756a',R='#8a4a30',root=group(),add=(...m)=>root.add(...m),r=rng(6);
  const L=(p,q,s,i,arc=6.283)=>{const T=new THREE.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize();const g=group(mesh(ring(s,s*.33,{n:arc<6?7:9,m:5,arc}),i%5===2?R:i%2?'#474753':'#a08f80',{kind:'metal',seed:i,jit:.14}));if(i%4===0&&s>.3)for(const a of [0,Math.PI])g.add(aim(mesh(spike(s*.42,s*1.15,{d:.6}),I2,{kind:'metal',seed:i}),[Math.cos(a)*s*1.15,0,0],[Math.cos(a),-.35,0]));const o=group(g);g.rotation.y=i%2?Math.PI/2+.15:.15;g.scale.set(1,1.42,1);return aim(o,p.slice(0,3),T.toArray());};
  /* coil on the ground, then the rise */
  const A=[];for(let i=0;i<=26;i++){const u=i/26,a=4.9+u*8.6,q=1.68-u*.5;A.push([Math.cos(a)*q,.45+u*1.75,Math.sin(a)*q*.92]);}
  const e=A[A.length-1];A.push([.9,2.75,-.75],[.3,3.35,-1.15],[-.45,3.85,-.75],[-.55,4.45,-.1]);
  const run=(P,n,s0,s1,k0)=>{const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),pts=c.getSpacedPoints(n).map(p=>p.toArray());pts.forEach((p,i)=>{if(i<n){const u=i/n;add(L(p.map((v,k)=>(v+pts[i+1][k])/2),pts[i+1].map((v,k)=>v+(v-p[k])),s0+(s1-s0)*u,i+k0));}});return pts;};
  const body=run(A,27,.36,.82,0);add(mesh(tube(curve(A,70,u=>.08+.16*u),{n:5}),'#1c6fb8',{kind:'glow'}));for(let i=6;i<27;i+=2)add(mesh(rock(.2,i),accent,{kind:'glow',at:body[i].slice(0,3)}));
  /* snapped link: two hooks that no longer meet, the fire that was between them */
  add(place(mesh(ring(.66,.23,{n:8,m:6,arc:3.7}),'#a08f80',{kind:'metal'}),[-.55,4.85,.05],[.1,.2,-.6+Math.PI]),place(mesh(ring(.62,.22,{n:8,m:6,arc:3.5}),'#a08f80',{kind:'metal'}),[-.25,6.0,.2],[.1,.35,.1]));
  for(let i=0;i<7;i++)add(aim(mesh(spike(.3,.75+(i%3)*.28,{d:.6,bend:.1}),i%2?accent:'#1f77c2',{kind:'glow',seed:i}),[-.45+(i-3)*.12,4.95,.15],[(i-3)*.2,1,.15]));
  add(shards([[-1.35,5.3,.4,.2],[.45,5.2,.6,.18],[-1.2,4.75,.65,.13],[.3,5.75,.9,.12],[-1.45,5.85,0,.13],[.6,4.7,.3,.13]],'#a08f80',{kind:'metal'}));
  add(L([-.15,6.5,.1],[.0,7.0,.2],.72,2),L([0,7.1,.05],[.1,7.6,.3],.72,3),mesh(tube([[-.2,6.0,.15,0],[-.05,6.7,.15,.2],[.1,7.5,.3,.22]],{n:5}),'#1c6fb8',{kind:'glow'}));
  /* loose ends that still reach for the next day */
  for(const s of [-1,1]){const T=s<0?[[-.4,7.0,-.1],[-1.5,6.6,.1],[-2.0,5.5,.8],[-1.75,4.6,1.9],[-1.3,4.5,2.7]]:[[.4,7.0,-.1],[1.5,6.3,.1],[1.95,5.0,.7],[1.75,3.8,1.7],[1.2,3.4,2.5]],c=new THREE.CatmullRomCurve3(T.map(p=>new THREE.Vector3(...p))),q=c.getSpacedPoints(13).map(p=>p.toArray()),e=q[13],k=q[12];q.forEach((p,i)=>{if(i<13)add(L(p.map((v,z)=>(v+q[i+1][z])/2),q[i+1].map((v,z)=>v+v-p[z]),.24+.012*i,i*2+(i%2)));});
    add(mesh(tube(curve(T,24,.07),{n:4}),'#1c6fb8',{kind:'glow'}),place(mesh(ring(.5,.16,{n:8,m:5,arc:4.3}),'#a08f80',{kind:'metal'}),[e[0],e[1],e[2]+.3],[-.5,s*-.5,s>0?-.3:.4]),mesh(rock(.2,6),'#9fe0ff',{kind:'glow',at:[e[0],e[1],e[2]+.3]}));for(let i=0;i<4;i++)add(aim(mesh(spike(.17,.55),accent,{kind:'glow',seed:i}),[e[0],e[1],e[2]+.35],[Math.cos(i*1.6),Math.sin(i*1.6)+.4,.6]));}
  /* skull: iron cobra with a dead flame for a crown */
  const h=group();h.add(fur(hull([{z:-1.0,h:[[0,.35],[.4,.25],[.52,-.02],[.3,-.3],[0,-.32]]},{z:-.45,h:[[0,.62],[.6,.42],[.88,0],[.5,-.32],[0,-.34]]},{z:.15,h:[[0,.6],[.5,.46],[.78,.04],[.5,-.26],[0,-.26]]},{z:.75,h:[[0,.34],[.34,.27],[.54,.0],[.42,-.22],[0,-.2]]},{z:1.35,h:[[0,.12],[.2,.09],[.3,-.06],[.22,-.24],[0,-.22]]}],{jag:.05,seed:3}),'#77706f',(x,y,z,q)=>q>.8?R:q<.15?'#4a464f':null,{kind:'metal',seed:3}));
  h.add(place(mesh(hull([{z:-.5,h:[[0,.05],[.6,.05],[.62,-.1],[.35,-.24],[0,-.26]]},{z:.5,h:[[0,.03],[.42,.04],[.42,-.1],[.2,-.2],[0,-.22]]},{z:1.25,h:[[0,.05],[.18,.08],[.17,-.05],[.08,-.12],[0,-.13]]}],{jag:.05,seed:4}),I,{kind:'metal'}),[0,-.3,-.1],[.78,0,0]));
  h.add(mesh(rock(.4,3),'#2a9be8',{kind:'glow',at:[0,-.42,.1],scale:[1.1,.6,1.1]}),mesh(tube(curve([[0,-.45,.2],[0,-.62,.9],[.1,-.6,1.5],[.05,-.85,2.0]],8,u=>.09*(1-u*.8)),{n:4}),'#9fe0ff',{kind:'glow'}));
  for(const s of [-1,1]){h.add(horn([s*.24,-.18,1.15],[s*.05,-1,.12],1.0,.13,C.bone,{curl:[0,0,-.4]}),horn([s*.44,-.18,.72],[s*.1,-1,.05],.5,.09,C.bone,{curl:[0,0,-.3]}));for(let i=0;i<4;i++)h.add(aim(mesh(spike(.12,.32),C.bone,{seed:i}),[s*(.5-i*.09),-.55-i*.14,.3+i*.24],[s*.1,1,.2]));
    h.add(glare([s*.55,.2,.6],.52,s,accent,{rot:[-.1,s*.68,0]}),aim(mesh(spike(.32,1.1,{d:.5}),I2,{kind:'metal'}),[s*.2,.36,.85],[s*.72,.42,-.75]));
    h.add(horn([s*.6,.32,-.4],[s*.8,.55,-.4],1.35,.2,'#9c8b74',{curl:[-s*.2,.6,.1]}));
    /* hood: fan of iron blades with broken chains */
    for(let i=0;i<7;i++){const a=.95-i*.36,l=1.25-Math.abs(i-2.5)*.12;h.add(aim(mesh(spike(.46,l,{d:.2}),i%2?'#4a4854':R,{kind:'metal',seed:i}),[s*.45,.05-i*.16,-.75],[s*Math.cos(a),Math.sin(a),-.12]));if(i>2&&i<6)h.add(place(chain([0,0,0],[0,-.5-(i%2)*.3,0],3,.08,I2,0),[s*(.45+Math.cos(a)*l*.92),.05-i*.16+Math.sin(a)*l*.92,-.85]));}}
  for(let i=0;i<9;i++){const u=i/8-.5,k=1-Math.abs(u)*1.1;h.add(aim(mesh(spike(.36,.7+k*1.15,{d:.5,bend:(i%2?1:-1)*.12}),i%3===1?accent:i%2?'#2f6f9e':'#28506f',{kind:i%3===1?'glow':'matte',seed:i}),[u*.8,.45,-.35-(i%2)*.2],[u*1.0,1,-.3]));}
  add(place(h,[.1,8.1,1.0],[.24,-.05,-.06],1.6));
  /* tail shackle, dropped links, tally scratches */
  add(place(mesh(ring(.3,.1,{n:8,arc:4.6}),R,{kind:'metal'}),[-1.75,.3,1.0],[.4,.4,.3]),ground(2.4,'#3d4654'));
  for(let i=0;i<9;i++){const a=i*2.3;add(mesh(ring(.16,.055,{n:7,arc:i%2?4.4:6.283}),i%2?R:I2,{kind:'metal',at:[Math.cos(a)*1.8,.08,Math.sin(a)*1.45],rot:[1.4,.2,a],scale:[1,1.4,1]}));}
  add(motes(16,.9,2,.4,9,accent,{size:.05}));
  return {root,az:.3,el:-.05};}
