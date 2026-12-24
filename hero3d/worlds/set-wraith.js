/* The Mended Moon (set Good Enough, from Moonlake Keep): a huge pale moon, cracked and mended with gold, right behind the ninja. Black keep, bamboo, mist, ravens; the same gold runs through the stones. */
import {THREE,rng,group,W,glow,flat,sky,stars,disc,halo,mist,cloud,ridge,peaks,karst,boulder,pagoda,arch,lamp,spot,motes,live,pebbles,tuft,noise,mix,smooth,free0,k,at,box,top,water,lantern,slab,litter} from './_kit.js';
import {floor,crack,vein,orb,bamboo,bird,raven} from './_S.js';
const N=noise(7),A='#33355a',B='#262744',C='#454870',GOLD=['#6a4410','#e0962c','#ffd884'];
export const look={key:['#dfe4ff',3.2,[-1.4,5.0,-5.0]],fill:['#c4c8f4',2.25,[2.6,3.0,5]],rim:['#dfe6ff',4.2,[-3.4,3.6,-4.2]],rim2:['#ffc46a',3.0,[4.2,2.4,-3.2]],sky:'#8088c4',ground:'#33305a',hemi:.95,exp:1.1,amb:'#343660',edge:'#6a74b4',
  shade:['#04040f',.66],pool:.66,haze:['#4a5088',10,64],top:.40,low:.46,bloom:.9};
