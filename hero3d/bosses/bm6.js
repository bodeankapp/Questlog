/* Echo of the Comparison: a tower of borrowed bodies, each standing on the last, holding up other people's lives. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cloth,oval,poly,box,fangs} from '../bosskit.js';
import {curve,beam,shards,fingers} from './_beyond.js';
export const accent='#ff4fd0';
/* gilded mirror: glass in loose splinters. face = the one it wears */
function mirror(w,h,G,seed,face){const g=group(),N=16,r=rng(seed),P=(k,i)=>{const a=i/N*6.283;return [Math.cos(a)*w*k,Math.sin(a)*h*k,0];};
  g.add(mesh(tube(Array.from({length:N+1},(_,i)=>[...P(1,i),.085*(1+.5*(i%2))*Math.sqrt(w)*1.25]),{n:5}),G,{kind:'metal',seed}),mesh(oval(w*2,h*2,14,-.06),'#1a1022'));
  const cx=face?0:w*.2*(r()-.5),cy=face?-h*.1:0,cols=face?['#8d7fae','#6b5c93','#a99cc4','#55477b']:['#c06aa8','#8c4f8f','#e0a0cc','#6b3f78'];
  for(let i=0;i<N;i+=1){const a=P(.93,i),b=P(.93,(i+1)%N),m=.12+r()*.2,z=(r()-.3)*.1,q=(p,k)=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k,z+.02];if(face&&(i===2||i===3))continue;const l=[];const A=q(a,m),B=q(b,m),c=q(b,.97),d=q(a,.97),M1=q(a,.6),M2=q(b,.55);[[A,B,M2],[A,M2,M1],[M1,M2,c],[M1,c,d]].forEach((t,j)=>g.add(mesh(poly(t.map(p=>[p[0],p[1]]),z+.02+(j>1?.03:0)),cols[Math.floor(r()*4)],{kind:'metal',seed:i*4+j,jit:.1})));}
  for(let i=0;i<N;i+=2){const p=P(1.06,i);g.add(aim(mesh(spike(.2*w+.04,(i===4?.75:.36+(i%4?.1:0))*(.4+w*.6),{d:.5}),G,{kind:'metal',seed:i}),p,[p[0]/w,p[1]/h,0]));}return g;}
