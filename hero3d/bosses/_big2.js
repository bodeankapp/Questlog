/* Helpers shared by the big bosses critic, burnout, sunk and oldself. */
import {THREE,C,rng,geo,loft,rock,ring,mesh,group,place,plate,box,gem,tube,horn,poly,glare} from '../bosskit.js';
const V=(...a)=>new THREE.Vector3(...a),PI=Math.PI;
/* smooth curve through points of any size ([x,y,z,r..]), n pieces */
export function curve(P,n){const m=P.length-1;return Array.from({length:n+1},(_,i)=>{const t=i/n*m,k=Math.min(m-1,Math.floor(t)),f=t-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(m,k+2)];return b.map((q,j)=>{const v=.5*(2*q+(c[j]-a[j])*f+(2*a[j]-5*q+4*c[j]-d[j])*f*f+(3*q-a[j]-3*c[j]+d[j])*f*f*f);return j===3?Math.max(0,v):v;});});}
/* turn o so that its +y points along Y and its +z as much as possible along Z */
export function orient(o,at,Y,Z=[0,0,1]){const y=V(...Y).normalize(),z=V(...Z);z.addScaledVector(y,-z.dot(y));if(z.length()<1e-3)z.set(.3,.1,.9).addScaledVector(y,-y.dot(V(.3,.1,.9)));z.normalize();o.position.set(...at);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z),y,z));return o;}
/* body along a path [x,y,z,r]. at(u,a,e): point on the skin, u 0..1 along, a = 0 in front, + towards +x, e = distance above the skin; out(u,a) = outward direction */
export function sweep(path,{n=9,front=[0,0,1],jag=0,seed=1,sx=1,sz=1,u0=0,u1=1}={}){const r=rng(seed),P=path.map(p=>V(p[0],p[1],p[2])),N=P.length-1,F=[],S=[];P.forEach((p,i)=>{const T=P[Math.min(i+1,N)].clone().sub(P[Math.max(i-1,0)]).normalize(),f=V(...(typeof front==='function'?front(i/N):front));f.addScaledVector(T,-f.dot(T)).normalize();F.push(f);S.push(T.clone().cross(f));});
  const mixr=(A,k,f)=>A[k].clone().lerp(A[k+1],f),loc=u=>{const q=Math.max(0,Math.min(.99999,u))*N,k=Math.floor(q);return [k,q-k];},
    at=(u,a,e=0)=>{const [k,f]=loc(u),R=path[k][3]*(1-f)+path[k+1][3]*f;return mixr(P,k,f).addScaledVector(mixr(F,k,f),Math.cos(a)*(R*sz+e)).addScaledVector(mixr(S,k,f),Math.sin(a)*(R*sx+e)).toArray();},
    out=(u,a)=>{const [k,f]=loc(u);return mixr(F,k,f).multiplyScalar(Math.cos(a)).addScaledVector(mixr(S,k,f),Math.sin(a)).toArray();},mid=u=>{const [k,f]=loc(u);return mixr(P,k,f).toArray();},dir=u=>{const a=V(...mid(Math.min(1,u+.02))),b=V(...mid(Math.max(0,u-.02)));return a.sub(b).normalize().toArray();};
  const v=[],G=P.map((p,i)=>{if(i/N<u0-1e-6||i/N>u1+1e-6)return null;return Array.from({length:n},(_,j)=>{const a=(j+.5*(i%2))/n*2*PI,R=path[i][3]*(1+(r()-.5)*2*jag);return p.clone().addScaledVector(F[i],Math.cos(a)*R*sz).addScaledVector(S[i],Math.sin(a)*R*sx).toArray();});}),t=(...a)=>a.forEach(q=>v.push(...q));
  for(let i=0;i<N;i++){const A=G[i],B=G[i+1];if(!A||!B)continue;for(let j=0;j<n;j++){const k=(j+1)%n;if(i%2)t(A[j],A[k],B[k],A[j],B[k],B[j]);else t(A[j],A[k],B[j],A[k],B[k],B[j]);}}
  const ends=G.filter(Boolean);[ends[0],ends[ends.length-1]].forEach(q=>{const m=q.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n,s[2]+p[2]/n],[0,0,0]);for(let j=0;j<n;j++)t(q[j],q[(j+1)%n],m);});
  return {g:geo(v),at,out,mid,dir};}
