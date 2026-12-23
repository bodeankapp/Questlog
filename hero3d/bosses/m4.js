/* Notification Swarm: hundreds of barbed bell-wasps flying as one cobra-like horror around their queen. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,poly} from '../bosskit.js';
export const accent='#ff3346';
const BR=['#c0903c','#a87832','#d3ab5c','#8f6430'];
/* one bell-wasp, mouth of the bell towards -y, about 1 high */
function bug(i,s,lite){const c=BR[i%4],g=group(mesh(loft([{y:-.38,rx:.46,rz:.46},{y:-.28,rx:.33,rz:.33},{y:.08,rx:.26,rz:.26},{y:.26,rx:.18,rz:.18},{y:.34,rx:.06,rz:.06}],{n:lite?7:6,cap:false,jag:.03,seed:i}),c,{kind:'metal',seed:i}));
  g.add(mesh(poly(Array.from({length:7},(_,k)=>[Math.cos(k*.9)*.34,Math.sin(k*.9)*.34])),'#1d0c10',{at:[0,-.3,0],rot:[Math.PI/2,0,0],jit:0}),mesh(tube([[0,-.28,0,.1],[0,-.46,0,.13],[0,-.85,0,0]],{n:4}),lite&&i%3===0?accent:'#6b1f28',{kind:lite&&i%3===0?'glow':'matte'}));g.add(mesh(rock(.17,i,.1),'#3a2326',{at:[0,.4,.1],seed:i}));
  for(const q of [-1,1]){g.add(mesh(poly([[.02*q,.0],[.13*q,.07],[.1*q,-.03]]),'#ff5a5a',{kind:'glow',at:[0,.4,.27]}));if(!lite)g.add(mesh(tube([[q*.05,.5,.12,.03],[q*.22,.72,.2,.02],[q*.2,.9,.38,0]],{n:3}),'#2a1a1c'));g.add(mesh(poly([[0,0],[q*.45,.36],[q*.85,.3],[q*.62,.02],[q*.25,-.1]]),i%3?'#5e2c36':'#7a3d42',{at:[0,.16,-.12],rot:[-.3,q*-.35,(i%5-2)*.1]}),mesh(tube([[q*.12,.1,.18,.04],[q*.34,.0,.4,.03],[q*.22,-.25,.52,0]],{n:3}),'#2a1a1c'));}
  g.scale.setScalar(s);return g;}
