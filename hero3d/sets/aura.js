/* All six pieces of one set: the ground and the air behind the hero join in. setAura(boss) -> {add,tick}. One draw call for the light, one for the particles; light only, faint in front of the hero.
   Per set three little shaders: G(p,r,a) light on the ground (r 1 = just outside the boots), W(a 0..1,y 0..1) the wall of light that rises from the ring, B(p) the air behind him (p.y .45 = his head). */
import {THREE} from '../kit.js';
import {fx,still} from '../fx.js';
const VS=`attribute vec2 q;attribute float part;uniform float T;varying vec2 v;varying float k,f;
void main(){v=q;k=part;f=1.;vec4 p;if(part<1.5){p=modelViewMatrix*vec4(position,1.);if(part>.5){vec3 n=normalize(normalMatrix*vec3(position.x,0.,position.z));f=n.z>0.?.22:1.;f*=.35+.65*(1.-abs(n.z))+.3*step(n.z,0.);}}
  else{p=viewMatrix*(modelMatrix*vec4(0.,1.75,0.,1.));p.z-=1.25;p.xy+=q*vec2(1.75,2.15);}gl_Position=projectionMatrix*p;}`;
const LIB=`uniform float T;varying vec2 v;varying float k,f;const float P=6.28318;
float h(float n){return fract(sin(n*41.3)*4731.7);}float n1(float x){float i=floor(x),u=fract(x);u=u*u*(3.-2.*u);return mix(h(i),h(i+1.),u);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h2(i),h2(i+vec2(1,0)),u.x),mix(h2(i+vec2(0,1)),h2(i+1.),u.x),u.y);}
float ln(float d,float w){d=abs(d);float e=fwidth(d);return smoothstep(w+e,max(0.,w-e*.2),d)+.30*exp(-d*d*700.);}
/* distance to the nearest crack between cells */
float cell(vec2 p){vec2 i=floor(p),c=fract(p),m=vec2(0.),o;float d=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),q=g+vec2(h2(i+g),h2(i+g+7.3))-c;float l=dot(q,q);if(l<d){d=l;m=q;}}
  d=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),q=g+vec2(h2(i+g),h2(i+g+7.3))-c;if(dot(m-q,m-q)>1e-4)d=min(d,dot(.5*(m+q),normalize(q-m)));}return d;}
float fade(float r){return smoothstep(1.30,1.0,r);}`;
const LOOK={
/* a clock face of light, its hand going round, and the sun that comes up behind him */
snooze:[`float m=ln(r-1.02,.012)+.6*ln(r-.90,.005),s=abs(fract(a/P*12.)-.5)*2.;m+=step(.90,s)*step(.80,r)*step(r,.90)*.9;float s4=abs(fract(a/P*4.)-.5)*2.;m+=step(.95,s4)*step(.68,r)*step(r,.90);
  float w=mod(a-1.57+T*.35,P);m+=exp(-w*1.6)*smoothstep(1.02,.2,r)*.30+smoothstep(.030,.0,min(w,P-w)*r)*step(r,.98)*.8;float x=(r-1.04)/.24;m+=step(0.,x)*smoothstep(0.,.12,(1.-x)-(1.-abs(fract(a/P*24.)-.5)*2.)*2.2)*(1.-x)*.8;return m*mix(vec3(1.,.42,.36),vec3(1.,.80,.36),smoothstep(.6,1.1,r));`,
 `float s=.6+.4*n1(a*22.+T*.3);return pow(1.-y,2.4)*.40*s*vec3(1.,.55,.30);`,
 `p.y-=.40;float r=length(p*vec2(.86,1.)),a=atan(p.y,p.x);float d=smoothstep(.50,.485,r)*.20+ln(r-.50,.008)*.55;float s=abs(fract(a/P*18.+T*.012)-.5)*2.,L=.80+.12*sin(floor(a/P*18.)*2.4);d+=smoothstep(.0,.16,s-(r-.52)/(L-.5)*1.0-.12)*step(.52,r)*smoothstep(L+.08,.5,r)*.42;d+=pow(max(0.,1.-r),2.)*.26;return d*mix(vec3(1.,.78,.38),vec3(.95,.32,.42),smoothstep(.35,.85,r));`],
/* a ring of dragon fire */
drake:[`float n=n2(vec2(a*2.6+3.,r*5.-T*1.1))*.7+n2(vec2(a*7.,r*9.-T*2.))*.3;float d=abs(r-1.0),m=smoothstep(.26,.0,d+.16*(1.-n)-.05)*(.35+n);float c=cell(p*3.4);m+=smoothstep(.07,.0,c)*smoothstep(1.02,.5,r)*.45*(.6+.4*sin(T*1.6+r*7.));return m*mix(vec3(1.,.20,.04),vec3(1.,.72,.24),smoothstep(.35,1.05,m));`,
 `float n=n1(a*P*3.2+T*.5)*.55+n1(a*P*8.-T*1.1)*.45,t=.18+.95*n*n+.10*sin(a*40.+T*3.);float m=smoothstep(t,t*.25,y);return m*.62*mix(vec3(1.,.62,.18),vec3(.95,.16,.04),clamp(y/t,0.,1.));`,
 `float r=length(p*vec2(.95,.85)),g=pow(max(0.,1.-r),1.6);float s=n2(vec2(p.x*4.,p.y*1.8-T*.55))*.6+n2(vec2(p.x*9.,p.y*3.6-T*1.1))*.4;float m=g*(.14+.62*smoothstep(.42,.85,s));return m*mix(vec3(.95,.14,.05),vec3(1.,.58,.18),s);`],
/* the ground cracked and mended with gold; behind him one brush circle that never closes */
wraith:[`float c=cell(p*2.6+2.),R=fade(r);float m=(smoothstep(.030,.012,c)+.35*exp(-c*c*260.))*R*(.55+.45*smoothstep(.25,.8,r));m*=.65+.35*sin(r*5.-T*1.2);vec3 o=m*vec3(1.,.74,.28);o+=exp(-pow((r-1.02)*4.,2.))*.28*(.4+.8*n2(p*3.+T*.15))*vec3(.40,.88,.82);return o;`,
 `float n=n2(vec2(a*P*3.+T*.12,y*2.-T*.20));return smoothstep(.95,.0,y+.35*(1.-n))*.34*(.4+n)*vec3(.42,.90,.84);`,
 `p.y-=.30;float r=length(p*vec2(.82,1.)),a=mod(atan(p.x,p.y)+P-1.25+.0,P),u=a/P;float w=.012+.050*sin(min(1.,u*1.1)*3.1416),m=smoothstep(w+.012,w-.012,abs(r-.74-.02*sin(a*2.)))*(.55+.45*n2(vec2(a*2.,r*46.)))*step(.13,u);vec3 o=m*.52*vec3(.80,.96,.92);o+=ln(r-.74,.005)*step(u,.13)*vec3(1.,.74,.28)*.9;o+=pow(max(0.,1.-r),2.)*.20*vec3(.35,.82,.78);return o;`]};