/* broken hide: loose thick plates over a sweep with gaps between them, so what lies under shows through. skip(u,a,random) leaves plates out */
export function slabs(sw,{rows=6,cols=8,u0=0,u1=1,gap=.06,th=.14,jit=.3,skip,seed=1,lift=0}={}){const r=rng(seed),K={},v=[],t=(...a)=>a.forEach(q=>v.push(...q)),m2=cols*2,key=(i,s)=>{s=((s%m2)+m2)%m2;const k=i+'_'+s;return K[k]||(K[k]=[u0+(u1-u0)*Math.max(0,Math.min(1,(i+(i&&i<rows?(r()-.5)*jit*1.5+((s+i)%2?.12:-.12):0))/rows)),(s+(r()-.5)*jit)/m2*2*PI]);};
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const s=2*j+(i%2),c=[key(i,s),key(i,s+1),key(i,s+2),key(i+1,s+2),key(i+1,s+1),key(i+1,s)],um=(c[1][0]+c[4][0])/2,am=(s+1)/m2*2*PI,q=r(),h=th*(.6+r()*.8),L=typeof lift==='function'?lift(um,am,q):lift;if(skip&&skip(um,am>PI?am-2*PI:am,q))continue;
    const sh=(L0,g)=>{const p=c.map(k=>V(...sw.at(k[0],k[1],L0))),o=p.reduce((a,b)=>a.addScaledVector(b,1/6),V());return p.map(b=>{const d=b.clone().sub(o),l=d.length();return b.addScaledVector(d,-Math.min(.6,g/Math.max(l,.01))).toArray();});},A=sh(L-.03,gap),B=sh(L+h,gap+h*.28),M=sw.at(um,am,L+h*1.25);
    for(let k=0;k<6;k++){const n=(k+1)%6;t(A[k],A[n],B[n],A[k],B[n],B[k],B[k],B[n],M);}}
  return geo(v);}
/* cloth or skin wrapped round the body with a gap in front. rings low to high {y,rx,rz,x,z,g = half gap angle}. L and R = the two edges of the gap, hem = lowest edge */
export function wrap(rings,{n=14,jag=.03,seed=1,torn=0,pleat=0}={}){const r=rng(seed),R=rings.map((q,k)=>Array.from({length:n+1},(_,i)=>{const g=q.g||0,a=g+(2*PI-2*g)*i/n,p=1+(i%2?1:-1)*pleat*(1-k/rings.length)+(i&&i<n?(r()-.5)*2*jag:0);return [Math.sin(a)*q.rx*p+(q.x||0),q.y-(k?0:(i%2)*torn*(.5+r()*.8)),Math.cos(a)*q.rz*p+(q.z||0)];})),v=[],t=(...a)=>a.forEach(q=>v.push(...q));
  for(let y=0;y<R.length-1;y++)for(let i=0;i<n;i++){const a=R[y][i],b=R[y][i+1],c=R[y+1][i+1],d=R[y+1][i];(i+y)%2?t(a,b,d,b,c,d):t(a,b,c,a,c,d);}return {g:geo(v),L:R.map(q=>q[0]),R:R.map(q=>q[n]),hem:R[0],rows:R};}
