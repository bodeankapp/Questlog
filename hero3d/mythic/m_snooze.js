/* Dawnbreaker, Blade of the First Alarm: the alarm clock it killed is the hilt (cracked face, twin bells, one of them burst) and where the hammer struck, the sun comes up */
import {THREE,geo,loft,gem,mesh,group,place,box,tint,float,dart,shell,bar,blade,shine,line,haze,grip,wield,fx} from './_forge.js';
const NIGHT='#4a3a78',ROSE='#e8557a',CORAL='#ff7d4d',AMBER='#ffb545',PALE='#fff0b0',COPPER='#c9704e',DEEP='#7a3346';
export function build(o){const S=[],L=[],Y=.36,M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  /* first light: opens like a beam, night at the foot, day at the point */
  const sky=[[.48,'#a63c86'],[.75,ROSE],[1.05,CORAL],[1.40,AMBER],[1.85,PALE]],B=blade([[0,-.075,.075],[.10,-.12,.12],[.40,-.150,.150],[.68,-.190,.190],[.76,-.180,.180],[1,0,0]],{edge:'#fff',blade:'#fff'},{y:.50,len:1.44,t:.052,mid:.50,seed:4});
  S.push(tint(B[0],[[.48,'#7a3a86'],[.9,'#f0846a'],[1.3,'#ffd08a'],[1.8,'#fff6da']]));{const g=B[1].geometry.clone();S.push(tint(shine(g,'#fff'),sky,{keep:.55}));}
  S.push(tint(mesh(line([[0,.56,.3],[0,.95],[0,1.35,1.3],[0,1.80,.05]],.020,.058),'#fff',{kind:'glow'}),[[.5,'#ffc2a8'],[1.2,'#fff7dc']]));
  /* the clock: rim, sunrise dial, hour marks, hands that stopped at the first alarm */
  const flat=(g,c,k={})=>M(g,c,{at:[0,Y,0],rot:[Math.PI/2,0,0],...k});
  S.push(flat(loft([{y:-.085,rx:.185,rz:.185},{y:-.05,rx:.225,rz:.225},{y:.05,rx:.225,rz:.225},{y:.085,rx:.185,rz:.185}],{n:12}),COPPER));
  [1,-1].forEach(s=>{const v=[],w=[];for(let i=0;i<12;i++){const a=i/12*6.2832,b=(i+1)/12*6.2832,R=.168;v.push(0,0,.092*s,Math.cos(a)*R,Math.sin(a)*R,.090*s,Math.cos(b)*R,Math.sin(b)*R,.090*s);if(i%3===0){const c=Math.cos(a),d=Math.sin(a),n=.013;w.push(c*.115-d*n,d*.115+c*n,.096*s,c*.115+d*n,d*.115-c*n,.096*s,c*.155,d*.155,.096*s);}}
    S.push(place(tint(shine(geo(v),'#fff'),[[-.15,'#c63d74'],[-.02,'#ff8a4a'],[.15,'#ffe28a']],{keep:.35}),[0,Y,0]),mesh(geo(w),'#43204a',{at:[0,Y,0],jit:.05,grad:0}));});
  S.push(place(mesh(line([[0,0],[0,.125]],.013,.100),'#43204a',{jit:0,grad:0}),[0,Y,0],[0,0,Math.PI*1.17]),place(mesh(line([[0,-.02],[0,.150]],.009,.103),'#43204a',{jit:0,grad:0}),[0,Y,0]));
  S.push(mesh(line([[-.02,Y+.19],[.03,Y+.12],[.015,Y+.05],[.075,Y-.01],[.06,Y-.07,.2]],.009,.106),'#fffbe6',{kind:'glow'}));
  /* feet of the clock, and the horns of the guard */
  [1,-1].forEach(s=>S.push(M(bar([[s*.13,Y-.15],[s*.19,Y-.24],[s*.27,Y-.27]],[.032,.028,.012],[.035,.03,.012]),DEEP),M(bar([[s*.19,Y],[s*.31,Y-.02],[s*.42,Y+.07],[s*.47,Y+.21]],[.05,.045,.032,.004],[.05,.042,.03,.004]),COPPER)));
  /* twin bells: a whole one, and one that rang itself to pieces */
  const prof=[[.165,0],[.150,.045],[.125,.115],[.060,.165],[.022,.175]],bell=(s,k)=>place(group(M(shell(prof,k),'#d98a5c',{jit:.2}),M(shell([[.176,-.012],[.166,.022]],{...k,bite:null}),'#ffcf9a'),mesh(loft([{y:.02,rx:.10,rz:.10},{y:.03,rx:.10,rz:.10}],{n:7}),AMBER,{kind:'glow'}),M(gem(.036,1.2),'#ffcf9a',{at:[0,.20,0]})),[s*.215,Y+.165,0],[0,0,-s*.72]);
  S.push(bell(1,{n:9}),bell(-1,{n:6,a0:2.2,a1:6.0}));
  L.push(float([-.34,Y+.33,.02],{bob:[.3,.022,0]},...[[-.03,.05,.10,.5],[.06,.13,.04,1.4],[-.14,.02,-.02,2.3]].map(([x,y,z,r],i)=>mesh(loft([{y:-.045,rx:.045,rz:.012},{y:.05,rx:.022,rz:.01}],{n:3}),i%2?'#ffcf9a':'#d98a5c',{kind:'metal',at:[x,y,z],rot:[.4*i,r,r]}))));
  /* rays of the rising sun around the blade: they breathe */
  const rays=[];[1,-1].forEach(s=>[[.16,.86,.032,.30],[.36,.66,.030,.27],[1.92,.30,.024,.22]].forEach(([a,l,w,r],i)=>rays.push(place(tint(shine(dart(w,l,{k:.35}),'#fff'),[[0,ROSE],[l*.45,AMBER],[l,PALE]],{keep:.5}),[Math.sin(a)*r*s,Math.cos(a)*r,0],[0,0,-a*s]))));
  const sun=float([0,Y,0],{},...rays);L.push(sun);
  S.push(haze(.30,CORAL,.34,{at:[0,Y+.10,0],scale:[1,1,.4]}));
  S.push(...grip(-.30,.10,.058,{wrap:'#3b3263',trim:COPPER},{turns:5}),M(loft([{y:-.35,rx:.05,rz:.05},{y:-.30,rx:.06,rz:.06}],{n:6}),COPPER),M(loft([{y:-.50,rx:.03,rz:.03},{y:-.46,rx:.075,rz:.075},{y:-.40,rx:.078,rz:.078},{y:-.35,rx:.035,rz:.035}],{n:7}),'#ffcf9a'));
  const f=fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:15,at:[0,1.15,0],size:[.36,1.3,.14],speed:.75,scale:.85,seed:3}),g=fx('sunray',{color:'#ffd98a',color2:'#ff8a5c',n:6,at:[0,Y+.06,0],scale:.62,alpha:.42,seed:5});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:{at:[-.70,1.62,.52],el:[-1.0,1.3,-.7],dir:[-.30,.95,-.04],face:[-.18,0,1]},ticks:[f.tick,g.tick,t=>{const k=Math.sin(t*1.5);sun.children[0].scale.set(1+k*.02,1+k*.055,1);}]});}
