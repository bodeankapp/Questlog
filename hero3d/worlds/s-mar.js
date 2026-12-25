/* Windmill Hill: green March hills with old mills. On the left the storm still rages, on the right the sky opens and a rainbow stands. */
import {THREE,rng,geo,box,loft,rock,plate,mesh,group,place,W,metal,glow,flat,sky,halo,mist,beam,cloud,ridge,terrain,boulder,tuft,meadow,flower,bush,litter,lamp,spot,motes,live,pebbles,noise,mix,smooth,free0,k,at,slab,tube,poly} from './_kit.js';
const G1='#4f8030',G2='#38662c',G3='#74a038',PATH='#94744a',PATH2='#745a3a';
export const look={key:['#ffe2a0',3.7,[4.6,4.4,-3.4]],fill:['#e6ecf2',2.35,[-3,3.6,5]],rim:['#ffe08a',3.0,[3.4,3,-4]],rim2:['#8fb0ff',2.3,[-4,2.6,-3.6]],sky:'#a9c4da',ground:'#6f8a45',hemi:.95,exp:1.04,amb:'#2c3a44',edge:'#7f9a5a',
  shade:['#12200f',.5],pool:.5,haze:['#a3b8a4',13,85],top:.40,low:.34};
const L=[.75,.55,.35],path=z=>.0+1.5*smooth(-1.5,-9,z)-2.6*smooth(-9,-24,z);
const DAF=['#ffd83d','#ffe98a','#ffffff'];
export function near(){const r=rng(3),q=[];for(let i=0;i<17;i++){const a=(i/17)*3.6-.25,d=1.02+.32*r();q.push(tuft(Math.cos(a)*d,Math.sin(a)*d,.10+.09*r(),i%3?G2:G1,{n:6,seed:i,w:.013,tip:G3,kind:'matte'}));}
  return live([...q,...[[-1.22,.55],[1.42,.95],[-.85,1.12]].map(([x,z],i)=>flower(x,z,.15,DAF[i%2],{kind:'matte',seed:i+2,s:.036,stem:'#4f7a34',mid:'#f0a020'})),...pebbles(6,[PATH,PATH2],{seed:4,s:.022})],
    motes(12,{color:['#ffffff','#f4f1cf','#ffe98a'],kind:'matte',size:.017,shape:.5,box:[2.6,3.2,1.5],dir:[.24,-.05,0],wob:.24,seed:8,flick:0}));}
