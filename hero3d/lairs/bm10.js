/* The Last Doubt: an amphitheatre for one small voice. All of them came to listen, and all of them cover their ears. */
import * as K from './_beyond.js';const {W,metal,glow,put,stand,fy,rng,mix,noise,group,box}=K;
export const look={key:['#e8f4ff',2.7,[-.8,4.8,-4.8]],fill:['#a09c98',2.2,[-3,3,5]],rim:['#c0d8ec',2.2,[3,3,-4]],rim2:['#7a94ac',1.7,[-4,2,-3]],sky:'#6c7884',ground:'#101418',hemi:.7,exp:1.0,amb:'#181d22',edge:'#46525c',haze:['#4c5a64',11,32],top:.5,low:.52,bloom:.8};
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(15),ST='#5a646c',S2='#3c444c';
  add(K.sky([[-1.2,'#0a0d10'],[1.4,'#5c6c78'],[2.3,'#98a8b0'],[3.2,'#46535e'],[4.6,'#0e1216']],{side:[['#dce8ec',.55,0,2.5,1.0,1.0]]}));
  /* rings cut in the floor, like a sound that stays */
  for(let q=0;q<9;q++){const R0=q?.35+q*.62:.04,R1=.35+q*.62+.58,n=Math.round(7+q*4);for(let i=0;i<n;i++){const a=i/n*6.283+q*.3,b=(i+1)/n*6.283+q*.3-.025;if(q>4&&r()<.06)continue;const m=W(K.arcPlate(R0,R1,a,b,.16,3),mix(ST,S2,.35+.6*r()),{seed:q*40+i,jit:.08,grad:0,rot:[-1.57,0,0],at:[0,-.085-(q<3?0:r()*.025),0]});add(m);}}
  add(W(K.loft([{y:-.35,rx:7,rz:7},{y:-.2,rx:7,rz:7}],{n:30}),'#0c0f12'));
  /* tiers with the listeners */
  for(let t=0;t<7;t++){const R=5.0+t*1.15,y=.55*(t+1)-.35,n=26+t*4;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*3.5,x=Math.sin(a)*R,z=.8-Math.cos(a)*R;if(z>-.2)continue;const gap=t>3&&Math.abs(a)<.17+.05*t;if(gap)continue;add(W(box(R*3.5/n*1.02,.62,1.2),mix(ST,S2,.3+.6*r()),{at:[x,y-.31-(r()<.08?.2:0),z],rot:[0,-a,(r()-.5)*.02],seed:t*50+i,jit:.08}));
      if(r()<.86&&!(t>4&&Math.abs(a)<.4)){const h=K.hooded(mix('#66707a','#424a54',r()),{seed:i%7+t,ears:r()<.72,bow:.7+.6*r()});h.position.set(x,y,z+.05);h.rotation.set(0,-a,(r()-.5)*.16);h.scale.setScalar(.88+.2*r());add(h);if(r()<.14){const e=K.eyes(.34,'#ff6a4a');e.position.set(0,1.0,.36);h.add(e);}}}}
  /* the light comes through a break in the last wall */
  {const z=-13,q=K.k(z);for(const s of [-1,1]){for(let i=0;i<8;i++){const h=5.2-.35*i+r()*1.2,x=s*(1.0+.45*i+.15*r());add(put(W(K.loft([{y:0,rx:.42,rz:.35,sq:.7},{y:h*.55,rx:.36,rz:.3,sq:.7,x:-s*.05},{y:h*.8,rx:.25,rz:.22,x:-s*.18}],{n:6,jag:.12,seed:i+(s>0?20:0)}),'#343c44',{seed:i,jit:.12}),x,.9,z-(i%2),1,[0,0,-s*.03]));}}add(K.halo(0,2.6,-30,1.2,2.0,'#eaf6ff',.6),K.beam([0,4.7],[0,.8],.5,2.6,-11,'#c8dcea',.16));}
  /* hands of the earlier ones, giants too, cupped around the place */
  for(const s of [-1,1]){const h=K.bigHand('#4c545c','#a8a498',{seed:s+3,side:-s,curl:1.0});add(stand(h,s*2.55,-1.5,1.32,[.18,-s*.55,-s*-.16],.35));const h2=K.bigHand('#465058','#a8a498',{seed:s+7,side:-s,curl:.9});add(stand(h2,s*2.05,-4.6,1.15,[.1,-s*.35,s*.14],.4));}
  for(const s of [-1,1])for(let i=0;i<9;i++){const a=r()*6.28,x=s*2.75+Math.cos(a)*.75,z=-1.6+Math.sin(a)*.6;add(K.boulder(.16+.22*r(),'#3c444a',{seed:i+(s>0?9:0),at:[x,.05,z]}));}
  /* great masks of stone, mouths open, already broken by it */
  [[-1.62,3.75,-6.5,.62,.3],[1.68,3.95,-6.8,.66,-.3],[-2.85,3.9,-4.4,.62,.5],[2.9,4.05,-4.2,.62,-.5]].forEach(([x,y,z,s,ry],i)=>{const m=group(W(K.faceGeo({jaw:.55,gaunt:.22,brow:.12}),'#5c666e',{seed:i,jit:.12,grad:.4}),W(K.oval(.5,.8,9,0,-.85,.56),'#07090b',{jit:0}));for(const q of [-1,1])m.add(W(K.oval(.36,.24,7),'#07090b',{jit:0,at:[q*.42,.08,.36],rot:[0,q*.35,-q*.2]}),W(K.tube([[q*.2,1.1,.3,.02],[q*.34,.6,.5,.045],[q*.24,.3,.6,.03],[q*.4,-.3,.5,0]],{n:3}),'#07090b'));m.add(W(K.loft([{y:-1,rx:.4,rz:.4,z:-.4},{y:.2,rx:.72,rz:.45,z:-.42},{y:1.1,rx:.45,rz:.35,z:-.5}],{n:8}),S2));add(put(m,x,y,z,s,[.2,ry,(i%2?1:-1)*.08]));});
  add(K.debris(34,q=>{const s=q()<.5?-1:1;return [s*(1.1+2*q()),3.0+1.5*q(),-4-6*q(),.05+.2*q()*q()];},q=>mix('#5c666e','#343c44',q),7));
  /* what the whisper left of heroes: they knelt, pointing at the middle */
  add(stand(K.corpse('#a4a094',{seed:3,cloth:'#54281e'}),-1.95,.1,.8,[0,.9,.05]),stand(K.corpse('#a4a094',{seed:5,cloth:'#2c3a48',arm:-1}),1.95,-.15,.8,[0,-.9,-.05]),stand(K.sword('#8a949c','#7a6448'),1.68,.95,.8,[-1.5,0,.7],.04),stand(K.shield('#54281e','#7a6448',4),-2.7,1.2,.62,[-1.0,.3,.2],.14),stand(K.sword('#8a949c','#7a6448',{broken:true}),-1.65,-1.0,.85,[0,.3,3.0],1.15));
  add(K.bones(26,q=>{const s=q()<.5?-1:1;return [s*(1.5+1.7*q()),2.6-4.6*q()];},'#9a968a',7,.24));
  /* the sound itself */
  for(let i=0;i<4;i++)add(put(glow(K.ring(1.75+i*.42,.008,{n:44,m:3,arc:i%2?5.4:4.6}),mix('#ff7a5a','#5c4440',i*.24)),0,1.95,-4-i*1.4,1,[0,0,i*1.3]));
  add(K.halo(0,1.9,-4.8,1.4,1.5,'#c8dce8',.25),K.mist(-9.5,1.1,1.9,'#8a9aa4',.35,{seed:3}),K.mist(-3.2,.2,.6,'#7c8c98',.2,{seed:5}));
  return {root:g};}
