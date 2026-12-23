/* Shared shapes of the mythics of G2 (drake, golem, critic, behemoth, hydra, sunk): torso arcs, hanging cloth, capes, crystals, feathers, light.
   Angles: 0 = front (+z), growing towards +x (the hero's left); PI = back. */
import {THREE,C,rng,geo,loft,plate as fullPlate,rock as fullRock,mesh,group,place,bake} from '../kit.js';
import {tube,fur,hull as fullHull} from '../bosskit.js';
import {swing} from '../body.js';
export * from '../bosskit.js';
export {swing};
/* triangle diet: nobody sees the back of a plate that lies on armour. drop(g,fn): fn(middle, normal) true = leave this facet out */
export function drop(g,fn){if(g.index)g=g.toNonIndexed();const p=g.attributes.position,v=[],a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3(),m=new THREE.Vector3();for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);m.copy(a).add(b).add(c).divideScalar(3);n.copy(b).sub(a).cross(c.clone().sub(a)).normalize();if(!fn(m,n,a,b,c))v.push(...a,...b,...c);}return geo(v);}
export const plate=(p,d,{bevel=0}={})=>drop(fullPlate(p,d,{bevel}),(m,n,a,b,c)=>Math.max(a.z,b.z,c.z)<-d/2+bevel+1e-4);
/* stones that lie on something: without the underside */
export const rock=(r,seed,jag)=>drop(fullRock(r,seed,jag),m=>m.y<-r*.45);
export const hull=(s,o)=>drop(fullHull(s,o),(m,n)=>Math.abs(n.y)>.93&&m.y<0);
export const PI=Math.PI,SD=[['L',1],['R',-1]];
const col=c=>new THREE.Color(c),lerp=(a,b,t)=>a+(b-a)*t,sat=t=>Math.max(0,Math.min(1,t));
export {lerp,sat};
export const blend=(a,b,t)=>'#'+col(a).lerp(col(b),sat(t)).getHexString();
/* colour along a list of stops [[t,colour],...] */
export const ramp=stops=>{const S=stops.map(([t,c])=>[t,col(c)]),o=new THREE.Color();return t=>{let i=0;while(i<S.length-2&&t>S[i+1][0])i++;return o.copy(S[i][1]).lerp(S[i+1][1],sat((t-S[i][0])/(S[i+1][0]-S[i][0]))).clone();};};
/* paint a mesh again: fn(x,y,z of the facet, or of the corner when smooth) -> colour. Keeps the kit's brush shades when keep=1 */
export function tint(m,fn,{smooth=0,keep=1,base='#ffffff'}={}){const p=m.geometry.attributes.position,c=m.geometry.attributes.color,b=col(base);for(let i=0;i<p.count;i+=3){const mid=[0,1,2].map(k=>(p.array[i*3+k]+p.array[i*3+3+k]+p.array[i*3+6+k])/3);for(let j=i;j<i+3;j++){const q=fn(...(smooth?[p.getX(j),p.getY(j),p.getZ(j)]:mid)),k=keep?[c.getX(j)/b.r,c.getY(j)/b.g,c.getZ(j)/b.b]:[1,1,1];c.setXYZ(j,q.r*k[0],q.g*k[1],q.b*k[2]);}}return m;}
/* painted in a gradient: g = geometry, fn = colour per facet */
export const paintBy=(g,fn,o={})=>tint(mesh(g,'#ffffff',o),fn,o);
/* light with facets: every facet of a glowing stone still catches the light, so it reads as cut. lo -> hi by the direction of the facet; fn(x,y,z) may give its own pair */
export function lit(g,lo,hi,{spark=.25,fn,...o}={}){const m=mesh(g,'#ffffff',{kind:'glow',...o}),n=m.geometry.attributes.normal,p=m.geometry.attributes.position,c=m.geometry.attributes.color,q=new THREE.Color();let a=col(lo),b=col(hi);for(let i=0;i<p.count;i++){if(fn){const k=i-i%3,e=fn(p.getX(k),p.getY(k),p.getZ(k));a=col(e[0]);b=col(e[1]);}
    const d=sat(.5-n.getX(i)*.28+n.getY(i)*.36+n.getZ(i)*.30),w=Math.max(0,d-.80)*spark*5;q.copy(a).lerp(b,d*d*(3-2*d));c.setXYZ(i,q.r*c.getX(i)+w,q.g*c.getY(i)+w,q.b*c.getZ(i)+w);}return m;}
