/* Boss kit: everything in kit.js plus shapes for monsters. A boss faces +z, stands on y 0 and may have any size (the camera fits itself).
   Shared by all bosses/*.js files: do not edit it from a boss task, put your own helpers in your own file. */
import {THREE,C,rng,loft,geo,rock,box,ring,gem,mesh,group,place,plate,mirror,cloth} from './kit.js';
export * from './kit.js';
const UP=new THREE.Vector3(0,1,0);
export function hull(secs,{jag=0,seed=1}={}){const r=rng(seed),v=[],t=(a,b,c)=>v.push(...a,...b,...c),R=secs.map(s=>{const h=s.h.map(p=>[p[0]*(1+(r()-.5)*2*jag),p[1]+(s.y||0)+(r()-.5)*jag*.2,s.z+(r()-.5)*jag*.2]);return h.concat(h.slice().reverse().map(p=>[-p[0],p[1],p[2]]));}),k=R[0].length;
  for(let y=0;y<R.length-1;y++)for(let i=0;i<k;i++){const j=(i+1)%k,a=R[y][i],b=R[y][j],c=R[y+1][j],d=R[y+1][i],e=i<k/2?(i+y)%2:!((k-2-i+y)%2);if(e){t(a,b,d);t(b,c,d);}else{t(a,c,d);t(a,b,c);}}
  [R[0],R[R.length-1]].forEach(q=>{const m=[0,q.reduce((s,p)=>s+p[1]/k,0),q[0][2]];for(let i=0;i<k;i++)t(q[i],q[(i+1)%k],m);});return geo(v);}
export function tube(path,{n=6,jag=0,seed=1,flat=1}={}){const r=rng(seed),P=path.map(p=>new THREE.Vector3(p[0],p[1],p[2])),v=[],t=(a,b,c)=>v.push(...a,...b,...c),ref=new THREE.Vector3(.12,.05,1).normalize();
  const R=P.map((p,i)=>{const T=P[Math.min(i+1,P.length-1)].clone().sub(P[Math.max(i-1,0)]).normalize(),u=new THREE.Vector3().crossVectors(T,ref).normalize(),w=new THREE.Vector3().crossVectors(T,u),o=[];for(let j=0;j<n;j++){const a=j/n*Math.PI*2+i*.3,q=path[i][3]*(1+(r()-.5)*2*jag);o.push(p.clone().addScaledVector(u,Math.cos(a)*q).addScaledVector(w,Math.sin(a)*q*flat).toArray());}return o;});
  for(let y=0;y<R.length-1;y++)for(let i=0;i<n;i++){const j=(i+1)%n;if(path[y+1][3]<=0)t(R[y][i],R[y][j],R[y+1][i]);else if(path[y][3]<=0)t(R[y][i],R[y+1][i],R[y+1][j]);else{t(R[y][i],R[y][j],R[y+1][i]);t(R[y][j],R[y+1][j],R[y+1][i]);}}return geo(v);}
export function spike(w,l,{d=.6,bend=0,n=4}={}){return tube([[0,0,0,w*.36],[0,l*.32,bend*.25,w*.5],[0,l,bend,0]],{n,flat:d});}
export function thorn(w,l){return tube([[0,0,0,w*.5],[0,l,0,0]],{n:3,flat:.8});}
export function poly(pts,z=0){const v=[],k=pts.length,m=pts.reduce((s,p)=>[s[0]+p[0]/k,s[1]+p[1]/k],[0,0]);pts.forEach((p,i)=>{const q=pts[(i+1)%k];v.push(m[0],m[1],z,p[0],p[1],z,q[0],q[1],z);});return geo(v);}
export function oval(w,h,n=8,z=0,x=0,y=0,rot=.39){return poly(Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+rot;return [x+Math.cos(a)*w/2,y+Math.sin(a)*h/2];}),z);}
export function fur(g,base,fn,o={}){const m=mesh(g,base,o);if(!fn)return m;const p=m.geometry.attributes.position,c=m.geometry.attributes.color,b=new THREE.Color(base),q=new THREE.Color(),r=rng((o.seed||7)+91);
  for(let i=0;i<p.count;i+=3){const s=a=>(a[0]+a[1]+a[2])/3,f=fn(s([p.getX(i),p.getX(i+1),p.getX(i+2)]),s([p.getY(i),p.getY(i+1),p.getY(i+2)]),s([p.getZ(i),p.getZ(i+1),p.getZ(i+2)]),r());if(!f)continue;q.set(f);for(let j=i;j<i+3;j++)c.setXYZ(j,c.getX(j)*q.r/b.r,c.getY(j)*q.g/b.g,c.getZ(j)*q.b/b.b);}return m;}
