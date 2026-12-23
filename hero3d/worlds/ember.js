/* Ember Depths: black basalt over glowing lava, a dark castle above falls of fire, a ruined gate on the left. */
import {THREE,rng,rock,mesh,group,W,metal,glow,flat,sky,disc,halo,mist,cloud,ridge,peaks,terrain,boulder,slab,arch,karst,banner,plates,fall,lamp,motes,live,pebbles,noise,mix,smooth,k,at,box,spot,loft,poly,tube,flame,pillar,paintAs} from './_kit.js';
const B1='#2c2e3a',B2='#20212c',B3='#3a3a46',L=[-.7,.5,.35];
export const look={key:['#ffb066',3.9,[-3.8,4.6,-5]],fill:['#ffc9a0',2.15,[3.4,3,5]],rim:['#ff7a30',3.9,[-3.6,2.2,-4]],rim2:['#ff4a1c',3.0,[4,1.2,-3.6]],sky:'#c86a5a',ground:'#6e2a18',hemi:1.0,exp:1.05,amb:'#5a2f2c',edge:'#b04a24',
  shade:['#120305',.6],pool:.66,haze:['#c2412c',12,62],top:.40,low:.45,bloom:.95};
export function near(){return live(pebbles(16,[B1,B2,'#5e4a48'],{seed:4,s:.036,r0:.9}),
    motes(22,{color:['#ffb24a','#ff7a2a','#ffd890'],size:.014,box:[2.6,3.6,1.5],dir:[.10,.34,0],wob:.22,seed:8,flick:1.2}));}
