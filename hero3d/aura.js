/* The bonus in looks for a strong set: four or more legendary or mythic pieces. aura(eq) -> {add,tick} or null.
   Legendary: a slow golden sun of light on the ground, a low glow rising from it and a warm shine behind him. Four or more mythics: broken star rings that turn against each other
   and an aurora that drifts through violet, teal and rose. One draw call, everything in the shader; light only, and faint in front of the hero. */
import {THREE} from './kit.js';
import {fx,still} from './fx.js';
import {setOf} from './sets/index.js';import {setAura,HAS} from './sets/aura.js';
const VS=`attribute vec2 q;attribute float part;uniform float T;varying vec2 v;varying float k,f;
void main(){v=q;k=part;f=1.;vec4 p;if(part<1.5){p=modelViewMatrix*vec4(position,1.);if(part>.5){vec3 n=normalize(normalMatrix*vec3(position.x,0.,position.z));f=n.z>0.?.28:1.;f*=.35+.65*(1.-abs(n.z))+.3*step(n.z,0.);}}
  else{p=viewMatrix*(modelMatrix*vec4(0.,1.62,0.,1.));p.z-=1.1;p.xy+=q*vec2(1.45,2.05);}gl_Position=projectionMatrix*p;}`;
const FS=`uniform float T,my;varying vec2 v;varying float k,f;const float P=6.28318;
float h(float n){return fract(sin(n*41.3)*4731.7);}float n1(float x){float i=floor(x),u=fract(x);u=u*u*(3.-2.*u);return mix(h(i),h(i+1.),u);}
float ln(float r,float c,float w){float d=abs(r-c),e=fwidth(r);return smoothstep(w+e,w-e*.2,d)+.35*exp(-d*d*900.);}
vec3 hue(float x){x=fract(x)*3.;vec3 a=vec3(.52,.32,1.),b=vec3(.16,.86,.80),c=vec3(1.,.34,.62);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,a,x-2.);}
void main(){float L=0.;vec3 c=vec3(1.,.74,.30);
  if(k<.5){float r=length(v),a=atan(v.y,v.x);if(my<.5){float s=T*.10,t=abs(fract((a+s)/P*8.)-.5)*2.,u=abs(fract((a+s)/P*16.)-.5)*2.;L=ln(r,.98,.011)+.7*ln(r,.80,.006);
      float x=(r-.99)/.24;L+=step(0.,x)*smoothstep(0.,.10,(1.-x)-(1.-t)*2.6)*(1.-x)*.85;float y=(r-.81)/.13;L+=step(0.,y)*step(y,1.)*smoothstep(.0,.12,(1.-y)-(1.-u)*1.9)*.45;L+=exp(-pow((r-.92)*4.2,2.))*.22;L*=.82+.18*sin(T*1.1);}
    else{float s=T*.16,b=(a+s)/P*5.,d=(a-s*1.4)/P*3.;L=ln(r,1.02,.012)*smoothstep(.10,.14,fract(b))+ln(r,.84,.007)*smoothstep(.22,.27,fract(d));float g=(a-s*.5)/P*18.,i=floor(g),x=fract(g)-.5,y=(r-.93)/.055,m=h(i+3.);
        L+=step(.35,m)*step(abs(y),1.)*(smoothstep(.10,.05,abs(x-y*.22*(m-.6)*4.))+smoothstep(.22,.12,abs(y-(m-.7)*2.))*step(abs(x),.24))*.9;L+=exp(-pow((r-.93)*3.8,2.))*.26*(.6+.7*n1(a*3.+T*.7));c=hue(a/P+T*.05);}}
  else if(k<1.5){float a=v.x,y=clamp(v.y,0.,1.);if(my<.5){float s=.55+.45*n1(a*P*3.5+T*.25);L=pow(clamp(1.-y,0.,1.),2.4)*.42*s;}else{float w=.45+.55*n1(a*P*2.+T*.35)*n1(a*P*5.-T*.5+7.),t=.40+.60*w;L=smoothstep(t,0.,y)*(.25+.75*smoothstep(.0,.3,y/t))*.62*(.55+.6*n1(a*P*9.+T*.8));c=hue(a+T*.05+y*.35);}
    L*=smoothstep(0.,.02,y+.02);}
  else{float r=length(v);float g=pow(max(0.,1.-r),2.);if(my<.5){float a=atan(v.y,v.x)+T*.05;L=g*(.30+.16*smoothstep(.35,.85,n1(a*3.2+20.)));}else{L=g*(.26+.30*n1(v.x*3.4+v.y*1.3+T*.30)*smoothstep(-1.,.4,v.y));c=hue(v.y*.35+v.x*.2+T*.05);}}
  L*=f*(k<.5?.72:1.);if(L<.004)discard;c=min(c*L,vec3(1.));/* the light counts as cover too: a page that clips colour to alpha still shows it, and it keeps its colour on a pale picture */gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.92);}`;
/* the boss whose whole set he wears, or '' */
export const fullSet=eq=>{const l=['weapon','helm','chest','legs','boots','trinket'].map(k=>setOf(eq&&eq[k]&&eq[k].id));return l[0]&&l.every(b=>b===l[0])?l[0]:'';};
export function aura(eq){const fs=fullSet(eq);if(fs&&HAS(fs))return setAura(fs);const L=Object.keys(eq||{}).map(k=>eq[k]).filter(Boolean),n=r=>L.filter(e=>(e.r|0)>=r).length;if(n(4)<4)return null;const my=n(5)>=4?1:0,pos=[],q=[],pt=[],put=(p,u,k)=>{pos.push(...p);q.push(...u);pt.push(k);},quad=(a,b,c,d)=>[a,b,c,a,c,d].forEach(x=>put(...x));
  const S=1.35,Q=(x,z)=>[[x*S,.02,z*S],[x*S,z*S],0];quad(Q(-1,-1),Q(-1,1),Q(1,1),Q(1,-1));
  const N=16,H=my?1.15:.62,R=.96,C=(i,y)=>{const a=i/N*Math.PI*2;return [[Math.cos(a)*R*(1+y*.06),.02+y*H,Math.sin(a)*R*(1+y*.06)],[i/N,y],1];};for(let i=0;i<N;i++)quad(C(i,0),C(i+1,0),C(i+1,1),C(i,1));
  const B=(x,y)=>[[0,1.6,0],[x,y],2];quad(B(-1,-1),B(1,-1),B(1,1),B(-1,1));
  const g=new THREE.BufferGeometry(),A=(k,v,s)=>g.setAttribute(k,new THREE.Float32BufferAttribute(v,s));A('position',pos,3);A('q',q,2);A('part',pt,1);
  const u={T:{value:3},my:{value:my}},m=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});
  g.addEventListener('dispose',()=>m.dispose());const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=-1;o.userData={live:true,k:'fx',fx:'aura'};
  const calm=still(),d=fx(my?'stardust':'mote',my?{at:[0,.55,0],size:[2,.9,1.8],n:6,color:'#ffffff',color2:'#9a7bff',dir:[0,.34,0],wind:0,scale:.75,seed:5}:{at:[0,.5,0],size:[2,.9,1.8],n:6,color:'#fff0b8',color2:'#ffb83a',seed:4});
  return {add:{root:[o,d.o]},tick(t){u.T.value=calm?3:t+3;d.tick(t);}};}
