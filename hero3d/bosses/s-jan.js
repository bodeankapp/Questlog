/* Cold Feet: the resolution that froze by mid January. An ice-and-fur mammoth that freezes the ground it stamps on. */
import {THREE,C,rng,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,motes,cracks,hull,poly,cloth} from '../bosskit.js';
import {spline,orient,crag,chain,V} from './_big1.js';
import {bag,coat} from './_jf.js';
export const accent='#7fd8ff';
const F1='#4c6c96',F2='#35507a',F3='#7292b8',F4='#22314f',SN='#e6eef8',ICE='#63b4e0',ICE2='#2f7fb8',ICE3='#a6e0f7',PARTY=['#d8504a','#e8b33c','#4aa88a','#b065b8'];
let GL=null;const glass=()=>GL=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.22,metalness:.1,transparent:true,opacity:.50,side:THREE.FrontSide,emissive:'#1c5a86',emissiveIntensity:.35});
const ice=(g,c=ICE,o={})=>mesh(g,c,{kind:'metal',jit:.2,grad:-.12,...o});
/* burnt-out candle: striped, dripping, black wick */
function candle(l,r,c,seed=1){return group(mesh(loft([{y:0,rx:r,rz:r},{y:l*.9,rx:r*.95,rz:r*.95},{y:l,rx:r*.6,rz:r*.6}],{n:6,jag:.05,seed}),c,{seed}),[.22,.5,.78].map((y,i)=>mesh(loft([{y:y*l-.05*l,rx:r*1.07,rz:r*1.07},{y:y*l+.05*l,rx:r*1.07,rz:r*1.07}],{n:6}),'#f0e6cf',{seed:i})),mesh(tube([[0,l,0,r*.22],[.02,l+r*1.2,0,r*.2],[r*.7,l+r*2,0,r*.12]],{n:4}),'#17131a'),[0,2,4].map(i=>mesh(gem(r*.35,2.4),c,{at:[Math.cos(i)*r,l*.86,Math.sin(i)*r],seed:i})));}
function scroll(w,h,seed){const r=rng(seed),g=group(mesh(cloth(w,h,{nx:4,ny:5,torn:.22,bow:.1,flare:.05,wave:.03,seed}),'#e3d5b0',{jit:.08}),mesh(tube([[-w*.62,0,0,.07],[w*.62,0,0,.07]],{n:6}),'#c9b88a'),[-1,1].map(s=>mesh(gem(.1,1),C.brass,{kind:'metal',at:[s*w*.66,0,0]})));
  for(let i=0;i<3;i++){const y=-.17*h-i*h*.2;g.add(mesh(box(.12,.12,.02),'#5b4632',{at:[-w*.3,y,.06]}),mesh(box(.075,.075,.02),'#e3d5b0',{at:[-w*.3,y,.075]}),mesh(box(w*.42,.045,.02),'#6b553c',{at:[w*.1,y,.07],rot:[0,0,(r()-.5)*.1]}));}g.add(mesh(box(w*1.0,.05,.02),'#b3392e',{at:[0,-h*.38,.1],rot:[0,0,.75]}));return g;}
/* the frozen foot: a hewn block of ice with toes, spikes round the ankle and light inside */
function foot(seed,s=1){const r=rng(seed),g=group(ice(loft([{y:0,rx:1.08,rz:1.12},{y:.28,rx:1.16,rz:1.2},{y:.8,rx:.98,rz:1.0},{y:1.3,rx:.76,rz:.76},{y:1.55,rx:.6,rz:.6}],{n:9,jag:.07,seed}),ICE2,{seed}));
  for(let i=0;i<4;i++){const a=.35+i*.81;g.add(place(group(ice(loft([{y:0,rx:.36,rz:.34},{y:.3,rx:.4,rz:.38},{y:.62,rx:.26,rz:.22},{y:.74,rx:.1,rz:.08}],{n:6,jag:.09,seed:seed+i}),i%2?ICE:'#4a9bd0',{seed:i,grad:.35}),mesh(horn([0,.16,.24],[0,-.3,1],.36,.13,'#e9f8ff',{rings:3,curl:[0,-.35,0]}).geometry,ICE3,{kind:'metal'})),[Math.cos(a)*.98,0,Math.sin(a)*1.02],[0,1.57-a,0]));}
  for(let i=0;i<11;i++){const a=i/11*6.283+r()*.3,l=.5+r()*.5;g.add(aim(ice(spike(.28,l,{d:.8}),i%3?ICE:ICE3,{seed:i}),[Math.cos(a)*.6,1.05+r()*.25,Math.sin(a)*.6],[Math.cos(a)*.9,.75+r()*.5,Math.sin(a)*.9]));}
  g.add(cracks([[[-.35,.9,.98],[-.22,.6,1.12],[-.4,.38,1.22],[-.2,.12,1.22]],[[.3,1.05,.86],[.38,.75,1.02],[.2,.5,1.16],[.34,.2,1.2]],[[.98,.8,.4],[1.08,.5,.32],[1.18,.25,.45]],[[-.98,.85,.35],[-1.1,.5,.42],[-1.16,.2,.25]]],'#c9f6ff',.035));for(let i=0;i<9;i++){const a=i/9*6.283;g.add(mesh(rock(.26,i+seed,.25),SN,{at:[Math.cos(a)*.66,1.42,Math.sin(a)*.66],scale:[1.1,.5,1],seed:i,jit:.05}));}g.scale.setScalar(s);return g;}
