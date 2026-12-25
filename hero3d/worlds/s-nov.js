/* Cabin in the Mist: a November wood at blue-grey dawn. Everything is wet and cold, but somebody got up and lit a lamp. */
import {THREE,rng,rock,box,gem,loft,group,place,plate,poly,ring,W,metal,glow,flat,sky,halo,mist,ridge,terrain,water,boulder,pine,branches,leaves,litter,meadow,fern,slab,tube,lamp,spot,motes,live,pebbles,noise,mix,smooth,free0,k,at,top} from './_kit.js';
const HZ='#a7b6c6',LV=['#a5552e','#c07a38','#7e4530','#8d6a3c','#5f3f3a'],LOG='#6e5444',L=[-.45,.7,.45];
export const look={key:['#d3e2f4',2.7,[-3.6,4.8,-3.6]],fill:['#c9d6ea',2.25,[3.2,3.2,5]],rim:['#bcd8f8',2.6,[-3,3.6,-4.4]],rim2:['#ffb066',2.3,[4,2.0,-2.6]],sky:'#aebfd6',ground:'#5a5048',hemi:.95,exp:1.05,amb:'#3e485a',edge:'#7d8ea6',
  shade:['#0e131c',.48],pool:.6,haze:[HZ,10,44],reach:14,bloom:.95,top:.42,low:.40};
