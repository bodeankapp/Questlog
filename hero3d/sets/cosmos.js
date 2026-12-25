/* Building blocks of the last set: a black hole that always looks at you, space inside a surface, planets, star dust. Shared by sets/oldself.js, sets/spirit.js and both swords. */
import {THREE,geo,mesh,group,place,PI,lit,light,halo,live,pipe,paintBy,ramp,sat,rng,gem,grid,lerp} from '../mythic/g2.js';
import {still} from '../fx.js';
const M=mesh;
/* the look of a black hole in one flat picture: a round shadow, a thin ring of trapped light, the far side of the disc bent over the top and under the bottom, and the near side of the disc across the front */
export const BHLIB=`float bh1(float n){return fract(sin(n*41.3)*4731.7);}float bn(float x){float i=floor(x),u=fract(x);u=u*u*(3.-2.*u);return mix(bh1(i),bh1(i+1.),u);}
vec4 hole(vec2 p,float rs,float t,vec3 c0,vec3 c1,vec3 c2,float tilt){float r=length(p),a=atan(p.y,p.x);vec3 o=vec3(0.);float dop=.62+.38*smoothstep(.7,-.7,p.x/(rs*3.));
  float sh=smoothstep(rs*1.03,rs*.985,r);
  /* bent light: wide over the top, thin under the bottom */
  float up=.5+.5*sin(a),w=mix(.34,.86,up)*rs,x=(r-rs*1.06)/w,st=.55+.45*bn(x*13.+sin(a*2.+t*.7)*.6)*(.6+.8*bn(a*3.-t*.9+x*3.));float arc=step(0.,x)*exp(-x*2.6)*smoothstep(1.7,.9,x)*st;
  o+=arc*mix(c0,mix(c1,c2,smoothstep(.35,1.2,x)),smoothstep(.0,.45,x))*(.65+.55*up)*dop*1.25;
  o+=exp(-pow((r-rs*1.045)/(rs*.030),2.))*c0*1.15*dop;o+=exp(-max(r-rs,0.)/rs*1.5)*.13*c2*(1.-sh);
  o*=1.-sh;
  /* the disc itself, almost edge on */
  vec2 q=vec2(p.x,(p.y+rs*.05)/tilt);float e=length(q),b=atan(q.y,q.x),y=(e-rs*1.18)/(rs*2.05),s2=.35+.65*bn(y*22.+.8*sin(b+t*.4))*(.55+.75*bn(b*2.5+t*1.6/(.5+e)+y*5.));
  float d=smoothstep(0.,.06,y)*pow(max(0.,1.-y),1.5)*s2,fr=smoothstep(rs*.04,-rs*.02,p.y+rs*.05);vec3 dc=mix(c0,mix(c1,c2,smoothstep(.30,.95,y)),smoothstep(.0,.38,y))*d*dop*1.55;
  o+=dc*max(fr,(1.-sh)*.75);float al=max(sh,max(o.r,max(o.g,o.b)));return vec4(min(o,vec3(1.)),min(al,1.));}`;
export const WARM=['#fff3d8','#ffab45','#c2401c'],COLD=['#ffffff','#9fd0ff','#7a4cf0'];
const v3=c=>{const q=new THREE.Color(c);return new THREE.Vector3(q.r,q.g,q.b);};
/* R = radius of the shadow in the world. Faces the camera from every side; only its own depth counts, so armour in front of it covers it */
export function hole(R,{c=WARM,tilt=.17,at=[0,0,0],push=0}={}){const g=new THREE.PlaneGeometry(2,2),u={T:{value:3},c0:{value:v3(c[0])},c1:{value:v3(c[1])},c2:{value:v3(c[2])}},k=R/.28;
  const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:`uniform float K,Z;varying vec2 v;void main(){v=position.xy;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(vec3(modelMatrix[0].xyz));p.xy+=position.xy*K*s;p.z+=Z*s;gl_Position=projectionMatrix*p;}`.replace('uniform float K,Z;',`const float K=${k.toFixed(4)},Z=${push.toFixed(4)};`),
    fragmentShader:`uniform float T;uniform vec3 c0,c1,c2;varying vec2 v;${BHLIB}
void main(){vec4 o=hole(v,.28,T,c0,c1,c2,${tilt.toFixed(3)});o*=smoothstep(1.,.86,length(v));if(o.a<.01)discard;gl_FragColor=o;}`,transparent:true,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});
  g.addEventListener('dispose',()=>m.dispose());const o=new THREE.Mesh(g,m);o.position.set(...at);o.frustumCulled=false;o.renderOrder=3;o.userData={live:true,hole:true};const calm=still();return {o,tick(t){u.T.value=calm?3:t+3;}};}