/* pure light: haze geometry with its own brightness per corner; list of [x,y,z,brightness], three per triangle */
export function light(v,color,power=1){const p=[],q=col(color).multiplyScalar(power*2.4),m=mesh(geo(v.flatMap(a=>a.slice(0,3))),'#ffffff',{kind:'haze'}),c=m.geometry.attributes.color;v.forEach((a,i)=>c.setXYZ(i,q.r*a[3],q.g*a[3],q.b*a[3]));return m;}
/* round glow, facing +z */
export function halo(R,color,power=.6,at=[0,0,0],{n=10,sy=1}={}){const v=[],P=[[0,1],[.32,.42],[.66,.09],[1,0]],k=(a,j)=>[at[0]+Math.cos(a)*R*P[j][0],at[1]+Math.sin(a)*R*P[j][0]*sy,at[2],P[j][1]];for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+1)/n*PI*2;v.push(k(a,0),k(a,1),k(b,1));for(let j=1;j<3;j++)v.push(k(a,j),k(a,j+1),k(b,j+1),k(a,j),k(b,j+1),k(b,j));}return light(v,color,power);}
/* curved sheet from rows {y,rx,rz,x,z,k: middle forward,dip: middle lower,a0,a1} */
export function arc(rows,{a0=-PI,a1=PI,n=8,jag=0,torn=0,teeth=0,tw=0,seed=1}={}){const r=rng(seed),L=rows.length-1,full=Math.abs(Math.abs(a1-a0)-2*PI)<1e-4&&rows[0].a0===undefined;
  const P=rows.map((q,y)=>{const o=[],s=q.a0===undefined?a0:q.a0,e=q.a1===undefined?a1:q.a1,rz=q.rz===undefined?q.rx:q.rz;for(let i=0;i<=n;i++){const u=i/n,a=s+(e-s)*(u+(tw&&y%2?.5/n:0)),m=1-Math.abs(2*u-1),j=1+(r()-.5)*2*jag;
      o.push([Math.sin(a)*q.rx*j+(q.x||0),q.y-(q.dip||0)*m-(y===L?(i%2?0:teeth)+(torn?(i%2?.15*r():.45+.55*r())*torn:0):0)+(r()-.5)*jag*.15,Math.cos(a)*rz*j+(q.z||0)+(q.k||0)*m*m]);}if(full)o[n]=o[0];return o;});return geo(grid(P));}
