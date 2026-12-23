/* The Inbox Maw: 9,999 unread letters grown into one throat. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly,geo} from '../bosskit.js';
import {envelope,ribbon} from './_small1.js';
export const accent='#ffb42a';
const PAL=['#c4b083','#a98f60','#d3c39b','#8f7449','#b0907a','#75614a'];
export function build(){const root=group(),r=rng(99),add=(...m)=>root.add(...m),D='#4a3428',D2='#6a4a34';
  add(ground(1.95,'#453d40'));
  /* bulk */
  add(mesh(loft([{y:0,rx:1.5,rz:1.2,z:-.1},{y:.7,rx:1.35,rz:1.05,z:-.15},{y:1.2,rx:1.4,rz:.8,z:-.35},{y:1.9,rx:1.42,rz:.7,z:-.4},{y:3.0,rx:1.5,rz:.7,z:-.4},{y:3.9,rx:1.2,rz:.85,z:-.25},{y:4.6,rx:.6,rz:.55,z:-.15}],{n:12,jag:.06,seed:3}),D,{seed:3}));
  /* throat: rings going in, brighter towards the back */
  const cy=2.45,RX=1.12,RY=1.28,N=16,v={};const Rg=(k,z,j)=>Array.from({length:N},(_,i)=>{const a=i/N*6.283;return [Math.sin(a)*RX*k*(1+(i%2)*j),cy+Math.cos(a)*RY*k*(1+(i%2)*j),z];}),TR=[Rg(1.08,.78,.03),Rg(.92,.98,.03),Rg(.76,.8,.05),Rg(.58,.66,.08),Rg(.4,.62,.1),Rg(.2,.6,0)],TC=['#7a3a30','#6e2424','#4a1418','#7c2a14','#e07a1c'];
  for(let k=0;k<5;k++){const q=[];for(let i=0;i<N;i++){const j=(i+1)%N;q.push(...TR[k][i],...TR[k][j],...TR[k+1][i],...TR[k][j],...TR[k+1][j],...TR[k+1][i]);}add(mesh(geo(q),TC[k],{kind:k>3?'glow':'matte',seed:k,jit:.14}));}
  add(mesh(poly(TR[5].map(p=>[p[0],p[1]]),.6),'#ffe9a8',{kind:'glow'}));
  for(let i=0;i<N;i++){const a=i/N*6.283,l=(i===1||i===N-1?.85:.42+r()*.28)*(Math.cos(a)<-.8?.6:1);add(aim(mesh(tube([[0,0,0,.13],[0,l*.5,.05,.095],[0,l,0,0]],{n:5,seed:i,jag:.08}),i%3?'#e2d3ae':'#cbb68a',{seed:i,grad:.3}),[Math.sin(a)*RX*.93,cy+Math.cos(a)*RY*.93,.95],[-Math.sin(a),-Math.cos(a),.42]));const b=a+.2;add(aim(mesh(tube([[0,0,0,.08],[0,.34,0,0]],{n:4}),'#cbb68a',{seed:i}),[Math.sin(b)*RX*.66,cy+Math.cos(b)*RY*.66,.74],[-Math.sin(b),-Math.cos(b),.4]));}
  /* envelopes as scales, layered outwards around the lip */
  let id=0;for(let L=0;L<4;L++){const n=15+L*2;for(let i=0;i<n;i++){const a=(i+L*.5)/n*6.283,k=1.12+L*.2,x=Math.sin(a)*RX*k,y=cy+Math.cos(a)*(RY*k+(Math.cos(a)>0?L*.12:0));if(y<.3)continue;const w=.52+r()*.16,e=envelope(w,w*.66,{seed:id,color:L>1?['#8f7449','#75614a','#a08657'][id%3]:PAL[id%6],seal:id%3===0?'#a82a22':id%7===1?accent:null,glow:id%7===1});id++;e.rotation.set(0,0,-a+(r()-.5)*.5,'YXZ');const o=group(e);o.rotation.set((y-cy)*-.12-.05*L*Math.cos(a),x*.32,0);o.position.set(x,y,.82-L*.24+r()*.08);add(o);}}
  /* angry flaps stand up along the crown and shoulders */
  for(let i=0;i<13;i++){const a=(i/12-.5)*3.6,l=.85+(i%2)*.45+r()*.35;add(aim(mesh(plate([[-.26,0],[-.2,l*.6],[-.05,l],[.05,l*.75],[.24,l*.62],[.26,0]],.04),PAL[i%6],{seed:i,jit:.12}),[Math.sin(a)*1.45,3.0+Math.cos(a)*1.35,-.25],[Math.sin(a)*.9,Math.cos(a)+.25,-.25],(r()-.5)*.6));}
  /* brow with two hateful eyes, and more lower down */
  for(const s of [-1,1]){add(mesh(rock(.42,3,.1),D2,{at:[s*.52,4.02,.62],scale:[1.15,.8,.8]}),glare([s*.5,4.02,1.03],.6,s,'#ffc23a',{rot:[-.05,s*.2,0],tilt:.42}),mesh(tube([[s*.06,3.95,1.1,.08],[s*.45,4.3,1.08,.17],[s*.95,4.55,.8,.13],[s*1.3,4.95,.5,0]],{n:5,jag:.1}),D2,{seed:5}));for(const [x,y,z,w] of [[1.22,3.55,.72,.26],[1.4,3.15,.55,.2]])add(mesh(rock(w*.7,4,.1),D2,{at:[s*x,y,z]}),glare([s*x,y,z+w*.72],w,s,'#ffc23a',{rot:[0,s*.4,0]}));
    add(horn([s*.75,4.45,.1],[s*.6,1,.1],1.25,.2,'#5b3c2a',{curl:[s*-.35,.1,.5],rings:7,ridge:.22}));}
  /* tongue: one endless letter */
  add(ribbon([[0,2.25,.7,.42],[.03,1.75,1.05,.6],[.08,1.2,1.5,.66],[.1,.75,1.45,.7],[.02,.3,1.4,.74],[-.1,.08,1.75,.74],[-.2,.1,2.05,.7]],'#e4d8b8',{seed:2,lines:4,torn:1}));add(mesh(tube([[.33,1.3,1.5,.1],[.35,1.27,1.58,.08]],{n:6}),accent,{kind:'glow'}));
  /* arms of rolled paper straps, planted like a toad */
  for(const s of [-1,1]){const A=[[s*1.35,2.2,.1,.36],[s*1.85,1.35,.65,.28],[s*1.45,.62,.95,.2]];add(limb(A,D2,{seed:7}));for(let i=0;i<9;i++){const u=.15+i*.2,k=Math.min(1,Math.floor(u)),f=u-k,p=[0,1,2].map(j=>A[k][j]*(1-f)+A[k+1][j]*f),R=A[k][3]*(1-f)+A[k+1][3]*f;add(aim(mesh(tube([[0,-.1,0,R*1.12],[0,.08,0,R*1.25]],{n:7,jag:.09,seed:i}),PAL[i%6],{seed:i}),p,[0,1,2].map(j=>A[k+1][j]-A[k][j])));}add(claw(A[2].slice(0,3),[s*-.05,-.32,1],.78,D2,'#2e2430',{side:s,n:4,curl:.5}));}
  /* swallowed mailbox jutting from the crown */
  add(place(group(mesh(box(.55,.45,.8),'#7a3a34',{kind:'metal'}),mesh(tube([[0,.2,-.4,.28],[0,.2,.4,.28]],{n:8}),'#8a4038',{kind:'metal'}),mesh(box(.4,.3,.05),'#1a0c0c',{at:[0,.05,.42]}),mesh(box(.06,.6,.06),C.brass,{kind:'metal',at:[.32,.4,.1]}),mesh(plate([[0,0],[.42,.05],[.3,.17],[.42,.3],[0,.3]],.05),accent,{kind:'glow',at:[.33,.52,.1]})),[.05,4.75,.05],[-.2,.35,-.25]));
  /* the pile it grows from, and letters being pulled in */
  for(let i=0;i<30;i++){const a=r()*6.283,q=1.2+r()*.65;const w=.4+r()*.15;add(place(envelope(w,w*.66,{seed:i,color:PAL[i%6],seal:i%4?null:'#a82a22'}),[Math.cos(a)*q,.06+r()*.28*(1.9-q),Math.sin(a)*q*.8+.15],[-1.45+r()*.5,(r()-.5)*.5,r()*6]));}
  for(let i=0;i<7;i++){const a=i*.9+.3;add(place(envelope(.32,.21,{seed:i,color:PAL[2],seal:accent,glow:1}),[Math.sin(a)*(1.55),2.6+Math.cos(a)*1.9,1.2+r()*.3],[r()-.5,r()-.5,r()*6]));}
  add(motes(14,.5,1.6,1,4.8,accent,{size:.05}));
  return {root,az:.24,el:-.05,exposure:1.15};}
