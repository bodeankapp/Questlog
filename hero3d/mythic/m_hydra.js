/* The Heartseed: a seed of light in a cage of root with two small antlers, on a cord of wooden beads.
   Effect: a stag of green light walks round the hero without a sound. */
import {THREE,C,rng,geo,plate,gem,mesh,group,place,PI,kit,hull,pipe,lit,light,halo,live,cut,star,paintBy,ramp,grid,blend,lerp,sat,ring,loft} from './g2.js';
import {fx} from '../fx.js';import {hornOf} from './m_drake.js';
const G={kind:'metal'};
/* where a pendant hangs: low on most chest pieces, small and high above the door of the Heartstone and the window of the diver */
export function spot(o,s=1){const c=o.eq&&o.eq.chest,door=c&&/golem|sunk/.test(c.id||'');return door?{at:[0,.775,.545],k:.54*s,z:.50}:{at:[0,.575,.51],k:s,z:.49};}
/* cord round the neck: list of beads along a curve. bead(i) -> mesh or null */
export function cord(p,c,c2,{r=.013,n=11,kind='metal',size=.026}={}){const y=p.at[1],z=p.z,P=[[.012,y+.12*p.k,z],[.13,Math.max(y+.12*p.k+.03,.72),z-.035],[.265,.845,.325],[.31,.93,.06],[.17,.985,-.20],[0,1.0,-.27]],V=new THREE.CatmullRomCurve3(P.map(a=>new THREE.Vector3(...a)),false,'centripetal'),L=V.getSpacedPoints(n);
  return [1,-1].flatMap(d=>[mesh(pipe(V.getSpacedPoints(8).map(a=>[d*a.x,a.y,a.z,r]),{n:4}),c,{kind}),...L.slice(1,-1).map((a,i)=>mesh(gem(size*(i%3===1?1.25:.85),1),i%3===1?c2:c,{kind:i%3===1?'glow':kind,at:[d*a.x,a.y,a.z],seed:i}))]);}
/* bodies of light that move: every body = {path(u,t) -> [x,y,z], R(u) thickness, col: ramp from tail to head, seg}. One mesh for all; every corner is laid again each tick */
export function serpents(list,{n=4}={}){const tot=list.reduce((s,b)=>s+b.seg*n*6,0),A=new Float32Array(tot*3),K=new Float32Array(tot*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(A,3));g.setAttribute('color',new THREE.BufferAttribute(K,3));let o=0;
  /* colour: light along the spine, bright belly rings, darker sides */
  list.forEach((b,bi)=>{for(let s=0;s<b.seg;s++)for(let k=0;k<n;k++){const c=b.col((s+.5)/b.seg),top=k===0||k===n-1?1.12:k===2?.66:.56,f=top*((s%4===0&&k!==2)?1.35:(s+k)%2?1:.86);for(let j=0;j<6;j++){K[o]=Math.min(1.1,c.r*f);K[o+1]=Math.min(1.1,c.g*f);K[o+2]=Math.min(1.1,c.b*f);o+=3;}}});
  const m=mesh(geo([0,0,0,0,0,0,0,0,0]),'#ffffff',{kind:'glow'});m.geometry.dispose();m.geometry=g;m.frustumCulled=false;m.userData={k:'glow',live:true,aura:true};
  const T=new THREE.Vector3(),U=new THREE.Vector3(),W=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
  const lay=t=>{let q=0;list.forEach(b=>{const P=[],R=[];for(let s=0;s<=b.seg;s++)P.push(b.path(s/b.seg,t));for(let s=0;s<=b.seg;s++){const a=P[Math.max(0,s-1)],c=P[Math.min(b.seg,s+1)],p=P[s],r=b.R(s/b.seg);T.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize();U.crossVectors(Y,T).normalize();W.crossVectors(T,U);const L=[];for(let k=0;k<n;k++){const w=PI/2+(k-.0)/n*PI*2,x=Math.cos(w)*r,y=Math.sin(w)*r;L.push(p[0]+U.x*x+W.x*y,p[1]+U.y*x+W.y*y,p[2]+U.z*x+W.z*y);}R.push(L);}
      for(let s=0;s<b.seg;s++)for(let k=0;k<n;k++){const j=(k+1)%n;for(const [r,i] of [[s,k],[s,j],[s+1,j],[s,k],[s+1,j],[s+1,k]]){A[q++]=R[r][i*3];A[q++]=R[r][i*3+1];A[q++]=R[r][i*3+2];}}
      if(b.head){const e=P[b.seg],f=P[b.seg-2];b.head.position.set(...e);T.set(e[0]-f[0],e[1]-f[1],e[2]-f[2]).normalize();if(b.look)T.lerp(W.set(...b.look),b.turn??.6).normalize();b.head.lookAt?0:0;const M=new THREE.Matrix4().lookAt(new THREE.Vector3(),T.clone().negate(),Y);b.head.quaternion.setFromRotationMatrix(M);}});g.attributes.position.needsUpdate=true;};
  lay(0);return {o:m,tick:lay};}
