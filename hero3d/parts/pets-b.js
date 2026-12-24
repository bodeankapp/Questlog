/* late-game companions: golem griffin serpent phoenix dragon kraken. Each is modelled around its own origin (feet at y 0, facing +z, about .85 wide and 1.25 high);
   build() puts it beside the hero. Still parts are baked, moving parts are live groups with a pivot. */
import {THREE,C,rng,loft,geo,plate,box,gem,rock,ring,cloth,mesh,group,bake} from '../kit.js';
export const IDS=['golem','griffin','serpent','phoenix','dragon','kraken'];
const V=a=>new THREE.Vector3(a[0],a[1],a[2]),sin=Math.sin,cos=Math.cos,PI=Math.PI,SIDES=[1,-1];
/* faceted tube along a curve. pts = [[x,y,z,radius],..]; k = steps, n = sides, up = which way the "back" faces at the start, flat = height/width, belly = side numbers returned as a second geometry */
function sweep(pts,{n=6,k=0,up=[0,1,0],flat=1,rot=0,belly=null,jag=0,seed=1}={}){const r=rng(seed),cv=new THREE.CatmullRomCurve3(pts.map(V)),N=k||pts.length-1,R=[],fr=[];let u=V(up);
  for(let i=0;i<=N;i++){const f=i/N,p=cv.getPoint(f),t=cv.getTangent(f),q=f*(pts.length-1),j=Math.min(pts.length-2,Math.floor(q)),w=pts[j][3]+(pts[j+1][3]-pts[j][3])*(q-j);u.addScaledVector(t,-u.dot(t)).normalize();const s=new THREE.Vector3().crossVectors(u,t).normalize();fr.push({p,t,s,u:u.clone(),r:w});
    R.push([...Array(n)].map((_,a)=>{const an=a/n*PI*2+rot,e=w*(1+(r()-.5)*2*jag);return p.clone().addScaledVector(s,cos(an)*e).addScaledVector(u,sin(an)*e*flat);}));}
  const A=[],B=[],T=(o,...q)=>q.forEach(x=>o.push(x.x,x.y,x.z));
  for(let i=0;i<N;i++)for(let a=0;a<n;a++){const b=(a+1)%n,o=belly&&belly.includes(a)?B:A,[p,q,x,y]=[R[i][a],R[i][b],R[i+1][b],R[i+1][a]],z0=pts[pts.length-1][3]<.004&&i===N-1;if(z0)T(o,p,q,y);else if((i+a)%2)T(o,p,q,y,q,x,y);else T(o,p,q,x,p,x,y);}
  [[R[0],pts[0][3],fr[0].p],[R[N],pts[pts.length-1][3],fr[N].p]].forEach(([q,w,c])=>{if(w>.012)for(let a=0;a<n;a++)T(A,q[a],q[(a+1)%n],c);});
  return {g:geo(A),b:B.length?geo(B):null,fr};}
const tube=(pts,o)=>sweep(pts,o).g,spike=(a,b,r,n=4)=>tube([[...a,r],[...b,.001]],{n,up:Math.abs(a[1]-b[1])>Math.abs(a[2]-b[2])?[0,0,1]:[0,1,0]});
/* one feather or scale: a pointed leaf from a to b with a raised spine towards nrm */
function leaf(a,b,w,nrm=[0,0,1],{t=.25,root=.45,at=.6}={}){const A=V(a),B=V(b),d=B.clone().sub(A),s=new THREE.Vector3().crossVectors(d,V(nrm)).normalize(),N=new THREE.Vector3().crossVectors(s,d).normalize(),P=(f,x,h)=>A.clone().addScaledVector(d,f).addScaledVector(s,x*w).addScaledVector(N,h*w),q=[P(0,-root,0),P(at,-1,0),P(1,0,0),P(at,1,0),P(0,root,0)],m=P(at*.8,0,t*2),v=[];
  for(let i=0;i<5;i++)[q[i],q[(i+1)%5],m].forEach(x=>v.push(x.x,x.y,x.z));return geo(v);}
const tri=l=>geo(l.flat(2));
/* glowing solid that still shows its facets: light side c1, dark side c2 */
function lum(g,c1,c2,o={}){const m=mesh(g,c1,{...o,kind:'glow'}),p=m.geometry.attributes.position,c=m.geometry.attributes.color,a=new THREE.Color(c1),b=new THREE.Color(c2),q=new THREE.Color(),ctr=new THREE.Vector3(),L=new THREE.Vector3(-.45,.75,.5).normalize(),[x,y,z]=[0,0,0].map(()=>new THREE.Vector3());
  m.geometry.computeBoundingBox();m.geometry.boundingBox.getCenter(ctr);for(let i=0;i<p.count;i+=3){x.fromBufferAttribute(p,i);y.fromBufferAttribute(p,i+1);z.fromBufferAttribute(p,i+2);const n=y.clone().sub(x).cross(z.clone().sub(x)).normalize(),o2=x.add(y).add(z).divideScalar(3).sub(ctr);if(n.dot(o2)<0)n.negate();q.copy(b).lerp(a,Math.pow(.5+.5*n.dot(L),2.1));for(let j=0;j<3;j++)c.setXYZ(i+j,q.r,q.g,q.b);}return m;}
/* six-sided crystal growing from a in direction d */
function shard(a,d,l,r,c1,c2,n=5){const D=V(d).normalize(),P=(f,w)=>[a[0]+D.x*l*f,a[1]+D.y*l*f,a[2]+D.z*l*f,w];return lum(tube([P(0,r*.7),P(.45,r),P(.72,r*.86),P(1,.001)],{n,k:3,up:Math.abs(D.y)>.8?[0,0,1]:[0,1,0]}),c1,c2);}
/* a moving part: its still pieces are merged, its pivot is at `at` */
function part(at,rot,...kids){const g=bake(group(...kids));g.position.set(...at);if(rot)g.rotation.set(...rot);g.userData.live=true;g.userData.r0=g.rotation.clone();return g;}
const turn=(g,x=0,y=0,z=0)=>{const r=g.userData.r0;g.rotation.set(r.x+x,r.y+y,r.z+z);};
/* bend a live part: f(x,y,z,t) returns the offset of a point */
function flex(g,f){const L=[];g.traverse(o=>{if(o.isMesh){const p=o.geometry.attributes.position;L.push([p,p.array.slice()]);o.frustumCulled=false;}});return t=>L.forEach(([p,b])=>{const a=p.array;for(let i=0;i<b.length;i+=3){const d=f(b[i],b[i+1],b[i+2],t);a[i]=b[i]+d[0];a[i+1]=b[i+1]+d[1];a[i+2]=b[i+2]+d[2];}p.needsUpdate=true;});}
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
/* 0 most of the time, 1 for about two seconds in every eleven: a look at the hero */
const glance=(t,o=0)=>{const q=(t+o)%11;return ease((q-4)/.7)*(1-ease((q-6.6)/.9));};
const blink=(t,o=0)=>{const q=(t+o)%4.7;return q>4.55?.12:1;};
/* both eyes in one part, so a blink is one scale. Inner corner low, outer corner high */
const eyes=(x,y,z,r,c,ry,rx=0)=>part([0,y,0],null,SIDES.map(s=>mesh(geo([[-r,-r*.35],[r*.2,-r*.62],[r,r*.05],[r*.95,r*.55],[-r*.5,r*.12]].map(p=>[p[0]*s,p[1],0]).flatMap((p,i,q)=>i>0&&i<4?[...q[0],...p,...q[i+1]]:[])),c,{kind:'glow',at:[s*x,0,z],rot:[rx,s*ry,0],jit:0})));
/* soft light: additive and fading to nothing at the rim (r0 = 0 a disc, otherwise a band around r0) */
let SOFT=null;const softMat=()=>SOFT||(SOFT=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexColors:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,
  /* fades when seen from the side, and leaves the see-through canvas see-through (the kit's haze darkens the page behind it) */
  vertexShader:'varying vec3 vC;varying vec3 vN;varying vec3 vP;void main(){vC=color;vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 vC;varying vec3 vN;varying vec3 vP;void main(){float f=abs(dot(normalize(vN),normalize(vP)));gl_FragColor=vec4(vC*f*f*f*.62,1.);}'}));
