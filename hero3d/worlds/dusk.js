/* Night Sky: a hilltop meadow under the milky way. Moon behind on the right, a camp fire on the left in front. */
import {THREE,rng,rock,mesh,group,W,glow,flat,sky,stars,disc,halo,mist,cloud,ridge,terrain,meadow,tuft,flower,boulder,bush,branches,leaves,flame,lamp,motes,live,pebbles,noise,peaks,lake,mix,smooth,free0,k,at,tube,spot,box,pine} from './_kit.js';
const G='#39543f',G2='#2b4440',G3='#4f7552',TIP='#8fb08c';
export const look={key:['#b9c6ff',2.7,[4.2,5.4,-4.6]],fill:['#ffd2a2',2.35,[-4.6,3.4,5]],rim:['#aab6ff',2.6,[3.4,3.6,-4.4]],rim2:['#c07bff',1.3,[-4,2.6,-4]],sky:'#8f97d8',ground:'#33402f',hemi:.95,exp:1.12,amb:'#4a4862',edge:'#6f74a8',
  shade:['#070a18',.62],pool:.62,haze:['#4a4a86',9,64],top:.38,low:.45};
const grass=(x,z)=>{const n=N(x*.55,z*.55);return mix(mix(G,G2,smooth(-.3,.5,n)),G3,smooth(.1,.7,N(x*1.7+9,z*1.7)));},N=noise(5);
export function near(){const o=[];const r=rng(3);
  [[-.92,.62,.24],[-.62,1.02,.27],[-.18,1.16,.22],[.30,1.14,.25],[.74,.98,.24],[1.06,.60,.26],[-1.18,.15,.28],[1.20,.02,.26],[-.98,-.55,.3],[1.0,-.66,.3],[.2,-1.0,.26],[-.42,-1.0,.28]].forEach(([x,z,h],i)=>o.push(tuft(x,z,h,i%3?G:G3,{n:9,seed:i+3,r:.15,tip:TIP,kind:'matte'})));
  o.push(flower(-.84,.92,.24,'#c9b6ff',{seed:3,kind:'matte'}),flower(.98,.86,.27,'#e8ddff',{seed:5,kind:'matte'}),flower(.60,1.16,.17,'#a58cf0',{seed:8,kind:'matte'}));
  return live(o,motes(9,{color:'#ffe58a',size:.014,box:[2.4,1.5,1.3],dir:[.03,.05,0],wob:.3,seed:5,flick:1.6}));}
