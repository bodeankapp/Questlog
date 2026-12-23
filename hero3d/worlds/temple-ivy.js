/* Ivy grotto: low mossy vaults, throne below the sun circle, bright waterfalls left and right, green daylight */
import {THREE,temple,circle,collar,glass,statue,fall,floor,blocks,curtain,wind,patch,shrub,lily,stone,nocast,halo,shine,spot,beam,lamp,slab,pillar,arch,wall,stairs,water,sky,ridge,fern,boulder,motes,live,mist,at,k,group,place,rng,W,mix,noise,tuft,mesh,rock,pebbles} from './_T.js';
const IV=['#2f6a2a','#4f8f2e','#86b83c','#b2d052'];
export const look={key:['#fff2c4',2.9,[-3.4,5,3.4]],fill:['#86cfd8',1.6,[4,2,4]],rim:['#ffc046',4.0,[.8,3.6,-4.5]],rim2:['#7fe0ff',2.6,[-4.6,2.2,-2.4]],sky:'#a8ccc4',ground:'#3a4a2a',hemi:.75,exp:1.06,amb:'#2c3a40',edge:'#7f8a54',haze:['#23555c',14,75],shade:['#0a140e',.5],pool:.6,top:.45,low:.35,bloom:.36};
export function build(){const st=stone(['#6a6872','#76716f','#5d6068','#807a70']),lt=stone(['#928b7e','#837f78','#a0977f']),L=[],Z=-9.6;
  L.push(sky([[.8,'#a7e4ee'],[2.2,'#7accdf'],[4.7,'#4aa0c8']]));
  [-1,1].forEach((s,i)=>L.push(ridge(-24,x=>5+.3*Math.sin(x*2.3+i),'#3f8a74','#0f3f4a',{base:'#7fcad0',x0:s>0?1.6:-6,x1:s>0?6:-1.6,n:44,rows:12,foot:.6,depth:.9,rough:1.6,seed:i+3,L:[0,.7,.6]}),place(fall(3.3,13,{seed:i+4,deep:'#2a86b4',mid:'#74cde8',hot:'#f2ffff'}),[s*7.7,-1,-10.6]),place(fall(1.2,13,{seed:i+14,deep:'#2a86b4',mid:'#74cde8',hot:'#f2ffff'}),[s*11.2,-1,-10.2]),mist(-9.4,.85,1.6,'#dffcff',.6,{seed:i+2,x0:s>0?2.3:-5.6,x1:s>0?5.6:-2.3})));
  /* back wall */
  L.push(wall({x0:-5.3,x1:5.3,y0:0,y1:7.6,z:Z,s:[.86,.4],d:.6,color:st,seed:4,gap:.03,out:.12}));
  L.push(place(circle(1.95,3,{back:'#50280c',glowA:.32}),[0,4.3,Z+.42]),lamp([0,4.2,Z+2.2],'#ffb23e',15,9));
  /* throne */
  const T=Z+1.5;L.push(slab(3.0,.5,1.5,'#837f78',[0,1.35,T]),slab(1.9,.55,1.1,'#928b7e',[0,1.85,T]),slab(1.7,1.15,.3,'#76716f',[0,2.5,T-.5]));[-1,1].forEach((s,i)=>L.push(slab(.42,1.6,1.1,'#928b7e',[s*1.2,2.35,T]),slab(.52,.16,1.2,'#a0977f',[s*1.2,3.2,T]),pillar([s*1.72,1.1,T-.2],2.7,.17,'#928b7e',{seed:i,drums:4}),W(rock(.24,i+3,.1),'#a0977f',{at:[s*1.72,3.95,T-.2]})));
  [[-3.62,'#f07c0a','#ffbe4a'],[-2.98,'#e6212b','#ffac8a'],[2.98,'#1a82ee','#b0f0ff'],[3.62,'#20b545','#ccffa6']].forEach(([x,c,h],i)=>{const y=i%3?1.15:1.15;L.push(place(glass(.86,i%3?3.5:3.0,c,{hot:h,pattern:2,seed:i+2,frame:st}),[x*(i%3?1.04:1.17),y,Z+.16]));if(i%3)L.push(lamp([x*1.1,2.6,Z+1.7],c,7,5));});
  /* low vaults in two rows, the nearer one frames the picture */
  L.push(arch([0,1.1,Z+.55],4.2,2.9,.42,.7,'#8f8878',{n:15,seed:4,legN:6}));
  const V=-5.6;L.push(nocast(group(arch([0,0,V],7.7,2.35,.66,1.1,'#827d74',{n:15,seed:5,legN:5}),[-1,1].map((s,i)=>group(arch([s*7.0,0,V],4.0,3.6,.62,1.1,'#736f70',{n:11,seed:i+9,legN:6}),pillar([s*4.42,-.2,V+.3],3.3,.52,'#8c867b',{seed:i+3,drums:4}),wind([s*4.42,-.2,V+.3],.52,.3,3.1,1.6,.22,{seed:i+4,c:IV}))),wall({x0:-10,x1:10,y0:3.0,y1:9,z:V+.2,s:[.9,.42],d:.6,color:st,seed:12,gap:.03,out:.14,holes:(x,y)=>Math.hypot(x,(y-2.35))<4.25||Math.hypot(Math.abs(x)-7.0,Math.max(0,y-3.6))<2.3}))));
  /* ceiling ivy, dense and low */
  const cov=[[-7.5,-3.4,16,2.8],[-3.4,-1.5,8,1.5],[-1.5,1.5,9,.8],[1.5,3.4,8,1.7],[3.4,7.5,16,2.9]];cov.forEach(([a,b,n,l],i)=>L.push(nocast(curtain(a,b,6.5-(Math.abs(a+b)/2>2?.45:0),V+.75,n,.3,l,.2,{seed:i+3,c:IV,tuftN:9}))));
  for(let i=0;i<5;i++)L.push(nocast(patch(-6.4+i*3.2,6.7,V+.7,1.9,.7,120,.23,{seed:i+30,c:IV,rz:.3})));
  L.push(nocast(curtain(-4.2,-1.9,4.95,1.3,12,.3,1.5,.12,{seed:41,c:IV,tuftN:8})),nocast(curtain(1.7,4.2,4.95,1.3,12,.3,1.7,.12,{seed:42,c:IV,tuftN:8})));
  /* steps and bank */
  L.push(wall({x0:-5.4,x1:5.4,y0:0,y1:1.05,z:Z+2.9,s:[.86,.35],d:3,color:st,seed:9,gap:.03,holes:x=>Math.abs(x)<2.2}),slab(11,.12,3.1,'#837f78',[0,1.07,Z+1.5]),stairs([0,.02,Z+4.6],4.4,5,.21,.36,lt,{seed:3,cheeks:false}),floor({x0:-5,x1:5,z0:-3.3,z1:-6,s:[.95,.7],color:lt,seed:15,h:.6,moss:'#6f9a35',mossN:.55}));
  /* rounded, mossy bank where he stands: water left and right */
  L.push(water({y:-.24,tint:'#0a3a4a',refl:.80,rough:.012,streak:2.8,seed:3,z1:-6,glint:'#5fb0b4'}));
  L.push(floor({x0:-2.2,x1:2.2,z0:5.2,z1:-3.3,s:[.8,.58],color:stone(['#88857a','#7a7a74','#948c7c']),seed:12,inside:(x,z)=>Math.abs(x)<1.62+.22*Math.sin(z*2.3)+(z>1.6?(z-1.6)*.5:0)-(z<-1.2?.35:0),moss:'#6f9a35',mossN:.7}));
  const r=rng(8);for(let i=0;i<34;i++){const a=r()*6.283,d=1.4+.35*r(),x=Math.cos(a)*d,z=Math.sin(a)*d*1.1;L.push(tuft(x,z,.13+.14*r(),i%3?'#4f7f2c':'#6f9a35',{n:7,seed:i,tip:'#b8d25a'}));}
  L.push(blocks([[-3.3,-.36,-1.5,1.0,.8],[-4.2,-.36,-.4,1.3,1.1],[3.4,-.36,-1.7,1.0,.8],[4.3,-.36,-.3,1.3,1.0],[-4.9,-.3,-2.6,1.5,1.6],[4.9,-.3,-2.8,1.5,1.6],[-3.0,-.36,1.7,.8,.5],[3.05,-.36,1.8,.8,.55]],lt,{seed:5,moss:'#6f9a35'}));
  [-1,1].forEach((s,i)=>L.push(place(statue(1.9,'mourn',{plinth:lt,ph:.46,seed:i+4,moss:'#6f9a35',c:'#97978a'}),[s*4.0,-.1,-3.4],[0,-s*.55,0]),shrub(s*4.2,.55,-.8,.6,{seed:i+2,c:IV,n:90}),shrub(s*3.3,.35,-1.3,.42,{seed:i+4,c:IV,n:60}),shrub(s*4.9,1.0,-2.4,.8,{seed:i+6,c:IV,n:110}),shrub(s*2.5,.15,-5.0,.55,{seed:i+8,c:IV,n:80}),shrub(s*3.0,.1,1.8,.36,{seed:i+12,c:IV,n:50,s:.13}),fern(s*2.9,.7,.85,'#4f9a3a',{seed:i+3,y:-.1}),fern(s*3.9,.6,1.1,'#3f8636',{seed:i+5,y:.2}),fern(s*1.75,-3.0,.5,'#5fa03c',{seed:i+7})));
  [[-1.92,'#ffa01e'],[-1.42,'#ff3a34'],[1.42,'#2c94ff'],[1.92,'#3fd85a']].forEach(([x,c],i)=>L.push(shine(x,.26,2.6,-5.0,-.24,c,{seed:i+3,a:1})));L.push(shine(-3.3,1.0,2.6,-5.4,-.24,'#a8f0ff',{seed:12,a:.75}),shine(3.3,1.0,2.6,-5.4,-.24,'#a8f0ff',{seed:13,a:.75}));
  [[-2.3,-.5,.26],[-2.1,-2.1,.26],[2.3,-.2,.28],[2.5,-2.3,.28],[2.15,.95,.18],[-2.45,.75,.17]].forEach(([x,z,r],i)=>L.push(lily(x,z,r,-.235,{seed:i+1,c:'#6a9c36',flowerC:i%3===0?'#fff0f4':null})));
  L.push(beam([-2.6,4.7],[-1.2,.4],.5,1.3,-2.5,'#e6ffd0',.24),beam([2.0,4.7],[2.9,.6],.4,.9,-3.5,'#e6ffd0',.18),spot(0,-3.2,1.6,1.8,'#ffbe4a',.30,.03),mist(-5.2,.7,1.3,'#a8e6dc',.22,{seed:5}));
  return temple(L,{tone:'#a3b8b4'});}
export const near=()=>motes(14,{color:['#f4ffb0','#ffe28a'],size:.015,dir:[.03,.04,0],wob:.3,seed:9,flick:1.4});