function soft(r0,r1,c,at,n=14){const v=[],k=[],a=new THREE.Color(c),P=(i,r)=>[cos(i/n*PI*2)*r,sin(i/n*PI*2)*r,0],O=[0,0,0],A=[a.r,a.g,a.b],M=A.map(q=>q*.32),add=(p,x)=>{v.push(...p);k.push(...x);};
  for(let i=0;i<n;i++){const j=i+1;const band=(p,x,q,y)=>{add(P(i,p),x);add(P(j,p),x);add(P(i,q),y);add(P(i,q),y);add(P(j,p),x);add(P(j,q),y);},w=(r1-r0)*.45;if(!r0){add(O,A);add(P(i,w),M);add(P(j,w),M);band(w,M,r1,O);}else SIDES.forEach(d=>{band(r0,A,r0+d*w,M);band(r0+d*w,M,r0+d*(r1-r0),O);});}
  const g=geo(v);g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));const m=mesh(g,c,{kind:'haze'});m.geometry.setAttribute('color',new THREE.Float32BufferAttribute(k,3));if(at)m.position.set(...at);return m;}

/* ---------- Crystal Golem: boulders held together by a humming core ---------- */
function golem(col){const S1='#8a8578',S2='#5f5d5a',S3='#46464b',MO='#5f7038',G1='#c4fff0',G2='#12a08f',G3='#0b6a70';
  const st=(g,c,o)=>mesh(g,c,{jit:.12,grad:.34,...o});
  const legs=SIDES.flatMap((s,i)=>[st(loft([{y:0,rx:.115,rz:.14,sq:.6},{y:.075,rx:.125,rz:.145,sq:.6},{y:.13,rx:.085,rz:.10,sq:.5}],{n:7,jag:.05,seed:i+2}),S2,{at:[s*.15,0,.04],rot:[0,s*.3,0]}),st(loft([{y:.11,rx:.09,rz:.10},{y:.24,rx:.12,rz:.125},{y:.36,rx:.09,rz:.10}],{n:6,jag:.07,seed:i+4}),S1,{at:[s*.14,0,0]}),
    ...[-1,0,1].map(k=>st(box(.055,.06,.07,{top:.8}),S1,{at:[s*.15+k*.065+s*.03,.035,.155],rot:[0,s*.3,0],seed:k+6}))]);
  const torso=part([0,.34,0],null,
    st(loft([{y:-.02,rx:.15,rz:.13},{y:.14,rx:.19,rz:.16}],{n:8,jag:.05,seed:3}),S3),
    st(loft([{y:.10,rx:.19,rz:.15},{y:.28,rx:.265,rz:.185,z:-.01},{y:.46,rx:.30,rz:.20,z:-.03},{y:.57,rx:.22,rz:.17,z:-.04},{y:.63,rx:.10,rz:.09,z:-.05}],{n:9,jag:.07,seed:8,rot:.2}),S2),
    /* chest slabs around the dark hollow of the core */
    ...[[.155,.44,.17,-.30,.15,.17],[-.155,.44,.17,.30,.15,.17],[.165,.24,.16,.5,.13,.14],[-.165,.24,.16,-.5,.13,.14],[0,.135,.165,0,.17,.09],[0,.525,.145,0,.17,.09]].map((p,i)=>st(plate([[-p[4]*.75,-p[5]*.7],[p[4]*.6,-p[5]*.85],[p[4]*.95,.1*p[5]],[p[4]*.5,p[5]*.8],[-p[4]*.6,p[5]*.75],[-p[4],0]],.09,{bevel:.025}),i%2?S1:'#96907f',{at:[p[0],p[1],p[2]],rot:[i>3?(i>4?-.4:.35):0,p[0]*2.4,p[3]],scale:[.78,.78,1],seed:i+20})),
    st(loft([{y:-.02,rx:.125,rz:.125},{y:.02,rx:.105,rz:.105}],{n:7}),'#1c2a2c',{at:[0,.335,.165],rot:[PI/2,0,0]}),
    /* moss on the shoulders */
    ...[[.23,.56,.05,.10],[-.25,.545,.03,.115],[-.12,.60,-.10,.10],[.10,.12,.17,.05]].map((p,i)=>mesh(rock(p[3],i+5,.2),MO,{at:[p[0],p[1],p[2]],scale:[1,.42,1],jit:.2,seed:i})),
    /* crystals on the back */
    ...[[.10,.52,-.12,.35,1,-.35,.40,.062],[-.10,.50,-.13,-.45,1,-.4,.34,.055],[.0,.50,-.16,-.05,1,-.55,.44,.07],[.21,.48,-.10,1,.9,-.35,.27,.045],[-.22,.46,-.10,-1,.8,-.3,.25,.042],[.05,.32,-.18,.3,.5,-1,.22,.05],[-.12,.28,-.17,-.4,.35,-1,.18,.04]].map(p=>shard([p[0],p[1],p[2]],[p[3],p[4],p[5]],p[6],p[7],G1,p[6]>.3?G2:G3)),
    mesh(cloth(.13,.30,{nx:2,ny:3,torn:.4,flare:.3,wave:.04,seed:9}),col.accent||C.orange,{at:[.0,.10,.165],rot:[-.12,0,0],jit:.15}),
    st(loft([{y:.055,rx:.198,rz:.178},{y:.10,rx:.205,rz:.182}],{n:8}),C.leatherDark));
  const core=part([0,.335,.185],null,lum(gem(.068,1.25),'#f4fffb','#2fd9bd'));const aura=part([0,.335,.262],null,soft(0,.19,'#2fe8c8',null,10));torso.add(core,aura);
  const e=eyes(.05,.052,.112,.034,'#a6ffee',.05);
  const head=part([0,.55,.13],[.05,0,0],st(loft([{y:-.055,pts:[[.075,-.07],[.085,.07],[.04,.11],[-.04,.11],[-.085,.07],[-.075,-.07]]},{y:.03,pts:[[.10,-.08],[.105,.06],[.05,.10],[-.05,.10],[-.105,.06],[-.10,-.08]]},{y:.08,pts:[[.10,-.08],[.105,.06],[.05,.10],[-.05,.10],[-.105,.06],[-.10,-.08]]},{y:.17,pts:[[.06,-.07],[.065,.03],[.03,.06],[-.03,.06],[-.065,.03],[-.06,-.07]]}]),S1),
    mesh(box(.17,.05,.02),'#15191b',{at:[0,.05,.097]}),st(box(.225,.05,.10,{top:.8}),'#a39c89',{at:[0,.10,.075],rot:[.22,0,0]}),st(box(.15,.065,.09,{top:1.15}),'#96907f',{at:[0,-.035,.075]}),
    shard([.02,.14,-.01],[.1,1,-.25],.15,.034,G1,G2),shard([-.05,.13,-.02],[-.5,1,-.3],.10,.025,G1,G3),e);torso.add(head);
  const arms=SIDES.map((s,i)=>{const a=part([s*.27,.47,.0],[0,0,0],st(rock(.135,i+11,.13),i?S1:'#96907f',{at:[s*.02,.01,0],scale:[1,.95,1.05]}),st(loft([{y:-.24,rx:.065,rz:.07},{y:-.02,rx:.085,rz:.09}],{n:6}),S3,{at:[s*.03,0,0]}),
    st(loft([{y:-.44,rx:.115,rz:.12},{y:-.32,rx:.135,rz:.14},{y:-.16,rx:.10,rz:.11},{y:-.10,rx:.06,rz:.065}],{n:7,jag:.07,seed:i+13,rot:.2}),S2,{at:[s*.045,0,.05]}),
    ...[0,1,2].map(k=>st(box(.062,.12,.09,{top:1.1}),S1,{at:[s*.045+(k-1)*.07,-.475,.135-Math.abs(k-1)*.02],rot:[.12,0,0],seed:k+i*3})),st(box(.06,.09,.07),S1,{at:[-s*.075,-.42,.10],rot:[.1,0,s*.3]}),
    shard([s*.10,-.22,.04],[s*.8,.8,-.1],.15,.036,G1,G2),shard([s*.09,-.30,-.02],[s*1,.4,-.4],.11,.028,G1,G3),...(i?[]:[mesh(rock(.07,3,.2),MO,{at:[s*.03,.115,.01],scale:[1.2,.4,1.1],jit:.2})]));torso.add(a);return a;});
  /* small shards the core keeps afloat */
  const bits=[[.0,.30],[2.1,.33],[4.2,.28]].map((b,i)=>{const p=part([0,0,0],null,lum(gem(.02+i*.004,1.9),G1,G2));torso.add(p);return [p,b];});
  return {root:group(bake(group(...legs)),torso),tick(t){const b=sin(t*1.25),q=glance(t);torso.position.y=.34+b*.007;torso.scale.set(1+b*.008,1,1+b*.014);turn(torso,0,sin(t*.4)*.03,sin(t*.62)*.012);turn(head,-q*.22+b*.02,-q*.6+sin(t*.5)*.10,0);arms.forEach((a,i)=>turn(a,sin(t*1.25+i)*.035,0,(i?-1:1)*(.012+b*.018)));
    const p=1+.10*sin(t*2.6)+.05*sin(t*7.1);core.scale.setScalar(p);core.rotation.y=t*.7;aura.scale.setScalar(1.05+.22*sin(t*2.6));e.scale.y=blink(t);bits.forEach(([m,[a,r]],i)=>{const w=t*.55+a;m.position.set(cos(w)*r*.75,.74+sin(t*1.3+i*2)*.03,sin(w)*r*.6-.08);m.rotation.y=t+i;});}};}

