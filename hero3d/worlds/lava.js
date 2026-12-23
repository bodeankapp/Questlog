/* Lava Peaks: open volcanic mountains at nightfall. A burning peak on the right, rivers of lava, basalt columns. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,cloud,ridge,terrain,boulder,noise,mix,smooth,free0,at,k,spot,lamp,motes,live,pebbles,tube,geo} from './_kit.js';
import {S,raw,crust,smoke} from './_D.js';
const N=noise(11),A='#43353a',B='#2e2529',C='#5c4644';
export const look={key:['#ff9450',3.1,[4.2,5.0,-4.0]],fill:['#ffb898',1.95,[-4,3.4,5]],rim:['#ff6a2a',3.6,[3.6,2.6,-4.2]],rim2:['#ff5a4a',2.0,[-4,2.4,-4]],sky:'#c07a72',ground:'#7a2a14',hemi:.8,exp:1.08,amb:'#4a2f34',edge:'#8a3a24',shade:['#0c0406',.6],pool:.6,haze:['#8a2f22',10,58],top:.42,low:.42};
export function near(){return live(pebbles(18,['#4a3a3e','#33282c','#66504c'],{seed:7,s:.042}),motes(18,{color:['#ff8a34','#ffb84a','#ff5a24'],size:.013,box:[2.7,3.3,1.5],dir:[-.12,.20,0],wob:.2,seed:6,flick:1.2}));}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(4),R=noise(2);
  add(sky([[1.0,'#ff8a3a'],[1.8,'#f0602c'],[2.4,'#b83a2c'],[3.0,'#77263a'],[3.7,'#3e1834'],[4.8,'#1b0d22']],{jit:.02,side:[['#ffc05a',.75,1.9,3.0,.9,.9],['#ff7a34',.5,1.5,2.3,2.6,1.0],['#4a1836',.45,-4.4,3.0,1.8,1.0]]}));
  /* ash clouds lit from below */
  [[-3.6,3.35,2.8,.32],[-1.4,3.85,2.6,.16],[3.9,3.75,2.6,.34],[-4.2,2.65,1.8,.2],[-1.9,2.95,1.6,.12]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#e0603a','#4a1e34',{n:10,seed:i+3,L:[.5,-.7,.3],base:'#d8603a',flatten:.5})));
  add(ridge(-96,x=>2.05+.45*Math.max(-.3,R(x*1.1+3,1,4))+.55*Math.exp(-((x+2.5)**2)/.25)+.3*Math.exp(-((x+3.9)**2)/.3),'#b8483a','#6a2434',{base:'#e86a34',L:[.8,.4,.3],seed:3,foot:1.5,n:90}));
  add(mist(-90,1.8,2.2,'#ff8a40',.5,{seed:3}));
  /* the volcano: painted cone with a torn crater */
  const VX=2.0,top=x=>{const d=Math.abs(x-VX);return d<.30?3.12+.07*Math.sin(x*31)-.10*smooth(.25,.0,d):3.12-1.75*Math.pow(smooth(.28,2.9,d),.62)*1.0+.03*Math.sin(x*17);};
  add(ridge(-78,x=>Math.max(1.5,top(x)),'#7a3436','#2f1826',{base:'#a83e2a',L:[-.6,.5,.4],seed:6,foot:1.3,n:120,rows:12,jag:.6,baseTo:.4,x0:-1.2,x1:6}));
  const flow=(pts,w,z)=>{const p=pts.map(([x,y],i)=>[...at(x,y,z),w*k(z)*(.6+.55*i/pts.length)*(i===pts.length-1?.6:1)]);add(glow(tube(p,{n:4,jag:.25,seed:pts.length}),'#ff7a22'),glow(tube(p.map(q=>[q[0],q[1],q[2]+.5*q[3]+.3,q[3]*.55]),{n:4,jag:.2,seed:2}),'#ffc650'));};
  flow([[1.98,3.08],[1.90,2.86],[2.02,2.62],[1.80,2.36],[1.86,2.1],[1.55,1.86],[1.62,1.6]],.040,-74);flow([[2.12,3.08],[2.28,2.8],[2.22,2.6],[2.52,2.3],[2.60,2.05],[2.95,1.8],[2.9,1.6]],.030,-74);flow([[1.80,2.36],[1.45,2.12],[1.30,1.9],[1.0,1.7]],.02,-74);
  add(glow(rock(.26*k(-79),3,.2),'#ffd060',{at:at(2.0,3.05,-80),scale:[1,.4,.3]}));for(let i=0;i<11;i++){const a=-1.2+2.4*r(),l=.25+.55*r();add(glow(gem(.022*k(-76)*(.6+r()),1.3),r()<.5?'#ffd470':'#ff8a30',{at:at(2+Math.sin(a)*l*.8,3.12+Math.cos(a)*l*.75,-76)}));}
  add(halo(2.0,3.2,-79,.95,.95,'#ff9a3a',.75),halo(2.0,2.4,-73,1.3,1.1,'#ff5a20',.35));
  add(smoke([[2.0,3.42,.13],[2.08,3.60,.19],[2.25,3.82,.25],[2.55,4.05,.32],[3.0,4.28,.40],[3.6,4.45,.46],[4.3,4.6,.5]],-86,'#b0483a','#2e1526',{L:[-.25,-.85,.4],base:'#ff8a48',seed:4}));
  add(mist(-70,1.6,1.95,'#e8562a',.55,{seed:6}));
  add(ridge(-46,x=>1.62+.30*Math.max(-.2,R(x*1.4+9,3,4))+1.15*Math.exp(-((x+2.15)**2)/.16)+.62*Math.exp(-((x+1.55)**2)/.10)+.75*Math.exp(-((x+3.2)**2)/.2)+.45*Math.exp(-((x-3.8)**2)/.3),'#6b2c30','#26141e',{base:'#8a3226',L:[.8,.4,.35],seed:9,foot:1.0,n:130,rows:9}));
  flow([[-2.0,2.35],[-1.92,2.1],[-2.08,1.9],[-1.95,1.6]],.022,-43);add(halo(-2.0,1.9,-42,.5,.6,'#ff5a20',.3));add(mist(-38,1.42,1.75,'#c8401f',.5,{seed:8}));
  /* lava river winding to the front */
  const mid=z=>1.9+1.5*Math.sin(z*.30+.4)-(-z)*.10+(z>-3.2?-(z+3.2)*0:0),half=z=>.42+(-z)*.055,riv=(x,z)=>z<-2.6?Math.abs(x-mid(z))-half(z):Math.hypot(x-mid(-2.6),(z+2.6))-half(-2.6);
  const h=(x,z)=>{const q=riv(x,z);return free0(x,z,1.7,4)*(.20*N(x*.7,z*.7,3)+.35*smooth(2.6,6,Math.abs(x)))*(q>0?1:.2)-.34*smooth(.30,-.05,q)+.10*Math.exp(-((q-.4)**2)/.03)*(z<-2?1:.5);};
  const hot=(x,z)=>smooth(.30,.62,N(x*.62+3.3,z*.62+1.7,2)+.75*smooth(.75,.1,riv(x,z)))*smooth(1.5,2.3,Math.hypot(x,z)),rk=(x,z)=>mix(mix(A,B,smooth(-.3,.4,N(x*.8,z*.8))),C,smooth(.2,.6,N(x*2,z*2+5)));
  add(terrain({h,z1:-60,cols:64,rows:120,jit:.05,color:(x,z)=>mix(rk(x,z),'#ff6a24',.45*smooth(.35,.0,riv(x,z)))}));
  g.children[g.children.length-1].position.y=-.075;add(terrain({h:(x,z)=>h(x,z)-.050,z0:5.5,z1:-22,cols:60,rows:90,kind:'lamp',jit:.15,clip:(x,z)=>hot(x,z)>.08&&riv(x,z)>.1,color:(x,z,y,s,q)=>mix('#3a1210',q<.6?'#ff7a22':'#ffb23e',hot(x,z))}));
  add(crust({z1:-26,s:.80,gap:.055,h,seed:5,bump:.035,ok:(x,z)=>riv(x,z)>.22,color:(x,z,q)=>mix(mix(rk(x,z),'#8a2e1c',.45*hot(x,z)),q<.5?'#241a20':'#6a5450',.30*q)}));
  {const v=[],c=[],q=rng(5);for(let i=0;i<70;i++){const a=-1.9-Math.pow(i/70,1.6)*48,b=-1.9-Math.pow((i+1)/70,1.6)*48,w=5;for(let j=0;j<w;j++){const P=(z,u)=>[mid(z)+(u/w-.5)*2.6*half(z),-.16,z],t=(...T)=>{const o=[ '#ff6a1c','#ff8c2a','#ffb23e','#ffd060','#ff5a18'][Math.floor(q()*(j===0||j===4?2:5))];const O=new THREE.Color(o);T.forEach(p=>{v.push(...p);c.push(O.r,O.g,O.b);});};t(P(a,j),P(a,j+1),P(b,j));t(P(a,j+1),P(b,j+1),P(b,j));}}add(raw(v,c,'lamp'));for(let i=0;i<26;i++){const z=-2.4-16*r()*r();add(W(rock(.12+.12*r(),i,.3),'#2b1e20',{at:[mid(z)+(r()-.5)*1.1*half(z),-.13,z],scale:[1.5,.25,1],seed:i}));}}
  add(halo(1.35,.95,-3.4,1.2,.55,'#ff5a1c',.40),spot(2.0,-3.0,2.4,1.5,'#ff6a20',.35),lamp([2.0,.7,-3.2],'#ff6a28',16,6),lamp([1.0,1.2,-8],'#ff6a28',30,10));
  /* cracks in the crust near the front */
  if(0)  [[[-1.9,1.9],[-2.4,1.2],[-2.2,.6],[-2.9,-.1],[-2.8,-.9]],[[2.0,1.9],[2.5,1.3],[2.4,.7],[3.1,.2]],[[-2.4,1.2],[-3.1,1.3],[-3.7,1.0]],[[-1.4,-1.9],[-1.9,-2.5],[-1.7,-3.2],[-2.4,-4]]].forEach((l,i)=>{const p=l.map(([x,z],j)=>[x,h(x,z)+.0,z,j===l.length-1?0:.038]);add(glow(tube(p,{n:4,jag:.35,seed:i,flat:.5}),'#ff8a2c'));l.slice(1).forEach(([x,z])=>add(spot(x,z,.6,.45,'#ff5a1c',.28,h(x,z)+.03)));});
  /* basalt columns */
  const col=(cx,cz,n,H,s,seed)=>{const q=rng(seed);for(let i=0;i<n;i++){const a=q()*6.28,d=Math.sqrt(q()),x=cx+Math.round(Math.cos(a)*d*3)*s*1.72,z=cz+Math.round(Math.sin(a)*d*2)*s*1.5,l=H*(1-.62*d)*(.7+.5*q());add(W(loft([{y:-.4,rx:s,rz:s},{y:l-.04,rx:s*.98,rz:s*.98},{y:l,rx:s*.86,rz:s*.86}],{n:6}),mix('#6a5458','#443439',q()),{at:[x,0,z],seed:seed+i,jit:.10,grad:.3,rot:[(q()-.5)*.05,0,(q()-.5)*.06]}));}};col(-3.5,-3.2,34,3.0,.27,4);col(4.3,-5.2,30,3.0,.32,8);col(-2.35,-5.8,16,1.7,.26,6);col(3.6,.2,12,.8,.2,12);col(-3.7,.4,9,.6,.2,15);
  for(let i=0;i<60;i++){const z=3-14*r(),x=(r()-.5)*2*(3+(8-z)*.45);if(Math.hypot(x,z)<1.7||riv(x,z)<.2)continue;const s=.05+.26*r()*r();add(boulder(s,i%3?'#45363b':'#5a4442',{seed:i,at:[x,h(x,z)+s*.2,z]}));}
  for(let i=0;i<60;i++)add(glow(gem(.010+.016*r(),1.5),r()<.5?'#ffb04a':'#ff6a26',{at:at(-3.4+6.8*r(),.8+3.0*r(),-1-6*r())}));
  return {root:g};}
