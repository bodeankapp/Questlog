/* Last Light Bay: midsummer, the sun is nearly gone; an old sun dial temple sinks into the beach. */
import {THREE,rng,rock,box,gem,loft,mesh,geo,group,place,plate,poly,tube,W,metal,glow,flat,sky,stars,disc,halo,mist,beam,ridge,peaks,cloud,noise,mix,smooth,k,at,top,terrain,water,karst,litter,slab,meadow,tuft,pillar,arch,boulder,spot,lamp,flame,motes,live,pebbles,free0,fern} from './_kit.js';
const SA='#c98f6c',SB='#b57a62',SC='#dfae80',ST='#a87a72',ST2='#8a6068',GO='#e0a040',Q=[.8,.25,.35];
export const look={key:['#ffa552',4.2,[4.2,3.4,-5.6]],fill:['#ffd8c4',2.5,[-3.8,3.4,5]],rim:['#ff8a3c',3.7,[3.2,2.6,-4.4]],rim2:['#8a7cff',2.0,[-4,2.4,-4]],sky:'#b79ad8',ground:'#a4684e',hemi:.95,exp:1.05,amb:'#54405c',edge:'#b0685a',
  shade:['#2a1230',.52],pool:.6,haze:['#ee8f6c',12,70],top:.36,low:.42};
const shellBit=(x,z,s,c,a,kind)=>{const v=[],n=5;for(let i=0;i<n;i++){const p=-1+2*i/n,q=-1+2*(i+1)/n,m=(p+q)/2,f=(t,l,y)=>[Math.sin(t)*l*s,y*s,Math.cos(t)*l*s];v.push(...f(0,0,.12),...f(p,1,.04),...f(m,1.05,.36),...f(0,0,.12),...f(m,1.05,.36),...f(q,1,.04));}return mesh(geo(v),c,{kind,jit:.14,grad:.3,at:[x,.004,z],rot:[0,a,0]});};
export function near(){return live([shellBit(-.92,.72,.075,'#f6dcc6',.6,'matte'),shellBit(.62,1.12,.055,'#eaa58c',2.4,'matte'),shellBit(-.35,1.28,.045,'#fff0dc',4,'matte'),...pebbles(12,[SB,SC,'#8a6068'],{seed:4,s:.022})],
    motes(10,{color:['#ffd890','#ffb45c'],size:.014,dir:[.04,.07,0],wob:.3,seed:8,flick:1.2}));}