/* shared: a front leg with claws. a = shoulder, k = knee, f = foot */
function paw(a,k,f,r,c,c2,claw,o={}){const s=Math.sign(f[0])||1;return [mesh(tube([[...a,r*1.35],[...k,r],[f[0],f[1]+.05,f[2]-.02,r*.72]],{n:5,k:2,up:[0,0,1]}),c,{jit:.12,grad:.3,...o}),mesh(loft([{y:0,rx:r*1.15,rz:r*1.4},{y:.075,rx:r*.8,rz:r*.95}],{n:6,rot:.3}),c2||c,{at:[f[0],f[1],f[2]+.01],jit:.12}),
  ...[-1,0,1].flatMap(i=>[mesh(spike([f[0]+i*r*.62,f[1]+.032,f[2]+r*.8],[f[0]+i*r*.85,f[1]+.005,f[2]+r*2.15],r*.42,3),claw,{seed:i+5})])];}
/* eagle style wing: arm plus fan of long feathers with two rows of coverts. s = side */
function wing(s,at,rot,{main,dark,cover,tip,size=1,glow,ends,hot}){const K=size,W=[s*.10*K,.23*K,-.02],p=[],n=9;
  for(let i=0;i<n;i++){const f=i/(n-1),a=1.62-f*2.25,l=(.40-.17*f+(i%2?-.02:0))*K,o=f<.6?W:[W[0]*(1-(f-.6)*1.6),W[1]*(1-(f-.6)*1.7),-.02],b=[o[0]+s*cos(a)*l,o[1]+sin(a)*l,-.055+f*.02-(i%2)*.012],m=t=>[o[0]+(b[0]-o[0])*t,o[1]+(b[1]-o[1])*t,o[2]+(b[2]-o[2])*t];
    p.push(mesh(leaf(o,b,.052*K,[0,0,1],{at:.68}),i%2?main:dark,{jit:.13,seed:i,grad:.2}));if(glow&&i<ends)p.push(lum(leaf(m(.70),[b[0]+(b[0]-o[0])*.03,b[1]+(b[1]-o[1])*.03,b[2]+.006],.036*K,[0,0,1],{at:.42,root:.75}),glow,tip,{seed:i,at:[0,0,.014]}));
    if(i<8){const l2=l*.56,a2=a-.08;p.push(mesh(leaf([o[0]*.9,o[1]*.92,.012],[o[0]*.9+s*cos(a2)*l2,o[1]*.92+sin(a2)*l2,-.012],.046*K,[0,0,1]),hot||main,{jit:.12,seed:i+20}));}
    if(i%2===0){const l3=l*.32;p.push(mesh(leaf([o[0]*.8,o[1]*.85,.035],[o[0]*.8+s*cos(a)*l3,o[1]*.85+sin(a)*l3,.018],.044*K,[0,0,1]),cover,{jit:.12,seed:i+40}));}}
  p.push(mesh(tube([[0,-.05,.0,.055*K],[s*.055*K,.10*K,.02,.05*K],[W[0],W[1]+.01,.0,.034*K],[W[0]+s*.03,W[1]+.09*K,-.02,.004]],{n:5,k:4,up:[0,0,1]}),cover,{jit:.12}));return part(at,rot,p);}

/* ---------- Skyreach Griffin: eagle front, lion behind, glowing flight feathers ---------- */
function griffin(col){const FUR='#a8702f',FUR2='#8a5626',CR='#e9dab4',CR2='#c9ad78',GR='#3c4c66',GR2='#28344a',BK='#e3a63a',SK1='#c8f3ff',SK2='#38a8f0';
  const ruff=[];for(let r=0;r<3;r++)for(let i=0;i<8;i++){const a=(i+(r%2)*.5)/8*PI*2,q=.125+r*.032,y=.76-r*.085,ca=cos(a),sa=sin(a);ruff.push(mesh(leaf([ca*q,y,sa*q*.95+.07],[ca*(q+.055),y-.15,sa*(q+.05)+.075],.055,[ca,.35,sa]),r===2?CR2:r?CR:'#f4ead0',{seed:r*8+i,jit:.10}));}
  const st=bake(group(
    mesh(tube([[0,.17,-.27,.11],[0,.24,-.17,.185],[0,.42,-.04,.185],[0,.60,.05,.165],[0,.76,.07,.12]],{n:8,k:5,up:[0,1,-1],jag:.03}),FUR,{jit:.11,grad:.3}),ruff,
    SIDES.flatMap((s,i)=>[mesh(tube([[s*.12,.35,-.16,.07],[s*.185,.22,-.12,.13],[s*.19,.10,-.02,.10]],{n:7,k:3,up:[0,0,1],jag:.04}),FUR,{seed:i+4,jit:.12,grad:.35}),mesh(loft([{y:0,rx:.07,rz:.12},{y:.05,rx:.068,rz:.115},{y:.09,rx:.04,rz:.06,z:-.03}],{n:7}),FUR2,{at:[s*.215,0,.085],rot:[0,s*.25,0]}),...[-1,0,1].map(k=>mesh(box(.035,.045,.05,{top:.8}),FUR,{at:[s*.215+k*.042+s*.025,.024,.19-Math.abs(k)*.012],rot:[0,s*.25,0]})),
      /* feathered thighs over scaled eagle legs */
      mesh(tube([[s*.085,.52,.12,.085],[s*.105,.36,.17,.078],[s*.105,.24,.185,.05]],{n:6,k:2,up:[0,0,1]}),CR2,{jit:.13,seed:i}),...[0,1,2].map(k=>mesh(leaf([s*.105+(k-1)*.045,.36,.225-Math.abs(k-1)*.02],[s*.108+(k-1)*.055,.20,.235-Math.abs(k-1)*.02],.035),CR,{seed:k})),
      mesh(tube([[s*.105,.26,.18,.034],[s*.105,.06,.195,.036]],{n:5,up:[0,0,1]}),BK,{kind:'metal'}),...[-1,0,1].flatMap(k=>[mesh(tube([[s*.105,.045,.195,.032],[s*.105+k*.05,.034,.265,.024]],{n:4}),BK,{kind:'metal'}),mesh(spike([s*.105+k*.05,.036,.255],[s*.105+k*.066,.004,.325],.022),'#2b2320')])]),
    /* harness in the player's colour with a sky stone */
    mesh(tube([[-.17,.60,.12,.02],[-.10,.505,.225,.024],[0,.47,.262,.026],[.10,.505,.225,.024],[.17,.60,.12,.02]],{n:4,k:6}),col.accent||C.orange,{jit:.14}),mesh(plate([[-.05,0],[0,-.06],[.05,0],[0,.06]],.025,{bevel:.008}),C.gold,{kind:'metal',at:[0,.465,.285]}),lum(gem(.022,1.3),SK1,SK2,{at:[0,.465,.302]})));
  const wL=wing(1,[.12,.60,-.05],[-.10,.62,-.10],{main:GR,dark:GR2,cover:FUR,tip:'#1f8fe0',glow:SK1,ends:7,size:1.0,hot:'#7f92ab'}),wR=wing(-1,[-.12,.60,-.05],[-.10,-.30,.16],{main:GR,dark:GR2,cover:FUR,tip:'#1f8fe0',glow:SK1,ends:7,size:1.0,hot:'#7f92ab'});
  const e=eyes(.0965,.122,.121,.034,'#ffd34a',.72);
  const head=part([0,.76,.07],[.06,0,0],mesh(tube([[0,-.04,-.02,.12],[0,.06,.0,.135],[0,.15,.03,.13],[0,.20,.02,.07]],{n:8,k:3,up:[0,0,1],jag:.03}),CR,{jit:.08}),mesh(tube([[0,.12,.05,.105],[0,.115,.14,.075]],{n:7}),'#f4ead0',{jit:.07}),
    /* hooked beak */
    mesh(tube([[0,.12,.12,.066],[0,.125,.19,.055],[0,.085,.255,.034],[0,.01,.265,.001]],{n:6,k:4,flat:1.1}),BK,{kind:'metal',jit:.07}),mesh(tube([[0,.065,.12,.045],[0,.048,.20,.02],[0,.045,.225,.001]],{n:5,k:2,flat:.6}),'#a86a24',{kind:'metal'}),
    ...SIDES.flatMap((s,i)=>[mesh(box(.082,.062,.05),'#2a1c14',{at:[s*.079,.122,.10],rot:[0,s*.72,0]}),mesh(leaf([s*.02,.135,.205],[s*.165,.205,-.01],.048,[s*.35,1,.35],{t:.5,at:.45}),CR2,{seed:i}),
      /* ear tufts and a swept crest */
      mesh(leaf([s*.085,.17,-.01],[s*.16,.30,-.17],.040,[s,.4,.6]),GR,{seed:i+3}),mesh(leaf([s*.10,.13,-.03],[s*.19,.20,-.17],.040,[s,.4,.6]),FUR,{seed:i+5})]),...[[0,.22,.03,.36,-.12,.05],[.04,.2,-.02,.31,-.17,.045],[-.04,.2,-.02,.31,-.17,.045],[0,.16,-.08,.20,-.24,.05]].map((q,i)=>mesh(leaf([q[0],q[1],q[2]],[q[0]*2.2,q[3],q[4]],q[5],[0,1,.6]),i%2?FUR:GR,{seed:i})),e);head.scale.setScalar(1.1);
  const tail=part([0,.14,-.32],null,mesh(tube([[0,0,0,.045],[.14,-.06,-.07,.038],[.27,-.05,.0,.032],[.325,.08,.05,.028],[.29,.20,.03,.024]],{n:5,k:6}),FUR,{jit:.1}),...[0,1,2,3,4].map(i=>mesh(leaf([.295,.17,.035],[.285+cos(i*1.26)*.07,.38-(i%2)*.04,.03+sin(i*1.26)*.07],.05,[cos(i*1.26),0,sin(i*1.26)]),i%2?GR:GR2,{seed:i})));
  return {root:group(...(col.stage?[ledge(.42,17,'#7b7f88','#626773','#66763f')]:[]),st,wL,wR,head,tail),tick(t){const b=sin(t*1.7),q=glance(t,3),f=sin(t*1.7-.5)*.05+Math.max(0,sin(t*.45))**8*sin(t*9)*(col.stage?.30:.10);st.scale.set(1+b*.007,1+b*.006,1+b*.012);turn(wL,0,-f*.6,f);turn(wR,0,f*.6,-f);turn(head,-q*.20+b*.02,-q*.65+Math.round(sin(t*.37)*1.4)*.12*(1-q),q*.10);head.position.y=.76+b*.005;turn(tail,sin(t*1.1)*.05,sin(t*.9)*.12,sin(t*1.3)*.05);e.scale.y=blink(t,1);}};}