/* the enviable little life in a mirror: a glowing figure */
const life=(s,k)=>{const g=group(mesh(poly([[-.16,-.42],[.16,-.42],[.2,-.02],[.09,.08],[-.09,.08],[-.2,-.02]]),'#ffe3f6',{kind:'glow'}),mesh(oval(.2,.22,7,0,0,.2),'#ffe3f6',{kind:'glow'}));if(k===0)g.add(mesh(poly([[-.13,.32],[.13,.32],[.16,.48],[.06,.4],[0,.52],[-.06,.4],[-.16,.48]]),'#ffd35a',{kind:'glow'}));if(k===1)g.add(mesh(poly([[.12,-.05],[.36,.3],[.3,.36],[.05,.05]]),'#ffe3f6',{kind:'glow'}),mesh(gem(.08),'#ffd35a',{kind:'glow',at:[.36,.4,0]}));return place(g,null,null,s);};
export function build(){const LOW=.8;const K='#4a3d5e',K2='#33293f',S='#a497a8',G='#b8893f',root=group(),add=(...m)=>root.add(...m),r=rng(9);
  /* stilt legs */
  for(const s of [-1,1]){add(limb([[s*.32,2.35,0,.32],[s*.86,1.45,.45,.22],[s*.55,.35,-.1,.13]],K,{seed:4,jag:.08}));add(aim(mesh(spike(.3,.85,{d:.5}),G,{kind:'metal'}),[s*.86,1.42,.55],[s*.25,1,.55]));add(mesh(rock(.2,4),K2,{at:[s*.52,.25,0]}));for(let i=0;i<4;i++)add(horn([s*.52+(i-1.5)*.1,.2,.05],[(i-1.5)*.45+s*.1,-.1,1],.62,.08,S,{curl:[0,-.35,0],rings:3}));add(horn([s*.52,.25,-.1],[s*.2,.1,-1],.4,.07,S,{rings:3}));for(let i=0;i<4;i++)add(mesh(ring(.2-.02*i,.035,{n:7}),G,{kind:'metal',at:[s*(.79-i*.055),1.2-i*.17,.34-i*.09],rot:[1.35,0,0]}));}
  const up=group();{root.add(place(up,[0,-LOW,0]));}
  up.add(mesh(loft([{y:2.8,rx:.3,rz:.25},{y:3.1,rx:.55,rz:.38},{y:3.45,rx:.4,rz:.3}],{n:8,jag:.08}),K2));
  /* three trunks, each growing from the neck of the one below */
  const T=[[3.4,1.0,.95],[4.65,.9,1.15],[5.85,.86,1.32]];
  T.forEach(([y,sc,w],k)=>{const t=group();t.add(mesh(loft([{y:0,rx:.3,rz:.24},{y:.35,rx:.42,rz:.32},{y:.85,rx:.72*w,rz:.46,z:.05},{y:1.12,rx:.78*w,rz:.42},{y:1.32,rx:.3,rz:.26}],{n:9,jag:.06,seed:k+2}),k%2?K2:K,{seed:k}));
    for(const s of [-1,1]){for(let i=0;i<5;i++)t.add(mesh(tube(curve([[s*.04,1.1-i*.19,.5-i*.03],[s*(.42-i*.02)*w,1.05-i*.18,.44-i*.03],[s*(.72-i*.07)*w,1.12-i*.18,.08]],5,.05),{n:4}),S,{seed:i}));
      t.add(mesh(rock(.26,k+3,.2),K,{at:[s*.8*w,1.1,0]}));for(let i=0;i<3;i++)t.add(aim(mesh(spike(.2,.68-i*.12,{d:.5}),i?S:G,{kind:i?'matte':'metal',seed:i}),[s*(.72+i*.07)*w,1.22-i*.12,-.05],[s*(.45+i*.45),1-i*.3,-.15]));}
    t.add(mesh(gem(.1,1.9),accent,{kind:'glow',at:[0,.85,.55]}),mesh(ring(.17,.035,{n:6}),G,{kind:'metal',at:[0,.85,.54],scale:[1,1.6,1]}));
    /* the face it used to be, swallowed by the next trunk */
    if(k<2)t.add(place(mesh(loft([{y:-.3,rx:.12,rz:.16},{y:-.05,rx:.24,rz:.24},{y:.22,rx:.25,rz:.22}],{n:8,jag:.05}),S),[0,1.42,.3],[.35,0,.1*(k?1:-1)]),glare([-.1,1.5,.53],.16,-1,accent),glare([.1,1.5,.53],.16,1,accent),mesh(oval(.12,.2,6,.52,0,1.27),'#120a14'));
    up.add(place(t,[k%2?.05:-.04,y,k*.05],[.03*k,0,k%2?.05:-.05],[sc,1,sc]));});
  /* rags hanging off every shoulder, longest from the top */
  for(let i=0;i<10;i++){const s=i%2?1:-1,k=i%3;up.add(place(mesh(cloth(.5,[1.5,1.7,2.4][k]+r()*.5,{nx:2,ny:5,torn:.35,seed:i,wave:.1}),i%3===1?'#6b2f5c':K2,{seed:i}),[s*(.45+(i%4)*.12),T[k][0]+1.0,-.28+(i%4)*.05],[0,s*.5,s*.06]));}
  for(let i=0;i<5;i++)up.add(place(mesh(cloth(.36,1.5+(i%2)*.5,{nx:2,ny:4,torn:.4,seed:i+20}),i%2?'#6b2f5c':K2),[(i-2)*.22,3.2,.36-Math.abs(i-2)*.08],[-.05,(i-2)*.2,0]));
  /* arms: longer the higher they start, each with a mirror */
  const arms=[[-1,0,[-1.35,3.5,.55],[-1.2,2.75,1.0],.5,0],[1,0,[1.4,3.75,.4],[1.35,2.9,.95],.44,1],[-1,1,[-1.75,4.85,.35],[-1.65,5.0,.95],.5,1],[1,1,[1.7,4.7,.4],[1.65,5.25,.95],.56,0]];
  arms.forEach(([s,k,e,h,w,q],i)=>{const y=T[k][0]+1.1;up.add(limb([[s*.8,y,0,.17],[...e,.12],[...h,.09]],k?K:K2,{seed:i,jag:.08}),aim(mesh(spike(.16,.5),S),e,[s,-.4,-.4]));
    const m=mirror(w,w*1.3,G,i+5);m.add(place(life(w*1.35,q),[0,-.02,.12]));up.add(place(m,[h[0],h[1]+w*.9,h[2]+.12],[-.05,-s*.2,s*.12]));up.add(fingers([-.12,-.04,.04,.12].map(v=>[h[0]+v,h[1],h[2]]),[-.2,-.07,.07,.2].map(v=>[[h[0]+v*1.3,h[1]+.12,h[2]+.26],[h[0]+v*1.5,h[1]+.42,h[2]+.26]]),.05,K,S,i));});
  /* top pair reaches over and down to pull you up beside it */
  for(const s of [-1,1])up.add(limb([[s*1.1,6.95,0,.2],[s*1.72,s>0?7.7:6.3,.3,.14],[s*1.5,s>0?8.6:5.95,.95,.1]],K,{seed:s+4,jag:.08}),claw([s*1.5,s>0?8.6:5.95,.95],s>0?[-.25,1,.25]:[.1,-.8,.8],.62,K2,S,{n:4,side:s,curl:.7}),aim(mesh(spike(.2,.6),G,{kind:'metal'}),[s*1.72,s>0?7.7:6.3,.25],[s,.2,-.5]));
  /* neck of stacked bones, mirror for a head */
  for(let i=0;i<6;i++)up.add(mesh(loft([{y:-.09,rx:.15,rz:.15},{y:0,rx:.22,rz:.2},{y:.09,rx:.14,rz:.14}],{n:7,seed:i}),S,{at:[0,7.15+i*.19,.05+i*.05],rot:[.2,i,0]}),aim(mesh(spike(.12,.42),S),[0,7.15+i*.19,-.05+i*.05],[0,.5,-1]));
  const hd=mirror(.82,1.12,G,3,true);for(const s of [-1,1]){hd.add(glare([s*.33,.2,.17],.56,s,accent));hd.add(horn([s*.6,.85,0],[s*.55,1,.1],1.25,.15,G,{kind:'metal',curl:[-s*.5,.3,.2]}),horn([s*.82,.4,0],[s*1,.7,0],.75,.11,G,{kind:'metal',curl:[-s*.3,.5,.1]}));}
  hd.add(mesh(poly([[-.52,-.32],[-.3,-.42],[-.12,-.34],[.1,-.45],[.3,-.35],[.55,-.28],[.36,-.68],[.05,-.86],[-.3,-.72]],.13),'#0c0610'),fangs([0,-.36,.16],.86,8,.22,{long:[1,6],bow:.02}),fangs([0,-.76,.16],.5,6,.2,{dir:1,bow:.02,sag:-.05}));hd.add(mesh(tube([[.35,1.0,.13,.02],[.12,.6,.15,.03],[.2,.4,.15,.02],[.02,-.02,.15,0]],{n:3}),accent,{kind:'glow'}));
  up.add(shards([[.95,10.3,.6,.15],[1.2,9.95,.8,.12],[.75,10.7,.6,.1]],'#a99cc4',{kind:'metal'}));
  up.add(place(hd,[0,9.15,.6],[.16,0,-.1],1.45));
  /* you, at its feet: a small pale statue looking up */
  add(place(group(mesh(loft([{y:0,rx:.17,rz:.14},{y:.32,rx:.11,rz:.09},{y:.52,rx:.16,rz:.1},{y:.6,rx:.05,rz:.05}],{n:6}),'#cfc3b4'),mesh(rock(.1,2,.08),'#cfc3b4',{at:[0,.72,-.02]})),[-.05,.0,1.0]));
  add(ground(1.55,'#453a55'),shards([[-1.1,.1,.6,.18],[1.15,.08,.5,.14],[.9,.1,-.5,.2]],'#8d7fae',{kind:'metal'}),motes(14,.8,1.6,.6,9,accent,{size:.07}));
  return {root,az:.2,el:-.16};}
