/* The gallery of borrowed faces: tall mirrors, and in every one somebody else stands behind you. The floor shows you too */
import * as K from '../worlds/_kit.js';import * as S from './_small3.js';
const {W,metal,glow,mix,rng}=K;
export const look={key:['#fff4e4',2.0,[-3,6,4]],fill:['#74747e',.6,[4,2,5]],rim:['#f4ecd8',.9,[3,3,-5]],rim2:['#8c98a0',.8,[-4,3,-4]],sky:'#64666c',ground:'#28262a',hemi:.5,exp:1.0,amb:'#1e1e22',edge:'#565450',haze:['#3c3b38',10,29],top:.45,low:.4,bloom:.85};
export function build(){const {g,add}=S.scene(),r=rng(23),DK='#3c3b40',FR='#8a7a54';
  /* mirror in a pointed frame of thorns, with a hooded one inside */
  const mir=(x,z,ry,w,h,i,broken)=>{const m=K.group(),pts=[[-w/2,0],[w/2,0],[w/2,h*.68],[w*.3,h*.88],[0,h],[-w*.3,h*.88],[-w/2,h*.68]];m.add(W(K.plate(pts.map(p=>[p[0]*1.22,p[1]*1.06-.05]),.2),'#1e2426',{at:[0,0,-.16]}),W(K.poly(pts),'#6a7078',{jit:.05,grad:-.5}));for(let j=0;j<7;j++){const a=pts[j],b=pts[(j+1)%7];m.add(metal(K.tube([[...a,.05,.1],[(a[0]+b[0])/2,(a[1]+b[1])/2,.12,.13],[...b,.05,.1]],{n:5,jag:.15,seed:j}),FR));}
    for(let j=0;j<11;j++){const u=j/10,y=h*(.25+.7*u);if(u<.6){for(const s of [-1,1])m.add(S.aim(metal(S.spike(.15,.4),FR,{seed:j}),[s*w*.52,y,.02],[s,.6,0]));}}for(const e of [-.4,0,.4])m.add(S.aim(metal(S.spike(.2,.85-Math.abs(e)),FR),[e*w*.6,h*(1-Math.abs(e)*.28),0],[e*1.4,1,0]));
    /* the one behind you */const q=.62+.12*(i%3);m.add(W(K.poly([[-w*.36,.02],[w*.36,.02],[w*.27,h*.42*q+.2],[w*.17,h*.62*q],[0,h*.8*q],[-w*.17,h*.62*q],[-w*.27,h*.42*q+.2]]),'#0c1214',{at:[(i%2?.1:-.1)*w,0,.02],grad:0}));for(const s of [-1,1])m.add(glow(K.poly([[-.06,0],[0,.03],[.07,.02],[.0,-.02]].map(p=>[p[0]*s*w,p[1]*w])),i%2?'#d8fff0':'#b8a0ff',{at:[(i%2?.1:-.1)*w+s*.075*w,h*.62*q,.04]}));
    if(broken){for(let j=0;j<7;j++){const a=j*.9+i;m.add(W(K.tube([[w*.1,h*.5,.05,.02],[w*.1+Math.cos(a)*w*.2,h*.5+Math.sin(a)*h*.14,.05,.012],[w*.1+Math.cos(a+.2)*w*.38,h*.5+Math.sin(a+.2)*h*.27,.05,0]],{n:3}),'#dcfff0'));}}
    m.position.set(x,0,z);m.rotation.y=ry;add(m);};
  [[2.55,-1.3,1.15,4.2],[3.0,-3.6,1.25,5.0],[3.2,-6.2,1.3,5.8],[3.2,-9,1.3,6.4]].forEach(([x,z,w,h],i)=>{for(const s of [-1,1])mir(s*(x+.45),z,-s*(.85-.1*i),w*1.15,h,i*2+(s>0?1:0),(i+(s>0?1:0))%2);});
  /* rows of masks on wires between them, and wax */
  const mask=(x,y,z,s,i,o={})=>{const f=S.face({w:.62,h:.84,nx:10,ny:12,jaw:.45,brow:.4,anger:-1,cheek:.8,color:['#b8b2a2','#9c9282','#8c8c90'][i%3],seed:i,cut:i%4===2?(u,v)=>u>.15+.2*Math.sin(v*9):null}),L=(p,w,c)=>f.m.add(W(K.tube(p.map(([X,Y])=>[X,Y,f.z(X,Y)+.02,w]),{n:3}),c));for(const e of i%4===2?[-1]:[-1,1])L([[e*.2,.05],[e*.13,-.01],[e*.05,.04]],.02,'#141c1c');L([[-.15,-.17],[-.06,-.24],[.06,-.24],[.13,-.18]].slice(0,i%4===2?3:4),.022,'#5a3038');S.P(f.m,[x,y,z],o.rot||[.1,-x*.12,(r()-.5)*.3],s);add(f.m);if(!o.rot)add(W(K.tube([[x,y+.4*s,z,.01],[x,y+7,z,.01]],{n:3}),'#6a7472'));};
  for(let i=0;i<34;i++){const s=i%2?1:-1,z=.8-r()*6,x=s*(2.0+r()*1.7)*(1+.09*-Math.min(0,z));mask(x,1.7+r()*4.2,z,.75+r()*.75,i);}
  /* the back: one great face that broke in two, leaning on both sides of the last mirror */
  for(const s of [-1,1]){const f=S.face({w:4.4,h:6.0,d:.36,jaw:.45,nx:18,ny:20,brow:.35,anger:-1.1,nose:1.1,cheek:.9,sock:1.2,color:'#7c7870',dark:'#141418',seed:5,cut:(u,v)=>s*u<.06+.10*Math.sin(v*11)+.05*Math.sin(v*27)});add(S.P(f.m,[s*.85,2.75,-7.7],[-.06,-s*.18,-s*.16]));}
  add(K.halo(0,2.4,-11,1.3,2.3,'#fff0d0',.7),W(K.box(22,16,.1),'#6a675c',{at:[0,5,-17]}));
  for(let i=0;i<8;i++)for(const s of [-1,1])add(K.pillar([s*(4.4+(i>3?.2:0)),0,.8-i*2.4],9.5,.34,DK,{seed:i,n:8,drums:7}));for(let i=0;i<5;i++)add(K.arch([0,6.0,-1.5-i*2.6],8.2,.2,.4,.5,DK,{n:13,pointed:.35,legs:false,seed:i}));
  add(S.shell({rx:6.6,rz:18,z0:1,h:13,amp:.2,color:DK,dark:'#16161a',dome:.1,seed:3,hole:(x,y,z)=>Math.abs(x)<2.8&&z<-10}));
  /* black mirror floor with cracks and splinters */
  add(K.water({y:-.012,z1:-24,tint:'#0f0f12',refl:.42,rough:.004,seed:3}));for(const s of [-1,1])for(let j=0;j<4;j++){let x=s*(1.2+j*.5),z=2.6-j*1.3;const p=[[x,-.005,z,.008]];for(let i=0;i<5;i++){x+=s*(.25+r()*.5);z-=(r()-.35)*1.1;p.push([x,-.005,z,i===4?0:.007]);}add(W(K.tube(p,{n:3}),'#7c7a78'));}
  for(let i=0;i<34;i++){const a=r()*6.28,d=1.9+r()*2.2;add(metal(K.plate([[0,0],[.13,.05],[.08,.34+.3*r()]],.015),'#94989c',{at:[Math.cos(a)*d,0,Math.sin(a)*d*.9-.4],rot:[(r()-.5)*1.6,r()*6,(r()-.5)*1.4],seed:i}));}
  mask(-2.3,.42,.9,1.3,4,{rot:[-.75,.5,.3]});mask(2.4,.35,1.1,1.2,2,{rot:[-.8,-.4,-.4]});mask(3.0,.45,-.6,1.5,3,{rot:[-.6,-.6,.2]});mask(-3.1,.4,-.4,1.4,7,{rot:[-.7,.6,-.3]});
  add(K.place(S.skel('kneel',{seed:3,rag:'#3a3050'}),[-2.35,.36,-1.0],[0,2.3,0],1.15),K.place(S.skel('kneel',{seed:6,rag:'#30484a'}),[2.5,.36,-1.0],[0,-2.4,0],1.15));
  const cn={c:['#e08a30','#ffc870','#fff4d0'],wax:'#7a8078'};add(S.candles(-2.9,.35,9,{seed:1,s:1.2,...cn}),S.candles(3.2,.5,8,{seed:2,s:1.1,...cn}),S.candles(-2.0,-3.6,7,{seed:3,s:1.4,...cn}),S.candles(2.0,-3.8,7,{seed:4,s:1.4,...cn}));
  add(K.lamp([-2.7,.9,.6],'#ffc880',6,4),K.lamp([2.9,.9,.7],'#ffc880',6,4),K.lamp([0,3,-9],'#ffeccc',30,13),K.lamp([0,2.6,-4],'#e8e0d0',10,7),K.mist(-9,.9,1.8,'#a09c90',.28,{seed:3}),K.mist(-3,.35,.8,'#88847c',.12,{seed:5}));return {root:g};}
