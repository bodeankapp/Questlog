/* Endless Summer: the sunstone sphinx. He should have risen from his sun dial weeks ago, and he is melting where he lies. */
import {THREE,C,rng,loft,geo,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cracks,hull,poly,oval,fur} from '../bosskit.js';
import {crag,chain,fissures,block} from './_big1.js';
import {drip,orient,spline,V} from './_mayjun.js';
export const accent='#ffb52e';
const A=accent,HOT='#fff0b0',DEEP='#ff7a1c',S1='#b48a6c',S2='#8c6250',S3='#d8b691',S4='#6b4438',GO='#f0a92c',GO2='#c67a1e',T1='#6f5560',T2='#574250',T3='#8d6f70',TEAL='#2f8580',DK='#3a241c',BN='#f0dfb8';
const strata=(k=1)=>(x,y,z,q)=>{const b=Math.sin(y*7*k+x*1.2+q*.8);return b>.72?S3:b<-.72?S2:null;};
const slate=(x,y,z,q)=>q>.7?T3:q<.3?T2:null,dial=(g,o={})=>fur(g,T1,slate,{jit:.12,grad:.3,...o});
const stone=(g,o={})=>fur(g,S1,strata(o.k),{jit:.12,grad:.3,...o});
/* ray of the mane: a ridged blade along +y */
function ray(l,w,c,{seed=1,glow=true}={}){const g=group(mesh(geo((()=>{const P=[[-w*.55,0,0],[-w,l*.3,0],[0,l,0],[w,l*.3,0],[w*.55,0,0]],m=[0,l*.3,w*.5],b=[0,l*.3,-w*.4],v=[];for(let i=0;i<4;i++)v.push(...P[i],...P[i+1],...m,...P[i],...b,...P[i+1]);v.push(...P[4],...P[0],...m);return v;})()),c,{kind:'metal',seed,jit:.13,grad:-.25}));if(glow)g.add(mesh(poly([[-w*.12,l*.1],[-w*.16,l*.38],[0,l*.78],[w*.16,l*.38],[w*.12,l*.1]]),A,{kind:'glow',at:[0,0,w*.42],rot:[-w*.42/(l*.75),0,0]}));return g;}
function shell(s,c,seed=1){const g=group(),n=7,v=[];for(let i=0;i<n;i++){const a=-.95+1.9*i/n,b=-.95+1.9*(i+1)/n,m=(a+b)/2,p=(q,k,z)=>[Math.sin(q)*k,-Math.cos(q)*k+.12,z];v.push(...p(0,.1,.02),...p(a,1,.0),...p(m,1.08,.2),...p(0,.1,.02),...p(m,1.08,.2),...p(b,1,.0));}g.add(mesh(geo(v.map(x=>x*s)),c,{seed,jit:.18,grad:.2}),mesh(gem(.17*s,.8),GO,{kind:'metal'}));return g;}
export function build(){const root=group(),r=rng(7),add=(...m)=>root.add(...m);
  /* ---- the sun dial he lies on ---- */
  const D=group();D.add(dial(loft([{y:-.02,rx:2.4,rz:2.2},{y:.32,rx:2.45,rz:2.25},{y:.4,rx:2.35,rz:2.15}],{n:18,jag:.02,seed:3}),{}),dial(loft([{y:.38,rx:2.05,rz:1.9},{y:.86,rx:2.1,rz:1.95},{y:.98,rx:2.0,rz:1.85}],{n:16,jag:.025,seed:5}),{seed:3}));
  D.add(mesh(new THREE.CylinderGeometry(2.13,2.13,.09,16),GO,{kind:'metal',at:[0,.72,0],scale:[1,1,.93]}));
  for(let i=0;i<24;i++){const a=i/24*6.283+.13,big=i%3===0;if(i===5||i===17)continue;D.add(place(mesh(box(big?.13:.08,.26,.06),big?A:GO2,{kind:big?'glow':'metal'}),[Math.sin(a)*2.43,.17,Math.cos(a)*2.24],[0,a,0]));}
  for(let i=0;i<16;i++){const a=(r()-.5)*4.4,q=2.25+.3*r();D.add(mesh(rock(.13+.17*r(),i+2,.28),[T1,T2,T3][i%3],{at:[Math.sin(a)*q,.06+.05*r(),Math.cos(a)*q*.93],rot:[r()*3,r()*3,0],seed:i}));}
  /* cracks with light, molten stone running over the edge */
  for(const [a,l] of [[-.55,.8],[-.38,.5],[.18,.95],[.32,.55],[.95,.85],[1.1,.5],[-1.05,.6]])D.add(drip([Math.sin(a)*2.12,.98,Math.cos(a)*1.98],l,.12,a>0?A:DEEP,{lean:[Math.sin(a)*.28,Math.cos(a)*.28]}));
  /* a smaller dial leaning on the step: hour rays, numberless marks and its bronze hand */
  const d2=group(mesh(new THREE.CylinderGeometry(.72,.78,.16,14),S3,{rot:[1.57,0,0],jit:.12}),mesh(ring(.64,.05,{n:18,m:4}),GO,{kind:'metal',at:[0,0,.09]}),mesh(gem(.1,.9),HOT,{kind:'glow',at:[0,-.12,.12]}));for(let i=0;i<9;i++){const a=-1.75+i*.4375,l=i%2?.34:.44;d2.add(mesh(box(.06,l*.62,.05),i%2?GO2:DEEP,{kind:i%2?'metal':'glow',at:[Math.sin(a)*.4,-.1+Math.cos(a)*.4,.09],rot:[0,0,-a]}));}d2.add(place(mesh(plate([[0,0],[.52,0],[0,.5]],.05,{bevel:.01}),TEAL,{kind:'metal'}),[0,-.14,.1],[0,-1.57,0]));D.add(place(d2,[.12,.66,2.33],[-.3,.05,.12],.98));
  add(D);
  /* gnomon: the broken shadow hand of the dial, his throne back */
  const G=group(mesh(plate([[-.6,0],[1.05,0],[.88,2.6],[.62,2.5],[.55,3.6],[.3,3.35],[.18,4.15]],.3,{bevel:.05}),T1,{seed:4,jit:.13}),mesh(tube([[-.62,0,0,.09],[.16,4.2,0,.07]],{n:4}),GO,{kind:'metal'}));for(let i=0;i<4;i++)G.add(mesh(box(.42-.04*i,.07,.34),GO2,{kind:'metal',at:[.55+.02*i,.6+i*.55,0]}));add(place(G,[.75,.9,-1.6],[0,.5,.02],1.12));
  /* ---- body ---- */
  add(stone(crag(1.02,4),{at:[1.02,1.85,-.75],scale:[.8,1.05,1.1]}),stone(crag(.95,7),{at:[-.95,1.8,-.8],scale:[.75,1.0,1.1]}));
  const T=[[.0,1.95,-1.4,.85],[0,2.25,-.6,.98],[0,2.8,.15,1.08],[0,3.55,.45,.92],[0,4.1,.55,.7]];add(stone(tube(spline(T,10),{n:11,jag:.05,seed:3}),{seed:3}));
  for(const s of [-1,1]){/* hind paw */add(limb([[s*1.35,1.5,-.2,.44],[s*1.55,1.2,.5,.34]],S2,{seed:4}));add(place(paw(s,3),[s*1.5,1.0,.75],[0,s*.35,0],.75));
    add(stone(crag(.72,9+s),{at:[s*.88,3.05,.35],scale:[.82,1.15,.95],rot:[0,0,s*.25]}));}
  function paw(s,sd){const g=group(stone(crag(.5,sd),{scale:[1.05,.62,1.1],at:[0,.2,0]}));for(let i=0;i<4;i++){const x=(i-1.5)*.27;g.add(mesh(crag(.21,sd+i),i%2?S1:S3,{at:[x,.15,.45-Math.abs(i-1.5)*.05],scale:[.8,.85,1.25],seed:i}),horn([x,.16,.64-Math.abs(i-1.5)*.05],[x*.3,.1,1],.42,.09,i===1?HOT:'#4a2c20',{curl:[0,-.65,0],rings:4,kind:i===1?'glow':'matte'}));}return g;}
  /* left fore leg planted on the dial's edge, pushing him up */
  const F1=[[-.92,3.0,.6,.56],[-1.22,2.05,.85,.44],[-1.18,1.3,1.35,.36]];add(stone(tube(spline(F1,7),{n:9,jag:.06,seed:5}),{seed:5}),place(paw(-1,5),[-1.18,.95,1.55],[.02,-.12,0],1.12));
  /* right fore leg raised to strike */
  const F2=[[.95,3.0,.6,.56],[1.7,2.25,1.05,.44],[1.85,2.62,1.75,.34]];add(stone(tube(spline(F2,8),{n:9,jag:.06,seed:6}),{seed:6}));
  const P2=paw(1,6);add(place(P2,[1.88,2.8,1.85],[-.8,-.05,-.08],1.12));
  for(const [x,y,z,l] of [[1.6,2.0,1.1,.6],[1.8,1.98,1.2,.36],[1.75,2.55,2.0,.5],[-1.35,1.85,1.15,.45],[.55,2.0,1.25,.5]])add(drip([x,y,z],l,.09,A));
  for(const [x,y,z] of [[-1.25,2.05,.85],[1.7,2.25,1.05]])add(mesh(new THREE.CylinderGeometry(.5,.46,.26,9),GO,{kind:'metal',at:[x,y,z],rot:[x<0?.35:.1,0,x<0?.1:-.6]}));
  /* light breaking out of the hide */
  add(fissures(T.map(p=>p),0,A),fissures(spline(T,16).slice(5),9,A,{t:.055,face:[0,.1,1],push:1.05,len:6,spread:.9}),fissures(spline(F1,12),4,A,{t:.04,push:1.05}),fissures(spline(F2,12),4,A,{t:.04,push:1.05}));
  add(cracks([[[1.1,2.5,.32],[1.45,2.2,.28],[1.3,1.8,.42],[1.6,1.5,.2]]],DEEP,.045));
  /* tail with a sun at its tip */
  const TL=spline([[-.7,1.5,-1.6,.26],[-1.7,1.5,-1.5,.21],[-2.2,2.4,-1.2,.17],[-1.95,3.2,-1.1,.13]],12);add(stone(tube(TL,{n:7,jag:.05}),{seed:8}));const sun=group(mesh(gem(.2,1),A,{kind:'glow'}));for(let i=0;i<8;i++)sun.add(orient(ray(.55,.12,GO,{seed:i,glow:false}),[Math.sin(i*.785)*.12,Math.cos(i*.785)*.12,0],[Math.sin(i*.785),Math.cos(i*.785),0]));add(place(sun,[-1.92,3.35,-1.08],[0,.2,0]));
  /* collar and chains of shells */
  const arc=(w,y,d,sag,n)=>Array.from({length:n},(_,i)=>{const u=i/(n-1)*2-1;return [u*w,y-sag*(1-u*u),.55+d*Math.sqrt(Math.max(0,1-u*u*.8))];});
  [[1.02,3.55,.78,.55],[1.14,3.35,.85,1.0]].forEach(([w,y,d,sag],j)=>{const p=arc(w,y,d,sag,9);add(chain(p,.1,j?TEAL:GO,{seed:j+3}));p.forEach((q,i)=>{if(i<1||i>7)return;add(place(shell(j?.27:.2,['#f3d9c0','#e8a184','#fff0d8',TEAL][(i+j)%4],i),[q[0],q[1]-.06,q[2]+.08],[-.1,q[0]*.55,(r()-.5)*.3]));});});
  /* ---- head ---- */
  const h=group();h.add(stone(hull([{z:-.55,h:[[0,.62],[.4,.52],[.62,.1],[.45,-.42],[0,-.46]]},{z:0,h:[[0,.76],[.42,.62],[.68,.1],[.52,-.33],[0,-.36]]},{z:.36,h:[[0,.62],[.3,.55],[.6,.08],[.5,-.26],[0,-.26]]},{z:.6,h:[[0,.36],[.2,.32],[.43,.0],[.44,-.25],[0,-.24]]},{z:.98,h:[[0,.27],[.2,.23],[.39,-.03],[.38,-.28],[0,-.24]]},{z:1.14,h:[[0,.18],[.14,.15],[.27,-.05],[.24,-.24],[0,-.24]]}],{jag:.025,seed:4}),{seed:4,k:1.4}));
  /* nose, split lip */
  h.add(mesh(hull([{z:.92,h:[[0,.34],[.2,.3],[.22,.18],[.1,.08],[0,.06]]},{z:1.2,h:[[0,.26],[.18,.23],[.2,.13],[.07,.0],[0,-.02]]}],{}),DK,{seed:3}),mesh(box(.03,.24,.03),DK,{at:[0,-.1,1.15],rot:[-.05,0,0]}));
  const J=group(stone(hull([{z:-.25,h:[[0,.05],[.46,.06],[.5,-.14],[.34,-.32],[0,-.34]]},{z:.45,h:[[0,0],[.38,.05],[.4,-.12],[.26,-.3],[0,-.32]]},{z:.92,h:[[0,.03],[.24,.08],[.26,-.08],[.16,-.28],[0,-.32]]},{z:1.03,h:[[0,.0],[.14,.03],[.14,-.08],[.08,-.2],[0,-.22]]}],{seed:5}),{seed:6}),mesh(poly([[-.36,-.2],[.36,-.2],[.2,.95],[-.2,.95]]),DEEP,{kind:'glow',at:[0,.045,0],rot:[1.57,0,0]}));
  for(const s of [-1,1]){h.add(horn([s*.28,-.22,1.0],[s*.08,-1,.12],.62,.1,BN,{curl:[0,0,-.25],rings:4}));J.add(horn([s*.2,.05,.88],[s*.1,1,.1],.4,.075,BN,{curl:[0,0,-.2],rings:3}));for(let i=0;i<5;i++){h.add(horn([s*(.36+.025*i),-.25,.86-i*.14],[s*.1,-1,0],.2+.05*(i%2),.06,BN,{rings:2,seed:i}));J.add(horn([s*(.24+.04*i),.04,.76-i*.14],[s*.1,1,0],.17+.04*(i%2),.055,BN,{rings:2,seed:i}));}
    J.add(horn([s*.05,.03,.96],[0,1,.1],.14,.04,BN,{rings:2}),drip([s*.2,-.2,.75],.4+.15*(s>0),.07,A));h.add(horn([s*.09,-.22,1.1],[0,-1,.05],.17,.045,BN,{rings:2}));
    /* burning eye under a heavy lid of stone */
    h.add(glare([s*.36,.27,.6],.5,s,A,{h:.42,tilt:.3,rot:[-.32,s*.62,0]}));h.add(place(mesh(block(.56,.17,.36,4+s,{jag:.04}),S3,{seed:3,jit:.12}),[s*.38,.55,.5],[.15,s*.5,s*.36]),place(mesh(block(.5,.1,.2,8+s,{jag:.03}),S4,{seed:5}),[s*.38,.405,.63],[-.1,s*.6,s*.36]));
    /* cheekbones and stone whisker plates */
    h.add(place(mesh(block(.3,.22,.5,3+s,{jag:.05}),S2,{seed:6}),[s*.54,.02,.36],[0,s*.35,s*.35]));for(let i=0;i<3;i++)h.add(mesh(gem(.026,1),DK,{at:[s*(.35-.03*i),-.06-.05*(i%2),1.0+.05*i]}));
    /* ears */
    h.add(place(stone(loft([{y:0,rx:.24,rz:.13},{y:.2,rx:.17,rz:.09},{y:.38,rx:.04,rz:.03}],{n:6}),{seed:5}),[s*.52,.55,.08],[-.1,s*.2,-s*.6]));}
  /* ridge of the brow and the sunstone */
  h.add(mesh(hull([{z:.3,h:[[0,.6],[.12,.56],[.14,.4],[0,.4]]},{z:.62,h:[[0,.42],[.1,.38],[.12,.25],[0,.2]]},{z:1.0,h:[[0,.32],[.12,.28],[.13,.2],[0,.15]]}],{}),S3));const sd=group(mesh(new THREE.CylinderGeometry(.27,.3,.1,12),GO,{kind:'metal',rot:[1.57,0,0]}),mesh(new THREE.CylinderGeometry(.19,.19,.13,10),DEEP,{kind:'glow',rot:[1.57,0,0]}),mesh(gem(.12,1),HOT,{kind:'glow',at:[0,0,.05]}));h.add(place(sd,[0,.72,.34],[-.55,0,0],1.05));
  h.add(place(J,[0,-.22,.02],[.55,0,0]),mesh(gem(.25,.9),HOT,{kind:'glow',at:[0,-.26,.12]}));
  /* the melting half of the face */
  h.add(mesh(poly([[0,.16],[.14,.05],[.12,-.2],[.02,-.34],[-.1,-.16],[-.1,.06]]),A,{kind:'glow',at:[.575,.12,.33],rot:[0,1.15,0]}));for(const [x,y,z,l] of [[.62,-.02,.3,.6],[.55,-.1,.5,.42],[.66,.1,.05,.75],[.5,.3,.62,.3]])h.add(drip([x,y,z],l,.075,x>.6?DEEP:A));
  /* ---- mane: three rings of golden rays, the right side is melting ---- */
  const M=group();for(let ringI=0;ringI<3;ringI++){const n=[19,17,15][ringI],L=[1.72,1.22,.72][ringI],R=[.62,.66,.62][ringI],z=[-.62,-.4,-.16][ringI],w=[.23,.22,.17][ringI];for(let i=0;i<n;i++){const a=(i+(ringI%2)*.5)/n*6.283,s=Math.sin(a),c=Math.cos(a),low=c<-.55,melt=s>.35&&c<.12&&c>-.75,l=L*(low?.62:1)*(i%2?1:.78)*(.94+.12*r());if(low&&ringI===0)continue;
      if(melt){const P=[[s*R,c*R,z,w*.75],[s*(R+l*.45),c*(R+l*.42)+.05,z,w*.95],[s*(R+l*.8),c*(R+l*.6)-l*.28,z+.06,w*.6],[s*(R+l*.84),c*(R+l*.6)-l*.62,z+.1,w*.28]];M.add(mesh(tube(spline(P,6),{n:5,flat:.6,seed:i}),[GO2,GO,S3][ringI],{kind:'metal',seed:i,jit:.13}),drip([P[3][0],P[3][1]+.12,P[3][2]],.4+.35*r(),.09,i%2?A:DEEP),mesh(tube(P.slice(0,3).map(p=>[p[0],p[1],p[2]+w*.55,.03]),{n:4}),A,{kind:'glow'}));}
      else M.add(orient(ray(l,w,[GO2,GO,'#f0bf58'][ringI],{seed:i,glow:ringI<2}),[s*R,c*R,z],[s,c,ringI===0?-.12:.1*ringI]));}}
  for(let i=0;i<13;i++){const a=i/13*6.283;M.add(orient(mesh(spike(.3,.5,{d:.45}),i%2?S2:S4,{seed:i}),[Math.sin(a)*.52,Math.cos(a)*.52,-.05],[Math.sin(a),Math.cos(a),.25]));}
  M.rotation.set(-.08,.12,0);h.add(M);add(place(h,[-.12,4.45,1.15],[.34,-.05,.05],1.3));
  add(motes(34,.9,2.3,.9,6.4,A,{size:.05}));
  return {root,az:.26,el:-.07,exposure:1.12};}
