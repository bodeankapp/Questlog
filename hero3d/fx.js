/* Particles that come off the gear. fx(type,{...}) -> {o,tick}: hang o on a joint (or in any live group) and call tick(t).
     type   ember spark mote petal feather frost bolt bubble stardust smoke sunray shard
     color, color2   at birth and at the end of life          n   how many (a hero in full mythics: 160 in total)
     at, size:[w,h,d]   middle and size of the box where they are born, in the joint's space          pts:[[x,y,z],..]   or: born at these points (blade edge, cape hem); size is then the spread around a point
     speed   1 = normal, how fast everything goes          scale   1 = normal, size of one particle          seed
     dir:[x,y,z]   extra drift in units per second, in the hero's space (x his left, y up, z front)          out   drift away from `at`          r   mote/shard: radius of the orbit (default from size)
     life   seconds          alpha   0..1
   One draw call per effect, two triangles per particle, everything moves in the vertex shader. Particles rise and fall along the real up, whatever way the joint is turned.
   All effects share one material and one clock; everything is blended premultiplied, so it is safe on the transparent canvas and in snapshots. */
import {THREE,rng} from './kit.js';
const SH={dot:0,petal:1,flake:2,mist:3,bolt:4,bubble:5,star:6,smoke:7,ray:8,shard:9,ember:10,feather:11};
/* life, part of the time visible (duty), size at birth -> end, drift [x,y,z] with spread, curl [width, turns], wind, spin, twinkle, solid (0 = pure light), alpha */
const P={
 ember:{c:'#ffc45a',d:'#e02c08',n:14,sz:[.17,.7,.22],sh:['ember'],life:2.1,s:[.082,.022],v:[0,.52,0],j:[.10,.22,.10],curl:[.10,1.5],wind:.10,spin:2.2,tw:.35,solid:.30,a:1},
 spark:{c:'#fff6d2',d:'#ff9a2e',n:8,sz:[.2,.2,.2],sh:['star','dot'],life:.6,duty:.42,s:[.15,.03],v:[0,.12,0],j:[.62,.62,.62],fall:-.9,curl:[0,0],wind:0,spin:3,tw:0,solid:.15,a:1},
 mote:{c:'#ffe9a8',d:'#ffbf4a',n:10,sz:[.9,.9,.7],sh:['dot','dot','star'],life:5,s:[.064,.064],v:[0,0,0],j:[0,0,0],orbit:.42,curl:[.05,1],wind:0,spin:.6,tw:.5,solid:.12,a:.95},
 petal:{c:'#f7b7c8',d:'#d9718f',n:9,sz:[.5,.2,.3],sh:['petal'],life:4.2,s:[.105,.085],v:[0,-.36,0],j:[.10,.10,.10],curl:[.13,1.3],wind:.16,spin:2.4,tw:0,solid:1,a:1},
 feather:{c:'#fff7e6',d:'#e2cfa4',n:6,sz:[.5,.3,.2],sh:['feather'],life:5,s:[.19,.165],v:[0,-.27,0],j:[.08,.06,.08],curl:[.19,1.1],wind:.12,spin:1.0,tw:0,solid:1,a:1},
 frost:{c:'#e4fbff',d:'#7cc6ef',n:14,sz:[.4,.2,.3],sh:['flake','flake','mist'],life:3,s:[.100,.066],v:[0,-.26,0],j:[.10,.10,.10],curl:[.07,1],wind:.12,spin:.9,tw:.25,solid:.35,a:.95},
 bolt:{c:'#f2f7ff',d:'#5aa2ff',n:5,sz:[.3,.5,.2],sh:['bolt'],life:.20,duty:.17,s:[.36,.30],v:[0,0,0],j:[0,0,0],curl:[0,0],wind:0,spin:0,tw:.6,solid:.25,a:1},
 bubble:{c:'#c8fbff',d:'#58c4d8',n:9,sz:[.4,.3,.3],sh:['bubble'],life:3.4,s:[.045,.105],v:[0,.34,0],j:[.06,.12,.06],curl:[.07,2.2],wind:.06,spin:0,tw:0,solid:.40,a:.95},
 stardust:{c:'#ffffff',d:'#8f7bff',n:16,sz:[.4,.4,.3],sh:['star','dot','dot'],life:2.8,s:[.105,.03],v:[0,-.12,0],j:[.10,.10,.10],curl:[.08,1],wind:.13,spin:.8,tw:.7,solid:.12,a:1},
 smoke:{c:'#5b4d66',d:'#1d1826',n:7,sz:[.2,.1,.2],sh:['smoke'],life:2.8,s:[.11,.34],v:[0,.34,0],j:[.06,.08,.06],curl:[.08,1],wind:.14,spin:.5,tw:0,solid:.9,a:.42},
 sunray:{c:'#fff0b8',d:'#ffb13a',n:7,sz:[.02,.02,.02],sh:['ray'],life:6,s:[1.5,1.7],v:[0,0,0],j:[0,0,0],curl:[0,0],wind:0,spin:.10,tw:.4,solid:0,a:.5},
 shard:{c:'#c9f2ff',d:'#5a8fe0',n:6,sz:[1,.5,.8],sh:['shard'],life:6,s:[.125,.125],v:[0,0,0],j:[0,0,0],orbit:.55,curl:[.05,1],wind:0,spin:1.3,tw:0,solid:1,a:1}};