export function aim(m,at,dir,roll=0){m.position.set(...at);m.quaternion.setFromUnitVectors(UP,new THREE.Vector3(...dir).normalize());if(roll)m.rotateY(roll);return m;}
/* ---- monster parts. Every helper returns a Mesh or Group ---- */
/* limb from joint to joint: path of [x,y,z,radius]; muscle = a bulge half way each piece */
export function limb(path,color,{n=7,muscle=.12,jag=.05,seed=1,kind='matte',...o}={}){const p=[];path.forEach((a,i)=>{p.push(a);const b=path[i+1];if(b)p.push([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,(a[3]+b[3])/2*(1+muscle)]);});return mesh(tube(p,{n,jag,seed}),color,{kind,seed,...o});}
/* curved horn, tusk or claw: at = root, dir = where it grows, l = length, w = thickness at the root, curl = [x,y,z] pull at the tip */
export function horn(at,dir,l,w,color=C.bone,{curl=[0,.4,0],n=6,rings=5,ridge=.12,kind='matte',seed=3}={}){const d=new THREE.Vector3(...dir).normalize(),P=[];for(let i=0;i<=rings;i++){const u=i/rings,q=u*u*l;P.push([at[0]+d.x*l*u+curl[0]*q,at[1]+d.y*l*u+curl[1]*q,at[2]+d.z*l*u+curl[2]*q,i===rings?0:w*(1-u*.8)*(i%2?1+ridge:1)]);}return mesh(tube(P,{n,jag:.04,seed}),color,{kind,grad:.35,seed});}
/* a deep-set, glowing, angry eye. at = centre, w = width, side -1 (screen left) or 1: the inner corner points down. Put it a hair in front of the face */
export function glare(at,w,side,color,{h=.42,tilt=.38,socket='#0b0809',pupil='slit',rot=[0,0,0]}={}){const e=[[-.5,.10],[-.12,h*.62],[.34,h*.5],[.5,-.04],[.2,-h*.52],[-.24,-h*.34]].map(p=>[p[0]*w*side,p[1]*w]),s=e.map(p=>[p[0]*1.42,p[1]*1.6+.02*w]),g=group(mesh(poly(s,-.012*w),socket,{jit:.02,grad:0}),mesh(poly(e,.02*w),color,{kind:'glow'}));
  g.add(mesh(poly(e.map(p=>[p[0]*.52,p[1]*.5]),.035*w),'#fff3d0',{kind:'glow'}));if(pupil==='slit')g.add(mesh(poly([[0,h*.5*w],[.05*w,0],[0,-h*.45*w],[-.05*w,0]],.05*w),'#120606',{jit:0,grad:0}));g.position.set(...at);g.rotation.set(rot[0],rot[1],rot[2]+tilt*side);return g;}
/* a row of uneven fangs along an arc. w = width, sag = how far the middle hangs, bow = how far the middle comes forward, dir -1 = pointing down (upper jaw), 1 = up */
export function fangs(at,w,n,l,{dir=-1,sag=0,bow=.1,color=C.bone,seed=5,long=[]}={}){const r=rng(seed),g=new THREE.Group();for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,k=(long.includes(i)?1.7:.75+r()*.5)*l,m=mesh(tube([[0,0,0,w/n*.52],[0,dir*k*.55,k*.06,w/n*.36],[0,dir*k,k*.02,0]],{n:4,jag:.08,seed:seed+i}),color,{grad:.3,seed:seed+i});m.position.set(at[0]+u*w/2,at[1]+sag*(1-u*u),at[2]+bow*(1-u*u));m.rotation.set(0,-u*.5,(r()-.5)*.16);g.add(m);}return g;}
/* clawed hand hanging from the wrist at `at`; dir = where the fingers point; s = size; side as in glare. n fingers plus a thumb */
export function claw(at,dir,s,color,nail=C.bone,{n=3,side=1,curl=.5,seed=9}={}){const g=new THREE.Group();g.add(mesh(rock(.42*s,seed,.16),color,{seed,scale:[1,1.05,.72],at:[0,.34*s,0]}));for(let i=0;i<n+1;i++){const th=i===n,x=th?-.44*side:(i/(n-1||1)-.5)*.78,y=th?.3:.6,sp=th?-.75*side:x*.5,l=(th?.5:.78-Math.abs(x)*.25)*s,a=[x*s,y*s,.04*s],b=[a[0]+sp*l*.5,a[1]+l*.5,a[2]+curl*.22*s],c=[a[0]+sp*l*.72,a[1]+l*.86,a[2]+curl*.62*s];
  g.add(mesh(tube([[...a,.17*s],[...b,.155*s],[...c,.12*s]],{n:5,jag:.06,seed:seed+i}),color,{seed:seed+i}),horn(c,[sp*.4,.8,curl*.9],.42*s,.10*s,nail,{curl:[0,-.5*curl,.2],rings:3,seed:seed+i}));}
  g.position.set(...at);g.quaternion.setFromUnitVectors(UP,new THREE.Vector3(...dir).normalize());return g;}
/* sparks, embers or shards floating around: n pieces between radius r0 and r1 (x,z) and height y0..y1 */
export function motes(n,r0,r1,y0,y1,color,{size=.05,seed=11,kind='glow'}={}){const r=rng(seed),g=new THREE.Group();for(let i=0;i<n;i++){const a=r()*6.283,q=r0+(r1-r0)*r(),s=size*(.5+r());g.add(mesh(gem(s,1.6),color,{kind,seed:i,at:[Math.cos(a)*q,y0+(y1-y0)*r(),Math.sin(a)*q*.6],rot:[r()*3,r()*3,r()*3]}));}return g;}
/* rough ground the boss stands on: a cracked slab of rock, r = radius */
export function ground(r,color='#4a4652',{seed=21,z=.8}={}){if(globalThis.NO_SLAB)return new THREE.Group();return group(mesh(loft([{y:-.17*r,rx:.72*r,rz:.68*r*z},{y:-.08*r,rx:.95*r,rz:.92*r*z},{y:-.02*r,rx:r,rz:r*z},{y:0,rx:.93*r,rz:.93*r*z}],{n:11,jag:.05,seed}),color,{seed,jit:.13}));}
/* glowing cracks: list of polylines [[x,y,z],...] just outside a surface, t = thickness */
export function cracks(lines,color,t=.03){return group(lines.map((l,i)=>mesh(tube(l.map((p,k)=>[...p,k===l.length-1?0:t*(1-.5*k/l.length)]),{n:4,seed:i}),color,{kind:'glow',seed:i})));}
