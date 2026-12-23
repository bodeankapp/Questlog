/* Whisperwood: the old speaking tree with light inside, ruined arches, glowing mushrooms, gold-green haze */
import * as K from './_kit.js';import * as O from './_o.js';
const {at,k,mix,noise}=K,HZ='#94b070',LEAF=['#28402a','#5f8230','#cfd65a'],BARK='#6a5a48';
export const look={key:['#f4f09a',3.1,[-3.2,5,-2.8]],fill:['#8cc0a8',1.9,[3,2,5]],rim:['#e4ff8a',3.6,[-2,3.6,-4.6]],rim2:['#5ff0c0',1.6,[4,1.2,-3]],sky:'#b8cc88',ground:'#2c3a24',hemi:.9,exp:1.08,shade:['#0a1408',.45],pool:.6,amb:'#3c4a34',edge:'#7c8a4c',haze:[HZ,9,46],reach:14,bloom:1,top:.42,low:.4};
export function build(){const g=O.G(),N=noise(8),r=K.rng(21);
  g.add(K.sky([[1.0,'#dfe48c'],[1.9,'#c0cf7c'],[2.8,'#84a874'],[3.7,'#417064'],[5,'#1c3e40']],{side:[['#fbf6b0',.8,-.9,2.5,1.3,1.4]]}));
  /* giant trunks fading into the haze */
  const far=(z,c,s,n,w0,seed)=>{const q=K.rng(seed);for(let i=0;i<n;i++){const px=-5+10*(i+q()*.8)/n,w=w0*(.6+q()),K0=k(z),b=at(px,1.2,z),t=[];for(let j=0;j<=5;j++)t.push([b[0]+(N(j*.7+i,seed)*.35)*K0,b[1]+j*.85*K0,z,w*K0*(j?1-.10*j:1.7)]);g.add(K.flat(K.tube(t,{n:8,jag:.07,seed:i}),c,s,{base:HZ,baseTo:.25,seed:i}));for(let j=0;j<2;j++){const a=t[2+j],e=(q()<.5?-1:1);g.add(K.flat(K.tube([a.slice(0,3).concat(a[3]*.5),[a[0]+e*.35*K0,a[1]+.3*K0,z,a[3]*.3],[a[0]+e*.75*K0,a[1]+.45*K0,z,a[3]*.08]],{n:5}),c,s,{seed:j}));}}};
  far(-60,'#b8c874','#92aa62',11,.12,2);g.add(K.mist(-54,1.4,2.6,'#d8e08c',.6,{seed:2}));far(-34,'#8ea65c','#648250',8,.15,5);g.add(K.mist(-29,1.35,2.2,'#c4d480',.55,{seed:4}));
  [[-1.7,3.9,-30,.8],[-.6,4.2,-31,.7],[.6,4.05,-30,.75],[-2.8,3.6,-30,.9],[3.6,3.7,-30,1]].forEach(([x,y,z,q],i)=>g.add(O.crown([[x,y,z,q],[x+.5,y-.25,z,q*.6]],['#6a8a50','#8ea85a','#b8cc6c'],{seed:i,loose:30,flat:.5})));
  const H=(x,z)=>K.free0(x,z,1.8,4)*(.26*N(x*.45+2,z*.45)+.5*K.smooth(2.4,5.5,Math.abs(x)))-.55*Math.exp(-(((x+1.6)/2.6)**2+((z+7.4)/2.1)**2)*1.3);
  g.add(K.terrain({h:H,seed:8,color:(x,z,y,s,q)=>{const n=N(x*.8,z*.8);return y<-.16?'#3c5040':n>.15?mix('#5c7034','#80883c',q):n<-.3?mix('#40402f','#564e38',q):mix('#2f5434','#456a38',q);}}));
  g.add(K.water({y:-.15,z0:-4,z1:-12,tint:'#3c5a44',refl:.62,clip:(x,z)=>Math.hypot((x+1.6)/3.4,(z+7.4)/2.7)<1,cols:40,rows:120}));
  for(let i=0;i<12;i++)g.add(K.W(K.poly(Array.from({length:7},(_,j)=>{const a=.4+j*.85,q=.17+.08*Math.sin(i);return [Math.cos(a)*q,Math.sin(a)*q*.9];})),'#7a9a3c',{at:[-3.6+4*r(),-.135,-6.2-2.4*r()],rot:[-Math.PI/2,0,r()*6],seed:i}));
  /* ruined arches behind the pond */
  {const z=-11.5,st='#7c8468';[[-3.3,1.75,1.9,0],[-.75,1.45,1.6,1]].forEach(([px,w,h,i])=>{const x=px*k(z)+ (i?-.5:0);g.add(K.arch([x,-.1,z],w,h,.42,.6,st,{n:9,seed:i+2,pointed:.25,rot:.1}));g.add(K.slab(w+1.5,.22,.8,st,[x,h+w*.62+.55,z],{seed:i}),K.slab(w+1.9,.12,.95,'#6c7858',[x,h+w*.62+.74,z],{seed:i+3}));for(let j=0;j<5;j++)g.add(K.vine(x-w/2-.3+j*(w+.6)/4,h+w*.62+.7,z+.5,.5+.9*r(),'#5a7c30',{seed:j+i*9,light:'#b4c850',s:.11}));g.add(O.foliage([0,1,2,3].map(j=>[x-w*.6+j*w*.42,h+w*.62+.95,z,.42+.1*(j%2)]),LEAF,{seed:i+3,loose:20,flat:.5}));});}
  /* the speaking tree */
  {const z=-6.2,q=k(z),b=at(1.62,O.gy(z),z),X=b[0],P=(x,y)=>[X+x,y,z];
    g.add(K.W(K.loft([{y:-.3,rx:1.35,rz:1.1},{y:.25,rx:1.02,rz:.9},{y:.9,rx:.80,rz:.76,x:-.02},{y:1.8,rx:.74,rz:.70,x:.03},{y:2.7,rx:.72,rz:.68,x:.10},{y:3.5,rx:.80,rz:.7,x:.14},{y:4.1,rx:.62,rz:.55,x:.2}],{n:13,jag:.09,seed:5}),BARK,{seed:5,jit:.15,grad:.25,at:[X,0,z]}));
    for(let i=0;i<13;i++){const a=i/13*6.283,o=[Math.cos(a),Math.sin(a)];g.add(K.W(K.tube([[X+o[0]*.62,1.7+.5*Math.sin(i*3),z+o[1]*.6,.10],[X+o[0]*.86,.75,z+o[1]*.8,.19],[X+o[0]*1.35,.16,z+o[1]*1.25,.21],[X+o[0]*(2+.4*Math.sin(i*5)),-.02,z+o[1]*2,.12],[X+o[0]*2.7,-.2,z+o[1]*2.6,.04]],{n:6,jag:.10,seed:i}),mix(BARK,'#3c3428',.3*(i%2)),{seed:i,jit:.14}));}
    /* hollow: light behind a dark, twisted rim */
    const hole=[[0,1.75],[.2,1.45],[.32,1.05],[.33,.6],[.24,.22],[-.24,.2],[-.34,.62],[-.30,1.1],[-.17,1.5]],HX=-.30,HZ1=z+.80;g.add(K.glow(K.poly(hole),'#d8ff7a',{at:[X+HX,.02,HZ1],rot:[0,-.28,0]}),K.glow(K.poly(hole.map(p=>[p[0]*.6,.15+p[1]*.74])),'#fbffd0',{at:[X+HX-.01,.02,HZ1+.03],rot:[0,-.28,0]}));g.add(K.W(K.tube(hole.concat([hole[0]]).map(p=>[p[0]*1.1,p[1]*1.04,0,.10]),{n:6,jag:.2,seed:3}),'#4a3e30',{at:[X+HX,0,HZ1+.03],rot:[0,-.28,0],jit:.15}));
    g.add(K.lamp([X-.5,.8,z+1.7],'#c8ff70',14,6),K.halo(1.42,1.35,z+1.2,.55,.62,'#c8ff70',.32));
    /* eyes and runes */
    [[-.52,2.42,.30],[.02,2.48,.24]].forEach(([x,y,s],i)=>g.add(K.glow(K.poly([[-s*.5,0],[-s*.1,s*.24],[s*.5,s*.10],[s*.1,-s*.16]].map(p=>[p[0]*(i?-1:1),p[1]])),'#eaff8c',{at:[X+x,y,z+.84-.02*i],rot:[0,-.2,0]})));
    [[-.62,1.95],[.40,1.9],[.52,1.4],[-.72,1.45],[.34,2.95],[-.4,3.0]].forEach(([x,y],i)=>g.add(K.glow(K.tube([[0,-.13,0,.018],[.05,0,0,.02],[-.03,.05,0,.02],[.03,.16,0,0]],{n:3}),'#7cffc0',{at:[X+x,y,z+Math.sqrt(Math.max(0,.60-x*x*.7))+.04],seed:i})));
    [[[0,3.6],[-.9,4.3],[-2,4.75],[-3.2,4.9]],[[.1,3.7],[1.1,4.4],[2.2,4.8],[3,4.9]],[[-.2,3.3],[-1.0,3.55],[-1.7,3.9],[-2.2,4.3]],[[.3,3.2],[1.0,3.3],[1.7,3.6],[2.4,3.7]],[[.1,4],[.3,5],[.2,6],[.4,7]]].forEach((l,i)=>g.add(K.W(K.tube(l.map((p,j)=>[...P(p[0],p[1]),(.36-.09*j)*(i>1&&i<4?.6:1)]),{n:7,jag:.12,seed:i}),BARK,{seed:i,jit:.14})));
    const cl=[[-3.2,5,.75],[-2.2,4.95,.8],[-1.4,4.9,.7],[-2.2,4.3,.5],[.2,5.2,.9],[1.3,4.9,.8],[2.3,4.95,.85],[3.1,4.8,.8],[2.4,3.8,.55],[-.6,5.3,.8],[-4,5.2,.8]].map(([x,y,s])=>[...P(x,y),s]);g.add(O.foliage(cl,LEAF,{seed:6,loose:60,sub:5,flat:.6}));
    cl.forEach((c,i)=>{for(let j=0;j<2;j++)g.add(K.vine(c[0]-.4+j*.7,c[1]-.25,z+.3+.3*j,.5+1.0*r(),'#587a30',{seed:i*3+j,light:'#c0d050',s:.085}));});
    g.add(O.foliage([[X-.85,.95,z+.5,.26],[X+.9,1.2,z+.4,.3],[X+.5,3.75,z+.5,.34],[X-.7,3.3,z+.3,.26]],LEAF,{seed:12,loose:20,flat:.5}));}
  /* branch and vines over the left side */
  {const z=-2.2;g.add(O.limb([[-3.9,-.2,z,.42],[-3.45,1.0,z,.30],[-3.5,2.1,z,.27],[-3.0,3.1,z,.2],[-2.2,3.6,z,.12],[-1.3,3.75,z,.04]],BARK,{seed:7,n:9}),O.crown([[-1.35,3.85,z,.30],[-1.95,3.85,z,.40],[-2.7,3.75,z,.5],[-3.5,3.5,z,.6],[-4.2,3,z,.6]],LEAF,{seed:3,loose:60,sub:5,flat:.6}));[[-1.25,3.65,.5],[-1.65,3.6,.9],[-2.05,3.6,.6],[-2.45,3.45,1.2],[-2.9,3.3,.8]].forEach(([x,y,l],i)=>g.add(K.vine(...at(x,y,z+.2),l,'#587a30',{seed:i,light:'#c0d050',s:.075})));}
  [[-2.1,-1.6,.55,1],[2.4,-1.2,.6,2],[-2.9,.2,.7,3],[2.9,.6,.7,4],[1.3,-3.8,.5,5],[-1.5,-3.6,.55,6]].forEach(([x,z,s,e])=>g.add(K.fern(x,z,s,'#7a9a3a',{seed:e,y:H(x,z)})));
  [[-1.85,0,-2.6,.38,3],[2.1,0,-2.3,.30,4],[-2.5,.05,1.3,.42,5],[2.6,.05,1.7,.4,6],[.6,0,-5,.3,8]].forEach(([x,y,z,q,s])=>g.add(O.stone(q,'#747a62',{seed:s,at:[x,y,z],moss:'#7a9238'})));
  [[-1.75,-1.35,.34],[-1.52,-1.5,.24],[-1.95,-1.25,.2],[-1.62,-1.2,.15],[1.62,-1.5,.30],[1.85,-1.35,.2],[1.48,-1.35,.16],[2.5,.4,.26],[2.7,.55,.17],[-2.45,.5,.24],[-2.6,.65,.15],[1.2,-3.5,.26],[1.0,-3.6,.18]].forEach(([x,z,h],i)=>g.add(O.shroom(x,H(x,z),z,h*1.25,i%3===1?'#8effd0':'#5ce8c8',{seed:i})));g.add(K.lamp([-1.7,.5,-.9],'#5cf0c8',4,3),K.lamp([1.7,.5,-1],'#5cf0c8',4,3));
  g.add(K.meadow(300,q=>{const z=3-11*q(),x=(-3.6+7.2*q())*Math.max(1,k(z)*.9),y=H(x,z);return y<-.12||Math.hypot(x,z)<1.05?null:[x,z,.10+.17*q(),y];},q=>mix('#3a6034','#8a9a40',q),{seed:5,tip:'#e0e070'}));
  [[-.4,5.2,-1.3,1.0],[-1.6,5.3,-2.2,1.1],[.5,5.2,.1,.8]].forEach(([a,b,c,w],i)=>g.add(K.beam([a,b],[c,.9],.25,w,-8+i,'#fdf6a8',.20)));
  for(let i=0;i<34;i++)g.add(K.glow(K.gem(.018+.02*r(),1),r()<.4?'#8effd0':'#f4ff9a',{at:[-4+8*r(),.3+3*r(),-1.2-6*r()],seed:i}));
  return {root:g};}
export const near=()=>K.live(O.grass(8,'#3a6034','#c0cc5c'),K.motes(16,{color:['#f4ff9a','#8effd0'],size:.02,dir:[.01,.07,0],wob:.3,flick:1,seed:2}));