export function build(){const r=rng(12),g=group(),add=(...a)=>a.forEach(x=>g.add(x));
  add(sky([[1.0,'#6a5b9c'],[1.95,'#7a66ad'],[2.35,'#5a54a4'],[3.0,'#3a3a86'],[3.8,'#262862'],[4.8,'#191a45']],{side:[['#d7a7e8',.45,-1.8,2.0,2.6,.7],['#aeb8ff',.55,1.1,2.9,1.4,1.1],['#7b5cc8',.5,-.6,3.6,3.2,.5]]}));
  /* milky way: a slanted band of soft light with many small stars */
  for(let i=0;i<16;i++){const u=i/15,x=-4.8+u*7.2,y=2.35+u*2.3+.12*Math.sin(i*2.1);add(halo(x,y,-116,.75+.3*r(),.32+.12*r(),i%3?'#8f86e6':'#d59be0',.24+.14*Math.sin(u*3.14)));}
  add(stars(230,{y0:2.45,size:.0085,avoid:[1.14,2.96,.42]}));{const s=rng(9);for(let i=0;i<340;i++){const u=s(),x=-4.8+u*7.2+(s()-.5)*.3,y=2.35+u*2.3+(s()+s()-1)*.42;add(glow(new THREE.OctahedronGeometry(.007*k(-112)*(.5+s())),'#dcd8ff',{at:at(x,y,-112)}));}}
  add(disc(1.14,2.96,.25,'#f3efff',{spots:'#e4e0f8',edge:'#c9c6ee'}),halo(1.14,2.96,-116,1.5,1.4,'#8e9bff',.5),halo(1.14,2.96,-115.5,.6,.6,'#cfd6ff',.6));
  add(glow(tube([...[[0,0,0,.0]],[2,.9,0,.05],[4,1.8,0,.12]].map(p=>p),{n:4}),'#f4f2ff',{at:at(-1.9,3.2,-111)}));
  [[-3.9,2.75,1.7,.20],[-1.3,2.42,1.5,.13],[1.55,2.62,1.5,.14],[4.0,2.78,1.8,.2],[3.3,3.18,1.1,.09]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#b9a5dc','#5b559f',{n:8,seed:i+2,L:[.5,.8,.3],base:'#6a5da6',flatten:.5})));
  const R=noise(8),rd=(a,b,f,q=0)=>x=>a+b*R(x*f+q,3+q,4);
  const p1=peaks(2.05,.95,.62,4),p2=peaks(1.92,.62,.85,7);
  add(ridge(-95,x=>p1(x)-.45*Math.exp(-((x-.2)**2)/1.6),'#a49ade','#4a4892',{base:'#7a6cb4',L:[.75,.55,.3],seed:2,foot:1.7,n:84,rows:8,depth:.8}));
  add(mist(-90,1.95,2.45,'#8a79c0',.55,{seed:3}));
  add(ridge(-70,x=>p2(x)-.30*Math.exp(-((x-.6)**2)/2),'#7476c0','#34377a',{base:'#5f5a9f',L:[.75,.55,.3],seed:5,foot:1.55,n:84,rows:7,depth:.8}));
  add(mist(-66,1.88,2.22,'#7a6fb8',.6,{seed:6}));
  /* valley: a lake with the moon in it, a village on the far shore, pines on both sides */
  add(ridge(-50,x=>1.80+.10*R(x*1.6+3,5,3)+.10*Math.exp(-((x-4)**2)/2),'#4c5b98','#2a336a',{base:'#4d4f8d',L:[.7,.6,.3],seed:9,foot:1.5,n:80}));
  add(lake(.85,1.62,-34,'#41458f','#9384cc',{shine:[1.14,'#eceaff',.34],seed:4}),halo(1.14,1.35,-33,.34,.42,'#cdd4ff',.28));
  for(let i=0;i<13;i++){const x=-2.95+i*.17+(r()-.5)*.1,y=1.66+(r()-.5)*.07,z=-33.5,K=k(z),s=.8+.6*r();add(flat(box(.10*s*K,.08*s*K,.2),'#6a5f95','#33325f',{at:at(x,y,z)}),flat(box(.14*s*K,.07*s*K,.3,{top:.1}),'#6f6aa8','#34346a',{at:at(x,y+.07*s,z)}),glow(box(.026*K,.030*K,.05),'#ffc46a',{at:at(x+.01,y-.005,z+.25)}),halo(x,1.56,z+.3,.03,.10,'#ffab5a',.5));}add(halo(-2.0,1.66,-33,1.1,.2,'#ff9a4a',.32));
  const bank=x=>.98+.52*smooth(.9,3.3,Math.abs(x-.2))+.05*R(x*2+1,5,3);
  add(ridge(-22,bank,'#35557a','#1b2a52',{base:'#2f456f',L:[.7,.6,.3],seed:11,foot:.6,n:90}));
  for(let i=0;i<70;i++){const x=-5.4+10.8*r();if(Math.abs(x-.2)<1.15)continue;const z=-21.5+4*r(),y=bank(x)-.02-.12*r(),h=(.20+.30*r())*k(z),p=at(x,y,z);add(pine(p[0],p[2],h,'#2c5058',{y:p[1]-.1*h,seed:i,flatTo:['#1a2c52',[.7,.6,.3],'#31507a']}));}
  add(mist(-18,.95,1.35,'#6a68b2',.42,{seed:9}));
  /* the hilltop */
  const h=(x,z)=>free0(x,z,1.6,4)*(.16*N(x*.5,z*.5,2)+.22*smooth(2.2,5,Math.abs(x))*(z<2?1:.4))-Math.pow(Math.max(0,-z-3.6),1.75)*.085;
  add(terrain({h,z1:-17,cols:46,rows:90,color:(x,z,y,s,q)=>{const p=smooth(.25,.7,N(x*1.1+30,z*1.1));return mix(mix(grass(x,z),'#5f6a55',p*.25),'#6b5f58',smooth(.55,.9,N(x*2.3,z*2.3+40))*.35);}}));
  const y=(x,z)=>h(x,z);
  add(meadow(760,q=>{const z=3.2-9.5*Math.pow(q(),.8),x=(q()-.5)*2*(3.2+(8-z)*.55);if(Math.hypot(x,z)<1.15)return null;const d=N(x*.9,z*.9+7);if(d<-.15)return null;return [x,z,(.08+.15*q())*(1+.4*d),y(x,z)-.01];},(q,x,z)=>q<.6?G:q<.8?G3:G2,{seed:4,n:8,r:.16,tip:TIP}));
  add(...Array.from({length:44},(_,i)=>{const z=2.3-7*r(),x=(r()-.5)*2*(3+(8-z)*.4);if(Math.hypot(x,z)<1.3)return null;return flower(x,z,.15+.12*r(),['#c9b6ff','#a58cf0','#e8ddff','#8fb0ff'][i%4],{seed:i,y:y(x,z)});}).filter(Boolean));
  [[-3.35,-1.7,.55,3],[-2.95,-1.2,.27,4],[3.3,-2.6,.6,5],[2.75,-2.15,.30,6],[1.75,-3.9,.34,7],[-1.6,-4.4,.36,9],[2.35,1.15,.17,8]].forEach(([x,z,s,q])=>add(boulder(s,'#6c6a80',{seed:q,at:[x,y(x,z)+s*.18,z],moss:'#4f6a4e'})));
  /* old tree on the right behind, a camp on the left */
  const T=branches([-3.9,-.1,-3.2],{seed:21,l:1.45,w:.2,depth:4,color:'#5a4648',spread:.85,up:.32,bend:[.12,0,0]});add(T.g,leaves(T.tips,'#5f8f7c',{size:.46,seed:4,light:'#aebfe6',loose:60,leaf:.10}));
  const F=[-2.5,0,.1];add(flame([F[0],.06,F[2]],.34,{seed:4}));for(let i=0;i<8;i++){const a=i/8*6.283;add(W(rock(.10,i+2,.3),'#6b625f',{at:[F[0]+Math.cos(a)*.34,.03,F[2]+Math.sin(a)*.34],seed:i,grad:.4}));}[0,1,2].forEach(i=>{const m=W(tube([[-.26,0,0,.045],[0,.02,0,.05],[.26,0,0,.04]],{n:5}),'#4e3426',{at:[F[0],.08+.03*i,F[2]],rot:[0,i*1.05,.12]});add(m);});
  add(lamp([F[0],.55,F[2]+.1],'#ff9a45',9,5.5),halo(F[0],.42,F[2]+.3,.9,.8,'#ff7a2a',.24,{order:5}));
  const B=W(tube([[-.62,0,0,.13],[0,0,0,.145],[.62,.02,0,.125]],{n:7,jag:.06}),'#5d4231',{at:[-3.35,.14,-.35],rot:[0,-.55,0],jit:.12});add(B);
  return {root:g};}
