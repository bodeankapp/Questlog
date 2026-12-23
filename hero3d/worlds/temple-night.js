/* Night hall: long grand stairs, golden seal high above, big fire bowls in front, purple banners, colonnades to the moonlit falls, bridges over water */
import {THREE,temple,circle,glass,statue,bowl,banner,fall,floor,blocks,curtain,wind,patch,shrub,lily,stone,nocast,halo,shine,spot,beam,lamp,slab,pillar,arch,wall,stairs,water,sky,stars,disc,cloud,ridge,fern,motes,mist,at,k,group,place,rng} from './_T.js';
export const look={key:['#ffae6a',2.9,[-4.4,3.0,3.2]],fill:['#6f8cff',2.0,[3.6,3,4]],rim:['#ffb23a',4.2,[.3,4.2,-4.4]],rim2:['#5f8cff',2.6,[4.4,3,-3]],sky:'#5f66b8',ground:'#2c2a48',hemi:.75,exp:1.08,amb:'#26264a',edge:'#4a4a78',haze:['#17193f',12,52],shade:['#050514',.6],pool:.6,top:.40,low:.4,bloom:.42};
const NI=['#1f5548','#2f7552','#5a9c58'];
export function build(){const st=stone(['#3f4870','#4a5074','#363f68','#525778']),lt=stone(['#646f92','#58648c','#717a94']),L=[],Z=-15;
  L.push(sky([[.8,'#3c5cb4'],[2,'#2c4496'],[3.2,'#1b2866'],[4.7,'#0e1440']],{side:[['#8fb0ff',.6,-3.0,3.38,1.2,.9]]}),stars(150,{y0:2.2,size:.0085}),disc(-3.0,3.38,.21,'#eef3ff',{spots:'#c4cdf0',edge:'#cfd8f8'}),halo(-3.0,3.38,-113,1.2,1.1,'#86a4ff',.5));
  [-1,1].forEach((s,i)=>L.push(ridge(-34,x=>2.35+.35*Math.sin(x*2.7+i*2)+.2*Math.sin(x*6),'#3f5fae','#1c2b68',{base:'#4d78cc',x0:s>0?1.8:-6,x1:s>0?6:-1.8,n:24,foot:.7,seed:i+3,L:[-.4,.7,.5]}),place(fall(2.4,7.3,{seed:i+4,deep:'#1a3a8a',mid:'#4a86d8',hot:'#d4e8ff'}),[s*9.9,-1.5,-16]),place(fall(1.2,6.0,{seed:i+8,deep:'#1a3a8a',mid:'#4a86d8',hot:'#d4e8ff'}),[s*13.6,-1.5,-15]),ridge(-20,x=>3.15+.22*Math.sin(x*3.1+i*2)+.16*Math.sin(x*7),'#31529c','#13204f',{base:'#3f68ba',x0:s>0?2.0:-6,x1:s>0?6:-2.0,n:36,foot:.6,seed:i+13,L:[-.4,.7,.5],depth:.7,rough:1.6}),mist(-13.6,.9,1.6,'#8fb4ff',.45,{seed:i+2,x0:s>0?2.2:-5.6,x1:s>0?5.6:-2.2})));
  /* high back wall */
  L.push(wall({x0:-7.0,x1:7.0,y0:2.2,y1:11.5,z:Z,s:[1.15,.52],d:.6,color:st,seed:4,gap:.035,out:.13}));
  const cy=5.75;L.push(place(circle(2.55,4,{back:'#43200f',glowA:.38}),[0,cy,Z+.45]),arch([0,2.6,Z+.3],6.3,3.5,.6,.9,'#6c6484',{n:17,seed:4,legN:6}),lamp([0,cy,Z+2.6],'#ffab3d',26,13),slab(2.8,.5,.9,'#7a7088',[0,2.95,Z+1.3]));
  [[-1,'#e8391a','#ffc46a'],[1,'#0fb8a0','#b4ffe6']].forEach(([s,c,h],i)=>L.push(place(glass(1.5,5.7,c,{hot:h,seed:i+2,frame:st,glowA:.2}),[s*4.6,2.8,Z+.2]),lamp([s*4.6,5,Z+2.4],c,11,8),place(glass(.62,2.0,'#2fae3c',{hot:'#d0ff9a',seed:i+5,frame:null,dim:.8}),[s*2.72,2.75,Z+.75])));
  /* the long stairs */
  const n=13,F=-5.6;L.push(stairs([0,.02,F],3.9,n,.195,.42,lt,{seed:3}),slab(15,.2,5,'#6c6484',[0,2.52,Z+1.4]),wall({x0:-7.4,x1:7.4,y0:0,y1:2.45,z:Z+3.9,s:[1.05,.48],d:.6,color:st,seed:9,gap:.03,holes:x=>Math.abs(x)<2}));
  /* landing blocks with fires half way */
  [-1,1].forEach((s,i)=>{L.push(slab(1.3,1.5,1.3,'#6c6484',[s*2.95,.75,-6.7]),slab(1.5,.18,1.5,'#867a88',[s*2.95,1.56,-6.7]),bowl([s*2.95,1.64,-6.7],.66,lt,{seed:i+3,h:.7,li:16,ld:9}));
    /* bridge */
    L.push(place(group(arch([0,-.5,0],2.9,.72,.42,1.7,'#5f5874',{n:11,seed:i+3,legN:2}),slab(5.4,.22,1.9,'#7a7088',[0,2.02,0]),wall({x0:-2.7,x1:2.7,y0:.1,y1:1.95,z:.8,s:[.7,.32],d:.5,color:st,seed:i+15,gap:.025,holes:(x,y)=>Math.hypot(x,Math.max(0,y-.22))<1.82})),[s*6.15,-.02,-7.0]),patch(s*4.8,1.8,-6.1,1.1,.4,60,.2,{seed:i+2,c:NI}));
    /* colonnade */
    [[5.5,-10.9,.46],[7.7,-9.4,.52],[8.1,-6.0,.62]].forEach(([x,z,r],j)=>{L.push(pillar([s*x,j<2?2.0:-.2,z],j<2?7.6:8.6,r,['#6c6484','#5f5874','#645d80'][j],{seed:i*3+j+5,drums:8}));if(j)L.push(wind([s*x,j<2?2.0:-.2,z],r,.4,5,1.6,.27,{seed:i+j*4,c:NI}));});
    L.push(slab(6.5,.8,1.2,'#4a4870',[s*6.8,9.4,-9.2],{}),place(banner(1.25,4.0,'#5a2a8c',{seed:i+1,gold:'#e8b050'}),[s*5.5,7.4,-10.2]));
    L.push(place(statue(2.7,'light',{plinth:null,seed:i+2,c:'#8d86a6'}),[s*6.3,2.1,-7.2],[0,-s*.5,0]));
    /* big bowls in front */
    L.push(blocks([[s*3.15,-.4,-1.1,1.5,.55]],lt,{seed:i+3,moss:null}),bowl([s*3.1,.1,-1.1],.86,lt,{seed:i+13,h:.62,fire:1.15,li:9,ld:7,ga:.42}));
    L.push(blocks([[s*4.5,-.38,.1,1.2,.7],[s*5.0,-.38,-1.9,1.5,1.1],[s*3.7,-.38,1.6,.9,.5]],lt,{seed:i+8,c:NI,moss:'#2f6a50'}),shrub(s*4.4,.2,-1.3,.55,{seed:i+4,n:70,c:NI}),shrub(s*4.6,.3,.5,.45,{seed:i+5,n:60,s:.14,c:NI}),fern(s*3.75,.6,.95,'#2f7d58',{seed:i+3,y:-.05}),shrub(s*2.35,.1,-5.6,.42,{seed:i+8,n:50,c:NI}),shrub(s*2.4,.9,-7.9,.42,{seed:i+18,n:50,c:NI}));});
  [[-3.2,-1.6,8,2.6],[-1.6,-.5,5,1.3],[.5,1.7,6,1.7],[1.7,3.3,8,2.9]].forEach(([a,b,m,l],i)=>L.push(nocast(curtain(a*2.6,b*2.6,9.3,-9.6,m,.5,l,.24,{seed:i+3,c:NI}))));
  L.push(slab(15,1.4,1.0,'#403f68',[0,10.1,-10.2]));
  /* floor: broad landing where he stands, stepping slabs, much water */
  L.push(water({y:-.26,tint:'#080f34',refl:.92,rough:.011,streak:3.4,seed:7,z1:-14}),floor({x0:-5,x1:5,z0:F+1.0,z1:F-.6,s:[1.1,.8],color:lt,seed:15,h:.6,moss:'#2f6a50',mossN:.25}));
  const ps=stone(['#66729a','#5a6690','#737d9c']);L.push(floor({x0:-2.1,x1:2.1,z0:2.0,z1:-1.9,s:[1.25,.85],color:ps,seed:13,inside:(x,z)=>Math.hypot(x*.92,z)<1.8,moss:'#2f6a50',mossN:.15}),blocks([[.35,-.36,-2.75,1.5,.33,.8],[-.3,-.36,-3.85,1.35,.33,.75],[-2.35,-.36,-3.2,1.2,.32,.8],[2.55,-.36,-3.4,1.3,.32,.8],[.4,-.36,2.9,1.5,.34,.8],[-1.7,-.36,2.7,1.0,.32,.7],[2.4,-.36,2.2,.9,.32,.7]],ps,{seed:6,moss:'#2f6a50'}));
  [[-1.58,'#ff5a2a'],[1.58,'#1fd8bc'],[-2.35,'#ff8a26'],[2.35,'#ff8a26']].forEach(([x,c],i)=>L.push(shine(x,i<2?.4:.7,3,-6,-.26,c,{seed:i+3,a:1})));L.push(shine(0,1.0,3.1,-4.8,-.26,'#ff9f2a',{seed:9,a:1}),shine(-3.2,.7,3,-6,-.26,'#7fa8ff',{seed:12,a:.5}),shine(3.2,.7,3,-6,-.26,'#7fa8ff',{seed:13,a:.5}));
  [[-2.2,-1.9,.26],[2.15,-1.9,.24],[-2.4,1.2,.2],[2.2,.9,.22],[-1.5,-4.3,.3],[1.7,-4.2,.3]].forEach(([x,z,r],i)=>L.push(lily(x,z,r,-.255,{seed:i+1,c:'#33774a',flowerC:i%3===1?'#d9c4ff':null})));
  L.push(spot(0,-5,2.2,1.3,'#ff9a26',.32,.03),spot(-1.8,-.3,1.5,1.5,'#ff7a26',.16,.03),spot(1.8,-.3,1.5,1.5,'#ff7a26',.16,.035),mist(-6.2,.75,1.4,'#5f6fd0',.22,{seed:3}));
  return temple(L,{tone:'#a9b4d8',all:true});}
export const near=()=>motes(18,{color:['#ff9a3a','#ffc45a','#ff7428'],size:.016,dir:[.05,.22,0],wob:.16,seed:6});
