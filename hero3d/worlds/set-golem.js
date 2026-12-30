/* The Open Door (set Open Door, from Fallen Kingdom and Crystal Hollow): a dark hall in the mountain; two gigantic stone doors stand open and a new golden morning pours in, right behind the hero. Mint crystals grow on the walls. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,cloud,ridge,beam,terrain,paving,boulder,box,plate,slab,lamp,spot,motes,live,pebbles,noise,mix,smooth,free0,k,at,top,tuft,vine,litter,tube} from './_kit.js';
import {shard,cluster,shell} from './_D.js';
import {pic,pair,orb,rays,bird} from './_S.js';
import * as O from './_o.js';
const N=noise(5),MINT=['#7ff0d8','#4fc9b8','#a8fff0'],ST='#565d6c',ST2='#474d5c',ST3='#676e7c';
import {trace,stand} from './_trace.js';
export const look={key:['#ffd08a',3.7,[.6,4.6,-5.2]],fill:['#bcd8e0',2.1,[-3,3.2,5]],rim:['#ffb65a',4.0,[3.4,3.2,-4.2]],rim2:['#7ff0dc',2.6,[-4.2,2.8,-3.4]],sky:'#8fa6b8',ground:'#5a4634',hemi:.95,exp:1.08,amb:'#34404c',edge:'#4a7a7c',
  shade:['#080a10',.62],pool:.62,haze:['#4c6470',11,60],top:.42,low:.44,bloom:.7};
export function near(){return live([...pebbles(14,['#565d6c','#3d4350','#7d8490'],{seed:4,s:.042}),...pebbles(5,['#4fc9b8','#9af4e4'],{seed:9,s:.026})],motes(20,{color:['#ffdf9a','#fff0c8','#ffc870'],size:.012,box:[2.4,3.4,1.6],dir:[.02,.08,.0],wob:.2,seed:5,flick:.9}));}
export function build(hv){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),z=-9,K=k(z);
  /* the morning outside */
  add(sky([[1.0,'#ffd888'],[1.8,'#ffc668'],[2.5,'#ffae4c'],[3.3,'#f58a3c'],[4.6,'#d86a38']],{side:[['#ffe79a',.7,0,2.5,1.1,.9]]}),orb(0,2.62,.80,'#fff6cf','#ffe7a0',{z:-110}),halo(0,2.62,-108,1.3,1.2,'#ffdc8a',.5));
  [[-1.0,3.05,1.2,.10],[.95,3.3,1.1,.09],[.9,2.2,.9,.08],[-.95,2.35,.8,.07]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-100,w,h,'#fff2cc','#f8b878',{n:8,seed:i+2,L:[-x,-.3,.4],flatten:.45})));
  add(ridge(-90,O.peaks([[-1.1,2.5,.6],[-.45,2.05,.5],[.55,2.15,.5],[1.15,2.62,.6]],1.6,{seed:4,p:.9}),'#f0b070','#b46c4c',{base:'#ffcf86',x0:-2.4,x1:2.4,foot:1.2,n:90,L:[0,.7,.4],seed:3}),mist(-80,1.5,2.0,'#ffd998',.6,{seed:3}));
  add(ridge(-50,O.peaks([[-1.3,2.1,.7],[.2,1.7,.5],[1.3,2.0,.6]],1.35,{seed:8,p:.95}),'#a89458','#5c7a5c',{base:'#e8b468',x0:-2.4,x1:2.4,foot:1.0,n:80,L:[0,.8,.3],seed:5}),mist(-42,1.2,1.65,'#ffd48c',.6,{seed:6}));
  add(ridge(-24,x=>1.22+.10*N(x*2,3)+.22*Math.abs(x),'#9cb84c','#4c7a4c',{base:'#c8b858',x0:-2.2,x1:2.2,foot:.3,n:60,L:[0,.9,.3],seed:9,baseTo:.5}));
  add(bird(-.62,3.02,.09,'#a8683c',-60),bird(.70,2.92,.07,'#a8683c',-60,{up:-.4}));
  /* the wall with the gate (drawn in picture units, 17/8 bigger) */
  const w=1.16,H=2.55,arc=x=>H+.95*Math.sqrt(Math.max(0,1-(x/w)**2)),V=pic(z),q=rng(3),y0=-.02;
  for(let row=0,y=y0;y<4.9;y+=.33,row++){for(let x=-4.6-(row%2)*.3;x<4.6;){const b=.42+.34*q(),a=x,e=x+b;x=e;const cx=(a+e)/2,edge=y+.33<H?w+.30:0,near=edge?Math.max(0,Math.min(Math.abs(a),Math.abs(e))<edge&&Math.abs(cx)<edge?1:0):(Math.abs(cx)<w+.36&&y<arc(cx*(w/(w+.36)))+.36?1:0);if(near)continue;const m=slab(b-.02,.31,.5,mix(ST2,q()<.5?'#3c4250':'#59606e',q()*.8),[cx,y+.165,-.2+.10*q()],{seed:q()*1e5|0});V.add(m);}}
  /* frame of great wedge stones with a glowing mint line */
  for(let i=0;i<13;i++){const a=i/13*Math.PI,b=(i+1)/13*Math.PI,P=(t,R)=>[-Math.cos(t)*(w+R),H+Math.sin(t)*(.95+R)],e=.012,o=i===6?.52:.36+(i%2)*.05;V.add(W(plate([P(a+e,0),P(b-e,0),P(b-e,o),P(a+e,o)].reverse(),i===6?.95:.75,{bevel:.02}),mix(ST3,ST,q()),{at:[0,0,-.1],seed:i,jit:.07}));}
  for(let i=0;i<7;i++)V.add(pair(s=>slab(.36+(i%2)*.06,.355,.75,mix(ST3,ST,q()),[s*(w+.19+(i%2)*.03),y0+.18+i*.365,.1],{seed:i*2+s})));
  V.add(metal(gem(.17,1.25),'#8ff4e0',{at:[0,H+1.22,.6]}),glow(gem(.09,1.3),'#c8fff2',{at:[0,H+1.22,.72]}),halo(0,0,0,.01,.01,'#000',0));
  add(V);add(halo(0,3.78,z+1.6,.5,.42,'#6ff0d8',.42));
  /* the doors: two slabs of stone, swung open towards us */
  const door=s=>{const D=group(),dw=1.30,q=rng(s+5),pts=[[0,0],[dw,0],[dw,H+.93],[dw*.80,H+.90],[dw*.45,H+.62],[dw*.12,H+.12],[0,H-.15]];D.add(W(plate(pts.map(p=>[p[0]*(s>0?1:-1),p[1]]).sort(()=>0)[s>0?'slice':'reverse'](),.26,{bevel:.03}),'#434b5a',{seed:3+s,jit:.09}));
    const X=x=>x*s,fr='#6a7484';[[.12,.62,.02,H-.3],[1.06,.62,.02,H+.45]].forEach(([x,,y,h])=>D.add(slab(.13,h,.10,fr,[X(x),y+h/2+.1,.17],{seed:h*9|0})));[.18,1.05,1.95,2.55].forEach((y,i)=>D.add(slab(.90,.13,.11,fr,[X(.60),y,.17],{seed:i+3})));
    /* mint inlay: a rising step pattern */[[.60,.62],[.60,1.5],[.60,2.25]].forEach(([x,y],i)=>{D.add(metal(gem(.15,1.5),MINT[i%3],{at:[X(x),y,.18],seed:i}),glow(gem(.07,1.5),'#c8fff2',{at:[X(x),y,.30]}));[[-1,0],[1,0],[0,1],[0,-1]].forEach(([a,b])=>D.add(glow(box(a?.14:.02,b?.12:.02,.02),'#4fd8c4',{at:[X(x+a*.27),y+b*.31,.17]})));});
    [.35,1.5,2.6].forEach((y,i)=>D.add(metal(box(.34,.10,.36),'#c08a3e',{at:[X(1.16),y,.02],seed:i})));
    D.position.set(s*(w+.02+1.30*Math.cos(1.0)),.0,.35+1.30*Math.sin(1.0));D.rotation.y=0;return D;};
  /* hinge at the frame: x along the door runs from its free edge (0) to the hinge (dw) */
  [-1,1].forEach(s=>{const D=door(s),P=group();D.position.set(-s*1.30,0,0);P.add(D);P.position.set(s*(w+.16),0,.45);P.rotation.y=s*(Math.PI-.72);const Q=pic(z);D.scale.z=-1;Q.add(P);add(Q);});
  /* side walls and roof of the mountain */
  add(shell({z:-6.2,cx:0,cy:1.6,r:a=>[2.75+.25*N(a*3,1),2.75+.25*N(a*3,7)],out:5,depth:9,seed:5,rough:.9,teeth:9,tooth:.5,color:(u,a,q)=>mix(mix('#4c5a68','#2c3440',u*1.2),q<.5?'#39454f':'#5c6c78',.4*q)}));
  /* crystals */
  const cl=(x,z,n,l,R,s,lean)=>add(cluster([x,-.05,z],n,l,R,MINT,{seed:s,spread:.75,lean,tip:'#d8fff6'}));
  cl(-2.5,-4.2,7,2.3,.20,3,[.25,0]);cl(2.6,-4.4,7,2.1,.20,8,[-.25,0]);cl(-3.1,-1.2,7,1.7,.17,5,[.2,0]);cl(3.2,-1.4,8,1.9,.18,9,[-.2,0]);cl(2.3,.5,5,.5,.07,14,[-.3,0]);cl(-4.0,.8,6,1.5,.17,15,[.3,0]);cl(4.2,.6,6,1.4,.17,16,[-.3,0]);
  [[-2.35,3.5,-5,.7,11],[2.5,3.6,-5,.65,17]].forEach(([x,y,z,l,s])=>{const p=at(x,y,z);for(let i=0;i<5;i++)add(shard([p[0]+(i-2)*.22,p[1]+.5,p[2]],[(i-2)*.22+(x<0?.3:-.3),-1,.25],l*(1.5-.25*Math.abs(i-2))*1.5,.15,MINT[i%3],{seed:s+i,tip:'#d8fff6'}));});
  add(lamp([-2.6,1.1,-2.6],'#54e8d0',11,5),lamp([2.7,1.1,-2.8],'#54e8d0',11,5),halo(-2.45,1.0,-2,.95,.9,'#3fe0c8',.26),halo(2.5,1.0,-2,.95,.9,'#3fe0c8',.26));
  add(lamp([0,2.6,-8.0],'#ffb858',26,9));
  /* floor: big worn slabs, light lying on them, a green shoot in the joints */
  const h=(x,z)=>free0(x,z,1.8,4)*(.08*N(x*.7,z*.7)+.30*smooth(2.3,5,Math.abs(x)));
  add(terrain({h:(x,z)=>h(x,z)-.09,z1:-9.6,cols:44,rows:40,color:()=>'#2c323c'}));
  add(paving({z0:4.9,z1:-9.4,s:[.92,.66],gap:.022,h:.3,seed:8,bump:.014,inside:(x,z)=>Math.abs(x)<2.9,color:(q,x)=>q<.4?'#474e5c':q<.75?'#525a68':'#606876'}));
  add(slab(2.9*K,.14,.9,'#7a818e',[0,.05,z+.2],{seed:4}));
  add(spot(0,-5.6,2.3,3.6,'#ffb040',.55,.06),spot(0,-1.2,1.3,3.2,'#ffc060',.42,.05));
  add(beam([0,3.2],[0,-.5],1.7,3.0,-7.6,'#ffd080',.16),beam([-.2,3.2],[-1.7,-.4],.5,1.4,-5.2,'#ffd890',.20),beam([.2,3.2],[1.7,-.4],.5,1.4,-5.0,'#ffd890',.20));
  [[-1.75,-3.3,.2,3],[1.9,-3.4,.22,4],[-2.2,1.5,.26,5],[2.5,1.7,.3,6],[-1.9,-1.4,.14,7],[2.05,-1.2,.15,8]].forEach(([x,z,s,q])=>add(boulder(s,'#5a6270',{seed:q,at:[x,h(x,z)+s*.2,z],moss:'#6c8a5c'})));
  for(let i=0;i<26;i++){const x=(r()-.5)*2*2.7,Z=2.4-10*r();if(Math.hypot(x,Z)<1.4||Math.abs(x)<.7)continue;add(tuft(x,Z,.10+.12*r(),'#6c8f56',{n:6,seed:i,r:.07,tip:'#e8d488',y:h(x,Z)}));}
  add(vine(...at(-1.72,3.4,z+1.4),1.7,'#5c8456',{seed:3,light:'#d8c878',s:.10}),vine(...at(1.62,3.55,z+1.4),2.3,'#5c8456',{seed:6,light:'#d8c878',s:.10}));
  /* the trace of the set: its weapon waits here */
  const T=stand(hv,[-2.30,-.75],{},trace('golem','hammer',{at:[-2.30,.02,-.75],down:true,sink:.03,rot:[-.06,.30,hv?.05:.14]}),lamp([-1.9,1.5,.5],'#ffdca8',5,3));add(T);for(let i=0;i<4;i++)T.add(boulder(.15,'#5a6270',{seed:i+60,at:[-2.3+.24*Math.cos(i*1.5),.03,-.75+.2*Math.sin(i*1.5)],moss:'#6c8a5c'}));
  return {root:g};}
