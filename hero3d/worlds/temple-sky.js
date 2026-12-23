/* Temple of the open sky: round ruin by day, a shaft of daylight on the hero, golden compass circle, four coloured windows, pool all around */
import {THREE,C,W,temple,round,circle,glass,statue,bowl,banner,floor,blocks,curtain,wind,patch,shrub,lily,roofRing,stone,nocast,halo,spot,shine,ridge,beam,lamp,slab,pillar,arch,wall,stairs,water,sky,cloud,fern,boulder,motes,mist,at,k,group,place,rng} from './_T.js';
export const look={key:['#fff0cf',3.5,[-2.6,6,3.4]],fill:['#7fa2d8',.95,[4,1.5,3]],rim:['#ffb23e',4.6,[1.2,3.6,-4.5]],rim2:['#ff6a4a',1.3,[-4,1.4,-3]],sky:'#c4d4f2',ground:'#57462f',hemi:.85,exp:1.1,amb:'#3a3a56',edge:'#8f7a52',haze:['#5a6c98',13,70],shade:['#1a1420',.42],pool:.5,top:.24,low:.3,bloom:.36};
export function build(){const st=stone(['#8b8186','#968a80','#7d7585','#a09284']),lt=stone(['#9c907f','#8d8380','#a69981']),Z=-4,R=9.4,L=[];
  const hole=(x,y)=>{const a=Math.abs(x/R);if(a>.95&&a<1.42&&y<5.6-Math.pow(Math.abs(a-1.185)/.235,2)*1.1&&y>.5)return true;const top=6.35+(Math.abs(x)>6?.5:0)+.3*Math.sin(x*1.3)+.2*Math.sin(x*3.1);return y>top;};
  L.push(sky([[1,'#b4dcf6'],[2.6,'#7dbdf0'],[3.6,'#4a9ae6'],[4.7,'#2f7ed6']],{side:[['#eaf6ff',.5,.2,4.4,2,1]]}),cloud(-.7,4.05,-100,2.2,.42,'#ffffff','#9cc3ea',{seed:3}),cloud(1.6,4.35,-100,1.6,.3,'#ffffff','#9cc3ea',{seed:8}),cloud(-4.1,2.6,-100,1.8,.5,'#eef7ff','#8ab6e4',{seed:5}),cloud(4.2,2.9,-100,1.8,.5,'#eef7ff','#8ab6e4',{seed:6}));
  L.push(wall({x0:-15,x1:15,y0:.2,y1:10,z:0,s:[1.05,.5],d:.6,color:st,holes:hole,seed:4,gap:.03,out:.12,bend:(m,x,y,o)=>round(m,x/R,R+.3-o,Z,y)}));
  /* upper ring with ivy: the edge of the open roof */
  L.push(nocast(roofRing(R-.7,Z,6.08,.42,1.2,lt,{seed:2,n:26,a0:-1.6,a1:1.6})),nocast(roofRing(R-.3,Z,6.46,.28,1.0,st,{seed:6,n:30,a0:-1.6,a1:1.6,broken:.1})));
  /* terrace and stairs */
  L.push(floor({x0:-9,x1:9,z0:-5.1,z1:-12.6,s:[1.0,.8],color:st,seed:5,h:.7,y:.05,moss:'#62852f',mossN:.18}));
  L.push(wall({x0:-8.6,x1:8.6,y0:0,y1:1.35,z:-8.4,s:[.95,.45],d:4,color:st,seed:8,gap:.03,holes:x=>Math.abs(x)<1.75}),slab(17,.16,4.3,'#857b82',[0,1.42,-10.5]),stairs([0,.05,-6.6],3.3,7,.2,.32,lt,{seed:3}),slab(3.3,1.4,4,'#696180',[0,.72,-10.8]));
  /* circle in its niche */
  const cz=-13.05;L.push(place(circle(1.98,0,{back:'#4a260e',glowA:.32}),[0,3.95,cz]),arch([0,1.5,cz+.15],4.35,2.25,.5,.8,'#a0937f',{n:15,seed:4,legN:6}),slab(2.6,.42,.9,'#ada08f',[0,1.72,-11.6]),lamp([0,4.7,-10.9],'#ffab3d',12,9));
  [[-.67,'#f07c0a','#ffbe4a'],[-.40,'#f0202e','#ff9a7a'],[.40,'#1f7df2','#a8e4ff'],[.67,'#17b84a','#b6ffb0']].forEach(([a,c,h],i)=>{L.push(round(glass(1.2,4.15,c,{hot:h,seed:i+2,frame:st,dim:1}),a,R-.42,Z,1.5));const q=[Math.sin(a)*(R-1.6),0,Z-Math.cos(a)*(R-1.6)];if(i%3)L.push(lamp([q[0],3.2,q[2]],c,5,6));});
  [-.265,.265].forEach((a,i)=>{const p=[Math.sin(a)*(R-.75),1.5,Z-Math.cos(a)*(R-.75)];L.push(pillar(p,4.6,.34,'#8d8288',{seed:i+3,drums:6}));});
  [-.535,.535].forEach((a,i)=>{const p=[Math.sin(a)*(R-.75),1.5,Z-Math.cos(a)*(R-.75)];L.push(pillar(p,4.6,.27,'#7b7189',{seed:i+7,drums:6}),wind(p,.27,2.0,4.4,1.2,.24,{seed:i+4}));});
  /* great pillars with banners, side arches */
  [-1,1].forEach((s,i)=>{const p=[s*6.35,0,-7.2];L.push(pillar(p,7.0,.62,'#8c8188',{seed:i+11,drums:7}),place(banner(1.15,3.5,'#8e2238',{seed:i+1}),[s*6.15,6.3,-6.35]),wind(p,.62,.3,1.6,.8,.26,{seed:i+20}));const b=1.185*s;L.push(round(arch([0,0,0],3.9,3.9,.6,1.0,'#857b84',{n:13,seed:i+5,legN:6}),b,R-.2,Z,0));L.push(place(statue(2.6,'rest',{plinth:lt,ph:.42,seed:i+2,moss:'#6d8a3a'}),[s*5.05,-.2,-3.6],[0,-s*.55,0]));
    L.push(bowl([s*2.75,.05,-5.9],.62,lt,{seed:i+3,h:1.35,li:5,ld:6}));L.push(bowl([s*4.6,1.5,-9.4],.5,lt,{seed:i+6,h:.9,lit:false,fire:.9}));});
  /* pool, stones, plants */
  L.push(water({y:-.24,tint:'#123a55',refl:.80,rough:.012,seed:2,z1:-5.6}));
  [[-2.42,'#ff9a1a'],[-1.5,'#ff2a30'],[1.5,'#2f8cff'],[2.42,'#22c85a']].forEach(([x,c],i)=>L.push(shine(x,.36,2.9,-5.2,-.24,c,{seed:i+3,a:1})));L.push(shine(0,.8,3.1,-5.2,-.24,'#ffa026',{seed:9,a:1}));
  L.push(ridge(-70,x=>2.28+.18*Math.sin(x*2.3)+.10*Math.sin(x*6.1),'#8fb8a8','#5c86a6',{base:'#b4d6ee',n:40,foot:1.7,seed:4}),ridge(-40,x=>2.02+.14*Math.sin(x*3.1+1)+.08*Math.sin(x*8),'#7ba06a','#4b7a74',{base:'#8fbcc4',n:46,foot:1.5,seed:6}));
  L.push(floor({x0:-3,x1:3,z0:2.2,z1:-2.2,color:lt,seed:12,inside:(x,z)=>Math.hypot(x*.98,z*1.05)<1.72,moss:'#6d8f35',mossN:.25}));
  L.push(floor({x0:-.75,x1:.8,z0:-2.0,z1:-5.2,s:[.8,.55],color:lt,seed:14,y:-.05,inside:(x,z,w,d)=>((z*1.7%1)+1)%1>.12,moss:'#6d8f35',mossN:.2}));
  L.push(blocks([[-3.3,-.35,-.3,.9,.6],[-4.0,-.35,.6,1.1,.8],[-4.2,-.3,-1.4,1.0,1.0],[3.6,-.35,.2,1.1,.65],[4.3,-.35,-.9,1.3,.9],[2.9,-.35,1.6,.8,.45],[-2.9,-.35,1.9,.7,.4],[-4.9,-.3,-2.3,1.6,.9],[5.0,-.3,-2.5,1.7,.8]],st,{seed:3}));
  L.push(shrub(-3.7,.1,-.9,.6,{seed:2}),shrub(4.2,.1,.2,.55,{seed:3}),shrub(-5.4,.4,-2.2,.9,{seed:4,n:90}),shrub(5.6,.4,-2.0,.9,{seed:5,n:90}),fern(-3.1,.6,1.0,'#4f8a35',{seed:3,y:-.05}),fern(3.5,1.3,.9,'#4f8a35',{seed:4,y:0}),shrub(-1.9,.1,-5.3,.35,{seed:6,n:36,s:.13}),shrub(2.0,.1,-5.3,.35,{seed:7,n:36,s:.13}));
  [[-2.1,.5,.24],[-2.5,-.7,.30],[2.2,-.4,.26],[2.55,.65,.2],[-1.9,1.75,.2],[1.75,1.7,.17],[-2.2,-2.7,.33],[2.3,-3.0,.36],[1.6,-1.9,.2]].forEach(([x,z,r],i)=>L.push(lily(x,z,r,-.235,{seed:i+1,flowerC:i===2||i===4?'#ffd9e6':null})));
  /* ivy from the open edge */
  [[-1.15,-.72,9,2.6],[-.62,-.33,6,1.7],[-.2,.12,4,.9],[.30,.66,7,2.1],[.75,1.2,9,2.8]].forEach(([a,b,n,l],i)=>{const g=curtain((a-b)*4.2,(b-a)*4.2,0,.75,n,.5,l,.27,{seed:i+3});L.push(nocast(round(g,(a+b)/2,R-.7,Z,6.45)));});
  /* near frame */
  L.push(nocast(curtain(-3.6,-2.3,4.95,1.4,6,.4,1.7,.16,{seed:31})),nocast(curtain(2.6,3.7,4.9,1.4,5,.4,1.4,.16,{seed:32})));
  /* daylight */
  L.push(beam([-1.75,5.6],[1.35,-4],.9,3.6,-1.3,'#fff3d2',.44),beam([-.75,5.6],[1.35,.2],.35,.9,-3.2,'#fff3d2',.42),beam([-2.9,5.6],[-1.3,.2],.3,.8,-3.4,'#fff3d2',.34),spot(.1,-.1,2.1,1.5,'#fff0c4',.24,.03),spot(0,-6,2.4,2.2,'#ff9a2a',.25,.12),mist(-7.6,.9,1.5,'#9fb4dd',.22,{seed:3}));
  return temple(L,{tone:'#b2b6da'});}
export const near=()=>motes(16,{color:['#ffe3a0','#fff4d2','#ffc65a'],size:.014,dir:[.02,.06,0],seed:4});