const U={T:{value:0},root:{value:new THREE.Matrix3()}};
const VS=`uniform float T;uniform mat3 root;attribute vec3 aP,aJ,aV,aC,aD;attribute vec4 aM,aW,aS,aK;
varying vec2 q;varying vec3 col;varying vec4 k;varying float sd;
float h(float n){return fract(sin(n*12.9898+aM.z*78.233)*43758.5453);}
void main(){q=position.xy;float x=T/aM.x*aW.z+aM.y,c=mod(floor(x),997.),u=fract(x)/aW.z,live=step(u,1.),w=aM.z*6.2832;
  vec3 st=aP+(vec3(h(c),h(c+1.7),h(c+3.1))-.5)*aJ,d=vec3(0.);
  float s=mix(aS.x,aS.y,u),al=smoothstep(0.,.12,u)*(1.-smoothstep(.55,1.,u)),rot=w*3.+T*aS.z*(h(5.)>.5?1.:-1.),flip=1.;
  if(aM.w!=0.){float a=aM.w*T;st=vec3(st.x*cos(a)+st.z*sin(a),st.y+aW.x*sin(T*1.1+w),st.z*cos(a)-st.x*sin(a));al=1.;}
  else{float g=u*aM.x;d=aV*g;d.y+=.5*aS.w*g*g;d+=vec3(sin(u*aW.y*6.2832+w)-sin(w),.35*sin(u*aW.y*9.+w*2.)-.35*sin(w*2.),cos(u*aW.y*6.2832+w)-cos(w))*aW.x*(.35+.65*u);
    d+=vec3(.60,.05,-.40)*aW.w*g*u*(.8+.35*sin(T*.6)+.2*sin(T*1.7+w));}
  if(aK.x>3.5&&aK.x<4.5){rot=h(c+7.)*6.2832;al=1.-u*u;}
  if(aK.x>7.5&&aK.x<8.5){rot=aM.y*6.2832+T*aS.z;al=.55+.45*sin(T*.9+w*2.);s*=.8+.2*sin(T*.7+w);}
  al*=1.-aK.w*(.5+.5*sin(T*(5.+4.*h(9.))+w*4.));
  if(aK.x>.5&&aK.x<1.5||aK.x>10.5)flip=cos(T*aS.z*.9+w*2.);
  if(aK.x>10.5)rot=sin(T*1.1+w)*.9+.4;
  if(aK.x>8.5&&aK.x<9.5)rot=.30*sin(T*.7+w)+.22*sin(w*5.);
  vec4 p=viewMatrix*(modelMatrix*vec4(st,1.)+vec4(root*d,0.));p.xyz*=1.-.10/max(1.,-p.z);/* a hand's breadth towards the camera: not lost inside the plate they come from */float cr=cos(rot),sr=sin(rot);vec2 e=q*s*live;
  if(aK.x>.5&&aK.x<1.5||aK.x>10.5)e.x*=.45+.55*abs(flip);
  if(aK.x>7.5&&aK.x<8.5)e=vec2(q.x*.13,q.y+.98)*s*.5;
  p.xy+=vec2(e.x*cr-e.y*sr,e.x*sr+e.y*cr);gl_Position=projectionMatrix*p;
  col=mix(aC,aD,smoothstep(.05,.95,aM.w!=0.?.5+.5*sin(T*.8+w):u));k=vec4(aK.x,aK.y,aK.z*al*live,flip);sd=aM.z*31.+c*7.;if(aK.x>8.5&&aK.x<9.5)k.w=T*aS.z+w;}`;
