/* Temple of the four elements: dim round hall, stone path over dark water to the stairs, tall lit banners of earth, fire, water and leaf, statues holding lights */
import {THREE,glow,temple,round,circle,glass,statue,bowl,floor,blocks,curtain,wind,patch,shrub,lily,roofRing,stone,nocast,halo,shine,spot,beam,lamp,slab,pillar,arch,wall,stairs,water,sky,fern,motes,mist,at,k,group,place,rng} from './_T.js';
export const look={key:['#ffb562',2.9,[-3.4,4.6,3.8]],fill:['#6fb4d8',1.7,[3.8,2.4,4]],rim:['#ffb03a',4.6,[-.6,3.8,-4.5]],rim2:['#3f8cff',2.2,[4.5,1.6,-2.6]],sky:'#6a70b0',ground:'#2f3a38',hemi:.75,exp:1.08,amb:'#26264a',edge:'#6c6450',haze:['#12122e',12,44],shade:['#060c16',.55],pool:.6,top:.35,low:.35,bloom:.58};
export function build(){const st=stone(['#4f566e','#5a5d70','#464e68','#626273']),lt=stone(['#7f7f86','#707381','#8b8784']),Z=-3.2,R=9.6,L=[];
  L.push(sky([[1,'#1c1840'],[3.4,'#54357a'],[4.7,'#b05a6e']]));
  const nich=x=>{const a=Math.abs(x/R);return a>1.0&&a<1.32;};
  L.push(wall({x0:-15,x1:15,y0:.1,y1:7.9,z:0,s:[1.05,.48],d:.6,color:st,seed:14,gap:.03,out:.12,holes:(x,y)=>nich(x)&&y<4.6-Math.pow(Math.abs(Math.abs(x/R)-1.16)/.16,2),bend:(m,x,y,o)=>round(m,x/R,R+.3-o,Z,y)}));
  [-1,1].forEach((s,i)=>L.push(round(glow(new THREE.PlaneGeometry(12,14),'#17133a',{at:[0,3,0],jit:.1}),s*1.22,R+1.8,Z),round(arch([0,0,0],3.0,3.6,.45,.8,'#5a5d70',{n:11,seed:i,legN:6}),s*1.16,R-.1,Z)));
  /* two stepped rings below a round opening */
  L.push(nocast(roofRing(R-.5,Z,6.6,.6,1.4,lt,{seed:2,n:26,a0:-1.6,a1:1.6})),nocast(roofRing(R-1.3,Z,7.15,.55,1.6,st,{seed:6,n:24,a0:-1.6,a1:1.6})),nocast(roofRing(R-2.4,Z,7.7,.6,1.8,st,{seed:8,n:20,a0:-1.6,a1:1.6})));
  /* platform, stairs */
  const F=-8.1;L.push(wall({x0:-8.4,x1:8.4,y0:0,y1:1.3,z:F,s:[.95,.43],d:4,color:st,seed:8,gap:.03,holes:x=>Math.abs(x)<1.7}),slab(16.6,.16,4.4,'#707381',[0,1.36,F-2.1]),slab(3.4,1.35,4,'#4f566e',[0,.68,F-2.4]),stairs([0,.02,F+2.6],3.2,8,.17,.32,lt,{seed:3,cheeks:false}),floor({x0:-8.6,x1:8.6,z0:-5.0,z1:-8.2,s:[1.0,.75],color:lt,seed:15,h:.6,moss:'#4e8a3a',mossN:.35}));
  [-1,1].forEach((s,i)=>L.push(slab(.6,1.75,.6,'#8b8784',[s*1.95,.85,F+.35]),slab(.72,.14,.72,'#9a938c',[s*1.95,1.78,F+.35])));
  L.push(slab(2.2,1.1,1.2,'#5a5d70',[0,1.9,-11.2]),place(circle(1.82,2,{back:'#3a1e10',glowA:.5}),[0,4.62,-12.0]),lamp([0,4.6,-10.4],'#ff9a2d',20,11));
  [[-.625,'#d9780a','#ffb43a','earth'],[-.385,'#e3171f','#ffab6a','fire'],[.385,'#1668ee','#a2e0ff','water'],[.625,'#2fae2c','#d2ff9a','leaf']].forEach(([a,c,h,s],i)=>{L.push(round(glass(1.42,4.9,c,{hot:h,pointed:false,pattern:1,symbol:s,seed:i+2,frame:null,glowA:.34}),a,R-.15,Z,1.44));if(i%3)L.push(round(lamp([0,0,0],c,17,8),a,R-1.7,Z,3));
    L.push(round(slab(1.5,.14,.7,'#7f7f86',[0,0,0]),a,R-.7,Z,1.95),round(slab(1.0,.5,.5,'#5a5d70',[0,0,0]),a,R-.7,Z,1.7));});
  [-.262,-.507,-.76,.262,.507,.76].forEach((a,i)=>{const p=[Math.sin(a)*(R-.8),1.44,Z-Math.cos(a)*(R-.8)];L.push(pillar(p,5.2,.33,'#767a88',{seed:i+3,drums:6}));if(i%3)L.push(wind(p,.33,1.0,4.6,1.4,.22,{seed:i+4}));});
  [-1,1].forEach((s,i)=>{L.push(pillar([s*7.0,0,-5.6],7.0,.66,'#6c7080',{seed:i+11,drums:7}),wind([s*7,0,-5.6],.66,.2,3.6,1.3,.26,{seed:i+20}));
    L.push(bowl([s*3.05,0,-5.7],.68,lt,{seed:i+3,h:1.4,li:13,ld:8}));
    L.push(place(statue(2.05,'light',{plinth:lt,ph:.44,seed:i+2,moss:'#5f8a3a'}),[s*4.2,-.2,-2.7],[0,-s*.62,0]));
    L.push(lamp([s*3.7,2.1,-1.5],'#ff9a3a',3.6,5));
    L.push(shrub(s*2.1,.1,-5.5,.42,{seed:i+4,n:60}),shrub(s*4.6,.1,-2.0,.7,{seed:i+6,n:90}),shrub(s*3.2,.0,-2.0,.36,{seed:i+8,n:50,s:.13}),shrub(s*5.1,.1,-.4,.75,{seed:i+9,n:90}),patch(s*4.2,.5,-1.95,.7,.5,46,.17,{seed:i+3}));});
  [[-1.3,-.8,9,2.9],[-.62,-.3,6,2.1],[.36,.7,7,2.6],[.8,1.3,9,3.0]].forEach(([a,b,n,l],i)=>L.push(nocast(round(curtain((a-b)*3.6,(b-a)*3.6,0,1.0,n,.4,l,.21,{seed:i+3}),(a+b)/2,R-2.4,Z,7.7))));
  /* the path */
  L.push(water({y:-.26,tint:'#071c2e',refl:.92,rough:.011,streak:3.4,seed:5,z1:-5.4}));
  const ps=stone(['#87868a','#777a86','#938e88','#7e7d86']);
  L.push(floor({x0:-2.4,x1:2.4,z0:5.4,z1:1.3,s:[1.15,.72],color:ps,seed:12,inside:(x,z)=>Math.abs(x)<1.55+.25*Math.sin(z*4),moss:'#4e8a3a',mossN:.4}),floor({x0:-2.0,x1:2.0,z0:1.3,z1:-1.45,s:[1.05,.68],color:ps,seed:22,inside:x=>Math.abs(x)<1.72,moss:'#4e8a3a',mossN:.2}),floor({x0:-1.25,x1:1.25,z0:-1.5,z1:-5.1,s:[1.15,.62],gap:.045,color:ps,seed:17,y:-.03,inside:x=>Math.abs(x)<1.0,moss:'#4e8a3a',mossN:.3}));
  L.push(blocks([[-3.6,-.36,-.9,1.0,.5],[-4.6,-.36,-1.6,1.3,.8],[3.6,-.36,-.9,1.0,.5],[4.7,-.36,-1.5,1.3,.85],[-4.4,-.36,.7,1.0,.6],[4.3,-.36,.5,1.1,.7],[-2.6,-.36,2.2,.8,.42],[2.7,-.36,2.0,.8,.46],[-3.4,-.36,-3.9,.9,.4],[3.4,-.36,-3.9,.9,.4]],ps,{seed:5,moss:'#4e8a3a'}));
  [[-2.33,'#ffa01e'],[-1.42,'#ff2c28'],[1.42,'#2c84ff'],[2.33,'#3fd23a']].forEach(([x,c],i)=>L.push(shine(x,.44,3,-5.0,-.26,c,{seed:i+3,a:1})));L.push(shine(0,1.5,-1.2,-5.0,-.26,'#ff9a26',{seed:9,a:.9}));
  [[-2.4,-.3,.26],[-2.0,-2.2,.28],[2.3,.35,.24],[2.6,-1.7,.28],[1.8,-3.3,.3],[-2.9,.9,.2]].forEach(([x,z,r],i)=>L.push(lily(x,z,r,-.255,{seed:i+1,c:'#4c8b3c',flowerC:i===3?'#ffe2a8':null})));
  L.push(beam([-.25,4.7],[-.1,1.2],.7,1.3,-7,'#c08ab0',.12),spot(0,-3.6,1.3,2.2,'#ff9a26',.34,.03),spot(0,-6.8,2,1.6,'#ffab36',.38,.2),mist(-6.8,.85,1.5,'#5a4a9c',.22,{seed:3}));
  return temple(L,{tone:'#7f86b4'});}
export const near=()=>motes(14,{color:['#ffd98a','#ffb84a'],size:.014,dir:[.0,.07,0],wob:.2,seed:9});
