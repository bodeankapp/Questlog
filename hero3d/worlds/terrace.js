/* Sunset Terrace: a tiled temple terrace high above a valley of mist, the sun going down between rock pillars. */
import {THREE,rng,rock,mesh,group,W,metal,glow,flat,sky,disc,halo,mist,cloud,ridge,peaks,terrain,boulder,bush,branches,leaves,lantern,pagoda,fall,slab,litter,karst,balustrade,banner,fern,lamp,motes,live,pebbles,noise,mix,smooth,k,at,box,pine,spot,top,loft,plate,poly,tube,flame} from './_kit.js';
const T1='#9a6c5c',T2='#875650',T3='#a87c68',IN='#6b2f3c',PINK=['#ff9fc0','#e9729f','#ffc3cf'];
export const look={key:['#ffb469',4.3,[4.4,4.0,-5.2]],fill:['#ffdcc8',2.55,[-3.8,3.4,5]],rim:['#ff8f4d',3.6,[3.2,3.0,-4.2]],rim2:['#c47dff',1.8,[-4,2.4,-4]],sky:'#e8a4c4',ground:'#9a5a4c',hemi:1.0,exp:1.05,amb:'#5f4358',edge:'#b56a5a',
  shade:['#2a0d24',.55],pool:.6,reflect:.07,haze:['#f08d7c',12,70],top:.36,low:.42};
