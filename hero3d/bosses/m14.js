/* The Sunday Dread: Monday's shadow crawling over the last light of the weekend */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,rock,geo,poly,cracks,hull,fur,bar,curve,PointLight} from './_small2.js';
export const accent='#a05cff';
export function build(){const root=group(),r=rng(14),add=(...m)=>root.add(...m),S1='#4b4562',S2='#332e48',S3='#6d6388',B='#b9a9c9',SUN='#ff9a4a';
  /* the sinking sun behind it, already bitten */
  const sun=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI*2;sun.push([Math.cos(a)*1.55,Math.sin(a)*1.55]);}add(mesh(poly(sun.slice(0,16)),'#e0622e',{kind:'glow',at:[.15,4.35,-1.9]}),mesh(poly(sun.slice(0,16).map(p=>[p[0]*.8,p[1]*.8]),.02),'#ff9a4a',{kind:'glow',at:[.15,4.35,-1.9]}));
  add(ground(2.05,'#3d3650'));
  /* body: rearing shoulder mass sinking to a trailing tail of darkness */
  add(mesh(tube([[0,.6,-2.1,.35],[0,1.1,-1.7,.75],[0,2.0,-1.15,1.05],[0,2.95,-.5,1.3],[0,3.3,.2,1.2],[0,3.05,.8,.8]],{n:11,jag:.07,seed:4}),S1,{seed:4,jit:.14}));
  /* flames of shadow along the back, reaching up */
  for(let i=0;i<34;i++){const u=i/33,a=(r()-.5)*2.5,x=Math.sin(a)*1.15,y=3.0+Math.cos(a)*1.0,l=(1.1+r()*1.1)*(1-Math.abs(a)*.22),z=-.9+r()*1.3;add(aim(mesh(spike(.55,l,{d:.45,bend:-.25}),[S1,S2,S3][i%3],{seed:i}),[x,y,z],[Math.sin(a)*.75,1,-.45+(r()-.5)*.3]));}
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.0;add(horn([Math.sin(a)*.95,3.35+Math.cos(a)*.75,.25],[Math.sin(a)*.75,1,-.25],1.5-Math.abs(i-3)*.18,.2,B,{curl:[Math.sin(a)*-.2,0,-.3],seed:i}));}
  /* mane */
  for(let k=0;k<2;k++)for(let i=0;i<13;i++){const a=(i/12-.5)*4.2;add(aim(mesh(spike(.55,1.05+(i%2)*.3,{d:.35}),k?S3:(i%2?S1:S2),{seed:i+k*20}),[Math.sin(a)*(.72+k*.12),2.75+Math.cos(a)*.62,1.0-k*.35],[Math.sin(a)*1.1,Math.cos(a)*.7-.25,.35-k*.35]));}
  /* forelegs: too long, elbows high, knife claws */
  const leg=(s,pts,c)=>{add(limb(pts,c,{seed:5+s,muscle:.2}));const e=pts[pts.length-1];add(mesh(rock(.36,4,.18),S2,{at:[e[0],e[1],e[2]+.12],scale:[1.15,.7,1.2]}));for(let i=0;i<4;i++){const x=(i-1.5)*.26;add(limb([[e[0]+x*.7,e[1]+.04,e[2]+.25,.13],[e[0]+x*1.15,e[1]+.12,e[2]+.62,.12]],S2,{n:5}),horn([e[0]+x*1.15,e[1]+.12,e[2]+.6],[x*.5,.22,1],.62,.12,C.bone,{curl:[0,-.65,0],seed:i}));}for(let j=0;j<5;j++){const p=pts[1];add(aim(mesh(spike(.36,.95-j*.1,{d:.35}),j%2?S3:S2,{seed:j}),[p[0]+s*.08,p[1]+.25-j*.27,p[2]-.18],[s*.75,.75-j*.25,-.65]));}};
  leg(-1,[[-1.05,3.2,.25,.62],[-1.85,2.5,.45,.4],[-1.3,1.2,1.05,.28],[-1.1,.3,1.35,.24]],S1);leg(1,[[1.05,3.2,.2,.62],[1.8,2.35,.1,.4],[1.45,1.1,.6,.28],[1.3,.28,.85,.24]],S1);
  leg(-1,[[-.7,1.6,-1.2,.5],[-1.35,1.5,-.9,.32],[-1.2,.28,-.7,.2]],S2);leg(1,[[.7,1.6,-1.2,.5],[1.2,1.5,-1.1,.32],[1.1,.28,-1.0,.2]],S2);
  /* rib light: a Monday that is already inside */
  for(const s of [-1,1])for(let i=0;i<4;i++)add(limb([[s*.95,2.65-i*.28,.35-i*.2,.09],[s*.6,2.05-i*.25,.85-i*.2,.09],[s*.1,1.85-i*.22,.95-i*.25,.05]],B,{n:5}));add(mesh(rock(.5,3,.2),'#7a35d8',{kind:'glow',at:[0,2.05,.2]}));
  /* head: long wolf skull half swallowed by shadow */
  const h=group(mesh(hull([{z:-.7,h:[[0,.5],[.45,.4],[.62,0],[.4,-.3],[0,-.35]]},{z:0,h:[[0,.55],[.42,.42],[.6,.05],[.45,-.25],[0,-.28]]},{z:.45,h:[[0,.36],[.26,.26],[.4,-.02],[.34,-.22],[0,-.24]]},{z:1.0,h:[[0,.16],[.17,.1],[.27,-.1],[.24,-.26],[0,-.26]]},{z:1.35,h:[[0,.1],[.13,.04],[.19,-.1],[.16,-.26],[0,-.26]]}],{jag:.05,seed:3}),B,{seed:3}));
  h.add(mesh(hull([{z:-.85,h:[[0,.62],[.55,.45],[.7,0],[.45,-.35],[0,-.4]]},{z:-.15,h:[[0,.68],[.48,.52],[.66,.12],[.52,-.2],[0,-.2]]},{z:.2,h:[[0,.56],[.2,.42],[.3,.2],[.1,.15],[0,.15]]}],{jag:.08,seed:6}),S1,{seed:6}));
  for(const s of [-1,1]){for(let k=0;k<3;k++)h.add(glare([s*(.27+k*.13),.16+k*.17-(k===2?.02:0),.5-k*.22],.48-k*.13,s,k?'#c58aff':'#ffb060',{rot:[-.3,s*(.55+k*.15),0]}));
    h.add(limb([[s*.06,.3,.62,.08],[s*.3,.42,.42,.11],[s*.62,.42,.0,.06]],S2,{n:5}),mesh(poly([[0,.04],[.07,-.03],[0,-.07]]),'#140c1c',{at:[s*.07,.0,1.37]}));h.add(horn([s*.42,.45,-.35],[s*.75,.8,-.35],1.55,.26,S2,{curl:[s*-.25,.6,.35],rings:7}),horn([s*.55,.15,-.4],[s*1,.15,-.2],.85,.18,S2,{curl:[0,.5,.6]}));
    for(let i=0;i<4;i++){const z=.4+i*.26;h.add(horn([s*(.33-i*.05),-.2,z],[s*.12,-1,.1],.26+(i===3?.24:0)+(i%2)*.06,.08,C.bone,{rings:3,curl:[0,0,-.1]}));}}
  const jw=group(mesh(hull([{z:-.4,h:[[0,.05],[.5,.08],[.52,-.1],[.3,-.2],[0,-.2]]},{z:.5,h:[[0,0],[.28,.05],[.28,-.1],[.18,-.18],[0,-.18]]},{z:1.2,h:[[0,.02],[.14,.05],[.14,-.06],[.08,-.12],[0,-.12]]}]),B,{seed:5}),mesh(plate([[-.3,-.3],[.3,-.3],[.12,1.0],[-.12,1.0]],.05),'#8a3fff',{kind:'glow',rot:[1.57,0,0],at:[0,.05,0]}));for(const s of [-1,1])for(let i=0;i<4;i++)jw.add(horn([s*(.27-i*.045),.03,.45+i*.23],[s*.1,1,.1],.24+(i===3?.2:0),.07,C.bone,{rings:3}));h.add(place(jw,[0,-.42,-.05],[.42,0,0]));for(let i=0;i<5;i++)h.add(aim(mesh(spike(.3,.8,{d:.3}),i%2?S2:S1,{seed:i}),[(i-2)*.2,-.5,-.2],[(i-2)*.2,-1,.1]));
  add(place(h,[0,2.85,1.35],[.24,-.05,.09],1.08));
  /* the little house it has come for: scale */
  const hs=group(mesh(box(.75,.55,.65),'#5f4c48'),mesh(geo([-.46,.27,.4,.46,.27,.4,0,.75,.4,-.46,.27,-.4,0,.75,-.4,.46,.27,-.4,-.46,.27,.4,0,.75,.4,0,.75,-.4,-.46,.27,.4,0,.75,-.4,-.46,.27,-.4,.46,.27,.4,.46,.27,-.4,0,.75,-.4,.46,.27,.4,0,.75,-.4,0,.75,.4]),'#4a2c30'),mesh(box(.14,.35,.14),'#6d5a55',{at:[.24,.62,-.1]}),mesh(box(.15,.17,.03),'#ffc46a',{kind:'glow',at:[-.2,.03,.34]}),mesh(box(.14,.3,.03),'#3a2622',{at:[.16,-.1,.34]}));add(place(hs,[.1,.27,1.35],[0,.3,.05],.88));
  /* shadow runs out over the ground */
  for(let i=0;i<14;i++){const a=i/14*6.28;add(aim(mesh(spike(.5,0.8+r()*.4,{d:.12}),S2,{seed:i}),[Math.cos(a)*1.1,.06,Math.sin(a)*.8-.3],[Math.cos(a),.05+(i%3)*.12,Math.sin(a)*.8]));}
  const L=new PointLight('#ff9a50',2,2);L.position.set(-.1,.4,2.1);add(L);const M=new PointLight('#9a5cff',7,3.4);M.position.set(0,2,1.9);add(M);
  add(motes(16,1.2,2,.8,5.6,'#c08aff',{size:.05}));return {root,az:.34,el:-.05};}
