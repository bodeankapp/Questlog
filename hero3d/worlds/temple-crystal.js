/* Temple of the crystals: evening hall, rune circle set in the wall, fire crystal left, emerald right, waterfalls behind side arches, statues with swords */
import {THREE,temple,circle,collar,statue,bowl,shards,banner,fall,floor,blocks,curtain,wind,patch,shrub,lily,stone,nocast,halo,shine,spot,lamp,slab,pillar,arch,wall,stairs,water,sky,ridge,fern,boulder,motes,mist,at,k,py,group,place,rng,plate,W,top} from './_T.js';
export const look={key:['#ffb871',3.3,[-3.6,4.4,3.6]],fill:['#6f9be0',1.5,[3.6,2.4,4]],rim:['#ffab36',4.4,[1.5,3.4,-4.5]],rim2:['#37e39a',2.4,[4.5,1.6,-2.2]],sky:'#8f8fd0',ground:'#4a3440',hemi:.8,exp:1.08,amb:'#3a3450',edge:'#7a5a56',haze:['#2c2c5e',13,60],shade:['#0d0a1c',.5],pool:.6,top:.42,low:.35,bloom:.40};
export function build(){const st=stone(['#6d6282','#7a6c80','#5f5778','#837486']),lt=stone(['#8f8088','#7f7387','#9a8a88']),L=[],Z=-11;
  L.push(sky([[.8,'#4f86cf'],[2,'#3f6cbc'],[3.4,'#2b4790'],[4.7,'#1a2a60']]));
  [-1,1].forEach((s,i)=>L.push(ridge(-26,x=>5.2+.3*Math.sin(x*3),'#4f7cc4','#182f6c',{base:'#6aa0e0',x0:s>0?2:-6,x1:s>0?6:-2,n:44,rows:12,foot:.6,depth:.9,rough:1.6,seed:i+3,L:[0,.7,.6]}),place(fall(3.0,15,{seed:i+4}),[s*9.4,-1.2,-15]),place(fall(1.7,15,{seed:i+9}),[s*13.2,-1.2,-14.5]),mist(-13,.95,1.7,'#a9d0ff',.5,{seed:i+2,x0:s>0?2.4:-5.6,x1:s>0?5.6:-2.4})));
  /* back wall with the circle */
  const cy=4.35,cr=2.12;L.push(wall({x0:-7.0,x1:7.0,y0:0,y1:9.6,z:Z,s:[1.0,.46],d:.6,color:st,seed:4,gap:.03,out:.10,holes:(x,y)=>Math.hypot(x,y-cy)<cr+.5||(Math.abs(Math.abs(x)-4.72)<.82&&y>1.2&&y<4.4)}));
  L.push(place(circle(cr,1,{back:'#5a2a0c',glowA:.34}),[0,cy,Z-.12]),place(collar(cr+.10,.52,.7,st,{n:22}),[0,cy,Z+.05]),slab(5.2,2.6,.4,'#4a4060',[0,1.9,Z-.5]),lamp([0,cy,Z+2],'#ffa63a',15,10));
  L.push(slab(14.4,.5,1.1,'#83768a',[0,7.75,Z+.35]),slab(14.4,.28,1.4,'#8f8088',[0,8.12,Z+.4]));
  [-1,1].forEach((s,i)=>{const c=i?['#12c878','#aaffd6']:['#ff5a14','#ffd884'];
    L.push(slab(1.7,3.4,.2,i?'#3d6a62':'#7a4438',[s*4.72,2.8,Z-.5]),arch([s*4.72,1.2,Z+.12],1.62,2.3,.34,.6,'#7f7288',{n:9,pointed:.35,seed:i+2,legN:5}));
    L.push(shards([s*4.62,1.0,Z+1.1],1.22,c[0],c[1],lt,{seed:i+3,li:9}));
    L.push(pillar([s*3.12,0,Z+1.1],7.7,.46,'#83768a',{seed:i+5,drums:8}),place(banner(.98,3.7,'#96213c',{seed:i+2}),[s*3.12,6.35,Z+1.75]));
    L.push(pillar([s*6.5,0,Z+1.2],7.7,.46,'#6d6282',{seed:i+8,drums:8}),wind([s*6.5,0,Z+1.2],.46,1.2,6.5,2,.26,{seed:i+3}));
    L.push(bowl([s*2.28,1.05,Z+1.6],.42,lt,{seed:i+5,h:.8,lit:false,fire:1,...(i?{c:['#1f74ff','#59b4ff','#e2f6ff'],lc:'#3f8dff'}:{})}));
    /* side arches in front of the falls */
    L.push(place(group(arch([0,0,0],3.7,4.3,.62,1.0,'#7f7288',{n:13,seed:i+7,legN:7}),wall({x0:-2.6,x1:2.9,y0:4.6,y1:8.6,z:.2,s:[.9,.44],d:.5,color:st,seed:i+12,gap:.03,holes:(x,y)=>Math.hypot(x,y-4.3)<2.45})),[s*8.6,0,-8.0],[0,-s*.42,0]),slab(6,1.05,1.2,'#5f5778',[s*9.4,.5,-9.0]));
    L.push(place(statue(2.35,'sword',{plinth:lt,ph:.46,seed:i+4,moss:'#6d8a3a'}),[s*4.25,-.15,-3.1],[0,-s*.5,0]));
    L.push(nocast(curtain(s*8-2.6,s*8+2.6,7.4,-6.6,10,.8,3.2,.2,{seed:i+6})),patch(s*6.9,2.2,Z+1.9,.8,1.6,70,.24,{seed:i+2}),nocast(curtain(s*3.7-.6,s*3.7+.6,4.75,1.2,7,.3,1.5,.12,{seed:i+16})));
    L.push(shrub(s*1.9,.55,Z+3.3,.5,{seed:i+1,n:60}),shrub(s*2.7,.2,Z+3.9,.55,{seed:i+3,n:60}),shrub(s*5.0,.2,Z+4.0,.6,{seed:i+5,n:70}),shrub(s*4.6,.2,-1.5,.55,{seed:i+7,n:70}),shrub(s*3.4,.25,.9,.36,{seed:i+17,n:56,s:.13}),fern(s*3.0,2.0,.8,'#3f8f4a',{seed:i+2,y:.1}));});
  [[-1.75,.9,2.4],[-.8,.3,1.0],[.9,.45,1.0],[1.8,1.2,2.6]].forEach(([x,,l],i)=>L.push(nocast(curtain(x*2.3-.9,x*2.3+.9,7.7,Z+1.1,6,.5,l,.2,{seed:i+40}))));
  /* ledge and stairs */
  L.push(wall({x0:-7.6,x1:7.6,y0:0,y1:1.0,z:Z+3.0,s:[.95,.34],d:3,color:st,seed:9,gap:.03,holes:x=>Math.abs(x)<1.75}),slab(15.4,.12,3.1,'#83768a',[0,1.03,Z+1.5]),stairs([0,.02,Z+4.5],3.4,5,.2,.34,lt,{seed:3}));
  L.push(floor({x0:-8.6,x1:8.6,z0:-5.4,z1:-8.4,s:[1.0,.75],color:lt,seed:15,h:.6,moss:'#5b8a35',mossN:.2}));
  /* the pool lies behind and beside him; ragged paving in front */
  L.push(water({y:-.24,tint:'#0b2145',refl:.88,rough:.011,streak:3.2,seed:3,z1:-6}));
  L.push(floor({x0:-6.5,x1:6.5,z0:5.2,z1:-1.9,s:[.86,.6],color:stone(['#8a7a82','#786b80','#97867f','#82748a']),seed:12,inside:(x,z,w,d)=>Math.hypot(x,z*.95)<1.75||z>1.5+Math.max(0,Math.abs(x)-1.2)*.75+.3*Math.sin(x*2.7+1),moss:'#5b8a35',mossN:.28}));
  L.push(blocks([[-3.9,-.35,-.6,1.1,.75],[-5.2,-.3,-1.6,1.3,1.1],[4.0,-.35,-.8,1.1,.7],[5.3,-.3,-1.4,1.3,1.2],[-3.15,-.35,.1,.8,.5],[3.3,-.35,.25,.8,.46],[-2.75,-.36,-3.7,.8,.42],[2.9,-.36,-4.1,.9,.42],[-4.3,-.1,.9,1.0,.75],[4.5,-.1,.8,1.1,.8]],lt,{seed:5}));
  [[-2.0,'#ff6a1e'],[-1.02,'#ff8a1e'],[1.02,'#4f9aff'],[2.0,'#1fe08c']].forEach(([x,c],i)=>L.push(shine(x,i%3?.16:.5,2.6,-5.4,-.24,c,{seed:i+3,a:i%3?.8:1})));L.push(shine(0,.95,0,-5.4,-.24,'#ffa026',{seed:9,a:1}),shine(-3.9,.8,2.6,-5.4,-.24,'#6fb0ff',{seed:12,a:.4}),shine(3.9,.8,2.6,-5.4,-.24,'#6fb0ff',{seed:13,a:.4}));
  [[-2.2,-1.5,.26],[-2.5,.4,.2],[2.35,-.7,.28],[1.9,-2.7,.3],[-1.6,-3.4,.3],[2.3,.75,.16],[-3.2,-2.7,.3]].forEach(([x,z,r],i)=>L.push(lily(x,z,r,-.235,{seed:i+1,c:'#4f8a3a',flowerC:i===2?'#bff5df':null})));
  L.push(spot(0,-5.6,2.6,1.6,'#ffa12f',.4,.03),spot(-4.6,-6,2,1.4,'#ff5a1c',.3,.04),spot(4.6,-6,2,1.4,'#1fdc8a',.3,.04),spot(-1.7,.2,1.6,1.6,'#ff8a3a',.10,.03),spot(1.8,.2,1.6,1.6,'#2fd996',.10,.035),mist(-6.6,.8,1.35,'#8a7cd0',.22,{seed:3}));
  return temple(L,{tone:'#b4a8d0'});}
export const near=()=>motes(16,{color:['#ffc46a','#ffa03a','#8affc8'],size:.015,dir:[.02,.09,0],seed:6});
