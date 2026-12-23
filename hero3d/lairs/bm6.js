/* The Comparison: a hall of mirrors that shows everybody else. Each reflection stands a little taller than the last. */
import * as K from './_beyond.js';const {W,metal,glow,put,stand,rng,mix,noise,group,box}=K;
export const look={key:['#d8ff9a',2.6,[-1.6,4.4,-5]],fill:['#a8a08c',2.5,[-3,3,5]],rim:['#a0e850',2.0,[3,3,-4]],rim2:['#50b070',1.6,[-4,2,-3]],sky:'#5a7a58',ground:'#0c140c',hemi:.8,exp:1.05,amb:'#141e14',edge:'#34502c',haze:['#1c3820',10,36],top:.45,low:.5,bloom:.9};
const GD='#8a7038';
/* the shape in the glass: long, crowned, faceless */
const other=(c,h,v)=>{const g=group(),P=p=>g.add(W(K.poly(p.map(q=>[q[0],q[1]*h])),c,{jit:.03,grad:0,at:[0,0,g.children.length*.002]})),t=v%2?1:-1;
  P([[-.34,0],[-.22,.1],[-.12,0],[.02,.09],[.14,0],[.24,.1],[.36,0],[.24,.45],[-.2,.45]]);P([[-.2,.4],[.24,.4],[.40,.74],[.30,.80],[.08,.80],[-.1,.80],[-.33,.78],[-.38,.70]]);P([[-.09,.76],[.10,.76],[.15*t+.08,.90],[.10*t+.05,.99],[.10*t-.06,.98],[.10*t-.11,.88]]);
  for(const s of [-1,1]){const up=v%3===(s>0?0:1);P(up?[[s*.32,.72],[s*.52,.92],[s*.46,1.14],[s*.40,.94],[s*.22,.76]]:[[s*.30,.76],[s*.46,.56],[s*.44,.2],[s*.39,.5],[s*.26,.66]]);for(let i=0;i<4;i++)P(up?[[s*(.43+i*.022),1.06],[s*(.46+i*.022),1.06],[s*(.36+i*.07),1.24]]:[[s*(.40+i*.018),.25],[s*(.425+i*.018),.25],[s*(.36+i*.05),.08]]);}
  if(v%3===0)P([[.10*t-.1,.96],[.10*t+.07,.97],[.10*t+.14,1.09],[.10*t+.04,1.02],[.10*t,1.13],[.10*t-.06,1.02],[.10*t-.15,1.08]]);for(const s of [-1,1])g.add(glow(K.poly([[s*.012,.915*h],[s*.055,.935*h],[s*.05,.918*h]].map(q=>[q[0]+.10*t+.005,q[1]])),'#f0ffc0',{at:[0,0,.05]}));return g;};
