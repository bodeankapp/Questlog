/* Moonlake Keep: a paved landing at a mountain lake, the keep on its rock across the water, everything in moonlight and mirrored. */
import {THREE,rng,rock,mesh,group,W,glow,flat,sky,stars,disc,halo,mist,cloud,ridge,peaks,terrain,paving,water,boulder,bush,branches,leaves,lantern,pagoda,fall,arch,wall,slab,litter,tuft,meadow,fern,lamp,motes,live,pebbles,noise,mix,smooth,free0,k,at,box,pine,banner,spot,top} from './_kit.js';
const S1='#5d6381',S2='#4d5373',S3='#6b6f8a',PINK=['#e58ac0','#c767a6','#f0b0d6'];
export const look={key:['#c4d4ff',3.3,[-3.8,5.2,-4.8]],fill:['#cdd3ff',1.95,[3.6,3.2,5]],rim:['#9fc0ff',2.8,[-3.4,3.4,-4.4]],rim2:['#ffa65c',1.9,[4.6,1.8,-2.2]],sky:'#8ba0e6',ground:'#3a4470',hemi:1.0,exp:1.1,amb:'#3d4570',edge:'#5b76b8',
  shade:['#050a20',.62],pool:.6,reflect:.10,haze:['#5a72b8',11,80],top:.40,low:.42};
const L=[-.7,.6,.35];
export function near(){const o=[tuft(-1.02,.74,.20,'#4a6a5c',{n:8,seed:2,r:.10,tip:'#9fb8b8',kind:'matte'}),tuft(1.16,.62,.17,'#4a6a5c',{n:7,seed:5,r:.09,tip:'#9fb8b8',kind:'matte'}),tuft(-.30,1.24,.13,'#4a6a5c',{n:6,seed:7,r:.08,tip:'#9fb8b8',kind:'matte'}),
    ...pebbles(8,[S1,S2],{seed:4,s:.028}),litter(26,r=>{const a=r()*6.283,d=.55+1.0*r();return [Math.cos(a)*d,Math.sin(a)*d];},PINK,{s:.032,seed:3,kind:'matte'})];
  return live(o,motes(10,{color:PINK,kind:'matte',size:.022,shape:.4,box:[2.6,3.6,1.5],dir:[.16,-.17,0],wob:.25,seed:8,flick:0}));}
