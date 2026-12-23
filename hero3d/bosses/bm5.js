/* Echo of the Heavy Inbox: a mountain of post that learned to walk. The mailbox is its skull. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,fangs,box,oval} from '../bosskit.js';
import {curve,beam,paper,envelope,sheet,arcPlate} from './_beyond.js';
export const accent='#ff9a1f';
export function build(){const K='#4a3a34',root=group(),add=(...m)=>root.add(...m),r=rng(12),cols=['#cbb88e','#b79a6a','#a98a5c','#8f9aa3','#d9cba6','#94745a','#7f5a45'],pick=(y=2)=>'#'+new THREE.Color(cols[Math.floor(r()*cols.length)]).lerp(new THREE.Color('#33262a'),Math.max(0,Math.min(.62,.6-(y-1)*.15))).getHexString();
  const prof=y=>y<1?1.05+y*.35:y<2.6?1.4+(y-1)*.12:Math.max(.12,1.6-(y-2.6)*.62),lean=y=>-.35+y*.02;
  add(mesh(loft([.55,1,1.8,2.6,3.4,4.2,4.8].map(y=>({y,rx:prof(y)*.94,rz:prof(y)*.78,z:lean(y)})),{n:10,jag:.08,seed:4}),K));
  /* shingles of envelopes, parcels, bundles */
  for(let row=0;row<11;row++){const y=.85+row*.38,R=prof(y),n=Math.max(4,Math.round(R*8.5));for(let i=0;i<n;i++){const a=(i+(row%2)*.5)/n*6.283;if(Math.cos(a)<-.55)continue;const big=.62+r()*.3,o=r()<.16?mesh(box(big*.8,big*.6,.5),'#94703f',{seed:i}):envelope(big,big*.66,row*20+i,{color:pick(y),seal:r()<.3?accent:'#8e2c22',glow:r()<.5,open:r()<.2});const sl=y>2.6?-.55:-.05;
      const e=place(o,[Math.sin(a)*R*1.0,y+(r()-.5)*.16,Math.cos(a)*R*.84+lean(y)]);e.rotation.set(sl+(r()-.5)*.6,a+(r()-.5)*.5,(r()-.5)*.9,'YXZ');add(e);}}
  /* peak: receipt spindles stabbed through the pile */
  [[0,4.6,-.3,0,2.0],[.5,4.05,-.15,.25,1.5],[-.55,4.1,-.35,-.28,1.7],[-1.0,3.5,-.2,-.5,1.3],[1.0,3.45,-.3,.5,1.4]].forEach(([x,y,z,q,l],i)=>{add(aim(mesh(spike(.13,l,{d:1}),'#8b8790',{kind:'metal'}),[x,y,z],[q,1,.05]));for(let k=0;k<3;k++)add(place(paper(.5,.36,i*5+k,{color:k%2?'#d9cba6':'#a99a78',lines:2}),[x+q*(.3+k*.2)*l*.6,y+l*(.28+k*.17),z+.1],[-1.15,k*.7+i,.2]));});
  /* mailbox skull, thrust out of the chest */
  const h=group(),M='#7e2f28',M2='#57231f',arch=(s,z)=>{const o=[[-.78*s,-.62*s,z]];for(let i=0;i<=8;i++){const a=Math.PI-i/8*Math.PI;o.push([Math.cos(a)*.78*s,.12*s+Math.sin(a)*.72*s,z]);}o.push([.78*s,-.62*s,z]);return o;};
  h.add(mesh(sheet([arch(.9,-1.1),arch(1,-.5),arch(1.0,.3),arch(1.07,.32),arch(1.07,.52),arch(.94,.52),arch(.86,-.5)]),M,{kind:'metal',seed:3}),mesh(sheet([[[-.78,-.62,-1],[.78,-.62,-1]],[[-.78,-.62,.5],[.78,-.62,.5]]]),M2,{kind:'metal'}),place(mesh(oval(1.6,1.6,10),'#140c0c'),[0,0,-.05]));
  h.add(mesh(oval(1.05,.6,9,0,0,0),'#6b2c08',{kind:'glow',at:[0,-.45,-.02]}),mesh(oval(.6,.3,8),'#c9640c',{kind:'glow',at:[0,-.5,.0]}));
  for(const s of [-1,1]){h.add(glare([s*.36,.27,.34],.56,s,accent,{h:.3,tilt:.5,rot:[0,s*.12,0]}));h.add(aim(mesh(spike(.36,1.0,{d:.5}),M2,{kind:'metal'}),[s*.02,.42,.58],[s*1,.42,-.05]));for(let i=0;i<6;i++)h.add(mesh(rock(.05,i),C.brass,{kind:'metal',at:[s*.82,-.45+i*.16,.44]}));
    h.add(horn([s*.6,.62,-.1],[s*.75,.75,.15],1.25,.2,'#3d3436',{kind:'metal',curl:[-s*.4,.45,.35]}));}
  h.add(fangs([0,.0,.4],1.3,9,.36,{sag:.04,bow:.08,color:C.bone,long:[1,2,6,7]}));
  /* dropped door = jaw */
  const j=group(mesh(sheet([[[-.76,0,0],[0,-.02,0],[.76,0,0]],[[-.8,-.04,.5],[0,-.08,.52],[.8,-.04,.5]],[[-.5,.0,1.0],[0,-.04,1.12],[.5,.0,1.0]]]),M,{kind:'metal'}),mesh(tube(curve([[-.8,0,0],[-.84,-.02,.5],[-.5,.02,1.02],[0,0,1.15],[.5,.02,1.02],[.84,-.02,.5],[.8,0,0]],12,.07),{n:5}),M2,{kind:'metal'}));
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.7;j.add(aim(mesh(spike(.18,.42+(i%2)*.16),C.bone,{seed:i}),[Math.sin(a)*.74,.02,.35+Math.cos(a)*.68],[Math.sin(a)*.25,1,.1]));}
  for(let i=0;i<4;i++)j.add(place(envelope(.5,.34,i+7,{color:cols[i],seal:accent,glow:true}),[(i-1.5)*.27,.06,.4+(i%2)*.25],[-1.4,(i-1.5)*.2,(i-1.5)*.4]));for(let i=0;i<2;i++)j.add(place(paper(.42,.95,i+3,{torn:.3,color:'#d9cba6'}),[-.2+i*.45,.05,1.1],[-.1,0,.1-i*.2]));
  h.add(place(j,[0,-.72,.42],[.72,0,.04],[1,1,1.12]));
  /* the flag, raised like a blade */
  h.add(place(group(mesh(box(.09,1.5,.09,{y:.65}),C.brass,{kind:'metal'}),mesh(plate([[0,.85],[.85,1.05],[.55,1.25],[.95,1.5],[0,1.5]],.07,{bevel:.02}),'#d2461f',{kind:'metal'})),[.92,.0,.1],[.1,-.4,-.32]));
  add(place(h,[0,2.55,1.1],[.12,0,.05],1.22));
  /* gorilla arms: roped parcels, letter-opener claws */
  for(const s of [-1,1]){const up=s<0,P=up?[[-1.2,3.3,.0],[-2.0,3.75,.45],[-1.78,5.0,.95]]:[[s*1.35,3.2,.0],[s*1.95,2.2,.35],[s*1.72,.95,1.05]];add(limb([[...P[0],.62],[...P[1],.45],[...P[2],.42]],K,{jag:.1,seed:5}));
    for(let i=0;i<9;i++){const u=i/8,q=u<.45?[0,1,u/.45]:[1,2,(u-.45)/.55],a=P[q[0]],b=P[q[1]],p=a.map((v,k)=>v+(b[k]-v)*q[2]);for(let k=0;k<3;k++){const an=(k-1)*1.25+(i%2)*.5,o=(i+k)%4===0?mesh(box(.6,.42,.4),'#94703f',{seed:i}):envelope(.72,.5,i*3+k,{color:pick(1.7),seal:'#8e2c22'});const R=.55-.12*u;const e=place(o,[p[0]+Math.sin(an)*R+s*.05,p[1],p[2]+Math.cos(an)*R]);e.rotation.set((r()-.5)*.5,an,(r()-.5)*1,'YXZ');add(e);}}
    for(const [y,u] of [[.45,.5],[.8,.8]]){const p=P[1].map((v,k)=>v+(P[2][k]-v)*u);add(aim(mesh(ring(.62,.05,{n:9}),'#5a4128'),p,[0,0,1]).rotateX(1.35));}
    if(up)add(claw([-1.78,5.0,.95],[.12,1,.35],1.25,'#6b5040',C.steel,{n:4,side:-1,curl:.75}));else add(aim(mesh(rock(.52,4),K),[s*1.68,.55,1.2],[0,1,0]));if(!up)for(let i=0;i<4;i++){const x=s*1.68+(i-1.5)*.27;add(limb([[x,.62,1.45,.17],[x*1.01,.5,1.85,.15],[x,.24,2.0,.12]],'#6b5040',{seed:i}),aim(mesh(spike(.2,.62,{d:.35}),C.steel,{kind:'metal'}),[x,.3,2.0],[0,-.45,.8]));}
    add(limb([[s*.8,1.0,.1,.6],[s*.92,.4,.35,.46],[s*.95,.12,.5,.5]],K,{jag:.1}));for(let i=0;i<3;i++)add(place(envelope(.6,.42,i+50,{color:pick()}),[s*(.7+i*.2),.55-i*.12,.82+i*.05],[-.3,(i-1)*.4,i]));
    for(let i=0;i<3;i++)add(aim(mesh(spike(.3,.95-i*.1),'#6e6a70',{kind:'metal'}),[s*(1.35+i*.2),3.6-i*.3,-.1],[s*(.5+i*.2),1,0]));}
  add(ground(2.2,'#4d4038'));for(let i=0;i<20;i++){const a=r()*3.5-.2,q=1.2+r()*.75;add(place(envelope(.44,.3,i,{color:pick(),glow:i%3===0,seal:accent}),[Math.cos(a)*q,.07+r()*.1,Math.sin(a)*q*.8],[-1.45+r()*.3,0,r()*6]));}
  for(let i=0;i<6;i++)add(place(envelope(.42,.28,i,{color:pick(),glow:true,seal:accent}),[Math.cos(i*1.1)*1.45,4.3+(i%3)*.5,Math.sin(i*1.1)*.5],[i,i*.7,i*.4]));
  add(motes(12,1.4,2.1,.6,5.6,accent,{size:.05}));
  return {root,az:.3,el:-.06};}
