/* All six pieces of one set: the ground and the air behind the hero join in. setAura(boss) -> {add,tick}. One draw call for the light, one for the particles; light only, faint in front of the hero.
   Per set three little shaders: G(p,r,a) light on the ground (r 1 = just outside the boots), W(a 0..1,y 0..1) the wall of light that rises from the ring, B(p) the air behind him (p.y .45 = his head). */
import {THREE} from '../kit.js';
import {fx,still} from '../fx.js';
const VS=`attribute vec2 q;attribute float part;uniform float T;varying vec2 v;varying float k,f;
void main(){v=q;k=part;f=1.;vec4 p;if(part<1.5||part>2.5){p=modelViewMatrix*vec4(position,1.);if(part>.5){vec3 n=normalize(normalMatrix*vec3(position.x,0.,position.z));f=n.z>0.?.22:1.;f*=.35+.65*(1.-abs(n.z))+.3*step(n.z,0.);if(part>2.5)f=smoothstep(.0,.62,abs(n.z))*(n.z>0.?.62:.9);}}
  else{p=viewMatrix*(modelMatrix*vec4(0.,1.75,0.,1.));p.z-=1.25;p.xy+=q*vec2(1.75,2.15);}gl_Position=projectionMatrix*p;}`;
const LIB=`uniform float T;varying vec2 v;varying float k,f;const float P=6.28318;
float h(float n){return fract(sin(n*41.3)*4731.7);}float n1(float x){float i=floor(x),u=fract(x);u=u*u*(3.-2.*u);return mix(h(i),h(i+1.),u);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h2(i),h2(i+vec2(1,0)),u.x),mix(h2(i+vec2(0,1)),h2(i+1.),u.x),u.y);}
float ln(float d,float w){d=abs(d);float e=fwidth(d);return smoothstep(w+e,max(0.,w-e*.2),d)+.30*exp(-d*d*700.);}
/* distance to the nearest crack between cells */
float cell(vec2 p){vec2 i=floor(p),c=fract(p),m=vec2(0.),o;float d=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),q=g+vec2(h2(i+g),h2(i+g+7.3))-c;float l=dot(q,q);if(l<d){d=l;m=q;}}
  d=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),q=g+vec2(h2(i+g),h2(i+g+7.3))-c;if(dot(m-q,m-q)>1e-4)d=min(d,dot(.5*(m+q),normalize(q-m)));}return d;}
float ink=0.;/* dark cover: smoke and wings, no light */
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
wraith:[`float n=n2(p*2.2+vec2(T*.10,-T*.06))*.6+n2(p*5.-vec2(T*.12,T*.05))*.4;ink=smoothstep(1.34,.5,r)*smoothstep(.30,.75,n+.18*(1.-r))*.80;vec3 o=ink*vec3(.050,.058,.125);
  for(int i=0;i<3;i++){float q=float(i)*2.0944+.5,u=fract(T*.11+float(i)*.37),b=mod(a-q-T*.10+P*4.,P)/1.5,w=.022*sin(clamp(b,0.,1.)*3.1416)*step(b,1.);float d=abs(r-1.08-.05*float(i)+b*.10);o+=(smoothstep(w,w*.3,d)*step(.002,w)+.18*exp(-d*d*500.)*step(b,1.))*(.35+.65*sin(u*3.1416))*vec3(1.,.74,.28);}
  o+=exp(-pow((r-1.)*3.6,2.))*(.25+.9*n)*.22*vec3(.18,.80,.80);return o;`,
 `float n=n2(vec2(a*P*3.+T*.14,y*2.2-T*.28))*.65+n2(vec2(a*P*7.-T*.1,y*4.-T*.5))*.35;ink=smoothstep(.92,.05,y+.45*(1.-n))*smoothstep(.30,.70,n)*.58;return ink*vec3(.060,.075,.15)+smoothstep(.8,.0,y+.5*(1.-n))*.13*vec3(.22,.80,.80);`,
 `/* a moon that broke and was mended, ink drifting over it, three ravens */vec2 m=p*vec2(.82,1.)-vec2(-.02,.36);float r=length(m),D=smoothstep(.605,.590,r),s=n2(m*3.2+4.)*.6+n2(m*8.)*.4;float cl=n2(vec2(p.x*1.7+T*.05,p.y*4.2))*.65+n2(vec2(p.x*4.-T*.07,p.y*9.))*.35;float ve=smoothstep(.50,.72,cl+.22*smoothstep(.35,-.45,p.y-.36));
  vec3 o=D*(.34+.20*s+.10*smoothstep(.2,.6,r))*(1.-.72*ve)*vec3(.62,.90,.94);o+=exp(-max(r-.60,0.)*7.)*(1.-D)*.20*(1.-.6*ve)*vec3(.25,.72,.80);
  float c1=9.,c2=9.;{float g=m.y*4.6+.3,z=abs(fract(g)-.5)*2.-.5,g2=m.y*2.1,z2=abs(fract(g2)-.5)*2.-.5;c1=abs(m.x-.20-.10*z-.10*z2);}float k1=smoothstep(.009,.003,c1)*(.35+.65*smoothstep(.6,.1,r))+.22*exp(-c1*c1*2600.);o+=D*k1*(1.-.5*ve)*vec3(1.,.76,.36)*.50;
  ink=ve*smoothstep(.66,.52,r)*.40;o+=ink*vec3(.055,.065,.14);
  for(int i=0;i<4;i++){float f=float(i),u=fract(T*(.030+.006*f)+f*.27);vec2 b=p-vec2(mix(-1.05,1.05,u)*(mod(f,2.)*2.-1.),.52+.13*f+.06*sin(u*9.+f));b*=12.-1.4*f;b.x*=mod(f,2.)*2.-1.;float fl=.42+.40*sin(T*(4.2+f)+f*2.),w=abs(b.x),h=(.40-abs(w-.40))*(1.5*fl-.15)-max(w-.40,0.)*.35;float bd=smoothstep(.05,-.02,b.y-h)*smoothstep(-.05,.02,b.y-h+.34*(1.-w)*(.45+.9*w)-.05*abs(fract(w*4.)-.5))*step(w,1.)+smoothstep(.20,.12,length(b*vec2(.50,1.45)-vec2(.10,-.10)));bd=clamp(bd,0.,1.)*smoothstep(0.,.12,u)*smoothstep(1.,.88,u);o=mix(o,vec3(.022,.025,.060),bd*.94);ink=max(ink,bd*.90);}
  return o;`],
/* three serpents of light swim after each other in one ring; the air opens like an iris */
hydra:[`float m=0.;vec3 o=vec3(0.);for(int i=0;i<3;i++){float q=float(i)*2.0944,w=mod(a-T*.42-q,P)/P,R=1.0+.055*sin(a*9.+T*1.4+q)*(1.-w*.4),th=.060*pow(1.-w,.75)*step(w,.80)+.0;float d=abs(r-R),k=smoothstep(th,th*.55,d)*step(.002,th)*smoothstep(.80,.60,w);k*=.62+.38*step(.5,fract(a*26.));o+=k*mix(vec3(.62,1.,.88),vec3(.05,.62,.58),w*1.2);}o+=ln(r-.84,.004)*.45*vec3(.88,.70,.30)+exp(-pow((r-1.)*4.,2.))*.14*vec3(.12,.80,.70);return o;`,
 `float s=n1(a*P*3.+T*.15);return pow(1.-y,2.6)*.34*(.4+s)*vec3(.14,.86,.76);`,
 `p.y-=.34;float r=length(p*vec2(.86,1.)),a=atan(p.y,p.x);float f1=n1(a*16.+3.)*.6+n1(a*37.)*.4,m=smoothstep(.34,.46,r)*smoothstep(.78,.56,r)*(.25+.75*f1)*.34;m+=ln(r-.78+.02*f1,.006)*.42;vec3 o=m*mix(vec3(.75,1.,.90),vec3(.08,.66,.62),smoothstep(.4,.9,r));o+=ln(r-.40,.004)*.4*vec3(.95,.78,.36)+pow(max(0.,1.-r),2.)*.18*vec3(.1,.8,.7);return o*(.88+.12*sin(T*.8));`],
/* paving stones with crystal light in the joints; behind him a tall door stands open */
golem:[`vec2 q=vec2(r*4.2,a/P*max(4.,floor(r*4.2)*5.+4.));vec2 g=abs(fract(vec2(q.x,q.y+floor(q.x)*.37))-.5);float e=min((.5-g.x)/4.2,(.5-g.y)*P*r/max(4.,floor(q.x)*5.+4.));float R=smoothstep(1.24,1.0,r)*smoothstep(.25,.6,r),t=h2(vec2(floor(q.x),floor(q.y+floor(q.x)*.37)));float m=smoothstep(.020,.006,e)*R+.25*exp(-e*e*900.)*R;m*=.55+.45*sin(T*.9+t*P);return m*vec3(.30,.90,.80)+R*step(.80,t)*.16*(.6+.4*sin(T*1.1+t*40.))*vec3(.4,1.,.9)+exp(-r*r*2.4)*.34*vec3(1.,.68,.28);`,
 `float i=floor(a*22.),x=abs(fract(a*22.)-.5)*2.,H=.16+.42*h(i+3.);float m=step(x,1.-y/H)*step(y,H);m*=(.35+.65*step(0.,fract(a*22.)-.5))*(1.-y/H*.4);return m*.34*mix(vec3(.10,.55,.55),vec3(.70,1.,.92),y/H);`,
 `p.y-=.02;p.x*=1.02;float w=.60,t=.42,d=p.y>t?length(vec2(p.x,(p.y-t)*1.15))-w:abs(p.x)-w;float m=smoothstep(.0,-.02,d)*.26*smoothstep(-1.,.2,p.y+.35)*(.75+.25*n2(vec2(p.x*7.,T*.12)))+ln(d,.012)*.55+ln(d-.085,.005)*.35;float a=atan(p.x,p.y-.3);m+=exp(-max(d,0.)*5.)*.14+smoothstep(.0,.02,d)*exp(-max(d,0.)*3.2)*.22*smoothstep(.5,.9,n1(a*9.+T*.05));return m*mix(vec3(1.,.82,.44),vec3(1.,.50,.18),smoothstep(-.4,.6,d+.3));`],
/* a rose window of petals on the ground, great soft petals behind him */
critic:[`float s=T*.05,o1=abs(cos((a+s)*4.)),o2=abs(cos((a-s)*6.+.4));float A=.62+.46*pow(o1,.6),B=.44+.36*pow(o2,.7);float m=ln(r-A,.009)+ln(r-B,.006)*.7+smoothstep(A,A-.45,r)*smoothstep(.35,.9,r)*.20+ln(r-.30,.004)*.5;float hz=smoothstep(.045,.02,length(vec2(fract((a+s)/P*8.)-.5,(r-1.14)*1.1)));return m*mix(vec3(1.,.78,.62),vec3(1.,.40,.50),smoothstep(.4,1.1,r))+hz*vec3(1.,.80,.42);`,
 `float s=.5+.5*n1(a*P*3.+T*.2);return pow(1.-y,2.4)*.32*s*vec3(1.,.52,.58);`,
 `p.y-=.30;float r=length(p*vec2(.86,1.)),a=atan(p.x,p.y)+T*.02;float A=.56+.26*pow(abs(cos(a*4.)),.55),B=.42+.22*pow(abs(sin(a*4.)),.55);float m=smoothstep(A,A-.02,r)*(.03+.17*smoothstep(.40,A,r))+ln(r-A,.004)*.42;m=max(m,smoothstep(B,B-.02,r)*(.04+.16*smoothstep(.25,B,r))+ln(r-B,.003)*.3);m+=pow(max(0.,1.-r),2.)*.14;return m*mix(vec3(1.,.86,.76),vec3(.98,.46,.54),smoothstep(.3,.95,r));`],
/* the last heat between cooled plates, and round it a green ring where things grow again */
behemoth:[`float c=cell(p*3.0+5.),R=smoothstep(1.0,.45,r),n=n2(p*2.4+vec2(T*.10,0.));float m=smoothstep(.055,.012,c)*R*(.35+.9*n);vec3 o=m*mix(vec3(1.,.22,.04),vec3(1.,.74,.26),m);float g=abs(fract(a/P*26.+.12*sin(a*7.))-.5)*2.,L=.09+.11*h(floor(a/P*26.+.12*sin(a*7.)));float x=(r-1.0)/L;o+=step(0.,x)*smoothstep(.0,.25,(1.-x)-g*.9)*.62*mix(vec3(.36,.62,.14),vec3(.86,1.,.42),x);o+=ln(r-.99,.010)*.7*vec3(.62,.86,.28);vec2 f=vec2(fract(a/P*8.+.2)-.5,(r-1.07)*1.15);float fr=length(f)*(1.+.35*cos(atan(f.y,f.x)*5.));o+=smoothstep(.050,.036,fr)*vec3(1.,.95,.84);return o;`,
 `float n=n2(vec2(a*P*3.,y*3.-T*.30));return smoothstep(.75,.0,y+.35*(1.-n))*.34*mix(vec3(1.,.46,.14),vec3(.60,.82,.26),smoothstep(.05,.45,y));`,
 `float r=length(p*vec2(.92,.88)-vec2(0.,-.05)),n=n2(vec2(p.x*2.4+3.,p.y*1.6-T*.12))*.6+n2(vec2(p.x*5.,p.y*3.4-T*.22))*.4;float m=pow(max(0.,1.-r),1.5)*(.16+.44*smoothstep(.4,.8,n));vec3 o=m*mix(vec3(1.,.42,.12),vec3(.66,.86,.30),smoothstep(-.45,.55,p.y));vec2 q=p*vec2(5.,5.)+vec2(sin(T*.3+p.y*3.)*.3,T*.10);vec2 i=floor(q),u=fract(q)-.5-(vec2(h2(i),h2(i+3.1))-.5)*.6;o+=smoothstep(.075,.0,length(u))*step(.62,h2(i+9.))*(.5+.5*sin(T*1.4+h2(i)*30.))*vec3(.86,1.,.48)*smoothstep(1.,.5,r)*.9;return o;`],
/* light on the sea floor, rings that run outwards, and the sun from far above */
sunk:[`vec2 q=p*2.7;float c1=cell(q+vec2(T*.13,T*.07)),c2=cell(q*1.35+vec2(-T*.10,T*.12)+9.);float m=(exp(-c1*13.)*.62+exp(-c2*15.)*.42)*smoothstep(1.30,.75,r);float w=fract(r*1.4-T*.16);m+=smoothstep(.10,.0,abs(w-.5))*smoothstep(1.3,1.0,r)*smoothstep(.2,.7,r)*.26;return m*mix(vec3(.72,1.,1.),vec3(.12,.66,.88),smoothstep(.2,1.1,r))+ln(r-1.05+.018*sin(a*11.+T*1.2),.012)*.75*vec3(.55,.95,1.);`,
 `float t=.30+.10*sin(a*P*4.+T*.8)+.05*sin(a*P*9.-T*1.3);float m=smoothstep(t,t-.30,y)*.12+smoothstep(.030,.0,abs(y-t))*.55;return m*mix(vec3(.20,.70,.92),vec3(.88,1.,1.),smoothstep(t-.08,t,y));`,
 `float x=p.x/(1.35-p.y*.55),s=n1(x*7.+T*.10)*.6+n1(x*17.-T*.14)*.4;float m=smoothstep(.40,.90,s)*smoothstep(-1.,.9,p.y)*.50*smoothstep(1.,.35,abs(p.x));m+=pow(max(0.,1.-length(p-vec2(0.,.25))),2.)*.20;return m*mix(vec3(.10,.55,.80),vec3(.74,1.,1.),smoothstep(-.3,1.,p.y));`],
/* five stars, one from every age, joined into one sign; the sky behind him moves */
oldself:[`vec3 K[5];K[0]=vec3(.87,.90,.92);K[1]=vec3(.56,1.,.42);K[2]=vec3(.31,.77,1.);K[3]=vec3(.75,.42,1.);K[4]=vec3(1.,.84,.35);float s=T*.10;vec3 o=(ln(r-1.04,.009)*.8+ln(r-.95,.004)*.5)*vec3(.62,.86,1.);vec2 v0[5];for(int i=0;i<5;i++){float b=float(i)*1.2566+s;v0[i]=vec2(cos(b),sin(b))*.995;}
  for(int i=0;i<5;i++){int j=i+2>4?i-3:i+2;vec2 A=v0[i],d=v0[j]-A,q=p-A;float u=clamp(dot(q,d)/dot(d,d),0.,1.),l=length(q-d*u);o+=(smoothstep(.013,.004,l)*.75+.16*exp(-l*l*500.))*mix(K[i],K[j],u);vec2 e=abs(q);float st=.012/(e.x*e.y*14.+.012)*smoothstep(.20,.02,e.x+e.y);o+=st*K[i]+exp(-dot(q,q)*300.)*vec3(1.);}
  float w=a/P*5.-s/P*5.;int i=int(mod(floor(w+.5),5.));o+=smoothstep(.10,.0,abs(r-1.14))*.30*K[i]*smoothstep(.5,.2,abs(fract(w+.5)-.5));return o;`,
 `float w=.45+.55*n1(a*P*2.+T*.3)*n1(a*P*5.-T*.45+7.),t=.35+.55*w;vec3 c=mix(vec3(.30,.55,1.),vec3(.66,.40,1.),.5+.5*sin(a*P+T*.2));return smoothstep(t,0.,y)*(.3+.7*smoothstep(0.,.3,y/t))*.48*(.5+.6*n1(a*P*9.+T*.7))*mix(c,vec3(.6,1.,.95),y);`,
 `p.y-=.25;float r=length(p*vec2(.88,1.)),a=atan(p.x,p.y);float n=n2(vec2(p.x*2.2+T*.06,p.y*.9))*.6+n2(vec2(p.x*5.-T*.09,p.y*1.6+4.))*.4;float m=smoothstep(.45,.85,n)*pow(max(0.,1.-r),.9)*.52;vec3 c=mix(mix(vec3(.26,.52,1.),vec3(.62,.36,1.),smoothstep(-.6,.2,p.x)),vec3(1.,.78,.40),smoothstep(.25,.9,p.x)*.7);vec3 o=m*c;o+=(ln(r-.74,.004)*.40+ln(r-.70,.002)*.25)*vec3(.70,.90,1.);float k=abs(fract(a/P*5.+.5+T*.006)-.5)*P/5.*.74;o+=(exp(-(k*k+(r-.74)*(r-.74))*700.)+.010/(k*abs(r-.74)*16.+.010)*smoothstep(.16,.0,k+abs(r-.74))*.8)*vec3(.9,.97,1.);return o;`]};
const HUE={snooze:['ember','#ffe6a0','#ff7f8a',[0,.30,0]],drake:['ember','#ffd070','#e02c08',[0,.45,0]],wraith:['petal','#3a4066','#12142a',[.10,.05,0]],hydra:['mote','#d8fff4','#22b8b0',[0,0,0]],golem:['ember','#fff2b8','#ff9430',[0,.05,0]],critic:['petal','#ffd6d0','#e27488',[0,.10,0]],behemoth:['mote','#ecffb0','#9ccc3a',[0,0,0]],sunk:['bubble','#e2fdff','#4fc6de',[0,.05,0]],oldself:['stardust','#ffffff','#8f9bff',[0,.20,0]]};
/* the colour of the surge */
const SURGE={snooze:'#ffc24a',drake:'#ff5a1c',wraith:'#58e6dc',hydra:'#3fe0a8',golem:'#58e0e6',critic:'#ff86ac',behemoth:'#b4ee4a',sunk:'#4cc8f4',oldself:'#a48cff'};
export const HAS=b=>!!LOOK[b];
export function setAura(b){const L=LOOK[b],[ty,c1,c2,dir]=HUE[b],pos=[],q=[],pt=[],put=(p,u,k)=>{pos.push(...p);q.push(...u);pt.push(k);},quad=(a,b,c,d)=>[a,b,c,a,c,d].forEach(x=>put(...x));
  const S=1.35,Q=(x,z)=>[[x*S,.02,z*S],[x*S,z*S],0];quad(Q(-1,-1),Q(-1,1),Q(1,1),Q(1,-1));
  const N=18,H=.95,R=1.0,C=(i,y)=>{const a=i/N*Math.PI*2;return [[Math.cos(a)*R*(1+y*.05),.02+y*H,Math.sin(a)*R*(1+y*.05)],[i/N,y],1];};for(let i=0;i<N;i++)quad(C(i,0),C(i+1,0),C(i+1,1),C(i,1));
  /* part 3: the surge. Every 8 seconds a ring of light climbs from his feet to over his head and the light behind him flares: only a whole set does this */
  const U=(i,y)=>{const a=i/N*Math.PI*2;return [[Math.cos(a)*(1.02+y*.06),.03+y*3.7,Math.sin(a)*(1.02+y*.06)],[i/N,y],3];};for(let i=0;i<N;i++)quad(U(i,0),U(i+1,0),U(i+1,1),U(i,1));
  const B=(x,y)=>[[0,1.7,0],[x,y],2];quad(B(-1,-1),B(1,-1),B(1,1),B(-1,1));
  const g=new THREE.BufferGeometry(),A=(k,v,s)=>g.setAttribute(k,new THREE.Float32BufferAttribute(v,s));A('position',pos,3);A('q',q,2);A('part',pt,1);
  const FS=LIB+`vec3 G(vec2 p,float r,float a){${L[0]}}vec3 W(float a,float y){${L[1]}}vec3 B(vec2 p){${L[2]}}
