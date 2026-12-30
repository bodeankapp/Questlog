/* The Sleeping Volcano (set Long Rest, from Lava Peaks and Rust Horizon): cooled down, overgrown, fast asleep behind the hero with two closed eyes. Mossy basalt columns, a meadow of small flowers, pale lime morning light. */
import * as K from './_kit.js';import * as O from './_o.js';import {rays,bird} from './_S.js';import {smoke} from './_D.js';
const {at,k,mix,noise,smooth,W,glow,THREE,loft}=K;
import {trace,stand} from './_trace.js';
export const look={key:['#fff2b8',3.6,[1.5,4.8,-4.8]],fill:['#cfe0d0',2.05,[-3,3,5]],rim:['#f0ff9a',4.0,[3.6,3.2,-4.2]],rim2:['#c4ff7a',3.4,[-3.8,3,-4.2]],sky:'#c0d8b0',ground:'#4a5a34',hemi:.95,exp:1.08,shade:['#0c140a',.55],pool:.62,amb:'#3c4a3c',edge:'#7c9a54',haze:['#a8bc84',13,72],reach:13,bloom:.75,top:.44,low:.42};
export const near=()=>K.live([...O.grass(8,'#5c7c38','#d8f08a',{h:.14}),...K.pebbles(8,['#3c3c40','#54545a'],{seed:4,s:.036}),K.flower(-.98,.72,.15,'#fff4d8',{seed:2,s:.045,kind:'matte'}),K.flower(1.16,.55,.13,'#ffb0c0',{seed:5,s:.042,kind:'matte'}),K.flower(-.62,1.10,.11,'#c8a8f0',{seed:7,s:.04,kind:'matte'})],K.motes(16,{color:['#e8ffa0','#fff4c0','#c8f070'],size:.014,box:[2.6,3.2,1.5],dir:[.04,.06,0],wob:.24,flick:1.1,seed:4}));
export function build(hv){const g=O.G(),N=noise(12),r=K.rng(6),add=(...a)=>a.forEach(x=>g.add(x));
  add(K.sky([[1.2,'#fff0b4'],[1.9,'#f0eca0'],[2.7,'#b8d494'],[3.5,'#5c9c88'],[4.8,'#1f4a54']],{side:[['#fffbd0',.8,0,2.7,1.9,1.3]]}));
  add(rays(0,3.0,-112,18,.8,4.2,'#fff8c0',.22,{seed:4,w:.6,a0:.05,a1:Math.PI-.05}));
  add(O.streaks([[-2.9,3.3,2.3,.14,.03],[2.9,3.45,2.3,.14,.03],[-3.2,2.7,1.8,.10],[3.3,2.85,1.8,.10]],'#fdf8d0','#8cba94',{seed:6}));
  add(K.ridge(-100,O.peaks([[-3.7,2.6,.8],[-2.8,2.35,.6],[2.7,2.4,.6],[3.7,2.7,.8]],1.6,{seed:3,p:.95}),'#b8d49c','#84ac8c',{base:'#e4eeb0',foot:1.4,n:120,L:[0,.5,.4]}),K.mist(-94,1.6,2.1,'#f4f4c0',.7,{seed:2}));
  /* the volcano */
  const top=x=>{const d=Math.abs(x);return d<.62?3.22+.06*Math.sin(x*17)-.07*smooth(.5,0,d):3.22-1.75*Math.pow(smooth(.58,3.9,d),.95)+.03*Math.sin(x*13);};
  {const m=K.ridge(-78,x=>top(x),'#a4b878','#56705c',{base:'#c8d894',L:[.1,.7,.35],seed:6,foot:1.25,n:130,rows:14,jag:.6,baseTo:.45,x0:-3.6,x1:3.6,depth:.9});
    /* moss runs down where the lava once ran */const p=m.geometry.attributes.position,c=m.geometry.attributes.color,q=K.rng(3),S=k(-78);for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3/S,y=1.95+((p.getY(i)+p.getY(i+1)+p.getY(i+2))/3-1.95)/S,f=N(x*3.2+2,y*.8),a=f>.08?mix('#7cae4c','#a8cc5c',q()):y>3.02&&q()<.7?mix('#6c6a5c','#8c8468',q()):null;if(a)for(let j=0;j<3;j++){const h=.55;c.setXYZ(i+j,c.getX(i+j)*(1-h)+a.r*h,c.getY(i+j)*(1-h)+a.g*h,c.getZ(i+j)*(1-h)+a.b*h);}}add(m);}
  /* closed eyes, brows and a content little mouth, in dark cracks */
  {const z=-62,S=k(z),arc=(cx,cy,w,h,t,c,e=0)=>{const P=[];for(let i=0;i<=10;i++){const u=i/10*2-1;P.push([...at(cx+u*w,cy-h*(1-u*u)+e*u,z),t*S*(1.15-.8*u*u)]);}add(K.flat(K.tube(P,{n:5}),c,c,{jit:.04}));};
    [-1,1].forEach(s=>{arc(1.08*s,2.60,.27,.13,.036,'#3a4a3c');for(let i=-1;i<2;i++){const x=1.08*s+i*.13,y=2.49+(i?.03:0);add(K.flat(K.tube([[...at(x,y,z),.018*S],[...at(x+i*.05,y-.10,z),.003*S]],{n:4}),'#3a4a3c','#3a4a3c'));}arc(1.08*s,2.86,.28,-.05,.040,'#6c8450',.05*s);add(K.halo(1.08*s,2.34,z+1,.34,.16,'#ffb090',.35,{add:false}));});}
  /* sleepy puffs from the crater */
  add(K.halo(0,3.26,-76,.8,.34,'#e8ff90',.55));add(smoke([[.12,3.42,.10],[.42,3.60,.14],[.85,3.76,.19],[1.42,3.88,.24]],-84,'#fffbe0','#b4d0a4',{L:[-.2,.8,.4],base:'#dcecb8',seed:4}));
  add(K.mist(-60,1.40,1.95,'#eef4b4',.85,{seed:6}));
  add(K.ridge(-44,x=>1.52+.12*N(x*1.3,3)+.55*smooth(1.7,4,Math.abs(x)),'#94b464','#4c6c50',{base:'#d8e49c',L:[0,.8,.3],seed:9,foot:1.0,n:110,rows:7}));for(let i=0;i<46;i++){const x=(i%2?1:-1)*(1.5+3.6*r()),z=-41+3*r(),y=1.46+.55*smooth(1.7,4,Math.abs(x)),h=(.16+.2*r())*k(z),p=at(x,y,z);add(K.pine(p[0],p[2],h,'#4c7450',{y:p[1],seed:i,flatTo:['#355a48',[0,.7,.3],'#8cac70']}));}
  add(K.mist(-32,1.15,1.6,'#e0eca4',.75,{seed:8}));
  /* basalt columns, moss and flowers on their heads */
  const col=(cx,cz,n,H0,s,seed)=>{const q=K.rng(seed);for(let i=0;i<n;i++){const a=q()*6.28,d=Math.sqrt(q()),x=cx+Math.round(Math.cos(a)*d*3)*s*1.72,z=cz+Math.round(Math.sin(a)*d*2)*s*1.5,l=H0*(1-.62*d)*(.7+.5*q()),m=W(loft([{y:-.4,rx:s,rz:s},{y:l-.05,rx:s*.98,rz:s*.98},{y:l,rx:s*.86,rz:s*.86}],{n:6}),mix('#54565c','#34363e',q()),{at:[x,0,z],seed:seed+i,jit:.10,grad:.3,rot:[(q()-.5)*.05,0,(q()-.5)*.06]});add(m);if(q()<.75){add(W(loft([{y:0,rx:s*.98,rz:s*.98},{y:s*.22,rx:s*.80,rz:s*.80},{y:s*.30,rx:s*.3,rz:s*.3}],{n:7,jag:.12,seed:i}),mix('#6c9440','#a0c050',q()),{at:[x,l-.02,z],seed:i,jit:.14}));if(q()<.45)add(K.flower(x,z,.14,q()<.5?'#fff4d8':'#ffb0c0',{seed:i,s:.06,y:l+s*.2}));if(q()<.3)add(K.vine(x+s*.4,l,z+s*.75,l*.5,'#6c9440',{seed:i,light:'#b8d860',s:.07,sway:.05}));}}};
  col(-4.35,-3.0,34,3.3,.27,4);col(4.1,-3.2,34,3.2,.27,8);col(-3.1,-6.4,12,1.0,.24,6);col(2.4,-5.6,16,1.6,.24,12);col(3.7,.2,12,.8,.2,15);col(-3.8,.3,12,.8,.2,16);
  /* meadow over cooled plates */
  const H=(x,z)=>K.free0(x,z,1.8,4)*(.16*N(x*.6,z*.6)+.34*smooth(2.4,6,Math.abs(x)));
  add(K.terrain({h:H,z1:-46,seed:3,color:(x,z,y,s,q)=>{const n=N(x*.8+3,z*.8);return n>.2?mix('#74904a','#94a852',q):n<-.3?mix('#4c5444','#5c6450',q):mix('#587838','#749444',q);}}));
  add(K.plates({x0:-3.2,x1:3.2,z0:5,z1:-7,s:.50,gap:.05,seed:4,h:.12,edge:.05,inside:(x,z)=>Math.hypot(x,z)<1.0||N(x*.8+7,z*.8)>.05+.12*Math.abs(x),lift:(x,z)=>H(x,z)+.015,color:q=>mix('#484a50','#686a6c',q)}));
  add(K.meadow(330,q=>{const x=-5+10*q(),z=3.2-9.5*q();return Math.hypot(x,z)<1.15||N(x*.8+7,z*.8)>.12+.12*Math.abs(x)?null:[x,z,.11+.16*q(),H(x,z)];},q=>mix('#587c34','#8cac48',q),{seed:2,tip:'#e4f490'}));
  for(let i=0;i<150;i++){const x=-4.6+9.2*r(),z=3-9.5*r();if(Math.hypot(x,z)>1.25)add(K.flower(x,z,.12+.13*r(),['#fff4d8','#ffb0c0','#c8a8f0','#ffd860'][Math.floor(r()*4)],{seed:i,s:.05,y:H(x,z)}));}
  [[-2.3,.05,-1.0,.36,3],[2.35,.05,-1.1,.38,4],[-2.8,.08,1.4,.5,5],[2.9,.06,1.6,.48,6],[-1.7,0,-3.8,.3,8],[1.75,0,-3.9,.3,9]].forEach(([x,y,z,q,s])=>add(O.stone(q,'#4c4e56',{seed:s,at:[x,y,z],moss:'#8cb044'})));
  add(K.spot(0,-3.2,2.6,2.0,'#f8ffa8',.34,.06));for(let i=0;i<40;i++)add(glow(K.gem(.010+.014*r(),1.4),'#f0ffa0',{at:at(-3.4+6.8*r(),.6+2.6*r(),-1-6*r())}));
  [[-1.55,3.05,.11],[-1.75,2.92,.08],[2.0,3.2,.09]].forEach(([x,y,s],i)=>add(bird(x,y,s,'#41685c',-40,{up:i%2?-.4:1})));
  /* the trace of the set: its weapon waits here */
  const T=stand(hv,[-1.78,-.30],{to:[-.96,-.3],s:.95},trace('behemoth','mace',{at:[-1.78,.02,-.30],down:true,sink:.05,rot:[0,.2,hv?.05:.13]}),K.halo(-1.85,1.4,-1.4,.75,.95,'#f4ffb8',.42),K.lamp([-1.4,1.6,.8],'#ffe0b0',2.6,3));add(T);for(let i=0;i<9;i++)T.add(K.flower(-1.78+.34*Math.cos(i*.7),-.30+.26*Math.sin(i*.7),.16+.05*(i%3),['#fff4d8','#ffb0c0','#c8a8f0'][i%3],{seed:i+90,s:.05}));
  return {root:g};}
