/* Frostspire: a tower of ice on a snowy cliff, violet winter evening with pink clouds */
import * as K from './_kit.js';import * as O from './_o.js';
const {at,k,mix,noise}=K,HZ='#9a84d8',SN='#c8ccf0';
export const look={key:['#ffc4dc',3.0,[-3.8,4.4,-3.0]],fill:['#8a9cec',2.2,[3,2,5]],rim:['#ffb0d8',3.0,[-2.6,3,-4.6]],rim2:['#70c8ff',2.6,[4,2,-3.5]],sky:'#b4acec',ground:'#5c64a8',hemi:1.0,exp:1.04,shade:['#100a34',.42],pool:.55,amb:'#403c70',edge:'#8878b8',haze:[HZ,14,78],reach:14,bloom:.75,top:.36,low:.35};
export function build(){const g=O.G(),N=noise(55),r=K.rng(81);
  g.add(K.sky([[1.2,'#ffc0d0'],[1.9,'#f09cd0'],[2.7,'#b07cdc'],[3.6,'#7058c0'],[5,'#382c80']],{side:[['#ffd8d0',.7,-1.8,2.2,1.4,.8]]}),K.stars(50,{y0:3.4}));
  [[-3.3,2.7,3.0,.55,1],[-1.6,2.35,2.0,.34,2],[3.6,2.85,2.6,.5,3],[.5,2.15,1.8,.26,4],[-4.2,3.4,2,.4,5]].forEach(([x,y,w,h,s])=>g.add(K.cloud(x,y,-104,w,h,'#ffc0d4','#a068c4',{n:12,seed:s,L:[-.6,.6,.3]})));g.add(O.streaks([[.4,3.3,2.6,.13,.05],[-1.8,3.75,2.4,.12,.04],[2.7,3.65,2.6,.14,.05]],'#ffa8d0','#8058bc',{seed:3}));
  g.add(K.ridge(-94,O.peaks([[-3.8,2.7,1],[-2.6,2.95,1],[-1.6,2.6,.7],[-.5,2.35,.7],[.6,2.6,.8],[2.0,2.9,1],[3.4,3.1,1.2],[4.6,2.8,1]],1.6,{seed:5,p:.95,rough:.08}),'#f4d4f0','#7868c4',{base:'#e4a8d8',foot:1.3,n:150,rows:9,L:[-.75,.45,.2],seed:4,baseTo:.5}),K.mist(-86,1.55,2.05,'#f4b8dc',.7,{seed:3}));
  g.add(K.ridge(-62,O.peaks([[-3.9,2.35,1],[-2.5,2.1,.8],[-1.2,1.85,.6],[.4,1.8,.6],[3.2,2.4,1],[4.4,2.6,1]],1.4,{seed:9,p:.95,rough:.07}),'#c8c0f0','#5450a4',{base:'#a890d8',foot:1.1,n:130,rows:7,L:[-.75,.45,.2],seed:8,baseTo:.5}),K.mist(-54,1.35,1.8,'#c8a4e4',.6,{seed:5}));
  const q0=K.rng(3);for(let i=0;i<30;i++){const px=-5.2+10.4*(i+q0()*.8)/30,z=-34-8*q0(),w=at(px,1.42,z);g.add(K.pine(w[0],z,(.35+.45*q0())*k(z),'#7c80cc',{y:w[1],seed:i,flatTo:['#4c4c9c',[-.6,.7,.3],'#9a88d4']}));}
  const cliff=x=>-5.2+.6*N(x*.5,3),H=(x,z)=>K.free0(x,z,1.8,3.8)*(.24*N(x*.45,z*.45)+.5*K.smooth(2,5.5,Math.abs(x)))-3.2*K.smooth(0,2.2,cliff(x)-z)*(1-K.smooth(-15,-24,z));
  g.add(K.terrain({h:H,seed:5,jit:.05,color:(x,z,y,s,t)=>{const n=N(x*.7,z*.9);return s>.45?mix('#6468b4','#8088cc',t):n>.2?mix('#d4d0f0','#ece4f8',t):n<-.25?mix('#a4a8e0','#b8b8ec',t):mix('#bcbcec','#d0ccf0',t);}}));
  /* the spire: tower rooms, ice blades around, steps up to the gate */
  {const z=-14.5,q=k(z),b=at(1.72,1.22,z),X=b[0],Y=b[1],ICE='#7cc4f4',W=K.W,M=(l,c,o={})=>W(K.loft(l.map(p=>({y:p[0]*q,rx:p[1]*q*1.12,rz:p[1]*q*1.12,rot:p[2]||0})),{n:o.n||8,jag:o.jag||.03,seed:o.s||1}),c,{kind:o.k||'wmetal',seed:o.s||1,jit:.16,grad:-.15,at:[X+(o.x||0)*q,Y+(o.y||0)*q,z+(o.z||0)*q]});
    g.add(O.crag(X,Y+.1,z,1.15*q,.65*q,-5,'#6a70b8',SN,{n:20,seed:4,drop:.28}));
    g.add(M([[0,.40],[.10,.36],[.16,.33],[.80,.27],[.86,.34],[.92,.34]],'#8ab4ec',{s:2}),M([[.92,.25],[1.36,.205],[1.42,.27],[1.47,.27]],'#94c4f4',{s:3}),M([[1.47,.19],[1.72,.17],[1.76,.23],[1.80,.23]],'#9cd0f8',{s:4}),M([[1.80,.19],[2.02,.10],[2.42,.012]],'#b8ecff',{s:5,n:7}));
    [[.86,.34],[1.42,.27],[1.76,.23]].forEach(([y,w],j)=>{for(let i=0;i<10;i++){const a=i/10*6.283+j*.3;g.add(M([[y+.02,.035],[y+.11+.05*(i%2),.028],[y+.22+.08*(i%2),.002]],'#c4f0ff',{x:Math.cos(a)*w*.97,z:Math.sin(a)*w*.97,n:5,s:i}));}g.add(W(K.loft([{y:0,rx:w*1.04*q,rz:w*1.04*q},{y:.03*q,rx:w*.98*q,rz:w*.98*q}],{n:10}),SN,{at:[X,Y+(y+.05)*q,z]}));for(let i=0;i<12;i++){const a=i/12*6.283;g.add(W(K.tube([[0,0,0,.018*q],[0,-(.06+.07*r())*q,0,0]],{n:4}),'#a4e4ff',{kind:'wmetal',at:[X+Math.cos(a)*w*q,Y+y*q,z+Math.sin(a)*w*q]}));}});
    /* side turrets */
    [[-.52,.62,.15,.2],[.50,.82,.14,-.1],[.30,.52,.13,.42],[-.80,.36,.12,.1]].forEach(([x,h,w,dz],i)=>{g.add(M([[0,w*1.25],[.08,w],[h,w*.86],[h+.04,w*1.2],[h+.08,w*1.2]],'#84b0e8',{x,z:dz,s:i+7}),M([[h+.08,w*.95],[h+.52,.004]],'#b4e8ff',{x,z:dz,s:i+8,n:6}));g.add(K.glow(K.box(.05*q,.12*q,.02*q),'#fff0b0',{at:[X+x*q,Y+h*.62*q,z+(dz+w*.94)*q]}));});
    [[-.12,.52],[.13,.62],[-.02,1.18],[.08,1.6]].forEach(([x,y],i)=>g.add(K.glow(K.box(.055*q,.15*q,.03*q),i%2?'#ffe8a0':'#ffd890',{at:[X+x*q,Y+y*q,z+[.305,.29,.225,.185][i]*q]})));
    g.add(K.arch([X-.02*q,Y,z+.37*q],.17*q,.16*q,.045*q,.10*q,'#c4e4fc',{n:7,pointed:.4,legN:3}),K.glow(K.poly([[-.08,0],[.08,0],[.08,.17],[0,.27],[-.08,.17]].map(p=>[p[0]*q,p[1]*q])),'#ffe49a',{at:[X-.02*q,Y,z+.385*q]}),K.stairs([X-.02*q,Y-.30*q,z+.78*q],.26*q,7,.043*q,.055*q,e=>mix('#a8b0ec','#ccd0f8',e)));
    [[-.36,.62,.10,-.3,.1],[.42,.95,.10,.18,-.1],[-.62,.48,.08,-.45,.35],[.72,.6,.09,.42,.2],[.18,.35,.07,.2,.6],[-.28,.34,.07,-.35,.55],[-.98,.42,.08,-.3,.1],[.95,.45,.08,.4,.2]].forEach(([x,h,w,l,dz],i)=>g.add(K.crystal(X+x*q,z+dz*q,h*q,i%2?'#7cd0ff':'#9ce4ff',{r:w*q,lean:[l,.1],seed:i+2,y:Y-.05*q})));
    g.add(K.halo(1.72,3.62,z,.38,.5,'#a8e8ff',.42),K.halo(1.70,1.45,z+3,.35,.35,'#ffd890',.35),K.beam([1.72,3.55],[1.72,4.6],.05,.22,z,'#b8f0ff',.35));g.add(O.fall(1.12,1.12,.72,z+.70*q,.14,{c:['#e8f8ff','#a8dcff','#80b0f0'],seed:3}));
    [[-1.02,1.5],[1.05,2.0],[1.35,1.7],[-1.25,1.2]].forEach(([x,h],i)=>g.add(K.pine(X+x*q,z+1.4,h,'#4c5ca4',{y:Y-.15*q-.4*(i%2),seed:i+3,snow:'#dcd8f8'})));}
  g.add(K.cloud(.2,.86,-12.5,2.4,.18,'#f0c8ec','#9484d4',{n:10,seed:7}),K.cloud(-2.4,.92,-13,2.2,.2,'#f0c8ec','#9484d4',{n:10,seed:8}),K.mist(-11.5,.8,1.2,'#d4b4ec',.55,{seed:8}));
  /* frozen stone bridge over the gap */
  g.add(O.bridge([.55,-.02,-5.0],[1.72*k(-14.5)-.7,.30,-10.4],-5,3,'#7c80c0',{d:1.3,t:.32,hump:.5}));
  /* foreground: pines, snow lantern, ice shards, drifts */
  [[-2.4,-3.3,4.6,1],[-3.3,-2.2,4.2,2],[3.3,-2.8,4.4,3],[-3.6,-5,6,4],[4.2,-3.4,5.6,5]].forEach(([px,z,h,s])=>{const x=px*k(z);g.add(K.pine(x,z,h,'#3c4c90',{y:H(x,z)-.05,seed:s,snow:'#d8d4f6'}));});
  g.add(O.lantern([-1.72,.0,-2.5],1.75,{c:'#747cbc',rf:'#5058a0',snow:'#e4e0fa',light:8,dist:5,win:'#ffd070'}));
  [[2.0,-2.3,1.0,.17,[.22,.05]],[2.3,-2.2,.65,.14,[.55,0]],[1.75,-2.45,.55,.12,[-.3,0]],[2.6,.9,.5,.13,[.3,0]],[2.8,1.0,.32,.1,[.6,0]],[-2.6,.7,.55,.13,[-.25,0]],[-2.8,.85,.34,.1,[-.6,0]],[-1.1,-4.3,.6,.13,[-.2,0]]].forEach(([x,z,h,w,l],i)=>g.add(K.crystal(x,z,h,i%3?'#84d4ff':'#a8ecff',{r:w,lean:l,seed:i+1,y:H(x,z)})));g.add(K.lamp([2,.6,-1.5],'#70d0ff',4,3));
  [[2.5,-.9,.4,2],[-2.4,-.8,.36,3],[2.6,2.0,.4,4],[-2.7,2.0,.45,5],[1.3,-3.9,.3,6]].forEach(([x,z,s,e])=>g.add(O.stone(s,'#6870b4',{seed:e,at:[x,H(x,z),z],moss:'#dcd8f8'})));
  g.add(K.paving({x0:-1.6,x1:1.6,z0:3.4,z1:-4.9,s:[.66,.5],inside:(x,z)=>Math.abs(x+.10*z)<.70&&N(x*1.4,z*1.4)>-.22,color:q=>mix('#8c94d4','#b0b4ec',q),seed:6,h:.1,y:.006,skew:.3}));
  for(let i=0;i<60;i++){const x=-3.5+7*r(),z=2.6-6*r();if(Math.hypot(x,z)>1)g.add(K.W(K.gem(.03+.03*r(),.4),'#ece8fc',{at:[x,H(x,z)+.01,z],rot:[r(),r()*3,0],seed:i}));}
  return {root:g};}
export const near=()=>K.live(K.pebbles(12,['#ece8fc','#b0b4ec'],{s:.03,r0:.9,r1:1.5}),K.motes(22,{color:['#ffffff','#d8dcff'],size:.014,shape:1,kind:'matte',dir:[-.08,-.20,0],wob:.16,flick:0,seed:5}));