/* ---------- Storm Serpent: a coil of thunder ---------- */
function serpent(col){const B1='#2f4763',B2='#24354d',BE='#b9c4c4',Y1='#fffbd0',Y2='#ffc21f',HO='#d8cfb0';
  const cp=[];for(let i=0;i<=17;i++){const f=i/17,a=.75+f*PI*3.32,r=.315-.145*f;cp.push([cos(a)*r,.09+f*.27,sin(a)*r*.95,f<.22?.02+f*.38:.103]);}
  const co=sweep(cp,{n:6,k:30,rot:.2,belly:[4],jag:.03}),pl=[];co.fr.forEach((q,i)=>{if(i>4&&i<30&&i%2===0){const o=q.u.clone().multiplyScalar(.7).addScaledVector(V([q.p.x,0,q.p.z]).normalize(),.75).normalize(),a=q.p.clone().addScaledVector(o,q.r*.70),b=a.clone().addScaledVector(o,.085).addScaledVector(q.t,-.055);pl.push(lum(leaf(a.clone().addScaledVector(q.t,.05).toArray(),b.toArray(),.032,q.s.toArray(),{t:.3}),Y1,Y2));}});
  const still=bake(group(mesh(co.g,B1,{jit:.15,grad:.35}),mesh(co.b,BE,{jit:.10}),pl,mesh(spike([cp[1][0],cp[1][1],cp[1][2]],[cp[0][0]+.02,.10,cp[0][2]+.07],.03,4),Y2,{kind:'glow'})));
  /* the raised neck with a hood of storm sails */
  const ne=sweep([[0,-.12,.05,.10],[0,.05,-.07,.108],[0,.22,-.09,.10],[0,.37,.01,.098],[0,.49,.09,.08]],{n:8,k:8,up:[0,0,-1],belly:[5,6],jag:.02}),hood=[];
  SIDES.forEach((s,i)=>{const P=[[s*.05,.56,.02],[s*.22,.66,.02],[s*.325,.50,.0],[s*.315,.32,-.02],[s*.21,.16,-.05],[s*.05,.06,-.07]],c=[s*.075,.32,-.02],J=[];for(let k=0;k<5;k++){const a=P[k],b=P[k+1],m=[(a[0]+b[0])/2*.84,(a[1]+b[1])/2,(a[2]+b[2])/2-.02];J.push([c,a,m],[c,m,b]);}
    hood.push(mesh(tri(J),'#4a719c',{seed:i+3,jit:.16,grad:.25}));for(let k=1;k<5;k++)hood.push(mesh(spike([c[0],c[1],c[2]+.012],[P[k][0]*1.07,P[k][1]+(P[k][1]-c[1])*.08,P[k][2]],.024,4),B2));
    /* lightning drawn on the sail */
    const z=[[.095,.52],[.185,.505],[.15,.41],[.255,.385],[.19,.29],[.225,.225]];for(let k=0;k<z.length-1;k++){const a=z[k],b=z[k+1];hood.push(mesh(tube([[s*a[0],a[1],.028,.016-k*.0018],[s*b[0],b[1],.028,.014-k*.0022]],{n:3}),k%2?Y2:'#ffdb52',{kind:'glow'}));}});
  const bk=[];ne.fr.forEach((q,i)=>{if(i>1&&i<8){const a=q.p.clone().addScaledVector(q.u,q.r*.8);bk.push(lum(leaf(a.toArray(),a.clone().addScaledVector(q.u,.065).addScaledVector(q.t,-.055).toArray(),.028,q.s.toArray()),Y1,Y2));}});
  const e=eyes(.081,.046,.1195,.042,'#ffe23a',.62,-.10),jaw=part([0,-.01,.02],[.20,0,0],mesh(tube([[0,-.02,-.02,.062],[0,-.035,.11,.055],[0,-.03,.21,.022]],{n:6,k:2,flat:.5}),BE,{jit:.1}),mesh(tube([[0,-.012,.05,.03],[0,-.012,.17,.014]],{n:4,flat:.4}),'#8c2f3c'),...SIDES.map(s=>mesh(spike([s*.032,-.015,.175],[s*.034,.03,.185],.009),HO)));
  const head=part([0,.485,.09],[.12,0,0],mesh(tube([[0,.0,-.06,.075],[0,.035,.03,.115],[0,.035,.12,.092],[0,.012,.205,.062],[0,.0,.245,.03]],{n:7,k:4,flat:.72,jag:.02}),B1,{jit:.12,grad:.3}),jaw,
    ...SIDES.flatMap((s,i)=>[mesh(leaf([s*.026,.078,.185],[s*.145,.128,-.03],.038,[s*.4,1,.3],{t:.45}),'#5d86b6',{seed:i}),mesh(box(.07,.055,.03),'#0f141c',{at:[s*.074,.047,.10],rot:[0,s*.62,0]}),mesh(leaf([s*.018,.058,.225],[s*.066,.082,.07],.026,[s*.3,1,.3],{t:.4}),'#6f97c6',{seed:i}),mesh(gem(.009,1),Y2,{kind:'glow',at:[s*.024,.02,.252]}),mesh(tube([[s*.06,.085,-.01,.036],[s*.115,.14,-.09,.028],[s*.135,.22,-.13,.016],[s*.12,.30,-.10,.001]],{n:5,k:4,up:[0,0,1]}),HO,{jit:.12}),mesh(spike([s*.10,.02,.0],[s*.20,.035,-.09],.028),HO,{seed:i}),mesh(spike([s*.05,.0,.19],[s*.052,-.075,.205],.013),'#fff6dc'),mesh(spike([s*.025,-.0,.225],[s*.028,-.04,.235],.009),'#fff6dc')]),
    lum(leaf([0,.105,.15],[0,.19,-.09],.034,[0,1,0],{t:.5}),Y1,Y2),e);head.scale.setScalar(1.14);
  const neck=part([.0,.40,-.10],null,mesh(ne.g,B1,{jit:.13,grad:.2}),mesh(ne.b,BE,{jit:.10,grad:.1}),hood,bk,head,mesh(tube([[-.105,.13,-.07,.018],[-.08,.115,.02,.021],[0,.11,.045,.022],[.08,.115,.02,.021],[.105,.13,-.07,.018]],{n:4,k:5}),col.accent||C.orange,{jit:.12}));
  /* bolts that jump around the coil; a few shapes shown in turn */
  const bolt=sd=>{const r=rng(sd),q=[];let a=sd*1.9,y=.10+r()*.15,p=[cos(a)*.36,y,sin(a)*.34];for(let i=0;i<5;i++){a+=.20+r()*.12;y+=(i%2?-.05:.13)+r()*.03;const R=.36+(i%2?.03:-.015),n=[cos(a)*R,y,sin(a)*R*.95];q.push(mesh(tube([[...p,.011-i*.0014],[...n,.0095-i*.0014]],{n:3}),i%2?Y1:'#ffe566',{kind:'glow',seed:i}));if(i===2)q.push(mesh(spike(n,[n[0]*1.08,n[1]+.10,n[2]*1.02],.007,3),Y1,{kind:'glow'}));p=n;}return part([0,0,0],null,q);};
  const bolts=[1,2,3,4,5].map(bolt);
  return {root:group(still,neck,bolts),tick(t){const b=sin(t*1.4),q=glance(t,6);still.scale.set(1+b*.012,1,1+b*.012);turn(neck,b*.025,sin(t*.7)*.09-q*.25,sin(t*.9)*.05);turn(head,-b*.05-q*.15,-q*.5+sin(t*.7+.6)*.12,sin(t*.9+.8)*-.06);turn(jaw,Math.max(0,sin(t*.8))**6*.22);e.scale.y=blink(t,2);
    bolts.forEach((m,i)=>{const k=t*1.5+i*.62,w=k%1;m.visible=(Math.floor(k)+i*2)%3!==1&&w<.62&&(w*22|0)%4!==3;m.rotation.y=Math.floor(k)*2.1;});}};}

