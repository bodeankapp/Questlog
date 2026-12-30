/* The Last Dive (set Open Water, from Sunken Temple): on the sea floor the bow of a sunken ship towers behind the hero, light falls through the masts; a golden anchor lies where he let it go. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,beam,terrain,noise,mix,smooth,free0,at,k,spot,lamp,motes,live,pebbles,box,plate,tube,boulder,tuft,cloth,ring} from './_kit.js';
import {S,raw,chain,coin,GOLD,chest,hoard} from './_D.js';import {coral,brain,kelp,fish} from './temple.js';import {pic,rays} from './_S.js';
const N=noise(6);
import {trace,stand} from './_trace.js';
export const look={key:['#dff6ff',3.3,[-.8,6.4,-3.4]],fill:['#b0d8f4',2.0,[3.2,3.2,5]],rim:['#9fe4ff',3.8,[-3.6,4,-4]],rim2:['#c8f4ff',3.2,[3.8,4,-4]],sky:'#8cc8ec',ground:'#3a5c70',hemi:.95,exp:1.07,amb:'#1c4462',edge:'#2c7ca8',shade:['#021424',.58],pool:.6,haze:['#14557f',10,34],top:.40,low:.44,bloom:.85};
export function near(){const o=pebbles(10,['#a8b0a4','#7c8c94','#d8c8a0'],{seed:3});[[-1.0,.7,.2,'#2f7a7c'],[1.12,-.42,.22,'#3a8a84'],[-1.1,-.3,.22,'#2f6f78']].forEach(([x,z,h,c],i)=>o.push(tuft(x,z,h,c,{n:7,seed:i,r:.1,w:.024,tip:'#8fe0c8',kind:'matte'})));return live(o,motes(18,{color:['#d8f6ff','#f4fdff'],size:.020,shape:1,box:[2.6,3.5,1.5],dir:[0,.26,0],wob:.10,seed:4,flick:.3}));}
export function build(hv){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(8);
  add(sky([[1.0,'#0f4a72'],[1.9,'#17628f'],[2.7,'#2480ae'],[3.5,'#46a6cc'],[4.8,'#9fe4f0']],{side:[['#e4fdff',.8,0,4.7,1.5,1.6],['#072c4c',.65,4.4,2.2,2.0,1.7],['#072c4c',.65,-4.4,2.2,2.0,1.7]]}));
  add(rays(0,5.3,-60,22,.3,5.2,'#c8f6ff',.26,{seed:5,w:.55,a0:Math.PI+.15,a1:Math.PI*2-.15}));
  /* far rocks */
  [[-3.4,2.7,.5,3],[-2.6,2.1,.35,4],[2.8,2.3,.4,5],[3.6,2.9,.55,6]].forEach(([x,h,w,s])=>{const z=-34,q=k(z);add(flat(loft([0,.3,.6,.85,1].map((u,j)=>({y:u*(h-1)*q,rx:w*q*[1.3,1,.8,.55,.2][j],rz:w*q*[1.3,1,.8,.55,.2][j],x:.1*q*Math.sin(j*2+s)})),{n:9,jag:.18,seed:s}),'#2f80a4','#14507a',{L:[0,.9,.3],at:at(x,1,z),base:'#1c6490'}));});add(mist(-30,1.3,2.1,'#1c6c98',.6,{seed:2}));
  /* the ship: bow towards us, leaning a little. Picture units at z */
  {const z=-9,Q=pic(z),B=group(),q=rng(5),ny=13,nx=12,Hh=3.25,W0=v=>.10+1.62*Math.pow(v,.62),P=(s,i,j)=>{const u=i/nx,v=j/ny,x=W0(v)*Math.pow(u,.72),y=-.25+Hh*v+.35*Math.pow(1-u,2)*v;return [s*x,y,1.35*(1-u)*(.45+.55*v)-1.4*u];};
    [-1,1].forEach(s=>{const v=[],c=[],hole=(x,y)=>s>0?Math.hypot((x-1.05)/.30,(y-1.35)/.36)<1:Math.hypot((x+1.12)/.17,(y-2.05)/.2)<1;for(let j=0;j<ny;j++){const wood=mix('#4a3f42','#6a564a',q()),off=q()*.03;for(let i=0;i<nx;i++){const m=P(s,i+.5,j+.5);if(hole(m[0],m[1]))continue;const a=P(s,i,j),b=P(s,i+1,j),d=P(s,i+1,j+1),e=P(s,i,j+1),L=(p,t,o)=>[p[0]+s*o,p[1]+t,p[2]+o];let o=mix(wood,q()<.5?'#38343c':'#7c6652',q()*.5);if(j===ny-3)o=mix('#c8983c','#e8bc5c',q());if(N(m[0]*2+4,m[1]*2)>.30)o=mix(o,'#3c7a78',.6);/* overlapping planks: lower edge stands out */const A=L(a,.02,.05+off),D=L(b,.02,.05+off),E=L(d,0,off),F=L(e,0,off),T=(t,f)=>t.forEach(p=>{v.push(...p);c.push(o.r*f,o.g*f,o.b*f);});s>0?(T([A,D,E],1),T([A,E,F],.93)):(T([A,E,D],1),T([A,F,E],.93));}}B.add(raw(v,c));});
    /* dark inside */B.add(W(box(2.2,2.2,.1),'#0b2234',{at:[0,1.5,-.9]}));
    /* stem, rail, bowsprit, gold */B.add(W(tube([[0,-.3,.65,.09],[0,1.2,1.08,.09],[0,2.6,1.42,.10],[0,3.42,1.50,.12]],{n:6,jag:.05}),'#7c6450',{jit:.1}),metal(gem(.17,1.3),'#f0bc4c',{at:[0,3.62,1.5]}));
    [-1,1].forEach(s=>{const R=[];for(let i=0;i<=nx;i++){const p=P(s,i,ny);R.push([p[0],p[1]+.03,p[2],.055]);}B.add(W(tube(R,{n:5,jag:.05}),'#8a6e54'));for(let i=2;i<nx;i+=2){const p=P(s,i,ny);if(s<0&&i===6)continue;B.add(W(box(.055,.30,.055),'#7c6450',{at:[p[0],p[1]+.18,p[2]]}));}const R2=R.slice(1).map(p=>[p[0],p[1]+.32,p[2],.035]);B.add(W(tube(s<0?R2.slice(5):R2,{n:5}),'#8a6e54'));
      /* eye of the ship: a round port with cold light */B.add(metal(ring(.17,.04,{n:12,m:5}),'#e0a840',{at:[s*.74,2.36,.62],rot:[0,s*.75,0]}),glow(new THREE.CircleGeometry(.14,12),'#9ff4ff',{at:[s*.745,2.36,.61],rot:[0,s*.75,0]}));});
    /* masts and torn sails */const mast=(x,y0,y1,Z,R,l)=>B.add(W(tube([[x,y0,Z,R],[x+l*.5,(y0+y1)/2,Z,R*.85],[x+l,y1,Z,R*.55]],{n:7,jag:.05}),'#5c4a44',{jit:.1}));mast(-.05,2.8,5.4,-1.5,.09,.10);B.add(W(tube([[-1.55,4.02,-1.4,.03],[0,4.12,-1.4,.055],[1.35,4.28,-1.4,.03]],{n:5}),'#5c4a44'));
    [[-.85,4.05,.95,.75,3],[.75,4.18,.85,.55,5]].forEach(([x,y,w,h,s])=>B.add(W(cloth(w,h,{nx:7,ny:5,torn:.5,bow:.2,seed:s}),'#8cb4c0',{at:[x,y,-1.3],seed:s,jit:.1})));
    [[-1.5,3.0,-.05,5.0],[1.5,3.0,.08,5.0],[-1.0,3.1,0,4.4],[1.0,3.1,.05,4.4]].forEach(([a,b,c,d])=>B.add(W(tube([[a,b,-1.1,.014],[c,d,-1.5,.012]],{n:3}),'#6c6a68')));
    B.rotation.z=.085;Q.add(B);add(Q);add(halo(-.95,2.32,z+2.2,.32,.3,'#7fe8ff',.45),halo(.60,2.45,z+2.2,.32,.3,'#7fe8ff',.45));}
  add(mist(-6.6,.72,1.35,'#1f7099',.42,{seed:7}));
  /* golden anchor and its chain */
  {const A=group(),c='#e8ae40',m=(G,o)=>A.add(metal(G,c,{jit:.12,seed:3,...o}));m(tube([[0,.15,0,.12],[0,1.2,0,.10],[0,2.35,0,.085]],{n:8}));m(ring(.22,.06,{n:12,m:6}),{at:[0,2.60,0]});m(tube([[-.62,2.02,0,.05],[0,2.05,0,.09],[.62,2.02,0,.05]],{n:7}));[-1,1].forEach(s=>{m(gem(.10,1),{at:[.66*s,2.02,0]});m(tube([[0,.12,0,.14],[.42*s,.16,0,.12],[.78*s,.42,0,.10],[.95*s,.82,0,.07]],{n:8}));m(plate([[-.20,0],[.20,0],[0,.46]],.10,{bevel:.03}),{at:[.93*s,.70,0],rot:[0,0,-s*.42]});});
    A.position.set(-2.72,-.18,-2.0);A.rotation.set(-.12,.42,.24);A.scale.setScalar(1.12);add(A);add(chain([-3.35,2.62,-2.3],[-1.9,.05,-4.6],.17,'#c8963c',{sag:.5}),chain([-1.9,.05,-4.6],[-1.3,1.9,-6.6],.17,'#c8963c',{sag:.2}));add(lamp([-2.0,2.2,-.6],'#ffe0a0',7,4.5));}
  /* sea floor */
  const h=(x,z)=>free0(x,z,1.7,4)*(.14*N(x*.6,z*.6,2)+.30*smooth(2.4,6,Math.abs(x)))+free0(x,z,1.2,2)*.012*Math.sin(z*7+3*N(x*.5,z*.4));
  add(terrain({h,z1:-40,cols:46,rows:74,jit:.05,color:(x,z)=>{const c=mix('#66787e','#38607a',smooth(-.35,.55,N(x*.5,z*.5))),b=smooth(.10,.0,Math.abs(N(x*1.5+3,z*1.9,2)));return mix(c,'#cfeef4',b*.36);}}));
  /* chest, coins, broken planks */
  add(chest([2.35,h(2.35,-1.6)+.02,-1.6],.80,-.5,{open:1.7,seed:3}),hoard(2.0,-1.0,.62,.16,{seed:4,n:60}),lamp([2.2,1.0,-.9],'#ffd070',6,3.5),halo(2.3,.75,-1.0,.5,.4,'#ffc850',.22));
  [[-1.7,-3.0,1.5,.4],[1.6,-3.6,1.7,-.5],[3.4,-.2,1.4,.9],[-3.3,.9,1.3,-.3]].forEach(([x,z,l,a],i)=>add(W(box(l,.09,.24),'#5c4c48',{at:[x,h(x,z)+.08,z],rot:[.1,a,.08],seed:i,jit:.12})));
  [[-3.5,.1,.75,'#e8703e',5],[3.3,-1.9,.85,'#e8508c',7],[4.1,.3,.8,'#e8a04c',9],[-4.2,-1.4,1.1,'#d0509a',11],[1.75,-3.0,.5,'#ee7a50',13],[-1.55,-3.9,.6,'#e06a90',14]].forEach(([x,z,s,c,q])=>add(coral([x,h(x,z)-.05,z],s,c,q)));
  [[-2.1,.35,.22,'#d9a24c'],[2.75,.2,.26,'#8f6ad0'],[3.2,1.3,.3,'#d9704e'],[-2.9,1.4,.28,'#4fa0a8']].forEach(([x,z,s,c],i)=>add(brain([x,h(x,z),z],s,c,i*3+2)));
  for(let i=0;i<30;i++){const L=i%2?-1:1,z=.6-8*r(),x=L*(3.0+2.2*r()+(1-z)*.22);add(kelp(x,z,1.3+2.3*r(),['#1f7a70','#2f8a74','#1f6a7c'][i%3],i,h(x,z)));}
  for(let i=0;i<26;i++){const z=3-9*r(),x=(r()-.5)*2*(3+(8-z)*.35);if(Math.hypot(x,z)<1.7)continue;const s=.06+.2*r()*r();add(boulder(s,'#5c7c90',{seed:i,at:[x,h(x,z)+s*.15,z],moss:'#3f8a88'}));}
  for(let i=0;i<18;i++){const u=r();add(fish(at(1.35+1.6*u+(r()-.5)*.3,3.0+.4*Math.sin(u*3)+(r()-.5)*.35,-4-2*r()),.22+.1*r(),i%4?'#f0c04c':'#ffe090',-1,(r()-.5)*.3));}for(let i=0;i<14;i++)add(fish(at(-3.1+1.5*r(),3.0+.5*r(),-7-2*r()),.24,'#4fa4c8',1,.15));
  [[-.5,-2.6,.4,1.4,-6,.30],[-.2,-1.2,.3,1.1,-5,.24],[.2,1.3,.3,1.2,-5,.26],[.5,2.7,.4,1.4,-6,.30],[-1.2,-4.2,.3,1.3,-4,.22],[1.2,4.2,.3,1.2,-4,.22]].forEach(([a,b,w,q,z,s])=>add(beam([a,5.3],[b,.5],w,q,z,'#b8f0ff',s)));add(halo(0,4.9,-20,2.4,1.1,'#c8f8ff',.45),lamp([0,5.2,-2.5],'#c8f4ff',30,9));
  add(spot(-1.3,-1.6,1.6,1.0,'#c8f4ff',.24),spot(1.4,-2.2,1.6,1.0,'#c8f4ff',.22));for(let i=0;i<64;i++){const s=.012+.030*r()*r();add(glow(new THREE.IcosahedronGeometry(s,1),'#cdf4ff',{at:at(-3.4+6.8*r(),.6+3.5*r(),-.6-4*r())}));}
  /* the trace of the set: its weapon waits here */
  add(stand(hv,[2.95,-1.35],{to:[-.93,-.7],s:.82},trace('sunk','spear',{at:[2.95,.0,-1.35],sink:.16,rot:[-.05,-.2,hv?.05:-.13]}),lamp([2.6,1.7,-.3],'#d8f8ff',6,3.4)));
  return {root:g};}
