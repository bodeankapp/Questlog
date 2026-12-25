/* Next Year, Maybe: always starting on the first of January. A gaunt stag that carries every put-off beginning in its dead crown. */
import {THREE,C,rng,geo,loft,gem,box,ring,rock,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,cracks,hull,poly} from '../bosskit.js';
import {spline,orient,crag,chain,V} from './_big1.js';
import {bag,coat} from './_jf.js';
import {clock,gift,stub} from './_novdec.js';
export const accent='#ff4d6d';
const A=accent,F1='#41664f',F2='#2d4a3b',F3='#5f8565',F4='#1c2f28',BN='#d8c9a0',BN2='#a8946c',AN='#8d7752',AN2='#6a5638',RB='#b52a44',GD='#c79a45',FR=['#dfeef0','#b8d4d8','#f4fbfa'],WP=['#661f2c','#7d2a3a','#94753a','#28503f','#a39671'];
export function build(){const root=group(),r=rng(6),add=(...m)=>root.add(...m),B=bag(),sin=Math.sin,cos=Math.cos,PI=Math.PI;
  const shade=(p,u,q)=>u[1]>.75&&q<.35?FR[1]:q<.4?F1:q<.62?F3:q<.9?F2:F4;
  /* ---- a starved body: spine, ribs, hips ---- */
  const secs=[[-2.35,3.75,.45,.55],[-1.9,3.95,.72,.8],[-1.2,3.95,.62,.72],[-.4,3.9,.78,.95],[.5,3.95,.92,1.15],[1.2,4.1,.86,1.05],[1.6,4.35,.6,.75]];
  add(mesh(hull(secs.map(([z,y,w,h])=>({z,y,h:[[0,h],[w*.62,h*.72],[w,h*.05],[w*.72,-h*.7],[0,-h]]})),{jag:.05,seed:4}),F2,{seed:4,jit:.13}));
  for(let i=0;i<6;i++){const z=-.75+i*.33,k=1+.05*i;for(const s of [-1,1])add(mesh(tube(spline([[s*.2,4.85+.03*i,z-.1,.05],[s*.86*k,4.5,z-.05,.075],[s*.96*k,3.9,z+.05,.08],[s*.7*k,3.2,z+.2,.06],[s*.2,2.95-.03*i,z+.25,.02]],7),{n:5}),i%2?BN2:'#8f9a78',{seed:i}));}
  coat(B,[0,4.35,1.25],[.98,1.05,.85],80,shade,{len:1.0,w:.36,seed:3,out:.22,back:-.6});coat(B,[0,4.1,-1.85],[.85,.85,.7],36,shade,{len:.75,w:.34,seed:4,out:.2,back:-.9});
  for(let i=0;i<9;i++)add(orient(mesh(spike(.34,.75+.35*(i%2)+.09*i,{d:.5}),BN2,{seed:i}),[0,4.75+.08*Math.abs(i-4)*.6,-1.95+i*.36],[0,1,-.5]));
  /* ---- legs: thin, knuckled, on hooves of black ice ---- */
  const hoof=(at,rot,s=1)=>{const g=group();for(const q of [-1,1]){g.add(mesh(loft([{y:-.5,rx:.24,rz:.40,z:.10},{y:-.36,rx:.25,rz:.40,z:.08},{y:0,rx:.17,rz:.23}],{n:6,jag:.05,seed:3+q}),'#26343f',{kind:'metal',at:[q*.17,0,.02],jit:.2,grad:-.35}));g.add(cracks([[[q*.10,-.08,.27],[q*.22,-.24,.40],[q*.12,-.36,.47],[q*.2,-.47,.5]]],'#a9e4f2',.022));}
    for(let i=0;i<7;i++){const a=i/7*6.283;g.add(aim(mesh(spike(.2,.42,{d:.6}),FR[i%3],{seed:i}),[cos(a)*.2,.12,sin(a)*.2],[cos(a)*.45,-1,sin(a)*.45]));}g.scale.setScalar(s);g.position.set(...at);g.rotation.set(...rot);add(g);};
  const leg=(P,sd)=>{add(limb(P,F2,{n:7,seed:sd,muscle:-.12,jag:.05}));P.slice(1,-1).forEach((p,i)=>add(mesh(rock(p[3]*1.38,sd+i,.12),i?BN2:F1,{at:p.slice(0,3),seed:i})));const c=P[0];coat(B,[c[0],c[1]-.2,c[2]],[c[3]*1.15,c[3]*1.5,c[3]*1.15],28,shade,{len:.75,w:.32,seed:sd,out:.2,back:-.9});};
  leg([[.62,3.75,1.15,.46],[.78,2.35,1.35,.24],[.74,1.2,1.15,.17],[.76,.5,1.25,.15]],3);hoof([.76,.5,1.28],[0,.1,0]);
  leg([[-.62,3.75,1.2,.46],[-1.0,3.2,2.65,.27],[-1.08,2.15,2.45,.18],[-1.12,1.7,2.6,.16]],5);hoof([-1.12,1.62,2.66],[.7,-.15,0],1.15);
  leg([[.58,3.7,-1.75,.52],[.72,2.6,-1.5,.30],[.74,1.45,-2.25,.18],[.74,.5,-2.0,.15]],7);hoof([.74,.5,-1.95],[0,.1,0]);leg([[-.58,3.7,-1.75,.52],[-.74,2.6,-1.4,.30],[-.78,1.45,-2.1,.18],[-.78,.5,-1.8,.15]],9);hoof([-.78,.5,-1.75],[0,-.1,0]);
  /* black ice under it, one stamp away from breaking */
  for(let i=0;i<13;i++){const a=i/13*6.283,q=1.1+.8*r();add(mesh(plate([[-.55,-.4],[.3,-.5],[.6,.1],[.1,.5],[-.5,.3]],.1,{bevel:.02}),i%3?'#2b3d49':'#48606d',{kind:'metal',at:[cos(a)*q*.8,.02,sin(a)*q*1.15],rot:[1.57,0,r()*6],seed:i,jit:.2}));}
  /* ---- neck ---- */
  const N=spline([[0,4.35,1.35,.85],[0,5.05,1.85,.74],[0,5.65,2.2,.62],[0,6.15,2.5,.56]],10);add(mesh(tube(N,{n:9,jag:.05,seed:4}),F4));N.forEach((p,i)=>{if(i%2===0)coat(B,p.slice(0,3),[p[3]*1.12,.55,p[3]*1.12],34,shade,{len:.8,w:.34,seed:i+30,out:.32,back:-.9});});
  /* frost beard and mane */
  for(let i=0;i<54;i++){const u=i%9/8*2-1,t=Math.floor(i/9)/6,y=5.75-1.3*t,w=.62+.3*t,z=2.95-.45*t+.25*(1-u*u);B.leaf([u*w,y,z-.55*u*u],[u*.25,-1,.18],.95+.5*r(),.24,[u*.6,.1,1],FR[i%3],{lift:.35,root:.4});}
  /* ---- head: a skull that outgrew its skin ---- */
  const h=group(),H=bag();h.add(mesh(crag(.62,5,{cuts:3,jag:.05}),F2,{at:[0,.1,-.1],scale:[1,1,1.05]}));coat(H,[0,.1,-.15],[.68,.66,.68],70,(p,u,q)=>u[2]>.35?null:shade(p,u,q),{len:.5,w:.2,seed:12,out:.3,back:-.95});
  h.add(mesh(hull([{z:.05,h:[[0,.66],[.36,.58],[.62,.22],[.52,-.2],[0,-.3]]},{z:.45,h:[[0,.55],[.32,.46],[.56,.12],[.42,-.24],[0,-.28]]},{z:.85,h:[[0,.32],[.2,.27],[.36,.02],[.32,-.26],[0,-.28]]},{z:1.4,h:[[0,.17],[.15,.13],[.27,-.05],[.26,-.29],[0,-.3]]},{z:1.78,h:[[0,.08],[.13,.05],[.24,-.1],[.2,-.31],[0,-.33]]},{z:1.92,h:[[0,-.02],[.08,-.03],[.13,-.13],[.1,-.27],[0,-.28]]}],{jag:.03,seed:3}),BN,{seed:3,jit:.12,grad:.3}));
  /* cracks, nose hollow, long teeth */
  for(const s of [-1,1]){h.add(mesh(poly([[0,.1],[s*.09,.05],[s*.1,-.08],[s*.02,-.12]]),'#1a1210',{at:[s*.03,-.10,1.945],jit:0}));
    h.add(mesh(crag(.27,7),'#1a0f12',{at:[s*.44,.17,.52],scale:[.75,.8,.8],rot:[0,s*.6,0]}));h.add(glare([s*.45,.18,.745],.54,s,A,{h:.46,tilt:.42,rot:[0,s*.62,0],socket:'#170b0e'}));
    /* brow ridge of bone, frost lashes */
    h.add(place(group(mesh(hull([{z:-.30,h:[[0,.1],[.1,.05],[.12,-.08],[0,-.08]]},{z:0,h:[[0,.17],[.15,.08],[.15,-.09],[0,-.07]]},{z:.30,h:[[0,.09],[.09,.04],[.08,-.09],[0,-.09]]}],{seed:5,jag:.05}),BN,{rot:[s*.1,1.57-s*.66,0]})),[s*.41,.44,.67],[0,0,s*.34]));for(let i=0;i<4;i++)h.add(aim(mesh(spike(.07,.26),FR[i%3]),[s*(.25+.13*i),.42-.02*i,.88-.09*i],[s*.25,-.25,1]));
    /* ears, torn */
    h.add(mesh(poly([[0,-.1],[.28,-.22],[.72,-.06],[1.0,.18],[.55,.24],[.12,.18]].map(p=>[p[0]*s*.9,p[1]*.9])),F1,{at:[s*.5,.32,-.15],rot:[0,-s*.35,-s*.12]}),mesh(poly([[.12,-.05],[.35,-.12],[.75,.1],[.4,.14]].map(p=>[p[0]*s*.9,p[1]*.9])),'#7c4a4a',{at:[s*.5,.32,-.13],rot:[0,-s*.35,-s*.12]}));
    for(let i=0;i<6;i++)h.add(horn([s*(.23+.012*i),-.27,1.68-i*.17],[s*.05,-1,.05],.2+.08*(i%2),.05,'#efe3c2',{rings:2,seed:i}));}
  h.add(cracks([[[.05,.5,.52],[-.03,.38,.75],[.07,.25,1.0],[.0,.18,1.25]],[[-.3,.33,.72],[-.24,.2,.92],[-.3,.08,1.1]]],A,.022));
  const J=group(mesh(hull([{z:0,h:[[0,.05],[.38,.06],[.4,-.12],[.22,-.24],[0,-.25]]},{z:.8,h:[[0,0],[.24,.03],[.25,-.1],[.14,-.18],[0,-.2]]},{z:1.5,h:[[0,.02],[.15,.04],[.16,-.06],[.08,-.13],[0,-.14]]}],{seed:4}),BN2,{seed:4}),mesh(poly([[-.22,0],[.22,0],[.12,1.35],[-.12,1.35]]),'#4a1420',{at:[0,.05,.05],rot:[1.57,0,0]}));for(const s of [-1,1])for(let i=0;i<5;i++)J.add(horn([s*(.13+.025*i),.02,1.42-i*.2],[0,1,.05],.17+.05*(i%2),.045,'#efe3c2',{rings:2,seed:i}));
  h.add(place(J,[0,-.32,.12],[.42,0,0]),mesh(gem(.16,1.2),A,{kind:'glow',at:[0,-.33,.55]}));for(let i=0;i<9;i++){const u=i/8*2-1;J.add(aim(mesh(spike(.12,.55+.5*(1-u*u)),FR[i%3],{seed:i}),[u*.16,-.12,1.25-.7*Math.abs(u)],[u*.1,-1,.25]));}
  /* ---- antlers: a dead tree, hung with everything that was going to start ---- */
  const K=group(),KB=bag(),T={};const beam=(pts,n,c,sd)=>{const P=spline(pts,n);K.add(mesh(tube(P,{n:6,jag:.10,seed:sd}),c,{seed:sd,jit:.14,grad:.25}));return P;};
  for(const s of [-1,1]){const k=s<0?1:.96,P=beam([[s*.28,.55,-.05,.25],[s*.85,1.15,-.35,.21],[s*1.65,1.95,-.3,.17],[s*2.05,3.0,.0,.13],[s*1.85,4.05*k,.25,.085],[s*1.35,4.75*k,.4,.0]],16,AN,s+4);T[s]={P};
    const tine=(i,d,l,w,sub=[],sd=1)=>{const p=P[i],e=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l],m=[p[0]+d[0]*l*.5+s*.06,p[1]+d[1]*l*.42,p[2]+d[2]*l*.5];const q=beam([[p[0],p[1],p[2],w],[...m,w*.75],[...e,0]],5,sd%2?AN:AN2,sd);sub.forEach(([f,dd,ll])=>{const a=q[f];beam([[a[0],a[1],a[2],w*.55],[a[0]+dd[0]*ll*.5,a[1]+dd[1]*ll*.45,a[2]+dd[2]*ll*.5,w*.38],[a[0]+dd[0]*ll,a[1]+dd[1]*ll,a[2]+dd[2]*ll,0]],3,AN2,sd+f);});return q;};
    T[s].t=[tine(1,[s*.25,.5,1],1.0,.12,[],1),tine(4,[-s*.35,1,.25],1.55,.13,[[2,[s*.6,1,.1],.6],[3,[-s*.7,.8,.3],.5]],2),tine(6,[s*.95,.35,.45],1.05,.12,[[2,[s*.3,1,.2],.65]],3),tine(8,[-s*.6,.9,.3],1.45,.12,[[2,[s*.35,1,0],.65],[3,[-s*.8,.35,.3],.45]],4),tine(10,[s*.9,.7,.1],.95,.10,[[3,[s*.1,1,.1],.45]],5),tine(12,[-s*.8,.7,.2],1.0,.085,[[2,[s*.1,1,.1],.5]],6),tine(13,[s*.8,.75,.0],.75,.07,[],7)];
    for(let i=3;i<15;i+=2)KB.leaf([P[i][0],P[i][1]-P[i][3]*.8,P[i][2]],[0,-1,0],.3+.25*r(),.09,[0,0,1],FR[i%3],{lift:.5});
    for(let i=2;i<14;i+=2)K.add(mesh(gem(P[i][3]*1.15,1),'#e6eff0',{at:[P[i][0],P[i][1]+P[i][3]*.72,P[i][2]],scale:[1.4,.45,1],jit:.05,seed:i}));}
  const on=(q,i,o,y=-.02)=>{const p=q[i];o.position.set(p[0],p[1]+y,p[2]+.06);K.add(o);return o;},str=(l,o)=>{const g=group(mesh(tube([[0,0,0,.028],[0,-l,0,.028]],{n:4}),RB));o.position.y=-l;g.add(o);return g;};
  on(T[-1].P,8,str(.25,clock(.50,{t:[-.12,.0],seed:1})));on(T[1].P,9,str(.35,clock(.44,{t:[-.2,-.06],seed:2,face:'#d6cdb8'})));on(T[1].t[6],4,str(.15,clock(.33,{t:[-.1,0],seed:3})));on(T[-1].t[3],4,str(.12,clock(.30,{t:[-.15,0],seed:4,face:'#efe3c4'})));on(T[1].t[5],3,str(.15,clock(.27,{seed:5})));
  on(T[-1].t[6],4,gift(.50,'#a6354a',GD,{seed:1,l:.4}));on(T[1].t[3],3,gift(.42,'#3a7058',RB,{seed:2,l:.3}));on(T[-1].t[4],3,gift(.36,'#d0ab58',RB,{seed:3,l:.35}));
  [[T[-1].t[1],2,.34,1],[T[1].t[1],2,.26,1],[T[-1].P,11,.3,1],[T[1].P,12,.34,1],[T[-1].t[5],2,.2,0],[T[1].t[2],2,.24,1],[T[-1].t[0],2,.24,0],[T[1].t[0],2,.28,1]].forEach(([q,i,l,lit],j)=>on(q,i,stub(l,.10,j%3?'#e8dcc0':'#b8455a',{lit:!!lit,seed:j}),.09));
  K.add(KB.out());h.add(H.out(),place(K,[0,.14,-.05],[-.06,0,0],[.74,.72,.74]));add(place(h,[0,6.45,2.75],[.16,.02,-.04],1.72));
  /* ---- the cloak: torn wrapping paper over the back ---- */
  const cl=(s)=>{const nx=11,ny=8,v={},q=rng(s+20),P=[];for(let j=0;j<=ny;j++){P[j]=[];for(let i=0;i<=nx;i++){const u=i/nx,t=j/ny*(j===ny?(i%2?.80:1.02)-q()*.1:1),z=1.35-3.6*u,a=Math.min(1,t*2.3),w=(1.02+.16*sin(u*PI))*sin(a*1.57)+.42*t+.07*sin(u*19)*t,y=5.12-.3*sin(u*PI)-(1-cos(a*1.57))*.55-Math.max(0,t-.2)*3.0+.12*u;P[j][i]=[s*w,y,z-.35*t*u];}}
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if((j===ny-2&&i===4)||(j===ny-3&&i===8)||(j===ny-1&&(i===4||i===9)))continue;const d=(i+j)%4,c=j===ny-1?GD:d===0?WP[4]:d===2?(i%3?WP[2]:WP[3]):(i+2*j)%5?WP[0]:WP[1],o=v[c]=v[c]||[],[a,b,e,f]=[P[j][i],P[j][i+1],P[j+1][i+1],P[j+1][i]];o.push(...((i+j)%2?[a,f,b,b,f,e]:[a,f,e,a,e,b]).flat());}
    return group(Object.keys(v).map((c,i)=>mesh(geo(v[c]),c,{kind:c===GD?'metal':'matte',seed:i,jit:.14,grad:.1})));};
  add(cl(1),cl(-1));
  /* calendar pages: rows of days, all crossed out */
  const page=(at,rot,s,sd)=>{const g=group(mesh(poly([[-.42,.5],[.42,.52],[.45,-.38],[.2,-.55],[-.44,-.5]]),'#e9e0c6',{jit:.06}),mesh(box(.86,.17,.02),RB,{at:[0,.43,.01]}));for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=-.29+i*.195,y=.2-j*.18;g.add(mesh(poly([[-.06,-.055],[.06,-.055],[.06,.055],[-.06,.055]]),'#8c8068',{at:[x,y,.012],jit:.05}));if((i+j*4)<13)g.add(mesh(poly([[-.07,-.06],[-.045,-.07],[.07,.05],[.045,.07]]),A,{at:[x,y,.02],jit:0}));}
    g.position.set(...at);g.rotation.set(...rot);g.scale.setScalar(s);add(g);};
  page([1.62,3.2,.25],[-.12,1.25,.12],1.0,1);page([1.72,2.85,-.95],[-.1,1.45,-.15],.9,2);page([-1.5,3.4,.7],[-.1,-1.1,-.1],.9,3);
  /* ---- ribbon chains, and the great clock on its breast ---- */
  add(chain([[-1.0,4.85,1.55],[-.75,4.2,2.35],[0,3.85,2.85],[.75,4.2,2.35],[1.0,4.85,1.55]],.2,GD));add(mesh(tube(spline([[-.98,5.05,1.45,.09],[-.7,4.55,2.4,.09],[0,4.12,2.98,.09],[.7,4.55,2.4,.09],[.98,5.05,1.45,.09]],12),{n:4,flat:.5}),RB));
  add(place(clock(.66,{t:[-.1,.0],seed:9}),[0,4.05,3.0],[.05,0,0]));for(const s of [-1,1])add(mesh(poly([[0,0],[s*.5,.28],[s*.55,-.16]]),RB,{at:[0,4.12,3.06]}),mesh(poly([[0,0],[s*.34,-.75],[s*.12,-.8]]),'#8f1f36',{at:[0,4.12,2.98]}));
  for(const [p,q] of [[[.77,1.9,1.28],.27],[[-1.05,2.6,2.54],.27],[[.75,2.0,-1.9],.32]])for(let i=0;i<3;i++)add(mesh(ring(q,.05,{n:8,m:3}),i%2?GD:RB,{at:[p[0],p[1]-.18+i*.17,p[2]],rot:[1.4+.3*i,0,0],kind:i%2?'metal':'matte'}));
  add(mesh(tube(spline([[.95,1.95,1.45,.05],[1.3,1.2,1.7,.05],[1.05,.45,1.9,.05],[1.5,.06,2.1,.05],[2.0,.08,1.7,0]],12),{n:4,flat:.4}),RB));
  add(place(gift(.75,'#3a7058',GD,{seed:7,l:.02}),[-1.35,.82,-.1],[0,.5,0]),place(gift(.55,'#a6354a',BN,{seed:8,l:.02}),[1.35,.62,.75],[.0,.3,.1]));
  add(B.out());add(motes(20,1.2,2.4,1,10.5,'#f0fbff',{size:.045}),motes(9,1.0,2.0,3,10.5,A,{size:.05,seed:4}));
  return {root,az:.42,el:-.05,exposure:1.25};}