/* tower mill at p, s = size; turn = angle of the sails, face = rotation; lit = painted colours or null */
function mill(p,s,{turn=.4,face=.35,seed=1,wall='#cdbd9c',wood='#5f4a3a',cap='#7c4436',far=null,rag=.2}={}){const g=new THREE.Group(),r=rng(seed),M=(q,c,o={})=>{const m=far?flat(q,mix(c,far[0],far[2]),mix(mix(c,'#25304a',.45),far[1],far[2]),{L,jit:.04,seed:seed+(o.seed||0),at:o.at,rot:o.rot}):W(q,c,o);return m;};
  const T=[[0,.62],[.5,.56],[1.0,.50],[1.5,.44],[2.0,.38],[2.3,.35]];g.add(M(loft(T.map(([y,q])=>({y,rx:q,rz:q})),{n:8,rot:.39,jag:.02,seed}),wall,{seed,jit:.1,grad:.25}));
  if(!far){const bricks=26;for(let i=0;i<bricks;i++){const a=r()*3.6-.3,y=.2+r()*2,q=.625-.12*y+.0;g.add(M(box(.17,.09,.05),i%3?'#b7a27e':'#94866f',{at:[Math.cos(a)*q*.955,y,Math.sin(a)*q*.955],rot:[0,1.57-a,0],seed:i}));}}
  /* gallery */
  g.add(M(loft([{y:.98,rx:.52,rz:.52},{y:1.03,rx:.78,rz:.78},{y:1.07,rx:.78,rz:.78}],{n:12}),wood,{seed:4}));for(let i=0;i<12;i++){const a=i/12*6.283;g.add(M(box(.025,.24,.025),wood,{at:[Math.cos(a)*.74,1.18,Math.sin(a)*.74]}));}g.add(M(new THREE.TorusGeometry(.74,.016,4,12),wood,{at:[0,1.3,0],rot:[1.57,0,0]}));
  /* door, windows */
  const win=(a,y,w,h,q)=>{const x=Math.sin(a)*q,z=Math.cos(a)*q;g.add(M(box(w*1.35,h*1.22,.06),wood,{at:[x,y,z],rot:[0,a,0]}),place(glow(box(w,h,.08),'#ffc766'),[x*1.005,y,z*1.005],[0,a,0]));if(!far)g.add(M(box(.018,h,.1),wood,{at:[x*1.01,y,z*1.01],rot:[0,a,0]}),M(box(w,.018,.1),wood,{at:[x*1.01,y,z*1.01],rot:[0,a,0]}));};win(.0,1.52,.14,.2,.415);win(-.5,.62,.13,.18,.535);g.add(M(box(.34,.62,.08),wood,{at:[.12,.31,.585],rot:[0,.2,0]}),M(box(.25,.54,.1),'#8a4a34',{at:[.12,.28,.59],rot:[0,.2,0],seed:2}));
  /* boat-shaped cap */
  g.add(M(loft([{y:2.28,rx:.41,rz:.46},{y:2.42,rx:.42,rz:.50},{y:2.64,rx:.30,rz:.42},{y:2.80,rx:.10,rz:.30},{y:2.84,rx:.02,rz:.2}],{n:9,jag:.03,seed}),cap,{seed:8,jit:.13}),M(tube([[0,2.5,.3,.07],[0,2.54,.72,.055]],{n:6}),wood),M(tube([[0,2.4,-.35,.03],[0,1.25,-.95,.03]],{n:4}),wood));
  /* four sails: stock, lattice, torn cloth */
  const S=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Group(),n=8;b.add(M(tube([[0,0,0,.035],[0,1.72,0,.018]],{n:4}),wood));for(let j=0;j<n;j++)b.add(M(box(.36,.02,.02),wood,{at:[.12,.36+j*.18,.0]}));for(const x of [-.05,.29])b.add(M(box(.02,1.32,.02),wood,{at:[x,1.0,0]}));
    for(let j=0;j<n-1;j++)for(let q=0;q<2;q++)if(r()>rag)b.add(M(box(.155,.165,.012),q+j&1?'#efe4c8':'#dccfae',{at:[.04+q*.165,.45+j*.18,-.022],seed:j+q*9,jit:.06}));b.rotation.set(0,.0,turn+i*Math.PI/2);S.add(b);}S.add(M(rock(.09,2,.1),'#b08a45',{at:[0,0,.05]}));place(S,[0,2.54,.72]);g.add(S);
  place(g,p,[0,face,0],s);return g;}