function mirror(w,h,seed,{lit=.5,crack=true,v=0}={}){const g=group(),r=rng(seed),o=[],n=9;o.push([-w/2,0]);for(let i=0;i<=n;i++){const a=Math.PI-i/n*Math.PI;o.push([Math.cos(a)*w/2,h-w*.6+Math.sin(a)*w*.6]);}o.push([w/2,0]);
  g.add(metal(K.tube(o.concat([o[0]]).map((p,i)=>[p[0],p[1],0,.085*(1+.35*(i%2))]),{n:5}),GD,{seed,grad:.3}),W(K.poly(o),'#0c160e',{jit:0,at:[0,0,-.05]}));const c=[(r()-.5)*w*.5,h*(.35+.4*r())];for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];for(let j=0;j<3;j++){const u=[0,.3,.68,.97],q=(p,t)=>[c[0]+(p[0]-c[0])*t,c[1]+(p[1]-c[1])*t],m=[q(a,u[j]),q(b,u[j]),q(b,u[j+1]),q(a,u[j+1])];if(crack&&r()<.09)continue;g.add(W(K.poly(m),mix(mix('#3c5c40','#8cb474',lit*(m[0][1]/h)),'#d0f0a8',r()*.3*lit),{jit:.05,grad:0,at:[0,0,(r()-.5)*.03],rot:[(r()-.5)*.03,(r()-.5)*.03,0]}));}}
  const s=other('#0a100c',h*.78,v);s.position.set(0,.02,.05);s.scale.x=w*.95;g.add(s);for(let i=0;i<9;i++){const p=o[Math.min(10,i+1)];g.add(metal(K.tube([[p[0],p[1],0,.06],[p[0]*1.1,p[1]+.1,.04,.05],[p[0]*1.22,p[1]+(i===4?.42:.2),0,0]],{n:4}),GD));}g.add(metal(box(w*1.25,.16,.3),GD,{at:[0,.02,.03]}));return g;}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(9);
  add(K.sky([[-1.2,'#030803'],[1.2,'#10261a'],[2.4,'#3c6a3c'],[3.6,'#16301e'],[4.6,'#050c06']],{side:[['#a0d868',.5,0,2.5,1.1,1.4]]}));
  /* polished black floor: checks that go on after the room has ended */
  add(K.water({y:-.02,z0:6,z1:-50,tint:'#0a140c',refl:.42,rough:.007,seed:5,streak:1.4,clip:(x,z)=>z<-7||(Math.floor(x/1.1+100)+Math.floor(z/1.1+100))%2===0}));
  for(let i=-6;i<6;i++)for(let j=-7;j<5;j++)if((i+j+200)%2)add(W(box(1.08,.06,1.08),mix('#4e5c48','#364232',r()),{at:[(i+.5)*1.1,-.03,(j+.5)*1.1],seed:i*20+j,jit:.08}));
  /* frame in frame in frame: the great mirror looks into itself */
  for(let i=0;i<7;i++){const z=-9-i*6,w=3.9-i*.42,h=2.35-i*.2,q=K.k(z),N=22;const ring=K.tube(Array.from({length:N+1},(_,j)=>{const a=j/N*6.283;return [Math.cos(a)*w/2,Math.sin(a)*h,0,(.11-.007*i)*(1+.4*(j%2))];}),{n:5});add(put(metal(ring,mix(GD,'#1c3820',i*.09),{seed:i,grad:.35}),.05*Math.sin(i*2),2.35,z,1,[0,0,i*.03]));for(let j=0;j<11;j++){const a=j/11*6.283;if(i<3)add(put(metal(K.tube([[0,0,0,.07],[0,.14,0,.06],[0,.36+(j%2)*.14,0,0]],{n:4}),GD),Math.cos(a)*w/2,2.35+Math.sin(a)*h,z,1,[0,0,a-1.57]));}}
  add(K.halo(0,2.35,-54,.9,1.5,'#c0f080',.55),K.halo(0,2.2,-30,1.8,2.0,'#5aa048',.3));
  /* the hall: every mirror taller */
  for(const s of [-1,1])[[1.2,3.15,2.5,1.15],[-.9,2.72,3.4,1.25],[-3.4,2.35,4.3,1.4],[-6.4,2.0,5.4,1.6]].forEach(([z,px,h,w],i)=>{add(stand(mirror(w,h,i*2+(s>0?1:0)+3,{lit:1.0-.1*i,v:i+(s>0?1:0)}),s*px,z,.78,[-.04,-s*(.72-.06*i),s*(i%2?.05:-.03)]));});
  /* portraits hung in the dark, cords cut */
  [[-1.75,3.95,-7,.5],[1.85,4.05,-7,.55],[-2.7,4.35,-4,.5],[2.75,4.3,-3.6,.5]].forEach(([x,y,z,s],i)=>add(put(mirror(1,1.35,i+20,{lit:.6,v:i}),x,y-.4,z,s,[.12,0,(i%2?-1:1)*.14])));
  /* the measuring post: notches, and how far they got */
  {const p=group(W(box(.24,3.6,.2),'#4a3a28',{at:[0,1.8,0],jit:.12}));for(let i=0;i<24;i++)p.add(W(box(i%4?.12:.22,.025,.03),'#0c0a08',{at:[.02,.2+i*.14,.11]}));p.add(metal(box(.6,.07,.24),GD,{at:[.18,3.3,.02]}),metal(box(.4,.05,.2),'#7a2a5c',{at:[.12,1.35,.03]}));add(stand(p,1.72,-2.2,.95,[0,-.3,-.06]));}
  /* those who measured themselves */
  add(stand(K.corpse('#a29c80',{seed:3,cloth:'#40284a',arm:1}),2.3,-.9,.92,[0,-.7,.04]));const kn=K.corpse('#a29c80',{seed:6,cloth:'#2c3a40'});add(stand(kn,-2.15,-1.6,.88,[.1,2.4,0]));add(stand(K.sword('#8a9480',GD),-1.7,-1.9,.9,[0,.4,2.95],1.25));
  /* splinters */
  for(let i=0;i<60;i++){const a=r()*6.28,q=1.35+2.3*r(),x=Math.cos(a)*q,z=Math.sin(a)*q*1.1,s=.06+.2*r()*r();const up=q>1.9&&r()<.4;add(metal(K.plate([[-s*.5,0],[s*.4,s*.1],[s*.1,s*1.8]],.015),mix('#8ab870','#3c6040',r()),{at:[x,up?0:.02,z],rot:[up?(r()-.5)*.6:-1.5,r()*6,up?(r()-.5)*.7:r()*3],seed:i}));}
  add(K.debris(22,q=>{const s=q()<.5?-1:1;return [s*(.95+2*q()),2.7+1.7*q(),-5-5*q(),.05+.1*q()];},()=>'#6a9458',5),K.lamp([-1.6,2.6,1.2],'#e8ffb0',6,5),K.lamp([1.6,2.6,1.2],'#e8ffb0',6,5),K.halo(0,1.9,-7,1.3,1.5,'#90d050',.2),K.mist(-8,.75,1.4,'#3c6c3c',.4,{seed:3}),K.mist(-2.6,.2,.6,'#4c8048',.16,{seed:5}));
  return {root:g};}
