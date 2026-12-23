/* The Doomscroll Hydra, Many Heads, One Feed: a knot of serpents whose faces are cracked screens. */
import {THREE,C,rng,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,poly,geo} from '../bosskit.js';
import {spline,orient,chain,serp,skin,crag,fissures,debris,frames,V} from './_big1.js';
export const accent='#2fd6ff';
export function build({echo}={}){const c=(a,b)=>echo?b:a,A=c(accent,'#d63cff'),HOT=c('#e8fdff','#ffa8ff'),S=c('#4a5b52','#6a5f80'),S2=c('#354541','#43395a'),BEL=c('#85694a','#7d6f92'),BZ=c('#262b36','#3a2f50'),HORN=c('#cdbb93','#efe6f3'),FIN=c('#7c3a46','#5a2a86'),root=group(),r=rng(8),add=(...m)=>root.add(...m);
  const tone=c(['#0b4a66','#0e5f80','#1280a4','#083749','#1ba3c8'],['#4c1372','#651d92','#8a2abc','#380e58','#b44ade']);
  function head(k,{open=.55,wreck=0}={}){const g=group(),q=rng(k*13+5);
    /* skull behind the slab */
    g.add(mesh(hull([{z:-1.0,h:[[0,.26],[.26,.2],[.32,-.08],[.2,-.34],[0,-.36]]},{z:-.45,h:[[0,.5],[.4,.4],[.5,0],[.34,-.42],[0,-.44]]},{z:-.08,h:[[0,.66],[.44,.6],[.52,.0],[.42,-.5],[0,-.5]]}],{jag:.04,seed:k+3}),S,{seed:k+3}));
    /* bezel with a bitten corner */
    const cx=k%2?1:-1,B=[[-.5,-.52],[-.42,-.62],[.42,-.62],[.5,-.52],[.52,.4],[.36,.52],[.30,.7],[-.4,.72],[-.52,.62]].map(p=>[p[0]*cx,p[1]]);g.add(mesh(plate(B,.18,{bevel:.04}),BZ,{kind:'metal',seed:k}));
    /* glass: shards round the point of impact */
    const E=[[-.42,-.5],[-.15,-.52],[.15,-.52],[.42,-.5],[.44,-.2],[.44,.12],[.42,.36],[.27,.46],[.22,.6],[0,.62],[-.24,.62],[-.42,.56],[-.44,.25],[-.44,-.1]].map(p=>[p[0]*cx,p[1]]),I=[.12*cx+(q()-.5)*.1,.26],n=E.length,M=E.map(p=>{const f=.36+q()*.26;return [I[0]+(p[0]-I[0])*f,I[1]+(p[1]-I[1])*f];});
    const sh=(pts,z)=>{const m=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length],[0,0]),fly=wreck&&q()<wreck,o=poly(pts.map(p=>[m[0]+(p[0]-m[0])*.93,m[1]+(p[1]-m[1])*.93]),z);g.add(mesh(o,tone[Math.floor(q()*5)],{kind:'glow',jit:.1,at:fly?[(q()-.5)*.35,(q()-.5)*.35,.15+q()*.4]:[0,0,0],rot:fly?[(q()-.5)*.5,(q()-.5)*.5,0]:[0,0,0]}));};
    g.add(mesh(poly(E,.095),c('#04141d','#1a0628'),{grad:0,jit:.02}));for(let i=0;i<n;i++){const j=(i+1)%n;sh([M[i],M[j],E[j],E[i]],.102);sh([I,M[i],M[j]],.105);}
    /* eyes burn through the glass */
    for(const s of [-1,1]){g.add(glare([s*.225,.05,.125],.43,s,HOT,{h:.3,tilt:.52,socket:'#02070b',pupil:''}));g.add(horn([s*.46,.5,-.1],[s*.55,.8,-.55],.95,.13,HORN,{curl:[0,.35,-.2],rings:c(5,4),n:c(6,4)}),horn([s*.5,.1,-.2],[s*1,.25,-.7],.7,.11,HORN,{curl:[0,.4,0],rings:c(4,3),n:c(5,4)}),horn([s*.48,-.3,-.25],[s*1,-.15,-.7],.5,.1,HORN,{rings:3,n:4}));if(echo)g.add(horn([s*.22,.66,-.1],[s*.25,1,-.2],.75,.1,HORN,{rings:3,n:4}));
      /* hood of ribs and skin */
      const rib=[[1.0,.75],[1.18,.2],[1.05,-.4],[.72,-.95]].map(p=>[[s*.34,p[1]*.35,-.62,.05],[s*p[0]*.72,p[1]*.8,-.66,.05],[s*p[0],p[1],-.42,.012]]);(k>6?[]:rib).forEach((b,i)=>{g.add(mesh(tube(b,{n:4}),HORN));if(i<3)g.add(skin(b,rib[i+1],i%2?FIN:S2,{seed:k*5+i,nx:2,ny:3,scallop:.3,sag:[0,0,-.05]}));});
      g.add(limb([[s*.42,-.3,-.35,.13],[s*.44,-.6,-.2,.11],[s*.38,-.78,.05,.05]],S2,{n:c(5,4)}));}
    /* fangs out of the frame, jaw hanging open */
    g.add(mesh(hull([{z:-.35,h:[[0,-.4],[.36,-.4],[.36,-.56],[0,-.56]]},{z:.12,h:[[0,-.54],[.38,-.54],[.36,-.66],[0,-.66]]}],{}),S2));
    g.add(fangs([0,-.62,.02],.74,7,.36,{bow:.08,color:C.bone,long:[1,5],seed:k}));
    const J=group(mesh(hull([{z:-.5,h:[[0,.02],[.32,.06],[.36,-.12],[.2,-.24],[0,-.24]]},{z:.1,h:[[0,0],[.33,.06],[.37,-.08],[.2,-.22],[0,-.22]]},{z:.5,h:[[0,.02],[.17,.06],[.2,-.03],[.12,-.14],[0,-.14]]}],{seed:k}),S,{seed:k+5}),fangs([0,.04,.2],.58,6,.3,{dir:1,bow:.26,color:C.bone,seed:k+4,long:[1,5]}),mesh(tube([[0,.06,-.3,.08],[.03,.16,.2,.065],[-.04,.08,.62,.05],[.0,-.12,.86,.03]],{n:5}),A,{kind:'glow'}),mesh(tube([[0,-.12,.86,.03],[.1,-.2,1.04,0]],{n:4}),A,{kind:'glow'}),mesh(tube([[0,-.12,.86,.03],[-.1,-.24,1.0,0]],{n:4}),A,{kind:'glow'}));for(let i=0;i<3;i++)J.add(horn([0,-.2,-.2+i*.28],[0,-1,-.3],.34-i*.06,.07,HORN,{rings:2,n:4}));
    g.add(place(J,[0,-.66,-.16],[open,0,0]));g.add(mesh(poly([[-.3,0],[.3,0],[.22,-.34],[-.22,-.34]],0),c('#0b3b50','#4d1578'),{kind:'glow',at:[0,-.62,-.3]}));
    /* red badge that never clears */
    g.add(mesh(rock(.13,2,.05),c('#ff3b30','#ff4fa0'),{kind:'glow',at:[-.47*cx,.66,.08],scale:[1,1,.5]}));return g;}
  /* neck roots, heads: [x,y,z] position, scale, turn */
  const H=[{p:[-.1,3.95,1.75],k:1.28,r:[.12,-.05,.05],b:[0,1.2,.35],m:[.55,2.4,-.1],w:.6,o:.62},{p:[-1.42,5.35,.55],k:.96,r:[.2,-.25,.14],b:[-.5,1.3,-.1],m:[-1.35,3.1,-.75],w:.46},{p:[1.42,5.2,.45],k:1.0,r:[.18,.42,-.12],b:[.5,1.3,-.1],m:[1.55,3.0,-.8],w:.46},{p:[.05,6.55,-.15],k:.9,r:[.3,.05,-.06],b:[0,1.4,-.5],m:[-.25,4.0,-1.15],w:.46},{p:[-1.75,2.75,1.35],k:.84,r:[.0,-.4,.22],b:[-.7,1.0,.2],m:[-1.75,1.7,.15],w:.4},{p:[1.8,2.6,1.3],k:.86,r:[.02,.5,-.2],b:[.7,1.0,.2],m:[1.85,1.55,.1],w:.4}];
  if(echo)H.push({p:[-2.05,4.2,-.2],k:.68,r:[.1,-.5,.3],b:[-.5,1.2,-.4],m:[-1.9,2.6,-.9],w:.32},{p:[2.1,4.05,-.2],k:.68,r:[.1,.7,-.3],b:[.5,1.2,-.4],m:[1.95,2.5,-.9],w:.32});
  H.forEach((h,i)=>{const e=new THREE.Euler(...h.r),f=new THREE.Vector3(0,0,1).applyEuler(e),b=[0,1,2].map(j=>h.p[j]-[f.x,f.y,f.z][j]*.8*h.k),b2=[b[0]-f.x*.5,b[1]-.55*h.k,b[2]-f.z*.55],w=h.w;
    const P=spline([[...h.b,w*1.35],[(h.b[0]+h.m[0])/2,(h.b[1]+h.m[1])/2-.05,(h.b[2]+h.m[2])/2-.15,w*1.1],[...h.m,w*.9],[...b2,w*.72],[...b,w*.62]],c(14,10));add(serp(P,{back:[0,.3,-1],color:S,color2:S2,belly:BEL,spine:HORN,n:c(8,7),seed:i*7+3,size:c(.62,.8),rows:c([.95,1.55],[1.2]),spines:2,spineL:.5,lift:.17}));
    if(i<c(1,0))add(chain(P.slice(5,11).map((p,j)=>[p[0]+Math.sin(j*1.3)*p[3]*1.15,p[1],p[2]+Math.cos(j*1.3)*p[3]*1.15]),.085,BZ,{n:10}));
    if(echo)add(fissures(P,i>5?1:2,A,{t:.035,push:1.14,len:5}));add(place(head(i,{open:h.o||.5,wreck:echo?(i>5?.6:i?.22:0):(i===4?.12:0)}),h.p,h.r,h.k));});
  /* coils at the foot, tail tip raised */
  const T=[],N=c(25,20);for(let i=0;i<=N;i++){const u=i/N,a=1.9+u*8.2,q=2.0-u*.95;T.push([Math.cos(a)*q,.3+u*.75+(u<.12?(.12-u)*6:0),Math.sin(a)*q*.78,Math.min(.06+u*3.2,.44)+u*.14]);}
  add(serp(T,{back:[0,1,0],color:S,color2:S2,belly:BEL,spine:HORN,n:9,seed:77,size:.55,rows:c([.3,.85,1.4],[.4,1.2]),spines:3,spineL:.45}));
  add(mesh(loft([{y:.1,rx:1.4,rz:1.15},{y:.9,rx:1.2,rz:1.0},{y:1.7,rx:.75,rz:.65}],{n:10,jag:.06,seed:4}),S2));
  /* cables and dead phones round the base */
  add(ground(2.3,c('#3f4452','#362d4c')));for(let i=0;i<13;i++){const a=i/13*6.283+.2,q=1.95+r()*.25,dead=i%3;if(Math.sin(a)<-.3)continue;const g=group(mesh(plate([[-.17,-.3],[.17,-.3],[.19,.26],[.12,.32],[-.17,.32]],.06,{bevel:.012}),BZ,{kind:'metal',seed:i}),mesh(poly([[-.13,-.25],[.13,-.25],[.14,.22],[-.13,.26]],.033),dead?'#141a22':tone[i%5],{kind:dead?'matte':'glow'}));add(place(g,[Math.cos(a)*q,.16+r()*.15,Math.sin(a)*q*.82],[-1.0+r()*.7,(r()-.5)*1.4,(r()-.5)*2]));}
  for(let i=0;i<5;i++){const a=i*1.2+.5;add(mesh(tube(spline([[Math.cos(a)*1.2,.7,Math.sin(a),.05],[Math.cos(a+.3)*1.75,.25,Math.sin(a+.3)*1.5,.045],[Math.cos(a+.8)*2.0,.06,Math.sin(a+.8)*1.65,.045],[Math.cos(a+1.2)*1.9,.3,Math.sin(a+1.2)*1.6,.03]],9),{n:4}),BZ));}
  if(echo)add(debris(6,1.4,2.4,.8,6.8,'#7d7292',A,{size:.14}));
  add(motes(c(26,16),1,2.4,.4,6.4,A,{size:.045}));
  return {root,az:.18,el:-.05,accent:echo?A:undefined};}