export function grid(P,alt=0){const v=[],t=(a,b,c)=>v.push(...a,...b,...c);for(let y=0;y<P.length-1;y++)for(let i=0;i<P[0].length-1;i++){const a=P[y][i],b=P[y][i+1],c=P[y+1][i+1],d=P[y+1][i];(i+y+alt)%2?(t(a,d,b),t(b,d,c)):(t(a,d,c),t(a,c,b));}return v;}
/* the torso's own outline (same as parts/chest.js): everything worn on it follows this */
export const TOR=[{y:.91,rx:.15,rz:.15,z:.01},{y:.83,rx:.30,rz:.205},{y:.69,rx:.445,rz:.285},{y:.48,rx:.43,rz:.305},{y:.29,rx:.355,rz:.262},{y:.12,rx:.31,rz:.235},{y:-.08,rx:.315,rz:.235}];
export const grow=g=>TOR.map(q=>({...q,rx:q.rx+g*(q.y>.8?.6:1),rz:q.rz+g*(q.y>.8?.6:1)}));
export function on(y,a,off){let i=0;while(i<TOR.length-2&&y<TOR[i+1].y)i++;const p=TOR[i],q=TOR[i+1],u=sat((p.y-y)/(p.y-q.y)),x=lerp(p.rx,q.rx,u)+off,z=lerp(p.rz,q.rz,u)+off;return [Math.sin(a)*x,y,Math.cos(a)*z];}
/* flat strip lying on a surface P(u,v,off): pts [[u,v,halfwidth?]...] */
export function strip(P,pts,w,off=.012){const v=[],Q=pts.map(p=>new THREE.Vector3(...P(p[0],p[1],off))),O=pts.map(p=>new THREE.Vector3(...P(p[0],p[1],off+.05))),E=Q.map((q,i)=>{const t=Q[Math.min(Q.length-1,i+1)].clone().sub(Q[Math.max(0,i-1)]).normalize(),s=t.cross(O[i].sub(q)).normalize().multiplyScalar((pts[i][2]??1)*w/2);return [q.clone().sub(s).toArray(),q.clone().add(s).toArray()];});for(let i=0;i<Q.length-1;i++)v.push(...E[i][0],...E[i][1],...E[i+1][1],...E[i][0],...E[i+1][1],...E[i+1][0]);return geo(v);}
export const onTorso=(a,y,off)=>on(y,a,off);
/* cloth or plate hanging from the belt; the radius opens up so it always clears the legs */
export const hem=(y,o=0)=>{const t=Math.min(1.25,-y/.8),s=1-Math.pow(Math.max(0,1-t),1.7);return {y,rx:.358+.20*s+o,rz:.275+.17*s+o};};
export const hang=(a,wd,len,{n=4,ny=3,torn=.24,off=0,fl=0,y0=0,teeth=0,dip=0,jag=.02,wide=.25,slope=0,pleat=torn>.1?.024:0,seed=1}={})=>{const r=rng(seed),P=[],K=[],H=[];
  for(let i=0;i<=n;i++){K.push((i%2?1:-1)*pleat*(.6+r()*.8));H.push(len*(1+slope*(i/n-.5))*(1-(i%2?r()*torn*.25:torn*(.55+r()*.75)))+dip*(1-Math.abs(2*i/n-1))+(i%2?teeth:0));}
  const D=H.map(()=>torn>.1?(r()-.5)*.35/n:0);for(let y=0;y<=ny;y++){const v=y/ny;P.push(H.map((h,i)=>{const e=hem(-h*v,off+fl*v*v+K[i]*v*1.6+(r()-.5)*jag*v),t=a+wd*(1+wide*v)*(i/n-.5+D[i]*v);return [Math.sin(t)*e.rx,y0-h*v,Math.cos(t)*e.rz];}));}return geo(grid(P,1));};
/* cape: a pleated sheet on the back joint. at(u -1..1, v 0..1, off) = a point on it, so signs can be laid on. g = cloth, edge = strip along the hem */
export function cape({len=1.4,w0=.36,w1=.66,nx=8,ny=6,sweep=.16,torn=.2,seed=1,z=0,fold=.045,split=0}={}){const r=rng(seed),H=[],K=[];for(let i=0;i<=nx;i++){const u=2*i/nx-1;H.push(len*(1-Math.abs(u-.1)*.12-(split?split*(1-Math.abs(u))*(Math.abs(u)<.3?1:0):0))*(1-(i%2?r()*.05:torn*(.45+r()*.6))));K.push((i%2?-1:1)*(.7+r()*.6));}
  const li=(A,u)=>{const f=sat((u+1)/2)*nx,i=Math.min(nx-1,Math.floor(f));return lerp(A[i],A[i+1],f-i);};
  const at=(u,v,off=0)=>{const w=lerp(w0,w1,Math.pow(v,.75)),h=li(H,u);return [u*w+sweep*v*v,.25-.05*u*u-h*v,-.085-z-.30*v*v-.05*v+li(K,u)*fold*(.35+v)+u*u*(.15-.06*v)-off];};
  const P=[];for(let y=0;y<=ny;y++)P.push(Array.from({length:nx+1},(_,i)=>at(2*i/nx-1,y/ny)));
  const row=(v0,v1,o)=>geo(grid([v0,v1].map(v=>Array.from({length:nx+1},(_,i)=>at(2*i/nx-1,v,o)))));
  return {at,g:geo(grid(P)),edge:(h=.06,o=.012)=>row(1-h,1.005,o),row,side:(s,w=.10,o=.012)=>geo(grid(Array.from({length:ny+1},(_,y)=>[at(s,y/ny,o),at(s*(1-w),y/ny,o)])))};}