function castle(s,C){const g=group(),t=(x,y,w,h,z=0,roof=1,sd=1)=>{const o=group(paintAs(box(w,h,w*.9),C.w,{at:[0,h/2,0],seed:sd}));for(let i=0;i<4;i++)o.add(paintAs(box(w*.16,h*1.04,w*.16),C.w,{at:[(i%2?1:-1)*w/2,h*.52,(i<2?1:-1)*w*.45],seed:sd+i}),paintAs(loft([{y:0,rx:w*.11,rz:w*.11},{y:w*.6,rx:.003,rz:.003}],{n:4}),C.r,{at:[(i%2?1:-1)*w/2,h*1.04,(i<2?1:-1)*w*.45]}));
    if(roof)o.add(paintAs(loft([{y:0,rx:w*.62,rz:w*.62,rot:.785},{y:w*.35,rx:w*.38,rz:w*.38,rot:.785},{y:w*1.75*roof,rx:.004,rz:.004}],{n:4}),C.r,{at:[0,h,0],seed:sd}));for(let j=0;j<Math.floor(h/w*1.4);j++)for(const q of [-.22,.22])if((j*3+sd+(q>0))%4)o.add(glow(poly([[-w*.05,-w*.14],[w*.05,-w*.14],[w*.05,w*.08],[0,w*.17],[-w*.05,w*.08]]),'#ff9a35',{at:[q*w,w*.42+j*w*.62,w*.46],seed:j}));o.position.set(x*s,y*s,z*s);o.scale.setScalar(s);return o;};
  g.add(t(0,0,.30,1.15,0,1,1),t(-.30,0,.20,.80,.05,1,2),t(.30,0,.22,.88,.02,1,3),t(-.55,-.05,.17,.52,.1,1,4),t(.58,-.05,.18,.60,.06,1,5),t(-.15,0,.12,1.0,.14,1.2,6),t(.16,0,.12,.92,.14,1.2,7),t(.85,-.1,.14,.42,.1,1,8));
  g.add(paintAs(box(1.75*s,.26*s,.3*s),C.w,{at:[.12*s,.08*s,.1*s]}));for(let i=0;i<14;i++)g.add(paintAs(box(.06*s,.06*s,.08*s),C.w,{at:[(-.72+i*.13)*s,.24*s,.24*s],seed:i}));g.add(glow(poly([[-.07,0],[.07,0],[.07,.14],[0,.24],[-.07,.14]].map(p=>[p[0]*s,p[1]*s])),'#ffb04a',{at:[0,-.04*s,.26*s]}));return g;}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(3);
  add(sky([[1.0,'#ff8a3a'],[1.95,'#fb6a34'],[2.5,'#d8402f'],[3.2,'#8a2436'],[4.0,'#4a1630'],[4.7,'#2a0d22']],{side:[['#ffd27a',.75,-1.1,2.5,1.2,.9]]}));
  add(disc(-1.1,2.58,.38,'#ffdf8a',{shine:true}),halo(-1.1,2.58,-116,1.8,1.5,'#ff7a2a',.5),halo(-1.1,2.58,-115.5,.8,.8,'#ffcf7a',.5));
  [[-3.6,3.2,2.8,.42],[-.4,3.45,2.4,.30],[2.8,3.35,2.8,.42],[-1.7,2.36,1.5,.13],[1.4,2.75,1.6,.20],[4.2,2.75,1.8,.3],[-3.9,2.6,1.8,.2]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#ff7a42','#5c1b34',{n:12,seed:i+2,L:[-.35,-.5,.6],base:'#ff9a50',flatten:.7})));
  const p1=peaks(2.0,.85,.95,5),p2=peaks(1.85,.62,1.3,8);
  add(ridge(-95,x=>p1(x)-.4*Math.exp(-((x+1.1)**2)/.6),'#e85a36','#6e1f34',{base:'#f0703a',L,seed:2,foot:1.5,n:90,rows:8,depth:.8}),mist(-88,1.85,2.35,'#ff8a42',.55,{seed:3}));
  add(ridge(-62,x=>p2(x)-.3*Math.exp(-((x+.8)**2)/1),'#a8382e','#3f1428',{base:'#c84c30',L,seed:5,foot:1.35,n:90,rows:7,depth:.8}),mist(-56,1.55,2.05,'#ff7436',.5,{seed:6}));
  /* castle rock with falls of lava */
  const z=-24,K=k(z),C={w:['#a34a3c','#2d1426',L],r:['#7a2f33','#1e0d1e',L]},rockc=x=>1.35+.72*smooth(.75,1.35,x)+.10*N(x*4,2)+.12*smooth(2.4,3.4,x);
  add(ridge(z-2,x=>rockc(x)+.02,'#8a3a32','#2a1022',{x0:.55,x1:6,n:50,rows:10,L,seed:4,foot:.7,depth:.7,base:'#b8432a',baseTo:.3}));{const c=castle(1.35*K*.62,C);c.position.set(...at(2.02,2.08,z-1));add(c);}
  [[1.32,1.92,.10,3],[2.28,1.98,.14,5],[3.6,1.85,.10,7]].forEach(([x,y,w,s])=>{add(fall(x*K,at(0,y,z)[1],at(0,.95,z)[1],z+2.6,w*K,{light:'#ffd267',shade:'#ff6a1c',seed:s,foam:false}));const m=glow(tube([[x*K,at(0,y,z)[1],z+2.9,w*K*.25],[x*K,at(0,1.4,z)[1],z+3.2,w*K*.2],[x*K,at(0,.95,z)[1],z+3.3,w*K*.3]],{n:4}),'#ffb338');add(m,halo(x,1.4,z+4,.30,.8,'#ff6a20',.35),halo(x,1.02,z+4,.45,.16,'#ffb050',.4));});
  /* lava river */
  add(glow(box(60,.02,40),'#ff7a22',{at:[0,-1.35,-24],jit:0}));for(let i=0;i<420;i++){const Z=-5.5-36*Math.pow(r(),1.4),x=(r()-.5)*2*(5.6*k(Z)),q=r(),s=(.16+.4*r())*Math.pow(k(Z),.8);if(q<.45)add(W(loft([{y:0,rx:s,rz:s*.6},{y:.05,rx:s*.8,rz:s*.48}],{n:7,jag:.25,seed:i}),q<.2?'#3a2026':'#55272a',{at:[x,-1.34,Z],seed:i,rot:[0,r()*6,0]}));else add(glow(poly(Array.from({length:6},(_,j)=>[Math.cos(j)*s*1.5,Math.sin(j)*s*.35])),q<.8?'#ffb23c':'#ff5a18',{at:[x,-1.325+.002*(i%4),Z],rot:[-1.571,0,0]}));}
  add(mist(-20,.75,1.35,'#ff6a2a',.40,{seed:9,lower:.4}),halo(0,1.05,-19,4.5,.40,'#ff8a35',.30));
  /* bridge of black stone, left */
  for(let i=0;i<5;i++){const x=.55-i*.52;add(arch([x*k(-17),-1.4,-17],.40*k(-17),.42,.07*k(-17),1.1,'#4f3036',{n:9,seed:i,legN:2}));}add(W(box(3.6*k(-17),.30,1.3),'#5a363a',{at:[-.45*k(-17),-.10,-17]}),W(box(3.6*k(-17),.12,1.4),'#744440',{at:[-.45*k(-17),.10,-17]}));
  add(ridge(-15,x=>1.62+.28*Math.abs(N(x*2,4))+.75*smooth(-1.9,-3.6,x),'#7a3430','#241020',{x0:-6,x1:-1.7,n:40,rows:9,base:'#a83c28',baseTo:.25,L,seed:21,foot:.35,depth:.6}));
  add(karst(3.4,.2,1.75,.8,-13,'#6e2f30','#22101f',{base:'#a83c28',L,seed:5}),karst(4.4,.2,2.3,1.0,-12,'#6e2f30','#22101f',{base:'#a83c28',L,seed:8}),karst(1.35,.2,.95,.42,-13,'#6e2f30','#22101f',{base:'#b8432a',L,seed:9}));
  /* the ledge: basalt plates over lava. Gaps glow where it is hot */
  const hot=(x,q)=>smooth(-.10,.45,N(x*.6+3,q*.6)+.05*Math.hypot(x,q)-.05),edge=x=>-3.5-.5*N(x*1.1,5);
  add(terrain({kind:'lamp',rough:0,z1:-5,rows:46,cols:60,h:()=>-.034,color:(x,q)=>{const h=hot(x,q);return h<.5?mix('#160c10','#c2300f',h*2):mix('#c2300f','#ff8420',h*2-1);}}));
  add(plates({z0:5.2,z1:-4.6,s:.46,gap:.034,h:.22,seed:4,inside:(x,q)=>q>edge(x)&&Math.abs(x)<(8-q)*.80,lift:(x,q)=>.10*N(x*.8,q*.8)*smooth(1.9,3,Math.hypot(x,q))+.05,color:(q,x,Z)=>q<.45?B1:q<.8?B2:B3}));
  for(let x=-5;x<5.2;x+=.5){const e=edge(x)-.25;add(boulder(.34+.2*r(),B2,{seed:Math.floor(x*10)+90,at:[x,-.18,e],sq:[1,1,.8]}),boulder(.5,'#33232a',{seed:Math.floor(x*10)+190,at:[x,-.75,e-.1],sq:[1,1.4,.7]}));}
  /* ruined gate with banner on the left, spikes and bowl of fire on the right */
  add(pillar([-3.45,0,-2.3],2.75,.27,'#6b4d4a',{seed:3,n:8}),pillar([-2.15,0,-2.6],1.5,.24,'#6b4d4a',{seed:5,n:8,broken:1,drums:3}));add(W(box(1.05,.34,.6),'#735350',{at:[-3.35,2.92,-2.3],seed:4,jit:.1}),W(box(.6,.26,.5),'#735350',{at:[-3.0,3.2,-2.3],rot:[0,.1,-.06],seed:6}),W(box(.42,.3,.5),'#6b4d4a',{at:[-2.6,.14,-1.75],rot:[0,.6,.2],seed:8}),W(box(.3,.22,.34),'#6b4d4a',{at:[-1.75,.09,-2.1],rot:[0,.2,.1],seed:9}),
    banner([-2.86,2.72,-2.1],.46,1.35,'#9c2324',{seed:3,trim:'#e08a34',pole:true}));
  const bowl=(x,Z,s)=>{add(W(loft([{y:0,rx:.26,rz:.26},{y:.14,rx:.20,rz:.20},{y:.5,rx:.13,rz:.13},{y:.62,rx:.30,rz:.30},{y:.80,rx:.36,rz:.36}],{n:7,jag:.05,seed:s}),'#584042',{at:[x,0,Z],seed:s}),flame([x,.78,Z],.34,{seed:s}),halo(x,1.1,Z+.3,.75,.8,'#ff6a20',.30),lamp([x,1.25,Z+.4],'#ff8030',7,4.5));};bowl(1.95,-2.7,3);bowl(-1.72,-3.1,6);
  [[3.35,-2.7,1.25,1],[3.0,-1.7,.62,2],[4.15,-2.6,2.3,3],[4.6,-1.9,1.5,4],[-4.3,-1.5,1.6,5],[-3.9,-.6,.8,6],[3.9,-.6,.75,7],[2.45,-3.0,.8,8]].forEach(([x,Z,h,s])=>add(W(loft([{y:-.2,rx:h*.19,rz:h*.17},{y:h*.4,rx:h*.13,rz:h*.12,x:h*.03},{y:h,rx:.01,rz:.01,x:h*.14*(x>0?1:-1)}],{n:6,jag:.16,seed:s}),B1,{at:[x,0,Z],seed:s,grad:-.3,jit:.14})));
  [[-3.0,.6,.26,3],[3.1,.7,.24,5],[-2.3,-1.0,.16,7],[2.55,-.9,.18,9]].forEach(([x,Z,s,q])=>add(boulder(s,B3,{seed:q,at:[x,s*.2,Z]})));
  add(halo(-3.2,.3,1.2,1.2,.4,'#ff6a20',.12,{order:3}),halo(3.2,.3,1.2,1.2,.4,'#ff6a20',.12,{order:3}));
  return {root:g};}
