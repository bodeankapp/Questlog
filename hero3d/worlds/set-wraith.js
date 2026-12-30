/* The Gate of the Mended Moon (set Good Enough, from Moonlake Keep): moonlight behind thin clouds, and a black water gate, broken once and mended with gold, that frames the ninja and the moon he brings along. Black keep, bamboo, mist, ravens; the same gold runs through the stones. */
import {THREE,rng,group,W,glow,flat,sky,stars,halo,mist,cloud,ridge,peaks,karst,boulder,pagoda,arch,lamp,spot,motes,live,pebbles,tuft,noise,mix,smooth,free0,k,at,box,top,water,lantern,slab,litter,tube,loft} from './_kit.js';
import {floor,vein,bamboo,bird,raven} from './_S.js';
const slabG=(p,w,h,d,c)=>W(box(w,h,d),c,{at:p,jit:.06});
const N=noise(7),A='#33355a',B='#262744',C='#454870',GOLD=['#6a4410','#e0962c','#ffd884'];
import {trace,stand,HV} from './_trace.js';
export const look={key:['#dfe4ff',3.2,[-1.4,5.0,-5.0]],fill:['#c4c8f4',2.25,[2.6,3.0,5]],rim:['#dfe6ff',4.2,[-3.4,3.6,-4.2]],rim2:['#ffc46a',3.0,[4.2,2.4,-3.2]],sky:'#8088c4',ground:'#33305a',hemi:.95,exp:1.1,amb:'#343660',edge:'#6a74b4',
  shade:['#04040f',.66],pool:.66,haze:['#4a5088',10,64],top:.40,low:.46,bloom:.9};
