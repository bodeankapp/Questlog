/* Shared helpers of the seasons may and jun. */
import {THREE,C,rng,geo,gem,mesh,group,place,tube,thorn,horn} from '../bosskit.js';
import {V,spline,orient,frames} from './_big1.js';
/* loose leaves over a flattened ball: one mesh per colour */
export function foliage(at,R,n,cols,{seed=1,leaf=.16,sq=[1,.7,1],up=-.3}={}){const r=rng(seed),v=cols.map(()=>[]);for(let i=0;i<n;i++){const a=r()*6.283,y=up+(1-up)*r(),q=Math.sqrt(Math.max(0,1-y*y)),d=R*(.72+.4*r()),N=new THREE.Vector3(Math.cos(a)*q,y,Math.sin(a)*q),P=new THREE.Vector3(at[0]+N.x*d*sq[0],at[1]+N.y*d*sq[1],at[2]+N.z*d*sq[2]),U=new THREE.Vector3(r()-.5,r()-.5,r()-.5).cross(N).normalize(),T=U.clone().cross(N).normalize(),l=leaf*(.7+.7*r()),w=l*.5,A=P.clone().addScaledVector(T,-l),B=P.clone().addScaledVector(T,l).addScaledVector(N,l*.5),M=P.clone().addScaledVector(N,l*.25),L=P.clone().addScaledVector(U,w),K=P.clone().addScaledVector(U,-w),o=v[i%cols.length];
    [[A,L,M],[L,B,M],[A,M,K],[K,M,B]].forEach(t=>t.forEach(p=>o.push(p.x,p.y,p.z)));}return group(cols.map((c,i)=>mesh(geo(v[i]),c,{seed:seed+i,jit:.2,grad:.35})));}
/* open flower facing dir */
export function bloom(at,dir,s,color,mid='#ffe08a',{n=6,seed=1,glow=true}={}){const g=new THREE.Group();for(const [k,q,t] of [[1,0,.55],[.66,.5,1.0]])for(let i=0;i<n;i++){const a=(i+q)/n*6.283,c=Math.cos(a),z=Math.sin(a),o=geo([[0,0,0],[c*.55-z*.34,.55*t*.6,z*.55+c*.34],[c*1.0,.75*t,z*1.0],[0,0,0],[c*1.0,.75*t,z*1.0],[c*.55+z*.34,.55*t*.6,z*.55-c*.34]].flat().map(x=>x*s*k));g.add(mesh(o,color,{seed:seed+i,jit:.12,grad:-.25}));}
  g.add(mesh(gem(.2*s,1),mid,{kind:glow?'glow':'matte',at:[0,.16*s,0]}));return orient(g,at,dir);}
/* thick bramble along a path, with thorns and pairs of leaves */
export function bramble(pts,n,color,{th=C.bone,leaf=null,seed=1,tl=2.0,every=1,jag=.07}={}){const P=spline(pts,n),F=frames(P,[0,.02,-1]),r=rng(seed),g=group(mesh(tube(P,{n:6,jag,seed}),color,{seed,jit:.14}));F.forEach((f,i)=>{if(i<1||i>n-1||i%every)return;const a=r()*6.283,d=f.B.clone().multiplyScalar(Math.cos(a)).addScaledVector(f.S,Math.sin(a)),p=f.p.clone().addScaledVector(d,f.r*.8),k=.10+f.r*tl;g.add(orient(mesh(thorn(k*.42,k),th,{seed:i}),p.toArray(),d.clone().addScaledVector(f.T,.4).toArray()));
    if(leaf&&i%2===0){const q=f.p.clone().addScaledVector(d,-f.r*.9);g.add(foliage(q.toArray(),.12+f.r*.6,5,leaf,{seed:i+seed,leaf:.15,sq:[1,1,1],up:-1}));}});g.userData.end=P[n];g.userData.P=P;return g;}
/* a drop running down: wide at the bottom */
export function drip(at,l,w,color,{kind='glow',seed=1,lean=[0,0]}={}){return mesh(tube([[0,.04,0,w*.75],[lean[0]*l*.4,-l*.4,lean[1]*l*.4,w*.42],[lean[0]*l*.85,-l*.82,lean[1]*l*.85,w*.7],[lean[0]*l,-l,lean[1]*l,0]],{n:5,seed}),color,{kind,seed,at,grad:.1});}
export {V,spline,orient,frames};