export function build(){glass();const root=group(),r=rng(4),add=(...m)=>root.add(...m),B=bag();
  /* ---- big masses under the coat ---- */
  const lump=(c,q,col=F4,s=1)=>add(mesh(crag(1,s,{jag:.05,cuts:3}),col,{at:c,scale:q.map(a=>a*.98),seed:s}));
  const shade=(hi=5.4)=>(p,u,q)=>u[1]>.72&&q<.5?SN:p[1]>hi&&q<.4?SN:q<.38?F1:q<.62?F3:q<.9?F2:F4;
  const M=[[[0,3.75,-1.75],[1.75,1.65,1.9],170,.95,.42],[[0,4.6,-1.0],[1.5,1.35,1.2],140,.8,.36],[[0,3.55,.1],[1.45,1.25,.9],130,.95,.36],
    [[1.2,2.7,.0],[.82,1.15,.8],90,.85,.3],[[1.27,1.95,.12],[.72,.8,.72],80,.62,.26],[[-1.2,3.05,.45],[.84,.95,.95],90,.8,.3],[[-1.42,2.6,1.25],[.74,.8,.8],85,.6,.26],[[1.15,2.2,-2.7],[.8,1.2,.8],50,.8,.32],[[-1.15,2.2,-2.7],[.8,1.2,.8],60,.8,.32]];
  M.forEach(([c,q,n,l,w],i)=>{lump(c,q,F4,i+2);coat(B,c,q,n,shade(),{len:l,w,seed:i+3,out:.22,back:-.6});});
  /* ---- feet ---- */
  add(place(foot(3,1.08),[1.32,0,.3]),place(foot(9,1.02),[-1.5,1.05,1.75],[-.5,-.12,.06]),place(foot(5,.95),[1.2,0,-2.7]),place(foot(6,.95),[-1.2,0,-2.7]));
  /* sole of the raised foot: cracked ice with hanging icicles */
  const so=group();for(let i=0;i<9;i++){const a=i/9*6.283;so.add(aim(ice(spike(.17,.3+r()*.4),ICE3,{seed:i}),[Math.cos(a)*.85,.05,Math.sin(a)*.9],[Math.cos(a)*.15,-1,Math.sin(a)*.15]));}add(place(so,[-1.5,1.05,1.75],[-.5,-.12,.06]));
  /* ---- head ---- */
  const h=group(),H=bag();h.add(mesh(crag(1,5,{jag:.05,cuts:3}),F4,{at:[0,0,0],scale:[1.02,1.05,.95]}),mesh(crag(1,8,{jag:.05,cuts:3}),F4,{at:[0,.95,-.2],scale:[.78,.8,.72]}));
  coat(H,[0,0,-.05],[1.06,1.05,.95],110,(p,u,q)=>u[2]>.55&&Math.abs(u[0])<.62&&u[1]<.55?null:q<.4?F1:q<.7?F3:F2,{len:.62,w:.27,seed:21,out:.28});
  coat(H,[0,.98,-.2],[.8,.82,.74],90,(p,u,q)=>u[1]>.5&&q<.45?SN:q<.5?F1:q<.75?F3:F2,{len:.6,w:.25,seed:22,out:.25});h.add(H.out());
  /* face: bare hide mask, heavy brow */
  h.add(mesh(hull([{z:.45,h:[[0,.75],[.5,.62],[.78,.1],[.6,-.55],[0,-.75]]},{z:.86,h:[[0,.62],[.42,.5],[.66,.08],[.5,-.45],[0,-.62]]},{z:1.1,h:[[0,.42],[.26,.34],[.42,.02],[.36,-.36],[0,-.5]]}],{jag:.03,seed:3}),'#56597c',{seed:3,jit:.12}));
  for(const s of [-1,1]){h.add(mesh(hull([{z:-.1,h:[[0,.1],[.12,.06],[.1,-.1],[0,-.12]]},{z:.45,h:[[0,.15],[.2,.08],[.16,-.12],[0,-.1]]},{z:.85,h:[[0,.05],[.08,.03],[.06,-.06],[0,-.05]]}],{seed:4}),'#6a6f94',{at:[s*.92,.62,.62],rot:[.05,-s*1.15,0]}));
    /* brow of ice blades */
    for(let i=0;i<4;i++)h.add(aim(ice(spike(.24-i*.02,.78-i*.05,{d:.5}),i%2?ICE3:ICE,{seed:i}),[s*(.2+i*.17),.42+i*.09,1.02-i*.09],[s*(.45+i*.2),.75,.5]));
    /* the frozen brow hangs low over the eye */
    h.add(mesh(hull([{z:-.42,h:[[0,.12],[.13,.05],[.14,-.1],[0,-.1]]},{z:0,h:[[0,.2],[.2,.1],[.19,-.12],[0,-.1]]},{z:.42,h:[[0,.12],[.12,.05],[.1,-.1],[0,-.1]]}],{seed:5,jag:.06}),F4,{at:[s*.44,.46,1.1],rot:[s*.44,1.57-s*.42,0]}),aim(ice(spike(.12,.42),ICE3),[s*.72,.45,1.05],[s*.1,-1,.1]));
    h.add(glare([s*.43,.17,1.13],.52,s,'#8feeff',{h:.34,tilt:.5,rot:[-.05,s*.42,0]}));
    /* ears */
    const E=bag();for(let j=0;j<3;j++)for(let i=0;i<5;i++)E.leaf([s*(1.0+j*.16),.45-i*.15-j*.08,-.05+j*.08],[s*.55,-1,.12],.62,.27,[s*.3,.2,1],[F1,F3,F2][(i+j)%3],{lift:.3});h.add(mesh(crag(.42,6+s),F2,{at:[s*1.1,.2,-.1],scale:[.7,1.1,.5]}),E.out());
    /* tusks: clear blue ice with things frozen in */
    const P=spline([[s*.52,-.45,.75,.34],[s*.92,-1.2,1.25,.40],[s*1.42,-1.62,1.95,.38],[s*1.86,-1.35,2.6,.32],[s*2.08,-.5,2.95,.23],[s*1.95,.6,2.95,.02]],18),tg=mesh(tube(P,{n:7,jag:.05,seed:4+s}),ICE,{jit:.16,grad:-.2});tg.material=GL;tg.renderOrder=5;h.add(tg);
    h.add(mesh(tube(P.map(p=>[p[0]*1-s*.03,p[1]-.05,p[2]-.14,p[3]*.42]),{n:5,jag:.1,seed:6}),'#2c6c9c',{jit:.2,grad:0}));
    h.add(mesh(loft([{y:-.12,rx:.46,rz:.46},{y:.16,rx:.4,rz:.4}],{n:8,jag:.07}),F2,{at:[s*.56,-.52,.8],rot:[.75,0,-s*.45]}),ice(tube([...P.slice(14).map(p=>[p[0],p[1],p[2],p[3]*1.06])],{n:6}),ICE3));
    [[4,0,.62],[7,2,.7],[10,1,.6],[12.6,3,.42]].forEach(([k,c,l],i)=>{const a=P[Math.floor(k)],b=P[Math.floor(k)+2];if(i===1)h.add(orient(group(mesh(tube([[0,-.3,0,.1],[0,.3,0,.1]],{n:6}),'#efdfb6'),mesh(ring(.1,.03,{n:6,m:3}),'#b3392e',{rot:[1.57,0,0]}),mesh(poly([[-.1,0],[.24,.06],[.3,-.4],[.05,-.3]]),'#efdfb6',{at:[0,.1,.1]})),[a[0],a[1],a[2]+.12],[b[0]-a[0],b[1]-a[1],b[2]-a[2]]));else h.add(orient(candle(l,.085,PARTY[(c+(s>0?0:2))%4],i),[a[0],a[1],a[2]+.12],[b[0]-a[0]+s*.1,b[1]-a[1]+.15,b[2]-a[2]]));});
    for(let i=4;i<14;i+=2)h.add(aim(ice(spike(.1,.25+r()*.35),ICE3,{seed:i}),[P[i][0],P[i][1]-P[i][3]*.85,P[i][2]],[0,-1,0]));}
  /* trunk, ringed */
  const T=spline([[0,-.05,.95,.42],[0,-.7,1.4,.38],[.02,-1.45,1.62,.31],[.1,-2.15,1.72,.26],[.42,-2.68,1.95,.22],[.85,-2.62,2.2,.19],[1.02,-2.2,2.25,.165]],22).map((p,i)=>[p[0],p[1],p[2],p[3]*(i%2?1.1:.95)]);h.add(mesh(tube(T,{n:8,jag:.03}),'#62678c',{jit:.12,grad:.1}));for(let i=2;i<18;i+=3)h.add(ice(gem(.09,1.2),SN,{at:[T[i][0],T[i][1]+.03,T[i][2]+T[i][3]*.95],scale:[1.8,.6,.8],seed:i}));
  /* beard of icicles and the dark mouth */
  h.add(mesh(crag(.5,4),'#1b2233',{at:[0,-.78,.65],scale:[1.1,.7,.8]}));for(let i=0;i<13;i++){const u=i/12*2-1;h.add(aim(ice(spike(.2,.65+.75*(1-u*u)*(.6+r()*.6),{d:.8}),i%3?ICE:ICE3,{seed:i}),[u*.68,-.82-.12*(1-u*u),.85-.35*u*u],[u*.12,-1,.12]));}
  /* scroll of broken resolutions in the trunk */
  h.add(place(scroll(.72,1.05,3),[1.06,-2.02,2.38],[-.1,.28,-.14]));
  /* crown: ice blades and dead birthday candles */
  for(let i=0;i<9;i++){const a=-.3+i*.47,l=.95+(i%2?0:.45)+r()*.2-(i>6?.3:0);h.add(aim(ice(spike(.34,l,{d:.7}),i%2?ICE:ICE3,{seed:i}),[Math.cos(a)*.55,1.42,-.2+Math.sin(a)*.5],[Math.cos(a)*.5,1,Math.sin(a)*.35]));}
  [[-.42,1.55,.25,-.25,0],[.02,1.68,.3,.05,1],[.4,1.52,.2,.4,2]].forEach(([x,y,z,l,c],i)=>h.add(place(candle(.72,.1,PARTY[c],i+4),[x,y,z],[.15,0,-l])));
  add(place(h,[0,4.75,1.0],[.14,0,-.05],1.12));
  /* bunting torn and tangled in the fur */
  const G=spline([[-1.75,4.5,-.2,0],[-1.35,3.65,1.05,0],[-.5,3.0,1.5,0],[.5,2.9,1.5,0],[1.4,3.6,1.0,0],[1.75,4.5,-.2,0]],14);add(mesh(tube(G.map(p=>[p[0],p[1],p[2],.03]),{n:4}),'#d8c8a0'));for(let i=1;i<14;i++)if(i!==6&&i!==10)add(place(mesh(poly([[-.17,0],[.17,0],[.02,-.42]]),PARTY[i%4],{jit:.1}),[G[i][0],G[i][1],G[i][2]+.05],[-.15,G[i][0]*.5,(r()-.5)*.5]));
  /* icicles in the coat */
  for(let i=0;i<34;i++){const s=i%2?1:-1,z=1.0-i*.1,x=s*(1.45+.25*Math.sin(i*.4));B.leaf([x,2.75+r()*.6,Math.min(.9,z)],[0,-1,.05],.5+r()*.45,.12,[s,.1,.4],i%3?ICE:ICE3,{lift:.5});}
  add(B.out());
  /* ---- frozen ground bursting up ---- */
  for(let i=0;i<8;i++){const a=i/8*6.283+.2,q=1.0+r()*.55;add(ice(plate([[-.55,-.4],[.3,-.55],[.62,.1],[.1,.55],[-.5,.3]],.12,{bevel:.03}),i%3?ICE2:ICE3,{at:[1.3+Math.cos(a)*q*.8,.06,.4+Math.sin(a)*q],rot:[1.57+(r()-.5)*.2,(r()-.5)*.2,r()*6],seed:i}));}
  [[-1.5,1.7,.85,0],[-.95,1.95,.65,.35],[-2.05,1.8,.7,-.4],[-1.3,2.4,.5,.1],[-1.8,1.2,.75,-.2],[-.6,1.5,.5,.5],[2.3,1.3,.7,.4],[2.05,1.75,.5,.3],[.5,1.7,.6,-.1]].forEach(([x,z,l,k],i)=>add(aim(ice(spike(.42,l,{d:.8}),i%2?ICE:ICE3,{seed:i}),[x,0,z],[k,1,.15])));
  for(let i=0;i<7;i++){const a=i/7*6.283;add(ice(plate([[-.4,-.3],[.35,-.4],[.45,.2],[-.1,.45]],.1,{bevel:.03}),i%2?ICE2:ICE,{at:[-1.45+Math.cos(a)*.75,.05,1.75+Math.sin(a)*.75],rot:[1.57,0,a],seed:i}));}
  add(motes(24,1.4,2.3,.5,6.2,'#d8f6ff',{size:.05}));
  root.scale.y=1.1;return {root,az:.3,el:-.05,exposure:1.15};}