/* ---------- Dawn Phoenix: rises from its own ashes ---------- */
function phoenix(col){const R1='#b8341f',R2='#8a2119',OR='#e0702a',GO='#f0b03c',F1='#ffe27a',F2='#ff7a12',F3='#ff4a10';
  const nest=bake(group(...[0,1,2,3,4,5].map(i=>mesh(rock(.075+(i%3)*.018,i+2,.25),i%3?'#3a3233':'#5d4c4b',{at:[cos(i*1.05)*(.16+(i%2)*.05),.018,sin(i*1.05)*(.14+(i%2)*.04)],scale:[1.25,.65,1.1],seed:i})),...[[0,.05,.02,.07],[.10,.045,.07,.04],[-.11,.04,.06,.042]].map((p,i)=>lum(rock(p[3],i+3,.3),F1,F3,{at:[p[0],p[1],p[2]]}))),soft(0,.30,'#ff6a1a',[0,.09,.16],12));
  const fl=[[0,.0,.02,.19,.055],[.085,-.02,.05,.12,.036]].map((p,i)=>part([p[0],.055+p[1],p[2]],null,lum(tube([[0,0,0,p[4]*.5],[0,p[3]*.3,0,p[4]],[.012,p[3]*.7,0,p[4]*.45],[0,p[3],0,.001]],{n:5,up:[0,0,1]}),F1,F3)));
  /* long tail plumes, each ending in a burning eye */
  const plumes=[];[[0,1.0],[.13,.95],[-.13,.95],[.24,.72],[-.24,.72]].forEach(([x,L],i)=>{const w=sweep([[x*.25,.02,-.02,.028],[x*.75,-.15*L,-.09,.024],[x*1.05,-.32*L,-.06,.018],[x*1.4,-.47*L,.05,.010]],{n:3,k:4,up:[0,0,1]});plumes.push(mesh(w.g,R2,{jit:.1}));w.fr.forEach((f,k)=>{if(k<4)SIDES.forEach(s=>{const o=V([1,0,0]).addScaledVector(f.t,-f.t.x).normalize();plumes.push(mesh(leaf(f.p.toArray(),f.p.clone().addScaledVector(f.t,.17).addScaledVector(o,s*(.075-k*.008)).toArray(),.036,[0,.2,1]),[GO,OR,R1,OR][k],{seed:i*8+k}));});});
    const E=w.fr[4].p,T=w.fr[4].t,z=E.clone().addScaledVector(T,.15),a=E.clone().addScaledVector(T,-.05);plumes.push(lum(leaf(a.toArray(),z.toArray(),.058,[0,.3,1],{at:.5,root:.3}),F1,F2),mesh(leaf(a.clone().addScaledVector(T,.02).add(V([0,.014,.03])).toArray(),E.clone().addScaledVector(T,.08).add(V([0,.01,.03])).toArray(),.026,[0,.3,1],{at:.5}),R1));});
  const tail=part([0,.60,-.08],null,plumes);
  const scales=[];for(let r=0;r<4;r++)for(let i=0;i<5;i++){const a=(i-2+(r%2)*.5)*.52,q=[.095,.13,.135,.10][r],y=.86-r*.075,sa=sin(a),ca=cos(a);scales.push(mesh(leaf([sa*q,y,ca*q*1.02+.035-r*.008],[sa*(q+.016),y-.115,ca*(q+.015)+.03-r*.01],.045,[sa,.2,ca]),[GO,'#ea9134',OR,R1][r],{seed:r*5+i,jit:.12}));}
  const bodyP=part([0,0,0],null,mesh(tube([[0,.50,-.09,.045],[0,.60,-.03,.115],[0,.73,.02,.135],[0,.86,.03,.095],[0,.94,.035,.07]],{n:8,k:6,up:[0,0,-1],jag:.02}),R1,{jit:.12}),scales,
    SIDES.flatMap((s,i)=>[mesh(tube([[s*.06,.60,.03,.05],[s*.075,.51,.055,.03]],{n:5,up:[0,0,1]}),OR),mesh(tube([[s*.075,.53,.05,.016],[s*.08,.455,.05,.015]],{n:4,up:[0,0,1]}),GO,{kind:'metal'}),...[-1,0,1].map(k=>mesh(spike([s*.08,.46,.052],[s*.08+k*.032,.40,.095-Math.abs(k)*.01],.014),GO,{kind:'metal'}))]),
    mesh(loft([{y:.885,rx:.093,rz:.093},{y:.915,rx:.092,rz:.092}],{n:8}),col.accent||C.orange,{at:[0,0,.032],kind:'metal'}),lum(gem(.022,1.5),F1,F2,{at:[0,.875,.135]}));
  const e=eyes(.0655,.052,.0725,.026,'#fff0a0',.72);
  const crest=part([0,.10,.0],null,...[[0,.20,-.07,.034],[0,.17,-.15,.034],[.035,.155,-.10,.026],[-.035,.155,-.10,.026],[0,.10,-.19,.030]].map((p,i)=>lum(tube([[0,-.02,.02-i*.01,p[3]*.6],[p[0]*.6,p[1]*.4,p[2]*.55,p[3]],[p[0]*1.5,p[1],p[2],.001]],{n:4,k:3,up:[0,0,1]}),i%2?'#ffd25a':F1,i%2?F3:F2)));
  const head=part([0,.95,.04],[.08,0,0],mesh(tube([[0,-.03,-.01,.066],[0,.05,.012,.088],[0,.105,.0,.05]],{n:7,k:3,up:[0,0,1]}),R1,{jit:.09}),mesh(tube([[0,.045,.045,.066],[0,.04,.095,.046]],{n:6}),OR,{jit:.08}),mesh(tube([[0,.055,.075,.044],[0,.056,.13,.036],[0,.03,.175,.020],[0,-.02,.180,.001]],{n:5,k:4,rot:PI/10}),'#ffc94a',{kind:'metal'}),mesh(tube([[0,.02,.08,.028],[0,.008,.14,.001]],{n:4,flat:.6}),'#7a3a1c'),
    ...SIDES.flatMap(s=>[mesh(box(.056,.046,.03),'#2a100c',{at:[s*.056,.052,.060],rot:[0,s*.72,0]}),mesh(leaf([s*.012,.072,.115],[s*.115,.13,-.04],.030,[s*.4,1,.4],{t:.5}),GO)]),crest,e);head.scale.setScalar(1.18);
  const O={main:R1,dark:R2,cover:GO,tip:'#ff5a08',glow:'#ffd75a',ends:8,size:1.06,hot:OR},wL=wing(1,[.095,.80,-.01],[.08,.68,-.22],O),wR=wing(-1,[-.095,.80,-.01],[.08,-.36,.30],O),fly=group(bodyP,tail,head,wL,wR);
  const sp=[0,1,2,3].map(i=>part([0,0,0],null,lum(gem(.014+(i%3)*.004,1.6),F1,F2)));
  const bend=flex(tail,(x,y,z,t)=>{const k=Math.min(0,y)**2*4;return [sin(t*1.9+y*7+x*3)*.05*k,0,cos(t*1.5+y*6)*.05*k];});
  return {root:group(...(col.stage?[]:[nest,fl]),fly,sp),tick(t){const b=sin(t*2.1),q=glance(t,1.5),w=col.stage?sin(t*4.1)*1.9:b;fly.position.y=b*.022-.035;turn(wL,0,-w*.10,w*.13);turn(wR,0,w*.10,-w*.13);turn(head,-q*.2+b*.03,-q*.65+sin(t*.6)*.13,q*.1);bend(t);crest.scale.set(1+.07*sin(t*11),1+.10*sin(t*8.3)+.05*sin(t*13),1);turn(crest,sin(t*5)*.05,0,sin(t*3.7)*.06);
    fl.forEach((f,i)=>{f.scale.set(1+.1*sin(t*7+i),1+.22*sin(t*9+i*2)+.1*sin(t*15+i),1);f.rotation.y=t*.8+i;});sp.forEach((m,i)=>{const w=(t*.28+i/4)%1,a=i*2.4+w*3;m.position.set(cos(a)*(.10+w*.20),.08+w*.85,sin(a)*(.10+w*.14)+.03);m.scale.setScalar(Math.max(.01,sin(w*PI)));});e.scale.y=blink(t,3);}};}

