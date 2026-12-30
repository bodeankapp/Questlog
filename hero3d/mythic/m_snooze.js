/* Dawnbreaker: a great blade of first light that comes up out of a whole sun. The sun turns in the hilt, the guard is a pair of wings */
import {THREE,geo,loft,gem,mesh,group,place,box,tint,float,dart,shell,bar,blade,shine,line,grip,wield,fx} from './_forge.js';
const NIGHT='#4a3a78',ROSE='#e8557a',CORAL='#ff7d4d',AMBER='#ffb545',PALE='#fff0b0',COPPER='#c9704e',DEEP='#7a3346';
export function build(o){const S=[],L=[],Y=.36,M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  /* first light: opens like a beam, night at the foot, day at the point */
  const sky=[[.48,'#a63c86'],[.75,ROSE],[1.05,CORAL],[1.40,AMBER],[1.85,PALE]],B=blade([[0,-.12,.12],[.10,-.18,.18],[.40,-.190,.190],[.62,-.265,.265],[.72,-.255,.255],[1,0,0]],{edge:'#fff',blade:'#fff'},{y:.56,len:1.42,t:.066,mid:.50,seed:4});
  S.push(tint(B[0],[[.48,'#7a3a86'],[.9,'#f0846a'],[1.3,'#ffd08a'],[1.8,'#fff6da']]));{const g=B[1].geometry.clone();S.push(tint(shine(g,'#fff'),sky,{keep:.55}));}
  S.push(tint(mesh(line([[0,.60,.3],[0,.95],[0,1.35,1.4],[0,1.84,.05]],.034,.074),'#fff',{kind:'glow'}),[[.5,'#ffc2a8'],[1.2,'#fff7dc']]));
  /* the heart of the hilt: one cut firestone */
  const face=g=>[1,-1].map(s=>g(s));
  S.push(...face(s=>mesh(gem(.085,1),'#ffb23a',{kind:'glow',jit:.24,at:[0,Y,.040*s],scale:[.85,1.3,.6]})),...face(s=>mesh(gem(.034,1),'#fff6d0',{kind:'glow',at:[0,Y+.045,.088*s],scale:[.8,1.2,.4]})));
  /* the sun in the hilt: a disc of light in a copper ring, a corona that turns round it */
  const disc=(r,c,z)=>face(q=>mesh(loft([{y:-.006,rx:r,rz:r},{y:.006,rx:r*.92,rz:r*.92}],{n:14}).rotateX(q*Math.PI/2),c,{kind:'glow',jit:.05,grad:0,at:[0,Y,z*q]}));
  S.push(M(loft([{y:-.045,rx:.215,rz:.215},{y:-.02,rx:.250,rz:.250},{y:.02,rx:.250,rz:.250},{y:.045,rx:.215,rz:.215}],{n:14}).rotateX(Math.PI/2),COPPER,{at:[0,Y,0]}),...disc(.205,ROSE,.048),...disc(.165,'#ff9a3a',.058),...disc(.120,'#ffd66a',.068));
  /* the guard: two wings, wide open */
  [1,-1].forEach(s=>[[.62,.30,.060],[.54,.44,.054],[.42,.56,.046],[.30,.64,.036]].forEach(([x,y,w],i)=>{const P=[[s*.16,Y-.10+.045*i],[s*(x*.72),Y-.10+y*.30+.02*i],[s*x,Y-.06+y]];S.push(M(bar(P,[w,w*.95,.004],[.050-.007*i,.042-.006*i,.004]),[COPPER,'#d98a5c','#ffb27a','#ffcf9a'][i]),tint(shine(bar([[P[1][0]*.92,P[1][1]-.02],[s*x*.90,Y-.06+y*.66],[s*x*1.005,Y-.05+y*1.03]],[.012,.022,.002],[.056,.050,.004]),'#fff'),[[Y,ROSE],[Y+.25,AMBER],[Y+.55,PALE]],{keep:.4}));}));
  /* rays of the sun, long and short: they turn slowly behind the blade */
  const rays=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,l=i%2?.13:.24;rays.push(place(tint(shine(dart(.034,l,{k:.25}),'#fff'),[[0,ROSE],[l*.45,AMBER],[l,PALE]],{keep:.5}),[Math.sin(a)*.24,Math.cos(a)*.24,-.0],[0,0,-a]));}
  const sun=float([0,Y,0],{spin:.35},...rays);L.push(sun);
  S.push(...grip(-.30,.10,.058,{wrap:'#3b3263',trim:COPPER},{turns:4}),M(loft([{y:-.35,rx:.05,rz:.05},{y:-.30,rx:.06,rz:.06}],{n:6}),COPPER),M(loft([{y:-.50,rx:.03,rz:.03},{y:-.46,rx:.075,rz:.075},{y:-.40,rx:.078,rz:.078},{y:-.35,rx:.035,rz:.035}],{n:7}),'#ffcf9a'));
  const f=fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:15,at:[0,1.15,0],size:[.36,1.3,.14],speed:.75,scale:.85,seed:3}),g=fx('sunray',{color:'#ffd98a',color2:'#ff8a5c',n:6,at:[0,Y+.06,0],scale:.85,alpha:.42,seed:5});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:{at:[-.70,1.62,.52],el:[-1.0,1.3,-.7],dir:[-.30,.95,-.04],face:[-.18,0,1]},ticks:[f.tick,g.tick,t=>{const k=1+.03*Math.sin(t*1.5);sun.children[0].scale.set(k,k,1);}]});}
