/* The Clutter Colossus: a canyon dug through everything that was ever "for later". It sleeps on a heap of mattresses at the end */
import {K,B,root,put,sk,skel,pile,helm,stuck,shield,bone} from './_small2.js';
const {W,metal,glow,mix,box,at,k}=K;
export const look={key:['#9fe0d2',2.3,[1.4,5.2,-4.6]],fill:['#c0b4a4',2.0,[-2.4,3.4,5]],rim:['#7fd8c8',1.6,[3.4,3,-4]],rim2:['#4d8f94',1.4,[-4,2,-4]],sky:'#47605f',ground:'#1c1512',hemi:.8,exp:1.0,amb:'#141312',edge:'#24403e',haze:['#1c4444',11,30],bloom:.7,top:.35,low:.5,reach:14};
const CO=['#5a4030','#3f2d24','#6b5138','#33504e','#5a2f29','#4b5240','#6d6350','#3c4252'];
function junk(r,w,h,d,seed){const t=Math.floor(r()*9),c=CO[Math.floor(r()*8)],c2=mix(c,'#0a0808',.45),g=K.group(),A=(...m)=>g.add(...m),F=d/2;
  if(t<2){A(W(box(w,h,d),c,{seed}));for(const y of [-1,1])A(W(box(w*1.03,h*.12,d*1.03),c2,{at:[0,y*h*.43,0],seed}));A(B.bar([-w*.44,-h*.36,F+.01],[w*.44,h*.36,F+.01],.045,'#4a3627'));}
  else if(t<4){A(W(box(w,h,d),c,{seed}));const n=2+Math.floor(r()*2);for(let i=0;i<n;i++){const o=r()<.35?.25*r()+.1:.02,y=-h/2+h*(i+.5)/n;A(W(box(w*.88,h/n*.8,.1+o),mix(c,'#fff',.05),{at:[0,y,F+o/2],seed:i}),metal(K.gem(.05,.8),'#8a7040',{at:[0,y,F+o+.07]}));if(o>.15&&r()<.7)A(W(K.cloth(w*.4,.35+r()*.3,{seed}),['#6a2d28','#7d7460','#2f4d50'][i%3],{at:[(r()-.5)*w*.4,y+h/n*.3,F+o+.06]}));}}
  else if(t===4){for(let i=0,y=-h/2;y<h/2-.05;i++){const q=.1+r()*.09;A(put(B.book(w*(.7+r()*.25),q,d*.8,CO[Math.floor(r()*8)],{seed:i}),[(r()-.5)*.12,y+q/2,0],[0,(r()-.5)*.5,0]));y+=q;}}
  else if(t===5){A(W(K.loft([{y:-h/2,rx:w*.36,rz:w*.36},{y:0,rx:w*.46,rz:w*.46},{y:h/2,rx:w*.36,rz:w*.36}],{n:9}),c,{seed}));for(const y of [-.28,.28])A(metal(K.ring(w*.44,.035,{n:9}),'#4c4d52',{at:[0,y*h,0],rot:[1.57,0,0]}));}
  else if(t===6){for(let i=0;i<3;i++)A(put(W(box(w*1.15,h*.27,d*1.1),['#7a705c','#5d6470','#6e4a44'][(i+seed)%3],{seed:i,jit:.1}),[(r()-.5)*.2,(i-1)*h*.32,0],[0,(r()-.5)*.25,(r()-.5)*.1]));}
  else if(t===7){A(W(box(w*.95,h*1.1,.14),c2,{seed}),W(box(w*.75,h*.85,.1),'#202527',{at:[0,0,.06],seed}));for(const x of [-1,1])A(W(box(.12,h*1.15,.2),'#7a6238',{at:[x*w*.44,0,0]}));A(W(box(w,.12,.2),'#7a6238',{at:[0,h*.53,0]}));}
  else{A(W(box(w*.6,h*1.2,d*.7),c,{seed}),W(box(w*.72,.14,d*.8),c2,{at:[0,h*.6,0]}),W(K.poly(Array.from({length:9},(_,i)=>[Math.cos(i*.698)*w*.23,Math.sin(i*.698)*w*.23])),'#948b70',{at:[0,h*.34,d*.36]}),B.bar([0,h*.34,d*.37],[w*.1,h*.44,d*.37],.018,'#111'),B.bar([0,h*.34,d*.37],[0,h*.5,d*.37],.014,'#111'));}
  return g;}