/* a window into space: clouds of violet, rose and a little gold on black. n(x,y,z) -> colour */
const NB=ramp([[0,'#04040c'],[.42,'#0b0a24'],[.60,'#241460'],[.74,'#5b2bb0'],[.86,'#c2479e'],[.95,'#ff9a5c'],[1,'#ffe2b0']]);
export const neb=(s=0,k=1)=>(x,y,z)=>{const n=Math.sin(x*6.1+s+Math.sin(y*4.3+s*2)*1.3)+Math.sin(y*7.3-z*5.1+s*3)+Math.sin((x+z)*9.7+y*3.1+s)*.6+Math.sin(x*17+y*13-z*19)*.35;return NB(sat(.46+n*.155*k));};
/* flat on: no light falls on space itself */
export const space=(g,s=0,k=1)=>paintBy(g,neb(s,k),{kind:'glow',jit:.10,grad:0});
/* small four-pointed stars on a surface at(u,v,off) */
export const dust=(at,n,u0,u1,v0,v1,seed=1,off=.012,s=.012)=>{const r=rng(seed),v=[];for(let i=0;i<n;i++){const u=lerp(u0,u1,r()),w=lerp(v0,v1,r()),p=new THREE.Vector3(...at(u,w,off)),a=new THREE.Vector3(...at(u+.02,w,off)).sub(p).normalize(),b=new THREE.Vector3(...at(u,w+.02,off)).sub(p).normalize(),z=s*(.5+r()*r()*2.2),q=(x,y)=>p.clone().addScaledVector(a,x*z).addScaledVector(b,y*z).toArray();
    [[1,0,0,.24,-0,-.24],[-1,0,0,-.24,0,.24],[0,1,-.24,0,.24,0],[0,-1,.24,0,-.24,0]].forEach(([x,y,c,d,e,f])=>{const A=q(x,y),B=q(c,d),C=q(e,f);v.push(...A,...B,...C,...A,...C,...B);});}return M(geo(v),'#f4f0ff',{kind:'glow',jit:.1,grad:0});};
/* planets: kind -> colours by height and noise. lit by one far sun, so they have a night side */
const PL={gas:(y,n)=>['#7a3a24','#d98a4a','#f3d3a0','#b8602e','#ffe6c0','#c9783a'][Math.floor((y*.5+.5)*7.5+n*.7+20)%6],ice:(y,n)=>Math.abs(y)>.72?'#ffffff':n>.25?'#dff4ff':n>-.4?'#58b4e8':'#1f5cb0',lava:(y,n)=>n>.35?'#ff7a1e':n>.12?'#c2280e':'#2a1418',earth:(y,n)=>Math.abs(y)>.80?'#ffffff':n>.22?'#4f9a4a':'#1c5fc0',moon:(y,n)=>n>.3?'#8e8a96':'#c6c2cc',violet:(y,n)=>['#3d1f86','#7a48d8','#b48aff','#5a2fb4'][Math.floor((y*.5+.5)*6+n+20)%4]};
export function planet(R,kind,{d=1,seed=1,ring,moon,air,L=[-.55,.55,.62]}={}){const g=new THREE.IcosahedronGeometry(R,d),l=new THREE.Vector3(...L).normalize(),C=new THREE.Color(),q=new THREE.Vector3(),N=(x,y,z)=>Math.sin(x*3.1+seed)+Math.sin(y*4.7+z*2.3+seed*2)*.8+Math.sin(z*5.3-x*2.1+seed)*.6;
  const K=[paintBy(g,(x,y,z)=>{q.set(x,y,z).divideScalar(R);const n=N(q.x,q.y,q.z)*.6,s=q.dot(l);C.set(PL[kind](q.y,n));const hot=kind==='lava'&&n>.12;return C.multiplyScalar(hot?1:.10+1.05*sat(s*.9+.32)).clone();},{kind:'glow',jit:.05,grad:0})];
  if(air)K.push(halo(R*1.55,air,.55,[0,0,-R*.15],{n:14}));
  if(ring){const n=26,v=[],c=[];const P=(i,r)=>[Math.cos(i/n*2*PI)*r,0,Math.sin(i/n*2*PI)*r];[[1.38,1.62,ring[0]],[1.68,1.98,ring[1]],[2.04,2.18,ring[0]]].forEach(([a,b,col])=>{const w=[];for(let i=0;i<n;i++){const A=P(i,R*a),B=P(i+1,R*a),D=P(i+1,R*b),E=P(i,R*b);w.push(...A,...B,...D,...A,...D,...E,...A,...D,...B,...A,...E,...D);}K.push(place(M(geo(w),col,{kind:'glow',jit:.14,grad:0}),null,[.34,0,.30]));});}
  if(moon)K.push(place(planet(R*.24,'moon',{d:0,seed:seed+4}),moon));
  return group(K);}
/* a chunk of dead rock with a hot crack side */
export const rockOf=(s,seed,hot='#ff9a3c')=>{const r=rng(seed),g=new THREE.IcosahedronGeometry(s,0),p=g.attributes.position,m={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(x=>x.toFixed(3)).join();const f=m[k]||(m[k]=[.65+r()*.7,.65+r()*.7,.65+r()*.7]);p.setXYZ(i,p.getX(i)*f[0],p.getY(i)*f[1],p.getZ(i)*f[2]);}let i=0;return M(g,'#231d33',{kind:'metal',jit:.35,seed});};
