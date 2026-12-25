/* The Shortcut: a fox jester on long hind legs who juggles keys and doors that lead nowhere. */
import {THREE,C,rng,geo,ring,gem,box,rock,mesh,group,place,plate,tube,spike,aim,limb,horn,fangs,claw,motes,cracks,hull,loft} from '../bosskit.js';
import {spline,frames,sheet,orient,crag,V} from './_big1.js';
export const accent='#ff5fa8';
const PL='#5d3358',PL2='#43243f',CR='#e6d3b0',CR2='#c9ac86',MG='#b83672',TE='#2f5a62',GOLD='#d9a443',POR='#efe6d8';
const bell=(p,s,i=0)=>{const g=group(mesh(rock(s,3+i,.05),GOLD,{kind:'metal',seed:i}),mesh(ring(s*1.0,s*.13,{n:9,m:3}),'#a87428',{kind:'metal',rot:[1.57,0,0]}),mesh(box(s*.9,s*.16,s*.3),'#1c0f16',{at:[0,-s*.5,s*.75]}));g.position.set(...p);return g;};
/* suit of diamonds round a path [x,y,z,r] */
function harl(P,n,cols,{seed=1,back=[0,.01,-1],flat=1}={}){const F=frames(P,back),by={},R=F.map((f,j)=>Array.from({length:n},(_,i)=>{const a=(i+(j%2)*.5)/n*6.283;return f.p.clone().addScaledVector(f.B,Math.cos(a)*f.r*flat).addScaledVector(f.S,Math.sin(a)*f.r).toArray();})),put=(k,...t)=>(by[k]=by[k]||[]).push(...t.flat());
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const o=j%2,q=(i+1)%n;/* up: base on ring j */put(cols[(j+(i%3===0?2:0))%cols.length],R[j][i],R[j][q],R[j+1][o?q:i]);const b=o?i:(i+n-1)%n;put(cols[(j+1+(b%3===0?2:0))%cols.length],R[j+1][b],R[j+1][(b+1)%n],R[j][i]);}
  return group(Object.keys(by).map((c,i)=>mesh(geo(by[c]),c,{seed:seed+i,jit:.13})));}
function key(s,color=accent){return place(group(mesh(ring(.26,.062,{n:9,m:4}),color,{kind:'glow'}),mesh(ring(.13,.035,{n:6,m:3}),'#ffd9ec',{kind:'glow'}),mesh(box(.1,.8,.1),color,{kind:'glow',at:[0,-.62,0]}),mesh(box(.26,.09,.09),color,{kind:'glow',at:[.14,-.92,0]}),mesh(box(.18,.09,.09),color,{kind:'glow',at:[.12,-.74,0]}),mesh(gem(.11,.8),'#ffd9ec',{kind:'glow',at:[0,-.28,0]})),null,null,s);}
/* a crooked little door in its frame, open on nothing but light */
function door(s,col,open=.7,seed=1){const g=group(mesh(box(.98,1.5,.05),'#ff5fa8',{kind:'glow',at:[0,0,-.05]}),mesh(box(.6,1.15,.06),'#ffd3e8',{kind:'glow',at:[.08,-.02,-.02]}));for(const x of [-1,1])g.add(mesh(box(.15,1.66,.22),C.wood,{at:[x*.54,0,0],seed}));g.add(mesh(box(1.4,.17,.27,{top:.86}),'#8f6238',{at:[0,.88,0],seed:3}),mesh(box(1.3,.13,.3),'#6b4627',{at:[0,-.86,0],seed:4}));
  const d=group();for(let i=0;i<4;i++)d.add(mesh(box(.225,1.42,.08),i%2?col:mixc(col),{at:[.13+i*.235,0,0],seed:seed+i}));for(const y of [-.42,.42])d.add(mesh(box(.98,.12,.12),PL2,{at:[.48,y,0]}));d.add(mesh(gem(.08,1),GOLD,{kind:'metal',at:[.82,0,.09]}));place(d,[-.48,0,.09],[0,-open,0]);g.add(d);return place(g,null,null,s);}