const L=[.75,.5,.35];
export function near(){return live([litter(34,r=>{const a=r()*6.283,d=.5+1.1*r();return [Math.cos(a)*d,Math.sin(a)*d];},PINK,{s:.034,seed:3,kind:'matte'}),...pebbles(5,[T2,T1],{seed:4,s:.018})],
    motes(13,{color:PINK,kind:'matte',size:.024,shape:.4,box:[2.6,3.6,1.5],dir:[-.2,-.19,0],wob:.28,seed:8,flick:0}));}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(3);
  add(sky([[.8,'#f7a27c'],[1.7,'#ffb27a'],[2.2,'#ff9674'],[2.8,'#ee6f86'],[3.5,'#a34a92'],[4.7,'#4d2c70']],{side:[['#ffe6a0',.8,1.15,2.42,1.3,.9],['#ff7f6a',.4,1.2,2.3,3.6,1.0]]}));
  add(disc(1.15,2.62,.40,'#ffe9a8',{shine:true}),halo(1.15,2.62,-116,2.0,1.6,'#ff9a4a',.6),halo(1.15,2.62,-115.5,.85,.85,'#ffe0a0',.6));
  [[-3.4,2.95,2.6,.34],[-1.1,3.35,2.0,.22],[2.9,3.25,2.4,.34],[2.4,2.33,1.5,.13],[-.6,2.48,1.9,.15],[-3.9,3.65,2.0,.24],[4.3,2.7,1.7,.26]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#ffbf8a','#b0538f',{n:11,seed:i+2,L:[.35,-.35,.6],base:'#ffcf92',flatten:.6})));
  const p1=peaks(1.95,.75,.8,6);add(ridge(-95,x=>p1(x)-.45*Math.exp(-((x-1.1)**2)/.7),'#ffa884','#b05a8c',{base:'#ffab80',L,seed:2,foot:1.3,n:84,rows:8,depth:.8}),mist(-90,1.7,2.3,'#ffbc8c',.65,{seed:3,lower:.7}));
  /* pillars of rock in the mist, three rows, darker and more violet when near */
  [[-4.4,2.7,.7],[-3.3,2.5,.5],[-.75,2.42,.36],[.35,2.30,.34],[1.95,2.52,.42],[2.6,2.85,.6],[3.8,2.55,.6],[4.7,2.9,.7]].forEach(([x,y,w],i)=>add(karst(x,.7,y,w,-60,'#f59488','#8f4b8c',{base:'#ffab84',L,seed:i+2,green:'#b96a83'})));add(mist(-54,1.25,2.0,'#ffb68a',.75,{seed:4,lower:.8}));
  const P=(px,py,z,s,f,o)=>pagoda(at(px,py,z),s*k(z),f,{wall:['#ffd0a0','#8c5377',L],roof:['#e3736a','#5c2c5e',L],trim:['#94405a','#4c2148',L],win:'#ffa23f'},{seed:7,rot:-.5,...o});
  [[-3.9,2.35,.75,5],[-2.0,2.12,.95,6],[1.75,1.75,.42,8],[2.55,2.0,.62,9],[4.1,2.45,.9,11],[.75,1.55,.32,12]].forEach(([x,y,w,s],i)=>add(karst(x,.3,y,w,-34,'#e57f80','#653a78',{base:'#f09280',L,seed:s,green:'#8d5a78',taper:.8})));
  add(P(2.55,1.98,-34,.34,3),P(1.75,1.73,-34,.22,2),P(-3.95,2.32,-34,.42,3));
  for(let i=0;i<9;i++){const u=i/8,x=2.0+.36*u;add(W(box(.05*k(-33),.03*k(-33),.4),'#b0626a',{at:at(x-.03,1.76+.18*u-.05*Math.sin(u*3.14),-33)}));}
  add(fall(at(-2.3,0,-31)[0],at(0,1.95,-31)[1],at(0,.9,-31)[1],-31,.10*k(-31),{light:'#ffe9d8',shade:'#d58fae',seed:3}),fall(at(2.72,0,-31)[0],at(0,1.85,-31)[1],at(0,.9,-31)[1],-31,.08*k(-31),{light:'#ffe9d8',shade:'#d58fae',seed:5}));
  add(mist(-29,1.05,1.75,'#ff9f86',.8,{seed:7,lower:.7}));
  /* the temple hill on the left, close */
  add(karst(-2.35,-.2,2.0,1.5,-19,'#cf6f78','#47295f',{base:'#c06a7c',L,seed:23,green:'#6f5a62',taper:.86}),karst(-3.5,-.2,2.45,1.5,-20,'#cf6f78','#47295f',{base:'#c06a7c',L,seed:27,green:'#6f5a62',taper:.86}),P(-2.3,1.93,-19,.66,4),P(-3.45,2.38,-20,.5,3,{seed:9}),P(-1.72,1.88,-18.6,.22,2,{seed:4}));add(halo(-2.3,2.3,-17,.7,.6,'#ff8a3a',.22));
  add(fall(at(-1.80,0,-16.5)[0],at(0,1.75,-16.5)[1],at(0,.2,-16.5)[1],-16.5,.13*k(-16.5),{light:'#fff0e4',shade:'#cf86b0',seed:8}));
  for(let i=0;i<16;i++){const x=-3.9+2.4*r();add(leaves([at(x,1.95+.35*smooth(-2.6,-3.4,x)-.12*r(),-17.5+r())],i%4?'#d25a86':'#7a5a5e',{size:.42,seed:i,light:i%4?'#ffab9e':'#c08a72',loose:30,leaf:.12}));}
  add(mist(-14,.35,1.05,'#f58f86',.75,{seed:9,lower:.8}));
  /* terrace: big square tiles with dark red inlay, worn and slightly uneven away from the hero */
  const sz=.92,x0=-sz*7.5;for(let j=0;j<9;j++)for(let i=0;i<15;i++){const x=x0+(i+.5)*sz,z=4.9-(j+.5)*sz;if(z<-3||Math.abs(x)>1.05*(8-z)*.78)continue;const e=sz/2-.014,c=.13,q=r(),nr=Math.hypot(x,z)<1.9,pts=(o)=>[[-e+o,-e+c+o*.4],[-e+c+o*.4,-e+o],[e-c-o*.4,-e+o],[e-o,-e+c+o*.4],[e-o,e-c-o*.4],[e-c-o*.4,e-o],[-e+c+o*.4,e-o],[-e+o,e-c-o*.4]].reverse();
    add(W(loft([{y:-.2,pts:pts(0)},{y:-.018,pts:pts(0)},{y:0,pts:pts(.022)}]),(i+j)%2?mix(T1,T3,q*.8):mix(T2,T1,q*.7),{seed:i*17+j,jit:.05,grad:.05,at:[x,nr?-.003:-.004-r()*.012,z],rot:nr?[0,0,0]:[(r()-.5)*.008,0,(r()-.5)*.008]}));
    const d=.168;add(W(loft([{y:-.2,rx:d,rz:d},{y:-.02,rx:d,rz:d},{y:-.003,rx:d-.02,rz:d-.02}],{n:4}),IN,{seed:i+j*5,jit:.08,at:[x-sz/2,-.004,z-sz/2],grad:.05}));}
  add(W(box(14,.3,9),'#4a2a38',{at:[0,-.19,1]}));
  add(slab(12,.12,.55,'#c08d70',[0,.0,-3.25],{seed:2}),balustrade(-5.6,5.6,-3.25,.78,'#c4937a',{cap:'#d9ab88',step:1.24,seed:4}));
  /* banners, bowls of fire, tree */
  const pole=(x,z,s)=>{add(W(tube([[0,0,0,.055],[0,3.35,0,.045]],{n:6}),'#7a4a36',{at:[x,0,z]}),slab(.36,.22,.36,'#a87a66',[x,.11,z]),metal(tube([[0,0,0,.05],[0,.1,0,.075],[0,.3,0,0]],{n:6}),'#e0a848',{at:[x,3.33,z]}),W(tube([[-.42,0,0,.028],[.42,0,0,.028]],{n:5}),'#7a4a36',{at:[x,3.12,z]}),banner([x,3.10,z+.05],.60,1.75,'#b03040',{seed:s,pole:false,trim:'#f0b04c'}));};
  pole(-2.95,-2.35,3);pole(2.95,-2.35,6);pole(4.7,-2.0,8);
  [[-1.75,-2.7,2],[1.80,-2.7,5]].forEach(([x,z,s])=>{add(W(loft([{y:0,rx:.20,rz:.20},{y:.08,rx:.18,rz:.18},{y:.14,rx:.08,rz:.08},{y:.52,rx:.07,rz:.07},{y:.60,rx:.20,rz:.20},{y:.76,rx:.30,rz:.30}],{n:8}),'#8d6152',{at:[x,0,z],seed:s}),flame([x,.74,z],.24,{seed:s}),halo(x,.98,z+.3,.5,.5,'#ff7a2a',.30));});
  add(lamp([-1.75,1.05,-2.3],'#ff9540',4,3.5),lamp([1.8,1.05,-2.3],'#ff9540',4,3.5));
  const T=branches([3.95,0,-1.5],{seed:15,l:1.35,w:.19,depth:4,color:'#5b3540',spread:.8,up:.35,bend:[-.10,0,.02]});add(T.g,leaves(T.tips,'#e0668f',{size:.44,seed:4,light:'#ffc0b4',loose:70,leaf:.085}));
  add(W(loft([{y:0,rx:.62,rz:.62},{y:.30,rx:.70,rz:.70},{y:.36,rx:.72,rz:.72},{y:.36,rx:.6,rz:.6}],{n:8,sq:0}),'#a87662',{at:[3.95,0,-1.5],seed:3}),bush(3.8,-1.3,.42,'#8a6a4e',{seed:5,light:'#d9a06a',y:.25}));
  [[-3.75,-1.5,.5,4],[-4.4,-.9,.42,6]].forEach(([x,z,s,q])=>{add(W(loft([{y:0,rx:s*.62,rz:s*.62},{y:s*.7,rx:s*.85,rz:s*.85},{y:s*.8,rx:s*.9,rz:s*.9},{y:s*.8,rx:s*.7,rz:s*.7}],{n:8}),'#8c4a48',{at:[x,0,z],seed:q}),bush(x,z,s*.85,'#d9628c',{seed:q,light:'#ffb4b0',y:s*.75}));});
  add(litter(300,q=>{const x=(q()+q()-1)*4.6+.6,z=3.8-7*q();return Math.hypot(x,z)<.5||z<-2.9?null:[x,z];},PINK,{s:.036,seed:6,y:.010}));
  return {root:g};}
