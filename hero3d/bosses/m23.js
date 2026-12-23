/* Impostor Mask: a tall empty shroud holding up a kind porcelain face. Where it broke off you can see what speaks */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,fur,cloth,geo} from '../bosskit.js';
import {eye,face,grin,sm,chain,skull,hand} from './_small3.js';
export const accent='#a678ff';
export function build(){const S='#43395f',S2='#2c2644',S3='#5f5283',W='#e4dccb',F='#75688c',B=C.brass,root=group(),add=(...m)=>root.add(...m),r=rng(9);
  /* shroud: ragged column, wide hood */
  add(fur(loft([{y:.35,rx:.5,rz:.4,z:-.3},{y:1.2,rx:.72,rz:.55,z:-.25},{y:2.1,rx:.8,rz:.6,z:-.2},{y:2.9,rx:1.05,rz:.72,z:-.2},{y:3.4,rx:1.25,rz:.75,z:-.25},{y:3.8,rx:.85,rz:.65,z:-.25}],{n:11,jag:.05,seed:2}),S2,(x,y,z,q)=>q>.7?S:null,{seed:2}));
  for(let L=0;L<4;L++)for(let i=0;i<9;i++){const a=(i/8-.5)*(4.4),y=3.45-L*.72,q=[1.12,.95,.82,.7][L];add(aim(mesh(spike(.62-.05*L,1.35+r()*.35,{d:.16,bend:.12}),[S,S2,S3,S][(i+L*2)%4],{seed:L*9+i,grad:.4}),[Math.sin(a)*q,y,-.2+Math.cos(a)*q*.62],[Math.sin(a)*(.16+.05*L),-1,Math.cos(a)*(.12+.05*L)]));}
  /* hood: ring of folds framing the mask */
  add(fur(loft([{y:3.3,rx:.95,rz:.7},{y:3.9,rx:1.12,rz:.82},{y:4.7,rx:1.18,rz:.85},{y:5.3,rx:.95,rz:.75},{y:5.8,rx:.5,rz:.5,z:-.1},{y:6.2,rx:.08,rz:.1,z:-.35}],{n:10,jag:.05,seed:6}),S,(x,y,z,q)=>z>.3?'#110c1a':q>.7?S3:q<.2?S2:null,{seed:6}).translateZ(-.42));
  for(const s of [-1,1])add(mesh(tube(sm([[s*.55,3.25,.35,.16],[s*1.08,3.9,.3,.24],[s*1.14,4.7,.32,.23],[s*.8,5.45,.36,.2],[0,5.9,.4,.16]],12),{n:6,jag:.1,seed:5+s}),S3,{seed:5}),mesh(tube(sm([[s*.5,3.25,.5,.03],[s*.98,3.9,.51,.045],[s*1.02,4.7,.52,.045],[s*.7,5.4,.54,.04],[0,5.78,.56,.03]],12),{n:4}),B,{kind:'metal'}));
  /* crown of needles behind the hood */
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.7;add(aim(mesh(spike(.2,.95+(i%2?0:.5),{d:.4}),i%2?B:W,{kind:i%2?'metal':'matte',seed:i}),[Math.sin(a)*1.02,4.72+Math.cos(a)*1.0,-.25],[Math.sin(a),Math.cos(a),-.05]));}
  /* the thing underneath: grey flesh, eye and jaw */
  const u=group(),k=face({w:1.55,h:2.05,d:.3,jaw:.5,color:'#5a4a70',dark:'#120818',brow:1.7,cheek:2,sock:1.6,nose:.3,anger:1.7,seed:8,paint:(a,b,q)=>q>.75?'#483a5c':null});u.add(k.m);u.add(grin({w:1.25,h:.72,curve:.1,y:-.58,on:k.z,off:.03,n:9,color:'#d9cba0',inside:'#1c0614',sharp:.08,gap:.02}));u.add(eye(k,.38,.1,.62,1,'#c79bff',{tilt:.5,lift:.06}));add(place(u,[0,4.55,.22]));
  /* the kind mask: calm brow, gentle smile; its left side is gone */
  const gone=(a,b)=>a>.3+.12*Math.sin(b*13)+(b<-.1?-.02:.02)+(b>.55?.25:0)||(a>-.02&&b<-.72),m=group(),f=face({w:1.72,h:2.25,d:.4,jaw:.44,nx:18,ny:20,color:W,brow:.25,cheek:.8,nose:1,sock:.8,mouth:.6,anger:-1.2,seed:3,jag:.004,cut:gone,paint:(a,b,q)=>{const e=Math.abs(a+.4);if(e<.2&&Math.abs(b-.04-.18*(1-e*e*22)*.35)<.045)return '#1b1026';if(Math.abs(a+.5)<.14&&Math.abs(b+.2)<.08)return '#cf9d9a';if(b>.72)return '#c8bda6';return null;}});m.add(f.m);
  const on=(x,y,o=.03)=>[x,y,f.z(x,y)+o];
  /* half-closed eye with a violet slit and one painted tear, painted brow, lips */
  m.add(mesh(tube([[-.52,.1],[-.42,.03],[-.32,.02],[-.2,.08]].map(p=>[...on(...p,.05),.02]),{n:4}),'#c79bff',{kind:'glow'}),mesh(tube([[-.62,.12],[-.48,.22],[-.32,.24],[-.14,.12]].map(p=>[...on(...p,.05),.026]),{n:4}),'#2d1f3a'),mesh(tube([[-.62,.4],[-.44,.52],[-.24,.5],[-.12,.4]].map(p=>[...on(...p),.028]),{n:4}),'#6a4a3a'),mesh(tube([[-.36,-.02],[-.37,-.25],[-.38,-.5]].map((p,i)=>[...on(...p),[.012,.022,.045][i]]),{n:4}),'#8b5fe0',{kind:'glow'}));
  m.add(mesh(tube([[-.6,-.38],[-.4,-.58],[-.12,-.67],[.1,-.63],[.2,-.56]].map((p,i)=>[...on(...p),[.012,.045,.06,.05,.02][i]]),{n:5}),'#8e3148'),mesh(tube([[-.6,-.38],[-.34,-.6],[0,-.64],[.18,-.58]].map(p=>[...on(...p,.085),.014]),{n:4}),'#1c0a14'));
  /* broken edge and cracks */
  m.add(cracks([[[.22,.55],[.05,.42],[.08,.25],[-.05,.12]],[[.2,-.2],[.02,-.3],[-.08,-.45]],[[-.3,.95],[-.2,.75],[-.3,.62]],[[-.66,-.2],[-.5,-.32],[-.52,-.42]]].map(l=>l.map(p=>on(...p,.02))),'#5a4668',.022));
  for(let i=0;i<9;i++)m.add(mesh(rock(.05+r()*.07,i,.3),i%3?W:'#c8bda6',{scale:[1,1.5,.3],at:[.86+r()*.42,-1.05+i*.27,.3+r()*.3],rot:[r(),r(),r()*3]}));
  for(let i=0;i<5;i++)m.add(mesh(gem(.05,1.4),B,{kind:'metal',at:on(-.4+i*.13,.86-Math.abs(i-2)*.03)}));
  add(place(m,[-.05,4.58,.5],[.06,-.06,.07]));
  /* sleeves and long, patient hands: one holds the mask, one asks for silence, two offer another face */
  const sl=(p,seed)=>{const q=sm(p,8);add(fur(tube(q,{n:7,jag:.06,seed}),S,(x,y,z,a)=>a>.65?S3:null,{seed}));const e=q[8],d=q[6],t=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];for(let i=0;i<8;i++){const m=aim(mesh(spike(.3,.85,{d:.2}),i%2?S:S2,{seed:i}),[d[0],d[1],d[2]],[t[0]*.3+Math.sin(i*.8)*.35,-1,t[2]*.3+Math.cos(i*.8)*.3]);add(m);}};
  sl([[-1.0,3.35,-.1,.4],[-1.5,2.75,.35,.34],[-1.42,3.15,.85,.28]],21);add(limb([[-1.45,3.0,.75,.13],[-1.42,3.4,.95,.1]],F),hand([-1.42,3.35,.95],[.2,1,-.05],.9,F,{side:-1,curl:.3,nail:'#2a2036',roll:.25}));
  sl([[1.0,3.35,-.1,.4],[1.55,2.7,.35,.34],[1.15,2.6,1.0,.28]],22);add(limb([[1.2,2.6,.95,.13],[.8,2.55,1.35,.1]],F),hand([.85,2.55,1.32],[-.85,.5,.15],.82,F,{side:1,curl:.3,nail:'#2a2036',roll:.5}));
  for(const s of [-1,1]){add(limb([[s*.55,2.35,.3,.18],[s*1.05,1.75,.7,.12],[s*.66,1.38,1.1,.085]],F,{seed:6}),hand([s*.66,1.38,1.1],[-s*.62,.42,.1],.62,F,{side:s,curl:.12,nail:'#2a2036',roll:s*.4}));}
  /* faces it wore before, hung on the robe */
  const old=(x,y,z,s,c,a,b)=>{const g=face({w:.75*s,h:1*s,d:.32,nx:9,ny:10,color:c,brow:.5,anger:-1.2,sock:1.3});const L=(p,w,c)=>g.m.add(mesh(tube(p.map(([X,Y])=>[X*s,Y*s,g.z(X*s,Y*s)+.03,w*s]),{n:4}),c));for(const e of [-1,1]){L([[e*.24,.05],[e*.15,-.01],[e*.06,.04]],.024,'#120a1c');L([[e*.26,.19],[e*.15,.24],[e*.05,.18]],.016,'#4a3340');}L([[-.2,-.2],[-.1,-.28],[0,-.3],[.1,-.28],[.2,-.2]],.026,'#7e2a40');add(place(g.m,[x,y,z],[.1,a,b]));};
  old(0,1.8,1.5,.98,W,0,.06);old(-.68,2.2,.62,.62,'#c4a68e',-.4,.2);old(.72,2.05,.6,.58,'#a9b0a4',.45,-.2);old(-.5,.95,.62,.55,'#a9b0a4',-.3,-.15);old(.55,.85,.6,.55,'#c4a68e',.3,.25);
  add(chain([[-1.0,3.3,.55],[-.5,2.85,.72],[0,2.72,.75],[.5,2.85,.72],[1.0,3.3,.55]],.09,B),mesh(gem(.16,1.6),'#c79bff',{kind:'glow',at:[0,2.5,.8]}));
  /* ground: broken porcelain, mist of ragged cloth ends */
  add(ground(1.6,'#443f56'));for(let i=0;i<18;i++)add(mesh(rock(.07+r()*.12,i,.3),i%2?W:'#b8ad98',{scale:[1,.4,1],at:[(r()-.5)*2.5,.06,.2+r()*.9],rot:[r(),r(),r()]}));
  add(motes(18,.9,1.6,.3,5.8,accent,{size:.045}));return {root,az:.2,el:-.02};}