/* a serpent's head of light, looking along +z */
export function head(s,lo,hi,eye,{frill=1,horn=0}={}){const sec=(z,x,t,b)=>({z:z*s,h:[[.004*s,t*s],[x*.6*s,t*.86*s],[x*s,(t+b)/2*s],[x*.7*s,b*s]]}),q=[lit(hull([sec(-.10,.055,.050,-.045),sec(0,.105,.072,-.050),sec(.09,.092,.058,-.045),sec(.19,.050,.030,-.034),sec(.225,.026,.014,-.026)],{seed:2}),lo,hi,{spark:.3})];
  [1,-1].forEach(d=>{q.push(mesh(cut([[.030,0],[0,.017],[-.030,0],[0,-.017]].map(p=>[p[0]*s,p[1]*s]),.012*s,0),eye,{kind:'glow',at:[d*.084*s,.030*s,.075*s],rot:[-.35,d*1.0,-d*.25]}));
    if(frill)[[.25,.17],[.75,.15],[1.25,.12]].forEach(([a,l],i)=>q.push(lit(pipe([[d*.06*s,.01*s,-.04*s,.024*s],[d*(.06+Math.cos(a)*l*.6)*s,(.01+Math.sin(a)*l*.6)*s,-.09*s,.018*s],[d*(.06+Math.cos(a)*l*1.1)*s,(.01+Math.sin(a)*l*1.1)*s,-.17*s,0]],{n:4,flat:.5,seed:i}),lo,hi)));
    if(horn)q.push(lit(pipe([[d*.05*s,.05*s,-.01*s,.020*s],[d*.09*s,.12*s,-.08*s,.014*s],[d*.08*s,.21*s,-.13*s,0]],{n:4}),lo,'#ffffff'));});
  const h=live(q);h.o.userData.aura=true;return h.o;}
/* a seed of light held by small roots and two little antlers. c = {bark, bone, lo, hi, glow, leaf} */
export function seed(c){const M=mesh,q=[],h=(P,s)=>hornOf(P,[[0,c.bark],[.45,c.bone],[1,c.hi]],{n:4,seed:s});
  q.push(lit(loft([{y:.10,rx:.012,rz:.012},{y:.055,rx:.070,rz:.060},{y:-.02,rx:.095,rz:.078},{y:-.10,rx:.062,rz:.052},{y:-.19,rx:.003,rz:.003}],{n:7}),c.lo,c.hi,{spark:.4}));
  for(let i=0;i<6;i++){const a=i/6*2*PI,P=[[.02,.135,.022],[.092,.075,.021],[.118,-.02,.018],[.085,-.12,.013],[.02,-.22,0]].map(([r,y,w])=>[Math.sin(a+y*2.2)*r,y,Math.cos(a+y*2.2)*r,w]);q.push(M(pipe(P,{n:4,seed:i}),i%2?c.bark:c.bark2,{jit:.2}));}
  [1,-1].forEach(d=>q.push(place(M(cut([[0,-.02],[.030,.045],[0,.13],[-.030,.045]].reverse(),.014,0,[0,.05]),c.leaf,{jit:.2}),[d*.07,.10,.05],[0,0,-d*1.2])));
  q.push(halo(.40,c.glow,.55,[0,-.03,-.02]));const l=live(q),g=group(l.o);return {o:g,tick:t=>{g.rotation.z=.05*Math.sin(t*.8);l.i.scale.setScalar(1+.035*Math.sin(t*1.7));}};}
