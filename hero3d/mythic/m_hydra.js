/* Fang of the Quiet Feed: a raw emerald fang in a claw of gold, on a cord of jade beads.
   Effect: a serpent of teal light winds round the hero, slowly, its head resting beside his shoulder. */
import {THREE,C,rng,geo,plate,gem,mesh,group,place,PI,kit,hull,pipe,lit,light,halo,live,cut,star,paintBy,ramp,grid,blend,lerp,sat,ring,loft} from './g2.js';
import {fx} from '../fx.js';
const G={kind:'metal'};
/* where a pendant hangs: low on most chest pieces, small and high above the door of the Heartstone */
export function spot(o,s=1){const c=o.eq&&o.eq.chest,door=c&&/golem/.test(c.id||'');return door?{at:[0,.775,.545],k:.54*s,z:.50}:{at:[0,.575,.51],k:s,z:.49};}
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
/* the eye itself: lids = colours of the coil. Returns {o, tick} */
export function eye({jade,jade2,gold,iris,slit='#04181c',white='#e9fff2',R=.165,coil=1}){const M=mesh,q=[],lid=[[.21,0],[.13,.085],[0,.120],[-.13,.085],[-.21,0],[-.13,-.085],[0,-.120],[.13,-.085]];
  /* the coil: a serpent that lies round the eye, its head on top */
  const P=[],n=16;for(let i=0;i<=n;i++){const u=i/n,a=PI*.5+.42+u*PI*2*.955,r=R*1.30+.012*Math.sin(u*PI);P.push([Math.cos(a)*r*1.12,Math.sin(a)*r*.98,.012+.030*u,.014+.036*Math.sin(Math.min(1,u*1.25)*PI*.62)]);}
  q.push(paintBy(pipe(P,{n:5,jag:.03}),(x,y,z)=>new THREE.Color(z>.052?jade2:jade),{jit:.20,grad:.15,kind:'metal'}));
  const h=hull([{z:-.06,h:[[.003,.028],[.030,.018],[.040,-.004],[.030,-.024]]},{z:.0,h:[[.003,.038],[.040,.028],[.062,0],[.042,-.028]]},{z:.075,h:[[.003,.020],[.020,.014],[.028,-.004],[.018,-.020]]}]);q.push(M(h,jade,{...G,at:[.02,R*1.33,.060],rot:[-.1,-PI/2-.1,0],jit:.14}),...[1].map(d=>M(gem(.011,1),'#fff2a0',{kind:'glow',at:[.0,R*1.33+.022,.098]})),M(gem(.011,1),'#fff2a0',{kind:'glow',at:[-.0,R*1.33+.026,.030]}));
  /* setting and lids */
  q.push(M(cut(lid.map(a=>[a[0]*1.14,a[1]*1.30]),.02,.03),gold,G),M(cut(lid.map(a=>[a[0]*1.0,a[1]*1.08]),.045,0),'#0a2c30',{jit:.05,grad:0,at:[0,0,.012]}),lit(cut(lid.map(a=>[a[0]*.90,a[1]*.92]),.035,0),blend(white,iris,.35),white,{at:[0,0,.040]}));
  [1,-1].forEach(d=>q.push(M(geo(grid([0,1].map(k=>[-1,-.62,0,.62,1].map(u=>{const y=d*(.122*(1-u*u*.86)+.012*k)-(k?0:d*.022);return [u*.205,y,k?.030:.088-.02*u*u];})))),jade2,{...G,jit:.12})));
  const ir=live([lit(cut(star(5,.082,.082,.3),.018,0),blend(iris,'#04303a',.55),iris,{at:[0,0,0]}),...Array.from({length:8},(_,i)=>M(plate([[-.006,.040],[.006,.040],[0,.080]],.004),blend(iris,'#ffffff',.55),{kind:'glow',at:[0,0,.016],rot:[0,0,i/8*PI*2+.2]})),M(cut([[.017,0],[0,.074],[-.017,0],[0,-.074]],.012),slit,{kind:'glow',jit:0,at:[0,0,.020]}),M(gem(.011,1),'#ffffff',{kind:'glow',at:[-.026,.030,.030]})],[0,0,.072]);
  q.push(halo(.42,iris,.26,[0,0,-.03]));
  const g=group(live(q).o,ir.o);g.userData.live=true;
  return {o:g,tick:t=>{const s=Math.sin(t*.55),l=Math.max(-1,Math.min(1,s*2.4));ir.i.position.set(l*.050,.010*Math.sin(t*.9),-.014*Math.abs(l));const c=(t+1.1)%6.4,b=Math.min(1,Math.abs(c-.35)/.24);ir.i.scale.set(1,Math.max(.05,b*b*(3-2*b)),1);}};}