uniform vec3 hu;void main(){vec3 c;float st=max(0.,mod(T-3.6,8.)),su=st/1.35,fl=T<3.6?0.:smoothstep(0.,.25,su)*exp(-max(0.,su-.6)*2.2);
  if(k>2.5){if(su>1.25||T<3.6)discard;float y=v.y,e=su*1.08-.02,d=e-y,sk=.45+.75*n1(v.x*46.)*n1(v.x*17.+3.);float m=(exp(-d*d*1100.)*1.0+step(0.,d)*exp(-d*7.)*.36*sk)*smoothstep(1.25,.85,su);c=mix(hu,vec3(1.),exp(-d*d*1500.)*.7)*m;}
  else if(k<.5){float r=length(v);c=G(v,r,atan(v.y,v.x))*smoothstep(1.35,1.24,r)*.80;}else if(k<1.5)c=W(v.x,clamp(v.y,0.,1.))*smoothstep(0.,.02,v.y+.02)*smoothstep(1.,.9,v.y);else c=B(v)*smoothstep(1.,.86,max(abs(v.x),abs(v.y)));
  if(k<2.5)c*=1.+1.15*fl;c=min(max(c,0.)*f,vec3(1.));float m=max(c.r,max(c.g,c.b)),D=ink*f*(k<.5?.8*smoothstep(1.35,1.24,length(v)):1.);if(k>1.5)D*=smoothstep(1.,.86,max(abs(v.x),abs(v.y)));if(m<.004&&D<.004)discard;gl_FragColor=vec4(c,max(m*.90,D));}`;
  const u={T:{value:3},hu:{value:new THREE.Color(SURGE[b])}},m=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});
  g.addEventListener('dispose',()=>m.dispose());const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=-1;o.userData={live:true,k:'fx',fx:'aura',set:b};
  const calm=still(),d=fx(ty,{at:[0,.7,0],size:[2.3,1.2,2.0],n:9,color:c1,color2:c2,dir,scale:.8,seed:5});
  return {add:{root:[o,d.o]},tick(t){u.T.value=calm?3:t+3;d.tick(t);}};}