export function edge(pts,w,color,o={}){return mesh(tube(pts.map(p=>[...p.slice(0,3),w]),{n:4,jag:.06,seed:3}),color,o);}
/* square beam or plank between two points */
export function beam(p,q,w,d,color,o={}){const a=V(...p),b=V(...q),l=a.distanceTo(b);return orient(mesh(box(w,l,d,{top:o.top||1}),color,o),a.clone().lerp(b,.5).toArray(),b.clone().sub(a).toArray(),o.face||[0,0,1]);}
/* chain along points; size = link radius */
export function chain(pts,size,color,{kind='metal',seed=1}={}){const c=curve(pts,60).map(p=>V(...p.slice(0,3)));let L=0;const g=new THREE.Group(),step=size*1.55;let next=0,i=0;for(let k=1;k<c.length;k++){const d=c[k].distanceTo(c[k-1]);while(next<=L+d){const p=c[k-1].clone().lerp(c[k],(next-L)/d),m=mesh(ring(size,size*.34,{n:6,m:3}),color,{kind,seed:seed+i});m.scale.set(.72,1.1,1);const h=group(m);m.rotation.y=i%2?1.35:.2;g.add(orient(h,p.toArray(),c[k].clone().sub(c[k-1]).toArray()));i++;next+=step;}L+=d;}return g;}
/* hand: wrist at `at`, fingers along dir, palm looks to `palm`. side 1: thumb towards the hand's own +x. pose claw | point | grip | open. s = palm size; add a weapon to the returned group with its shaft along x at GRIP*s */
export const GRIP=[0,1.02,.38];
export function hand(at,dir,palm,s,color,nail=C.bone,{pose='claw',side=1,seed=5,long=1,thick=1,nl=.6,dark}={}){const g=new THREE.Group(),B={claw:[.05,.55,.6],open:[-.25,.3,.35],grip:[.75,1.25,1.2],point:[1.2,1.5,1.2]}[pose],r=rng(seed),q=.13*s*thick;
  g.add(mesh(loft([{y:-.1*s,rx:.2*s,rz:.16*s},{y:.3*s,rx:.36*s,rz:.2*s},{y:.85*s,rx:.46*s,rz:.17*s},{y:.98*s,rx:.4*s,rz:.13*s}],{n:7,jag:.05,seed}),color,{seed}));
  for(let i=0;i<5;i++){const th=i===4,x=th?.36*side:(i-1.5)*.25,pt=pose==='point'&&(side>0?i===3:i===0),b=pt?[0,.06,.08]:B,l=(th?.75:[.92,1.05,1.05,.88][i]*(pt?1.25:1))*s*long;let p=[x*s,(th?.35:.92)*s,(th?.1:0)*s],a=th?(pose==='grip'?.9:.35):0,sp=th?side*(pose==='grip'?-.1:.85):x*(pose==='open'?1.1:pose==='claw'?.8:.05);const Q=[[...p,q*1.1]];
    b.forEach((c,k)=>{a+=th?c*.6:c*(.9+r()*.25);const m=l*[.42,.33,.25][k];p=[p[0]+Math.sin(sp)*m,p[1]+Math.cos(a)*Math.cos(sp)*m,p[2]+Math.sin(a)*m];Q.push([...p,q*[1.18,1.0,.72][k]]);});
    g.add(mesh(tube(Q,{n:5,jag:.05,seed:seed+i}),color,{seed:seed+i}));if(nl){const d=[Math.sin(sp),Math.cos(a+.15),Math.sin(a+.15)];g.add(horn(p,d,nl*s*(pt?1.3:1),q*.8,nail,{curl:[0,-.25,.1],rings:3,n:4,seed:i}));}
    if(!th&&dark)g.add(mesh(rock(q*1.3,seed+i,.15),dark,{at:[x*s,.94*s,-.07*s],seed:i}));}
  return orient(g,at,dir,palm);}