/* a fang of raw emerald in a claw of gold */
export function fang({jade,jade2,gold,glow}){const M=mesh,q=[],T=loft([{y:.10,rx:.050,rz:.040},{y:.06,rx:.082,rz:.060,x:-.004},{y:-.06,rx:.070,rz:.052,x:.006},{y:-.17,rx:.040,rz:.032,x:.030},{y:-.27,rx:.003,rz:.003,x:.070}],{n:6});
  q.push(paintBy(T,(x,y)=>new THREE.Color(y>0?'#14836f':y>-.12?'#2fd8b4':'#c8fff0'),{kind:'glow',jit:.25,grad:.2}));[[-.115,.02,.16,.4],[.118,.0,.18,-.25]].forEach(([x,y,l,r],i)=>q.push(place(paintBy(loft([{y:.07,rx:.022,rz:.020},{y:0,rx:.032,rz:.026},{y:-l,rx:.002,rz:.002}],{n:5}),(x,y)=>new THREE.Color(y>-.05?jade:jade2),{kind:'metal',jit:.2}),[x,y+.03,0],[0,0,-r*.4])));
  q.push(M(loft([{y:.145,rx:.060,rz:.045},{y:.12,rx:.125,rz:.060},{y:.080,rx:.135,rz:.066},{y:.062,rx:.10,rz:.055}],{n:8}),gold,{...G,jit:.12}));[-.07,0,.07].forEach(x=>q.push(M(geo([[x-.022,.085,.066],[x,-.01,.072],[x+.022,.085,.066]].flat()),'#ffd98a',G)));q.push(M(ring(.028,.010,{n:8,m:4}),gold,{...G,at:[0,.170,0]}),halo(.36,glow,.26,[0,-.04,-.04]));
  const g=group(live(q).o);return {o:g,tick:t=>{g.rotation.z=.05*Math.sin(t*.8);}};}
export function build(o){const X=kit(o),p=spot(o,1.0),e=fang({jade:'#2f9a74',jade2:'#7fd6a0',gold:'#e0b04a',glow:'#3fe6cf'});
  X.put('torso',cord(p,'#2f8f70','#8ff0d2'));place(e.o,p.at,null,p.k);X.put('torso',e.o);X.ticks.push(e.tick);
  const h=head(1.0,'#0b7f86','#9ffbe4','#fff3a8'),col=ramp([[0,'#0a5563'],[.35,'#0f9aa0'],[.75,'#2fd8c4'],[1,'#7ff2dc']]);
  const S=serpents([{seg:44,head:h,look:[-.35,-.12,1],turn:.75,col,R:u=>.064*Math.min(1,u*2.6)*(1-.38*sat((u-.86)/.14)),path:(u,t)=>{const v=1-u,sw=.16*Math.sin(t*.45),a=.62+sw*(.4+.6*u)+v*PI*2*1.32,w=Math.sin(v*21+t*1.5),r=.94+.05*w*Math.min(1,v*4);return [Math.sin(a)*r,2.34-1.80*Math.pow(v,.86)+.045*Math.sin(v*15+t*1.1)+(u>.9?.09*sat((u-.9)*10):0),Math.cos(a)*r*.92];}}]);
  X.put('root',S.o,h);X.ticks.push(S.tick);
  X.fx('root',fx('mote',{color:'#c8fff2',color2:'#22b8b0',n:12,at:[0,1.35,0],r:.96,size:[2,1.7,1.8],speed:.55,scale:.8,seed:3}));
  return X.out([]);}