const chairs=(g,p,rot,s,c='#4a3324')=>{const o=K.group(W(box(.9,.1,.85),c,{at:[0,.8,0]}));for(const x of [-.38,.38])o.add(B.bar([x,.8,.36],[x*1.1,0,.42],.06,c),B.bar([x,0,-.45],[x,1.9,-.4],.06,c));for(let i=0;i<3;i++)o.add(B.bar([-.38,1.1+i*.3,-.4],[.38,1.1+i*.3,-.4],.045,c));g.add(put(o,p,rot,s));};
export function build(){const g=root(),r=K.rng(10);
  g.a(K.sky([[0,'#1d4846'],[1.6,'#4f9488'],[2.6,'#2d6260'],[3.6,'#12302f'],[5,'#060e0f']],{side:[['#b8efdc',.75,.35,2.5,.9,1.3]]}));
  g.a(K.terrain({z1:-16,seed:3,h:(x,z)=>K.free0(x,z,1.9,3.4)*(.18*Math.sin(x*3+z*2)+.12)+Math.max(0,-z-4.5)*.22,color:(x,z,y,s,q)=>mix('#2c231d',q<.3?'#40342a':'#1e1a18',q)}));
  /* the canyon: junk stacked far too high on both sides, leaning in */
  for(const s of [-1,1])for(let z=2.4;z>-13;z-=1.12)for(let c=0;c<4;c++){const x0=(2.0+Math.max(0,-z)*.10+c*1.08+(r()-.5)*.35)*s;if(z>.8&&c<1)continue;const H=(c===0?1.0+r()*1.3:c===1?2.6+r()*1.5:5+c*1.4+r()*1.5)*(1+Math.max(0,-z)*.05);let y=0,i=0;while(y<H){const w=.8+r()*.5,h=.45+r()*.65,q=junk(r,w,h,.85+r()*.3,Math.floor(r()*99));put(q,[x0-s*y*.11+(r()-.5)*.25,y+h/2,z+(r()-.5)*.3],[(r()-.5)*.14,-s*(.35+r()*.5)+(r()<.15?.8:0),(r()-.5)*.2+s*.03*i]);g.a(q);y+=h*.93;i++;}if(r()<.3)chairs(g,[x0-s*y*.11,y-.1,z],[r()*2-1,r()*6,r()*2-1],.8);}
  /* bed of mattresses and a wardrobe that fell across the gap like a lintel */
  for(let i=0;i<9;i++)g.a(put(W(box(3.2-(i%3)*.4,.34,1.5),['#5f5a50','#4b5260','#5c3f3b'][i%3],{seed:i,jit:.12}),[(r()-.5)*.9,.95+i*.27,-7.6-(i%2)*.5],[.12,(r()-.5)*.7,(r()-.5)*.25]));
  g.a(put(K.group(W(box(1.5,8.6,1.3),'#33251e',{jit:.1}),...[-1,1].map(s=>W(box(1.25,3.6,.12),'#443127',{at:[0,s*2.0,.68]})),...[-1,1].map(s=>W(box(.9,2.9,.1),'#2a1e19',{at:[0,s*2.0,.75]}))),[.2,7.6,-6.2],[.1,0,1.42]));
  for(let i=0;i<9;i++){const x=-3+i*.75+r()*.3,y=6.9-Math.abs(x)*.05;g.a(B.chain([[x,y,-5.4],[x+.1,y-.8-r()*1.6,-5.4]],.2,'#3c3d40'));if(i%3===0)chairs(g,[x,y-3.1,-5.4],[.3,i,.4],.7);}
  g.a(K.halo(.2,2.5,-6.6,1.6,1.7,'#7fdcc8',.34),K.beam([.5,4.6],[-.1,.9],.5,2.6,-4.6,'#8fe8d4',.20));
  /* whoever came to tidy up */
  g.a(put(skel('sit','#b5a888',3),[-2.2,.0,.6],[0,.7,.05],1.05),put(helm('#6a7078'),[-1.75,.0,1.25],[-.5,.6,.9]),stuck([-2.75,0,1.5],1.35,.3,.5),put(B.bar([0,-1,0],[0,1.1,0],.035,'#6d5134'),[2.0,.55,1.1],[.9,.2,1.1]));
  for(let i=0;i<9;i++)g.a(B.bar([2.75+(i-4)*.045,.95,1.02],[2.75+(i-4)*.07,.5,1.12],.022,'#77694a'));
  g.a(bone([2.35,.1,.7],[2.0,.62,1.0],.04),...[0,1,2,3].map(i=>bone([2.0,.62,1.0],[1.86+i*.07,.86-(i%2)*.04,1.06],.016)));
  g.a(K.mist(-9,1.1,2.4,'#4f9a8e',.35,{seed:4}),K.mist(-3.4,.5,1.1,'#2f6460',.3,{seed:6}));
  for(let i=0;i<46;i++){const a=r()*6.28,q=1.7+r()*1.7,x=Math.cos(a)*q*1.1,z=Math.sin(a)*q;g.a(put(i%3?B.page(.26,.34,{seed:i,lines:3,color:'#7d745c'}):B.book(.34,.1,.26,CO[i%8],{seed:i}),[x,.05,z],[i%3?-1.45:0,r()*6,0]));}
  for(let i=0;i<40;i++)g.a(glow(K.gem(.012+.012*r(),1),'#a8f0dc',{at:at(-2.6+5.2*r(),.6+3.2*r(),-4*r())}));
  g.a(K.lamp([.3,3.2,-5.6],'#8fe8d4',26,9));return {root:g};}
