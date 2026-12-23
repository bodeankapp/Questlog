/* Starfall: a high plateau above the clouds, a rain of falling stars, a fresh crater with a burning star in it. */
import {THREE,rng,rock,gem,loft,group,W,glow,flat,sky,stars,halo,mist,cloud,ridge,terrain,meadow,tuft,boulder,noise,mix,smooth,free0,at,k,spot,lamp,beam,motes,live,pebbles,box,plate,tube} from './_kit.js';
import {S,meteor,shard,crust} from './_D.js';
const N=noise(9),A='#3d4a80',B='#2c3868',C='#5d6aa0',GR='#4a7a94';
export const look={key:['#c3c8ff',2.7,[4.4,5.2,-4.2]],fill:['#e6c8ff',2.15,[-4,3.6,5]],rim:['#a9c4ff',3,[3.8,3.4,-4.2]],rim2:['#ff8fe0',2.4,[-4,2.6,-4]],sky:'#9a90e0',ground:'#34487a',hemi:.95,exp:1.1,amb:'#4b4470',edge:'#7a62b0',shade:['#0a0620',.6],pool:.6,haze:['#5a4a9a',10,46],top:.36,low:.42};
const col=(x,z)=>mix(mix(A,B,smooth(-.3,.5,N(x*.6,z*.6))),C,smooth(.15,.6,N(x*1.6+9,z*1.6)));
export function near(){const o=pebbles(12,['#4c5890','#3a4478','#6a78ac'],{seed:6});[[-.95,.7,.17],[.5,1.12,.15],[-1.15,-.1,.19],[1.1,-.5,.18],[-.35,1.2,.13]].forEach(([x,z,h],i)=>o.push(tuft(x,z,h,GR,{n:7,seed:i+2,r:.11,tip:'#9fc0e6',kind:'matte'})));return live(o,motes(13,{color:['#dfe6ff','#ffd0f4','#9fd0ff'],size:.013,box:[2.6,3.2,1.5],dir:[-.03,-.10,0],wob:.12,seed:8,flick:1.5}));}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(7);
  add(sky([[.9,'#c08ae0'],[1.6,'#9a6fd6'],[2.2,'#6a4fbe'],[2.9,'#3d3296'],[3.7,'#221c66'],[4.8,'#100c3a']],{jit:.02,side:[['#ff9ad8',.62,-2.4,2.5,1.5,.6],['#e06ad8',.60,-.9,3.0,1.3,.55],['#a04fe0',.55,.6,3.5,1.6,.55],['#4f7cff',.55,2.6,2.7,1.5,.8],['#5fd0ff',.35,3.2,2.2,1.0,.45]]}));
  for(let i=0;i<22;i++){const u=i/21,x=-4.6+u*8.4+(r()-.5)*.4,y=2.05+u*1.9+.25*Math.sin(i*1.9);add(halo(x,y,-116,.5+.55*r(),.16+.22*r(),['#ff9fe0','#b98cff','#7fa8ff'][i%3],.16+.12*r()));}
  add(stars(340,{y0:1.9,size:.012}));[[-2.35,3.35,.05],[1.35,3.75,.04],[2.9,3.2,.05],[-3.6,2.6,.045],[-1.25,2.55,.035]].forEach(([x,y,s])=>{const K=k(-110);add(glow(plate([[0,s*2.4*K],[s*.35*K,s*.35*K],[s*2*K,0],[s*.35*K,-s*.35*K],[0,-s*2.4*K],[-s*.35*K,-s*.35*K],[-s*2*K,0],[-s*.35*K,s*.35*K]],.1),'#ffffff',{at:at(x,y,-110)}),halo(x,y,-109,.35,.35,'#a9b8ff',.5));});
  /* falling stars, all from the upper right */
  [[-2.75,2.62,-.55,3.95,.060,'#cfe4ff'],[1.38,2.75,2.75,3.85,.045,'#ffd9f4'],[-3.7,3.2,-2.7,3.95,.03,'#bcd0ff'],[2.55,2.25,3.35,2.95,.026,'#d6e2ff'],[-1.55,3.55,-.9,4.05,.022,'#ffe0f8'],[-1.35,2.18,-.85,2.6,.018,'#ffffff'],[3.55,3.35,4.4,4.1,.03,'#cfdcff'],[1.15,3.55,1.62,3.95,.02,'#ffffff'],[-4.3,2.3,-3.5,2.95,.026,'#ffcff0']].forEach(([a,b,c,d,w,q])=>add(meteor(a,b,c,d,w,q),halo(a,b,-104,w*7,w*7,q,.65)));
  const R=noise(3);add(ridge(-96,x=>1.95+.5*Math.pow(Math.max(0,R(x*.9+4,2,4)+.25),1)+.55*Math.exp(-((x-2.5)**2)/.35)+.3*Math.exp(-((x+3.6)**2)/.5),'#a48ae8','#5a49a8',{base:'#a67ad8',L:[.7,.6,.3],seed:4,foot:1.4,n:70}));
  add(mist(-92,1.62,2.05,'#c492ea',.6,{seed:5}));
  [[-3.4,1.60,-80,4.2,.34],[1.0,1.56,-76,4.6,.30],[4.0,1.62,-72,3.4,.36],[-1.2,1.46,-60,5.0,.30],[3.0,1.42,-52,4.4,.32],[-4.0,1.40,-48,3.8,.34],[.4,1.28,-42,5.4,.28]].forEach(([x,y,z,w,h],i)=>add(cloud(x,y,z,w,h,mix('#d9a8f4','#8f86ea',i/7),mix('#7a5cc6','#4a40a0',i/7),{n:14,seed:i+3,L:[.5,.8,.3],base:mix('#8a68d0','#5548ac',i/7)})));
  add(ridge(-44,x=>.9+1.6*Math.exp(-((x+2.2)**2)/.10)+1.15*Math.exp(-((x+2.75)**2)/.09)+.8*Math.exp(-((x-3.3)**2)/.16),'#6a5cc0','#322a78',{base:'#7a62c8',L:[.7,.6,.3],seed:8,foot:.7,n:130,baseTo:.4}));
  add(mist(-34,1.24,1.62,'#8a70d8',.55,{seed:9}));
  const CX=2.55,CZ=-3.4,crater=(x,z)=>{const d=Math.hypot(x-CX,z-CZ);return .34*Math.exp(-((d-1.35)**2)/.12)-.42*smooth(1.25,.2,d);},h=(x,z)=>free0(x,z,1.7,4)*(.2*N(x*.5,z*.5,2)+.16*smooth(2.5,6,Math.abs(x)))+crater(x,z)-Math.pow(Math.max(0,-z-9),1.7)*.2;
  add(terrain({h:(x,z)=>h(x,z)-.03,z1:-22,cols:46,rows:70,jit:.05,color:(x,z)=>{const d=Math.hypot(x-CX,z-CZ);return mix(mix(col(x,z),'#6fd0ff',.55*smooth(1.1,.1,d)),'#2c2856',.4*smooth(.4,.1,Math.abs(d-1.9)));}}));
  add(crust({z1:-13,s:.95,gap:.05,h,seed:8,bump:.03,stretch:1.0,ok:(x,z)=>N(x*.7+3,z*.7)>-.12&&Math.hypot(x-CX,z-CZ)>1.75,color:(x,z,q)=>mix(mix(col(x,z),'#7a86b8',.35),'#2a3260',.35*q)}));
  /* the star that fell */
  add(glow(new THREE.IcosahedronGeometry(.30,0),'#dff6ff',{at:[CX,.12,CZ],rot:[.4,.6,.2]}));for(let i=0;i<13;i++){const a=i*2.4,d=.35+.6*r();add(shard([CX+Math.cos(a)*d,h(CX+Math.cos(a)*d,CZ+Math.sin(a)*d)-.03,CZ+Math.sin(a)*d],[Math.cos(a)*.8,1,Math.sin(a)*.6],.28+.4*r(),.06+.04*r(),'#6fb8f4',{seed:i,tip:'#f0fbff'}));}
  add(beam([1.95,.95],[4.6,4.4],.10,.5,-3.9,'#8fc4ff',.30));add(lamp([CX,.75,CZ],'#7fc8ff',22,7),halo(1.9,.95,-3,1.1,1.0,'#5fb4ff',.62),halo(1.9,.85,-2.9,.35,.35,'#e8fbff',.8),spot(CX,CZ+.4,2.4,1.7,'#5aaeff',.35));
  /* old stone ring */
  [[-1.98,-3.6,2.2,.50,.05],[-3.0,-3.0,2.7,.62,-.07],[-3.95,-4.8,2.5,.6,.10],[-1.55,-6.4,2.0,.55,-.12],[3.9,-6.6,2.9,.7,.06],[2.0,-8.2,2.2,.6,-.05]].forEach(([x,z,H,w,t],i)=>{const m=group(W(loft([{y:-.3,rx:w,rz:w*.55},{y:H*.5,rx:w*.9,rz:w*.5},{y:H*.93,rx:w*.72,rz:w*.42},{y:H,rx:w*.4,rz:w*.25,x:.1*w}],{n:7,jag:.09,seed:i+3}),'#5a669e',{seed:i,jit:.13,grad:.3}));
    {/* a star picture: dots joined by fine lines */const pt=[[[0,.74],[-.42,.60],[.38,.52],[-.10,.40],[.30,.24]],[[-.30,.70],[.28,.66],[.02,.52],[-.34,.36],[.24,.30]],[[.05,.76],[.05,.58],[-.36,.46],[.40,.44],[.05,.26]]][i%3].map(([a,b])=>[a*w,b*H,w*(.53+.02*b)]);pt.forEach((p,n)=>{m.add(glow(gem(w*(n%2?.055:.085),1.2),'#d8ecff',{at:p}));if(n)m.add(glow(tube([[...pt[n-1],w*.014],[...p,w*.014]],{n:3}),'#6fa8ee'));});}m.position.set(x,h(x,z),z);m.rotation.set(0,-x*.12,t);add(m);add(halo((x)/k(z),CY(H*.5,z),z+.6,.32,.5,'#6a9cff',.20));});
  add(W(loft([{y:0,rx:.55,rz:.3},{y:1.7,rx:.45,rz:.28},{y:1.9,rx:.2,rz:.15}],{n:7,jag:.1,seed:4}),'#525e92',{at:[-3.9,.2,-1.1],rot:[0,.4,1.45]}));
  for(let i=0;i<34;i++){const z=2.6-10*r(),x=(r()-.5)*2*(3+(8-z)*.4);if(Math.hypot(x,z)<1.7||Math.hypot(x-CX,z-CZ)<1)continue;const s=.06+.22*r()*r();add(boulder(s,'#4e5a8c',{seed:i,at:[x,h(x,z)+s*.2,z]}));}
  add(meadow(190,q=>{const z=3.2-8.5*q(),x=(q()-.5)*2*(3.2+(8-z)*.5);if(Math.hypot(x,z)<1.35||Math.hypot(x-CX,z-CZ)<1.7||N(x*.8,z*.8+3)<.0)return null;return [x,z,.09+.14*q(),h(x,z)-.01];},()=>GR,{seed:4,n:7,r:.13,tip:'#9fc0e6'}));
  return {root:g};}
const CY=(y,z)=>1.95+(y-1.95)/k(z);
