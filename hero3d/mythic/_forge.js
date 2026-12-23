/* shared smithy of the unique swords. Built standing up like parts/weapon.js: fist at the origin, point to +y, broad side to +z */
import {THREE,C,rng,geo,loft,gem,mesh,group,place,bake} from '../kit.js';
import {bar,blade,shine} from '../parts/weapon.js';
export * from '../kit.js';
export {bar,blade,shine,line,sheet,haze,grip,GRIP,wield} from '../parts/weapon.js';
export {tube as pipe} from '../bosskit.js';
export {fx} from '../fx.js';
/* paint every facet by its height: stops = [[y,colour],..]. keep = how much of the facet's own brightness stays */
export function tint(m,stops,{keep=1,by=1}={}){const S=stops.map(([y,c])=>[y,new THREE.Color(c)]),p=m.geometry.attributes.position,c=m.geometry.attributes.color,o=new THREE.Color();let avg=0;for(let i=0;i<c.count;i++)avg+=c.getX(i)+c.getY(i)+c.getZ(i);avg/=c.count;
  const g=(i,k)=>by===0?p.getX(i+k):p.getY(i+k);for(let i=0;i<p.count;i+=3){const y=(g(i,0)+g(i,1)+g(i,2))/3;let j=0;while(j<S.length-2&&y>S[j+1][0])j++;const k=Math.max(0,Math.min(1,(y-S[j][0])/(S[j+1][0]-S[j][0])));o.copy(S[j][1]).lerp(S[j+1][1],k);const f=1+((c.getX(i)+c.getY(i)+c.getZ(i))/avg-1)*keep;for(let q=0;q<3;q++)c.setXYZ(i+q,Math.min(1,o.r*f),Math.min(1,o.g*f),Math.min(1,o.b*f));}return m;}
/* moving piece: its still parts joined. u = userData for wield(): bob [phase, height, turn], spin (in the plane) */
export function float(at,u,...kids){const g=group(group(bake(group(...kids))));g.position.set(...at);Object.assign(g.userData,{live:true},u);return g;}
/* thin cut ray or splinter from the origin along +y: four-sided, widest at k */
export function dart(w,l,{d=.4,k=.3,n=3}={}){return loft([{y:0,rx:.004,rz:.004},{y:l*k,rx:w,rz:w*d},{y:l,rx:.002,rz:.002}],{n,cap:false});}
/* turned shape: profile [[radius,y],..] between two angles, open where it is broken off. bite(i,a) shortens the last ring */
export function shell(prof,{a0=0,a1=Math.PI*2,n=10,thick=.02,bite=null}={}){const v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),P=(r,y,i,j)=>{const a=a0+(a1-a0)*i/n;if(bite&&j===prof.length-1)y+=bite(i%n);return [Math.cos(a)*r,y,Math.sin(a)*r];};
  for(let i=0;i<n;i++)for(let j=0;j<prof.length-1;j++)(thick?[0,thick]:[0]).forEach(t=>q(P(prof[j][0]-t,prof[j][1],i,j),P(prof[j+1][0]-t,prof[j+1][1],i,j+1),P(prof[j+1][0]-t,prof[j+1][1],i+1,j+1),P(prof[j][0]-t,prof[j][1],i+1,j)));
  const e=prof.length-1;if(thick)for(let i=0;i<n;i++)[0,e].forEach(j=>q(P(prof[j][0],prof[j][1],i,j),P(prof[j][0],prof[j][1],i+1,j),P(prof[j][0]-thick,prof[j][1],i+1,j),P(prof[j][0]-thick,prof[j][1],i,j)));return geo(v);}
/* break a flat outline into pieces around seed points. gap = width of the seam. Returns [{pts,c}] */
export function shatter(outline,seeds,gap=.012){return seeds.map(s=>{let P=outline.slice();for(const o of seeds){if(o===s)continue;const dx=o[0]-s[0],dy=o[1]-s[1],l=Math.hypot(dx,dy),nx=dx/l,ny=dy/l,m=((o[0]+s[0])/2)*nx+((o[1]+s[1])/2)*ny-gap/2,f=p=>p[0]*nx+p[1]*ny-m,N=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=f(a),v=f(b);if(u<=0)N.push(a);if(u<0&&v>0||u>0&&v<0){const t=u/(u-v);N.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}});P=N;if(P.length<3)break;}
  P=P.filter((p,i)=>{const q=P[(i+1)%P.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.004;});return P.length<3?null:{pts:P,c:P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0])};}).filter(Boolean);}
/* one piece as a cut tile: thin at the rim, a raised middle on both sides. Returns [rim, face] geometries */
export function tile({pts,c},d=.05,{rim=.34,inset=.72}={}){const E=[],F=[],n=pts.length,I=pts.map(p=>[c[0]+(p[0]-c[0])*inset,c[1]+(p[1]-c[1])*inset]);for(let i=0;i<n;i++){const j=(i+1)%n,a=pts[i],b=pts[j],e=I[i],f=I[j],r=d*rim;[1,-1].forEach(s=>{E.push(...a,r*s,...b,r*s,...f,d*s,...a,r*s,...f,d*s,...e,d*s);F.push(...e,d*s,...f,d*s,...c,d*1.12*s);});E.push(...a,r,...b,r,...b,-r,...a,r,...b,-r,...a,-r);}return [geo(E),geo(F)];}
