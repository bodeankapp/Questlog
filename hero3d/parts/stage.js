/* the ground under the hero: a small broken slab of dark rock with shards, a few grass tufts and a soft contact shadow.
   Top surface at y 0.015 or lower (the soles rest at y 0.02 to 0.045), so it never covers the boots. */
import {THREE,geo,rng,mesh,group,bake,rock} from '../kit.js';
const ROCK='#4a443c',DARK='#37322d';
export function build(colors){const r=rng(77),root=new THREE.Group(),kids=[];
  /* cracked top: wedges around an off-centre middle stone, each a separate block with its own height and gap */
  const N=9,rim=[],inner=[];for(let i=0;i<N;i++){const a=(i+(r()-.5)*.45)/N*Math.PI*2,R=.93+r()*.17;rim.push([Math.cos(a)*R,Math.sin(a)*R*.94]);const b=(i+.5*(r()-.5))/N*Math.PI*2,q=.40+r()*.12;inner.push([Math.cos(b)*q+.05,Math.sin(b)*q-.03]);}
  const block=(P,top,low,tone,i)=>{const n=P.length,m=P.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]),k=1-.026/Math.max(.2,Math.hypot(P[0][0]-m[0],P[0][1]-m[1])),q=P.map(p=>[m[0]+(p[0]-m[0])*k,m[1]+(p[1]-m[1])*k]),v=[],h=P.map(()=>top-r()*.012);
    for(let a=0;a<n;a++){const b=(a+1)%n,A=q[a],B=q[b],f=p=>[m[0]+(p[0]-m[0])*.93,m[1]+(p[1]-m[1])*.93],a1=f(A),b1=f(B),ya=low-r()*.05;v.push(a1[0],h[a],a1[1],m[0],top,m[1],b1[0],h[b],b1[1]);v.push(A[0],h[a]-.03,A[1],a1[0],h[a],a1[1],b1[0],h[b],b1[1],A[0],h[a]-.03,A[1],b1[0],h[b],b1[1],B[0],h[b]-.03,B[1]);
      const c=.86;v.push(A[0],h[a]-.03,A[1],B[0],h[b]-.03,B[1],B[0]*c,low,B[1]*c,A[0],h[a]-.03,A[1],B[0]*c,low,B[1]*c,A[0]*c,low,A[1]*c);}
    return mesh(geo(v),tone,{seed:i+3,jit:.16,grad:.30});};
  kids.push(block(inner,.014,-.10,ROCK,0));for(let i=0;i<N;i++){const j=(i+1)%N;kids.push(block([inner[i],inner[j],rim[j],rim[i]],.012-r()*.035,-.13-r()*.05,i%3?ROCK:DARK,i+1));}
  /* shards leaning out of the edge, away from the boots */
  [[-1.0,-.14,.12,1.2,.45],[-.86,-.54,.14,1.25,.3],[1.0,-.36,.13,1.25,-.4],[.80,-.68,.10,1.2,-.25],[1.03,.26,.08,1.0,-.3],[-.88,.60,.08,.9,.3]].forEach(([x,z,s,h,l],i)=>kids.push(mesh(rock(s,i+5,.25),i%2?ROCK:DARK,{at:[x,-.045,z],rot:[.2*(i%2?1:-1),i,l],scale:[.8,h,.7],seed:i+9,jit:.15,grad:.4})));
  /* dry grass */
  [[-.72,.66],[.88,.48],[.66,-.72],[-.66,-.76]].forEach(([x,z],i)=>{const v=[];for(let k=0;k<5;k++){const a=k*1.3+i,l=.07+r()*.08,o=.05+r()*.06,c=Math.cos(a),s=Math.sin(a);v.push(x+c*.01-s*.014,-.03,z+s*.01+c*.014,x+c*.01+s*.014,-.03,z+s*.01-c*.014,x+c*o,l,z+s*o);}kids.push(mesh(geo(v),i%2?'#7d7440':'#66683a',{jit:.2,grad:.5,seed:i}));});
  root.add(bake(group(kids)));
  /* contact shadow: one wide soft pool and a darker one under each boot */
  const v=[],c=[],pool=(x,z,rx,rz,rot,al,y)=>{const n=14,K=[[0,al],[.55,al*.72],[1,0]],P=(f,i)=>{const a=i/n*Math.PI*2,X=Math.cos(a)*rx*f,Z=Math.sin(a)*rz*f;return [x+X*Math.cos(rot)+Z*Math.sin(rot),y,z-X*Math.sin(rot)+Z*Math.cos(rot)];},t=(...q)=>q.forEach(([f,i,o])=>{v.push(...P(f,i));c.push(.04,.03,.02,o);});
    for(let i=0;i<n;i++){t([0,0,K[0][1]],[.55,i,K[1][1]],[.55,i+1,K[1][1]]);t([.55,i,K[1][1]],[1,i,0],[1,i+1,0]);t([.55,i,K[1][1]],[1,i+1,0],[.55,i+1,K[1][1]]);}};
  pool(0,.02,.86,.62,0,.50,.0155);pool(.365,.14,.27,.40,.42,.78,.0165);pool(-.40,-.09,.27,.40,-.46,.78,.0165);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,4));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));m.renderOrder=-1;root.add(m);
  return {root};}
