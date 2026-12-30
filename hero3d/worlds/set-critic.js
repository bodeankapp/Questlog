/* The Winged Gate (set Kind Words, from Blossom Hill and Sunset Terrace): two gigantic marble wings bend towards each other and leave a heart of soft evening light, right behind the hero. Cherry blossom, roses, feathers in the air. */
import * as K from './_kit.js';import * as O from './_o.js';import {orb,rays,pic,TAU} from './_S.js';
const {at,k,mix,noise,smooth,W,metal,glow,THREE}=K,PINK=['#8c2a5c','#e8689c','#ffc8d4'];
import {trace,stand} from './_trace.js';
export const look={key:['#ffd0b4',3.5,[1.2,4.8,-4.8]],fill:['#e4c4ec',2.0,[-3,2.8,5]],rim:['#fff0dc',3.8,[3.6,3.2,-4.4]],rim2:['#ff9ac4',3.2,[-3.8,3,-4.2]],sky:'#d890b4',ground:'#4c2644',hemi:.95,exp:1.07,shade:['#2a0820',.50],pool:.6,amb:'#583450',edge:'#a85c80',haze:['#7c3468',13,70],reach:13,bloom:.75,top:.42,low:.40};
export const near=()=>K.live([...O.grass(6,'#7c6470','#f0b0b8',{h:.13}),K.litter(18,r=>{const a=r()*6.283,d=.55+r();return [Math.cos(a)*d,Math.sin(a)*d];},['#ffb8cc','#fff0ee','#f088ac'],{s:.034,seed:3,kind:'matte'})],K.motes(12,{color:['#fff4ee','#ffd8e0'],size:.036,shape:.28,kind:'matte',box:[2.6,3.7,1.5],dir:[.10,-.13,0],wob:.30,flick:0,seed:3}),K.motes(8,{color:['#ffe0c8'],size:.012,dir:[.02,.08,0],flick:1,seed:8}));
export function build(hv){const g=O.G(),N=noise(4),r=K.rng(5),add=(...a)=>a.forEach(x=>g.add(x)),SY=2.45;
  add(K.sky([[1.2,'#f08088'],[1.9,'#b84a7c'],[2.5,'#7c2f6c'],[3.3,'#4c205a'],[4.8,'#24103a']],{side:[['#ff9a8c',.5,0,1.7,3.4,.5]]}),K.stars(50,{y0:3.4,color:'#ffe0ec'}));
  add(K.halo(0,1.75,-108,3.2,1.0,'#ff9a8c',.35));
  add(O.streaks([[-2.9,3.35,2.4,.14,.04],[2.8,3.5,2.4,.14,.05],[-3.2,2.75,1.9,.12],[3.2,2.8,2.0,.12]],'#ffa0a4','#8c3078',{seed:3}));
  for(const [x,y,w,h,s] of [[-3.2,2.35,2.4,.46,3],[3.3,2.4,2.4,.46,5],[-1.6,2.0,1.6,.26,7],[1.7,2.0,1.6,.26,9]])add(K.cloud(x,y,-98,w,h,'#ffc0b4','#b04488',{n:11,seed:s,L:[-x*.3,.6,.4],flatten:.62}));
  add(K.ridge(-76,O.peaks([[-3.5,2.7,.6],[-2.5,2.4,.45],[-1.8,2.05,.35],[1.9,2.1,.4],[2.7,2.5,.5],[3.7,2.85,.6]],1.55,{seed:8}),'#d0688e','#6a3478',{base:'#f08c98',foot:1.1,n:130,rows:8,L:[0,.4,.5],seed:6,baseTo:.6}),K.mist(-66,1.5,2.0,'#ff9ca0',.75,{seed:7}));
  for(const [x,y,z,w,h,s] of [[-1.6,1.40,-50,2.6,.26,2],[1.2,1.36,-48,2.6,.26,4],[3.4,1.42,-46,2.2,.3,6],[-3.7,1.42,-46,2.2,.3,8]])add(K.cloud(x,y,z,w,h,'#ffbcbc','#a84e90',{n:11,seed:s,L:[0,.8,.3]}));
  add(K.mist(-24,1.0,1.4,'#e87c9c',.8,{seed:12}));
  /* the two wings: stand on pedestals, feathers in three rows, tips nearly touch above him. The gap is a heart */
  const z=-7,Q=pic(z),mar=(q)=>mix('#d8a8c0','#f8e8ec',q);
  const feather=(l,w,c,seed)=>W(K.plate([[-.10*w,0],[.12*w,0],[.50*w,l*.35],[.46*w,l*.72],[.10*w,l],[-.22*w,l*.90],[-.42*w,l*.55],[-.30*w,l*.2]],.10,{bevel:.022}),c,{seed,jit:.07,grad:-.12});
  /* heart outline, right half: from the foot up and over to the dip in the middle */
  const heart=t=>{const a=Math.PI*(1-t);return [1.16*Math.pow(Math.sin(a),3)*1.05,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*1.13];};
  const pt=t=>{const [x,y]=heart(t);return [x*1.02,2.22+y*1.02];};
  [-1,1].forEach(s=>{const n=17;for(let row=0;row<3;row++)for(let i=0;i<n;i++){const t=.20+.66*(i+.5)/n,[x,y]=pt(t),[x2,y2]=pt(Math.min(1,t+.02)),tx=x2-x,ty=y2-y,m=Math.hypot(tx,ty)||1;/* outward normal turned a bit towards the tip */const nx=ty/m,ny=-tx/m,u=(i+.5)/n,lean=.55+.35*u,dx=nx*(1-lean*.45)+tx/m*lean*.5,dy=ny*(1-lean*.45)+ty/m*lean*.5+.10,l=[1.05,.72,.42][row]*(.62+.62*Math.sin(Math.PI*Math.min(1,u*1.05+.08)))*(1-.18*u),f=feather(l*1.12,.46-.05*row,mar(row*.32+.30*r()),i+row*20);f.position.set(s*x,y,-.12+.13*row);f.rotation.z=Math.atan2(-s*dx,dy);f.rotation.x=.10*row;if(s<0)f.scale.x=-1;Q.add(f);}
    /* golden bone of the wing along the heart */const P=[];for(let i=0;i<=22;i++){const [x,y]=pt(.10+.88*i/22);P.push([s*x*1.03,y,.32,.062*(1.25-.75*i/22)]);}Q.add(metal(K.tube(P,{n:7,jag:.03,seed:2}),'#f2b45c',{jit:.12,grad:-.1}));
    /* pedestal */Q.add(K.slab(.78,.16,.8,'#c49cb4',[s*.98,.06,0]),K.slab(.62,.5,.64,'#d8b4c4',[s*.98,.38,0]),K.slab(.74,.12,.76,'#ecd0d6',[s*.98,.68,0]));});
  Q.add(metal(K.gem(.15,1.2),'#ff7c9c',{at:[0,pt(1)[1]+.05,.42]}));
  add(Q);[-1,1].forEach(s=>add(K.lamp([s*2.0,3.4,z+4.6],'#ffe6dc',12,4.6)));add(K.halo(0,SY-.1,z-3,1.1,1.0,'#b04a88',.18));
  /* garden ground: a rose stone path, grass, flowers */
  const H=(x,zz)=>K.free0(x,zz,1.9,4)*(.14*N(x*.5,zz*.5)+.32*smooth(2.4,5.5,Math.abs(x)));
  add(K.terrain({h:(x,q)=>H(x,q)-.02,z1:-44,seed:3,color:(x,q,y,s,e)=>{const n=N(x*.9+3,q*.9);return n>.22?mix('#5a4258','#704e62',e):n<-.28?mix('#3a2646','#4a3050',e):mix('#3c384c','#504656',e);}}));
  add(K.paving({x0:-1.9,x1:1.9,z0:4.6,z1:-7,s:[.68,.52],inside:(x,q)=>Math.abs(x)<1.15+.2*N(q*1.7,9),color:q=>mix('#563a5c','#765272',q),seed:5,h:.12,y:.012,skew:.22,round:.045}));
  /* cherry trees left and right frame the wings */
  const zt=-2.2,T='#6a3c50';[-1,1].forEach((s,i)=>{add(O.limb([[s*3.75,-.3,zt,.32],[s*3.45,.8,zt,.24],[s*3.5,1.8,zt,.2],[s*3.2,2.7,zt,.16],[s*2.75,3.25,zt,.10],[s*2.2,3.5,zt,.04]],T,{seed:2+i,n:9}),O.limb([[s*3.3,2.4,zt,.12],[s*3.8,3.1,zt,.1],[s*4.2,3.6,zt,.05]],T,{seed:4+i}));add(O.crown([[s*2.15,3.62,zt+.2,.30],[s*2.6,3.72,zt,.38],[s*3.05,3.55,zt+.2,.36],[s*2.7,4.15,zt-.2,.44],[s*3.4,3.9,zt-.2,.52],[s*4.0,3.4,zt,.52],[s*3.9,4.3,zt,.6],[s*4.5,2.8,zt,.45],[s*2.95,2.95,zt+.3,.24]],PINK,{seed:5+i,loose:60,leaf:.05,sub:5}));});
  /* rose bushes with white and pink flowers, lanterns */
  add(O.foliage([[2.5,.22,-.9,.40],[3.2,.38,-.5,.55],[4.1,.5,-.9,.7],[2.2,.10,.6,.24]],['#5a2a50','#d8588c','#ffb8c8'],{seed:8,loose:110,leaf:.045,sub:6}),O.foliage([[-2.5,.22,-.9,.40],[-3.2,.38,-.5,.55],[-4.1,.5,-.9,.7],[-2.2,.10,.6,.24]],['#5a2a50','#d8588c','#ffb8c8'],{seed:9,loose:110,leaf:.045,sub:6}));
  [[-3.35,-1.5],[2.35,-3.2]].forEach(([x,q],i)=>add(O.lantern([x,.0,q],1.35,{c:'#b08ca4',rf:'#8c4c78',light:6,dist:4,seed:i,win:'#ffd890'})));
  [[-2.9,.05,1.4,.4,5],[2.95,.05,1.5,.42,6],[-1.75,0,-4.2,.28,8],[1.8,0,-4.3,.28,9]].forEach(([x,y,Z,q,s])=>add(O.stone(q,'#8a6488',{seed:s,at:[x,y,Z],moss:'#7c7c5c'})));
  add(K.meadow(220,q=>{const x=-5+10*q(),Z=3-9.5*q();return Math.abs(x)<1.3||Math.hypot(x,Z)<1.2?null:[x,Z,.12+.15*q(),H(x,Z)];},q=>mix('#5c6a58','#9c8464',q),{seed:2,tip:'#ffc0b0'}));
  for(let i=0;i<90;i++){const x=-4.4+8.8*r(),Z=2.8-8*r();if(Math.abs(x)>1.35)add(K.flower(x,Z,.13+.12*r(),['#fff0f0','#ff90b4','#ffc8d4','#f4b86c'][Math.floor(r()*4)],{seed:i,s:.05,y:H(x,Z)}));}
  add(K.litter(240,q=>{const x=(q()+q()-1)*4,Z=3.6-9*q();return Math.hypot(x,Z)<.5?null:[x,Z,H(x,Z)];},['#ffb8cc','#fff0ee','#f088ac'],{s:.034,seed:6,y:.02}));
  /* loose feathers in the air */
  for(let i=0;i<16;i++){const p=at((r()<.5?-1:1)*(1.3+2*r()),1.1+2.6*r(),-2-3*r()),f=feather(.26+.16*r(),.12,'#fff0ee',i);f.position.set(...p);f.rotation.set(r(),r()*2,r()*6);f.userData.cast=false;add(f);}
  add(K.spot(0,-3.4,2.2,2.2,'#ffb0a0',.22,.05));
  /* the trace of the set: its weapon waits here */
  add(stand(hv,[-2.0,-1.25],{to:[-1.0,-.8]},trace('critic','bow',{at:[-2.0,.05,-1.25],sink:.03,scale:1.08,rot:[-.10,.35,-.10]}),K.lamp([-2.0,1.5,.2],'#fff0e8',5,3)));
  return {root:g};}