/* ---------- Aurum Dragon: guards a hoard built one day at a time ---------- */
function dragon(col){const G1='#8a5426',G2='#57331d',GP='#f2bd48',CRM='#a5332a',CRM2='#74211f',IV='#eadfc0',HORN='#5a3a2a',F1='#fff0a8',F2='#ff8a1c';
  const coin=(x,y,z,rx,rz,i)=>mesh(plate([0,1,2,3,4].map(k=>[cos(k*1.257)*.055,sin(k*1.257)*.055]),.018),i%3?C.gold:'#ffdc74',{kind:'metal',at:[x,y,z],rot:[rx-PI/2,rz,i],seed:i}),r=rng(12);
  const hoard=group(mesh(loft([{y:0,rx:.385,rz:.33},{y:.045,rx:.33,rz:.28},{y:.10,rx:.22,rz:.18}],{n:9,jag:.09,seed:5}),'#b98426',{kind:'metal',jit:.30}),...[...Array(9)].map((_,i)=>{const a=i*.698+.1,q=.27+r()*.09;return coin(cos(a)*q,.055+r()*.03,sin(a)*q*.88,(r()-.3)*1.2,(r()-.5)*1.1,i);}),mesh(gem(.045,1.2),'#4fb0c8',{kind:'metal',at:[-.22,.09,.24],rot:[.5,0,.6]}),mesh(gem(.035,1.2),'#b7342f',{kind:'metal',at:[.13,.09,.31],rot:[1,0,.4]}));
  const by=.07,Y=(x,y,z,q)=>[x,y+by,z,q],bd=sweep([Y(0,.14,-.24,.10),Y(0,.23,-.15,.185),Y(0,.40,-.05,.19),Y(0,.57,.02,.165),Y(0,.70,.0,.115)],{n:8,k:5,up:[0,1,-1],jag:.02}),plates=[],spn=[];
  for(let i=0;i<5;i++){const y=[.27,.35,.43,.51,.59][i]+by,z=[.10,.14,.165,.175,.165][i],w=[.10,.12,.13,.125,.105][i];plates.push(mesh(loft([{y:-.045,pts:[[-w*.8,-.05],[-w*.5,.035],[0,.06],[w*.5,.035],[w*.8,-.05]]},{y:.03,pts:[[-w,-.05],[-w*.6,.02],[0,.045],[w*.6,.02],[w,-.05]]}]),i%2?'#f6dc98':'#efcf85',{kind:'metal',at:[0,y,z],rot:[-.18,0,0],seed:i}));if(i<4)plates.push(mesh(box(w*1.45,.014,.03),F2,{kind:'glow',at:[0,y+.037,z+.018],seed:i}));}
  bd.fr.forEach((q,i)=>{if(i>0){const a=q.p.clone().addScaledVector(q.u,q.r*.85);spn.push(mesh(leaf(a.toArray(),a.clone().addScaledVector(q.u,.11).addScaledVector(q.t,-.05).toArray(),.045,q.s.toArray()),GP,{kind:'metal',seed:i}));}});
  const st=bake(group(mesh(bd.g,G1,{jit:.12,grad:.35}),plates,spn,SIDES.flatMap((s,i)=>[mesh(tube([Y(s*.11,.34,-.14,.07),Y(s*.19,.21,-.09,.135),Y(s*.20,.10,.01,.10)],{n:6,k:3,up:[0,0,1],jag:.03}),G1,{seed:i+4,jit:.13,grad:.35}),mesh(leaf(Y(s*.27,.33,-.13).slice(0,3),Y(s*.315,.13,-.03).slice(0,3),.07,[s,.3,.4]),GP,{kind:'metal'}),...paw(Y(s*.2,.12,-.02).slice(0,3),Y(s*.21,.07,.04).slice(0,3),[s*.225,by-.02,.10],.062,G1,G2,IV),
      ...paw(Y(s*.11,.52,.08).slice(0,3),Y(s*.155,.32,.13).slice(0,3),[s*.135,by+.0,.215],.060,G1,G2,IV,{seed:i+9}),mesh(leaf(Y(s*.135,.585,.07).slice(0,3),Y(s*.215,.36,.15).slice(0,3),.075,[s,.2,.6]),GP,{kind:'metal'}),mesh(leaf(Y(s*.155,.33,.17).slice(0,3),Y(s*.15,.18,.225).slice(0,3),.042,[s*.4,0,1]),GP,{kind:'metal'})])));
  /* neck and head: heavy brow, long back-swept horns, furnace in the throat */
  const nk=sweep([[0,-.06,.0,.12],[0,.07,-.02,.098],[0,.17,.01,.088],[0,.23,.05,.08]],{n:8,k:4,up:[0,0,-1],belly:[5,6]}),thr=[];nk.fr.forEach((q,i)=>{if(i<5){const a=q.p.clone().addScaledVector(q.u,q.r*.85);if(i<4)thr.push(mesh(leaf(a.toArray(),a.clone().addScaledVector(q.u,.09).addScaledVector(q.t,-.05).toArray(),.036,q.s.toArray()),GP,{kind:'metal',seed:i}));if(i>0&&i<4)thr.push(mesh(box(q.r*1.35,.034,.04,{top:1.1}),'#efcf85',{kind:'metal',at:q.p.clone().addScaledVector(q.u,-q.r*.86).toArray(),rot:[-.1,0,0],seed:i}));}});
  const e=eyes(.0875,.052,.101,.038,'#ffd23a',.66),jaw=part([0,-.01,.03],[.26,0,0],mesh(tube([[0,-.035,-.02,.062],[0,-.04,.10,.054],[0,-.03,.20,.030]],{n:6,k:2,flat:.55}),G2,{jit:.1}),mesh(tube([[0,-.012,.0,.038],[0,-.014,.13,.024]],{n:5,flat:.5}),F2,{kind:'glow'}),...SIDES.flatMap(s=>[mesh(spike([s*.032,-.02,.17],[s*.034,.03,.18],.011),IV),mesh(spike([s*.044,-.02,.11],[s*.046,.02,.115],.010),IV)]),mesh(spike([0,-.055,.17],[0,-.13,.155],.022),GP,{kind:'metal'}));
  const head=part([0,.225,.05],[.10,0,0],mesh(tube([[0,.0,-.06,.08],[0,.04,.02,.115],[0,.035,.10,.092],[0,.018,.19,.066],[0,.018,.245,.045]],{n:7,k:4,flat:.85,jag:.02}),G1,{jit:.1,grad:.3}),mesh(leaf([0,.115,-.02],[0,.062,.25],.042,[0,1,0],{t:.35,at:.4}),GP,{kind:'metal'}),jaw,
    ...SIDES.flatMap((s,i)=>[mesh(box(.045,.045,.03),'#2a130c',{at:[s*.078,.055,.08],rot:[0,s*.72,0]}),mesh(leaf([s*.025,.085,.165],[s*.145,.145,-.03],.042,[s*.4,1,.3],{t:.45}),GP,{kind:'metal',seed:i}),mesh(tube([[s*.06,.09,-.02,.042],[s*.10,.16,-.10,.036],[s*.135,.20,-.20,.024],[s*.15,.29,-.26,.001]],{n:5,k:4}),IV,{jit:.13}),mesh(tube([[s*.055,.085,-.015,.050],[s*.075,.12,-.055,.045]],{n:6}),HORN),mesh(spike([s*.095,.02,-.01],[s*.185,.03,-.12],.030),IV,{seed:i}),mesh(spike([s*.085,-.02,.0],[s*.15,-.05,-.09],.024),IV,{seed:i+2}),mesh(spike([s*.03,.05,.225],[s*.045,.095,.215],.016),G2),mesh(spike([s*.045,.0,.205],[s*.047,-.045,.212],.014,3),IV)]),e);head.scale.setScalar(1.14);
  const neck=part([0,.72+by,.0],null,mesh(nk.g,G1,{jit:.12,grad:.2}),mesh(nk.b,F2,{kind:'glow'}),thr,head,mesh(tube([[-.115,.0,.0,.017],[-.08,-.02,.10,.02],[0,-.035,.135,.022],[.08,-.02,.10,.02],[.115,.0,.0,.017]],{n:3,k:5}),col.accent||C.orange,{jit:.12}));
  const batwing=s=>{const S=[0,0,0],W=[s*.13,.30,-.06],T=[[s*.27,.50,-.13],[s*.385,.27,-.15],[s*.345,-.01,-.14],[s*.16,-.20,-.10]],B=[0,-.16,-.02],p=[],L=[W,...T],J=[];
    for(let i=0;i<3;i++){const a=T[i],b=T[i+1],m=[(a[0]+b[0])*.5*.80+W[0]*.2,(a[1]+b[1])*.5*.80+W[1]*.2,(a[2]+b[2])*.5+.03];J.push([W,a,m],[W,m,b]);}J.push([W,T[3],[s*.05,.0,-.02]],[[s*.05,.0,-.02],T[3],B],[W,[s*.05,0,-.02],S]);p.push(mesh(tri(J),CRM,{jit:.16,grad:.4,seed:s+4}));
    T.forEach((q,i)=>{const m=[(W[0]+q[0])/2+s*.02,(W[1]+q[1])/2+.02,(W[2]+q[2])/2+.018];p.push(mesh(tube([[...W,.022],[...m,.016],[q[0]*1.02,q[1]*1.02,q[2],.002]],{n:3,up:[0,0,1]}),G2,{seed:i}));});p.push(mesh(tube([[0,-.05,0,.055],[s*.075,.12,.015,.044],[...W,.034]],{n:6,k:3,up:[0,0,1]}),G1,{jit:.12}),mesh(leaf([s*.02,-.02,.05],[s*.115,.25,.01],.045,[s*.2,0,1]),GP,{kind:'metal'}),mesh(spike(W,[W[0]-s*.01,W[1]+.12,W[2]+.05],.024),IV));
    return part([s*.115,.60+by,-.07],[-.06,s>0?.52:-.20,0],p);};
  const wL=batwing(1),wR=batwing(-1);
  const tq=sweep([[0,0,0,.095],[.17,-.05,-.03,.085],[.33,-.055,.10,.068],[.37,-.05,.29,.050],[.27,-.03,.45,.036],[.13,.0,.50,.022]],{n:5,k:8,jag:.02}),ts=[];tq.fr.forEach((q,i)=>{if(i>0&&i<8){const a=q.p.clone().addScaledVector(q.u,q.r*.8);ts.push(mesh(leaf(a.toArray(),a.clone().addScaledVector(q.u,.075-i*.003).addScaledVector(q.t,.04).toArray(),.032,q.s.toArray()),GP,{kind:'metal',seed:i}));}});
  const tail=part([0,.17+by,-.24],null,mesh(tq.g,G1,{jit:.12}),ts,...[[-.10,0,0,.05],[-.02,.07,.0,.035],[-.03,-.05,.02,.035]].map((d,i)=>lum(leaf([.14,.0,.50],[.14+d[0],.01+d[1],.505+d[2]],d[3],[0,0,1]),'#ffc23a','#ff6a10')));
  const heat=part([0,.44+by,.20],null,soft(0,.17,'#ff7a1c',[0,.02,.07],10));
  const puff=[0,1,2].map(i=>{const m=part([0,0,.25],null,lum(gem(.014+i*.003,1.4),F1,F2));head.add(m);return m;});
  return {root:group(bake(hoard),...(col.stage?[ledge(.42,31,'#6a625c','#544e4c','#5f6b3a')]:[]),st,neck,wL,wR,tail,heat),tick(t){const b=sin(t*1.35),q=glance(t,2);st.scale.set(1+b*.009,1+b*.004,1+b*.012);turn(neck,b*.025,sin(t*.5)*.07-q*.2,0);turn(head,-b*.03-q*.12,-q*.5+sin(t*.5+.5)*.10,q*.08);turn(jaw,b*.03+Math.max(0,sin(t*.62))**10*.25);const f=b*.05+Math.max(0,sin(t*.4+1))**10*sin(t*7)*(col.stage?.28:.09);turn(wL,0,-f,f*.7);turn(wR,0,f,-f*.7);turn(tail,0,sin(t*.8)*.035,0);heat.scale.set(1+b*.14,1+b*.12,1);e.scale.y=blink(t,1.7);
    puff.forEach((m,i)=>{const w=(t*.55+i/3)%1;m.position.set((i-1)*.02+sin(w*6+i)*.012,.03+w*.15,.255+w*.05);m.scale.setScalar(Math.max(.01,sin(w*PI)));});}};}