export function near(){return live(pebbles(12,['#3a3c5a','#2a2b45','#55587c'],{seed:4,s:.036}),motes(9,{color:['#ffd27a','#ffe9b8'],size:.012,box:[2.5,3.2,1.5],dir:[.03,.10,0],wob:.16,seed:5,flick:1}),motes(9,{color:['#56786e','#7d9c8c','#3e5c5a'],kind:'matte',size:.036,shape:.3,box:[2.6,3.7,1.5],dir:[.14,-.19,0],wob:.28,seed:8,flick:0}));}
export function build(hv){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),MX=0,MY=2.50,L=[0,.75,.3];
  add(sky([[1.3,'#6a72bc'],[2.0,'#454b98'],[2.8,'#272a68'],[3.7,'#14143e'],[4.8,'#0a0920']],{side:[['#7f88dc',.6,MX,MY,2.1,1.5]]}));
  add(stars(150,{y0:2.6,avoid:[MX,MY,1.75],size:.0085}));
  /* no moon in the picture: the ninja brings his own (aura of the set). Here is only its light behind thin clouds, so the place is ready for it and still glows without */
  add(halo(MX,MY,-117,3.4,3.0,'#6f7cf0',.55),halo(MX,MY,-116.5,1.75,1.7,'#cfd4ff',.62),halo(MX,MY,-116,.8,.8,'#f4f0ff',.45));
  [[-.55,2.98,1.9,.13],[.65,2.55,1.8,.12],[-.7,2.18,1.7,.12],[.35,3.36,1.4,.08],[-2.9,3.05,2.2,.15],[2.9,3.35,2.2,.14],[-1.25,2.12,1.5,.09],[1.35,2.9,1.2,.07],[-3.6,2.35,2.0,.2],[3.6,2.6,1.8,.18]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-86,w,h,'#a4aae4','#3c4188',{n:11,seed:i+2,L:[-x*.2,.6,.3],flatten:.45})));
  const p1=peaks(1.75,.75,.8,4);add(ridge(-80,x=>p1(x)-.5*Math.exp(-(x*x)/1.4),'#6c74ba','#3c4288',{base:'#8890d4',L,seed:2,foot:1.5,n:84,rows:7}),mist(-74,1.6,2.15,'#a0a8ec',.75,{seed:3}));
  [[-1.72,.9,2.62,.24,-60,1],[-2.25,.9,2.95,.34,-56,2],[-2.95,.8,3.15,.46,-52,3],[1.55,.9,2.35,.2,-60,4],[2.95,.8,3.0,.44,-54,5]].forEach(([x,y0,y1,w,z,s])=>add(karst(x,y0,y1,w,z,'#4c5298','#23265a',{base:'#7078bc',L:[-x*.3,.6,.2],seed:s,green:'#39466e'})));
  add(mist(-50,1.45,1.95,'#8088d0',.8,{seed:6}));
  /* the black keep on its rock, half before the moon */
  {const z=-24,K=k(z),bl=['#3a3d78','#0f1030',[-.8,.5,.3]],rf=['#4a4f94','#0b0b22',[-.8,.6,.2]],C={wall:bl,roof:rf,trim:['#24244e','#0b0b20',[-.8,.5,.3]],win:'#ffb347'};
    const top_=x=>1.0+.72*smooth(1.25,1.8,x)-.9*smooth(3.5,4.4,x)+.10*N(x*5,2);add(ridge(z,top_,'#3c4080','#0f1030',{x0:1.15,x1:4.6,n:46,rows:8,L:[-.7,.6,.3],seed:4,foot:.6,depth:.6,base:'#5a62a8',baseTo:.35}));
    add(pagoda(at(2.34,1.64,z+.4),.74*K,5,C,{seed:3,rot:.4,h:.42,lit:.55}),pagoda(at(3.15,1.60,z+.2),.44*K,3,C,{seed:6,rot:.4,lit:.6}),pagoda(at(1.45,1.38,z+1),.24*K,2,C,{seed:8,rot:.4,lit:.9}));add(halo(2.34,1.95,z+3,.7,.55,'#ff9a3c',.20));}
  add(mist(-30,1.15,1.75,'#8a92d8',.7,{seed:19}),mist(-20,.95,1.50,'#8e96dc',.9,{seed:9}),mist(-13,1.0,1.35,'#8088cc',.4,{seed:12}));
  /* the water gate: two black posts and a curved double beam, gold in every crack */
  {const z=-8.5,K=k(z),T='#26284a',T2='#33365e',Y=y=>1.95+(y-1.95)*K,X=x=>x*K,gt=(x0,y0,x1,y1,w,q)=>{const s=rng(q),P=[];for(let i=0;i<=6;i++)P.push([X(x0+(x1-x0)*i/6+(i%6?(s()-.5)*.07:0)),Y(y0+(y1-y0)*i/6+(i%6?(s()-.5)*.07:0)),z+.52*K*.62,w*K*(1-.4*Math.abs(i/3-1))]);add(glow(tube(P,{n:4}),'#ffb02e'));};
    [-1,1].forEach(s=>{add(W(tube([[X(1.80*s),-.6,z,.150*K],[X(1.77*s),Y(1.4),z,.140*K],[X(1.70*s),Y(3.62),z,.125*K]],{n:9,jag:.03,seed:3+s}),T2,{jit:.1,grad:.25}),W(loft([{y:-.6,rx:.24*K,rz:.24*K},{y:.42,rx:.22*K,rz:.22*K},{y:.55,rx:.17*K,rz:.17*K}],{n:9}),'#1c1d38',{at:[X(1.80*s),0,z]}));
      for(const [y0,y1,q] of [[.75,1.15,1],[1.75,2.1,2],[2.75,3.2,3]])gt((1.80-.028*y0*1)*s-.10,y0,(1.80-.028*y1)*s+.10,y1,.013,q*7+s);});
    const beam_=(y,w,h,c,up)=>{const v=[],n=12;for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,m=(u0+u1)/2,e=y+up*m*m*m*m;add(W(box((2*w/n)*K*1.02,h*K,.34*K),mix(c,'#000000',r()*.12),{at:[X(m*w),Y(e),z],rot:[0,0,Math.atan(4*up*m*m*m/w)],seed:i,jit:.06}));}};
    beam_(3.27,2.0,.17,T,0);beam_(3.76,2.45,.17,T2,.20);beam_(3.92,2.62,.12,'#454a7c',.24);add(slabG([X(0),Y(3.52),z],.30*K,.34*K,.2*K,T));
    gt(-1.15,3.84,-.85,3.68,.013,5);gt(.55,3.35,.85,3.19,.013,6);gt(1.45,3.90,1.75,3.72,.013,8);gt(-.55,3.19,-.35,3.35,.013,9);
    /* rope with paper folds */{const P=[];for(let i=0;i<=16;i++){const u=i/16*2-1;P.push([X(u*1.62),Y(3.08-.17*(1-u*u)),z+.2*K,.034*K]);}add(W(tube(P,{n:6,jag:.1}),'#c8b48c',{jit:.15}));[-1.2,-.62,.62,1.2].forEach((x,i)=>{const y=3.05-.17*(1-(x/1.62)**2);for(let j=0;j<3;j++)add(W(box(.085*K,.10*K,.01),'#e8e4f4',{at:[X(x+(j%2?.045:-.02)),Y(y-.06-.095*j),z+.24*K],rot:[0,0,j%2?.35:-.35]}));});}}
  /* low broken gate wall and stones to the left, bamboo on both sides */
  const h=(x,z)=>free0(x,z,1.8,4)*(.12*N(x*.7,z*.7)+.35*smooth(2.4,6,Math.abs(x)));
  const shore=x=>-4.1-.5*Math.sin(x*1.3+1)-.7*smooth(1.5,3.5,Math.abs(x));
  add(water({y:-.16,tint:'#1d2150',refl:.84,rough:.014,seed:4,streak:2.4,glint:'#ffd890',clip:(x,z)=>z<-2.8}));for(let i=0;i<16;i++){const x=-4.8+.62*i+.2*r();add(boulder(.16+.17*r(),'#3c3e60',{seed:i+40,at:[x,-.10,shore(x)-.05],moss:'#34504e'}));}
  for(let i=0;i<120;i++){const u=Math.pow(r(),1.2),Z=-4.8-30*u,x=(r()+r()-1)*.95*k(Z);add(glow(box(.2*(1+u*2)*(.4+r()),.004,.035*(1+2*u)),mix('#8f98e8','#fff2d0',r()),{at:[x,-.148,Z],rot:[0,(r()-.5)*.3,0]}));}
  const hot=(x,z)=>smooth(.12,.02,Math.abs(N(x*.42+2.2,z*.42+5.1,2)+.02))*smooth(-9,-2,z);
  add(floor({h,hot,gold:GOLD,base:'#17182c',ok:(x,z)=>z>shore(x),s:.86,gap:.036,seed:11,bump:.02,color:(x,z,q)=>mix(mix(A,B,smooth(-.3,.4,N(x,z))),q<.5?'#1f2038':C,.45*q)}));
  [[-3.05,-2.9,4.8,.06,.02,2],[-3.3,-1.3,5.4,.075,-.01,3],[-3.25,-2.1,5.6,.07,.03,4],[-3.95,-.8,5.2,.08,.0,5],[-2.0,-3.9,4.6,.06,.03,6],[-2.7,-4.3,5.4,.06,-.02,7],[-3.9,-3.4,5.6,.07,.02,8],[2.75,-1.2,5.0,.07,-.02,9],[3.1,-1.8,5.5,.075,.015,10],[3.65,-.7,5.2,.08,-.02,11],[3.4,-3.6,5.4,.07,-.02,12],[4.3,-2.4,5.6,.08,0,13]].forEach(([x,z,l,q,e,s])=>add(bamboo(x,z,l,s%3?'#34506a':'#3f6272',{seed:s,r:q,lean:e,leaf:'#2c4456',light:'#6f97a8',y:h(x,z)-.05,leafS:.26})));
  /* mended stones: a boulder and a slab with gold in the crack, lantern, ravens */
  [[hv?HV:-2.1,-.7,.40,3],[2.25,-1.6,.44,9],[-2.9,.7,.5,5],[3.1,.6,.55,7],[1.75,-3.4,.3,8],[-1.55,-3.1,.26,12]].forEach(([x,z,s,q])=>{add(boulder(s,'#45476a',{seed:q,at:[x,h(x,z)+s*.25,z],moss:'#34504e'}));});
  add(lantern([-1.9,0,-2.3],1.5,'#4a4c70','#ffb65c',{moss:'#3f5f58'}),lamp([-1.9,1.0,-1.9],'#ff9d48',8,4.5),halo(-1.88,1.14,-1.9,.55,.5,'#ff9a3c',.34),spot(-1.8,-1.6,1.1,.7,'#ff9a45',.24));
  add(raven([-1.9,1.48,-2.3],.46,'#23233c',1,2),raven([2.25,.62,-1.6],.44,'#23233c',-1,4),bird(-.95,3.42,.19,'#14142e',-40,{dir:1}),bird(-1.32,3.18,.13,'#14142e',-40,{up:-.5}),bird(1.02,3.62,.15,'#14142e',-40,{dir:-1}));
  for(let i=0;i<34;i++){const a=r()*6.283,d=2+2.4*r(),x=Math.cos(a)*d*1.3,z=Math.sin(a)*d-.6;if(z>2.6)continue;add(tuft(x,z,.14+.16*r(),'#2f4a52',{n:6,seed:i,r:.08,tip:'#7f9ab8',y:h(x,z)}));}
  add(litter(90,q=>{const x=(q()+q()-1)*4,z=3-6*q();return Math.hypot(x,z)<.6?null:[x,z];},['#4c6e68','#6d8c80','#33504e'],{s:.05,seed:6,y:.02}));
  /* gold in the stones, running out from under his feet */
  [[-.9,.5,2.75,3.2,2],[.95,.35,.25,3.0,5],[-.55,-.95,-2.2,3.6,7],[.6,-.95,-1.0,3.8,9],[.35,1.15,1.1,2.4,13],[-.4,1.2,2.1,2.0,15],[2.6,-2.6,-.4,2.4,17]].forEach(([x,z,a,l,q])=>add(vein(x,z,a,l,.013,'#f0a432',{seed:q,h,hot:'#ffd070'})));
  add(spot(0,-3.4,2.6,1.7,'#a8b4ff',.26,.05));
  /* the trace of the set: its weapon waits here */
  add(stand(hv,[-2.12,-.68],{to:[-.90,-.68],s:.84,y:.06},trace('wraith','sword',{at:[-2.12,.42,-.68],down:true,sink:.34,rot:[.06,.5,hv?.07:.20]}),halo(-2.0,1.15,-1.4,.55,.8,'#ffc46a',.20),lamp([-2.0,1.3,.1],'#ffd9a0',4,3)));
  return {root:g};}