export function build(){const r=rng(5),g=group(),add=(...a)=>a.forEach(x=>g.add(x)),N=noise(3),R=noise(11);
  add(sky([[1.6,'#7fa0e6'],[2.1,'#6f8fdf'],[2.7,'#4668c0'],[3.5,'#274293'],[4.7,'#14265e']],{side:[['#cfe0ff',.6,-1.0,2.95,1.5,1.2]]}));
  add(stars(150,{y0:2.7,avoid:[-1.0,2.95,.6],size:.0085}),disc(-1.0,2.95,.40,'#f7f8ff',{spots:'#ccd6f2',edge:'#c3d0f5'}),halo(-1.0,2.95,-116,1.7,1.6,'#7fa6ff',.55),halo(-1.0,2.95,-115.5,.8,.8,'#cfe0ff',.6));
  [[-3.6,2.62,2.2,.26],[-.2,2.42,1.8,.17],[2.9,3.05,2.2,.24],[3.9,2.55,1.9,.24],[-2.6,3.3,1.3,.11],[1.6,3.45,1.0,.08]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#c9d8ff','#5672be',{n:10,seed:i+2,L:[-.5,.8,.3],base:'#6c8ad4',flatten:.55})));
  const p1=peaks(2.0,1.0,.7,3),p2=peaks(1.95,.62,.95,9);
  add(ridge(-95,x=>p1(x)-.35*Math.exp(-((x+.9)**2)/.8),'#a9c2f6','#4360ab',{base:'#7f9ee6',L,seed:2,foot:1.8,n:84,rows:8,depth:.8}),mist(-90,1.95,2.4,'#9fbaf5',.6,{seed:3}));
  add(ridge(-66,x=>p2(x)-.35*Math.exp(-((x+.6)**2)/1.2),'#7595dd','#2c4588',{base:'#5c7ccc',L,seed:5,foot:1.75,n:84,rows:7,depth:.8}),mist(-60,1.93,2.22,'#86a4ea',.6,{seed:6}));
  add(ridge(-44,x=>1.98+.16*Math.abs(R(x*1.6+3,5,3))+.30*smooth(2.2,4.5,Math.abs(x)),'#46619f','#1c2f68',{base:'#3c5596',L,seed:9,foot:1.80,n:90}));
  for(let i=0;i<60;i++){const x=-5.4+10.8*r(),z=-42+4*r();if(Math.abs(x+1)<.7)continue;const h=(.12+.16*r())*k(z),p=at(x,1.93+.18*smooth(2.2,4.5,Math.abs(x)),z);add(pine(p[0],p[2],h,'#2c5058',{y:p[1],seed:i,flatTo:['#1b2f64',[-.7,.6,.3],'#304a8a']}));}
  /* the keep on its rock */
  const z=-17,K=k(z),kx=2.0,wl=['#aab6e0','#4b5792',L],rf=['#5f7ccd','#1c2a5e',L],tr=['#4a3f6a','#251f44',L],C={wall:wl,roof:rf,trim:tr,win:'#f58f35'},w3=(px,y)=>[px*K,y,z];
  const rk=(px,y,s,q,sy=1,c=['#7a8fd0','#26356f'],dz=0)=>{const m=flat(rock(s*K,q,.26),c[0],c[1],{L,seed:q,jit:.09,at:[px*K,y,z+dz],scale:[1,sy,.9],rot:[0,q,0]});top(m,'#3f6a6f',{min:.72,cover:.7,seed:q});return m;};
  const isl=x=>1.20+.42*smooth(.85,1.3,x)+.55*smooth(1.25,1.7,x)+.12*N(x*5,2)-.9*smooth(3.0,4.4,x);
  add(ridge(z,x=>isl(x)+.06,'#7f95d6','#26356f',{x0:.8,x1:4.4,n:44,rows:9,L,seed:4,foot:1.12,depth:.7,base:'#4a63ad',baseTo:.25}),ridge(z+2.2,x=>isl(x)-.42-.1*N(x*4,9),'#6f86cb','#1f2e66',{x0:.95,x1:4.2,n:40,rows:7,L,seed:14,foot:1.02,depth:.6,base:'#3f579f',baseTo:.25}));
  add(pagoda(at(1.95,2.02,z-.4),.80*K,4,C,{seed:3,rot:.38,h:.40}),pagoda(at(1.22,1.72,z+.3),.36*K,2,C,{seed:5,rot:.38}),pagoda(at(2.72,2.0,z),.50*K,3,C,{seed:7,rot:.38}),pagoda(at(.98,1.42,z+1.2),.17*K,3,C,{seed:9,rot:.38}));
  /* battered castle walls and glow at their foot */
  add(ridge(z+1.1,x=>2.10-.10*smooth(2.3,3.2,x),'#98a7e0','#3b488a',{x0:1.42,x1:3.2,n:14,rows:4,L,seed:3,foot:1.55,depth:.12,jag:.15}));
  add(halo(1.95,2.35,z+2.2,.8,.6,'#ff9a3c',.22),halo(1.22,1.9,z+2.2,.4,.3,'#ff9a3c',.2));
  add(fall(1.50*K,.75,-.14,z+3.2,.13*K,{seed:3,light:'#e6efff',shade:'#7d9be0'}),fall(2.42*K,1.15,-.14,z+3.4,.13*K,{seed:6,light:'#e6efff',shade:'#7d9be0'}),mist(z+4,1.30,1.52,'#a9c1f5',.38,{seed:4,x0:.7,x1:4}));
  for(let i=0;i<16;i++){const x=.95+3*r(),y=1.95+(isl(x)-1.95)*K-.3-1.0*r();add(leaves([[x*K,y,z+1.6+r()*1.4]],i%3?'#b95a9c':'#3f6a78',{size:.55,seed:i,light:i%3?'#f0a8d8':'#7fa9b8',loose:26,leaf:.12}));}
  /* a bridge from the keep to the left shore with a small watch tower */
  for(let i=0;i<5;i++){const x=.90-i*.36;add(arch([x*K,-.35,z+1.0],.27*K,.35,.045*K,.7,'#7f8cc0',{n:7,seed:i,legN:2}));}add(W(box(1.95*K,.20,.8),'#8a96c8',{at:[.2*K,.60,z+1.0]}),W(box(1.95*K,.05,.9),'#a3aed8',{at:[.2*K,.80,z+1.0]}));
  add(pagoda([-1.02*K,-.1,z-.4],.20*K,4,C,{seed:12,rot:.5}));[[-1.02,-.1,.26,21],[-1.35,-.2,.24,22]].forEach(([x,y,s,q])=>add(rk(x,y,s,q,.6)));
  /* left shore */
  add(ridge(-20,x=>1.86+.62*smooth(-1.7,-4,x)+.05*R(x*3,1,3),'#50699f','#18285a',{x0:-6,x1:-1.45,n:40,rows:7,base:'#2c437f',L,seed:21,foot:1.32,depth:.5}));for(let i=0;i<22;i++){const x=-5.2+3.5*r(),y=1.80+.62*smooth(-1.7,-4,x)-.1*r(),h=(.25+.3*r())*k(-19),p=at(x,y,-19+2*r());add(pine(p[0],p[2],h,'#2c5058',{y:p[1]-.1*h,seed:i,flatTo:['#14224e',L,'#2c4684']}));}
  add(water({y:-.16,tint:'#1b2f6b',refl:.80,rough:.016,seed:4,streak:2.6,glint:'#8fa8ff',clip:(x,q)=>q<-1.6+.2*Math.abs(x)||Math.abs(x)>3}));
  for(let i=0;i<90;i++){const u=Math.pow(r(),1.2),Z=-3.4-22*u,x=(-1.0+(r()+r()-1)*(.20+.12*(1-u)))*k(Z);add(glow(box(.16*(1+u*2)*(.4+r()),.004,.035*(1+2*u)),mix('#6f8fe8','#f2f5ff',r()),{at:[x,-.148,Z],rot:[0,(r()-.5)*.3,0]}));}
  /* the landing: worn slabs, moss in the joints, a low edge to the water */
  const inside=(x,q,w,d)=>q>-2.55-.18*Math.sin(x*1.7)&&Math.abs(x)<4.2+.3*Math.sin(q*2);
  add(terrain({z1:-2.75,cols:44,rows:40,h:()=>-.055,color:(x,q)=>mix('#33485a','#4a6a5c',smooth(-.2,.5,N(x,q)))}));
  add(paving({z0:4.9,z1:-2.9,s:[.80,.56],gap:.022,inside,h:.30,seed:3,color:(q,x)=>q<.4?S1:q<.75?S2:S3}));
  for(let i=0;i<12;i++){const x=-4.4+.8*i+.2*r();if(Math.abs(x)<.9&&i%2)continue;add(boulder(.20+.18*r(),'#59638a',{seed:i,at:[x,-.10,-2.95-.25*r()],moss:'#4b6d66'}));}
  /* cherry tree, lantern and fence on the left; stones and ferns on the right */
  const T=branches([-3.7,-.05,-1.3],{seed:8,l:1.35,w:.2,depth:4,color:'#4a3547',spread:.8,up:.35,bend:[.16,0,.02]});add(T.g,leaves(T.tips,'#c465a4',{size:.44,seed:4,light:'#f5b4de',loose:70,leaf:.085}));
  add(lantern([-2.35,0,-1.35],1.15,'#767c98','#ffb65c',{moss:'#5f7f70'}),lamp([-2.35,.75,-1.0],'#ff9d48',7,4.5),halo(-2.25,.86,-1.0,.62,.6,'#ff9a3c',.34),spot(-2.2,-.6,1.1,.7,'#ff9a45',.22));
  add(lantern([2.75,0,-1.9],1.0,'#767c98','#ffb65c',{moss:'#5f7f70',seed:4}),lamp([2.75,.7,-1.5],'#ff9d48',6,4),halo(2.65,.86,-1.5,.55,.5,'#ff9a3c',.32),spot(2.6,-1.2,1.0,.6,'#ff9a45',.2));
  add(boulder(.52,'#5f688e',{seed:3,at:[-3.3,.12,-.2],moss:'#4b6d66'}),boulder(.42,'#5f688e',{seed:9,at:[3.55,.1,-.7],moss:'#4b6d66'}),boulder(.2,'#5f688e',{seed:12,at:[3.0,.05,-.1]}));
  [[-2.9,.55,.45,2],[3.2,.5,.5,3],[3.9,-.1,.5,4],[-3.9,.9,.5,5]].forEach(([x,q,s,n])=>add(fern(x,q,s,'#4a7a70',{seed:n})));add(bush(-3.1,-2.0,.42,'#c465a4',{seed:5,light:'#f5b4de'}),bush(3.6,-2.0,.45,'#c465a4',{seed:6,light:'#f5b4de'}),bush(4.3,-1.0,.5,'#3f6a70',{seed:7,light:'#7fa9b8'}));
  add(litter(260,q=>{const x=(q()+q()-1)*4.4-.5,Z=3.6-6*q();return Math.hypot(x,Z)<.5?null:[x,Z];},PINK,{s:.034,seed:6,y:.016}));
  add(meadow(46,q=>{const a=q()*6.283,d=1.3+3*q();const x=Math.cos(a)*d*1.2,Z=Math.sin(a)*d*.8;return Z<-2.5||Z>3?null:[x,Z,.08+.10*q()];},'#4a6a5c',{seed:5,n:6,r:.07,tip:'#9fb8b8'}));
  return {root:g};}