export function build(){const root=group(),r=rng(31),add=(...m)=>root.add(...m),D='#3b2228',D2='#5b2c30';
  add(ground(1.6,'#443c48'));
  /* the body: a rearing coil of wasps. path = x,y,z,radius */
  const P=[[1.0,.68,.55,.34],[.1,.74,1.0,.42],[-.95,.8,.45,.48],[-.75,.85,-.55,.52],[.35,.95,-.75,.58],[.85,1.6,-.45,.62],[.45,2.3,-.35,.7],[-.05,3.0,-.3,.85],[0,3.75,-.15,.8],[.05,4.25,.1,.5]];
  add(mesh(tube([[1.75,.75,.35,0],[1.5,.55,.35,.2],...P.map(p=>[p[0],p[1],p[2],p[3]*.78])],{n:8,jag:.08}),D,{seed:3}));add(horn([1.55,.5,.35],[.7,.8,.1],1.0,.2,'#d8c296',{curl:[-.45,.3,.1]}));
  const cv=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2])));let id=0;
  for(let i=0;i<19;i++){const u=i/18,p=cv.getPoint(u),T=cv.getTangent(u),k=u*(P.length-1),k0=Math.min(P.length-2,Math.floor(k)),R=P[k0][3]+(P[k0+1][3]-P[k0][3])*(k-k0),A=new THREE.Vector3().crossVectors(T,new THREE.Vector3(.1,.2,1)).normalize(),B=new THREE.Vector3().crossVectors(T,A),n=R>.6?5:4;
    for(let j=0;j<n;j++){const a=(j+.5*(i%2))/n*6.283,o=A.clone().multiplyScalar(Math.cos(a)).addScaledVector(B,Math.sin(a));if(o.z<-.55)continue;const q=p.clone().addScaledVector(o,R*.86),f=o.clone().addScaledVector(T,-.35);const b=bug(id++,.54+r()*.2,1),m=new THREE.Matrix4(),y=o.clone().multiplyScalar(-.8).add(new THREE.Vector3(0,.62,0)).normalize(),z0=new THREE.Vector3(.1,.8,.6),z=z0.addScaledVector(y,-z0.dot(y)).normalize(),x=new THREE.Vector3().crossVectors(y,z);m.makeBasis(x,y,z);b.quaternion.setFromRotationMatrix(m);b.rotateZ((r()-.5)*.6);b.position.copy(q);add(b);}}
  /* cobra hood: two fans of spread wasps on dark ribs */
  for(const s of [-1,1]){for(let i=0;i<5;i++){const a=.25+i*.42,L=1.75-i*.14,x=s*Math.sin(a)*L,y=3.35+Math.cos(a)*L*.95;add(mesh(tube([[s*.2,3.35-i*.1,-.35,.15],[x*.6,3.35+(y-3.35)*.62,-.4,.12],[x*1.08,y+.12,-.1,0]],{n:5,seed:i}),D2));add(place(bug(id++,.72,0),[x*.95,y-.05,.0],[.15,s*-.1,-s*a*.75]));add(place(bug(id++,.55,1),[x*.6,3.35+(y-3.35)*.55,.02],[.1,0,-s*a*.6]));}
    /* the membrane between ribs */
    for(let i=0;i<4;i++){const f=(j,k)=>{const a=.25+j*.42,L=(1.75-j*.14)*k;return [s*Math.sin(a)*L,3.35+Math.cos(a)*L*.95];};add(mesh(poly([[s*.1,3.2],f(i,.95),f(i+.5,.78),f(i+1,.95)],-.42),i%2?'#6e2a30':'#54242c',{jit:.12,seed:i}));}
    /* scythe limbs */
    add(limb([[s*.6,2.85,.2,.2],[s*1.3,2.35,.75,.14],[s*1.0,2.0,1.35,.12]],D2,{n:5}),mesh(tube([[s*1.02,2.05,1.3,.13],[s*1.05,1.6,1.65,.12],[s*.72,1.1,1.7,.07],[s*.42,.9,1.55,0]],{n:4,flat:.5}),'#d8c296',{kind:'metal',grad:.4}),place(bug(id++,.5,0),[s*1.3,2.45,.85],[.4,s*.3,s*-.5]));for(let i=0;i<4;i++)add(aim(mesh(spike(.09,.3,{d:.6}),'#d8c296'),[s*(1.25-i*.07),2.28-i*.08,.85+i*.14],[s*1,.3,.1]));}
  /* queen: a cracked bell, its mouth a ring of fangs */
  const q=group(mesh(loft([{y:-.72,rx:1.0,rz:.9},{y:-.56,rx:.92,rz:.82},{y:-.4,rx:.72,rz:.66},{y:.1,rx:.62,rz:.58},{y:.45,rx:.48,rz:.46},{y:.62,rx:.2,rz:.2}],{n:11,cap:false,jag:.03,seed:4}),'#b98a3a',{kind:'metal',seed:4,jit:.14}),mesh(ring(.95,.085,{n:11,m:4}),'#8a5f2a',{kind:'metal',at:[0,-.72,0],rot:[Math.PI/2,0,0],scale:[1,.9,1]}),mesh(ring(.63,.05,{n:11}),'#dcb866',{kind:'metal',at:[0,.12,0],rot:[Math.PI/2,0,0]}));
  q.add(mesh(loft([{y:-.55,rx:.88,rz:.78},{y:-.3,rx:.66,rz:.6},{y:.2,rx:.4,rz:.4}],{n:9,cap:false}),'#2a0d12'),mesh(rock(.34,4,.14),'#ff4050',{kind:'glow',at:[0,-.42,0]}),mesh(rock(.18,5,.1),'#ffd0b0',{kind:'glow',at:[0,-.62,.0]}),mesh(tube([[0,-.4,0,.09],[0,-.8,.05,.13],[.05,-1.2,.2,.08],[0,-1.5,.5,0]],{n:5}),'#c8303c'));
  for(let i=0;i<15;i++){const a=i/15*6.283;q.add(aim(mesh(tube([[0,0,0,.085],[0,.25,.02,.06],[0,.42+(i%3)*.12,0,0]],{n:4}),C.bone,{seed:i,grad:.3}),[Math.sin(a)*.84,-.7,Math.cos(a)*.76],[-Math.sin(a)*.38,-1,-Math.cos(a)*.38]));}
  for(const s of [-1,1]){q.add(glare([s*.29,.16,.66],.44,s,'#ff4b58',{rot:[-.25,s*.42,0]}),glare([s*.52,-.16,.6],.2,s,'#ff4b58',{rot:[-.2,s*.7,0]}),mesh(tube([[s*.03,.1,.8,.05],[s*.3,.36,.7,.1],[s*.66,.58,.4,.09],[s*.95,.95,.1,0]],{n:5}),'#54301f',{kind:'metal'}));
    q.add(horn([s*.36,.5,.1],[s*.55,1,.1],1.15,.12,D2,{curl:[s*.35,-.1,.6],rings:6}),horn([s*.9,-.6,.25],[s*.5,-1,.7],.95,.15,'#d8c296',{curl:[s*-.75,-.1,.1]}));for(let i=0;i<4;i++)q.add(aim(mesh(spike(.12,.35,{d:.6}),'#54301f',{kind:'metal'}),[s*(.55+i*.08),.35-i*.25,-.1],[s,.5,-.2]));}
  /* the red badge on its brow */
  q.add(mesh(plate([[0,.26],[.2,.1],[.2,-.1],[0,-.26],[-.2,-.1],[-.2,.1]],.1,{bevel:.02}),'#e02638',{kind:'glow',at:[0,.48,.48],rot:[-.5,0,0]}),mesh(poly([[-.045,.15],[.045,.15],[.025,-.03],[-.025,-.03]]),'#ffffff',{kind:'glow',at:[0,.48,.56],rot:[-.5,0,0]}),mesh(box(.055,.055,.01),'#ffffff',{kind:'glow',at:[0,.4,.52],rot:[-.5,0,0]}));
  add(place(q,[0,4.05,.75],[-.42,.05,.06],1.02));
  /* stragglers */
  for(let i=0;i<7;i++){const a=i*2.4,y=1.1+i*.5;add(place(bug(id++,.36+r()*.1,0),[Math.cos(a)*(1.35),y,.5+Math.sin(a)*.6],[r()-.5,r()-.5,r()-.5]));}
  add(motes(16,1,1.7,.3,5,accent,{size:.04}));
  return {root,az:.26,el:-.06,exposure:1.25};}