/* ---------- Void Kraken: haloed leviathan from beyond the map ---------- */
function kraken(col){const P1='#4a3470',P2='#2c2050',P3='#6d4d9c',UN='#c79ad6',S1='#ffe3ff',S2='#d24bff',H1='#fff3c0',H2='#ffbe3d',DK='#120c20';
  const legs=[],N=8;for(let i=0;i<N;i++){const a=(i+.5)/N*PI*2,c=cos(a),s=sin(a),fr=s>0,R=.25+(i%2)*.06,lo=.055+(i%3)*.03,w=i%2?1:-1,z=fr?1.15:1;const pts=[[c*.10,.52,s*.10,.075],[c*.16,.35,s*.15,.066],[c*(R-.03),.16+lo*.6,s*(R-.05),.056],[c*(R+.06),lo,s*(R+.03),.047],[c*(R+.125)-s*.02*w,lo+.09,s*(R+.08)+c*.02*w,.037*z],[c*(R+.09)-s*.06*w,lo+.20+fr*.05,s*(R+.05)+c*.06*w,.028*z],[c*(R+.02)-s*.05*w,lo+.215+fr*.06,s*(R-.02)+c*.05*w,.018],[c*(R+.03)-s*.02*w,lo+.155+fr*.04,s*(R)+c*.02*w,.003]];
    const q=sweep(pts,{n:5,k:9,rot:PI/10,up:[c,.6,s],belly:[3],jag:.02});legs.push(mesh(q.g,i%2?P1:'#5d4390',{seed:i,jit:.14,grad:.35}),mesh(q.b,UN,{seed:i}));if(s>-.5)q.fr.forEach((f,k)=>{if(k>3&&k<9){const o=f.p.clone().addScaledVector(f.u,-f.r*.90);legs.push(mesh(leaf(o.clone().addScaledVector(f.t,-f.r*.55).toArray(),o.clone().addScaledVector(f.t,f.r*.55).toArray(),f.r*.5,f.u.clone().negate().toArray(),{at:.5,root:.5}),S2,{kind:'glow',seed:k}));}});
    /* a cuff in the player's colour on one front arm */
    if(i===1)legs.push(mesh(tube([-.022,.022].map(d=>{const f=q.fr[3],p=f.p.clone().addScaledVector(f.t,d);return [p.x,p.y,p.z,f.r*1.2];}),{n:5,rot:PI/10,up:[c,.6,s]}),col.accent||C.orange,{jit:.12}));}
  const arms=part([0,0,0],null,legs),bend=flex(arms,(x,y,z,t)=>{const k=Math.max(0,.5-y),r=Math.hypot(x,z)+.01,q=k*k*.9,a=Math.atan2(z,x),w=sin(t*1.5+a*3-k*7)*q*.32,u=cos(t*1.2+a*2-k*5)*q*.18;return [-z/r*w+x/r*u,sin(t*1.5+a*3)*q*.08,x/r*w+z/r*u];});
  /* mantle: heavy brow over the eyes, ridged dome swept back */
  const mn=tube([[0,-.10,.02,.12],[0,.02,.03,.175],[0,.14,.02,.185],[0,.29,-.02,.21],[0,.43,-.06,.165],[0,.57,-.10,.085],[0,.69,-.15,.003]],{n:8,k:7,up:[0,0,-1],jag:.035,seed:4}),bits=[];
  [[.09,.40,.075,.016],[-.05,.46,.045,.012],[-.12,.36,.085,.017],[.02,.35,.165,.013],[.14,.30,.10,.012],[-.03,.28,.185,.010],[-.17,.27,.05,.012],[.06,.50,-.01,.010]].forEach((p,i)=>bits.push(lum(gem(p[3]*1.25,1.35),'#ffffff',i%2?S2:'#9fd0ff',{at:[p[0],p[1],p[2]]})));
  const e=part([0,.082,0],null,SIDES.map(s=>group(...[lum(rock(.072,3,.05),H1,'#ff9f1f',{scale:[1.05,.86,.45]}),mesh(geo([[0,-.052,0],[.016,0,0],[0,.052,0],[0,-.052,0],[0,.052,0],[-.016,0,0]].flat()),DK,{at:[0,0,.038]})].map(m=>{const g=group(m);g.position.set(s*.10,0,.168);g.rotation.y=s*.36;return g;}))));
  const fins=SIDES.map((s,i)=>part([s*.14,.34,-.08],null,mesh(tri([[[0,-.10,.02],[s*.20,.05,-.06],[0,.0,.03]],[[0,.0,.03],[s*.20,.05,-.06],[s*.10,.10,-.05]],[[0,.0,.03],[s*.10,.10,-.05],[s*.13,.21,-.10]],[[0,.0,.03],[s*.13,.21,-.10],[-s*.01,.13,-.02]]]),P3,{jit:.16,seed:i}),...[[.20,.05,-.06],[.13,.21,-.10]].map(q=>mesh(spike([0,.0,.03],[s*q[0]*1.05,q[1]*1.05,q[2]],.022),P2))));
  const head=part([0,.55,0],null,mesh(mn,P1,{jit:.13,grad:.3}),bits,e,fins,SIDES.flatMap((s,i)=>[mesh(rock(.098,6,.08),DK,{at:[s*.10,.082,.138],scale:[1,.85,.5],rot:[0,s*.36,0]}),mesh(leaf([s*.005,.115,.235],[s*.225,.205,.06],.058,[s*.3,.75,.8],{t:.5}),P3,{seed:i,jit:.12}),mesh(leaf([s*.02,.03,.20],[s*.19,.035,.10],.036,[s*.3,-.5,1],{t:.4}),P2,{seed:i}),mesh(spike([s*.16,.19,.07],[s*.235,.31,.03],.030),UN,{seed:i})]),
    ...[[.235,.225],[.345,.205],[.455,.13]].map(([y,z],i)=>mesh(leaf([0,y-.03,z],[0,y+.10,z-.02-i*.03],.034-i*.005,[0,.3,1],{t:.6}),P3,{seed:i})),
    /* mouth: a small beak between the arms */
    mesh(tube([[0,-.02,.17,.045],[0,-.05,.215,.032],[0,-.095,.225,.001]],{n:5,k:2}),'#c9a45a',{kind:'metal'}));
  /* the halo */
  const ray=[];for(let i=0;i<12;i++){const a=i/12*PI*2,b=i%3===0,l=b?.075:.035;ray.push(lum(leaf([cos(a)*.325,sin(a)*.325,0],[cos(a)*(.325+l),sin(a)*(.325+l),0],b?.022:.013,[0,0,1],{at:.35}),H1,H2));}
  const halo=part([0,.84,-.25],[-.10,0,0],mesh(ring(.31,.014,{n:18,m:3}),H2,{kind:'glow'}),ray),gl=part([0,.84,-.255],[-.10,0,0],soft(.31,.41,'#ff9a2a',null,18));
  const motes=[0,1,2,3].map(i=>part([0,0,0],null,lum(gem(.016,1.6),S1,S2))),all=group(arms,head,halo,gl);
  return {root:group(all,motes),tick(t){const b=sin(t*1.2),q=glance(t,4.5);all.position.y=.03+b*.025;bend(t);head.scale.set(1-b*.018,1+b*.02,1-b*.018);turn(head,-q*.16+b*.02,-q*.36+sin(t*.45)*.10,sin(t*.7)*.03);halo.rotation.z=t*.16;gl.scale.set(1+b*.012,1+b*.012,1);fins.forEach((f,i)=>turn(f,0,(i?-1:1)*sin(t*2.4)*.16,(i?-1:1)*sin(t*2.4+.6)*.12));e.scale.y=blink(t,2.6);motes.forEach((m,i)=>{const a=t*.4+i*1.57;m.position.set(cos(a)*.34,.34+sin(t*.9+i*1.7)*.12,sin(a)*.30);m.rotation.y=t+i;});}};}