const FS=`varying vec2 q;varying vec3 col;varying vec4 k;varying float sd;
float hs(float n){return fract(sin(n*91.17)*4375.85);}
float edge(float d){float w=fwidth(d);return smoothstep(-w,w,d);}
void main(){float a=0.,b=1.,r=length(q);vec3 c=col;float s=k.x;vec2 p=abs(q);float solid=k.y;
  if(s<.5){a=exp(-r*r*5.)*.75+smoothstep(.42,.16,r);a*=smoothstep(1.,.7,r);b=1.+smoothstep(.4,0.,r)*.6;}
  else if(s<1.5){float w=.62*sqrt(max(0.,1.-q.y*q.y))*(.72-.36*q.y);a=edge(w-p.x);b=(q.x*k.w>0.?1.10:.82)*(.92+.16*q.y)+(p.x<.06?.10:0.);}
  else if(s<2.5){float an=atan(q.y,q.x),t=1.0472,m=abs(mod(an+t*.5,t)-t*.5),x=r*cos(m),y=r*sin(m);a=max(edge(.075-y)*step(x,.92),edge(.05-abs(y-(x-.52)*.9))*step(.5,x)*step(x,.80));a=max(a,edge(.24-x));a=max(a,exp(-r*r*5.)*.35*smoothstep(1.,.7,r));b=1.1;}
  else if(s<3.5){a=exp(-r*r*3.2)*.30*smoothstep(1.,.6,r);solid*=.35;}
  else if(s<4.5){float y=(q.y*.5+.5)*6.,i=floor(y),f=y-i,x0=(hs(i+sd)-.5)*.62*step(.5,i),x1=(hs(i+1.+sd)-.5)*.62*step(i,4.5),d=abs(q.x-mix(x0,x1,f)),tp=1.-.65*abs(q.y);
    a=smoothstep(.085*tp,.035*tp,d)+exp(-d*d*42.)*.42*tp;a*=smoothstep(1.,.86,p.y)*smoothstep(1.,.7,p.x);c=mix(col*vec3(.55,.75,1.15),vec3(1.),smoothstep(.075,.02,d)*.85);}
  else if(s<5.5){float g=smoothstep(.62,.88,r)*edge(.93-r);a=g*.95+.13*edge(.93-r);float hl=smoothstep(.24,.15,length(q-vec2(-.36,.42)));a=max(a,hl);b=1.+hl*.8+.25*q.y;}
  else if(s<6.5){float g=.07/(p.x*p.y*9.+.07)*smoothstep(1.,.15,p.x+p.y);a=g+exp(-r*r*9.)*.5;b=1.+smoothstep(.35,0.,r)*.8;}
  else if(s<7.5){float an=atan(q.y,q.x),n=.80+.12*sin(an*3.+sd)+.07*sin(an*5.+sd*2.);a=smoothstep(n,n*.35,r);b=.85+.3*(q.y*.5+.5);}
  else if(s<8.5){float y=q.y*.5+.5;a=smoothstep(1.,.0,p.x/(.25+.75*y))*(1.-y)*(1.-y)*smoothstep(0.,.06,y);}
  else if(s<9.5){float d=1.-p.x*2.1-p.y*.98;a=edge(d);float t=sin(k.w),m=q.x+t*.30*(1.-p.y);b=(m>0.?.70+.35*abs(t):1.22-.25*abs(t))*(q.y>.05*t?1.12:.80);b+=smoothstep(.93,1.,abs(cos(k.w*.5)))*.5;b+=(1.-smoothstep(0.,.16,d))*.25;}
  else if(s<10.5){float d=1.-p.x*1.55-p.y;a=edge(d-.38)+smoothstep(0.,.7,d)*.42;a=max(a,exp(-r*r*5.)*.32*smoothstep(1.,.7,r));b=.95+.75*smoothstep(.45,.85,d)+(q.x>0.?.12:-.08);}
  else{float bend=.16*q.y*q.y-.08,x=q.x-bend,w=.36*pow(max(0.,1.-q.y*q.y),.55)*(.85+.25*q.y);float nt=step(.80,fract(q.y*2.1+abs(x)*1.4+.3))*step(.45,abs(x)/max(w,.01));a=edge(w-abs(x))*(1.-nt);a=max(a,edge(.035-abs(x))*step(-.98,q.y)*step(q.y,.9));b=(x*k.w>0.?1.06:.86)-(abs(x)<.04?.18:0.);}
  a=min(a,1.)*k.z;if(a<.004)discard;c*=b;c=min(c*a,vec3(1.));/* light counts as cover too: a page that clips colour to alpha still shows it, and it keeps its colour on a pale picture */gl_FragColor=vec4(c,max(a*solid,max(c.r,max(c.g,c.b))*.92));}`;
