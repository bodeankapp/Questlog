/* Aurora: northern lights over a frozen lake, snowy pines, a small hut with a warm window */
import * as K from './_kit.js';import * as O from './_o.js';
const {at,k,mix,noise}=K,HZ='#1f5a6e';
export const look={key:['#a0ffd8',2.7,[-3.0,5,-2.6]],fill:['#7c98d8',2.0,[3,2,5]],rim:['#7affc4',3.0,[-1.6,3.8,-4.6]],rim2:['#b080ff',2.0,[4,2,-3.5]],sky:'#6cc4b8',ground:'#2c4a6a',hemi:.95,exp:1.08,shade:['#02101c',.45],pool:.55,amb:'#283c54',edge:'#4a90a0',haze:[HZ,12,64],reach:14,bloom:.8,top:.2,low:.35};
export function build(){const g=O.G(),N=noise(17),r=K.rng(41),SN='#c8dcec';
  g.add(K.sky([[1.2,'#2a7a80'],[1.9,'#185a6c'],[2.8,'#0e3452'],[3.8,'#0a1e3e'],[5,'#070f28']],{side:[['#2ab890',.45,-.8,2.6,1.8,.9],['#5a3aa0',.4,2.2,3.3,1.4,.9]]}),K.stars(150,{y0:2.0,size:.010}));
  g.add(O.curtain([[-5,2.5],[-3.4,2.85],[-2.2,2.25],[-1.0,2.55],[-.2,2.2],[.9,2.6],[1.8,2.3],[3.2,2.75],[5,2.4]],2.0,['#c8ffd8','#3cf09a','#3a60d8'],1.0,{seed:2,n:260}),O.curtain([[-4.5,3.0],[-2.4,3.35],[-.9,2.95],[.6,3.3],[2.0,2.95],[3.6,3.35],[5,3.0]],1.3,['#7affc0','#30c8b0','#9a4ce0'],.75,{seed:5,z:-102,n:220}),O.curtain([[.2,2.15],[1.2,2.4],[2.1,2.1],[3.4,2.35],[4.4,2.1]],1.1,['#ff9ad8','#a45cf0','#4a3ac0'],.6,{seed:9,z:-104,n:110}));
  g.add(K.ridge(-92,O.peaks([[-3.9,2.5,1],[-2.7,2.7,.9],[-1.7,2.35,.7],[-.6,2.15,.6],[.6,2.25,.6],[1.6,2.5,.8],[2.7,2.75,.9],[4,2.5,1]],1.7,{seed:4,p:.95,rough:.07}),'#7cd0c8','#1c4c6e',{base:'#3a8c94',foot:1.45,n:140,rows:8,L:[-.4,.75,.2],seed:4,baseTo:.55}));
  g.add(K.mist(-84,1.62,2.05,'#4cc0a8',.55,{seed:4}));
  const q=K.rng(5);for(let i=0;i<40;i++){const px=-5.2+10.4*(i+q()*.8)/40,z=-44-8*q(),w=at(px,1.56,z);g.add(K.pine(w[0],z,(.35+.4*q()+.25*Math.min(2.5,Math.abs(px))*.5)*k(z),'#2f6c74',{y:w[1],seed:i,flatTo:['#174458',[-.4,.8,.3],'#3a8c90']}));}
  const shore=(x)=>-3.6+.8*N(x*.45,3)-.9*K.smooth(1.2,4,Math.abs(x)),H=(x,z)=>K.free0(x,z,1.7,3.6)*(.14*N(x*.5,z*.5)+.3*K.smooth(2,5,Math.abs(x)))-.55*K.smooth(-.2,1.3,shore(x)-z)*(1-K.smooth(-24,-30,z));
  g.add(K.terrain({h:(x,z)=>H(x,z)+(z<-26?.5*K.smooth(-26,-34,z):0),z1:-60,seed:4,jit:.05,color:(x,z,y,s,t)=>{const n=N(x*.7,z*.9);return n>.25?mix('#94b4d4','#b8d4e8',t):n<-.25?mix('#6c90bc','#88a8cc',t):mix('#80a4c8','#a4c4dc',t);}}));
  g.add(K.water({y:-.20,z0:-2.4,z1:-33,tint:'#2c7088',refl:.72,rough:.012,streak:3,glint:'#bff0f0'}));
  /* cracks and snow patches on the ice */
  for(let i=0;i<9;i++){let x=-7+14*r(),z=-5.5-9*r();const l=[];for(let j=0;j<5;j++){l.push([x,-.19,z,.022]);x+=(r()-.4)*1.5;z-=(r()-.45)*1.2;}g.add(K.W(K.tube(l,{n:3,flat:.3}),'#d0f4f4',{seed:i}));}
  for(let i=0;i<16;i++){const x=-9+18*r(),z=-5-16*r(),a=.3+.9*r();g.add(K.W(K.poly(Array.from({length:8},(_,j)=>{const b=-j*.785;return [Math.cos(b)*a*(.7+.5*r())*1.6,Math.sin(b)*a*(.6+.5*r())*.7];})),'#b8d4e4',{at:[x,-.185,z],rot:[Math.PI/2,0,0],seed:i,jit:.06}));}
  /* hut on the right */
  {const z=-7.8,p=at(1.85,O.gy(z),z),w=K.group();const W=K.W,LOG='#6a4a40';w.add(K.slab(2.3,.35,1.9,'#7e96a8',[0,0,0]));for(let i=0;i<6;i++){w.add(W(K.tube([[-1.05,.30+i*.2,.80,.11],[1.05,.30+i*.2,.80,.11]],{n:7,seed:i}),LOG,{seed:i,jit:.13}));[-1,1].forEach(s=>w.add(W(K.tube([[s*.95,.30+i*.2,.98,.11],[s*.95,.30+i*.2,-.9,.11]],{n:7,seed:i+9}),LOG,{seed:i+4,jit:.13})));}
    w.add(W(K.plate([[-1.02,1.36],[1.02,1.36],[0,2.25]],.1),LOG,{at:[0,0,.78],seed:3}),K.slab(.52,.86,.08,'#4a3030',[-.42,.72,.91]),K.glow(K.box(.52,.42,.04),'#ffc45a',{at:[.42,.92,.93]}),K.glow(K.box(.22,.20,.04),'#ffd880',{at:[0,1.66,.86]}));[[.42,.92,.03,.44],[.42,.92,.54,.03]].forEach(([x,y,a,b])=>w.add(K.slab(a,b,.05,'#4a3030',[x,y,.955])));[[.42,.69,.62,.07],[.42,1.16,.62,.06]].forEach(([x,y,a,b])=>w.add(K.slab(a,b,.14,SN,[x,y,.97])));
    [-1,1].forEach(s=>{const m=K.box(1.62,.10,2.5),n=K.box(1.60,.20,2.55,{top:.93});w.add(W(m,'#5a3c3c',{at:[s*.62,1.86,.05],rot:[0,0,-s*.74]}),W(n,SN,{at:[s*.67,1.98,.05],rot:[0,0,-s*.74],jit:.05,seed:4+s}));});for(let i=0;i<9;i++)w.add(W(K.tube([[0,0,0,.035],[0,-.14-.16*r(),0,0]],{n:4}),'#a8e4f0',{at:[(i<5?-1:1)*(.15+.27*(i%5)),2.35-.245*(i%5)-.1,1.30],kind:'wmetal'}));
    w.add(K.slab(.34,.8,.34,'#7c8494',[.6,2.4,-.3]),K.slab(.42,.12,.42,SN,[.6,2.84,-.3]));w.position.set(...p);w.position.y=-.02;w.rotation.y=-.38;g.add(w);g.add(K.lamp([p[0]-.15,.9,z+1.7],'#ff9c40',10,5),K.spot(p[0]-.3,z+2.0,1.5,1.0,'#ffa040',.5,.06),K.halo(1.95,1.42,z+1.3,.45,.36,'#ffa040',.35));for(let i=0;i<4;i++)g.add(K.halo(2.21+.05*i,2.78+.22*i,z-.4,.11+.05*i,.13+.04*i,'#a8d0d8',.28-.04*i,{add:false}));}
  /* snowy pines */
  [[-2.35,-4.3,4.6,1],[-3.1,-3.0,4.2,2],[-1.85,-7.5,4.4,3],[2.95,-5.2,5.2,4],[-3.9,-5.4,6,5],[3.7,-3.4,4.6,6],[2.55,-9.5,6,7],[-2.75,-9.5,5.6,8]].forEach(([px,z,h,s])=>{const x=px*k(z);g.add(K.pine(x,z,h,'#2c5c62',{y:H(x,z)-.05,seed:s,snow:'#d4e8f0',fat:1.05}));});
  /* ice shards and snowed stones */
  [[-1.7,-2.4,.75,.15,[-.25,.05]],[-1.95,-2.55,.5,.12,[-.55,0]],[-1.5,-2.5,.42,.10,[.3,0]],[2.15,-1.9,.6,.14,[.25,0]],[2.4,-1.8,.38,.11,[.6,0]],[-2.7,.4,.55,.13,[-.3,0]]].forEach(([x,z,h,w,l],i)=>g.add(K.crystal(x,z,h,'#7ce4e0',{r:w,lean:l,seed:i+1,y:H(x,z)})));
  [[2.35,-.3,.36,2],[-2.3,1.2,.42,3],[2.8,1.6,.45,4],[-1.35,-3.4,.3,5],[1.5,-3.3,.3,6],[-3.2,-1.2,.5,7]].forEach(([x,z,s,e])=>{const m=O.stone(s,'#5a7690',{seed:e,at:[x,H(x,z),z],moss:'#d4e6f0'});g.add(m);});
  /* footprints and small drifts */
  for(let i=0;i<7;i++)g.add(K.W(K.poly(Array.from({length:7},(_,j)=>[Math.cos(-j*.9)*.10,Math.sin(-j*.9)*.17])),'#7c9cbc',{at:[.45+.16*i+(i%2?.14:-.14),.006+H(.45+.16*i,-1.3-.42*i),-1.3-.42*i],rot:[Math.PI/2,0,-.35],jit:.03}));
  for(let i=0;i<60;i++){const x=-3.5+7*r(),z=2.6-6*r();if(Math.hypot(x,z)>1)g.add(K.W(K.gem(.03+.03*r(),.4),'#dcecf4',{at:[x,H(x,z)+.01,z],rot:[r(),r()*3,0],seed:i}));}
  g.add(K.spot(-1.2,-1.5,4,2.6,'#4cf0a8',.16),K.spot(2.4,.6,2.4,1.8,'#8a6cf0',.14));
  return {root:g};}
export const near=()=>K.live(K.pebbles(12,['#c4dcec','#a4c4dc'],{s:.03,r0:.9,r1:1.5}),K.motes(22,{color:['#f0faff','#c8e8f4'],size:.013,shape:1,kind:'matte',dir:[.05,-.18,0],wob:.15,flick:0,seed:3}));
