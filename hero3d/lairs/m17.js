/* The Mirror Doubter: a corridor of mirrors without an end. Those who hesitated are still inside, on the wrong side of the glass */
import {K,B,root,put,sk,pile,helm,stuck,shade,shield} from './_small2.js';
const {W,metal,glow,mix,box,at,k}=K;
export const look={key:['#7ff0b8',2.0,[.3,5,-4.8]],fill:['#b0bcb4',1.9,[1.6,3.2,5]],rim:['#4ad898',1.8,[3.6,3,-4]],rim2:['#4ad898',1.5,[-4,2,-4]],sky:'#2c4a44',ground:'#0a1412',hemi:.8,exp:1.0,amb:'#0b1213',edge:'#164a3a',haze:['#0f3a30',10.5,30],bloom:.65,top:.35,low:.45,reach:14,reflect:.4};
export function build(){const g=root(),r=K.rng(17);
  g.a(K.sky([[0,'#0a2a22'],[1.8,'#2f9470'],[2.4,'#1c5c48'],[3.4,'#08201c'],[5,'#030a0a']],{side:[['#a0ffd4',.7,0,1.95,.5,.9]]}));
  g.a(K.water({y:-.012,z1:-34,tint:'#081412',refl:.62,rough:.006,seed:3,streak:1}));
  /* floor of black glass: joints and long cracks */
  for(let i=0;i<9;i++){const z=3-i*2.2;g.a(W(box(14,.008,.03),'#1a2f2b',{at:[0,-.004,z]}));}for(let i=-4;i<=4;i++)g.a(W(box(.025,.008,36),'#1a2f2b',{at:[i*1.55,-.004,-14]}));for(let j=0;j<4;j++){const s=j%2?1:-1;let x=s*1.8,z=1.2-j*.8,a=j*1.7;for(let i=0;i<6;i++){const X=x+Math.cos(a)*.55,Z=z+Math.sin(a)*.4;g.a(B.bar([x,.0,z],[X,.0,Z],.014,'#7fb8a4',{n:3,r2:.006}));x=X;z=Z;a+=(r()-.5)*1.4;}}
  /* one mirror: gothic frame with thorns; w,h outer size. kind of thing seen in the glass changes */
  const mir=(w,h,s,o={})=>{const q=K.rng(s),G=K.group(),pts=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;pts.push([Math.cos(a)*w/2,h*.74+Math.pow(Math.sin(a),.8)*h*.24]);}const O=[[w/2,.25],...pts,[-w/2,.25]],c=o.c||'#5e6460';
    G.add(glow(B.poly(O),'#0a2620',{jit:.14,at:[0,0,-.12]}),glow(B.poly(O.map(p=>[p[0]*.62,p[1]*.62+h*.2])),'#154a3d',{jit:.14,at:[0,0,-.115]}));const M=[0,h*.5];if(o.broken){for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length],u=.35+q()*.45,m=[M[0]+((a[0]+b[0])/2-M[0])*u,M[1]+((a[1]+b[1])/2-M[1])*u];G.add(metal(B.poly([a,b,m]),mix('#3f7466','#1f3f3a',q()),{at:[0,0,-.06],seed:i}));}}
    else{G.add(glow(B.poly([[-w*.4,h*.1],[-w*.3,h*.1],[w*.32,h*.8],[w*.22,h*.86]]),'#286a58',{at:[0,0,-.1]}));}
    if(o.who)G.add(put(shade(h*(.62+q()*.12),o.whoC||'#050a0b',o.eye||'#d4fff0',{seed:s}),[(q()-.5)*w*.12,.27,-.07]));
    if(o.hands)for(const e of [-1,1])G.add(put(B.claw([0,0,0],[0,1,0],.31*w*.6,'#7fae9f','#b8dccf',{n:4,curl:.1,side:e}),[e*w*.27,h*(.42+q()*.15),-.06],[0,0,-e*.2]));
    if(o.out){const e=o.out;G.add(B.limb([[e*w*.15,h*.5,-.1,.13],[e*w*.05,h*.47,.45,.1],[e*w*.1,h*.42,.95,.07]],'#7ba89c',{kind:'metal'}),B.claw([e*w*.1,h*.42,.92],[0,-.25,1],.42,'#8fbcb0','#16201f',{n:4,side:e,curl:.6}));}
    G.add(metal(K.tube(B.curve(O.map(p=>[p[0]*1.04,p[1]+.02,0]),30).map((p,i)=>[...p,.1+(i%2)*.035]),{n:5}),c,{seed:s}));const F=B.curve(O.map(p=>[p[0]*1.08,p[1]+.04,0]),17);for(let i=1;i<17;i++){const p=F[i],up=p[1]>h*.72;if(!up&&i%2)continue;G.add(B.horn([p[0],p[1],0],[p[0]*(up?.5:1),up?1:.4,.08],up?.42+(Math.abs(p[0])<.2?.4:0):.24,.06,c,{kind:'metal',rings:3,seed:i}));}
    G.add(metal(K.loft([{y:0,rx:w*.62,rz:.3,sq:.7},{y:.14,rx:w*.56,rz:.24,sq:.7},{y:.26,rx:w*.5,rz:.14,sq:.7}],{n:8}),mix(c,'#000',.25)));return G;};
  const D=[[2.05,-.9,.62],[2.75,-3.6,.6],[3.0,-6.6,.6],[3.1,-9.8,.6],[3.15,-13.2,.6],[3.2,-17,.6],[3.2,-21,.6]];D.forEach(([x,z,a],i)=>{for(const s of [-1,1]){const j=i*2+(s>0?1:0),h=i?5.0:4.1;g.a(put(mir(2.0,h,j+3,{broken:j===1||j===4,who:j!==1&&j!==4,hands:j===0||j===2||j===5,out:j===3?-1:j===1?-1:0,eye:j%4===0?'#ff8ad0':'#d8fff0',c:i%2?'#76807a':'#8c8874'}),[s*(x+.55),0,z],[0,-s*(a+.12),(r()-.5)*.03]));}});
  /* ribs overhead tie the frames together: the corridor closes */
  for(let i=0;i<7;i++){const z=-1.8-i*3.3;g.a(metal(K.tube(Array.from({length:13},(_,j)=>{const a=j/12*Math.PI;return [Math.cos(a)*4.0,3.6+Math.sin(a)*2.5,z,.14+(j%2)*.04];}),{n:5}),'#36423e',{seed:i}));for(const x of [-1.1,1.1])g.a(B.chain([[x,5.9,z],[x*1.05,4.6+(i%2)*.4,z]],.2,'#46524e'),metal(K.plate([[-.14,.35],[.18,.2],[.05,-.5],[-.1,-.2]],.03),'#5d9484',{at:[x*1.05,4.2+(i%2)*.4,z],rot:[0,i,.2]}));}
  /* the last mirror: the door of light with your own outline in it, turned the wrong way */
  g.a(put(K.group(glow(K.poly([[-.9,0],[.9,0],[.95,4],[.5,5.0],[0,5.4],[-.5,5.0],[-.95,4]]),'#4fc898'),put(shade(3.6,'#06201a',null,{seed:4}),[.1,0,.3])),[0,0,-25]),K.halo(0,2.1,-22,.8,1.4,'#5cf0b0',.35),K.halo(0,2.1,-7,1.7,1.9,'#38c890',.26));
  /* shards, and gear that was dropped while thinking */
  for(let i=0;i<60;i++){const a=r()*6.28,q=1.65+r()*1.9,x=Math.cos(a)*q*1.15,z=Math.sin(a)*q;g.a(put(metal(K.plate([[-.12,-.2],[.1,-.12],[.03,.26]],.025),mix('#3c6a5e','#8fc0b0',r()),{seed:i}),[x,.04+r()*.05,z],[1.4+r()*.5,r()*6,r()*3],.6+r()*1.1));}for(let i=0;i<9;i++){const s=i%2?1:-1,x=s*(1.75+r()*1.3);g.a(put(metal(K.plate([[-.12,0],[.14,0],[.03,.62+r()*.7]],.035),mix('#4a7a6c','#8fc0b0',r()),{seed:i}),[x,0,-.9+r()*2.4],[0,r()*2,(r()-.5)*.5],1+r()*.5));}
  g.a(put(helm('#5f6f6c'),[-1.95,0,1.35],[-.5,.5,.7]),stuck([2.35,0,1.2],1.35,-.22,.4),put(shield('#28403c'),[-2.7,.35,.75],[-.45,.6,.2]),pile(2.2,.25,.45,8,4,'#8d9a8e'),pile(-2.15,-.1,.4,6,9,'#8d9a8e'));
  g.a(K.mist(-10,1.0,1.8,'#2f8c6c',.3,{seed:3}),K.mist(-3,.35,.8,'#1a4a3c',.28,{seed:6}));for(let i=0;i<20;i++)g.a(glow(K.gem(.01+.012*r(),1.6),'#aaffd8',{at:at(-2.6+5.2*r(),.6+3*r(),-4*r())}));
  g.a(K.lamp([0,3,-9],'#6affc0',22,12),K.lamp([0,3.4,-3.4],'#6affc0',7,7));return {root:g};}