let M=null;
const material=()=>M||(M=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor}));
export function dropFx(){if(M)M.dispose();M=null;}
let calm=null;export const still=()=>{if(calm===null)try{calm=window.matchMedia('(prefers-reduced-motion: reduce)');}catch(e){calm={matches:false};}return !!calm.matches;};
export const TYPES=Object.keys(P);
/* before every pass: which way the hero stands (turntable, mirror image in wet ground) */
function aim(){let r=this;while(r.parent&&!r.parent.isScene)r=r.parent;U.root.value.setFromMatrix4(r.matrixWorld);this.material.uniformsNeedUpdate=true;}
export function fx(type,o={}){const D=P[type]||P.mote,q=rng((o.seed||1)*7919+type.length*131),calmly=still(),sp=o.speed||1,sc=o.scale||1,at=o.at||[0,0,0],pts=o.pts,size=o.size||(pts?[.03,.03,.03]:D.sz),n=Math.max(1,calmly?Math.ceil((o.n||D.n)/3):(o.n||D.n)),
    A={aP:3,aJ:3,aV:3,aC:3,aD:3,aM:4,aW:4,aS:4,aK:4},B={},rgb=h=>{const c=new THREE.Color(h);c.convertLinearToSRGB();return [c.r,c.g,c.b];},c1=rgb(o.color||D.c),c2=rgb(o.color2||(o.color?o.color:D.d)),S=(b,v)=>b+(q()-.5)*2*v,orbit=D.orbit;
  Object.keys(A).forEach(k=>{B[k]=new Float32Array(n*A[k]);});const put=(k,i,v)=>B[k].set(v,i*A[k]);
  for(let i=0;i<n;i++){const e=(i+.5)/n,life=(o.life||D.life)*(.8+q()*.45)/sp,sz=(.72+q()*.62)*sc,sh=SH[D.sh[i%D.sh.length]],f=.90+q()*.2;let p,j;
    if(pts){const a=pts[Math.min(pts.length-1,Math.floor((pts.length>n?e*pts.length:i%pts.length)))];p=[a[0]+at[0],a[1]+at[1],a[2]+at[2]];j=size;}
    else if(orbit){const a=e*Math.PI*2+q()*.5,R=o.r?1+(q()-.5)*.2:.78+q()*.22;p=[at[0]+Math.cos(a)*(o.r||size[0]/2)*R,at[1]+(q()-.5)*size[1],at[2]+Math.sin(a)*(o.r||size[2]/2)*R];j=[0,0,0];}
    else{p=at.map((a,x)=>a+(((e*[1,3.236,5.09][x]+q()*.3)%1)-.5)*size[x]*.7);j=size.map(a=>a*.3);}
    const off=p.map((a,x)=>a-at[x]),l=Math.hypot(...off)||1,out=o.out||0,dir=o.dir||[0,0,0];
    put('aP',i,p);put('aJ',i,j);put('aV',i,[0,1,2].map(x=>(S(D.v[x],D.j[x])+dir[x]+off[x]/l*out)*sp));put('aC',i,c1.map(v=>v*f));put('aD',i,c2.map(v=>v*f));
    put('aM',i,[life,(e+q()*.35)%1,q(),orbit?orbit*sp*(.85+q()*.3):0]);put('aW',i,[D.curl[0],D.curl[1],D.duty||1,(o.wind===undefined?1:o.wind)*D.wind]);
    put('aS',i,[D.s[0]*sz,D.s[1]*sz,D.spin*sp*(.7+q()*.6),D.fall||0]);put('aK',i,[sh,D.solid,(o.alpha===undefined?1:o.alpha)*D.a,D.tw]);}
  const g=new THREE.InstancedBufferGeometry();g.instanceCount=n;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));Object.keys(A).forEach(k=>g.setAttribute(k,new THREE.InstancedBufferAttribute(B[k],A[k])));
  const m=new THREE.Mesh(g,material());m.frustumCulled=false;m.renderOrder=6;m.userData={live:true,fx:type,n,k:'fx'};m.onBeforeRender=aim;m.raycast=()=>{};
  return {o:m,tick(t){U.T.value=calmly?40.3:t+40;}};}