const poly3=(p,c)=>geo(p.flatMap((a,i)=>[...a,...p[(i+1)%p.length],...c]));
const mixc=c=>'#'+new THREE.Color(c).multiplyScalar(.72).getHexString();
export function build(){const root=group(),add=(...m)=>root.add(...m),r=rng(4),A=accent;
  /* tails: a fan of six behind him */
  [[[-1.5,2.0,-1.0],[-2.1,3.4,-1.2],[-1.75,4.75,-1.3]],[[-1.15,2.6,-1.3],[-1.55,4.3,-1.6],[-1.05,5.7,-1.6]],[[1.3,2.4,-1.3],[1.75,4.1,-1.6],[1.2,5.6,-1.6]],[[1.6,1.7,-1.0],[2.35,2.9,-1.2],[2.05,4.2,-1.3]],[[-1.2,1.5,-.8],[-1.95,1.5,-.7],[-2.2,2.6,-.7]]].forEach((q,t)=>{const P=spline([[0,2.35,-.45,.12],[...q[0],.24],[...q[1],.38],[...q[2],.02]],13),F=frames(P,[0,.01,-1]);add(mesh(tube(P.slice(0,10),{n:7,jag:.05,seed:t}),t%2?PL:'#6d3c60',{seed:t}),mesh(tube(P.slice(9),{n:7,jag:.05,seed:t}),CR,{seed:t}));
    F.forEach((f,i)=>{if(i<3||i>12)return;for(let j=0;j<5;j++){const a=j/5*6.283+i*.7,d=f.B.clone().multiplyScalar(Math.cos(a)).addScaledVector(f.S,Math.sin(a)),l=f.r*1.35+.1;add(aim(mesh(spike(f.r*.95,l,{d:.45}),i>8?(j%2?CR:CR2):(j%2?PL:'#74405f'),{seed:i*5+j}),f.p.clone().addScaledVector(d,f.r*.72).toArray(),d.multiplyScalar(.55).add(f.T).toArray()));}});});
  /* legs: digitigrade, one crossed in front as in a dance step */
  const L=[[[-.36,3.0,0],[-.72,2.15,.62],[-.62,1.0,-.12],[-.62,.3,.22]],[[.36,3.0,0],[.82,2.05,.42],[.98,.95,-.4],[.92,.3,-.05]]];L.forEach((q,i)=>{const s=i?1:-1;add(harl(spline([[...q[0],.46],[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2,(q[0][2]+q[1][2])/2,.44],[...q[1],.27],[(q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2,(q[1][2]+q[2][2])/2,.22]],7),8,i?[MG,PL2,CR2]:[TE,CR2,PL2],{seed:i}),limb([[(q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2+.05,(q[1][2]+q[2][2])/2,.17],[...q[2],.135],[...q[3],.13]],PL2,{seed:i,n:7}));
    const k=[(q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2-.02,(q[1][2]+q[2][2])/2];for(let j=0;j<7;j++){const a=j/7*6.283,e=[k[0]+Math.cos(a)*.36,k[1]-.3,k[2]+Math.sin(a)*.36];add(aim(mesh(spike(.26,.46,{d:.3}),j%2?CR2:MG,{seed:j}),[k[0]+Math.cos(a)*.16,k[1]+.03,k[2]+Math.sin(a)*.16],[Math.cos(a)*.55,-.8,Math.sin(a)*.55]),bell([e[0],e[1]-.06,e[2]],.065,j));}
    /* long paw */
    const f=q[3];add(mesh(hull([{z:-.2,h:[[0,.2],[.13,.14],[.16,-.12],[.1,-.28],[0,-.28]]},{z:.2,h:[[0,.12],[.17,.05],[.23,-.16],[.17,-.29],[0,-.29]]},{z:.52,h:[[0,-.04],[.18,-.08],[.24,-.2],[.18,-.29],[0,-.29]]}],{}),PL2,{at:f,rot:[0,s*.25,0]}));for(const t of [-1,0,1])add(horn([f[0]+s*.13+t*.14,f[1]-.17,f[2]+.52],[t*.25+s*.2,-.12,1],.36,.085,CR2,{rings:3,curl:[0,-.35,0]}));});
  /* torso: thin, bent like a hook */
  const T=spline([[0,2.75,-.02,.5],[-.05,3.15,.02,.42],[-.1,3.7,-.02,.42],[-.04,4.3,.0,.58],[.03,4.75,.1,.5],[.05,5.05,.2,.3]],10);add(harl(T,10,[PL,MG,PL2,CR2],{seed:3,flat:.82}));
  /* laced cream front, belt with stolen keys, coat tails */
  for(let i=0;i<5;i++)add(mesh(plate([[-.2+i*.012,-.15],[0,-.24],[.2-i*.012,-.15],[.24,.13],[0,.2],[-.24,.13]],.07,{bevel:.02}),i%2?CR2:CR,{at:[-.06+(i===4?.02:0),3.18+i*.28,.36+[.02,.0,.03,.1,.15][i]],rot:[-.12+i*.02,0,0],seed:i}),mesh(gem(.055,.9),GOLD,{kind:'metal',at:[-.06,3.2+i*.28,.45+[.02,.0,.03,.1,.15][i]]}));
  add(mesh(ring(.5,.09,{n:11,m:4}),C.leatherDark,{at:[0,2.92,0],rot:[1.57,.06,0],scale:[1,.95,1.3]}),mesh(plate([[-.17,-.14],[.17,-.14],[.17,.14],[-.17,.14]],.08,{bevel:.02}),GOLD,{kind:'metal',at:[-.05,2.92,.55]}));
  for(let i=0;i<11;i++){const a=i/11*6.283+.2,x=Math.cos(a),z=Math.sin(a);add(aim(mesh(spike(.5,.95+.35*(i%2),{d:.18}),[MG,PL,CR2,TE][i%4],{seed:i}),[x*.45,2.88,z*.42],[x*.5,-1,z*.5]));add(bell([x*(.45+.40+.14*(i%2)),2.88-(.86+.3*(i%2)),z*(.42+.40+.14*(i%2))],.075,i));}
  [[.25,.5],[.37,.45]].forEach(([x,z],i)=>add(place(group(mesh(ring(.11,.028,{n:7,m:3}),C.brass,{kind:'metal'}),mesh(box(.05,.42,.05),C.brass,{kind:'metal',at:[0,-.3,0]}),mesh(box(.14,.06,.05),C.brass,{kind:'metal',at:[.07,-.46,0]})),[x,2.68,z+.12],[-.2,0,.15-i*.3])));
  /* cloak: torn, harlequin, thrown back */
  add(sheet((u,v)=>{const a=(u-.5)*2,w=.72+v*.95;return [a*w*.86+.12*Math.sin(v*5+u*4)*v,4.95-v*4.2+Math.abs(a)*.08,-.32-v*.55+Math.abs(a)*(.28-.1*v)+Math.sin(u*13)*.11*v];},12,13,(x,y,u,v)=>{const q=(x+y)%2;return v>.6&&((x*7+y*3)%11===0)?null:q?(x%4===1?'#24434a':'#3a1e36'):(y%3?'#7e2852':'#5f2444');},{seed:4,torn:.2,jit:.14}));
  /* arms: right one high, left one offering */
  const arms=[[[-.52,4.72,.05],[-1.42,4.62,.35],[-1.72,6.05,.5]],[[.58,4.72,.05],[1.3,3.75,.45],[1.42,3.55,1.75]]];arms.forEach((q,i)=>{const s=i?1:-1,m=[0,1,2].map(k=>q[1][k]*.45+q[2][k]*.55);add(harl(spline([[...q[0],.29],[0,1,2].map(k=>(q[0][k]+q[1][k])/2).concat(.25),[...q[1],.2],[...m,.27]],8),7,i?[TE,CR2,PL2]:[MG,PL2,CR2],{seed:i+7}),limb([[...m,.12],[...q[2],.10]],PL,{seed:i,n:6}));
    const d=V(q[2]).sub(V(m)).normalize(),F=frames([[...m,.2],[...q[2],.2]],[0,.01,-1])[0];for(let j=0;j<8;j++){const a=j/8*6.283,e=F.B.clone().multiplyScalar(Math.cos(a)).addScaledVector(F.S,Math.sin(a));add(aim(mesh(spike(.26,.42,{d:.3}),j%2?CR:MG,{seed:j}),V(m).addScaledVector(e,.2).toArray(),e.clone().multiplyScalar(.8).addScaledVector(d,.7).toArray()));}
    add(claw(q[2],i?[.05,.55,.85]:[-.12,1,.2],i?.82:.8,PL2,CR,{n:4,side:s,curl:i?.5:.3,seed:5+i}));
    /* pointed shoulder caps with a bell */
    for(let j=0;j<3;j++){const y=[s*(.75-j*.1),.55-j*.55,.35*(j-1)];add(aim(mesh(spike(.52,.9,{d:.35}),[MG,CR2,TE][j],{seed:j}),[s*.45,4.78,.05],y));const n=V(y).normalize();add(bell([s*.45+n.x*.92,4.78+n.y*.92,.05+n.z*.92],.09,j));}});
  /* belled collar in two layers */
  for(let l=0;l<2;l++)for(let i=0;i<10;i++){const a=(i+l*.5)/10*6.283,x=Math.cos(a),z=Math.sin(a),n=[x,-.42-l*.25,z],k=l?.98:.8,N=V(n).normalize();add(aim(mesh(spike(.48,k,{d:.16}),l?(i%2?PL:TE):(i%2?MG:CR),{seed:i}),[.05+x*.2,5.12-l*.08,.22+z*.2],n));if(l)add(bell([.05+x*.2+N.x*k*1.03,5.04+N.y*k*1.03,.22+z*.2+N.z*k*1.03],.095,i));}
  /* ---- head: fox skull with the porcelain grin on it ---- */
  const h=group();h.add(mesh(hull([{z:-.55,h:[[0,.3],[.3,.2],[.36,-.05],[.2,-.3],[0,-.34]]},{z:-.05,h:[[0,.5],[.42,.36],[.58,-.02],[.36,-.34],[0,-.36]]},{z:.35,h:[[0,.4],[.34,.28],[.46,-.05],[.26,-.26],[0,-.26]]},{z:.8,h:[[0,.12],[.15,.06],[.2,-.1],[.14,-.22],[0,-.22]]},{z:1.25,h:[[0,.03],[.09,0],[.12,-.09],[.08,-.18],[0,-.18]]}],{jag:.03,seed:3}),PL,{seed:3}));
  const J=group(mesh(hull([{z:-.1,h:[[0,.02],[.3,.04],[.32,-.1],[.18,-.2],[0,-.2]]},{z:.5,h:[[0,.0],[.17,.04],[.18,-.06],[.1,-.14],[0,-.14]]},{z:1.05,h:[[0,.03],[.07,.05],[.07,-.02],[.04,-.08],[0,-.08]]}],{}),CR2),mesh(gem(.14,1),A,{kind:'glow',at:[0,.03,.3],scale:[1,.4,2.6]}));
  for(const s of [-1,1]){for(let i=0;i<6;i++)J.add(horn([s*(.18-i*.022),.0,.35+i*.125],[s*.12,1,.1],.13+(i%2)*.07,.036,C.bone,{rings:2,seed:i}));
    /* cheeks and ears: long as a fool's cap, a bell at each end */
    for(let i=0;i<5;i++)h.add(aim(mesh(spike(.34,.75-i*.07,{d:.4}),i%2?CR2:'#74405f',{seed:i}),[s*(.42-i*.02),.0-i*.09,-.02-i*.06],[s*1,-.25-i*.22,-.25]));
    const E=[[s*.34,.22,-.14,.33],[s*.50,.62,-.18,.29],[s*.66,1.05,-.22,.17],[s*.80,1.42,-.24,.0]];h.add(mesh(tube(E.slice(0,3),{n:6,flat:.5,jag:.05}),'#74405f',{seed:6}),mesh(tube(E.slice(2),{n:6,flat:.5}),'#2c1526'),mesh(poly3([[s*.18,.36,.06],[s*.60,.28,.02],[s*.74,1.18,-.14]],[s*.46,.5,-.08]),CR2,{seed:3,grad:.3}));for(let i=0;i<4;i++)h.add(aim(mesh(spike(.15,.42,{d:.4}),CR,{seed:i}),[s*(.30+i*.07),.40,.06],[s*(.1+i*.14),1,.12]));h.add(bell([s*.90,.78,-.12],.12,s+2));}
  h.add(place(J,[0,-.25,.05],[.5,0,0]));
  /* the mask: m(x,y) lies on the porcelain; lifted a hair off the muzzle, a corner broken away */
  const mz=(x,y)=>.90-1.0*x*x-.42*(y-.02)*(y-.02)+.72*Math.exp(-(Math.pow(Math.abs(x)/.27,2.2)+Math.pow(Math.abs(y+.24)/(y>-.24?.36:.34),2.2))),m=(x,y,o=0)=>[x,y,mz(x,y)*.92+o-.13],edge=a=>{const c=Math.cos(a),q=Math.sin(a);return [c*(q<0?.72*(1-.52*q*q):.72-.12*q*q),q>0?q*.62*(1+.16*Math.abs(c)):q*.78];},v=[],v2=[],N=24,RR=9;
  const pt=(i,j,o)=>{const [x,y]=edge(i/N*6.283),k=j/RR;return m(x*k,y*k-.02,o);};for(let j=0;j<RR;j++)for(let i=0;i<N;i++){if(j>5&&i>1&&i<6)continue;const a=pt(i,j,0),b=pt(i+1,j,0),c=pt(i+1,j+1,0),d=pt(i,j+1,0);v.push(...a,...b,...c,...a,...c,...d);if(j===RR-1){const e=pt(i+1,j+1,-.09),f=pt(i,j+1,-.09);v2.push(...d,...c,...e,...d,...e,...f);}}
  h.add(mesh(geo(v),POR,{jit:.045,grad:.12}),mesh(geo(v2),'#b9a58c'));
  const strip=(P,w,c,kind='matte',o=.02)=>{const q=[];P.forEach((p,i)=>{const n=P[i+1];if(!n)return;const W0=w(i/(P.length-1)),W1=w((i+1)/(P.length-1));q.push(...m(p[0],p[1]+W0,o),...m(p[0],p[1]-W0,o),...m(n[0],n[1]-W1,o),...m(p[0],p[1]+W0,o),...m(n[0],n[1]-W1,o),...m(n[0],n[1]+W1,o));});return mesh(geo(q),c,{kind,jit:.03,grad:0});};
  /* the grin */
  const gr=Array.from({length:19},(_,i)=>{const x=(i/18-.5)*1.12;return [x,-.50+1.35*x*x];});h.add(strip(gr,u=>.155*Math.pow(Math.sin(Math.min(1,Math.max(0,u))*3.14159),.55)+.004,'#2a0c1c','matte',.018));
  for(let i=1;i<17;i++){const a=gr[i],b=gr[i+1],k=.125*Math.pow(Math.sin((i+.5)/18*3.1416),.55),q=[];const x0=a[0]+.006,x1=b[0]-.006,xm=(x0+x1)/2,y=(a[1]+b[1])/2;q.push(...m(x0,a[1]+k,.034),...m(xm,y-.012,.04),...m(x1,b[1]+k,.034),...m(x0+.03,a[1]-k,.034),...m(x1+.03,b[1]-k,.034),...m(xm+.03,y+.004,.04));h.add(mesh(geo(q),i%5===2?GOLD:CR,{jit:.06,grad:0,seed:i}));}
  for(const s of [-1,1]){/* eye holes, angry, light behind; painted tear and brow */
    const e=[[-.17,-.03],[-.06,.13],[.13,.19],[.2,.1],[.1,-.03],[-.05,-.09]].map(p=>[s*(.27+p[0]),.2+p[1]]),fan=(e,k,o,c,kind)=>{const cx=e.reduce((a,p)=>a+p[0]/e.length,0),cy=e.reduce((a,p)=>a+p[1]/e.length,0),q=e.map(p=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k]),w=[];q.forEach((p,i)=>{const n=q[(i+1)%q.length];w.push(...m(cx,cy,o),...m(p[0],p[1],o),...m(n[0],n[1],o));});h.add(mesh(geo(w),c,{kind,jit:.03,grad:0}));};
    fan(e,1.32,.016,'#210a18','matte');fan(e,.92,.028,A,'glow');fan(e,.5,.04,'#fff0f7','glow');const cx=s*.29;h.add(strip([[cx-.02,.27],[cx,.24],[cx+.02,.17]],()=>.0,'#000'));const w=[[cx-.022,.23],[cx,.33],[cx+.022,.23],[cx,.12]];fan(w,1,.052,'#210a18','matte');
    fan([[s*.24,.02],[s*.31,.02],[s*.29,-.2]],1,.02,MG,'matte');fan([[s*.08,.36],[s*.3,.52],[s*.48,.5],[s*.3,.44]],1,.02,PL2,'matte');fan([[s*.47,.02],[s*.53,-.05],[s*.47,-.12],[s*.41,-.05]],1,.02,MG,'matte');}
  h.add(mesh(gem(.13,.75),'#2a1420',{at:m(0,-.17,.05)}));
  /* cracks in the porcelain: dark seams from the broken corner, light in the deepest */
  const seam=(l,c,k,t)=>h.add(mesh(tube(l.map((p,i)=>[...m(p[0],p[1],.018),i===l.length-1?0:t]),{n:3}),c,{kind:k,jit:.02,grad:0}));seam([[.3,.36],[.17,.4],[.1,.3],[.02,.36],[-.06,.26]],A,'glow',.013);seam([[.44,.12],[.5,.0],[.42,-.08],[.45,-.2]],'#3a1428','matte',.012);seam([[-.5,.36],[-.38,.42],[-.3,.62]],'#3a1428','matte',.011);seam([[.1,.3],[.07,.12],[.1,.02]],'#3a1428','matte',.01);
  h.add(mesh(ring(.60,.035,{n:12,m:3}),C.leatherDark,{at:[0,.1,-.05],rot:[.12,0,0],scale:[1.0,.72,1]}));
  add(place(h,[.0,5.72,.52],[.20,-.42,-.14],1.34));
  /* ---- what he juggles: an arc of light from hand to hand ---- */
  const arc=spline([[1.62,4.75,1.9,.012],[2.05,5.3,1.4,.03],[2.05,6.9,.6,.035],[1.05,8.15,.2,.04],[-.45,8.35,.2,.035],[-1.65,7.75,.4,.02],[-1.78,7.1,.5,.0]],26);add(mesh(tube(arc,{n:4}),A,{kind:'glow'}));const on=u=>arc[Math.round(u*26)].slice(0,3);
  add(place(key(.95),on(.12),[.1,-.2,-.35]),place(door(.62,TE,.8,2),on(.36),[.05,.1,-.3]),place(key(.95,'#ff8cc4'),on(.53),[0,.2,.7]),place(door(.72,'#8c2f4e',.75,5),on(.72),[.05,.35,.22]),place(key(.85),[-1.75,7.35,.62],[0,.3,.35]));
  add(motes(26,.8,2.0,.6,8,A,{size:.05}));
  return {root,az:.12,el:-.07,exposure:1.22};}
