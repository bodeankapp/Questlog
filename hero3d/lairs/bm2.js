/* The Unsent Draft: a drowned scriptorium of ink. The walls are faces, and every mouth has been sealed. */
import * as K from './_beyond.js';const {W,metal,glow,put,stand,rng,mix,noise,group,box}=K;
export const look={key:['#a0ffe0',2.3,[1.6,4.6,-5]],fill:['#8ca09a',2.3,[-3,3,5]],rim:['#3ad0b0',2.0,[3,3,-4]],rim2:['#2a8a90',1.6,[-4,2,-3]],sky:'#3a6a68',ground:'#0a1614',hemi:.95,exp:1.05,amb:'#0e1e1e',edge:'#1e4c48',haze:['#0f3a3a',10,38],top:.5,low:.5,bloom:.9};
function face(c,seed){const g=group(W(K.faceGeo({jaw:.25,gaunt:.2,brow:.14}),c,{seed,jit:.13,grad:.45}),W(K.loft([{y:-1.3,rx:.45,rz:.4,z:-.35},{y:0,rx:.78,rz:.5,z:-.45},{y:1.1,rx:.5,rz:.4,z:-.5}],{n:9,jag:.05,seed}),mix(c,'#000000',.4)));
  for(const s of [-1,1])g.add(W(K.oval(.36,.2,7),'#04100f',{jit:0,at:[s*.42,.08,.36],rot:[0,s*.35,s*.12]}),W(K.tube([[s*.36,-.05,.42,.03],[s*.38,-.5,.46,.045],[s*.3,-1.2,.38,0]],{n:4}),'#061210'));
  g.add(metal(K.loft([{y:0,rx:.42,rz:.36},{y:.12,rx:.4,rz:.34},{y:.16,rx:.27,rz:.22}],{n:11,jag:.1,seed}),'#7e1a2a',{at:[0,-.72,.45],rot:[1.5,0,0]}),metal(K.ring(.17,.035,{n:8}),'#a83040',{at:[0,-.72,.63]}));[[-.28,.5],[-.05,.9],[.2,.65]].forEach(([x,l],i)=>g.add(metal(K.tube([[x,-.95,.5,.075],[x,-1-l*.6,.48,.05],[x,-1-l,.46,0]],{n:5}),'#7e1a2a')));return g;}