/* flame: nested tongues of fire standing at `at` */
export function flame(at,w,h,{seed=1,cols=['#d8400f','#ff8a1f','#ffe08a'],n=5}={}){const r=rng(seed),g=new THREE.Group();cols.forEach((c,k)=>{const m=n-k;for(let i=0;i<m;i++){const x=m>1?(i/(m-1)-.5)*w*(1-k*.25):0,l=h*(1-Math.abs(x)/w*1.1)*(1-k*.24)*(.8+r()*.4),b=(r()-.5)*w*.7;g.add(mesh(tube([[x,0,k*.05*w,w*.16],[x+b*.2,l*.3,k*.1*w,w*.2],[x+b*.1,l*.65,k*.07*w,w*.1],[x+b,l,0,0]],{n:4,seed:i}),c,{kind:'glow',seed:i}));}});g.position.set(...at);return g;}
/* piece of broken mirror, facing +z, lighter and darker reflections, optional angry eye in it */
export function shard(w,h,seed,{color='#8fa9b5',light='#dcecef',dark='#40525f',line,eye}={}){const r=rng(seed),n=6,p=Array.from({length:n},(_,i)=>{const a=i/n*2*PI+.5+(r()-.5)*.6,k=.72+r()*.3;return [Math.sin(a)*w/2*k*(i===2?.6:1),Math.cos(a)*h/2*(i===0||i===3?1.12:k)];}),d=Math.min(w,h)*.09,g=group(mesh(plate(p,d,{bevel:d*.3}),color,{kind:'metal',seed,jit:.14}));
  const c=[(r()-.5)*w*.25,(r()-.5)*h*.25],q=p.map(a=>[a[0]*.86,a[1]*.86]);q.forEach((a,i)=>{const b=q[(i+1)%n],z=d*.62;g.add(mesh(geo([a[0],a[1],z,b[0],b[1],z,c[0],c[1],z]),[light,color,dark,color,light,dark][i],{kind:'metal',seed:i,jit:.05}));if(line&&i%2)g.add(mesh(tube([[...c,z,d*.16],[...a,z,0]],{n:3}),line,{kind:'glow'}));});if(eye)g.add(glare([0,0,d*1.1],Math.min(w,h)*.62,seed%2?1:-1,eye));return g;}
/* face or skull from half outlines: rings [y,[[x,z],...]] from the front middle round to the back middle */
export function halves(rings,o={}){return loft(rings.map(([y,h])=>({y,pts:[...h,...h.slice().reverse().filter(p=>p[0]>0).map(p=>[-p[0],p[1]])]})),{cap:true,...o});}
/* a hanging strip of torn cloth on the outside of something; a = angle round the body */
export function banner(pts,w,color,seed=1,torn=.3){const r=rng(seed),v=[],n=pts.length-1,E=pts.map((p,i)=>{const h=(p[3]!=null?p[3]:1)*w/2*(i===n?.92:1+(r()-.5)*.2),d=(i%2?.12:-.08)*w;return [[p[0]-h,p[1]-(i===n?r()*torn:0),p[2]-.1*w],[p[0],p[1]-(i===n?torn*.55:0),p[2]+d],[p[0]+h,p[1]-(i===n?r()*torn*.6:0),p[2]-.1*w]];}),t=(...a)=>a.forEach(q=>v.push(...q));for(let i=0;i<n;i++)for(let k=0;k<2;k++){const a=E[i][k],b=E[i][k+1],c=E[i+1][k+1],d=E[i+1][k];(i+k)%2?t(a,b,d,b,c,d):t(a,b,c,a,c,d);}return mesh(geo(v),color,{seed,jit:.12,grad:.3});}
/* one half of a shape: the facets on side s (x*s > 0), moved gap away from the middle */
export function half(g,s,gap=0){if(g.index)g=g.toNonIndexed();const p=g.attributes.position,v=[];for(let i=0;i<p.count;i+=3){if((p.getX(i)+p.getX(i+1)+p.getX(i+2))*s<0)continue;for(let j=i;j<i+3;j++)v.push(p.getX(j)+s*gap,p.getY(j),p.getZ(j));}return geo(v);}
export {V};
