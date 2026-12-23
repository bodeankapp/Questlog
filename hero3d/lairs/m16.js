/* The Half-Finished Draft: a scriptorium drowned in ink. The left half was built; the right half never got past the drawing */
import {K,B,root,put,sk,skel,pile,helm,shade} from './_small2.js';
const {W,metal,glow,mix,box,at,k}=K,LN='#5a7ad8',LN2='#35509c';
export const look={key:['#9cb4ff',2.3,[-.8,4.8,-4.6]],fill:['#b4b2c4',1.8,[-3,3,5]],rim:['#6a8cff',1.8,[3.6,3,-4]],rim2:['#8aa0e8',1.5,[-4,2,-4]],sky:'#3c4468',ground:'#0e1020',hemi:.75,exp:1.0,amb:'#0e111c',edge:'#26346a',haze:['#1a2650',11,34],bloom:.65,top:.35,low:.45,reach:14,reflect:.35};
const wire=(p,t=.03,c=LN)=>glow(K.tube(p.map(q=>[...q,t]),{n:3}),c,{jit:.12});
const wbox=(x0,y0,z0,x1,y1,z1,t,c)=>{const g=K.group(),P=(a,b,d)=>[a?x1:x0,b?y1:y0,d?z1:z0];for(const [a,b] of [[0,0],[0,1],[1,0],[1,1]])g.add(wire([P(0,a,b),P(1,a,b)],t,c),wire([P(a,0,b),P(a,1,b)],t,c),wire([P(a,b,0),P(a,b,1)],t,c));return g;};
export function build(){const g=root(),r=K.rng(16);
  g.a(K.sky([[0,'#0c1230'],[1.6,'#2c3f82'],[2.6,'#1f2c60'],[3.8,'#0c1230'],[5,'#05070f']],{side:[['#7a96ea',.55,-.1,2.3,1.1,1.3]]}));
  /* floor: ink, with a dry island of pages and boards where it stands */
  g.a(K.water({y:-.05,z1:-30,tint:'#070a18',refl:.5,rough:.012,seed:3}));
  g.a(K.plates({x0:-3.2,x1:3.2,z0:2.4,z1:-2.6,s:.5,inside:(x,z)=>Math.hypot(x,z*1.15)<2.35+.35*Math.sin(x*5+z*3),color:q=>mix('#2c2e40','#3c3d50',q),seed:5,gap:.03,h:.3}));
  /* gothic nave: piers and ribs. s=-1 stone, s=1 lines */
  const V=(s,z)=>Array.from({length:9},(_,i)=>{const u=i/8;return [s*(3.3-3.3*Math.sin(u*Math.PI/2)*.999),4.0+3.4*Math.pow(u,.62)*.98,z];});
  for(const z of [-1.4,-5.2,-9.0]){
    const p=K.group(K.pillar([-3.3,0,z],4.3,.36,'#454a62',{seed:-z*3|0,drums:6,n:9}));for(const [dx,dz] of [[.42,.25],[.42,-.25],[0,.45]])p.add(W(K.tube([[-3.3+dx,0,z+dz,.11],[-3.3+dx,4,z+dz,.1]],{n:6}),'#3a3f56',{seed:2}));g.a(p,W(K.tube(V(-1,z).map((q,i)=>[...q,.24*(i===8?.4:1)]),{n:6,jag:.05,seed:4}),'#3f445c',{seed:5}));g.a(W(K.wall({x0:0,x1:.01,y0:0,y1:.01,z:0,color:()=>'#000'}).children.length?box(.01,.01,.01):box(.01,.01,.01),'#000'));
    const a=K.group();for(let i=0;i<6;i++){const t=i*1.047;a.add(wire([[3.3+Math.cos(t)*.36,0,z+Math.sin(t)*.36],[3.3+Math.cos(t)*.36,3.8,z+Math.sin(t)*.36]],.022,i%2?LN2:LN));}for(const y of [.1,.45,1.6,2.8,3.8]){const q=y<.4||y>3.7?.52:.36;a.add(wire(Array.from({length:7},(_,i)=>[3.3+Math.cos(i*1.047)*q,y,z+Math.sin(i*1.047)*q]),.024,LN));}
    a.add(wire(V(1,z),.034,LN),wire(V(1,z).map(q=>[q[0]*.93,q[1]-.24,q[2]]),.02,LN2));for(let i=1;i<8;i++){const q=V(1,z)[i];a.add(wire([q,[q[0]*.93,q[1]-.24,q[2]]],.014,LN2));}g.a(a);}
  /* aisle wall: stone with lancets of dark, left; plan lines right */
  for(let i=0;i<4;i++){const z0=-1.4-i*3.8;g.a(put(K.wall({x0:-3.5,x1:0,y0:0,y1:6.6,z:0,s:[.8,.44],d:.4,seed:i+3,out:.08,color:(q,x,y)=>mix('#30344a','#1e2134',q),holes:(x,y)=>Math.abs(x+1.75)<.6&&y>1.1&&y<4.4}),[-4.0,0,z0+.0],[0,1.57,0]));
    const zc=z0-1.9;g.a(wire([[4.0,0,z0],[4.0,0,z0-3.8]],.022,LN2),wire([[4.0,1.1,zc+.6],[4.0,3.6,zc+.6],[4.0,4.5,zc],[4.0,3.6,zc-.6],[4.0,1.1,zc-.6],[4.0,1.1,zc+.6]],.024,LN),wire([[4.0,0,z0],[4.0,6,z0-3.8]],.01,LN2));}
  /* dashed construction lines and dimension marks hanging in the air */
  for(let i=0;i<14;i++)g.a(wire([[1.55+i*.24,4.05,-1.4],[1.67+i*.24,4.05,-1.4]],.014,LN2));for(const y of [.6,1.2,1.8,2.4,3.0,3.6])g.a(wire([[2.55,y,-1.0],[2.72,y,-1.0]],.014,LN2));g.a(wire([[2.63,.0,-1.0],[2.63,3.9,-1.0]],.014,LN2));
  /* at the end of the nave an enormous unfinished book stands open like a gate */
  g.a(put(K.group(...[-1,1].map(s=>put(K.group(W(box(3.2,5.6,.5),'#2e2030',{at:[s*1.6,0,-.3]}),W(box(2.9,5.2,.4),'#8a8478',{at:[s*1.5,0,0],jit:.05}),...Array.from({length:s<0?12:3},(_,i)=>W(box(1.5+r()*.8,.07,.03),'#191b2c',{at:[s*1.45,2.1-i*.36,.22]}))),[0,0,0],[0,s*-.35,0]))),[-.1,3.7,-11.5]),K.halo(-.1,2.3,-12.5,1.6,1.7,'#5a7cf0',.42));
  /* quills driven into the floor like spears, some through those who never finished */
  const quill=(x,z,h,lean,ry,s,c='#3c4058')=>{const o=K.group(W(K.tube([[0,-.1,0,.035],[0,h*.9,0,.03],[0,h,0,.005]],{n:5}),'#8c8674')),w=h*.12;for(const q of [-1,1])for(let i=0;i<9;i++)o.add(B.aim(W(B.spike(h*.085,h*.24,{d:.2}),i%4===1?mix(c,'#000',.35):c,{seed:i+s}),[0,h*(.36+i*.058),0],[q*.6,1,0]));put(o,[x,0,z],[lean*.3,ry,lean]);g.a(o);};
  quill(-2.15,-.7,2.7,.16,.2,1);quill(-2.75,.35,2.1,-.18,-.3,2,'#6d6858');quill(-3.0,-1.9,3.4,.1,.5,3,'#4a2430');quill(2.35,-1.6,2.9,-.2,.1,4);quill(2.95,.1,2.2,.22,.4,5,'#6d6858');quill(2.05,-3.2,3.3,.08,-.3,6,'#4a2430');quill(-1.8,-4.2,3.4,-.12,.2,7,'#6d6858');quill(3.9,-3.6,4,-.1,0,8);
  g.a(put(skel('sit','#a09a92',6),[-2.2,.0,-.35],[0,.55,-.05],1.0));
  /* drowned: heads and hands in the ink, drifting pages */
  for(const [x,z,s] of [[1.9,1.9,1],[-2.6,1.8,2],[3.0,-1.1,3],[-1.9,-3.1,4]])g.a(put(sk(.2,'#8c8780',s),[x,.02,z],[-.5,x>0?-.5:.5,.3]),metal(K.loft([{y:0,rx:.42,rz:.3},{y:.02,rx:.3,rz:.2}],{n:10,jag:.2,seed:s}),'#0a0c18',{at:[x,-.05,z]}));
  for(const [x,z,s] of [[2.5,1.05,1],[-1.75,-2.5,-1],[3.4,-2.2,1]])g.a(put(B.claw([0,0,0],[0,1,0],.5,'#0f1222','#2a3050',{n:4,side:s,curl:.6}),[x,.08,z],[.2,0,s*.2]),W(K.tube([[x,-.2,z,.13],[x,.16,z,.11]],{n:6}),'#0f1222'));
  for(let i=0;i<60;i++){const s=r()<.6?-1:1,x=s*(1.6+r()*2.2),z=2-7*r();if(s>0&&r()<.5)g.a(wire([[x-.2,.0,z-.14],[x+.2,.0,z-.14],[x+.2,.0,z+.14],[x-.2,.0,z+.14],[x-.2,0,z-.14]],.01,LN2));else g.a(put(B.page(.38,.52,{seed:i,lines:i%3?4:0,color:mix('#8a8574','#5d5c60',r())}),[x,.03+r()*.05,z],[-1.5,0,r()*6]));}
  for(let i=0;i<15;i++)g.a(put(B.page(.4,.56,{seed:i,lines:4,color:'#77736c'}),at(-2.7+r()*2.4,1.6+2.2*r(),-1-6*r()),[r()*2-1,r()*2-1,r()*3]));
  /* ink bleeding down the stone */
  for(const [z,x] of [[-1.4,-2.92],[-5.2,-2.92],[-9,-2.92]])for(let i=0;i<4;i++)g.a(metal(K.tube([[x+.03,4.2,z-.25+i*.17,.07],[x+.05,2.2-i*.3,z-.25+i*.17,.05],[x+.05,1.7-i*.4,z-.25+i*.17,.0]],{n:5}),'#0b0d1c'));
  g.a(K.mist(-11,1.1,2.0,'#4862b4',.35,{seed:4}),K.mist(-4,.5,1.0,'#26356c',.28,{seed:7}),K.lamp([-.2,4,-10],'#8aa6ff',26,11),K.lamp([-1.6,3.2,-2.4],'#8aa0ff',4,6));return {root:g};}