const MAKE={golem,griffin,serpent,phoenix,dragon,kraken};
/* a ledge to look down from: a stack of worn rocks with moss on the shaded side */
function ledge(h,seed,c1,c2,moss){const p=[],n=4;for(let i=0;i<n;i++){const f=i/(n-1),r=.40-.09*sin(f*PI)-(i===n-1?.0:.02);p.push(mesh(rock(r,seed+i,.20),i%2?c1:c2,{at:[(i%2?-.03:.03),-h+.16+f*(h-.30),0],scale:[1.02,h/n/r*.78,.92],seed:seed+i,jit:.16,grad:.45}));}
  p.push(mesh(loft([{y:-.17,rx:.30,rz:.28},{y:-.06,rx:.45,rz:.40},{y:-.005,rx:.42,rz:.37}],{n:9,jag:.03,seed}),c1,{jit:.16,grad:.3}),mesh(rock(.13,seed+7,.2),c2,{at:[.30,-h+.07,.16],seed:seed+7}),mesh(rock(.09,seed+8,.2),c1,{at:[-.32,-h+.05,.14],seed:seed+8}),
    ...[[.20,-.20,.24],[-.24,-.34,.20],[.05,-.55,.30]].map((q,i)=>mesh(rock(.085,seed+i+11,.25),moss,{at:q,scale:[1.5,.55,.8],seed:seed+i})));return bake(group(...p));}
/* place = [x,z,turn,scale] beside the hero, clear of the left boot and hand */
const SPOT={golem:[1.05,.40,-.40,.93],griffin:[1.04,.41,-.42,.92],serpent:[1.05,.41,-.34,.96],phoenix:[1.06,.43,-.34,.82],dragon:[1.04,.42,-.38,.88],kraken:[1.06,.43,-.34,.90]};
export function build(id,colors){const f=MAKE[id];if(!f)return null;const p=f(colors||{}),s=SPOT[id],root=new THREE.Group();p.root.position.set(s[0],0,s[1]);p.root.rotation.y=s[2];p.root.scale.setScalar(s[3]);root.add(p.root);root.traverse(o=>{if(o.isMesh&&o.userData.k==='haze')o.material=softMat();});p.tick(0);return {root,tick:p.tick};}
