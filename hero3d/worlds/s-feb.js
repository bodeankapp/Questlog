/* Hall of Mirrors: a rose garden at dusk. Tall cracked mirrors stand round a pond that is the only honest one. */
import {THREE,rng,loft,gem,rock,box,plate,ring,poly,mesh,group,W,metal,glow,flat,sky,stars,disc,halo,mist,cloud,ridge,peaks,terrain,boulder,bush,leaves,fern,slab,tube,lamp,spot,litter,water,motes,live,pebbles,meadow,noise,mix,smooth,free0,k,at,top} from './_kit.js';
const PET=['#e85a8a','#ff8fb0','#c43a72'],GO='#d9a648',GO2='#a8742e',M1='#8c7488',M2='#6f5c7c',M3='#a98e9c';
export const look={key:['#ffc09a',3.7,[3.6,3.9,-5.2]],fill:['#ffd6e4',2.25,[-3.4,3.2,5]],rim:['#ff8fa8',3.2,[3.0,3.2,-4.4]],rim2:['#a48cff',2.2,[-4,2.6,-3.8]],sky:'#d69ad2',ground:'#6e4c68',hemi:1.0,exp:1.07,amb:'#553c5c',edge:'#a85a7c',
  shade:['#220a28',.55],pool:.58,reflect:.06,haze:['#d880a4',13,78],reach:14,bloom:.9,top:.38,low:.40};
