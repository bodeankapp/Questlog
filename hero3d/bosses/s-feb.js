/* The Highlight Reel: a vain peacock demon. His tail is a wall of cracked golden mirrors on quills of film, and every mirror watches you. */
import {THREE,C,rng,geo,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,motes,cracks,hull,poly} from '../bosskit.js';
import {spline,orient,crag,chain,V} from './_big1.js';
import {bag,coat} from './_jf.js';
export const accent='#6dff9e';
const T1='#1f7a80',T2='#155662',T3='#37a39a',P1='#7a2c6e',P2='#54204f',P3='#a34a8e',DK='#1d1428',GO='#d9a83f',GO2='#a87424',MIR=['#e9cf86','#b98f45','#8fc9b8','#f6ecc0','#4f8f8c','#caa65a'];
/* an eye that watches out of a mirror */
function eye(w){const o=[[-.5,0],[-.2,.24],[.2,.24],[.5,0],[.2,-.2],[-.2,-.2]].map(p=>[p[0]*w,p[1]*w]),b=o.map(p=>[p[0]*1.45,p[1]*1.7]);return group(mesh(poly(b,.0),'#150d1c',{jit:0,grad:0}),mesh(poly(o,.02),'#3fcf7c',{kind:'glow'}),mesh(poly(o.map(p=>[p[0]*.45,p[1]*.8]),.035),'#8dffb4',{kind:'glow'}),mesh(poly([[0,w*.25],[w*.07,0],[0,-w*.22],[-w*.07,0]],.05),'#07140d',{jit:0,grad:0}));}
/* a cracked shard of mirror in a gold frame, centre 0,0, facing +z, point up */
function shard(w,h,seed,{watch=true}={}){const r=rng(seed*7+3),q=[[-.38,-.42],[.02,-.5],[.36,-.40],[.5,.06],[.28,.36],[.04,.5],[-.3,.34],[-.5,.02]].map(p=>[p[0]*w*(.9+r()*.2),p[1]*h*(.92+r()*.16)]),g=group(mesh(plate(q,.12,{bevel:w>.9?.03:0}),r()<.5?GO:GO2,{kind:'metal',seed})),c=[(r()-.5)*.25*w,(r()-.5)*.25*h],I=q.map(p=>[p[0]*.82,p[1]*.84]);g.add(mesh(poly(I,.065),'#120c18',{jit:0,grad:0}));
  for(let i=0;i<8;i++){const a=I[i],b=I[(i+1)%8],m=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3],s=p=>[m[0]+(p[0]-m[0])*.9,m[1]+(p[1]-m[1])*.9,.075+r()*.05];if(r()<.07)continue;g.add(mesh(geo([s(a),s(b),s(c)].flat()),MIR[Math.floor(r()*6)],{kind:'metal',seed:i,jit:.12,grad:-.1}));}
  if(watch)g.add(place(eye(w*.52),[c[0]*.4,c[1]*.3,.15],[0,0,(r()-.5)*.5]));return g;}
/* a strip of film from a to b, width w, lying in x,y at depth z */
function film(l,w,seed){const g=group(mesh(plate([[-w/2,0],[w/2,0],[w/2,l],[-w/2,l]],.05),DK,{jit:.1})),n=Math.round(l/.24),H=[],Q=[];for(let i=0;i<n;i++){const y=(i+.5)*l/n;for(const s of [-1,1]){const x=s*w*.39,a=w*.07;H.push(x-a,y-.045,.03,x+a,y-.045,.03,x+a,y+.045,.03,x-a,y-.045,.03,x+a,y+.045,.03,x-a,y+.045,.03);}if(i%2)continue;const a=w*.24,b=l/n*.85;Q.push(-a,y-b*.3,.03,a,y-b*.3,.03,a,y+b*1.2,.03,-a,y-b*.3,.03,a,y+b*1.2,.03,-a,y+b*1.2,.03);}
  g.add(mesh(geo(H),'#d9cdb0',{jit:.05,grad:0}),mesh(geo(Q),seed%2?'#3f8f8c':'#8a4a86',{jit:.35,grad:0,seed}));return g;}