export const near=()=>live([litter(24,r=>{const a=r()*6.283,d=.55+1.0*r();return [Math.cos(a)*d,Math.sin(a)*d];},LV,{s:.045,seed:3,kind:'matte'}),...pebbles(6,['#6d6a68','#54524f'],{seed:4,s:.022})],motes(8,{color:LV,kind:'matte',size:.026,shape:.35,box:[2.6,3.6,1.5],dir:[-.10,-.15,0],wob:.32,seed:8,flick:0}));
const xc=z=>2.95+.42*Math.sin(z*.55+.4)+Math.max(0,-z)*.10,N=noise(7);
const H=(x,z)=>free0(x,z,1.7,3.4)*(.10*N(x*.7,z*.7)+.06)+.45*smooth(3.2,7,Math.abs(x))-.52*Math.exp(-Math.pow((x-xc(z))/.62,2));
/* bare tree with a few leaves that will not let go */
function bare(p,o,n,c){const T=branches(p,{color:'#4c4148',spread:.8,up:.42,...o}),r=rng(o.seed+5);return [T.g,leaves(T.tips.filter(()=>r()<n),c,{size:.20,seed:o.seed,light:'#d99a4c',loose:9,leaf:.095})];}
function cabin(){const g=group(),r=rng(8),add=(...m)=>g.add(...m),w=3.7,h=2.05,d=3.0,n=8,lh=h/n;add(W(box(w-.2,h,d-.2),'#3a2c2a',{at:[0,h/2,0]}));
  for(let i=0;i<n;i++){const y=lh*(i+.5),c=()=>mix(LOG,i%2?'#56423a':'#84664e',r()*.7),l=(a,b)=>add(W(tube([[...a,lh*.56],[...b,lh*.56]],{n:7,jag:.05,seed:i}),c(),{seed:i,jit:.1}));for(const s of [-1,1]){l([-w/2-.22,y,s*d/2],[w/2+.22,y,s*d/2]);l([s*w/2,y+lh*.4,-d/2-.22],[s*w/2,y+lh*.4,d/2+.22]);}}
  add(slab(w+.6,.3,d+.6,'#6f7078',[0,.02,0]));
  /* gable, roof of wet shingles with moss */
  const gh=1.55;for(let i=0;i<6;i++){const y=h+gh*(i+.5)/6,q=w*(1-(i+.5)/6);add(W(tube([[-q/2,y,d/2,gh/11],[q/2,y,d/2,gh/11]],{n:6}),mix(LOG,'#84664e',r()*.7),{seed:i}));}add(W(plate([[-w/2,0],[w/2,0],[0,gh]],d-.1),'#4a3833',{at:[0,h,0]}));
  const a=Math.atan2(gh,w/2),sl=Math.hypot(gh,w/2)+.45;for(const s of [-1,1])for(let i=0;i<7;i++){const u=(i+.5)/7,X=s*(1-u)*Math.cos(a)*sl,Y=h+gh+.12-Math.sin(a)*sl*(1-u);for(let j=0;j<9;j++){const m=W(box(sl/7*1.3,.075,(d+.9)/9*.96),mix(mix('#4c4d5c','#6a6470',r()),'#66753f',r()<.25?.75:0),{at:[X,Y+.02,(j-4)*(d+.9)/9],rot:[(r()-.5)*.05,0,-s*a+s*.09],seed:i*9+j,jit:.08});g.add(m);}}
  add(W(tube([[0,h+gh+.18,-d/2-.45,.09],[0,h+gh+.18,d/2+.45,.09]],{n:6}),'#4e3d38'));
  /* chimney */
  for(let i=0;i<9;i++)for(let j=0;j<2;j++)add(W(rock(.27,i*2+j,.12),mix('#7d7f88','#5f6068',r()),{at:[w*.27+(j-.5)*.34,h+.55+i*.2,-.35],scale:[1,.62,1.25],seed:i}));add(slab(.95,.12,.85,'#6a6b74',[w*.27,h+2.42,-.35]));
  /* the one warm window, door, porch */
  const win=(x,y,ww,wh)=>add(W(box(ww*1.28,wh*1.25,.16),'#3d2c28',{at:[x,y,d/2+.10]}),glow(box(ww,wh,.06),'#ffbe62',{at:[x,y,d/2+.18],jit:.08}),glow(box(ww*.6,wh*.5,.05),'#ffe0a0',{at:[x,y-.08,d/2+.20]}),W(box(.06,wh,.06),'#3d2c28',{at:[x,y,d/2+.24]}),W(box(ww,.06,.06),'#3d2c28',{at:[x,y+.05,d/2+.24]}),W(box(ww*1.5,.09,.3),'#7a5c48',{at:[x,y-wh*.68,d/2+.2]}),...[-1,1].map(s=>W(box(ww*.42,wh*1.15,.06),'#54704f',{at:[x+s*ww*.92,y,d/2+.17]})));
  win(.92,1.12,.82,.82);add(W(box(.98,1.72,.14),'#3d2c28',{at:[-.85,.90,d/2+.10]}),...[0,1,2,3].map(i=>W(box(.19,1.52,.08),i%2?'#7a4a38':'#6a4032',{at:[-1.16+i*.205,.88,d/2+.19]})),metal(gem(.05,1),'#c79a4a',{at:[-.56,.88,d/2+.27]}));
  add(slab(w*.98,.14,1.1,'#7d6452',[0,.17,d/2+.72]),slab(1.1,.1,.4,'#6d5646',[-.85,.05,d/2+1.42]));for(const x of [-1.72,-.02,1.72])add(W(tube([[x,.2,d/2+1.15,.08],[x,1.95,d/2+1.15,.07]],{n:6}),LOG));add(W(box(w*1.04,.09,1.42),'#565564',{at:[0,2.05,d/2+.78],rot:[.16,0,0],jit:.1}));for(let j=0;j<10;j++)add(W(box(w*.1,.06,1.5),mix('#565564','#66753f',r()<.3?.6:r()*.2),{at:[(j-4.5)*w*.104,2.11,d/2+.79],rot:[.16,0,(r()-.5)*.04],seed:j}));
  /* wood pile */
  for(let i=0;i<13;i++){const row=i<5?0:i<9?1:i<12?2:3,c=[0,5,9,12][row],m=5-row-(row>0?0:0);add(W(tube([[0,0,-.32,.135],[0,0,.32,.135]],{n:7}),mix('#8a6c50','#5f4a40',r()),{at:[2.35+(i-c)*.27+row*.135,.14+row*.235,.75],seed:i}),W(poly(Array.from({length:7},(_,q)=>[Math.cos(q*.9)*.115,Math.sin(q*.9)*.115])),'#c9a67a',{at:[2.35+(i-c)*.27+row*.135,.14+row*.235,1.08]}));}
  return g;}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.flat().forEach(x=>g.add(x));
  add(sky([[1.2,'#cfc6c2'],[2.0,'#c0c4cc'],[2.7,'#93a6bd'],[3.5,'#566b8a'],[4.7,'#2a3852']],{side:[['#ffd9b4',.55,-.6,2.0,2.6,.7]]}));
  /* the wood in layers, each one fainter */
  add(ridge(-95,x=>2.55+.22*N(x*1.3,3)+.10*N(x*6,5),'#a3b2c4','#8c9db4',{base:'#c0c6cf',L,foot:1.6,seed:3,n:90}),mist(-88,1.95,2.75,'#cdd0d6',.6,{seed:2}));
  const row=(z,n,hh,c,base,lt,sd,y=1.86)=>{const q=rng(sd);for(let i=0;i<n;i++){const x=-5.6+11.2*(i+q()*.9)/n,p=at(x,y,z);add(pine(p[0],p[2]+q()*2,hh*(.7+.6*q())*k(z),c,{y:p[1],seed:sd+i,fat:.9,flatTo:[base,L,lt]}));}};
  row(-70,34,.95,'#8a9cb2','#76889f','#b4bfcb',11,1.8);add(mist(-62,1.9,2.6,'#c6ccd4',.62,{seed:4}));row(-46,22,1.35,'#6a7e92','#546678','#a3b1bf',40,1.68);add(mist(-40,1.75,2.45,'#bcc6d0',.62,{seed:6}));row(-30,13,1.75,'#4d6270','#3b4c5c','#8c9dac',70,1.52);add(mist(-26,1.6,2.25,'#b3bfcb',.6,{seed:8}));
  /* ground: wet earth, a trodden path that bends to the bridge and to the door */
  const path=(x,z)=>Math.min(Math.hypot(x*.62,z*.55),Math.abs(z+4.35-.12*x)+Math.max(0,-.4-x)*2+Math.max(0,x-6)*2,Math.abs(x+.25+(-z-1)*.33)*.9+(z<-7.4||z>-.5?3:0));
  add(terrain({h:H,seed:4,jit:.09,color:(x,z,y,s,q)=>{const p=path(x,z)+.35*N(x*1.5,z*1.5);if(y<-.16)return mix('#4b4a4a','#5d5a55',q);return p<1.0?mix('#80705f','#94826d',q):mix(mix('#5d5a3e','#726a45',q),'#8a5a38',.6*smooth(-.1,.5,N(x*.9+3,z*.9)));}}));
  add(water({y:-.24,z0:6,z1:-26,tint:'#45566a',refl:.72,clip:(x,z)=>Math.abs(x-xc(z))<1.1,cols:60,rows:170,rough:.014}));
  add(litter(620,q=>{const x=-7+14*q(),z=4.2-15*Math.pow(q(),1.25);if(Math.hypot(x,z)<.75)return null;const y=H(x,z);return y<-.18?null:[x,z,y];},LV,{s:.062,seed:6,y:.018}),litter(26,q=>{const z=3-9*q();return [xc(z)+(q()-.5)*.8,z,-.24];},LV,{s:.06,seed:9,y:.012}));
  add(meadow(150,q=>{const x=-6+12*q(),z=3.8-11*q(),y=H(x,z);return path(x,z)<1.35||y<-.12?null:[x,z,(.13+.20*q())*(1+Math.max(0,-z)*.04),y];},q=>mix('#5d6340','#8a8050',q),{seed:3,n:7,r:.14,tip:'#b9ab72'}));
  /* cabin with smoke */
  {const z=-9.2,X=at(-1.86,1,z)[0];add(place(cabin(),[X,H(X,z)+.02,z],[0,.42,0],1.06));const px=X/k(z);add(halo(-1.42,1.52,z+3.4,.62,.5,'#ffa850',.42),spot(X+1.7,z+4.0,1.9,1.4,'#ffab58',.36,.06),lamp([X+1.75,1.5,z+3.0],'#ffb060',9,7));
    /* smoke: soft and bent by the wind */
    for(let i=0;i<13;i++){const u=i/12,sx=-1.47-.05*Math.sin(i*1.1)-.45*u*u,sy=3.36+1.0*u;add(halo(sx,sy,z+.6,.13+.24*u,.12+.16*u,i%2?'#e6e9ef':'#ccd4e0',.72*(1-u*.7),{add:false,order:4}));}}
  add(mist(-12.5,.85,1.75,'#b7c3cf',.42,{seed:12}));
  /* the little bridge */
  {const z=-4.25,x0=2.1,x1=4.95,n=11,b=group(),up=u=>.10+.42*Math.sin(Math.PI*u);for(let i=0;i<n;i++){const u=(i+.5)/n;b.add(W(box((x1-x0)/n*.90,.09,1.25+.1*r()),mix('#8a6d56','#6a5348',r()),{at:[x0+(x1-x0)*u,up(u),z],rot:[(r()-.5)*.04,(r()-.5)*.05,Math.atan(.42*Math.PI*Math.cos(Math.PI*u)/(x1-x0))],seed:i,jit:.1}));}
    for(const s of [-1,1]){const zz=z+s*.60,P=[],Q=[],R=[];for(let i=0;i<=8;i++){const u=i/8,x=x0+(x1-x0)*u;P.push([x,up(u)+.72,zz,.045]);Q.push([x,up(u)+.40,zz,.03]);R.push([x,up(u)-.10,zz,.075]);if(i%2===0)b.add(W(tube([[x,up(u)-.2,zz,.06],[x,up(u)+.82,zz,.05]],{n:6,jag:.05,seed:i}),'#6a5043',{seed:i}));}b.add(W(tube(P,{n:5}),'#7d6250'),W(tube(Q,{n:5}),'#6f5546'),W(tube(R,{n:6}),'#59443b'));}add(b);
    for(const x of [x0-.05,x1+.05])for(const s of [-1,1])add(boulder(.36,'#6d7078',{seed:x*3+s+9,at:[x,-.02,z+s*.62],moss:'#6f7a42'}));}
  /* lantern on its post at the near end of the bridge */
  {const x=2.02,z=-2.95,y=H(x,z);add(W(tube([[x,y-.1,z,.085],[x+.03,1.1,z,.07],[x-.02,2.35,z,.06]],{n:7,jag:.06}),'#5f493e'),W(tube([[x-.04,2.2,z,.05],[x-.5,2.33,z+.04,.04]],{n:5}),'#5f493e'),W(tube([[x-.02,1.8,z,.035],[x-.36,2.24,z+.03,.03]],{n:5}),'#5f493e'));const X=x-.42,Y=1.75;add(W(tube([[X,2.3,z+.03,.014],[X,Y+.42,z+.03,.014]],{n:3}),'#33343c'),glow(loft([{y:0,rx:.10,rz:.10},{y:.26,rx:.12,rz:.12}],{n:6}),'#ffc465',{at:[X,Y,z+.03]}),W(loft([{y:.26,rx:.18,rz:.18},{y:.34,rx:.10,rz:.10},{y:.42,rx:.02,rz:.02}],{n:6}),'#3c3d47',{at:[X,Y,z+.03]}),W(loft([{y:-.06,rx:.14,rz:.14},{y:0,rx:.14,rz:.14}],{n:6}),'#3c3d47',{at:[X,Y,z+.03]}));for(let i=0;i<3;i++){const a=.5+i*2.09;add(W(box(.018,.28,.018),'#3c3d47',{at:[X+Math.cos(a)*.125,Y+.13,z+.03+Math.sin(a)*.125]}));}
    add(halo(X/k(z),1.95+(Y+.13-1.95)/k(z),z+.5,.62,.6,'#ffa850',.50),lamp([X,Y+.1,z+.45],'#ffab55',8,6),spot(X,z+.3,1.4,1.0,'#ffa850',.28,.09));}
  /* big bare trees left and right */
  add(bare([-4.75,-.05,-2.5],{seed:4,l:2.0,w:.30,depth:4,bend:[.06,0,0]},.45,'#a55a2e'),bare([4.55,.1,-6.8],{seed:9,l:2.4,w:.30,depth:4,bend:[-.05,0,0]},.4,'#b06a34'),bare([-7.2,.2,-7.5],{seed:15,l:2.7,w:.32,depth:4},.3,'#8d4c30'),bare([1.6,-.05,-13.5],{seed:22,l:2.5,w:.26,depth:4},.25,'#a5602e'));
  [[-5.6,-13.5,5.4,2],[6.6,-13,6.0,3],[8.4,-11,6.4,5],[-9.6,-14.5,6.4,7],[.6,-19,5.2,8],[4.2,-18,6.0,9],[4.6,-1.2,3.0,4]].forEach(([x,z,h,s])=>add(pine(x,z,h,'#3f5450',{y:H(x,z)-.05,seed:s})));
  /* stones, ferns, a stump with an axe, mushrooms */
  for(let i=0;i<20;i++){const z=3.2-9.5*r(),s=r()<.5?-1:1,x=xc(z)+s*(.62+.22*r());if(Math.abs(z+4.25)<.9)continue;add(boulder(.12+.15*r(),mix('#62666f','#7f828a',r()),{seed:i,at:[x,-.13,z],moss:r()<.5?'#6f7a42':null}));}
  [[-2.7,-.6,.55,1],[-3.1,1.3,.6,2],[2.15,1.5,.36,3],[-3.6,-3.2,.6,4],[4.1,.7,.7,5],[1.75,-5.6,.55,6]].forEach(([x,z,s,q])=>add(fern(x,z,s,q%2?'#8a6a3c':'#6d6f3e',{seed:q,y:H(x,z)})));
  {const x=-2.15,z=-1.55;add(W(loft([{y:-.05,rx:.42,rz:.40},{y:.12,rx:.33,rz:.32},{y:.44,rx:.30,rz:.29}],{n:9,jag:.06}),'#5f4a40',{at:[x,H(x,z),z]}),W(loft([{y:.44,rx:.285,rz:.275},{y:.46,rx:.27,rz:.26}],{n:9}),'#b8966e',{at:[x,H(x,z),z]}),W(tube([[x+.05,.55,z+.05,.035],[x+.50,1.10,z+.10,.03]],{n:5}),'#9a7450'),metal(plate([[-.05,-.07],[.14,-.13],[.17,.11],[-.05,.07]],.05),'#8d97a4',{at:[x+.04,.54,z+.05],rot:[0,0,-2.2],scale:1.6}));for(let i=0;i<4;i++)add(W(tube([[x-.3+i*.05,.02,z+.38+.02*i,.012],[x-.3+i*.05,.09+.02*i,z+.38,.012]],{n:4}),'#e0d2b4'),W(loft([{y:0,rx:.05,rz:.05},{y:.04,rx:.004,rz:.004}],{n:6}),'#b0533a',{at:[x-.3+i*.05,.09+.02*i,z+.38]}));}
  add(mist(-6.6,.45,1.15,'#c0cddb',.42,{seed:14,lower:.3}),mist(-2.4,-.1,.42,'#c0cede',.16,{seed:17,lower:.3}));
  return {root:g};}
