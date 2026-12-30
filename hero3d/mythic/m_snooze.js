/* Dawnbreaker: a blade of first light. A firestone is the heart of the hilt, the guard is a pair of short wings */
import {THREE,geo,loft,gem,mesh,group,place,box,tint,float,dart,shell,bar,blade,shine,line,grip,wield,fx} from './_forge.js';
const NIGHT='#4a3a78',ROSE='#e8557a',CORAL='#ff7d4d',AMBER='#ffb545',PALE='#fff0b0',COPPER='#c9704e',DEEP='#7a3346';
export function build(o){const S=[],L=[],Y=.36,M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  /* first light: opens like a beam, night at the foot, day at the point */
  const sky=[[.48,'#a63c86'],[.75,ROSE],[1.05,CORAL],[1.40,AMBER],[1.85,PALE]],B=blade([[0,-.075,.075],[.10,-.12,.12],[.40,-.150,.150],[.68,-.190,.190],[.76,-.180,.180],[1,0,0]],{edge:'#fff',blade:'#fff'},{y:.50,len:1.44,t:.052,mid:.50,seed:4});
  S.push(tint(B[0],[[.48,'#7a3a86'],[.9,'#f0846a'],[1.3,'#ffd08a'],[1.8,'#fff6da']]));{const g=B[1].geometry.clone();S.push(tint(shine(g,'#fff'),sky,{keep:.55}));}
  S.push(tint(mesh(line([[0,.56,.3],[0,.95],[0,1.35,1.3],[0,1.80,.05]],.020,.058),'#fff',{kind:'glow'}),[[.5,'#ffc2a8'],[1.2,'#fff7dc']]));
  /* the heart of the hilt: one cut firestone */
  const face=g=>[1,-1].map(s=>g(s));
  S.push(...face(s=>mesh(gem(.085,1),'#ffb23a',{kind:'glow',jit:.24,at:[0,Y,.040*s],scale:[.85,1.3,.6]})),...face(s=>mesh(gem(.034,1),'#fff6d0',{kind:'glow',at:[0,Y+.045,.088*s],scale:[.8,1.2,.4]})));
  /* the guard: two short wings, close to the blade */
  [1,-1].forEach(s=>[[.27,.20,.040],[.21,.29,.032],[.145,.35,.024]].forEach(([x,y,w],i)=>S.push(M(bar([[s*.05,Y-.05+.035*i],[s*(x*.78),Y-.04+y*.22+.03*i],[s*x,Y+y]],[w,w*.95,.004],[.050-.008*i,.042-.007*i,.004]),[COPPER,'#d98a5c','#ffcf9a'][i]))));
  /* rays of the rising sun around the blade: they breathe */
  const rays=[];[1,-1].forEach(s=>[[.15,.62,.026,.30],[.34,.40,.022,.32]].forEach(([a,l,w,r],i)=>rays.push(place(tint(shine(dart(w,l,{k:.35}),'#fff'),[[0,ROSE],[l*.45,AMBER],[l,PALE]],{keep:.5}),[Math.sin(a)*r*s,Math.cos(a)*r,0],[0,0,-a*s]))));
  const sun=float([0,Y,0],{},...rays);L.push(sun);
  S.push(...grip(-.30,.10,.058,{wrap:'#3b3263',trim:COPPER},{turns:4}),M(loft([{y:-.35,rx:.05,rz:.05},{y:-.30,rx:.06,rz:.06}],{n:6}),COPPER),M(loft([{y:-.50,rx:.03,rz:.03},{y:-.46,rx:.075,rz:.075},{y:-.40,rx:.078,rz:.078},{y:-.35,rx:.035,rz:.035}],{n:7}),'#ffcf9a'));
  const f=fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:15,at:[0,1.15,0],size:[.36,1.3,.14],speed:.75,scale:.85,seed:3}),g=fx('sunray',{color:'#ffd98a',color2:'#ff8a5c',n:6,at:[0,Y+.06,0],scale:.62,alpha:.42,seed:5});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:{at:[-.70,1.62,.52],el:[-1.0,1.3,-.7],dir:[-.30,.95,-.04],face:[-.18,0,1]},ticks:[f.tick,g.tick,t=>{const k=Math.sin(t*1.5);sun.children[0].scale.set(1+k*.02,1+k*.055,1);}]});}
