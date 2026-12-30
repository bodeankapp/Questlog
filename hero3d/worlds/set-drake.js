/* The Dragon's Maw (set Deadline Drake, from Lava Peaks and Ember Depths): on the dragon's peak lies the skull of the first dragon, as big as a gatehouse. Fire still burns in its throat; the hero stands in front of the open jaws. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,cloud,ridge,terrain,boulder,plate,tube,noise,mix,smooth,free0,at,k,spot,lamp,motes,live,pebbles,poly} from './_kit.js';
import {crust,smoke} from './_D.js';
import {pic,pair,floor,orb,bird,rays} from './_S.js';
import * as O from './_o.js';import {flame as fire} from './_T.js';
const N=noise(11),A='#2a2530',B='#1c1822',C='#3c3340',BONE='#a8917e',BONE2='#7c675e';
import {trace,stand} from './_trace.js';
export const look={key:['#ffa04c',3.5,[-1.2,4.4,-5.0]],fill:['#ffd0b0',2.15,[-3,3.2,5]],rim:['#ff8a2a',4.2,[3.6,2.8,-4.0]],rim2:['#ffb03c',3.6,[-3.8,2.8,-4.0]],sky:'#b06a62',ground:'#5a2414',hemi:.85,exp:1.08,amb:'#402830',edge:'#8a3a20',
  shade:['#0a0304',.66],pool:.64,haze:['#2e1220',15,60],top:.44,low:.46,bloom:.95};
export function near(){return live(pebbles(16,['#33272c','#231b20','#5a4644'],{seed:7,s:.042}),motes(26,{color:['#ff8a34','#ffc45a','#ff5a24'],size:.014,box:[2.6,3.5,1.6],dir:[.05,.30,0],wob:.2,seed:6,flick:1.2}));}
export function build(hv){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(4),R=noise(2);
  add(sky([[1.0,'#c8482a'],[1.8,'#9a2f2c'],[2.4,'#642032'],[3.1,'#381630'],[4.8,'#120818']],{jit:.02,side:[['#ff7a34',.45,0,1.7,2.6,.7]]}));
  [[-3.4,3.2,2.6,.32],[3.5,3.0,2.6,.34],[-2.2,3.9,2.4,.14],[2.4,3.85,2.4,.14]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#d8502c','#3a1428',{n:10,seed:i+3,L:[-x*.2,-.8,.3],base:'#c84a2c',flatten:.5})));
  add(ridge(-90,O.peaks([[-3.7,3.0,.7],[-2.7,2.5,.5],[-1.9,2.2,.4],[1.9,2.25,.4],[2.8,2.8,.55],[3.8,3.1,.7]],1.6,{seed:3,p:.85}),'#9a3a2c','#481a28',{base:'#e0602c',L:[0,.4,.5],seed:3,foot:1.3,n:120,rows:8}),mist(-80,1.5,2.0,'#ff7a30',.55,{seed:3}));
  add(ridge(-46,x=>1.45+.4*Math.max(0,R(x*1.4+9,3,4))+.35*smooth(1.6,4,Math.abs(x)),'#5a2628','#221018',{base:'#8a3020',L:[0,.5,.5],seed:9,foot:1.0,n:110,rows:7}),mist(-38,1.2,1.7,'#d8481f',.5,{seed:8}));
  /* the skull, in picture units */
  const z=-7.5,Q=pic(z),B1=(q)=>mix(BONE2,BONE,q),q=rng(9),add2=(...a)=>a.forEach(x=>Q.add(x)),bone=(pts,d,at_,c=.5,o={})=>W(plate(pts,d,{bevel:o.b||.05}),B1(c),{at:at_,seed:(c*1e4)|0,jit:.10,grad:o.g==null?.25:o.g});
  /* throat: rings of fire, hottest behind his shoulders */
  {const F=[[1.75,'#4a0f0c'],[1.56,'#a82c10'],[1.40,'#f0641a'],[1.20,'#ff9428'],[.98,'#ffbe4a'],[.70,'#ffe08a']];F.forEach(([s,c],i)=>{const n=26,P=Array.from({length:n},(_,j)=>{const a=j/n*6.283,e=s*(1+(q()-.5)*.13);return [Math.cos(a)*e*.92,Math.sin(a)*e*1.12];});add2((i<2?flat:glow)(poly(P),c,i<2?c:{at:[0,1.80,-1.1+i*.05],jit:.10},i<2?{at:[0,1.80,-1.1+i*.05],jit:.06}:undefined));});}
  /* upper skull: snout, brows, cheek bones. Each half is a stack of facets around the nose ridge */
  const half=s=>{const H=group(),M=p=>p.map(([x,y])=>[x*s,y]),o=(p,d,Z,c,op)=>{const l=M(p);if(s<0)l.reverse();H.add(bone(l,d,[0,0,Z],c,op));};
    /* cheek and jaw joint */o([[1.28,1.1],[1.62,.9],[1.98,1.5],[2.05,2.5],[1.72,3.0],[1.30,2.75],[1.42,2.1]],.55,-.25,.25);
    /* upper jaw rim over the mouth */o([[0,2.98],[0,3.42],[.55,3.55],[1.18,3.35],[1.62,2.85],[1.50,2.25],[1.28,2.35],[1.12,2.72],[.62,2.92]],.65,.05,.75);
    /* face between nose and eye */o([[0,3.35],[0,3.98],[.34,4.02],[.62,3.72],[.60,3.40]],.6,.25,.95);
    /* brow over the eye */o([[.55,3.80],[.86,4.05],[1.55,3.92],[1.98,3.45],[1.80,3.30],[1.42,3.62],[.92,3.66]],.62,.30,.9);
    /* temple under the eye */o([[1.16,3.28],[1.80,3.36],[2.02,2.95],[1.70,2.78],[1.35,3.0]],.5,.12,.55);
    /* eye: dark socket and a burning slit */
    H.add(W(rock(.33,3,.1),'#180a0c',{at:[1.18*s,3.47,.16],scale:[1.35,.62,.5],rot:[0,0,-.30*s]}),glow(gem(.19,.62),'#ff5a10',{at:[1.16*s,3.47,.42],scale:[1.7,1,.6],rot:[0,0,-.32*s]}),glow(gem(.075,1.6),'#ffd070',{at:[1.15*s,3.47,.56]}));
    /* nostril */H.add(W(gem(.11,.7),'#1a0b0c',{at:[.24*s,3.20,.72],scale:[1.2,1,.6],rot:[0,0,.6*s]}));
    /* horns */H.add(W(tube([[1.42*s,3.82,-.1,.30],[1.85*s,4.18,-.25,.26],[2.40*s,4.28,-.3,.20],[2.88*s,4.05,-.2,.14],[3.18*s,3.62,0,.08],[3.24*s,3.22,.15,.01]],{n:8,jag:.05,seed:3}),'#4a3634',{seed:5,jit:.16,grad:-.2}),W(tube([[1.90*s,3.05,-.1,.20],[2.35*s,3.02,-.05,.15],[2.70*s,2.78,.1,.08],[2.86*s,2.45,.25,.01]],{n:7,jag:.05,seed:5}),'#4a3634',{seed:8,jit:.16,grad:-.2}),W(tube([[.72*s,3.98,.05,.14],[.90*s,4.32,-.1,.09],[1.0*s,4.62,-.2,.01]],{n:6}),'#4a3634',{seed:9}));
    /* upper teeth: long at the corner, short in the middle */[[1.36,2.36,.80,.135],[1.12,2.66,.58,.11],[.86,2.86,.44,.095],[.60,2.95,.30,.08]].forEach(([x,y,l,w],i)=>H.add(W(loft([{y:.10,rx:w,rz:w},{y:-l*.45,rx:w*.72,rz:w*.72,x:-.03*s},{y:-l,rx:.006,rz:.006,x:.05*s}],{n:5,jag:.06,seed:i+3}),'#e2cba4',{at:[x*s,y,.42-.02*i],seed:i,jit:.1,grad:-.3})));
    /* lower jaw comes forward along the ground */H.add(W(loft([{y:0,pts:[[-.30,-1.4],[.30,-1.4],[.24,.95],[-.14,.95]].reverse()},{y:.36,pts:[[-.2,-1.4],[.22,-1.4],[.15,.85],[-.08,.85]].reverse()}]),B1(.4),{at:[1.60*s,-.02,.1],rot:[.04,.10*s,0],seed:4,jit:.12}));
    [[1.60,.98,.55,.11],[1.61,.58,.72,.13],[1.60,.12,.95,.15],[1.60,-.35,.6,.12]].forEach(([x,Z,l,w],i)=>H.add(W(loft([{y:-.05,rx:w,rz:w},{y:l*.5,rx:w*.7,rz:w*.7,x:.02*s},{y:l,rx:.006,rz:.006,x:-.06*s}],{n:5,jag:.06,seed:i+13}),'#e2cba4',{at:[(x-.02*i)*s,.30,Z],seed:i,jit:.1,grad:.4})));
    return H;};
  add2(half(-1),half(1));
  /* nose ridge plates */
  [[4.02,.20,.40],[3.72,.24,.62],[3.44,.27,.72]].forEach(([y,w,Z],i)=>add2(W(loft([{y:0,rx:w,rz:.18},{y:.30,rx:w*.5,rz:.10,z:-.1},{y:.42,rx:.01,rz:.01,z:-.14}],{n:5,seed:i}),B1(1),{at:[0,y-.12,Z],seed:i})));
  Q.scale.multiplyScalar(.94);Q.position.y-=.02;add(Q);add(halo(0,1.85,z+.4,1.8,1.7,'#ff6a1c',.22),halo(-1.08,3.38,z+2,.42,.30,'#ff5a14',.6),halo(1.08,3.38,z+2,.42,.30,'#ff5a14',.6));
  add(lamp([0,4.2,z+4.2],'#ffd8b8',26,8),lamp([0,2.6,z-.6],'#ff7a28',50,9),lamp([-3.1,.8,-3.2],'#ff6a24',16,6),lamp([3.1,.8,-3.2],'#ff6a24',16,6));
  /* ribs of the old dragon rise left and right */
  [[-5.4,-5.2,1],[-5.0,-2.6,2],[-4.7,-.4,3],[5.4,-5.2,4],[5.0,-2.6,5],[4.7,-.4,6]].forEach(([x,Z,s])=>{const d=x<0?1:-1;add(W(tube([[x,-.3,Z,.24],[x-.45*d,1.4,Z,.22],[x-.25*d,2.9,Z,.18],[x+.55*d,4.1,Z,.12],[x+1.5*d,4.8,Z+.1,.02]],{n:7,jag:.07,seed:s}),mix(BONE2,BONE,.3),{seed:s,jit:.13,grad:.3}));});
  /* fire at the jaw */
  [[-2.62,-3.0,.62,3],[2.66,-3.1,.60,5],[-3.35,-1.6,.42,7],[3.3,-1.5,.44,9]].forEach(([x,Z,s,q])=>{for(let i=0;i<5;i++)add(boulder(.16+.08*r(),'#2b1f22',{seed:q+i,at:[x+Math.cos(i*1.25)*.34*s*1.5,.05,Z+Math.sin(i*1.25)*.3]}));add(fire([x,.05,Z],s,{seed:q}));add(halo(x,.6,Z+.4,.75,.7,'#ff6a1c',.42),spot(x*.9,Z+.7,1.4,1.0,'#ff6a20',.34));});
  /* ground: black crust over embers */
  const h=(x,z)=>free0(x,z,1.7,4)*(.18*N(x*.7,z*.7,3)+.40*smooth(2.6,6,Math.abs(x))),hot=(x,z)=>smooth(.10,.5,N(x*.62+3.3,z*.62+1.7,2)+.55*smooth(3.2,.4,Math.hypot(x*.7,z+4.6)))*smooth(1.35,2.2,Math.hypot(x,z));
  add(floor({h,hot,gold:['#3a1210','#ff6a1c','#ffb03c'],base:'#1c1114',s:.80,gap:.055,seed:5,bump:.03,z1:-24,color:(x,z,q)=>mix(mix(mix(A,B,smooth(-.3,.4,N(x*.8,z*.8))),'#5a2018',.35*hot(x,z)),q<.5?'#1c1418':C,.4*q)}));
  add(spot(0,-3.6,2.6,2.0,'#ff7a20',.5,.06));
  for(let i=0;i<46;i++){const Z=3-11*r(),x=(r()-.5)*2*(3+(8-Z)*.4);if(Math.hypot(x,Z)<1.8||(Math.abs(x)<2.4&&Z<-2))continue;const s=.05+.24*r()*r();add(boulder(s,i%3?'#33272c':'#4a383a',{seed:i,at:[x,h(x,Z)+s*.2,Z]}));}
  for(let i=0;i<70;i++)add(glow(gem(.010+.018*r(),1.5),r()<.5?'#ffc04a':'#ff6a26',{at:at(-3.4+6.8*r(),.8+3.4*r(),-1-6*r())}));
  /* the trace of the set: its weapon waits here */
  const T=stand(hv,[-2.45,-.55],{},trace('drake','axe',{at:[-2.45,.02,-.55],sink:.12,rot:[-.06,.35,hv?.05:.16]}),lamp([-2.2,1.6,.5],'#ffd0a0',5,3));add(T);for(let i=0;i<5;i++)T.add(boulder(.15+.05*(i%2),'#3c3038',{seed:i+60,at:[-2.45+.24*Math.cos(i*1.26),.05,-.55+.2*Math.sin(i*1.26)]}));
  return {root:g};}