const L=[.6,.55,.4];
export const near=()=>live([litter(32,r=>{const a=r()*6.283,d=.5+1.1*r();return [Math.cos(a)*d,Math.sin(a)*d];},PET,{s:.034,seed:3,kind:'matte'}),...pebbles(5,[M2,M1],{seed:4,s:.018})],motes(14,{color:PET,kind:'matte',size:.024,shape:.4,box:[2.6,3.6,1.5],dir:[.15,-.18,0],wob:.26,seed:8,flick:0}));
/* a rose: whorl of petals */
function rose(p,s,c,seed){const g=group(),r=rng(seed);for(let q=0;q<2;q++)for(let i=0;i<5;i++){const a=i/5*6.283+q*.6+seed,d=s*(q?.30:.62);g.add(W(gem(s*(q?.42:.58),.55),mix(c,q?'#ffffff':'#40102c',q?.16:.10*r()),{seed:seed+i,jit:.1,at:[Math.cos(a)*d,Math.sin(a)*d,q*s*.3],rot:[Math.sin(a)*.8,-Math.cos(a)*.8,a]}));}g.add(W(gem(s*.3,.9),mix(c,'#5a1030',.35),{at:[0,0,s*.42]}));g.position.set(...p);return g;}
/* tall mirror, foot at p, h high, w wide; the glass shows the evening sky in cracked pieces */
function mirror(p,h,w,ry,seed,{lean=0,roses=true,low='#ffb79a',mid='#e0709e',hi='#6a4c9c',miss=.05}={}){const g=group(),r=rng(seed),a=w/2,sp=h-a,out=(o,n=9)=>{const q=[[-a-o,.18*h-o*.4],[-a-o,h*.55]];for(let i=0;i<=n;i++){const t=Math.PI*(1-i/n);q.push([Math.cos(t)*(a+o),sp+Math.sin(t)*(a+o)*1.12]);}q.push([a+o,h*.55],[a+o,.18*h-o*.4]);return q;};
  g.add(W(plate(out(.10*w).slice().reverse(),.12*w),'#3c2040',{at:[0,0,-.05*w],seed}));
  const I=out(-.02*w),c=[(r()-.5)*w*.5,h*(.45+.3*r())],rings=[1,.62,.30],P=I.map(()=>rings.map(f=>f+(r()-.5)*.16)),pt=(i,j)=>{i=(i+I.length)%I.length;if(j===3)return c;const f=j?P[i][j]:1;return [c[0]+(I[i][0]-c[0])*f,c[1]+(I[i][1]-c[1])*f];};
  for(let i=0;i<I.length;i++)for(let j=0;j<3;j++){const q=j===2?[pt(i,2),pt(i+1,2),c]:[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];if(r()<miss)continue;const m=q.reduce((s,e)=>[s[0]+e[0]/q.length,s[1]+e[1]/q.length],[0,0]),u=m[1]/h+(r()-.5)*.34,col=mix(u<.55?mix(low,mid,u/.55):mix(mid,hi,(u-.55)/.45),r()<.5?'#fff0e0':'#4a2a68',.05+.26*r()*r());g.add(flat(poly(q.map(e=>[m[0]+(e[0]-m[0])*.95,m[1]+(e[1]-m[1])*.965]).reverse()),col,col,{jit:.02,at:[0,0,.03*w+.004*j]}));}
  /* gold frame with knots, crest and clawed feet */
  const F=out(.07*w,11);g.add(metal(tube([...F,F[0]].map(q=>[q[0],q[1],0,.062*w]),{n:6,jag:.05,seed}),GO,{seed,jit:.12}),metal(tube(out(.0).concat([out(.0)[0]]).map(q=>[q[0],q[1],.05*w,.026*w]),{n:4}),GO2));
  F.forEach((q,i)=>{if(i%2===0)g.add(metal(gem(.085*w,1.1),mix(GO,'#fff0b0',.2),{at:[q[0]*1.03,q[1],.05*w],seed:i}));});const T=h+a*.12+.07*w;
  for(const s of [-1,1]){const sw=[];for(let i=0;i<=9;i++){const t=i/9*5.2,q=.20*w*(1-i/12);sw.push([s*(.24*w+Math.cos(t+2.4)*q),T+.13*w+Math.sin(t+2.4)*q,.02*w,.036*w*(1-i/14)]);}g.add(metal(tube(sw,{n:5}),GO,{seed:s+3}),metal(tube([[s*a*.86,.17*h,0,.075*w],[s*a*1.05,.08*h,.05*w,.07*w],[s*a*1.32,.03*h,.10*w,.06*w],[s*a*1.42,.055*h,.12*w,.015*w]],{n:6}),GO2),metal(tube([[s*a*.9,.12*h,0,.05*w],[s*a*1.0,.02*h,-.3*w,.04*w]],{n:5}),GO2));}
  g.add(metal(plate([[-.10*w,0],[.10*w,0],[.07*w,.2*w],[0,.42*w],[-.07*w,.2*w]].map(q=>[q[0],q[1]+T-.03*w]),.08*w,{bevel:.02*w}),GO),glow(gem(.055*w,1.4),'#8dffb4',{at:[0,T+.15*w,.07*w]}));
  if(roses){const s=seed%2?1:-1;for(let i=0;i<13;i++){const u=i/12,x=s*(a+.08*w)*(1-.35*Math.max(0,u-.7)/.3)+(r()-.5)*.1*w,y=.05*h+u*h*.86;g.add(leaves([[x,y,.08*w]],i%3?'#587a52':'#46664c',{size:.20*w,seed:seed+i,light:'#b0b878',loose:16,leaf:.07}));if(i%2)g.add(rose([x+(r()-.5)*.16*w,y+(r()-.5)*.1*w,.24*w],.10*w,PET[i%3],seed+i));}}
  g.position.set(...p);g.rotation.set(-lean,ry,0);return g;}
