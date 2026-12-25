/* The Fair-Weather Friend: a storm ram. In front a thunderhead with horns of stone, behind the shoulders still the nice white weather he promised. */
import {THREE,C,rng,ring,gem,box,rock,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,cracks,hull,loft} from '../bosskit.js';
import {crag,chain,V} from './_big1.js';
export const accent='#ffe14d';
/* flat jagged lightning from a to b, w = width at the root */
export function bolt(a,b,w,seed,{n=6,zig=.22,color=accent,fork=true}={}){const r=rng(seed),A=V(a),D=V(b).sub(A),l=D.length(),s=new THREE.Vector3(D.y,-D.x,0).normalize(),P=[];for(let i=0;i<=n;i++){const u=i/n,o=i===0||i===n?0:(i%2?1:-1)*zig*l/n*1.9*(.6+r()*.7),p=A.clone().addScaledVector(D,u+(i%2&&i<n?.05:0)).addScaledVector(s,o);P.push([p.x,p.y,p.z,i===n?0:w*(1-u*.7)]);}
  const g=group(mesh(tube(P,{n:4}),color,{kind:'glow',seed}),mesh(tube(P.map(p=>[p[0],p[1],p[2]+p[3]*.75,p[3]*.5]),{n:4}),'#fffbe0',{kind:'glow',seed}));if(fork)[2,3].forEach((j,i)=>{const p=P[j];g.add(bolt(p.slice(0,3),[p[0]+(i?-.5:.5)*l*.35,p[1]+D.y*.24,p[2]+.05],w*.5,seed+i+1,{n:3,zig,color,fork:false}));});return g;}
