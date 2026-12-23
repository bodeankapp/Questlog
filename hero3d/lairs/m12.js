/* Streak Breaker: the bottom of the shaft every long chain falls into */
import {K,B,root,put,sk,skel,cage,pile,helm,stuck,shield} from './_small2.js';
const {W,metal,glow,mix,box,at,k}=K;
export const look={key:['#c6dcf4',2.7,[.8,6,-3.4]],fill:['#a0a4b0',1.35,[-3,2.6,5]],rim:['#9cc4f0',1.8,[3.6,3,-4]],rim2:['#6a90c0',1.5,[-4,2,-4]],sky:'#52637a',ground:'#14161c',hemi:.65,exp:1.0,amb:'#10131a',edge:'#2a3c54',haze:['#22344a',10,26],bloom:.6,top:.3,low:.5,reach:14};
const IR='#4a525e';
function link(R,t,c,gap=0,seed=1){const p=[],n=16;for(let i=0;i<=n;i++){const a=gap/2+(Math.PI*2-gap)*i/n+Math.PI/2;p.push([Math.cos(a)*R*.72,Math.sin(a)*R*1.15,0,t*(i%2?1.05:.95)]);}return metal(K.tube(p,{n:6,seed}),c,{seed,jit:.12});}
export function build(){const g=root(),r=K.rng(12),R=8,CZ=-1.6;
  g.a(K.sky([[0,'#0b0f16'],[5,'#0b0f16']]));
  g.a(K.plates({z0:4.6,z1:-10,s:.62,color:(q,x,z)=>mix(mix('#343841','#22262e',q),'#3a1c1a',Math.max(0,1-Math.hypot(x-2.1,z-.3)/1.1)*.6),seed:4,gap:.025,edge:.04}),W(box(30,.1,30),'#090a0d',{at:[0,-.3,-5]}));
  /* the round shaft */
  const cell=(x)=>{const q=((x+1.6)%3.2+3.2)%3.2-1.6;return Math.abs(q)<.62;};
  g.a(K.wall({x0:-15,x1:15,y0:0,y1:10.4,z:0,s:[1.15,.62],d:.7,out:.14,seed:3,color:(q,x,y)=>mix(mix('#4a5160','#2f3541',q),'#1a1d25',Math.min(1,y/11)),holes:(x,y)=>cell(x)&&y<2.1&&y>.2,bend:(m,x,y,o)=>{const a=x/R;m.position.set(Math.sin(a)*(R-o),y,CZ-Math.cos(a)*(R-o));m.rotation.y=-a;}}));
  const onWall=(o,x,y,d=.5)=>{const a=x/R;put(o,[Math.sin(a)*(R-d),y,CZ-Math.cos(a)*(R-d)],[0,-a,0]);g.a(o);};
  for(let i=-4;i<=4;i++){const x=i*3.2,o=K.group(W(box(1.5,2.3,.2),'#050608',{at:[0,1.1,-.6]}));for(let j=-2;j<=2;j++)o.add(metal(K.tube([[j*.25,.0,0,.045],[j*.25+(i===1&&j>0?.18:0),1.1,(i===1&&j>0)?.25:0,.045],[j*.25,2.2,0,.045]],{n:5}),'#3a3f49'));o.add(W(box(1.75,.3,.5),'#565e6e',{at:[0,2.3,.1]}),metal(box(1.3,.08,.1),'#3a3f49',{at:[0,1.45,.02]}));if(i%2)for(const s of [-1,1])o.add(glow(B.poly([[-.09,.04],[.08,-.01],[0,-.05]].map(p=>[p[0]*-s,p[1]])),'#ff7a30',{at:[s*.13,1.25+(i%3)*.12,-.45]}));onWall(o,x,0,.35);}
  /* tally: every streak that ended here */
  for(let row=0;row<5;row++)for(let i=0;i<9;i++){if(r()<.22)continue;const o=K.group(),h=.62;for(let j=0;j<4;j++)o.add(W(B.poly([[j*.17-.03,h/2],[j*.17+.03,h/2],[j*.17+.02+(r()-.5)*.05,-h/2],[j*.17-.02,-h/2]]),'#8d99ab',{jit:.12,grad:0}));if(r()<.85)o.add(W(B.poly([[-.17,-.2],[-.14,-.27],[.68,.2],[.65,.26]]),'#a3483a',{jit:.1,grad:0,at:[0,0,.01]}));onWall(o,-5.6+i*1.35+(r()-.5)*.2,3.0+row*.95,.72);}
  /* chains that once held; all torn */
  const hang=(x,z,s,y0,n,hot)=>{for(let i=0;i<n;i++){const last=i===n-1,l=link(s*.5,s*.115,mix(IR,'#6d7888',r()),last?1.7:0,i);put(l,[x+Math.sin(i*.6)*.03,y0+(n-1-i)*s*.86,z],[0,i%2?1.57:.1,last?Math.PI:0]);g.a(l);if(last&&hot)g.a(K.halo(x/k(z),K.at(0,0,z)&&(1.95+(y0-s*.55-1.95)/k(z)),z+.4,.22,.2,'#ff6a2a',.5));}};
  hang(-2.25,-1.6,.78,2.75,8,1);hang(2.7,-2.6,.95,3.3,7,0);hang(-4.1,-4.6,1.35,3.6,6,0);hang(4.6,-5.2,1.35,2.9,7,1);hang(-1.5,-6.4,1.2,5.4,5,0);hang(1.7,-6.6,1.2,4.6,6,0);hang(3.25,.3,.5,2.6,7,0);hang(-3.35,.4,.55,3.1,7,0);
  /* giant broken links heaped at the foot of the wall */
  [[-3.2,.55,-2.2,.95,.3,.9,1.0],[-2.5,.28,-1.0,.62,1.35,.4,1.3],[-4.3,.9,-3.6,1.3,.2,-.5,0],[3.9,.75,-3.2,1.2,.35,-.8,.9],[-2.9,.2,1.0,.5,1.45,.9,1.2],[-3.4,.2,2.1,.55,1.4,.2,0],[4.9,.6,-1.6,1.0,.5,.4,1.1]].forEach(([x,y,z,s,a,b,q],i)=>g.a(put(link(s,s*.2,mix(IR,'#39404b',r()),q,i),[x,y,z],[a,b,.6*i])));
  for(let i=0;i<34;i++){const a=r()*6.28,q=2.0+r()*2;g.a(put(link(.13+r()*.1,.035,mix(IR,'#6d7888',r()),r()<.6?1.4:0,i),[Math.cos(a)*q*1.2,.05,Math.sin(a)*q],[1.5,0,r()*6]));}
  /* the block */
  g.a(put(K.group(W(K.loft([{y:0,rx:.52,rz:.46},{y:.12,rx:.46,rz:.42},{y:.6,rx:.44,rz:.4},{y:.78,rx:.5,rz:.44}],{n:10,jag:.05}),'#4a3529',{jit:.14}),W(box(.62,.03,.42),'#4a1614',{at:[0,.785,.05]}),W(K.cloth(.45,.62,{torn:.5,seed:3}),'#4a1614',{at:[0,.79,.45]}),put(K.group(B.bar([0,0,0],[0,1.75,0],.045,'#4a3428'),metal(K.plate([[.02,-.05],[.5,-.38],[.6,0],[.5,.4],[.02,.12]],.07,{bevel:.025}),'#8792a0',{at:[0,.05,0]}),metal(K.plate([[-.02,.12],[-.25,.2],[-.02,-.05]],.06),'#6d7888',{at:[0,.05,0]})),[-.32,.98,.05],[.15,.2,-1.25])),[2.35,0,.35],[0,-.4,0],1.1),pile(2.0,1.35,.42,9,5),pile(-2.2,.2,.5,8,7));
  g.a(put(skel('sit','#a49a86',5),[-2.55,0,-.35],[0,.7,0],1.05),put(helm('#626b78'),[-1.75,0,1.35],[-.9,.8,.3]),put(shield('#3a4660'),[-2.95,.35,.65],[-.4,.7,.3]));
  /* streaks he keeps: small flames in cages; and the bowls that went out */
  for(const [x,y,z] of [[3.05,2.05,-.9],[-3.05,1.85,-.8]]){g.a(B.chain([[x,y+.55,z],[x,y+5,z]],.16,IR),K.flame([x,y,z],.2,{seed:x*3+20}),K.lamp([x,y+.1,z+.3],'#ff8a3a',3.4,3.2));for(const h of [0,.5])g.a(metal(K.ring(.22,.03,{n:8}),IR,{at:[x,y+h-.06,z],rot:[1.57,0,0]}));for(let i=0;i<6;i++)g.a(B.bar([x+Math.cos(i*1.047)*.22,y-.06,z+Math.sin(i*1.047)*.22],[x+Math.cos(i*1.047)*.2,y+.44,z+Math.sin(i*1.047)*.2],.016,IR,{kind:'metal'}));}
  g.a(K.beam([.35,4.7],[0,.4],1.3,3.2,-3.4,'#b4d4f8',.26),K.halo(.1,2.3,-5.5,1.7,1.9,'#8ab4e8',.34),K.spot(0,-.6,2.6,1.8,'#a8ccf4',.26),K.mist(-6.4,.9,1.7,'#5f7fa4',.4,{seed:4}),K.mist(-2.8,.4,.85,'#3a5068',.32,{seed:7}));
  for(let i=0;i<30;i++)g.a(glow(K.gem(.01+.01*r(),1),'#cfe4ff',{at:at((r()-.5)*2.6,.5+3.4*r(),-3*r())}));
  g.a(K.lamp([0,6,-5],'#a8ccff',30,12));return {root:g};}
