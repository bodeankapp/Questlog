/* Fallen Kingdom: what is left of the great cathedral keep. Its golden rose window still burns, red window left, blue window right, battlefield in front. */
import {THREE,rng,rock,gem,loft,group,W,metal,glow,flat,sky,halo,mist,cloud,ridge,beam,cloth,terrain,paving,boulder,noise,mix,smooth,free0,at,k,spot,lamp,flame,arch,slab,wall,pillar,plate,box,tube,ring,poly,tuft,meadow,motes,live,pebbles} from './_kit.js';
import {S,sword,spear,shield,skull,raw,smoke} from './_D.js';
const N=noise(15),ST=['#6d6a78','#7b7684','#5e5b6b','#84808a','#6a6472'],EA='#5a5148',EB='#403d40';
export const look={key:['#ffcf8a',3.1,[-2.2,5.6,-4.6]],fill:['#c4c8ee',2.05,[3.4,3.4,5]],rim:['#6ab4ff',3.0,[4,2.8,-3.6]],rim2:['#ff6a58',2.9,[-4,2.8,-3.6]],sky:'#8f93b8',ground:'#4a4038',hemi:.9,exp:1.08,amb:'#403c4a',edge:'#7a6a70',shade:['#0a080c',.58],pool:.6,haze:['#4a4860',10,44],top:.42,low:.44};
export function near(){const o=pebbles(18,['#6a6672','#4c4a55','#7f7a84'],{seed:3,s:.040});[[-1.0,.66,.17],[1.1,-.5,.2],[-1.1,-.4,.18],[.4,1.16,.12]].forEach(([x,z,h],i)=>o.push(tuft(x,z,h,'#6a6a4c',{n:7,seed:i,r:.1,tip:'#a09a70',kind:'matte'})));return live(o,motes(12,{color:['#ffb85a','#ff7f3a','#ffe0a0'],size:.012,box:[2.6,3.2,1.5],dir:[.10,.16,0],wob:.18,seed:6,flick:1.3}));}
/* lancet window with stained glass: w wide, h high up to the spring of the arch, cols = colours */
function lancet(w,h,cols,seed){const g=group(),q=rng(seed),R=w/2,inside=(x,y)=>y<h?Math.abs(x)<R:Math.hypot(x-Math.sign(x||1)*-R,(y-h)/1.0)<w;const v=[],c=[],nx=5,ny=11,H=h+w*.87,P=[];for(let j=0;j<=ny;j++){P[j]=[];for(let i=0;i<=nx;i++){let y=H*j/ny,x=(i/nx-.5)*w;if(y>h){const m=Math.sqrt(Math.max(0,w*w-(y-h)*(y-h)))-R;x=(i/nx-.5)*2*Math.max(0,m);}P[j][i]=[x+(i&&i<nx?(q()-.5)*w*.10:0),y+(j&&j<ny?(q()-.5)*H*.05:0),0];}}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){[[P[j][i],P[j][i+1],P[j+1][i]],[P[j][i+1],P[j+1][i+1],P[j+1][i]]].forEach(T=>{const o=new THREE.Color(cols[Math.floor(q()*cols.length)]);T.forEach(p=>{v.push(...p);c.push(o.r,o.g,o.b);});});}g.add(raw(v,c,'lamp'));
  [-.17,.17].forEach(x=>g.add(W(box(w*.04,H*.88,.12),'#2c2a34',{at:[x*w,H*.44,.05]})));for(let j=1;j<6;j++)g.add(W(box(w*(j>4?.7:1),w*.035,.12),'#2c2a34',{at:[0,H*j/6.4,.05]}));return g;}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(9);
  add(sky([[1.0,'#a8705a'],[1.7,'#8c5f68'],[2.4,'#5c4a68'],[3.2,'#3a3556'],[4.8,'#181728']],{side:[['#e08a5a',.6,-3.6,1.9,1.6,.7],['#e0a070',.35,3.6,2.0,1.3,.5]]}));
  [[-3.9,3.1,2.6,.3],[3.8,3.35,2.8,.34],[2.9,2.6,1.6,.16],[-2.9,2.45,1.5,.14]].forEach(([x,y,w,h],i)=>add(cloud(x,y,-108,w,h,'#b07a72','#3c3654',{n:9,seed:i+4,L:[-.3,-.5,.5],base:'#7a5a6a'})));
  add(ridge(-90,x=>1.9+.3*noise(4)(x*1.2,1,4)+.15*Math.abs(x)/3,'#7a5f74','#463f5c',{base:'#9a6a68',seed:3,foot:1.4}));
  /* burning city far away */
  for(let i=0;i<22;i++){const x=(i%2?1:-1)*(2.7+2.4*r()),z=-52,K=k(z),hh=.12+.45*r()*r(),p=at(x,1.62,z);add(flat(box((.08+.12*r())*K,hh*K,.5*K,{top:.9}),'#4a3f58','#2c2840',{at:[p[0],p[1]+hh*K/2,z],seed:i}));}[[-3.1,1.75],[3.4,1.78],[-4.3,1.7]].forEach(([x,y],i)=>add(halo(x,y,-50,.55,.35,'#ff8a3a',.6),smoke([[x,y+.16,.07],[x+.05,y+.32,.10],[x+.14,y+.52,.14],[x+.28,y+.74,.19],[x+.48,y+.96,.24]],-49,'#7a5564','#352c42',{base:'#a85a44',seed:i+2})));
  add(mist(-44,1.5,2.05,'#8a6068',.55,{seed:2}));
  /* cathedral front, broken at the top */
  const Z=-13,K=k(Z),RY=6.05,RR=2.05,topY=x=>10.0-1.2*Math.abs(x)*.55+1.0*N(x*.9,3)+(x>3.4?-1.6:0)+(x<-5.4?-2.2:0)-Math.max(0,Math.abs(x)-7)*1.6;
  const lanc=(x,y,cx)=>Math.abs(x-cx)<.95&&y>1.7&&y<6.2-Math.max(0,Math.abs(x-cx)-.2)*1.2;
  add(wall({x0:-10.5,x1:10.5,y0:0,y1:12,z:Z,s:[1.05,.58],d:.9,out:.16,seed:5,color:q=>ST[Math.floor(q*5)],holes:(x,y)=>Math.hypot(x,y-RY)<RR+.12||lanc(x,y,-4.35)||lanc(x,y,4.35)||y>topY(x)||(Math.abs(x)<1.25&&y<2.5)}));
  /* rose window */
  {const f=group(),q=rng(5);f.add(glow(new THREE.CircleGeometry(RR+.1,32),'#d87a22',{at:[0,0,-.5]}));for(let b=0;b<3;b++)for(let i=0;i<16;i++){const a=(i+(b%2)*.5)/16*6.283,R0=[.45,.98,1.5][b],R1=R0+.44,w=.17*(R0+.2);f.add(glow(plate([[R0,-w*.7],[R1,-w],[R1,w],[R0,w*.7]],.05),['#e8a040','#d87e26','#ffdc98','#c05c1c'][Math.floor(q()*4)],{rot:[0,0,a],at:[0,0,-.32]}));}
    [[2.16,.17,30],[1.46,.06,28],[.94,.06,24],[.42,.06,16]].forEach(([R,t,n])=>f.add(W(ring(R,t,{n,m:4}),'#6e5a4c',{seed:n,at:[0,0,-.15]})));for(let i=0;i<16;i++){const a=i/16*6.283;f.add(W(box(.05,1.62,.12),'#5c4b42',{at:[Math.cos(a)*1.25,Math.sin(a)*1.25,-.2],rot:[0,0,a-1.57]}));}f.add(glow(new THREE.IcosahedronGeometry(.3,0),'#fff3c4',{at:[0,0,-.2],scale:[1,1,.4]}));for(let i=0;i<20;i++){const a=i/20*6.283;f.add(W(box(.62,.34,.5),i%2?'#8a8490':'#77717e',{at:[Math.cos(a)*(RR+.42),Math.sin(a)*(RR+.42),.12],rot:[0,0,a+1.57],seed:i}));}f.position.set(0,RY,Z);add(f);}
  add(halo(0,3.5,Z+1.4,1.3,1.25,'#ff9a34',.32),halo(0,3.5,Z+1.6,2.3,2.0,'#ff9a34',.18));
  [[-4.35,['#e03a3a','#ff6a4a','#b01f34','#ff9a5a','#c82a3a'],'#ff4a3a',3],[4.35,['#3a8ae0','#6ac4ff','#1f58b8','#a0e4ff','#2a70d0'],'#4aa0ff',5]].forEach(([x,c,hc,s])=>{const w=lancet(1.7,3.3,c,s);w.position.set(x,1.75,Z-.35);add(w,arch([x,1.75,Z+.1],1.75,3.3,.32,.55,'#8a8490',{legs:true,pointed:.62,n:9,seed:s,legN:6}),halo(x/K,1.95+(4.0-1.95)/K,Z+1.2,.8,1.05,hc,.36));add(spot(x*.86,Z+4,1.8,3.2,hc,.32,.03),lamp([x,2.6,Z+2.6],hc,22,9));});
  /* gate, dark, with a broken arch */
  add(arch([0,0,Z+.2],2.3,1.55,.5,.9,'#8a8490',{pointed:.5,n:9,seed:8}),slab(3,3.4,.3,'#2c2836',[0,1.5,Z-1.2]));
  /* buttress pillars, one snapped */
  [[-2.75,8.6,0],[2.75,8.9,0],[-6.6,7.2,1],[6.6,4.6,1]].forEach(([x,H,b],i)=>add(pillar([x,0,Z+.75],H,.44,'#807b88',{seed:i+3,drums:6,broken:b})));
  /* ruined side walls coming forward */
  [-1,1].forEach(s=>{const m=wall({x0:0,x1:9,y0:0,y1:6,z:0,s:[.95,.55],d:.8,out:.12,seed:11+s,color:q=>ST[Math.floor(q*5)],holes:(x,y)=>y>5.2-x*.42+1.0*N(x*1.3+s,2)||(Math.abs((x%3.2)-1.6)<.62&&y>1&&y<3.1)});m.rotation.y=-s*1.45;m.position.set(s*6.6,0,Z+(1));add(m);});
  add(mist(Z+1.2,1.05,1.75,'#8a7f90',.42,{seed:6}));add(beam([0,3.3],[-.9,.9],1.7,2.6,Z+2,'#ffc868',.17),beam([0,3.3],[1.0,.9],1.4,2.2,Z+2.2,'#ffc868',.13));
  /* ground: broken paving in trampled earth */
  const h=(x,z)=>free0(x,z,1.7,4)*(.18*N(x*.7,z*.7,2)+.42*smooth(2.6,6,Math.abs(x)));
  add(terrain({h:(x,z)=>h(x,z)-.03,z1:-46,cols:46,rows:66,jit:.05,color:(x,z)=>mix(mix(EA,EB,smooth(-.3,.4,N(x*.8,z*.8))),'#6a6a4c',.45*smooth(.15,.6,N(x*1.4+5,z*1.4)))}));
  add(paving({x0:-3.4,x1:3.4,z0:5.4,z1:-12,s:[.78,.52],gap:.028,grow:.03,seed:7,h:.14,bump:.02,color:(q)=>mix(ST[Math.floor(q*5)],'#4a4448',.25),inside:(x,z)=>N(x*.9,z*.9+20)>-.42+.62*smooth(1.0,3.6,Math.abs(x))}));add(spot(0,-5,2.2,3.4,'#ffb450',.24,.05));
  /* rubble */
  [[-3.5,-3.2],[3.6,-3.6],[-4.6,-.6],[4.6,-1.0],[-2.3,-7.5],[2.6,-7.8]].forEach(([x,z],q)=>{for(let i=0;i<13;i++){const a=r()*6.283,d=1.1*Math.sqrt(r()),s=.16+.3*r();add(W(i%3?box(s*1.7,s*.95,s*1.1,{top:.9}):rock(s*.8,i,.25),ST[i%5],{at:[x+Math.cos(a)*d,h(x,z)+(1.1-d)*.32,z+Math.sin(a)*d*.7],rot:[(r()-.5)*.9,r()*3,(r()-.5)*.9],seed:i}));}});
  {const p=group();for(let i=0;i<3;i++)p.add(W(loft([{y:i*.72,rx:.36,rz:.36},{y:i*.72+.68,rx:.35,rz:.35}],{n:10,jag:.03,seed:i}),'#7f7a88',{seed:i}));p.position.set(-4.0,.42,-1.5);p.rotation.set(0,.35,-1.5);add(p);}
  /* arms of the fallen */
  [[-1.95,-1.5,1.7,.14,.18],[-2.75,-.7,1.5,-.1,-.24],[2.35,-1.6,1.75,.1,-.16],[3.2,-.6,1.4,.1,.3],[-1.65,-4.6,1.6,.1,.1],[1.8,-5.0,1.6,0,.22],[-3.2,-5.4,1.7,.1,-.2],[3.9,-3.0,1.6,.1,.12]].forEach(([x,z,l,a,b],i)=>add(sword([x,h(x,z),z],l,[a,b],{yaw:(r()-.5)*1.4,seed:i,hilt:i%3?'#8a6a34':'#6d6a70'})));
  [[-3.05,-1.9,3.0,.05,.16],[-3.4,-1.6,2.7,.0,-.14],[2.95,-2.4,2.9,.05,-.12],[4.3,-1.8,2.6,0,.2],[2.2,-3.6,2.3,0,.34]].forEach(([x,z,l,a,b],i)=>add(spear([x,h(x,z),z],l,[a,b],{seed:i})));
  add(shield([-2.55,.42,.05],.42,[-.5,.35,.12],'#8f2f30',{seed:3}),shield([2.7,.40,-.35],.42,[-.55,-.4,-.2],'#2f5a94',{seed:5}),shield([3.3,.1,1.2],.36,[-1.35,.2,.6],'#8f2f30',{seed:6,round:true,trim:'#a8853e'}),shield([-3.4,.12,1.1],.34,[-1.35,0,.3],'#2f5a94',{seed:7}));
  [[-2.2,.75,.17,.5],[2.35,.55,.16,-.6],[-3.0,-.15,.16,.2]].forEach(([x,z,s,a],i)=>add(skull([x,h(x,z)+s*.45,z],s,[-.2,a,.15],i+2)));
  /* torn banners on poles */
  [[-2.35,-3.0,3.7,'#a8302e',.07,1],[2.5,-3.4,3.9,'#2f62a8',-.10,-1]].forEach(([x,z,H,c,t,s],i)=>{const q=group(W(tube([[0,-.2,0,.045],[0,H,0,.035]],{n:6}),'#4f3a2a'),metal(gem(.09,2),'#b9924a',{at:[0,H+.12,0]}),W(tube([[-.1*s,H-.12,0,.028],[-s*1.0,H-.06,0,.022]],{n:5}),'#4f3a2a'));const f=W(cloth(.85,1.75,{nx:5,ny:6,torn:.32,bow:.08,flare:.08,wave:.09,seed:i+3}),c,{seed:i,grad:.35});f.position.set(-s*.55,H-.12,.02);q.add(f,metal(plate([[0,.2],[.07,.07],[.2,0],[.07,-.07],[0,-.2],[-.07,-.07],[-.2,0],[-.07,.07]],.02),'#d8b060',{at:[-s*.55,H-.75,.10]}));q.position.set(x,h(x,z),z);q.rotation.z=t;add(q);});
  /* small fires */
  [[-3.9,-3.9,.6],[3.4,-4.6,.5]].forEach(([x,z,s],i)=>add(flame([x,h(x,z)+.35,z],s,{seed:i+3}),halo(x/k(z),1.95+(h(x,z)+.75-1.95)/k(z),z+.4,.6,.6,'#ff7a2a',.42),lamp([x*.9,1,z+.5],'#ff8a3a',7,4)));
  add(meadow(150,q=>{const z=3-9*q(),x=(q()-.5)*2*(3.2+(8-z)*.5);if(Math.hypot(x,z)<1.4||N(x*.9+2,z*.9)<.02)return null;return [x,z,.1+.16*q(),h(x,z)-.03];},()=>'#6a6a4c',{seed:5,n:6,r:.12,tip:'#a09a70'}));
  for(let i=0;i<40;i++){const z=3-9*r(),x=(r()-.5)*8;if(Math.hypot(x,z)<1.6)continue;add(W(rock(.05+.1*r()*r(),i,.3),ST[i%5],{at:[x,h(x,z)+.02,z],seed:i}));}for(let i=0;i<40;i++)add(glow(gem(.009+.012*r(),1.4),r()<.5?'#ffc05a':'#ff7f3a',{at:at(-3.3+6.6*r(),.8+2.6*r(),-1-6*r())}));
  return {root:g};}