export function near(){return live(pebbles(12,['#3a3c5a','#2a2b45','#55587c'],{seed:4,s:.036}),motes(9,{color:['#ffd27a','#ffe9b8'],size:.012,box:[2.5,3.2,1.5],dir:[.03,.10,0],wob:.16,seed:5,flick:1}),motes(9,{color:['#56786e','#7d9c8c','#3e5c5a'],kind:'matte',size:.036,shape:.3,box:[2.6,3.7,1.5],dir:[.14,-.19,0],wob:.28,seed:8,flick:0}));}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),MX=0,MY=2.50,L=[0,.75,.3];
  add(sky([[1.3,'#7c84c8'],[2.0,'#565ca8'],[2.8,'#34387c'],[3.7,'#1c1c4c'],[4.8,'#0d0c28']],{side:[['#a8b0f0',.75,MX,MY,2.5,1.7]]}));
  add(stars(150,{y0:2.6,avoid:[MX,MY,1.75],size:.0085}));
  add(halo(MX,MY,-117,3.3,3.0,'#8a94f0',.55),halo(MX,MY,-116.5,2.0,1.95,'#e8e4ff',.6),orb(MX,MY,1.24,'#fffaf0','#e2def0',{dark:'#b9b6d2',tone:(x,y)=>.62*smooth(.02,.42,N(x*1.5+4,y*1.5+1,3))}));
  /* the moon is mended with gold */
  [[.72,3.9,1.25,3],[1.95,-1.15,.95,21],[2.95,-.25,1.0,8],[5.35,2.0,.9,12],[.1,3.0,.6,30]].forEach(([t,a,l,q])=>add(crack(Math.cos(t)*1.24,MY+Math.sin(t)*1.24,a,l,.021,-88,'#f59a14',{seed:q,fork:.32,wob:.6})));
  [[-2.9,3.05,2.2,.15],[2.9,3.35,2.2,.14],[-1.25,2.12,1.5,.09],[1.35,2.9,1.2,.07],[-3.6,2.35,2.0,.2],[3.6,2.6,1.8,.18]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-86,w,h,'#a4aae4','#3c4188',{n:11,seed:i+2,L:[-x*.2,.6,.3],flatten:.45})));
  const p1=peaks(1.75,.75,.8,4);add(ridge(-80,x=>p1(x)-.5*Math.exp(-(x*x)/1.4),'#6c74ba','#3c4288',{base:'#8890d4',L,seed:2,foot:1.5,n:84,rows:7}),mist(-74,1.6,2.15,'#a0a8ec',.75,{seed:3}));
  [[-1.72,.9,2.62,.24,-60,1],[-2.25,.9,2.95,.34,-56,2],[-2.95,.8,3.15,.46,-52,3],[1.55,.9,2.35,.2,-60,4],[2.95,.8,3.0,.44,-54,5]].forEach(([x,y0,y1,w,z,s])=>add(karst(x,y0,y1,w,z,'#4c5298','#23265a',{base:'#7078bc',L:[-x*.3,.6,.2],seed:s,green:'#39466e'})));
  add(mist(-50,1.45,1.95,'#8088d0',.8,{seed:6}));
  /* the black keep on its rock, half before the moon */
  {const z=-24,K=k(z),bl=['#3a3d78','#0f1030',[-.8,.5,.3]],rf=['#4a4f94','#0b0b22',[-.8,.6,.2]],C={wall:bl,roof:rf,trim:['#24244e','#0b0b20',[-.8,.5,.3]],win:'#ffb347'};
    const top_=x=>1.0+.72*smooth(.98,1.42,x)-.9*smooth(2.9,4.0,x)+.10*N(x*5,2);add(ridge(z,top_,'#3c4080','#0f1030',{x0:.86,x1:4.2,n:46,rows:8,L:[-.7,.6,.3],seed:4,foot:.6,depth:.6,base:'#5a62a8',baseTo:.35}));
    add(pagoda(at(1.74,1.62,z+.4),.70*K,5,C,{seed:3,rot:.4,h:.42,lit:.55}),pagoda(at(2.55,1.60,z+.2),.44*K,3,C,{seed:6,rot:.4,lit:.6}),pagoda(at(1.18,1.38,z+1),.24*K,2,C,{seed:8,rot:.4,lit:.9}));add(halo(1.74,1.95,z+3,.7,.55,'#ff9a3c',.20));}
  add(mist(-30,1.15,1.75,'#8a92d8',.7,{seed:19}),mist(-20,.95,1.50,'#8e96dc',.9,{seed:9}),mist(-13,1.0,1.35,'#8088cc',.4,{seed:12}));
  /* low broken gate wall and stones to the left, bamboo on both sides */
  const h=(x,z)=>free0(x,z,1.8,4)*(.12*N(x*.7,z*.7)+.35*smooth(2.4,6,Math.abs(x)));
  const shore=x=>-4.1-.5*Math.sin(x*1.3+1)-.7*smooth(1.5,3.5,Math.abs(x));
  add(water({y:-.16,tint:'#1d2150',refl:.84,rough:.014,seed:4,streak:2.4,glint:'#ffd890',clip:(x,z)=>z<-2.8}));for(let i=0;i<16;i++){const x=-4.8+.62*i+.2*r();add(boulder(.16+.17*r(),'#3c3e60',{seed:i+40,at:[x,-.10,shore(x)-.05],moss:'#34504e'}));}
  for(let i=0;i<120;i++){const u=Math.pow(r(),1.2),Z=-4.8-30*u,x=(r()+r()-1)*.95*k(Z);add(glow(box(.2*(1+u*2)*(.4+r()),.004,.035*(1+2*u)),mix('#8f98e8','#fff2d0',r()),{at:[x,-.148,Z],rot:[0,(r()-.5)*.3,0]}));}
  const hot=(x,z)=>smooth(.12,.02,Math.abs(N(x*.42+2.2,z*.42+5.1,2)+.02))*smooth(-9,-2,z);
  add(floor({h,hot,gold:GOLD,base:'#17182c',ok:(x,z)=>z>shore(x),s:.86,gap:.036,seed:11,bump:.02,color:(x,z,q)=>mix(mix(A,B,smooth(-.3,.4,N(x,z))),q<.5?'#1f2038':C,.45*q)}));
  [[-2.35,-1.7,4.8,.06,.02,2],[-2.75,-1.1,5.4,.075,-.01,3],[-3.25,-2.1,5.6,.07,.03,4],[-3.7,-.6,5.2,.08,.0,5],[-2.0,-3.9,4.6,.06,.03,6],[-2.7,-4.3,5.4,.06,-.02,7],[-3.9,-3.4,5.6,.07,.02,8],[2.55,-1.2,5.0,.07,-.02,9],[3.1,-1.8,5.5,.075,.015,10],[3.65,-.7,5.2,.08,-.02,11],[3.4,-3.6,5.4,.07,-.02,12],[4.3,-2.4,5.6,.08,0,13]].forEach(([x,z,l,q,e,s])=>add(bamboo(x,z,l,s%3?'#34506a':'#3f6272',{seed:s,r:q,lean:e,leaf:'#2c4456',light:'#6f97a8',y:h(x,z)-.05,leafS:.26})));
  /* mended stones: a boulder and a slab with gold in the crack, lantern, ravens */
  [[-2.1,-.7,.40,3],[2.25,-1.6,.44,9],[-2.9,.7,.5,5],[3.1,.6,.55,7],[1.75,-3.4,.3,8],[-1.55,-3.1,.26,12]].forEach(([x,z,s,q])=>{add(boulder(s,'#45476a',{seed:q,at:[x,h(x,z)+s*.25,z],moss:'#34504e'}));});
  add(lantern([-1.9,0,-2.3],1.5,'#4a4c70','#ffb65c',{moss:'#3f5f58'}),lamp([-1.9,1.0,-1.9],'#ff9d48',8,4.5),halo(-1.88,1.14,-1.9,.55,.5,'#ff9a3c',.34),spot(-1.8,-1.6,1.1,.7,'#ff9a45',.24));
  add(raven([-1.9,1.48,-2.3],.46,'#23233c',1,2),raven([2.25,.62,-1.6],.44,'#23233c',-1,4),bird(-.95,3.42,.19,'#14142e',-40,{dir:1}),bird(-1.32,3.18,.13,'#14142e',-40,{up:-.5}),bird(1.02,3.62,.15,'#14142e',-40,{dir:-1}));
  for(let i=0;i<34;i++){const a=r()*6.283,d=2+2.4*r(),x=Math.cos(a)*d*1.3,z=Math.sin(a)*d-.6;if(z>2.6)continue;add(tuft(x,z,.14+.16*r(),'#2f4a52',{n:6,seed:i,r:.08,tip:'#7f9ab8',y:h(x,z)}));}
  add(litter(90,q=>{const x=(q()+q()-1)*4,z=3-6*q();return Math.hypot(x,z)<.6?null:[x,z];},['#4c6e68','#6d8c80','#33504e'],{s:.05,seed:6,y:.02}));
  /* gold in the stones, running out from under his feet */
  [[-.9,.5,2.75,3.2,2],[.95,.35,.25,3.0,5],[-.55,-.95,-2.2,3.6,7],[.6,-.95,-1.0,3.8,9],[.35,1.15,1.1,2.4,13],[-.4,1.2,2.1,2.0,15],[2.6,-2.6,-.4,2.4,17]].forEach(([x,z,a,l,q])=>add(vein(x,z,a,l,.013,'#f0a432',{seed:q,h,hot:'#ffd070'})));
  add(spot(0,-3.4,2.6,1.7,'#a8b4ff',.26,.05));
  return {root:g};}
