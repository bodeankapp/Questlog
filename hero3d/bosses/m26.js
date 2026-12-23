/* Rumination Wheel: a living millstone. The same face is cut round its rim again and again, each copy more worn, until the last is blank */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,cracks,hull,fur,oval,geo} from '../bosskit.js';
import {eye,face,grin,sm,chain,skull,hand} from './_small3.js';
export const accent='#ff3a34';
export function build(){const S='#7b7780',S2='#565460',S3='#99949a',I='#5a4a48',W='#74513a',W2='#4d3527',root=group(),add=(...m)=>root.add(...m),r=rng(15),st=(x,y,z,q)=>q>.75?S3:q<.28?S2:null;
  /* the wheel, built around z and set in its frame */
  const w=group(),Ri=1.02,Ro=1.85,D=.42,K=32,v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),P=(a,R,z)=>[Math.cos(a)*R,Math.sin(a)*R,z];
  for(let i=0;i<K;i++){const a=i/K*6.283,b=(i+1)/K*6.283,n=i%4===3?.05:0;q(P(a,Ri,D-n),P(a,Ro,D-n),P(b,Ro,D-n),P(b,Ri,D-n));q(P(a,Ro,D-n),P(a,Ro+.1,D-.14),P(b,Ro+.1,D-.14),P(b,Ro,D-n));q(P(a,Ro+.1,D-.14),P(a,Ro+.1,-D),P(b,Ro+.1,-D),P(b,Ro+.1,D-.14));q(P(a,Ri,D-n),P(b,Ri,D-n),P(b,Ri,-D),P(a,Ri,-D));q(P(a,Ro+.1,-D),P(a,Ri,-D),P(b,Ri,-D),P(b,Ro+.1,-D));}
  w.add(fur(geo(v),S,st,{seed:3,grad:.1}));
  /* iron tyre with ripping teeth */
  for(const z of [-.24,.12])w.add(mesh(ring(Ro+.12,.06,{n:32}),I,{kind:'metal',at:[0,0,z]}));for(let i=0;i<20;i++){const a=i/20*6.283;w.add(aim(mesh(spike(.36,i%2?.62:.42,{d:.7}),i%2?'#a39a92':I,{kind:'metal',seed:i}),P(a,Ro+.05,-.06),[Math.cos(a)-Math.sin(a)*.6,Math.sin(a)+Math.cos(a)*.6,0]));}
  /* eight faces, fading */
  for(let i=0;i<8;i++){const a=Math.PI/2+.39-i*.785,s=1-i/7,f=face({w:.78,h:.98,d:.24,nx:10,ny:12,color:i>5?'#aaa5a8':S3,dark:s>.3?'#241a20':null,brow:1.6*s,nose:1.2*s,cheek:1.5*s,sock:1.6*s,mouth:s,anger:1.3,jag:.012*s,seed:i});if(s>.2)f.m.add(mesh(oval(.34*s,.4*s,8,0),'#1a0c10',{at:[0,-.28,f.z(0,-.28)+.03]}));if(s>.5)for(const e of [-1,1])f.m.add(mesh(gem(.055,1.2),'#ff5a4a',{kind:'glow',at:[e*.155,.03,f.z(.155,.03)+.05]}));w.add(place(f.m,P(a,1.44,D-.03),[0,0,a-Math.PI/2]));const m=a-.39;w.add(mesh(tube([[...P(m,Ri+.05,D-.02),.03],[...P(m+.03,1.45,D-.01),.045],[...P(m,Ro-.02,D-.03),.03]],{n:4}),'#2a262e'));}
  /* the hub: a throat of turning teeth around a furious face */
  w.add(mesh(oval(2.1,2.1,24,0),'#160a0e',{at:[0,0,-.1]}));for(let L=0;L<2;L++)for(let i=0;i<20;i++){const a=(i+L*.5)/20*6.283;w.add(horn(P(a,Ri+.03,.34-L*.3),[-Math.cos(a)-Math.sin(a)*.35,-Math.sin(a)+Math.cos(a)*.35,.1],L?.4:.32,.1,L?'#b3a27a':C.ivory,{rings:3,n:5,curl:[0,0,.2],seed:i}));}
  add(place(w,[0,3.05,.1],[0,0,.12]));
  const h=group(),f=face({w:1.36,h:1.62,d:.4,jaw:.6,color:'#a08f86',dark:'#1c0d10',brow:2.1,cheek:2,nose:.8,sock:1.5,anger:1.6,seed:9,paint:(u,v,a)=>a>.78?'#7d6c66':a<.15?'#b8a89c':null});h.add(f.m);h.add(grin({w:1.0,h:.5,curve:-.14,y:-.42,on:f.z,n:9,sharp:.15,gap:.1,inside:'#3a0508',color:'#e5d7ab'}));for(const s of [-1,1]){h.add(eye(f,.28,.08,.46,s,'#ff5a48',{tilt:.44}));h.add(mesh(tube(sm([[s*.1,.24,f.z(.1,.24)+.03,.05],[s*.34,.4,f.z(.34,.4)+.03,.09],[s*.6,.46,f.z(.6,.46),.03]],5),{n:5}),'#7d6c66'));}
  h.add(cracks([[[.1,.72,f.z(.1,.72)+.02],[-.02,.55,f.z(0,.55)+.03],[.1,.4,f.z(.1,.4)+.03]],[[.5,-.05,f.z(.5,-.05)+.02],[.42,-.22,f.z(.42,-.22)+.03]]],'#ff5a48',.03));for(let i=0;i<6;i++){const a=.5+i/5*2.14;h.add(aim(mesh(spike(.13,.34),I,{kind:'metal'}),[Math.cos(a)*.5,Math.sin(a)*.6+.02,.12],[Math.cos(a),Math.sin(a),.5]));}
  add(place(h,[0,3.05,.32],[.03,0,0],1.05));
  /* frame: two gallows posts with claws for feet, axle blocks, yoke with horns */
  for(const s of [-1,1]){for(const z of [-.62]){add(mesh(loft([{y:-.05,rx:.34,rz:.3,x:s*1.72},{y:1.6,rx:.25,rz:.22,x:s*1.62},{y:3.4,rx:.23,rz:.2,x:s*1.52},{y:5.5,rx:.2,rz:.18,x:s*1.2}],{n:5,jag:.08,seed:4+s}),W,{seed:4,at:[0,0,z]}));for(let i=0;i<4;i++)add(mesh(loft([{y:-.09,rx:.33,rz:.3},{y:.09,rx:.33,rz:.3}],{n:6}),I,{kind:'metal',at:[s*(1.68-.11*i),.9+i*1.25,z]}));}
    /* stone forelegs that push the wheel on */
    add(fur(tube(sm([[s*1.35,2.6,-.4,.36],[s*2.0,2.15,.35,.36],[s*1.75,1.15,.85,.28],[s*1.42,.5,1.05,.24]],9),{n:7,jag:.08,seed:7}),S2,st,{seed:7}),fur(rock(.42,6,.2),S,st,{at:[s*2.0,2.15,.35]}),aim(mesh(spike(.36,.75),I,{kind:'metal'}),[s*2.05,2.25,.35],[s*.7,.8,.1]),claw([s*1.42,.42,.95],[-s*.1,-.12,1],.8,S,'#cfc0a0',{side:s,curl:-.25,seed:5}));
    add(mesh(ring(.31,.07,{n:8}),I,{kind:'metal',at:[s*1.56,.82,.97],rot:[1.2,0,0]}),chain([[s*1.6,.9,1.1],[s*1.95,1.0,.6],[s*1.75,1.6,-.4]],.1,I));
    add(horn([s*.95,5.4,-.5],[s*.75,.7,.2],1.25,.27,'#8a7c70',{curl:[-s*.75,.5,.3],rings:7}));}
  add(mesh(loft([{y:-.24,rx:1.5,rz:.27},{y:.22,rx:1.38,rz:.24}],{n:8,jag:.05}),W2,{at:[0,5.4,-.55]}));for(let i=0;i<7;i++)add(aim(mesh(spike(.24,i%2?.5:.8),i%2?I:'#a39a92',{kind:'metal'}),[(i-3)*.3,5.55,-.5],[(i-3)*.14,1,.1]));
  add(place(skull(.75,C.bone,'#ff5a48'),[0,5.5,-.12],[.15,0,.06]));for(const s of [-1,1])add(chain([[s*.3,5.35,-.2],[s*.6,5.0,-.1],[s*.95,5.35,-.25]],.09,I));
  /* the trough of ground-down memories */
  add(mesh(loft([{y:0,rx:1.3,rz:.8},{y:.45,rx:1.4,rz:.88},{y:.5,rx:1.2,rz:.7}],{n:9,jag:.05,seed:3}),S2,{seed:3}));for(let i=0;i<5;i++)add(place(skull(.36+r()*.12,i%2?C.bone:'#b7ab94'),[-.8+i*.4,.52+(i%2)*.08,.62+(i%2)*.1],[r()*.4-.2,r()-.5,r()-.5]));
  for(let i=0;i<22;i++)add(mesh(rock(.05+r()*.09,i,.3),i%2?C.bone:'#a89c88',{at:[(r()-.5)*3,.08,.8+r()*.6]}));add(cracks([[[-.7,.3,.86],[-.4,.2,.93],[-.1,.32,.95]],[[.3,.3,.94],[.6,.18,.9]]],'#ff5a48',.035));
  add(ground(2.1,'#474048'),motes(20,1.2,2.1,.3,5.4,accent,{size:.045}));return {root,az:.26,el:-.05};}