/* a stag of light that walks round the hero without a sound: flat facets, long legs, antlers. Looks along +x */
export function stag(c,s=1){const q=[],T=(P,w=1)=>q.push(lit(pipe(P.map(p=>[p[0],p[1],p[2],p[3]*w]),{n:4}),c.lo,c.hi,{spark:.3}));
  T([[-.30,.60,0,.05],[-.24,.62,0,.115],[0,.60,0,.105],[.22,.63,0,.125],[.32,.70,0,.075]]);T([[.26,.68,0,.085],[.38,.86,0,.058],[.44,1.0,0,.048]]);T([[.40,1.02,0,.050],[.52,.99,0,.040],[.62,.94,0,.018]]);T([[-.32,.66,0,.03],[-.40,.70,0,.02],[-.42,.62,0,0]]);
  [[.22,.06,.06],[.20,-.06,-.10],[-.24,.06,-.08],[-.26,-.06,.10]].forEach(([x,z,k],i)=>T(i<2?[[x,.56,z,.050],[x+k*.6,.32,z,.026],[x+k*.2,.16,z,.020],[x+k,.0,z,.016]]:[[x,.56,z,.062],[x+.05+k*.3,.36,z,.030],[x-.05+k*.7,.19,z,.020],[x+k,.0,z,.016]]));
  [1,-1].forEach(d=>{T([[.40,1.04,d*.02,.018],[.32,1.18,d*.10,.015],[.36,1.34,d*.17,.011],[.46,1.44,d*.17,0]]);T([[.33,1.16,d*.09,.012],[.22,1.24,d*.14,.008],[.18,1.34,d*.16,0]]);T([[.35,1.30,d*.16,.011],[.26,1.40,d*.20,0]]);T([[.38,1.06,d*.03,.014],[.46,1.16,d*.05,0]]);});
  const g=group(q);g.scale.setScalar(s);const h=live(g);h.o.userData.aura=true;return h;}
const PAL={bark:'#4a382a',bark2:'#6b523a',bone:'#d9cda6',lo:'#1f9a62',hi:'#eafff0',glow:'#5dffa8',leaf:'#3fae6c'};
/* the stag walks a ring round him; tan = which way it looks */
export function walk(X,c,{r=.98,y=.02,s=.54,w=.16,p0=.9,d=1}={}){const h=stag(c,s);X.put('root',h.o);X.ticks.push(t=>{const a=p0+d*t*w;h.o.position.set(Math.sin(a)*r,y+.02*Math.abs(Math.sin(t*2.2)),Math.cos(a)*r*.85);h.o.rotation.y=a+(d>0?0:PI);});}
export function build(o){const X=kit(o),p=spot(o,1.0),e=seed(PAL);
  X.put('torso',cord(p,'#6b523a','#8dffc0'));place(e.o,p.at,null,p.k);X.put('torso',e.o);X.ticks.push(e.tick);
  /* a moth of moonlight carries the seed: long tails, quiet wings */
  [1,-1].forEach(d=>{const c=[0,.02],F=[[0,.07],[.10,.21],[.27,.30],[.40,.27],[.36,.17],[.26,.06],[.13,-.01],[0,-.03]],B=[[0,-.01],[.14,.00],[.25,-.05],[.25,-.15],[.16,-.23],[.13,-.36],[.18,-.50],[.09,-.44],[.05,-.26],[0,-.10]],r=ramp([[0,'#0f7a52'],[.40,'#2fc487'],[.72,'#9df5c4'],[1,'#f4fff2']]),f=(P,m,z)=>{const v=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],h=[(a[0]+m[0])/2,(a[1]+m[1])/2],g=[(b[0]+m[0])/2,(b[1]+m[1])/2],q=(p,e)=>[d*p[0],p[1],z+e];v.push(...q(m,.02),...q(h,.018),...q(g,.018),...q(h,.018),...q(a,0),...q(b,0),...q(h,.018),...q(b,0),...q(g,.018));});return paintBy(geo(v),(x,y)=>r(Math.hypot(x-d*m[0]*.3,y-m[1]*.4)/.33),{kind:'glow',jit:.12,grad:0});},
    eye=(x,y,z,s)=>[mesh(gem(s,1),'#0f5a42',{kind:'glow',at:[d*x,y,z],scale:[1,1,.3]}),mesh(gem(s*.5,1),'#fff6c0',{kind:'glow',at:[d*x,y,z+s*.25],scale:[1,1,.3]})];
    const w=live([f(F,[.19,.12],.0),f(B,[.14,-.10],-.012),...eye(.255,.185,.024,.034),...eye(.165,-.10,.012,.028),mesh(pipe([[d*.01,.09,.03,.012],[d*.06,.20,.06,.008],[d*.12,.25,.08,0]],{n:3}),'#d9cda6')],[p.at[0],p.at[1]+.01,p.at[2]-.035]);w.o.scale.setScalar(p.k*.90);X.put('torso',w.o);X.ticks.push(t=>{w.i.rotation.y=-d*(.16+.30*(.5+.5*Math.sin(t*1.5)));});});
  walk(X,{lo:'#1f9a62',hi:'#c8ffdf'});
  X.fx('root',fx('mote',{color:'#eafff2',color2:'#3fe68c',n:16,at:[0,1.35,0],r:1.0,size:[2.1,1.8,1.8],speed:.45,scale:.85,seed:3}));
  return X.out([]);}