function quill(c){const g=group(W(K.tube([[0,0,0,.02],[0,.8,0,.035],[.12,3.2,0,.02]],{n:5}),'#8f9a8c'));for(let i=0;i<13;i++)for(const s of [-1,1])g.add(W(K.tube([[.02+i*.006,1.1+i*.16,0,.05],[s*.24,1.35+i*.16,.02,.085],[s*.34,1.62+i*.16,0,0]],{n:3,flat:.25}),i%4===1?'#2a5450':c,{seed:i}));g.add(metal(K.tube([[0,.35,0,.05],[0,0,0,.07],[0,-.35,0,0]],{n:4,flat:.4}),'#8a7440'));return g;}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(8);
  add(K.sky([[-1.2,'#020807'],[1.4,'#082222'],[2.4,'#1a5a54'],[3.4,'#0c3432'],[4.6,'#030c0c']],{side:[['#4ab8a0',.55,0,2.5,1.1,1.5]]}));
  add(K.water({y:-.10,z0:6,z1:-60,tint:'#02100f',refl:.55,rough:.02,seed:4,streak:2,clip:(x,z)=>Math.hypot(x,z)>1.9}));
  /* round slab he stands on, wax and ink over the edge */
  add(K.plates({x0:-2.4,x1:2.4,z0:2.4,z1:-2.4,s:.46,h:.3,color:q=>mix('#2c4644','#1a2e2e',q),inside:(x,z)=>Math.hypot(x,z)<2.15,seed:5}));
  for(let i=0;i<7;i++){const z=-3-i*1.15;add(K.slab(1.5-.05*i,.12,.8,mix('#2c4644','#162a2a',r()),[.2*Math.sin(i*1.7),-.08,z],{seed:i,rot:[0,(r()-.5)*.2,(r()-.5)*.04]}));}
  /* gothic nave, one behind the other, broken at the top */
  [[-5,2.35,3.3,.42],[-9.5,2.05,3.5,.36],[-15,1.75,3.6,.3],[-22,1.5,3.6,.26]].forEach(([z,w,h,t],i)=>{const q=K.k(z),o=K.arch([0,-.1,0],2*w*q,(h-1.9)*q+1.2*q,t*q,.5*q,mix('#24423f','#10302e',i/4),{n:13,pointed:.45,seed:i+2,legN:8});o.position.z=z;add(o);});
  /* tall light with no window left in it */
  add(K.halo(0,2.5,-40,1.0,1.9,'#5ae0c0',.5),K.beam([.1,4.7],[0,.8],.5,2.3,-12,'#4ac8b0',.17));
  /* the sealed ones */
  [[-2.35,2.35,-2.4,1.02,.42,.02],[2.38,2.45,-2.2,1.04,-.42,-.04],[-1.6,2.55,-8,.6,.35,.05],[1.62,2.45,-8.2,.6,-.3,-.08],[-1.95,4.2,-5,.66,.4,.1],[1.95,4.25,-5.4,.66,-.4,-.1],[1.55,3.55,-13,.42,-.2,0],[-1.45,2.0,-13,.44,.2,0]].forEach(([x,y,z,s,ry,rz],i)=>{add(put(face(i%2?'#6c8a80':'#74928a',i+3),x,y,z,s,[.12,ry,rz]));});
  for(const s of [-1,1])for(let i=0;i<12;i++){const z=.6-i*.75;add(K.slab(.7,.8+4.2*r(),.72,mix('#203a38','#122624',r()),[s*(3.85+.4*r()),1.4,z],{seed:i,rot:[0,r()*.3,0]}));}
  /* letters on black thread, hundreds, never sent */
  for(let i=0;i<44;i++){const s=i%2?1:-1,z=-3-9*r(),x=s*(1.2+1.9*r()),y=3.1+1.5*r(),w=.2+.12*r();add(put(group(K.envelope(1,.66,mix('#8c9684','#4f6a60',r()),i%3?'#7e1a2a':'#2a1014',i),W(box(.025,9,.025),'#050c0c',{at:[0,4.8,0]})),x,y,z,w,[(r()-.5)*.4,(r()-.5)*1.4,(r()-.5)*.5]));}
  /* quills as spears, through those who tried to write */
  [[-1.42,-4.6,.72,.16],[3.0,.2,.95,-.16],[1.38,-6.5,.8,-.12],[-3.05,.6,.95,.1]].forEach(([x,z,s,t],i)=>add(stand(quill(i%2?'#7c8c80':'#5a746c'),x,z,s,[0,i,t],.1)));
  add(stand(K.corpse('#93937c',{seed:7,cloth:'#1a3634'}),2.72,.55,.72,[0,-.75,.08]));
  /* wax: red candles drowned in their own fat */
  [[-1.75,-.95],[-1.95,-.6],[-1.6,-1.25],[1.75,-.9],[1.95,-.45],[2.5,.7],[-2.55,.9],[-1.45,-1.5]].forEach(([x,z],i)=>{const c=K.candle(.2+.32*r(),.065,'#6e1a26',['#3ae0b0','#8affd8','#eafff8'],i);c.position.set(x,0,z);add(c);});add(K.lamp([-2.3,1.2,-.9],'#a0ffe0',9,4.5),K.lamp([2.4,1.2,-.7],'#a0ffe0',9,4.5));
  for(let i=0;i<30;i++){const a=r()*6.28,q=1.35+2.4*r(),x=Math.cos(a)*q,z=Math.sin(a)*q;const e=K.envelope(.3,.2,mix('#8c9684','#46605a',r()),'#7e1a2a',i);e.position.set(x,q>2?-.07:.02,z);e.rotation.set(-1.5,0,r()*6);add(e);}
  add(K.halo(0,1.7,-5.5,1.35,1.5,'#3ab8a0',.2),K.mist(-11,.9,1.6,'#1f6a62',.5,{seed:3}),K.mist(-3.6,.3,.8,'#2a7a70',.25,{seed:5}));
  return {root:g};}
