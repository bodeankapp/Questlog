/* Shared helpers of the season bosses s-jan and s-feb. */
import {THREE,rng,geo,mesh,group} from '../bosskit.js';
const V=a=>new THREE.Vector3(a[0],a[1],a[2]);
/* collects loose leaves of fur, feather or ice per colour, so hundreds of them become a few meshes */
export function bag(){const by={};return {
  /* one leaf from a along d (length l, width w), n = outward; b = hollow bend of the tip along n; m = where it is widest */
  leaf(a,d,l,w,n,c,{lift=.18,bend=0,m=.42,root=.5}={}){const v=by[c]=by[c]||[],D=V(d).normalize(),N=V(n);N.addScaledVector(D,-N.dot(D)).normalize();const S=new THREE.Vector3().crossVectors(D,N),P=(y,x,z)=>{const p=V(a).addScaledVector(D,y*l).addScaledVector(S,x*w).addScaledVector(N,z);return [p.x,p.y,p.z];},A=P(0,-root,0),B=P(0,root,0),L=P(m,-.5,.02*l),R=P(m,.5,.02*l),M=P(m*.95,0,lift*w+.02*l),T=P(1,0,bend*l);v.push(...A,...B,...M,...A,...M,...L,...B,...R,...M,...L,...M,...T,...M,...R,...T);},
  tri(c,...p){(by[c]=by[c]||[]).push(...p.flat());},
  out(o={}){return group(Object.keys(by).map((c,i)=>mesh(geo(by[c]),c,{seed:i+3,jit:.13,grad:.2,...o})));}};}
/* coat of locks on an ellipsoid: c centre, r radii, n locks; col(p,n,rnd) = colour or null; len, w sizes; out = how far they stand off; dir = where they hang */
export function coat(B,c,r,n,col,{len=.6,w=.22,out=.25,dir=[0,-1,0],seed=1,back=-.45,bend=.05,lift=.3,m=.42,root=.5}={}){const q=rng(seed),D=V(dir);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,s=Math.sqrt(1-y*y),a=i*2.39996+q()*.5,u=[Math.cos(a)*s,y,Math.sin(a)*s];if(u[2]<back)continue;const p=[c[0]+u[0]*r[0]*.97,c[1]+u[1]*r[1]*.97,c[2]+u[2]*r[2]*.97],N=V([u[0]/r[0],u[1]/r[1],u[2]/r[2]]).normalize(),k=col(p,u,q());if(!k)continue;const d=D.clone().addScaledVector(N,-D.dot(N));if(d.length()<.15)d.set(q()-.5,0,q()+.2);d.normalize().addScaledVector(N,out*(.6+q()*.8));d.x+=(q()-.5)*.35;const f=.75+q()*.5;B.leaf(p,d.toArray(),len*f,w*f,N.toArray(),k,{lift,bend,m,root});}}
