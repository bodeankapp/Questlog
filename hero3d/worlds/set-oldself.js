/* The Edge of Everything (set Becoming, from Void Rift and Starfall): above the clouds, where the sky turns into space. Blades of crystal in gold, violet, blue and green stand in a great open fan around the hero, a new star rises, and the ground is a mirror. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,stars,halo,mist,cloud,ridge,water,noise,mix,smooth,free0,at,k,spot,lamp,motes,live,pebbles,tube,plate,poly,box} from './_kit.js';
import {shard,meteor} from './_D.js';import {rays,TAU} from './_S.js';
const N=noise(13),GO=['#f0b848','#ffd878'],VI=['#8a4cf0','#c08aff'],BL=['#3f8cff','#9fd0ff'],GR=['#2fc88a','#9affc8'],COLS=[GO,VI,BL,GR];
import {trace} from './_trace.js';
export const look={key:['#d8e8ff',3.4,[-.8,4.6,-5.2]],fill:['#b8c4f8',2.2,[3,2.8,5]],rim:['#8ac4ff',4.4,[-3.6,3.2,-4.2]],rim2:['#d8a8ff',4.0,[3.8,3,-4.2]],sky:'#7c8cd8',ground:'#2c2c5c',hemi:.95,exp:1.1,amb:'#262a54',edge:'#5a6ad0',shade:['#02030f',.55],pool:.62,reflect:.34,haze:['#2c3c80',12,60],top:.36,low:.42,bloom:.95};
export function near(){return live([],motes(9,{color:['#ffd878','#ffe8b0'],size:.013,box:[2.6,3.4,1.5],dir:[0,.12,0],wob:.14,seed:4,flick:1,shape:2}),motes(16,{color:['#c08aff','#9fd0ff','#9affc8','#ffffff'],size:.013,box:[2.6,3.4,1.5],dir:[0,.14,0],wob:.14,seed:7,flick:1,shape:2}));}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(6),q=rng(11);
  add(sky([[1.2,'#5f9cf0'],[1.95,'#4a78e0'],[2.3,'#3450b4'],[2.9,'#1c2a74'],[3.7,'#0d1240'],[4.8,'#050618']],{jit:.02,side:[['#cfe8ff',.75,0,1.95,1.9,.45],['#4a5cd0',.6,0,2.5,1.8,1.3]]}));
  /* the milky way: a river of light rising from behind him */
  for(let i=0;i<30;i++){const u=r(),x=-2.9+5.9*u+(r()-.5)*.5,y=2.35+2.0*u+(r()-.5)*.55;add(halo(x,y,-117+i*.02,.45+.55*r(),.28+.3*r(),['#6a5ce8','#4a8cf0','#b07cf0','#4fc8c0'][i%4],.10+.10*r()));}
  add(stars(330,{y0:2.15,color:'#e0e8ff',size:.0095}));for(let i=0;i<220;i++){const u=r(),x=-2.9+5.9*u+(r()+r()-1)*.55,y=2.35+2.0*u+(r()+r()-1)*.5;add(glow(gem(.007*k(-110)*(.5+r()),1.2),['#ffffff','#d8c8ff','#c8f0ff','#ffe8c0'][i%4],{at:at(x,y,-110)}));}
  [[2.2,3.55,2.95,3.95,.030],[-2.65,3.35,-3.3,3.62,.024]].forEach(([a,b,c,d,w])=>add(meteor(a,b,c,d,w,'#dceaff',.8)));
  /* a star rises over the clouds, straight behind him */
  add(halo(0,2.0,-104,3.8,.34,'#bfe0ff',.8),halo(0,2.05,-103,1.7,1.4,'#8fb8ff',.5),halo(0,2.0,-102,.7,.6,'#ffffff',.6),rays(0,2.05,-101,16,.1,2.3,'#cfe4ff',.20,{seed:3,w:.4,a0:.1,a1:Math.PI-.1}));
  add(ridge(-99,x=>1.97-.018*x*x,'#a8d0ff','#6a9cf0',{base:'#7fb0ff',foot:1.6,n:60,rows:4,L:[0,.8,.3],seed:2,jag:.2}));
  for(const [x,y,z,w,h,s] of [[-2.6,1.90,-80,2.8,.30,1],[0,1.84,-78,2.8,.22,2],[2.6,1.90,-80,2.8,.30,3],[-3.6,1.86,-60,2.4,.44,4],[3.6,1.86,-60,2.4,.44,5],[-1.4,1.70,-56,2.8,.24,6],[1.5,1.70,-54,2.8,.24,7],[-2.8,1.58,-38,2.8,.32,8],[.2,1.52,-36,3.0,.24,9],[3.0,1.58,-38,2.8,.32,10]])add(cloud(x,y,z,w,h,'#d8ecff',s>5?'#4a5cb8':'#6484dc',{n:13,seed:s,L:[-x*.3,.7,.1],flatten:.6}));
  add(mist(-32,1.25,1.62,'#8fb4ff',.6,{seed:5}));
  /* mirror ground */
  add(water({y:-.012,z0:6,z1:-32,tint:'#141a48',refl:.80,rough:.008,seed:4,streak:1.6,glint:'#c8d8ff'}));
  /* round step of dark glass with four coloured inlays */
  const arcP=(a,b,R0,R1)=>{const m=8,P=[];for(let j=0;j<=m;j++){const t=a+(b-a)*j/m;P.push([Math.cos(t)*R1,Math.sin(t)*R1]);}for(let j=m;j>=0;j--){const t=a+(b-a)*j/m;P.push([Math.cos(t)*R0,Math.sin(t)*R0]);}return P;},lay=(P,c,y,kind=glow)=>add(kind(poly(P),c,{at:[0,y,0],rot:[-Math.PI/2,0,0]}));
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const a=(i+j/3)/4*TAU+.03,b=(i+(j+1)/3)/4*TAU-.03;lay(arcP(a,b,1.72,1.745),COLS[i][0],.004);if(j===1)lay(arcP(a+.1,b-.1,1.82,1.90),COLS[i][1],.004);}
  for(let i=0;i<8;i++){const a=(i+.5)/8*TAU,c=COLS[Math.floor(i/2)];lay([[1.98,0],[2.12,.06],[2.32,0],[2.12,-.06]].map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]),c[1],.004);}
  /* the open fan of blades: mirrored places, own colours, floating; free air (radius 1.55) around his own ring of light */
  const CY=2.05,blade=(a,R,l,w,c,z,s)=>{const x=Math.cos(a)*R*1.02,y=CY+Math.sin(a)*R,K=k(z),m=shard(at(x,y,z),[Math.cos(a),Math.sin(a),0],l*K,w*K,c[0],{seed:s,tip:c[1],n:5});m.userData.cast=false;add(m);const e=[Math.cos(a),Math.sin(a)],p=at(x,y,z),L=l*K;add(glow(tube([[p[0]+e[0]*L*.10,p[1]+e[1]*L*.10,p[2]+w*K*.95,.0],[p[0]+e[0]*L*.40,p[1]+e[1]*L*.40,p[2]+w*K*.95,.018*K],[p[0]+e[0]*L*.82,p[1]+e[1]*L*.82,p[2]+w*K*.6,0]],{n:4}),c[1]));};
  const F=[[.10,1.85,1.15,.15,2],[.27,1.72,1.45,.17,1],[.52,1.70,1.15,.15,0],[.76,1.72,1.35,.16,3],[1.00,1.76,.95,.13,2]];F.forEach(([a,R,l,w,c],i)=>{blade(a,R,l,w,COLS[c],-7,i+3);blade(Math.PI-a,R,l,w,COLS[(c+2)%4],-7,i+13);});
  for(let i=0;i<34;i++){const a=-.15+(Math.PI+.3)*q(),R=2.7+1.5*q(),z=-10-14*q();blade(a,R,.16+.30*q()*q()*2,.035+.04*q(),COLS[i%4],z,i+30);}
  /* blades that grow out of the mirror left and right */
  [[-2.5,-1.6,1.5,.22,-.35,1],[-3.1,-1.9,2.3,.28,-.20,2],[-3.7,-1.2,1.5,.24,-.42,3],[2.5,-1.6,1.4,.22,.35,3],[3.1,-1.9,2.3,.28,.20,0],[2.15,-2.2,.8,.15,.5,1],[3.7,-1.2,1.6,.24,.42,2],[-2.75,.6,.55,.11,-.6,3],[2.8,.7,.5,.11,.6,1]].forEach(([x,z,l,w,t,c],i)=>{add(shard([x,-.05,z],[t,1,.12],l,w,COLS[c][0],{seed:i+5,tip:COLS[c][1]}),halo(x*8/(8-z),1.95+(l*.4-1.95)*8/(8-z),z+.6,.45,.5,COLS[c][0],.20),spot(x,z+.5,.8,.5,COLS[c][0],.34,.01));});
  add(lamp([-2.6,1.6,-3.6],'#8ab4ff',14,7),lamp([2.6,1.6,-3.6],'#c09aff',14,7),lamp([0,4.5,-3.5],'#c8dcff',16,8));add(spot(0,-3.0,2.0,1.8,'#a8ccff',.24,.01));
  for(let i=0;i<70;i++){const c=COLS[i%4];add(glow(gem(.010+.016*r(),2),c[1],{at:at(-3.4+6.8*r(),.5+3.6*r(),-1-6*r())}));}
  /* the trace of the set: its weapon waits here */
  add(trace('oldself','sword',{at:[-2.05,.02,-.85],down:true,sink:.16,scale:.90,rot:[0,.25,.06]}),halo(-1.85,1.0,-1.5,.6,1.0,'#9fd0ff',.30),spot(-2.05,-.7,.7,.45,'#9fd0ff',.5,.01),lamp([-1.8,1.4,.2],'#e0ecff',6,3));
  return {root:g};}