function crown(){const g=group(mesh(loft([{y:0,rx:.36,rz:.36},{y:.16,rx:.4,rz:.4}],{n:9,cap:false}),GO,{kind:'metal'}),mesh(ring(.37,.045,{n:9,m:4}),GO2,{kind:'metal',rot:[1.57,0,0]}));for(let i=0;i<9;i++){const a=i/9*6.283+1.57,l=i%2?.32:.58;g.add(aim(mesh(spike(.24,l,{d:.35}),GO,{kind:'metal',seed:i}),[Math.cos(a)*.39,.12,Math.sin(a)*.39],[Math.cos(a)*.35,1,Math.sin(a)*.35],1.57-a));if(!(i%2))g.add(mesh(gem(.06,1.3),accent,{kind:'glow',at:[Math.cos(a)*.42,.1,Math.sin(a)*.42]}));}return g;}
export function build(){const root=group(),r=rng(6),add=(...m)=>root.add(...m),B=bag();
  /* ---- the tail: film quills, feathers, two rows of mirrors ---- */
  const F=[0,2.85,-.75],E=(a,q)=>[F[0]+Math.cos(a)*q*.70,F[1]+Math.sin(a)*q*1.24];
  const N=13;for(let i=0;i<N;i++){const a=-.36+(Math.PI+.72)*i/(N-1),R=3.35+(i%2)*.32,[x,y]=E(a,R),d=[x-F[0],y-F[1],0],l=Math.hypot(d[0],d[1]),ang=Math.atan2(d[1],d[0])-1.5708,z=F[2]-(i%2)*.16;
    add(place(film(l,.34,i),[F[0],F[1],z],[0,0,ang]),place(shard(1.05,1.35,i+2),[x,y,z+.16],[-.05,(x-F[0])*-.06,ang]));
    const D=V(d).normalize(),S=[-D.y,D.x,0];for(let k=0;k<7;k++)for(const s of [-1,1]){const u=.32+k*.095,o=[F[0]+d[0]*u,F[1]+d[1]*u,z-.05];B.leaf(o,[D.x+S[0]*s*.85,D.y+S[1]*s*.85,-.05],.62+u*.35,.24,[0,0,1],['#175a66','#1f7a78','#123f52','#5a2056'][(k+i+(s>0?1:0))%4],{lift:.2});}
    /* thorns round the outer mirrors */
    add(aim(mesh(spike(.16,.5,{d:.5}),GO2,{kind:'metal',seed:i}),[x+D.x*.6,y+D.y*.6,z+.1],[D.x,D.y,0]));}
  for(let i=0;i<10;i++){const a=-.12+(Math.PI+.24)*(i+.5)/10,[x,y]=E(a,2.28);add(place(shard(.82,1.05,i+31),[x,y,F[2]+.32],[-.05,-x*.08,a-1.5708]));}
  for(let i=0;i<7;i++){const a=Math.PI*(i+.5)/7,[x,y]=E(a,1.42);add(place(shard(.6,.8,i+51,{watch:i%2===0}),[x,y,F[2]+.5],[-.05,-x*.1,a-1.5708]));}
  /* ---- body, upright, chest out ---- */
  const lump=(c,q,col,s)=>add(mesh(crag(1,s,{jag:.04,cuts:2}),col,{at:c,scale:q,seed:s}));lump([0,2.5,.1],[.92,1.2,.78],T2,3);lump([0,3.2,.38],[.85,.8,.66],T2,4);
  const teal=(p,u,q)=>q<.38?T1:q<.6?T3:q<.9?T2:P1,plum=(p,u,q)=>q<.4?P1:q<.7?P2:P3;
  coat(B,[0,2.45,.1],[.96,1.22,.82],125,(p,u,q)=>Math.abs(u[0])<.35&&u[2]>.4?plum(p,u,q):teal(p,u,q),{len:.42,w:.32,seed:2,lift:.25,m:.62,root:.7});
  coat(B,[0,3.2,.38],[.88,.82,.7],100,teal,{len:.38,w:.30,seed:3,lift:.25,m:.62,root:.7});
  /* thighs, shins, talons */
  for(const s of [-1,1]){lump([s*.6,1.65,.15],[.46,.68,.5],P2,6+s);coat(B,[s*.6,1.65,.15],[.5,.72,.54],75,plum,{len:.42,w:.28,seed:8+s,lift:.25,m:.6,root:.7});
    const fz=s<0?.75:.1;add(limb([[s*.64,1.25,.2,.24],[s*.7,.72,fz-.35,.15],[s*.74,.16,fz,.14]],GO2,{seed:4,n:6}));for(let i=0;i<4;i++)add(mesh(ring(.17-i*.008,.03,{n:6,m:3}),GO,{kind:'metal',at:[s*(.7+i*.01),.68-i*.12,fz-.32+i*.07],rot:[1.2,0,0]}));
    for(let i=0;i<4;i++){const a=i===3?-1.6:1.57+(i-1)*.62,c=Math.cos(a),q=Math.sin(a),l=i===3?.35:.55,X=s*.74,A=[X+c*l,.16,fz+q*l];add(mesh(tube([[X,.18,fz,.14],[X+c*l*.55,.26,fz+q*l*.55,.12],[...A,.1]],{n:5,jag:.06,seed:i}),GO2,{seed:i}),horn(A,[c,.15,q],.42,.1,DK,{curl:[0,-.55,0],rings:4}));}
    add(horn([s*.72,.55,fz-.35],[0,.3,-1],.4,.08,DK,{rings:3}));}
  /* sash of film running off his hips to the floor: the reel he keeps showing */
  const strip=(P,w)=>{for(let i=0;i<P.length-1;i++){const a=V(P[i]),b=V(P[i+1]),d=b.clone().sub(a),m=film(d.length()*1.03,w,i);orient(m,P[i],d.toArray(),P[i][4]||[.2,.3,1]);add(m);}};
  strip(spline([[-.75,2.15,.85,0],[-.1,1.75,1.05,0],[.5,1.95,.9,0]],5).map(p=>p.slice(0,3)),.36);strip(spline([[.45,1.95,.98,0],[.4,1.3,1.15,0],[.15,.7,1.1,0],[.35,.2,1.35,0],[.95,.05,1.75,0]],8).map(p=>p.slice(0,3)),.36);
  /* reel on the chest */
  const reel=group(mesh(loft([{y:-.06,rx:.46,rz:.46},{y:.06,rx:.46,rz:.46}],{n:14}),GO,{kind:'metal',rot:[1.57,0,0]}),mesh(ring(.46,.05,{n:14,m:4}),GO2,{kind:'metal'}));for(let i=0;i<5;i++){const a=i/5*6.283+.3;reel.add(mesh(poly(Array.from({length:7},(_,j)=>[Math.cos(a)*.27+Math.cos(j/7*6.283)*.1,Math.sin(a)*.27+Math.sin(j/7*6.283)*.1]),.07),'#130b1a',{jit:0}));}reel.add(mesh(gem(.1,1),accent,{kind:'glow',at:[0,0,.08]}));add(place(reel,[0,2.88,1.1],[.12,0,.2]));
  add(chain([[-.72,3.75,.62],[-.42,3.3,1.05],[-.2,3.2,1.12]],.08,GO),chain([[.72,3.75,.62],[.42,3.3,1.05],[.2,3.2,1.12]],.08,GO));
  /* ---- neck ---- */
  const K=spline([[0,3.55,.3,.62],[0,4.2,.05,.46],[0,5.0,.02,.38],[0,5.75,.42,.38]],10);add(mesh(tube(K,{n:8,jag:.03}),T2));K.slice(1).forEach((p,i)=>coat(B,p.slice(0,3),[p[3]*1.03,p[3]*.8,p[3]*1.03],26,i<2?plum:teal,{len:.36,w:.24,seed:i+40,lift:.25,m:.6,root:.7,back:-.7,out:.35}));
  /* ruff: high collar of long plumes behind the head, gold tips */
  for(let j=0;j<2;j++)for(let i=0;i<15;i++){const a=-.55+(Math.PI+1.1)*i/14,c=Math.cos(a),q=Math.sin(a),o=[c*.5,3.74+q*.12,.32-.25*q+j*.1],d=[c*1,.35+.75*Math.max(0,q),.18-.2*q];B.leaf(o,d,(j?.72:1.05)*(.9+r()*.2),.3,[0,.5,1],j?(i%2?P3:P1):(i%2?P2:P1),{lift:.2,m:.6,bend:.12});const l=(j?.72:1.05),D=V(d).normalize();if(!j)add(mesh(gem(.075,1.7),GO,{kind:'metal',at:[o[0]+D.x*l*.95,o[1]+D.y*l*.95,o[2]+D.z*l*.95+.08],rot:[0,0,a-1.57]}));}
  /* ---- arms: wings with claws ---- */
  const arm=(s,el,wr,seed)=>{const sh=[s*.78,3.55,.2];add(limb([[...sh,.34],[...el,.24],[...wr,.14]],T2,{seed,n:7}));coat(B,sh,[.42,.42,.42],40,teal,{len:.42,w:.28,seed:seed+9,m:.6,root:.7});const L=(a,b,u)=>a.map((q,i)=>q+(b[i]-q)*u);
    for(let k=0;k<3;k++)for(let i=0;i<9;i++){const u=i/8,p=u<.5?L(sh,el,u*2):L(el,wr,u*2-1);B.leaf([p[0],p[1]-.05,p[2]+.08-k*.09+.12*(k===0)],[s*(.55-.25*u),-1,-.12],[.5,.85,1.25][k]*(1-.35*Math.abs(u-.45)),.30,[s*.3,.1,1],[[T3,T1],[T1,P1],[P2,T2]][k][i%2],{lift:.18,m:.65,root:.5});}};
  arm(-1,[-1.4,2.6,.55],[-1.5,3.05,1.35],3);arm(1,[1.5,2.7,.35],[1.36,2.2,1.25],5);
  /* claws */
  const hand=(at,dir,s,nz)=>{const g=group(mesh(crag(.2,3),GO2,{at:[0,.12,0]}));for(let i=0;i<4;i++){const u=(i-1.5)/1.5;g.add(mesh(tube([[u*.13,.18,0,.07],[u*.24,.42,.1,.06],[u*.26,.58,.24,.045]],{n:5}),GO2,{seed:i}),horn([u*.26,.57,.23],[u*.2,.6,.8],.34,.055,DK,{curl:[0,-.7,0],rings:4}));}g.scale.setScalar(Math.abs(s));add(orient(g,at,dir,nz));};
  hand([1.36,2.2,1.25],[.45,.35,.8],1.45,[-.5,-.6,.6]);hand([-1.5,3.05,1.35],[0,1,.15],-1,[.4,0,1]);
  /* the hand mirror */
  const hm=group(mesh(tube([[0,-.62,0,.06],[0,-.5,0,.09],[0,.15,0,.06],[0,.3,0,.1]],{n:6}),GO,{kind:'metal'}),mesh(ring(.5,.09,{n:12,m:4}),GO,{kind:'metal',at:[0,.85,0],scale:[.88,1.1,1]}),mesh(loft([{y:-.03,rx:.45,rz:.55},{y:.03,rx:.45,rz:.55}],{n:12}),'#120c18',{at:[0,.85,0],rot:[1.57,0,0]}));for(let i=0;i<9;i++){const a=i/9*6.283,b=(i+1)/9*6.283-.05,c=[.07,.95];hm.add(mesh(geo([c[0]*.9+Math.cos(a)*.03,c[1]+Math.sin(a)*.03,.06,Math.cos(a)*.4,.85+Math.sin(a)*.5,.05,Math.cos(b)*.4,.85+Math.sin(b)*.5,.07]),MIR[(i*5)%6],{kind:'metal',seed:i}));}hm.add(place(eye(.42),[0,.86,.1]));for(let i=0;i<5;i++){const a=.5+i*.54;hm.add(aim(mesh(spike(.13,.26,{d:.5}),GO2,{kind:'metal'}),[Math.cos(a)*.48,.85+Math.sin(a)*.6,0],[Math.cos(a),Math.sin(a),0]));}
  add(place(hm,[-1.5,3.5,1.48],[-.05,.42,.14]));
  /* ---- head ---- */
  const h=group(),H=bag();h.add(mesh(hull([{z:-.5,h:[[0,.24],[.2,.18],[.24,-.08],[0,-.22]]},{z:-.15,h:[[0,.42],[.32,.32],[.4,-.05],[.26,-.3],[0,-.34]]},{z:.25,h:[[0,.38],[.26,.3],[.36,-.02],[.24,-.26],[0,-.28]]},{z:.5,h:[[0,.22],[.14,.18],[.2,-.02],[.15,-.17],[0,-.18]]}],{jag:.03,seed:2}),T1,{seed:2}));
  coat(H,[0,.02,-.15],[.42,.42,.45],70,(p,u,q)=>u[2]>.35?null:teal(p,u,q),{len:.34,w:.2,dir:[0,-.35,-1],seed:4,back:-1,lift:.25,m:.6,root:.7});
  /* beak: long upper hook, open lower jaw */
  h.add(mesh(tube(spline([[0,.04,.36,.215],[0,.13,.75,.185],[0,.1,1.15,.14],[0,-.1,1.45,.095],[0,-.42,1.5,.01]],10),{n:7,seed:3}),GO,{kind:'metal',jit:.1}),mesh(tube(spline([[0,.2,.4,.06],[0,.33,.8,.075],[0,.27,1.15,.05],[0,.06,1.5,.02]],7),{n:4,flat:1}),GO2,{kind:'metal'}),mesh(tube(spline([[0,-.14,.3,.15],[0,-.32,.68,.12],[0,-.42,.98,.07],[0,-.4,1.2,.01]],7),{n:6}),GO2,{kind:'metal'}),mesh(tube([[0,-.1,.3,.09],[0,-.15,.7,.06],[0,-.22,.95,.04],[.02,-.16,1.12,0]],{n:5,flat:.5}),'#c23a6a'));
  for(const s of [-1,1]){for(let i=0;i<5;i++)h.add(horn([s*(.15-i*.012),-.02+i*.005,.5+i*.14],[s*.1,-1,.1],.15-i*.012,.035,C.bone,{rings:2,curl:[0,0,-.2]}));
    h.add(mesh(poly([[-.3,.02],[-.1,.2],[.24,.16],[.36,.02],[.1,-.16],[-.2,-.14]].map(p=>[p[0]*s,p[1]])),P2,{at:[s*.33,.06,.2],rot:[0,s*1.05,0]}),glare([s*.365,.10,.2],.54,s,accent,{h:.40,tilt:.45,rot:[0,s*.98,0]}),aim(mesh(spike(.16,.72,{d:.45}),P1),[s*.17,.2,.48],[s*.42,.42,-1]),aim(mesh(spike(.1,.5,{d:.5}),GO,{kind:'metal'}),[s*.36,-.08,.1],[s*.4,-.15,-1]));}
  /* dangling wattle, crown and crest */
  for(let i=0;i<3;i++)h.add(mesh(tube([[(i-1)*.08,-.28,.25-i*.02,.07],[(i-1)*.12,-.5-(i===1)*.12,.24,.055],[(i-1)*.12,-.62-(i===1)*.2,.22,0]],{n:5}),P3,{seed:i}));
  h.add(place(crown(),[0,.36,-.1],[-.2,0,-.12]));for(let i=0;i<5;i++){const u=(i-2)/2,e=[u*.5,1.35-.18*u*u,-.55];h.add(mesh(tube(spline([[u*.08,.4,-.12,.035],[u*.22,.9,-.25,.025],[...e,.015]],5),{n:4}),T3),place(shard(.24,.36,i+70,{watch:false}),e,[0,0,-u*.4]),mesh(gem(.055,1.5),accent,{kind:'glow',at:[e[0],e[1],e[2]+.13]}));}
  h.add(H.out());add(place(h,[0,5.95,.6],[.1,-.62,.05],1.5));
  add(B.out());
  /* broken mirrors on the floor */
  for(let i=0;i<9;i++){const a=i/9*6.283+r()*.3,q=1.0+r()*.95,w=.3+r()*.45;add(place(shard(w,w*1.3,i+90,{watch:i%5===2}),[Math.cos(a)*q,.05+r()*.05,Math.sin(a)*q*.8+.25],[-1.5+r()*.25,(r()-.5)*.3,r()*6]));}
  [[-1.55,.4,.8,-.35],[1.65,.3,.95,.3],[-1.1,-.4,.7,-.2],[1.2,-.4,.8,.15]].forEach(([x,z,l,k],i)=>add(place(shard(.5,l*1.3,i+110,{watch:false}),[x,l*.5,z],[-.2,-k,-k])));
  add(motes(20,1.2,2.3,.5,6,accent,{size:.045}));
  return {root,az:.2,el:-.04,exposure:1.15};}