function fence(P,h,seed,broken=[]){const g=new THREE.Group(),r=rng(seed);P.forEach((p,i)=>{g.add(W(tube([[0,-.2,0,.055],[(r()-.5)*.1,h*(.95+.15*r()),(r()-.5)*.06,.045]],{n:5}),'#7a6148',{at:p,seed:i}));const n=P[i+1];if(!n)return;for(const y of [.42,.78]){if(broken.includes(i)&&y>.5)continue;const a=[p[0],p[1]+h*y,p[2]+.05],b=[n[0],n[1]+h*(y+(broken.includes(i)?-.35:.02)),n[2]+.05];g.add(W(tube([[...a,.032],[...b,.028]],{n:4}),'#8f7658',{seed:i}));}});return g;}
/* small sheep grazing */
function sheep(x,y,z,s,rot,seed){const g=new THREE.Group();[[0,.42,0,.27],[.2,.44,0,.23],[-.2,.43,.02,.23],[.05,.52,.1,.2],[-.08,.52,-.08,.2]].forEach((p,i)=>g.add(W(new THREE.IcosahedronGeometry(p[3],1),i%2?'#efe9da':'#ddd5c4',{at:p.slice(0,3),seed:i,jit:.06})));[[.17,.1],[-.17,.1],[.17,-.1],[-.17,-.1]].forEach(p=>g.add(W(box(.055,.26,.055),'#4a4046',{at:[p[0],.13,p[1]]})));g.add(W(loft([{y:0,rx:.07,rz:.06},{y:.13,rx:.09,rz:.08},{y:.22,rx:.05,rz:.05}],{n:6}),'#4a4046',{at:[.43,.24,.03],rot:[0,0,-.5]}));return place(g,[x,y,z],[0,rot,0],s);}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(6);
  add(sky([[.9,'#c9d8cf'],[1.9,'#d9e2cf'],[2.5,'#a8c6d2'],[3.3,'#6d9ab8'],[4.7,'#31506f']],{side:[['#2b3350',.93,-4.4,3.4,3.3,2.4],['#3f4a68',.75,-2.6,2.7,1.9,1.5],['#fff0b8',.75,3.5,2.7,2.3,1.6]]}));
  add(halo(3.6,3.0,-117,2.6,2.0,'#ffe9a0',.45));
  /* rainbow: soft bands, foot behind the far hills on the right, dying away in the storm */
  {const Z=-104,K=k(Z),v=[],c=[],cols=['#e8556a','#f08a48','#f6d052','#74c06a','#4c9fd8','#7a62c4'],cx=1.35,cy=.75,R0=2.75,w=.062,n=60;for(let b=0;b<6;b++)for(let i=0;i<n;i++){const a0=.12+(i/n)*2.55,a1=.12+((i+1)/n)*2.55,P=(a,q)=>{const p=at(cx+Math.cos(a)*q,cy+Math.sin(a)*q,Z);return p;},f=a=>.50*smooth(.12,.45,a)*(1-smooth(1.55,2.5,a)),ro=R0-b*w,ri=ro-w*1.05,C=new THREE.Color(cols[b]),t=[[a0,ro],[a1,ro],[a1,ri],[a0,ro],[a1,ri],[a0,ri]];t.forEach(([a,q])=>{v.push(...P(a,q));c.push(C.r,C.g,C.b,f(a));});}
    const q=geo(v);q.setAttribute('color',new THREE.Float32BufferAttribute(c,4));const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,toneMapped:false,fog:false,side:THREE.DoubleSide}));m.userData.k='haze';m.renderOrder=-104;add(m);}
  /* clouds: a wall of storm on the left, torn white ones on the right */
  [[-4.4,3.95,3.6,.75],[-2.7,4.15,3.0,.58],[-4.6,3.2,2.6,.6],[-3.1,3.35,2.2,.46],[-1.55,3.75,1.7,.36],[-3.9,2.75,1.8,.3]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-100+i,w,h,['#7482a0','#66739a','#5d6a8c'][i%3],'#262c47',{n:12,seed:i+3,L:[.7,-.05,.5],base:'#3a4364',flatten:.62})));
  [[3.3,3.45,1.7,.26],[4.5,2.85,1.5,.24],[2.35,2.62,1.0,.13],[1.0,4.25,1.6,.2]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-99+i,w,h,'#fff6e0','#a9bccb',{n:10,seed:i+20,L:[.6,.6,.4],base:'#cfd9da',flatten:.5})));
  /* lightning, two bolts */
  const bolt=(P,w)=>{const Z=-88;for(let i=0;i<P.length-1;i++){const a=at(P[i][0],P[i][1],Z),b=at(P[i+1][0],P[i+1][1],Z);add(glow(tube([[...a,w*k(Z)*(1-i/P.length*.6)],[...b,w*k(Z)*(1-(i+1)/P.length*.75)]],{n:4}),'#fff3a8'));}};
  bolt([[-3.35,3.25],[-3.15,2.98],[-3.32,2.80],[-3.02,2.48],[-3.14,2.34],[-2.95,2.02]],.020);bolt([[-3.02,2.48],[-2.82,2.36],[-2.86,2.26],[-2.70,2.14]],.010);bolt([[-4.55,2.9],[-4.4,2.65],[-4.5,2.5],[-4.32,2.15]],.012);add(halo(-3.15,2.8,-87,1.1,1.1,'#c9c4ff',.34),halo(-3.35,3.25,-86,.9,.45,'#fff0a0',.30));
  /* rain on the left */
  add(beam([-4.3,3.4],[-4.9,1.7],1.4,1.7,-80,'#7f90b8',.30),beam([-2.9,3.3],[-3.4,1.8],1.0,1.2,-80,'#7f90b8',.22));
  /* sun breaking through on the right */
  add(beam([4.6,4.5],[2.5,1.5],.30,1.0,-60,'#ffeeb0',.26),beam([4.9,4.3],[3.7,1.5],.24,.8,-59,'#ffeeb0',.24),beam([4.3,4.7],[1.3,1.6],.2,.7,-61,'#ffeeb0',.15));
  /* rolling hills, one behind the other; dark under the storm, bright under the sun */
  const hill=(z,y,a,f,s,l,d,b)=>{const n=noise(s);add(ridge(z,x=>y+a*n(x*f,2.1,2),l,d,{base:b,L:[.7,.6,.35],seed:s,foot:.9,n:70,rows:7,depth:.25,rough:.6,jit:.045}));};
  hill(-92,2.12,.22,.7,3,'#a9c4b0','#6f8f98','#c3d3c4');hill(-70,1.98,.22,.6,8,'#9cbf7c','#5b8478','#b6cba8');add(mist(-66,1.5,2.05,'#d5dfcc',.5,{seed:2,lower:.6}));hill(-46,1.80,.24,.55,12,'#7fa84a','#3a6238','#8fae6c');
  /* the hedges and trees of the farmland */
  for(let i=0;i<34;i++){const x=-5+10*r(),z=-44+r()*3,y=1.60+.14*r();add(flat(new THREE.IcosahedronGeometry((.035+.05*r())*k(z),0),mix('#7fa552','#4f7446',x<-1?.7:.1),x<0?'#2b4a3a':'#40663a',{L,seed:i,at:at(x,y,z),scale:[1.3,1,1]}));}
  /* far mills on the hills */
  const F=['#dfe8d2','#7f9a94',.42];add(mill(at(-1.55,1.72,-45),.30*k(-45),{far:F,face:.5,turn:.2,seed:4}),mill(at(2.95,1.70,-45),.25*k(-45),{far:F,face:-.3,turn:.7,seed:6}),mill(at(4.35,1.78,-45),.34*k(-45),{far:F,face:-.4,turn:.35,seed:9}));
  add(mist(-40,1.2,1.70,'#b9cc9c',.4,{seed:5,lower:.6}));
  /* ground: his hill, falling away, and the two mill hills */
  const M1=[-3.55,-9.5],M2=[4.4,-15],bump=(x,z,c,R,h)=>h*Math.exp(-(((x-c[0])/R)**2+((z-c[1])/(R*.9))**2)),H=(x,z)=>{const f=free0(x,z,1.7,4.2);return f*(.10*N(x*.5,z*.5,2)-.55*smooth(-4,-12,z)+.35*N(x*.12,z*.12,2)*smooth(3,14,-z)+bump(x,z,M1,3.3,1.75)+bump(x,z,M2,4.4,2.2)+.18*smooth(2.4,4.6,Math.abs(x))*smooth(3,0,z));},onP=(x,z)=>Math.abs(x-path(z)+.12*N(x*2,z*2))<(.52+.012*Math.max(0,-z))*(1-smooth(-22,-26,z));
  add(terrain({h:H,z0:5.6,z1:-42,cols:64,rows:120,x:.8,seed:4,jit:.10,rough:.02,color:(x,z,y,s,q)=>{const sun=smooth(-4,3.5,x*8/(8-z)+N(x*.3,z*.3)*1.2);if(onP(x,z)||Math.hypot(x*.9,z*1.15)<.95+.18*N(x*3,z*3))return mix(PATH2,PATH,q*.7+.3*sun);return mix(mix(mix(G2,'#22483a',.6),G1,q*.6),mix(G1,G3,.25+q*.6),sun*.85);}}));
  const mh=(x,z)=>H(x,z)-.12;add(mill([M1[0],mh(...M1),M1[1]],1.02*k(-9.5)*.62,{turn:.52,face:.52,seed:2}),mill([M2[0],mh(...M2),M2[1]],.88*k(-15)*.5,{turn:.25,face:-.42,seed:5,wall:'#d8c8a4',cap:'#5a6470',rag:.35}));
  add(halo(-3.55*.46,2.4,-8,.35,.35,'#ffb84a',.0));
  /* fences along the path, stones, sheep, flowers */
  add(fence([[-2.05,H(-2.05,-1.8),-1.8],[-1.75,H(-1.75,-3.3),-3.3],[-1.05,H(-1.05,-4.9),-4.9],[-.35,H(-.35,-6.6),-6.6]].map(p=>p),.62,3,[1]),fence([[2.25,H(2.25,-1.2),-1.2],[2.55,H(2.55,-2.9),-2.9],[3.0,H(3.0,-4.7),-4.7],[3.45,H(3.45,-6.6),-6.6],[3.4,H(3.4,-8.8),-8.8]],.62,5,[2]));
  [[-3.1,.2,.42],[-3.55,.75,.24],[3.35,.5,.36],[4.2,-.9,.5],[-4.4,-1.6,.55],[3.75,1.2,.18],[1.9,-3.2,.22]].forEach(([x,z,s],i)=>add(boulder(s,'#87887c',{seed:i+2,at:[x,H(x,z)+s*.22,z],moss:'#7fa048'})));
  [[4.0,-6.6,.72,2.8],[2.35,-8.0,.74,.3],[4.9,-8.2,.74,1.2],[-4.6,-5.2,.7,.4]].forEach(([x,z,s,q],i)=>add(sheep(x,H(x,z)-.03,z,s,q,i)));
  add(meadow(620,q=>{const z=4.4-15*Math.pow(q(),1.3),x=(q()*2-1)*.72*(8-z);return Math.hypot(x,z)<1.45||onP(x,z)?null:[x,z,(.13+.17*q())*(1+Math.max(0,-z)*.05),H(x,z)-.02];},(q,x)=>q<.45?G2:q<.8?G1:G3,{seed:7,n:7,r:.13,w:.017,lean:[.35,0]}));
  for(let i=0;i<120;i++){const z=3.6-9*r(),x=(r()*2-1)*.68*(8-z);if(Math.hypot(x,z)<1.6||onP(x,z))continue;add(flower(x,z,.17+.1*r(),DAF[Math.floor(r()*3)],{seed:i,s:.045,stem:'#4f7a34',mid:'#f0a020',y:H(x,z)-.02}));}
  add(bush(-4.9,-3.4,.75,'#48703a',{seed:3,light:'#7fa850',y:H(-4.9,-3.4)}),bush(5.1,-3.6,.8,'#6b9440',{seed:5,light:'#b8cf62',y:H(5.1,-3.6)}));
  /* puddles of the rain that has just passed */
  add(spot(2.6,1.6,1.6,.9,'#fff0a8',.16),spot(3.6,-3.4,2.2,1.4,'#fff0a8',.18));
  return {root:g};}
