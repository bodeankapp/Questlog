/* Mirror Doubter: something with your outline climbs out of the glass */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,claw,glare,fangs,motes,ground,rock,geo,poly,oval,cracks,hull,bar,curve,PointLight} from './_small2.js';
export const accent='#ff5cc0';
export function build(){const root=group(),r=rng(17),add=(...m)=>root.add(...m),BR='#8c7350',BR2='#5e4c3c',GL='#6f8aa0',SV='#a3b1c2',SV2='#55607c',DK='#1c1f33',HOT='#ff6ac6';
  add(ground(1.95,'#443f52'));
  /* outline of the glass: a gothic arch */
  const O=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI;O.push([Math.cos(a)*1.5,3.9+Math.pow(Math.sin(a),.85)*1.75]);}const out=[[1.3,.75],...O,[-1.3,.75]];
  /* shards of glass, one colour each, with a hole broken in the middle */
  const ce=[0,3.3];for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length];for(const [u0,u1] of [[1,.74],[.74,.5]]){const m=(p,u)=>[ce[0]+(p[0]-ce[0])*u,ce[1]+(p[1]-ce[1])*u],q=[m(a,u0),m(b,u0),m(b,u1),m(a,u1)],z=()=>-.1+r()*.1,Z=[z(),z(),z(),z()],k=(j)=>[...q[j],Z[j]];if(u1===.5&&r()<.25)continue;add(mesh(geo([...k(0),...k(1),...k(2)]),[GL,'#3f566e','#7d9aac','#38456a'][(i+(u1===.5?1:0))%4],{kind:'metal',seed:i,jit:.2}),mesh(geo([...k(0),...k(2),...k(3)]),[SV2,GL,'#435374'][i%3],{kind:'metal',seed:i+40,jit:.2}));}}
  add(mesh(oval(2.6,4.2,11,-.35,0,3.3),'#15162a',{jit:.1}));
  for(let i=0;i<9;i++){const a=i/9*6.28+.2;add(cracks([[[Math.cos(a)*.7,3.3+Math.sin(a)*1.15,.03],[Math.cos(a+.12)*1.0,3.3+Math.sin(a+.12)*1.6,.04],[Math.cos(a-.05)*1.25,3.3+Math.sin(a-.05)*2.1,.03]]],HOT,.032));}
  /* frame: twisted, thorned metal */
  const fr=out.map(p=>[p[0]*1.06,p[1]+(p[1]>4?.06:0),0]);add(mesh(tube(curve(fr,44).map((p,i)=>[...p,.17+(i%2)*.045]),{n:6}),BR,{kind:'metal',seed:3}),mesh(tube(curve(fr,60).map((p,i)=>[p[0]*1.09+Math.cos(i*1.1)*.07,p[1]+(p[1]>4?.13:0),Math.sin(i*1.1)*.2,.065]),{n:4}),'#b89a62',{kind:'metal',seed:4}));
  const F=curve(fr,26);for(let i=1;i<26;i++){const p=F[i],d=[p[0],(p[1]-3.6)*.75,0],up=p[1]>4.6;if(Math.abs(p[0])<.35&&up)continue;add(horn([p[0]*1.05,p[1]+(up?.1:0),0],[d[0]*(up?.45:1),up?1.2:.5,-.05+(i%2)*.15],(up?.95:.42)-(i%2)*.18,up?.17:.12,i%2?BR2:BR,{kind:'metal',curl:[d[0]*-.12,.3,0],seed:i}));}
  /* finial: a hook and a dot, the question it always asks */
  add(mesh(tube(curve([[-.42,6.35,0],[-.4,6.85,0],[0,7.12,0],[.42,6.82,0],[.32,6.4,0],[.02,6.18,0],[0,5.95,0]],16).map((p,i)=>[...p,.05+.085*Math.sin(i/16*3)]),{n:6}),'#b89a62',{kind:'metal'}),mesh(gem(.19,1.25),HOT,{kind:'glow',at:[0,5.62,.16]}),mesh(ring(.24,.06,{n:8}),BR,{kind:'metal',at:[0,5.62,.1]}));
  /* base with lion claws */
  add(mesh(loft([{y:.42,rx:1.55,rz:.5,sq:.7},{y:.62,rx:1.7,rz:.55,sq:.7},{y:.85,rx:1.45,rz:.4,sq:.7}],{n:10}),BR2,{kind:'metal'}));for(const s of [-1,1])for(const z of [.45,-.45]){add(limb([[s*1.2,.75,z*.5,.24],[s*1.6,.5,z*1.2,.2],[s*1.5,.18,z*1.6,.2]],BR,{kind:'metal'}));for(let i=0;i<3;i++)add(horn([s*1.5+(i-1)*.17,.16,z*1.6+(z>0?.1:-.1)],[(i-1)*.4,.1,z>0?1:-1],.36,.11,C.bone,{curl:[0,-.5,0],rings:3}));}
  /* pale hands pressed against the inside */
  for(const [x,y,a] of [[-.95,1.75,.3],[.95,1.6,-.4],[-.85,4.9,.5],[.75,5.0,-.3]])add(place(claw([0,0,0],[0,1,0],.55,'#5e6f92','#8fa3c0',{n:4,curl:.15,side:x>0?1:-1}),[x,y,-.02],[0,0,a]));
  /* the reflection: torso pulls out through the hole */
  add(mesh(tube([[0,2.0,-.35,.55],[0,2.7,.05,.72],[0,3.3,.45,.95],[0,3.75,.75,.7],[0,4.0,.95,.36]],{n:9,jag:.07,seed:5}),SV2,{kind:'metal',seed:5,jit:.16}));
  for(const s of [-1,1]){for(let i=0;i<5;i++)add(limb([[s*.85,3.55-i*.28,.5-i*.12,.08],[s*.5,3.35-i*.28,1.15-i*.17,.085],[s*.08,3.2-i*.27,1.22-i*.18,.05]],i%2?SV:'#c9d3dc',{kind:'metal',n:5,seed:i}));for(let i=0;i<5;i++)add(aim(mesh(spike(.32,.75+(i%2)*.35,{d:.2,n:4}),i%2?SV:GL,{kind:'metal',seed:i}),[s*(.55+i*.13),3.95-i*.07,.45-i*.1],[s*(.35+i*.12),1,-.3]));}
  add(mesh(rock(.3,3,.3),HOT,{kind:'glow',at:[0,2.95,.85]}));
  /* arms: one bends round the frame, one reaches for you */
  add(limb([[-.85,3.7,.45,.34],[-1.65,3.2,.95,.24],[-1.75,2.2,.5,.17]],SV2,{kind:'metal',seed:6}),claw([-1.75,2.25,.45],[.35,-.75,.05],.9,SV,'#2c2d4a',{n:4,side:-1,curl:.9}));
  add(limb([[.85,3.7,.45,.34],[1.6,2.85,.9,.25],[1.15,2.2,1.75,.17]],SV2,{kind:'metal',seed:7}),claw([1.15,2.25,1.72],[-.15,-.45,.9],.88,SV,'#2c2d4a',{n:4,curl:.75}));
  add(limb([[.55,3.85,.2,.24],[1.35,4.75,.4,.18],[1.5,4.95,.3,.15]],SV2,{kind:'metal',seed:8}),claw([1.42,4.85,.42],[.35,.9,-.2],.72,SV,'#2c2d4a',{n:4,curl:.8}));for(const [x,y,z] of [[-1.65,3.2,.9],[1.6,2.85,.85],[1.35,4.75,.35]])for(let i=0;i<3;i++)add(horn([x,y+(i-1)*.14,z],[x*.7,.3+(i-1)*.4,-.5],.5-(i%2)*.1,.1,SV,{kind:'metal'}));
  /* head: one face split down the middle, the halves do not agree */
  const S=[{z:-.5,h:[[0,.5],[.36,.4],[.48,.05],[.3,-.4],[0,-.5]]},{z:.1,h:[[0,.72],[.42,.52],[.55,.08],[.4,-.45],[0,-.72]]},{z:.5,h:[[0,.52],[.3,.38],[.42,.05],[.28,-.45],[0,-.74]]},{z:.66,h:[[0,.25],[.15,.2],[.2,.0],[.13,-.42],[0,-.62]]}];
  const half=(s,c)=>{const v=[],f=(k,j)=>[s*S[k].h[j][0],S[k].h[j][1],S[k].z];for(let z=0;z<3;z++)for(let i=0;i<4;i++){const a=f(z,i),b=f(z,i+1),d=f(z+1,i+1),e=f(z+1,i);v.push(...a,...b,...d,...a,...d,...e);}for(let i=1;i<4;i++)v.push(...f(3,0),...f(3,i),...f(3,i+1));const g=group(mesh(geo(v),c,{kind:'metal',seed:s+4,jit:.15}));
    g.add(mesh(oval(.4,.36,7),'#0e0c18',{at:[s*.24,.05,.61],rot:[0,s*.5,0]}),glare([s*.24,.05,.65],.42,s,HOT,{rot:[0,s*.42,0]}),limb([[s*.04,.12,.74,.07],[s*.26,.3,.62,.09],[s*.54,.42,.2,.04]],c,{kind:'metal',n:5}),limb([[s*.1,-.2,.68,.05],[s*.34,-.12,.5,.075],[s*.52,.05,.1,.04]],c,{kind:'metal',n:5}));
    g.add(mesh(poly([[0,-.3],[s*.36,-.24],[s*.42,-.32],[s*.26,-.52],[0,-.58]],0),'#0e0c18',{at:[0,0,.665],rot:[0,s*.35,0]}));for(let i=0;i<4;i++){const x=s*(.05+i*.09);g.add(horn([x,-.28,.69-i*.045],[0,-1,.05],.2-(i%2)*.05,.05,'#eef2f4',{rings:2}),horn([x+s*.03,-.57+i*.05,.67-i*.045],[0,1,.05],.16,.045,'#eef2f4',{rings:2}));}return g;};
  const h=group(place(half(-1,SV),[-.07,.05,.04],[0,-.05,.1]),place(half(1,'#8c93b8'),[.09,-.13,-.05],[.05,.14,-.14]),mesh(box(.07,1.1,.8),HOT,{kind:'glow',at:[0,0,.05]}));
  for(const s of [-1,1])for(let i=0;i<5;i++)h.add(aim(mesh(spike(.3,1.25-i*.14+(s>0?.2:0),{d:.22}),[SV,GL,'#c9d3dc'][i%3],{kind:'metal',seed:i}),[s*(.12+i*.1),.5-i*.1,-.1-i*.05],[s*(.22+i*.24),1-i*.13,-.3]));
  add(place(h,[0,4.35,1.3],[.2,-.02,.07],1.15));
  /* loose shards */
  for(let i=0;i<16;i++){const a=r()*6.28,q=.9+r()*.9;add(place(mesh(plate([[-.12,-.2],[.1,-.1],[.02,.26]],.03),i%3?SV:GL,{kind:'metal',seed:i}),[Math.cos(a)*q,.12+r()*.15,.75+Math.abs(Math.sin(a))*.7],[1.2+r()*.7,r()*3,r()*3],1+r()*.6));}for(let i=0;i<10;i++){const s=i%2?1:-1;add(place(mesh(plate([[-.1,-.2],[.1,-.1],[.02,.26]],.03),SV,{kind:'metal',seed:i}),[s*(1.0+r()*.85),1.2+r()*3,1.0+r()*.5],[r()*3,r()*3,r()*3],.7+r()*.6));}
  const L=new PointLight(HOT,3,2.4);L.position.set(0,2.8,1.8);add(L);add(motes(14,1,1.9,.6,6.2,HOT,{size:.045}));return {root,az:.36,el:-.06};}