/* five-sided crystal along +y with a slanted point */
export const crystal=(r,h,{n=5,seed=1,lean=.25}={})=>{const q=rng(seed),k=.55+q()*.16;return drop(loft([{y:0,rx:r*.72,rz:r*.72},{y:h*.18,rx:r,rz:r},{y:h*k,rx:r*.82,rz:r*.82},{y:h,rx:.004,rz:.004,x:(q()-.5)*r*lean*4,z:(q()-.5)*r*lean*4}],{n,rot:q()*2,cap:false,jag:.06,seed}),(m,k,a,b,c)=>Math.min(a.distanceToSquared(b),b.distanceToSquared(c),a.distanceToSquared(c))<3e-4*r*Math.min(1,h));};
/* cluster of glowing crystals: list of [x,y,z,r,h,tiltX,tiltZ]; colour runs from lo at the root to hi at the tip */
export const cluster=(list,lo,hi,tip,seed=1)=>list.map(([x,y,z,r,h,a=0,b=0],i)=>lit(crystal(r,h,{seed:seed+i*7}),lo,hi,{at:[x,y,z],rot:[a,0,b],seed:i,fn:(X,Y)=>[blend(lo,hi,Y/h*.8),blend(hi,tip,Y/h*1.3)]}));
/* feather along +y, bends to -z, raised quill */
export function feather(l,w,{bend=.25,n=3,seed=1,notch=.12}={}){const r=rng(seed),R=[];for(let i=0;i<=n;i++){const u=i/n,e=w*(i===n?.04:.55+.70*Math.sin(u*2.55))*(1+(r()-.5)*.2),y=l*u*(1-bend*.25*u),z=-l*bend*u*u,d=i?notch*l*(i===n?0:1):0;R.push([[-e,y-d,z],[0,y,z+w*.30],[e,y-d,z]]);}return geo(grid(R));}
/* outline cut like a jewel: rises to a middle point, flat behind */
export function cut(p,h,back=0,c=[0,0],two=0){const v=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];v.push(a[0],a[1],0,b[0],b[1],0,c[0],c[1],h);if(two)v.push(b[0],b[1],0,a[0],a[1],0,c[0],c[1],-back);});return geo(v);}
export const star=(n,R,r,rot=PI/2)=>Array.from({length:n*2},(_,i)=>{const a=rot+i/(n*2)*PI*2,q=i%2?r:R;return[Math.cos(a)*q,Math.sin(a)*q];});
export const HEART=[[0,-.62],[.30,-.32],[.52,.02],[.50,.32],[.30,.46],[.12,.42],[0,.26],[-.12,.42],[-.30,.46],[-.50,.32],[-.52,.02],[-.30,-.32]];
/* a piece that moves: outer group stays put, inner one is baked and may move */
export function live(kids,at,rot){const i=bake(group([].concat(kids).flat(3).filter(Boolean))),o=group(i);o.userData.live=true;place(o,at,rot);return {o,i};}
/* object whose +z looks straight out of the torso */
export const outward=(m,y,a,off,tip=0)=>{m.position.set(...on(y,a,off));m.rotation.order='YXZ';m.rotation.set(tip,a,m.rotation.z);return m;};
/* collects pieces per joint */
export function kit(o){const X={add:{},ticks:[],n:o.seed>>>0||1};X.put=(j,...k)=>{(X.add[j]=X.add[j]||[]).push(...k.flat(4).filter(Boolean));};X.both=f=>SD.forEach(([s,d],i)=>f(s,d,i));
  /* particles on a joint */
  X.fx=(j,p,at)=>{if(!p)return;if(at)p.o.position.set(...at);X.put(j,p.o);X.ticks.push(p.tick);};
  X.out=(hide,more={})=>({add:X.add,hide,tick:t=>X.ticks.forEach(f=>f(t)),...more});return X;}
/* bare arms under the plates: skin or sleeve */
export function arms(X,{sleeve,under=C.skin}={}){X.both((s,d,i)=>{X.put('arm'+s,mesh(loft([{y:-.50,rx:.115,rz:.115},{y:-.36,rx:.135,rz:.135},{y:-.16,rx:.165,rz:.165},{y:.06,rx:.12,rz:.13,x:-d*.03}],{n:7,rot:d*.3}),under,{jit:.06,grad:.25}));
    if(sleeve)X.put('arm'+s,mesh(arc([{y:.125,rx:.07,rz:.10,x:-d*.08},{y:.05,rx:.17,rz:.18,x:-d*.02},{y:-.08,rx:.20},{y:-.30,rx:.20}],{n:7,jag:.04,torn:.07,seed:i+4}),sleeve,{grad:.35}));
    X.put('fore'+s,mesh(loft([{y:-.44,rx:.085,rz:.09},{y:-.18,rx:.125,rz:.125},{y:.05,rx:.12,rz:.12}],{n:6}),under,{jit:.07}));});}
export {tube as pipe,fur as brush};