export function build(){const root=group(),add=(...m)=>root.add(...m),r=rng(12),ST=['#56607f','#434c6b','#6b7696','#3b4260'],FW=['#d9dce2','#c3cbd8','#eae4d2'],FACE='#4a4560',FACE2='#35314a',STONE='#a39a88',HF='#3a3742',A=accent;
  const puff=(p,s,k,i)=>{const m=mesh(s<.4||(i<100&&(p[2]<-1.2||p[1]<2.2)&&s<.56)?rock(s*1.08,i,.12):crag(s,i%9+1,{jag:.11,cuts:4,depth:.86}),k,{seed:i,jit:.12,grad:.62,at:p,rot:[0,i*1.3,0],scale:[1,.86+r()*.12,1]});add(m);};
  /* body: skin under the wool, then the wool in lumps */
  const P=[[0,2.35,-2.0,1.0],[0,2.55,-1.0,1.2],[0,2.75,.1,1.3],[0,3.1,.95,1.05]];add(mesh(tube([[0,2.3,-2.5,.5],...P,[0,3.4,1.5,.6]],{n:9,jag:.04}),FACE2));
  let k=0;for(let j=0;j<9;j++){const u=j/8*3,q=Math.min(2,Math.floor(u)),f=u-q,c=[0,1,2,3].map(i=>P[q][i]*(1-f)+P[q+1][i]*f),n=9;for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*6.283;if(Math.sin(a)<-.86)continue;const low=Math.sin(a)<-.3,s=(low?.40:.52)*(.85+r()*.35),e=c[3]*(low?.93:.96),front=c[2]+(r()-.5)*.5>-.75;k++;puff([Math.cos(a)*e,c[1]+Math.sin(a)*e,c[2]],s,front?ST[k%4]:FW[k%3],k);}}
  /* ruff of the chest */
  for(let i=0;i<9;i++){const a=-2.75+i*.29*1.05;puff([Math.cos(a)*.86,2.75+Math.sin(a)*.62,1.42-Math.abs(i-4)*.05],.42+.1*(i%2),ST[(i+1)%4],200+i);}
  for(let i=0;i<7;i++)add(aim(mesh(spike(.5,.95,{d:.5}),i%2?ST[2]:ST[1],{seed:i}),[(i-3)*.27,2.12+Math.abs(i-3)*.12,1.5-Math.abs(i-3)*.08],[(i-3)*.12,-1,.2]));
  /* the thunderhead growing out of his back */
  [[0,4.0,-.5,.95],[.75,4.0,-.75,.72],[-.75,4.05,-.55,.75],[.1,4.75,-.85,.95],[.8,4.75,-1.0,.72],[-.75,4.8,-.85,.76],[.15,5.45,-1.05,.86],[.95,5.4,-1.15,.72],[-.8,5.5,-1.05,.78],[-1.45,5.75,-1.05,.58],[1.55,5.65,-1.2,.56],[.45,6.1,-1.15,.72],[-.4,6.2,-1.1,.74],[-1.1,6.3,-1.05,.52],[1.1,6.1,-1.2,.5],[.05,6.65,-1.1,.52],[-1.9,5.95,-1.0,.36],[2.0,5.8,-1.2,.34],[-.35,5.1,-.2,.5],[.45,5.2,-.4,.46],[-.1,5.75,-.45,.48],[-.95,5.25,-.45,.42],[.5,4.45,-.05,.46],[-.45,4.4,.05,.48]].forEach((p,i)=>puff([p[0]*.92,4+(p[1]-4)*1.36,p[2]],p[3]*1.02,i>8&&i<18&&i%3===0?'#717b99':ST[i%4],300+i));
  /* light inside the cloud */
  [[.0,4.95,.12],[-.62,5.35,-.12],[.42,5.62,-.02],[.95,4.6,-.32],[-.6,4.75,-.1],[1.0,5.1,-.5]].forEach((p,i)=>add(mesh(gem(.2,1),i%2?'#fff6b8':A,{kind:'glow',at:[p[0]*.92,4+(p[1]-4)*1.36,p[2]],scale:[1.2,.6,1]})));
  add(bolt([-.35,5.75,.12],[.55,4.05,.95],.085,4),bolt([1.42,5.85,-.65],[1.85,2.75,.35],.09,7),bolt([-1.4,6.0,-.6],[-2.0,2.6,.1],.075,9,{fork:false}));
  /* lightning crawling through the wool */
  add(bolt([1.32,3.1,-.35],[1.28,2.0,.55],.05,15,{fork:false}),bolt([.75,2.95,1.75],[.35,1.75,1.75],.05,18,{fork:false}));
  /* legs: [hip, knee, ankle, hoof]; the right front leg is lifted to stamp */
  const leg=(q,s,front,i)=>{const [h,kn,an,ho]=q;add(limb([[...h,.55],[...kn,.30],[...an,.2]],front?FACE:'#8b8792',{n:8,seed:i,muscle:.22}));const d=new THREE.Vector3(ho[0]-an[0],ho[1]-an[1],ho[2]-an[2]);const H=group();for(const t of [-1,1])H.add(mesh(loft([{y:-.42,rx:.2,rz:.36,x:t*.18,z:.12},{y:-.12,rx:.17,rz:.28,x:t*.15,z:.04},{y:.12,rx:.12,rz:.2,x:t*.1}],{n:7,jag:.05,seed:i+t+2}),HF,{seed:i,grad:.3}),mesh(spike(.12,.3),HF,{at:[t*.14,.12,-.2],rot:[-2.2,0,0]}));
    H.add(cracks([[[-.2,-.36,.46],[-.17,-.16,.33],[-.1,.02,.24]],[[.22,-.34,.46],[.15,-.18,.34],[.16,.0,.22]]],A,.022));H.position.set(...ho);if(i===0)H.rotation.set(.95,0,0);H.rotation.y+=s*.12;add(H);
    for(let j=0;j<6;j++){const a=j/6*6.283;add(aim(mesh(spike(.3,.52,{d:.5}),front?ST[j%4]:FW[j%3],{seed:j}),[an[0]+Math.cos(a)*.17,an[1]+.12,an[2]+Math.sin(a)*.17],[Math.cos(a)*.4,-1,Math.sin(a)*.4]));}
    for(let j=0;j<5;j++){const a=j/5*6.283+i;puff([h[0]+Math.cos(a)*.42,h[1]-.28,h[2]+Math.sin(a)*.42],.36,front?ST[j%4]:FW[j%3],400+i*7+j);}};
  leg([[-.72,2.15,.95],[-.95,1.75,2.0],[-.92,1.08,1.72],[-.92,.88,1.72]],-1,true,0);leg([[.78,2.05,.75],[.92,1.2,.85],[.95,.6,.95],[.95,.42,.98]],1,true,1);leg([[-.72,1.95,-1.7],[-.85,1.15,-1.45],[-.85,.62,-1.85],[-.85,.42,-1.8]],-1,false,2);leg([[.78,1.95,-1.8],[.98,1.15,-1.5],[.98,.62,-1.95],[.98,.42,-1.9]],1,false,3);
  /* what the last stamp left: burst stones around the planted hoof and light in the ground */
  for(let i=0;i<11;i++){const a=i/11*6.283,q=.55+r()*.45;add(mesh(crag(.09+r()*.12,i+3),i%3?'#6b675f':'#4f4c55',{seed:i,at:[.95+Math.cos(a)*q,.05,1.05+Math.sin(a)*q],rot:[r(),r()*3,r()]}));}
  [[.15,1.7],[.75,2.0],[1.55,1.8],[1.8,.9]].forEach((p,i)=>add(mesh(tube([[.95,.04,1.05,.07],[(.95+p[0])/2+.1,.05,(1.05+p[1])/2-.08,.05],[p[0],.04,p[1],0]],{n:4}),A,{kind:'glow',seed:i})));
  /* head */
  const h=group(),ho=(z,a)=>({z,h:a});h.add(mesh(hull([ho(-.75,[[0,.3],[.3,.22],[.38,-.05],[.24,-.35],[0,-.4]]),ho(-.2,[[0,.52],[.38,.4],[.5,.02],[.36,-.36],[0,-.42]]),ho(.25,[[0,.5],[.3,.42],[.46,.08],[.32,-.22],[0,-.28]]),ho(.75,[[0,.42],[.2,.34],[.32,.0],[.26,-.2],[0,-.24]]),ho(1.12,[[0,.27],[.16,.2],[.25,-.02],[.2,-.2],[0,-.24]]),ho(1.36,[[0,.16],[.13,.12],[.2,-.06],[.14,-.2],[0,-.26]]),ho(1.5,[[0,-.02],[.07,-.03],[.1,-.1],[.06,-.18],[0,-.2]])],{jag:.035,seed:4}),FACE,{seed:4,jit:.12}));
  /* pale blaze of stone down the nose, like a broken visor */
  [[-.02,.50,.40,.42],[.33,.49,.32,.40],[.66,.43,.26,.38],[.98,.34,.20,.34]].forEach((p,i)=>h.add(mesh(plate([[-p[2]/2,-.2],[0,-.27],[p[2]/2,-.2],[p[2]*.42,.2],[0,.13],[-p[2]*.42,.2]],.1,{bevel:.03}),i%2?'#8f8878':STONE,{seed:i,at:[0,p[1]+.02,p[0]],rot:[-1.57+.1+i*.1,0,Math.PI],scale:[1,p[3]*2.3,1]})));
  const J=group(mesh(hull([ho(-.3,[[0,.0],[.3,.02],[.34,-.12],[.2,-.28],[0,-.3]]),ho(.45,[[0,.0],[.22,.04],[.25,-.1],[.15,-.22],[0,-.24]]),ho(1.05,[[0,.02],[.16,.06],[.18,-.06],[.1,-.18],[0,-.2]]),ho(1.25,[[0,.03],[.08,.05],[.09,-.03],[.05,-.1],[0,-.1]])],{seed:6}),FACE2),fangs([0,.0,1.0],.3,5,.17,{dir:1,bow:.12,seed:4}),mesh(gem(.15,1),'#ffb81f',{kind:'glow',at:[0,.02,-.02],scale:[1.3,.8,1]}),mesh(tube([[0,.0,.0,.12],[0,.06,.5,.11],[0,.03,.92,.03]],{n:5,flat:.5}),'#7a3c4c'));
  for(const s of [-1,1]){for(let i=0;i<5;i++){J.add(horn([s*(.23-i*.012),-.01,.3+i*.15],[s*.15,1,.05],.17+(i%2)*.06,.045,C.bone,{rings:2,seed:i}));h.add(horn([s*(.3-i*.02),-.17,.42+i*.19],[s*.1,-1,.05],i===4?.36:.17+(i%2)*.07,.05,C.bone,{rings:2,seed:i}));}
    /* beard of the jaw, brow of rock, ears */
    for(let i=0;i<4;i++)J.add(aim(mesh(spike(.2,.34+i*.05,{d:.5}),ST[i],{seed:i}),[s*.12,-.18,.1+i*.24],[s*.25,-1,.05]));
    h.add(mesh(crag(.26,8+s,{jag:.12}),FACE2,{at:[s*.36,.40,.30],scale:[1.0,.5,1.35],rot:[.25,s*.3,-s*.45]}));h.add(horn([s*.34,.42,.45],[s*.6,.6,.5],.36,.1,STONE,{rings:3}));
    h.add(aim(mesh(spike(.32,.95,{d:.35}),FACE,{seed:3}),[s*.42,.0,-.35],[s*1,-.45,.15]));
    h.add(glare([s*.445,.13,.44],.60,s,'#ffd21f',{h:.40,tilt:.44,rot:[-.12,s*.82,0]}));h.add(mesh(gem(.085,1),'#120d16',{at:[s*.135,.03,1.40],scale:[1.15,.6,.6],rot:[-.3,s*.6,-s*.5]}),mesh(gem(.045,1),A,{kind:'glow',at:[s*.14,.03,1.43],scale:[1.1,.5,.6],rot:[-.3,s*.6,-s*.5]}));
    h.add(cracks([[[s*.44,-.02,.5],[s*.37,-.08,.75],[s*.35,-.02,.95],[s*.3,-.1,1.15]],[[s*.47,-.02,.35],[s*.47,-.2,.2],[s*.42,-.24,.05]]],A,.022));
    /* the horn: one and a half turns of stone, ribbed, breaking open with light */
    const H=[],n=46,cx=.98;for(let i=0;i<=n;i++){const u=i/n,a=-.95+u*8.3,R=.76*(1+.12*Math.sin(u*3.14))*(1-u*.72),x=cx+Math.sin(a)*R*.80+u*.10,y=.22+Math.cos(a)*R,z=-.30-Math.sin(a)*R*.35+u*.5;H.push([s*x,y,z,i===n?0:.31*(1-u*.8)*(i%3===0?1.14:i%3===1?.98:.92)]);}
    h.add(mesh(tube(H,{n:8,jag:.03,seed:5+s}),STONE,{seed:5+s,jit:.13,grad:.3}));
    h.add(cracks([H.slice(7,13),H.slice(16,21),H.slice(27,32)].map((l,q)=>l.map((p,i)=>[p[0]+s*(i%2?.05:-.06),p[1]+(q===0?.1:.02),p[2]+p[3]*.98])),A,.035));}
  for(let i=0;i<9;i++){const a=i*2.4;h.add(mesh(crag(.2+.07*(i%3),i+2),ST[i%4],{seed:i,at:[Math.cos(a)*.24,.55+.05*(i%2),-.45+Math.sin(a)*.24]}));}
  h.add(place(J,[0,-.28,.0],[.42,0,0]));add(place(h,[-.12,3.72,1.98],[.04,.24,.10],1.72));
  /* the weather vane, torn off a roof and stuck in his back */
  const vn=group(mesh(tube([[0,-2.2,0,.075],[0,2.0,0,.06],[0,2.35,0,.02]],{n:6}),'#5c4a44',{kind:'metal'}),mesh(gem(.17,1),C.brass,{kind:'metal',at:[0,.95,0]}),mesh(gem(.12,1),C.brass,{kind:'metal',at:[0,1.45,0]}));
  for(const [d,l] of [[0,.75],[1.57,.6],[3.14,.7],[4.71,.6]]){const b=group(mesh(box(l,.06,.06),'#6a4a3c',{kind:'metal',at:[l/2,0,0]}),mesh(plate([[-.1,-.1],[.14,0],[-.1,.1]],.05),C.rust,{kind:'metal',at:[l,0,0]}));place(b,[0,1.12,0],[0,d,.05*(d-2)]);vn.add(b);}
  const cock=plate([[-.62,.12],[-.8,.42],[-.72,.62],[-.5,.72],[-.36,.52],[-.2,.36],[.08,.4],[.2,.66],[.2,.86],[.3,.8],[.36,.92],[.44,.78],[.54,.8],[.5,.64],[.68,.55],[.48,.5],[.46,.28],[.3,.06],[.08,-.04],[-.2,-.06],[-.45,.0]],.09,{bevel:.025});
  vn.add(place(group(mesh(cock,'#b5673a',{kind:'metal',jit:.16}),mesh(box(1.9,.07,.07),'#5c4a44',{kind:'metal',at:[0,-.1,0]}),mesh(plate([[-.16,-.2],[.34,0],[-.16,.2]],.07,{bevel:.02}),C.brass,{kind:'metal',at:[1.0,-.1,0]}),mesh(plate([[-.25,-.2],[.1,-.05],[.1,.05],[-.25,.2],[-.12,0]],.07),C.brass,{kind:'metal',at:[-.95,-.1,0]})),[0,1.95,0],[0,.55,0]));
  add(place(vn,[.78,5.75,-1.5],[-.05,-.30,-.16],1.12));
  /* a farm bell on a broken rope and chain across the chest */
  add(chain([[-1.0,3.35,1.65],[-.45,2.35,2.15],[.3,2.2,2.15],[1.05,3.1,1.6]],.17,'#75706c'),mesh(loft([{y:-.42,rx:.32,rz:.32},{y:-.32,rx:.26,rz:.26},{y:-.05,rx:.2,rz:.2},{y:.05,rx:.08,rz:.08}],{n:8}),C.brass,{kind:'metal',at:[-.05,2.1,2.2],rot:[.1,0,.12]}));
  add(motes(24,.9,2.1,1,6.4,A,{size:.05}));
  return {root,az:.44,el:-.07,exposure:1.25};}
