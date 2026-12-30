/* The Silent Grove (set Quiet Feed, from Ivy Throne and Whisperwood): a drowned temple the forest took back. Two ancient trees lean together into an arch behind the hero; light falls in from above, the black water lies still. */
import * as T from './_T.js';import {pic,rays} from './_S.js';import {raw} from './_D.js';
const {THREE,rng,rock,gem,loft,W,metal,glow,flat,sky,halo,mist,beam,water,boulder,box,plate,slab,pillar,tube,noise,mix,smooth,k,at,spot,lamp,motes,live,pebbles,group,litter,floor,curtain,patch,wind,shrub,lily,wall,top,fern}=T;
const TAU_=Math.PI*2,N=noise(9),ST=['#3a5a56','#476a62','#30504c'],JADE='#8fe8c8';
import {trace,stand} from './_trace.js';
export const look={key:['#f0ffc8',3.8,[-1.6,6.2,-3.6]],fill:['#b8e8dc',2.1,[3,3,5]],rim:['#8affd4',3.8,[-3.6,3.4,-4.2]],rim2:['#ffe09a',3.6,[4,3.2,-3.8]],sky:'#8fc8b0',ground:'#2c4a40',hemi:.95,exp:1.08,amb:'#24443e',edge:'#2f7a68',shade:['#02110f',.62],pool:.62,reflect:.12,haze:['#174840',14,60],top:.40,low:.45,bloom:.85};
export function near(){return live([...pebbles(9,['#5f7f74','#3f5c54'],{seed:3,s:.034}),...litter?[litter(12,r=>{const a=r()*6.283,d=.6+.9*r();return [Math.cos(a)*d,Math.sin(a)*d];},['#5f8f4a','#8db45a','#3f6b3a'],{s:.036,seed:4,kind:'matte'})]:[]],motes(16,{color:['#c8ffd8','#8affd0','#fff0b0'],size:.013,box:[2.6,3.4,1.5],dir:[.02,.07,0],wob:.2,seed:4,flick:1}));}
export function build(hv){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(8);
  add(sky([[1.0,'#1c5048'],[1.9,'#2f7a68'],[2.8,'#58a878'],[3.6,'#90c880'],[4.8,'#d0f098']],{side:[['#d8ffcc',.6,0,4.6,1.7,1.4]]}));
  /* back wall with a high round opening */
  {const z=-15,V=pic(z),q=rng(4);for(let y=0,row=0;y<5;y+=.32,row++)for(let x=-5.4-(row%2)*.28;x<5.4;){const b=.45+.3*q(),cx=x+b/2;x+=b;if(Math.hypot(cx/1.15,y+.16-3.4)<1.9)continue;V.add(slab(b-.02,.30,.4,mix('#28423f','#3a5a54',q()),[cx,y+.16,(q()-.5)*.08],{seed:q()*1e5|0}));}
    for(let i=0;i<30;i++){const a=i/30*6.283,e=6.283/30,R0=1.86,R1=2.14+.05*(i%2),P=(t,R)=>[Math.cos(t)*R*1.15,3.4+Math.sin(t)*R];V.add(W(plate([P(a,R0),P(a,R1),P(a+e*.95,R1),P(a+e*.95,R0)].reverse(),.6,{bevel:.02}),mix('#4c6a62','#64847a',q()),{seed:i}));}add(V);
    /* outside: pale green forest light */for(let i=0;i<9;i++){const x=-1.9+.47*i;add(flat(tube([[...at(x,1.2,-40),.05*k(-40)],[...at(x+.05,4.8,-40),.035*k(-40)]],{n:6}),'#5fae8c','#3f8a72',{L:[0,.3,.9]}));}add(mist(-30,1.6,2.9,'#a8ecc0',.6,{seed:3}));}
  /* two ancient trees that lean together into an arch, older than the temple; lights sleep in the bark */
  {const z=-7,Q=pic(z),q=rng(7),BK=['#4a4438','#3a3a32','#5a5040'],lim=(P,c,i,n=9)=>{const m=W(tube(P,{n,jag:.09,seed:i+3}),c,{jit:.16,grad:.3,seed:i});top(m,'#5f8a3c',{min:.55,cover:.5,seed:i});Q.add(m);};
    [-1,1].forEach((s,k)=>{lim([[s*2.05,-.4,0,.62],[s*1.92,.6,0,.44],[s*1.98,1.7,-.05,.38],[s*1.78,2.8,-.05,.33],[s*1.25,3.75,0,.27],[s*.52,4.35,.05,.20],[-s*.35,4.62,.10,.10]],BK[k],k,11);
      /* branches, like antlers against the light */[[[s*1.85,2.6,0,.20],[s*2.5,3.3,.1,.14],[s*2.75,4.1,.1,.09],[s*3.2,4.7,.1,.03]],[[s*2.45,3.2,.1,.12],[s*3.1,3.45,.1,.08],[s*3.7,4.0,.1,.02]],[[s*1.35,3.6,0,.16],[s*1.55,4.3,.1,.10],[s*1.35,5.0,.1,.03]],[[s*.75,4.2,.05,.12],[s*.70,4.8,.1,.07],[s*.95,5.3,.1,.02]],[[s*1.9,1.9,.1,.13],[s*1.45,2.25,.3,.08],[s*1.32,2.75,.4,.02]]].forEach((P,i)=>lim(P,BK[(i+k)%3],i+k*9+4,6));
      /* roots */[[-.9,.55,.9],[.25,.95,1.2],[.9,.4,.8],[-.35,.8,1.4]].forEach(([dx,l,dz],i)=>lim([[s*1.95,.45,.2,.26],[s*1.95+dx*.6,.18,.5+dz*.3,.20],[s*1.95+dx,-.05,.6+dz*.7,.13],[s*1.95+dx*1.35,-.3,.7+dz,.05]],BK[i%3],i+k*5+20,7));
      /* light in the cracks of the bark, mushrooms like small shelves */for(let i=0;i<7;i++){const y=.7+.42*i,x=s*(1.93-.06*Math.max(0,y-2.2)*(y-2.0))+(q()-.5)*.3;Q.add(glow(tube([[x,y,.40,.004],[x+.05*(q()-.5),y+.12,.42,.020],[x+.08*(q()-.5),y+.26,.38,.004]],{n:4}),i%2?'#5fffb0':'#c8ffd8'));}
      [[.55,1.0],[.62,1.35],[.40,1.6]].forEach(([e,y],i)=>{Q.add(W(loft([{y:0,rx:.03,rz:.03},{y:.03,rx:.17-.03*i,rz:.13},{y:.09,rx:.10,rz:.08},{y:.11,rx:.01,rz:.01}],{n:8}),'#d8c890',{at:[s*(1.92-e*.62),y,.30],jit:.1}));});});
    add(Q);[[-1.9,1.6],[1.9,2.1],[-1.6,3.1],[1.5,3.3]].forEach(([x,y])=>add(halo(x,y,z+1.6,.5,.6,'#3fe0a0',.20)));
    add(curtain(-1.5,-.5,4.5,-6.0,9,.3,1.0,.12,{seed:13}),curtain(.5,1.6,4.5,-6.0,9,.3,1.0,.12,{seed:15}));}
  /* pillars, ivy, torn curtain of leaves above */
  [[-3.1,-4.6,5.2,.34,0],[3.1,-4.6,5.2,.34,0],[-4.2,-7.5,7.0,.42,0],[4.2,-7.5,7.0,.42,0],[-3.9,-1.6,2.6,.34,1],[3.95,-1.6,3.3,.34,1]].forEach(([x,z,h,R,b],i)=>{add(pillar([x,-.3,z],h,R,'#54746a',{seed:i+2,drums:5,broken:b}),wind([x,-.3,z],R,.2,h*.8,2.2,.17,{seed:i}));});
  add(curtain(-4.6,-1.7,4.75,-3.6,15,.4,1.9,.15,{seed:3}),curtain(1.7,4.6,4.75,-3.6,15,.4,1.8,.15,{seed:5}));
  /* still water with stepping floor */
  add(water({y:-.20,tint:'#0c2f2c',refl:.80,rough:.013,seed:4,streak:2.2,glint:'#8affd0',z1:-15}));
  const isl=(x,z)=>Math.hypot(x*.86,z*.95)<2.15+.25*N(x*1.4,z*1.4)||(Math.abs(x)<.95+.2*N(z,3)&&z<0&&z>-6)||(z>1.2&&Math.abs(x)<2.4+.4*N(x,z));
  add(floor({x0:-3.4,x1:3.4,z0:5,z1:-5.6,inside:isl,color:q=>mix('#33504c','#557468',q),moss:'#5f8a3c',mossN:.42,seed:6}));
  [[-2.2,-1.0,.34,3],[2.6,-1.0,.36,4],[-2.9,1.3,.42,5],[3.0,1.5,.4,6],[-1.9,-3.4,.26,7],[1.95,-3.4,.28,8]].forEach(([x,z,s,q])=>add(boulder(s,'#56766c',{seed:q,at:[x,-.08,z],moss:'#6a963f'})));
  [[-2.7,-.1,-2.2,.36],[2.75,-.1,-2.2,.36],[-3.5,.0,.3,.5],[3.6,.0,.4,.5]].forEach(([x,y,z,s],i)=>add(shrub(x,y,z,s,{seed:i+2})));[[-2.4,.5,.42,2],[2.45,.7,.42,3],[-3.3,-1.0,.5,4],[3.35,-.8,.5,5]].forEach(([x,z,s,q])=>add(fern(x,z,s,'#4a8a5a',{seed:q,y:-.05})));
  [[-2.3,-2.3,.22,'#ffe0a0'],[2.2,-2.0,.24,null],[-3.0,-.4,.25,null],[3.1,-.1,.22,'#ffc8e0'],[-1.8,-4.4,.24,null],[1.7,-4.6,.25,'#ffe0a0'],[-3.7,-2.6,.3,'#ffc8e0'],[3.7,-2.9,.3,null]].forEach(([x,z,s,c],i)=>add(lily(x,z,s,-.20,{seed:i,flowerC:c})));
  /* light falling in */
  [[-1.1,-2.5,.35,1.1,-5,.34],[1.1,2.4,.35,1.1,-5,.32],[-1.9,-3.7,.3,1.0,-4,.30],[1.9,3.6,.3,1.0,-4,.28]].forEach(([a,b,w,q,z,s])=>add(beam([a,5.3],[b,.5],w,q,z,'#e8ffb8',s)));
  add(spot(-1.0,-1.6,1.3,.9,'#d0ffd0',.26),spot(1.2,-2.0,1.3,.9,'#d0ffd0',.24),lamp([-2.8,1.0,-3],'#4fe8b0',9,6),lamp([2.8,1.0,-3],'#4fe8b0',9,6),lamp([0,5.0,-3.4],'#f0ffc0',16,6));
  for(let i=0;i<50;i++)add(glow(gem(.010+.014*r(),1.4),r()<.4?'#fff0b0':'#8affd0',{at:at(-3.4+6.8*r(),.7+3.0*r(),-1-5*r())}));
  /* the trace of the set: its weapon waits here */
  add(stand(hv,[-2.15,-1.05],{to:[-1.18,-.7],s:.8},trace('hydra','staff',{at:[-2.15,.0,-1.05],sink:.02,rot:hv?[0,Math.PI-.2,-.05]:[0,.2,.10]}),halo(-2.0,1.9,-1.4,.6,.7,'#4fffc0',.18),lamp([-1.9,2.0,-.1],'#d8ffe0',5,3)));
  return {root:g};}