const HUE={snooze:['ember','#ffe6a0','#ff7f8a',[0,.30,0]],drake:['ember','#ffd070','#e02c08',[0,.45,0]],wraith:['stardust','#fff0b0','#f0a828',[0,.10,0]]};
export const HAS=b=>!!LOOK[b];
export function setAura(b){const L=LOOK[b],[ty,c1,c2,dir]=HUE[b],pos=[],q=[],pt=[],put=(p,u,k)=>{pos.push(...p);q.push(...u);pt.push(k);},quad=(a,b,c,d)=>[a,b,c,a,c,d].forEach(x=>put(...x));
  const S=1.35,Q=(x,z)=>[[x*S,.02,z*S],[x*S,z*S],0];quad(Q(-1,-1),Q(-1,1),Q(1,1),Q(1,-1));
  const N=18,H=.95,R=1.0,C=(i,y)=>{const a=i/N*Math.PI*2;return [[Math.cos(a)*R*(1+y*.05),.02+y*H,Math.sin(a)*R*(1+y*.05)],[i/N,y],1];};for(let i=0;i<N;i++)quad(C(i,0),C(i+1,0),C(i+1,1),C(i,1));
  const B=(x,y)=>[[0,1.7,0],[x,y],2];quad(B(-1,-1),B(1,-1),B(1,1),B(-1,1));
  const g=new THREE.BufferGeometry(),A=(k,v,s)=>g.setAttribute(k,new THREE.Float32BufferAttribute(v,s));A('position',pos,3);A('q',q,2);A('part',pt,1);
  const FS=LIB+`vec3 G(vec2 p,float r,float a){${L[0]}}vec3 W(float a,float y){${L[1]}}vec3 B(vec2 p){${L[2]}}
void main(){vec3 c;if(k<.5){float r=length(v);c=G(v,r,atan(v.y,v.x))*smoothstep(1.35,1.24,r)*.80;}else if(k<1.5)c=W(v.x,clamp(v.y,0.,1.))*smoothstep(0.,.02,v.y+.02)*smoothstep(1.,.9,v.y);else c=B(v)*smoothstep(1.,.86,max(abs(v.x),abs(v.y)));
  c=min(max(c,0.)*f,vec3(1.));float m=max(c.r,max(c.g,c.b));if(m<.004)discard;gl_FragColor=vec4(c,m*.90);}`;
  const u={T:{value:3}},m=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});
  g.addEventListener('dispose',()=>m.dispose());const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=-1;o.userData={live:true,k:'fx',fx:'aura',set:b};
  const calm=still(),d=fx(ty,{at:[0,.7,0],size:[2.3,1.2,2.0],n:9,color:c1,color2:c2,dir,scale:.8,seed:5});
  return {add:{root:[o,d.o]},tick(t){u.T.value=calm?3:t+3;d.tick(t);}};}