/* great dial: disc in the x,y plane facing +z, hour rays and a bronze hand */
function dial(R){const g=group(),r=rng(4),n=18,cut=new Set([3,4,11]);for(let i=0;i<n;i++){if(cut.has(i))continue;const a=i/n*6.283,b=(i+1)/n*6.283-.02,R0=R*.74,R1=R*(1+.02*(i%2)),q=[[Math.sin(a)*R0,Math.cos(a)*R0],[Math.sin(a)*R1,Math.cos(a)*R1],[Math.sin(b)*R1,Math.cos(b)*R1],[Math.sin(b)*R0,Math.cos(b)*R0]].reverse();g.add(W(plate(q,.34,{bevel:.03}),i%3?ST:'#b98a7c',{seed:i,jit:.09}));if(i%3===0)g.add(metal(box(.10*R,.10*R,.1),GO,{at:[Math.sin((a+b)/2)*R*.87,Math.cos((a+b)/2)*R*.87,.18],rot:[0,0,-(a+b)/2]}));}
  g.add(W(loft([{y:-.14,rx:R*.73,rz:R*.73},{y:.10,rx:R*.73,rz:R*.73},{y:.13,rx:R*.70,rz:R*.70}],{n:18}),'#c69a84',{rot:[1.57,0,0],jit:.10}));for(let i=0;i<12;i++){const a=i/12*6.283+.1;g.add(metal(plate([[-.035*R,R*.2],[.035*R,R*.2],[.012*R,R*.62],[-.012*R,R*.62]],.05),i%3?'#a8703a':GO,{at:[0,0,.15],rot:[0,0,-a]}));}
  g.add(metal(new THREE.TorusGeometry(R*.70,.035*R,4,26),GO,{at:[0,0,.14]}),metal(new THREE.TorusGeometry(R*.17,.03*R,4,12),GO,{at:[0,0,.14]}));const h=metal(plate([[0,0],[R*.78,0],[0,R*.72]],.09,{bevel:.02}),'#4f8078',{jit:.14});g.add(place(h,[0,-R*.1,.12],[0,-1.25,0]));
  for(const l of [[[.1,.7],[.24,.36],[.12,.12],[.34,-.2]],[[-.66,-.1],[-.4,-.2],[-.3,-.42]]])g.add(W(tube(l.map(([x,y],i)=>[x*R,y*R,.14,.022*R]),{n:3}),'#4a3038'));return g;}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(3),SX=1.35;
  add(sky([[.8,'#ff9a5c'],[1.95,'#ffac5e'],[2.3,'#ff8a5a'],[2.75,'#e8627a'],[3.3,'#a34a94'],[3.9,'#5c387e'],[4.7,'#2a2256']],{side:[['#ffe69a',.85,SX,2.1,1.5,.7],['#ff8a54',.45,SX,2.05,3.6,.9]]}));
  add(stars(70,{y0:3.2,y1:4.8,seed:6,color:'#ffe9e0'}),disc(SX,2.12,.36,'#ffe6a0',{shine:true}),halo(SX,2.12,-116,2.1,1.3,'#ff9040',.6),halo(SX,2.12,-115.5,.85,.75,'#ffe0a0',.6));
  [[-3.2,2.95,2.8,.24],[-.7,3.35,2.2,.15],[3.2,3.15,2.6,.24],[2.6,2.5,1.7,.10],[-1.6,2.52,2.0,.11],[.4,2.75,1.5,.10],[-4.2,3.6,2.0,.2]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#ffb27c','#a04a86',{n:11,seed:i+2,L:[.35,-.4,.6],base:'#ffcf92',flatten:.5})));
  /* headlands and sea stacks in the haze */
  const p1=peaks(1.98,.55,.9,6);add(ridge(-95,x=>x<-1.2?1.97+(p1(x)-1.98)*smooth(-1.2,-2.6,x):1.9,'#ee8a78','#9a5088',{base:'#ffa070',L:Q,seed:2,foot:1.85,n:80,rows:6,x1:-1}),ridge(-88,x=>x>2.5?1.97+.5*smooth(2.5,4.2,x)*(1+.4*N(x*3,2)):1.9,'#d97a78','#84488a',{base:'#ff9a70',L:Q,seed:4,foot:1.85,n:50,x0:2.4}));
  [[-3.0,2.75,.42],[-2.45,2.35,.26],[2.55,2.62,.34],[3.3,2.85,.5],[-3.75,2.5,.4]].forEach(([x,y,w],i)=>add(karst(x,1.60,y,w,-50,'#d8756e','#7a4a84',{base:'#a8587c',L:Q,seed:i+2,green:'#8a5a78',taper:.72})));
  add(mist(-84,1.8,2.2,'#ffb070',.5,{seed:3,lower:.15}));
  /* the sea, calm */
  add(water({y:-.16,z0:-1.8,z1:-110,tint:'#5a3f78',refl:.86,rough:.013,streak:2.6,seed:3,glint:'#ffcf90'}));
  /* ---- beach ---- */
  const shore=x=>-4.4+.5*Math.sin(x*.8+.6)+.22*Math.sin(x*2.1)-.9*smooth(2.2,5,Math.abs(x)),h=(x,z)=>{const d=z-shore(x),f=free0(x,z);return (d<1.3?-.42*smooth(1.3,-1.2,d):0)+f*(.07*N(x*.9,z*.9)+.55*smooth(2.4,5.4,Math.abs(x))*smooth(-4.2,-1.2,z))+f*.018*Math.sin(z*7+x*1.5+2*N(x*.5,z*.5));};
  add(terrain({h,color:(x,z,y,s,q)=>{const d=z-shore(x),wet=smooth(1.2,.1,d);return mix(mix(mix(SB,SC,q),SA,.4),'#6d4658',wet*.75);},z1:-9,rows:90,cols:52,x:.86,seed:3,clip:(x,z)=>z>shore(x)-1.6}));
  /* foam lines */
  for(const [o,w,c] of [[.36,.05,'#ffe6cf'],[-.35,.035,'#ffcdb0'],[-1.3,.03,'#f7b0a0']]){const v=[];for(let i=0;i<90;i++){const x=-9+i*.2,X=x+.2,f=q=>shore(q)+o+.14*Math.sin(q*3.3+o*9),e=q=>w*(1+.8*Math.sin(q*5.1+o*4)),y=o>0?-.10:-.145;v.push(x,y,f(x)-e(x),X,y,f(X)-e(X),X,y,f(X)+e(X),x,y,f(x)-e(x),X,y,f(X)+e(X),x,y,f(x)+e(x));}add(glow(geo(v),c,{jit:.05}));}
  /* ---- ruins ---- */
  const D=dial(1.75);add(place(D,[-3.35,1.12,-3.1],[-.22,.42,.16]),spot(-3.3,-2.2,1.5,.5,'#2a1230',.35,.05,false));
  const col=(x,z,H,rr,o={})=>add(pillar([x,o.y!=null?o.y:h(x,z)-.12,z],H,rr,o.c||'#b98a7c',{seed:Math.floor(x*7+50),drums:o.d||5,...o}));
  col(2.75,-2.9,3.6,.26,{broken:1});col(3.85,-2.2,4.3,.29,{y:-.1});col(5.25,-2.2,4.3,.29,{y:-.1});col(4.4,-5.6,4.6,.30,{c:ST});
  add(slab(2.3,.34,.62,'#b08074',[4.55,4.36,-2.2],{seed:5}),slab(2.1,.16,.74,'#c69a84',[4.4,4.61,-2.2],{seed:8}));
  /* a fallen column, half under sand */
  add(place(group(pillar([0,0,0],1.7,.25,'#b98a7c',{seed:9,drums:3,cap:false,foot:false})),[1.95,.06,-2.0],[0,.5,-1.50]),place(group(pillar([0,0,0],.7,.25,ST,{seed:12,drums:1,cap:false,foot:false})),[3.5,.12,-.75],[.2,.3,-1.42]));
  /* broken arch standing in the shallows, far steps */
  const A=at(-1.35,1.95,-13);add(arch([A[0],-.4,-13],2.3,2.7,.5,.8,'#a8706e',{n:11,seed:4,pointed:.05,rot:.25}),slab(4.6,.3,1.6,ST2,[A[0],-.15,-13],{seed:2}));col(A[0]+3.0,-13.5,2.6,.3,{broken:1,c:ST2,d:4});col(A[0]-3.0,-12.6,3.9,.3,{c:ST2});
  [[-4.6,-1.6,.42,3],[-2.0,-4.1,.26,5],[4.7,-.8,.36,7],[2.7,-.35,.17,8],[-2.65,-.6,.2,9],[-4.0,.9,.3,11],[1.6,-5.6,.3,14],[-5,-3.8,.6,16]].forEach(([x,z,s,q])=>add(boulder(s,q%2?ST:ST2,{seed:q,at:[x,h(x,z)+s*.15,z]})));
  /* beach grass, shells, stones */
  add(meadow(46,q=>{const s=q()<.5?-1:1,x=s*(2.9+2.6*q()),z=1.6-4.2*q();return [x,z,.35+.45*q(),h(x,z)-.03];},q=>['#8a7a48','#a8894c','#6f6a48'][Math.floor(q*2.99)],{seed:4,n:10,r:.12,w:.014,tip:'#f0c070',lean:[-.25,0]}));
  for(let i=0;i<34;i++){const x=(r()-.5)*7,z=3.6-6.6*r();if(Math.hypot(x,z)<1.5||z<shore(x)+.6)continue;add(place(shellBit(0,0,.06+.06*r(),['#f6dcc6','#eaa58c','#fff0dc','#d98a8a'][i%4],0,'wmatte'),[x,h(x,z)+.004,z],[0,r()*6,0]));}
  const star=(x,z,s,a)=>{const v=[];for(let i=0;i<5;i++){const t=i/5*6.283+a,b=t+.63,c=t-.63;v.push(x,h(x,z)+.05,z,x+Math.cos(c)*s*.4,h(x,z)+.012,z+Math.sin(c)*s*.4,x+Math.cos(t)*s,h(x,z)+.014,z+Math.sin(t)*s,x,h(x,z)+.05,z,x+Math.cos(t)*s,h(x,z)+.014,z+Math.sin(t)*s,x+Math.cos(b)*s*.4,h(x,z)+.012,z+Math.sin(b)*s*.4);}add(W(geo(v),'#e0603e',{jit:.12}));};star(-1.95,1.7,.17,.4);star(2.25,.9,.15,1.2);
  add(litter(260,q=>{const x=(q()-.5)*9,z=4-7.6*q();return z<shore(x)+.5?null:[x,z,h(x,z)];},['#f0c498','#8a6068','#ffe6cf'],{s:.018,seed:6,y:.008}));
  /* two fire bowls: the last evening */
  [[-1.85,-2.5,2],[1.75,-3.1,5]].forEach(([x,z,s])=>{add(W(loft([{y:-.1,rx:.2,rz:.2},{y:.10,rx:.16,rz:.16},{y:.16,rx:.08,rz:.08},{y:.5,rx:.07,rz:.07},{y:.58,rx:.2,rz:.2},{y:.74,rx:.30,rz:.30}],{n:8}),ST,{at:[x,h(x,z),z],seed:s}),flame([x,.70+h(x,z),z],.22,{seed:s}),halo(x,.95,z+.3,.5,.5,'#ff7a2a',.28));});
  add(lamp([-1.85,1.05,-2.1],'#ff9540',4,3.5),lamp([1.75,1.05,-2.7],'#ff9540',4,3.5));
  add(spot(1.6,-4.0,1.8,1.2,'#ffb060',.30,.03));
  return {root:g};}