/* rose bush: leaves with blooms on it */
function roses(x,z,s,seed,{y=0,c=0,n=9}={}){const r=rng(seed),g=group(bush(x,z,s,'#527250',{seed,light:'#aab478',y,n:6}));for(let i=0;i<n;i++){const a=-.5+4.2*r(),b=.25+1.0*r(),R=s*1.12;g.add(rose([x+Math.cos(a)*Math.cos(b)*R,y+s*.45+Math.sin(b)*s*.85,z+Math.abs(Math.sin(a))*Math.cos(b)*R],s*(.13+.06*r()),PET[(i+c)%3],seed+i));}return g;}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(3);
  add(sky([[1.4,'#ffb08c'],[2.0,'#ff9a90'],[2.6,'#ee6c9a'],[3.3,'#a84a9e'],[4.0,'#66388a'],[4.8,'#36245f']],{side:[['#ffd6a4',.6,.95,2.25,1.2,.8],['#ff8a90',.35,.9,2.2,3.4,.9]]}),stars(60,{y0:3.3,size:.008}));
  add(disc(.95,2.36,.34,'#ffe2a8',{edge:'#ffcf98'}),halo(.95,2.36,-116,1.8,1.4,'#ff9a68',.42),halo(.95,2.36,-115.5,.75,.75,'#ffd0a0',.30));
  [[-3.3,3.05,2.6,.34],[-1.0,3.35,1.8,.20],[2.9,3.2,2.4,.32],[2.6,2.62,1.4,.14],[-1.4,2.6,1.7,.15],[4.2,3.7,1.8,.24],[-3.9,3.75,1.8,.22]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#ffb0a0','#a04c98',{n:11,seed:i+2,L:[.35,-.35,.6],base:'#ffc8a0',flatten:.6})));
  const p1=peaks(1.95,.5,.8,6);add(ridge(-95,x=>p1(x)-.3*Math.exp(-((x-.95)**2)/.6),'#f59aa4','#a05a9c',{base:'#ffa89c',L,seed:2,foot:1.5,n:84,rows:7,depth:.8}),mist(-88,1.8,2.2,'#ffb0a0',.6,{seed:3}));
  /* far shore: hedges, cypresses and a white temple of love */
  add(ridge(-40,x=>2.02+.10*N(x*2.3,1)+.22*smooth(1.4,4,Math.abs(x)),'#a65c8c','#5a3474',{base:'#c0708e',L,seed:9,foot:1.7,n:100}));
  for(let i=0;i<26;i++){const x=(i%2?1:-1)*(.75+4.4*Math.pow(r(),.8)),z=-38+5*r(),h=(.35+.42*r())*k(z),p=at(x,1.88,z);add(flat(loft([{y:0,rx:h*.06,rz:h*.06},{y:h*.12,rx:h*.14,rz:h*.14},{y:h*.55,rx:h*.11,rz:h*.11},{y:h,rx:.01,rz:.01}],{n:7,jag:.09,seed:i}),'#a05a88','#4a2c68',{L,base:'#8a4c80',at:p,seed:i}));}
  {const z=-30,K=k(z),q=(x,y)=>at(-.12+x,1.80+y,z),c=['#ffd8c8','#a4629c',L];for(let i=0;i<7;i++){const a=i/6*Math.PI;for(const f of [1,-1]){const P=q(Math.cos(a)*.30,.06);add(flat(tube([[0,0,0,.022*K],[0,.40*K,0,.018*K]],{n:6}),c[0],c[1],{L,at:[P[0],P[1],z+f*Math.sin(a)*.26*K],seed:i}));}}
    const P=q(0,0);[[0,.44,.40],[.03,.38,.34],[.46,.38,.34],[.52,.42,.38]].forEach(([y,a,b],i)=>add(flat(loft([{y:0,rx:a*K,rz:b*K},{y:.05*K,rx:a*.96*K,rz:b*.96*K}],{n:14}),c[0],c[1],{L,at:[P[0],P[1]+y*K,z],seed:i})));add(flat(loft([{y:0,rx:.35*K,rz:.32*K},{y:.14*K,rx:.30*K,rz:.27*K},{y:.24*K,rx:.18*K,rz:.17*K},{y:.29*K,rx:.03*K,rz:.03*K},{y:.40*K,rx:.004,rz:.004}],{n:12}),'#ffc0b4','#8a4c90',{L,at:[P[0],P[1]+.57*K,z]}),halo(-.12,2.05,z+2,.34,.28,'#ffc890',.42));}
  /* avenue of mirrors standing in the water, smaller and paler with the distance */
  [[-1.62,-8.5,3.7,.5],[1.78,-9,3.7,-.5],[-1.22,-14.5,4.0,.42],[1.50,-17,4.1,-.4],[-.93,-24,4.4,.34],[-.72,-36,4.6,.3]].forEach(([px,z,h,ry],i)=>{const x=px*k(z);add(W(loft([{y:-.6,rx:h*.36,rz:h*.26},{y:-.02,rx:h*.34,rz:h*.24},{y:.05,rx:h*.31,rz:h*.21}],{n:9,jag:.05,seed:i}),M1,{at:[x,0,z]}),mirror([x,.02,z],h,h*.42,ry,i+3,{roses:i<4}));});
  add(water({y:-.16,tint:'#5a2f62',refl:.86,rough:.010,seed:4,streak:2.0,glint:'#ffc0b0',clip:(x,q)=>q<-1.6+.2*Math.abs(x)||Math.abs(x)>3}));
  for(let i=0;i<70;i++){const u=Math.pow(r(),1.2),Z=-3.6-24*u,x=(.95+(r()+r()-1)*.26)*k(Z);add(glow(box(.16*(1+u*2)*(.4+r()),.004,.03*(1+2*u)),mix('#ff9a90','#fff0c8',r()),{at:[x,-.148,Z],rot:[0,(r()-.5)*.3,0]}));}
  /* water lilies and petals on the pond */
  for(let i=0;i<20;i++){const Z=-3.8-6*r(),x=(r()-.5)*5.5*k(Z),s=.18+.14*r();add(W(loft([{y:0,rx:s,rz:s*.9},{y:.02,rx:s*.94,rz:s*.84}],{n:8,jag:.05,seed:i}),i%3?'#4d6a54':'#64784e',{at:[x,-.15,Z],seed:i}));if(i%3===0)add(rose([x,-.03,Z],.12,'#ffd0dc',i).rotateX(-1.1));}
  /* terrace: round pattern of worn marble */
  const inQ=(x,z)=>z>-2.7;add(terrain({z1:-2.85,cols:44,rows:40,h:()=>-.06,color:(x,q)=>mix('#5a4258','#5c6248',smooth(-.1,.5,N(x,q)))}));
  for(let j=0;j<11;j++){const R0=j*.46+(j?0:0),R1=(j+1)*.46-.03,n=j?Math.max(6,Math.round(6.283*(R0+.23)/.62)):1;if(!j){add(W(loft([{y:-.2,rx:.43,rz:.43},{y:-.02,rx:.43,rz:.43},{y:0,rx:.40,rz:.40}],{n:12}),M3,{at:[0,-.004,0]}));continue;}for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*6.283,h=3.1416/n-.016/(R0+.2),mx=Math.cos(a)*(R0+.23),mz=Math.sin(a)*(R0+.23);if(mz<-2.55||mz>4.9||Math.abs(mx)>5.2||(j>4&&r()<.05))continue;const e=.025,P=o=>{const q=[];for(const [t,R] of [[-h,R0+o],[0,R0+o],[h,R0+o],[h,R1-o],[0,R1-o],[-h,R1-o]]){const s=t*(1-o/(h*(R0+.23)));q.push([Math.cos(a+s)*R-mx,Math.sin(a+s)*R-mz]);}return q.reverse();},nr=Math.hypot(mx,mz)<1.9;
    add(W(loft([{y:-.2,pts:P(0)},{y:-.02,pts:P(0)},{y:0,pts:P(e)}]),j===4?mix('#6c3a58','#7e4666',r()):(i+j)%2?mix(M1,M3,r()*.8):mix(M2,M1,r()*.8),{seed:i*17+j,jit:.05,grad:.05,at:[mx,nr?-.004:-.004-r()*.012,mz],rot:nr?[0,0,0]:[(r()-.5)*.01,0,(r()-.5)*.01]}));}}
  /* low marble edge */
  for(let i=0;i<13;i++){const x=-5.6+i*.93,z=-2.95;if(Math.abs(x)<.75)continue;add(slab(.90,.16,.42,mix(M3,'#c8a0a8',r()*.6),[x,.06,z],{seed:i}));}
  /* the two great mirrors beside the hero */
  add(mirror([-3.2,0,-1.9],3.35,1.42,.42,21,{lean:.03}),mirror([3.35,0,-2.0],3.1,1.32,-.45,32,{lean:.05,miss:.12}));add(halo(-2.3,2.0,-1.2,.8,1.2,'#ff9ab0',.10));
  /* pieces of glass on the floor */
  for(let i=0;i<15;i++){const s=i%2?1:-1,x=s*(1.95+1.3*r()),z=-1.7+1.5*r(),w=.07+.10*r();add(flat(poly([[-w,-w*.7],[w*.8,-w],[w*.3,w*1.2]]),mix('#ffc4b0','#a07ac8',r()),'#8a5aa8',{at:[x,.03,z],rot:[-1.45,0,r()*6]}));}
  /* roses, stone urns, lanterns */
  [[-3.75,-.7,.55,2],[-2.35,-.95,.34,5],[3.95,-.8,.56,3],[2.45,-1.1,.34,6],[-4.7,.3,.6,7],[4.7,.4,.6,8],[-3.1,1.5,.36,9],[3.2,1.4,.36,10],[-4.6,-2.2,.6,11],[4.6,-2.2,.6,12]].forEach(([x,z,s,q])=>add(roses(x,z,s,q,{c:q})));
  [[-1.75,-2.6,3],[1.85,-2.6,4]].forEach(([x,z,q])=>{add(W(loft([{y:0,rx:.24,rz:.24,sq:1},{y:.10,rx:.24,rz:.24,sq:1},{y:.12,rx:.10,rz:.10},{y:.26,rx:.07,rz:.07},{y:.36,rx:.22,rz:.22},{y:.56,rx:.27,rz:.27},{y:.62,rx:.32,rz:.32}],{n:8}),M3,{at:[x,.1,z],seed:q}),roses(x,z,.26,q+20,{y:.66,n:7}));});
  [[-2.05,-1.15],[2.1,-1.3]].forEach(([x,z],i)=>{add(W(loft([{y:0,rx:.12,rz:.12},{y:.05,rx:.11,rz:.11}],{n:6}),GO2,{at:[x,0,z]}),glow(loft([{y:.05,rx:.08,rz:.08},{y:.24,rx:.09,rz:.09}],{n:6}),'#ffca7a',{at:[x,0,z]}),metal(loft([{y:.24,rx:.13,rz:.13},{y:.34,rx:.03,rz:.03},{y:.40,rx:.004,rz:.004}],{n:6}),GO,{at:[x,0,z]}),halo(x/k(z),1.95+(.16-1.95)/k(z),z+.2,.34,.32,'#ffa050',.42),spot(x,z+.2,.8,.5,'#ff9a58',.3,.015),lamp([x,.4,z+.3],'#ff9a58',4,3.5));});
  add(litter(260,q=>{const x=(q()+q()-1)*4.6,z=3.8-6.3*q();return Math.hypot(x,z)<.5?null:[x,z];},PET,{s:.036,seed:6,y:.010}),meadow(26,q=>{const s=q()<.5?-1:1,x=s*(2.1+2.4*q()),z=2.4-4.6*q();return [x,z,.09+.1*q()];},'#5a6a4a',{seed:5,n:6,r:.07,tip:'#a8a070'}));
  return {root:g};}
