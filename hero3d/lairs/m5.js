/* The Endless Windows: a war road through frame after frame after frame. Nobody has ever closed one. */
import {THREE,rng,W,metal,glow,at,k,mix,noise,smooth,tube,poly,loft,plate,rock,gem,halo,mist,spot,lamp,paving,G,put,B,M,bone,dark,gnd,chain,skull,sword,spear,shield,fallen,eyes,box,TAU} from './_small1.js';
export const look={key:['#ff88d2',2.40,[.3,3.4,-6]],fill:['#b6adcf',1.7,[-2,3,6]],rim:['#ff4ab0',2.4,[4,3,-4]],rim2:['#c04ae0',2.2,[-4,3,-4]],sky:'#54467a',ground:'#2c1430',hemi:1.0,exp:1.05,amb:'#221a30',edge:'#542c5a',haze:['#4a1a4c',10,40],bloom:.85,top:.35,low:.45};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(33),IR='#4a4656',BZ='#7a5c38',GL='#1c1628';
  add(dark('#c04a90','#a02c78','#4a164c',{side:[['#f0a0cc',.6,0,2.2,.8,.8]]}));
  /* road of cracked panes */
  add(paving({x0:-8,x1:8,z0:4.6,z1:-24,s:[1.25,.95],gap:.03,color:q=>mix('#2a2436','#3c3448',q),seed:6,h:.14,skew:.04,grow:.03,kind:'wmetal'}),gnd('#5c1c54','#3a1238','#7a2868',{h:()=>-.10,z1:-34}));
  const dots=(x,y,z,s)=>G(['#c83a3a','#c8902c','#4a9a4a'].map((c,i)=>glow(gem(s,1),c,{at:[x+i*s*3,y,z]})));
  /* the frames */
  const N=10;for(let i=0;i<N;i++){const z=.4-i*2.15-(i*i)*.06,w=2.85+(i%3)*.25,h=4.75+(i%2)*.35,t=.42,c=i%3===1?BZ:mix(IR,'#6a6478',r()*.6),f=G(),rz=(i%2?1:-1)*(.02+r()*.055)*(i?1:.5);
    f.add(M(t,h+.5,.5,c,[-w-t/2,h/2,0]),M(t,h+.5,.5,c,[w+t/2,h/2,0]),M(w*2+t*2.4,.78,.62,c,[0,h+.36,0]),M(w*1.1,.26,.1,'#16121e',[w*.28,h+.36,.33]),dots(-w+.1,h+.36,.36,.085));for(let q=0;q<4;q++)f.add(metal(plate([[-.62,0],[-.46,.55],[.46,.55],[.62,0]],.4),q===i%4?'#8a7a9a':mix(c,'#1a1420',.45),{at:[-w+.7+q*1.35,h+.74,0],seed:q}));
    for(const e of [-1,1]){for(let q=0;q<5;q++)f.add(metal(rock(.09,q),'#8a7048',{at:[e*(w+t/2),.5+q*h/5,.28]}));
      /* glass left in the frame, like teeth */for(let q=0;q<4;q++){const y=.6+q*h/4+r()*.5,l=.2+r()*.4;f.add(metal(poly([[0,-.28],[-e*l,(r()-.5)*.2],[0,.3]]),'#4a3c66',{at:[e*w,y,.02],jit:.2}));}}
    for(let q=0;q<4;q++){const x=(r()<.5?-1:1)*w*(.35+r()*.6),l=.4+r()*1.0;if(i<4)f.add(metal(poly([[-.34-r()*.3,0],[(r()-.5)*.5,-l],[.12,-l*.35],[.24+r()*.3,0]]),'#4a3c66',{at:[x,h,.02],jit:.2}));}
    add(put(f,[0,-.1,z],[0,(r()-.5)*.05,rz]));}
  /* side walls: more windows, stacked like siege shields; some look back */
  const win=(p,w,h,ry,rz,i)=>{const b=.09*Math.min(w,h)+.03,m=G(M(w,h,.08,GL,[0,0,0]),M(b,h+b,.18,IR,[-w/2,0,.04]),M(b,h+b,.18,IR,[w/2,0,.04]),M(w,b,.18,IR,[0,-h/2,.04]),M(w+b,h*.17,.22,i%4===1?BZ:IR,[0,h/2,.05]),dots(-w*.42,h/2,.18,.03*h));const t=i%7;if(t===2)m.add(eyes([0,-.03*h,.09],w*.3,'#ff5ab4'));else if(t<5)for(let q=0;q<4;q++)m.add(glow(box(w*(.65-q*.1),h*.045,.02),'#5a2a5c',{at:[-.05*w*q,h*.22-q*h*.13,.07]}));else m.add(glow(poly([[-.02,.35],[.04,.05],[.3,.0],[.05,-.05],[.0,-.35],[-.05,-.03],[-.32,.06],[-.04,.05]].map(a=>[a[0]*w,a[1]*h])),'#c03a90',{at:[0,0,.08]}));return put(m,p,[0,ry,rz]);};
  let id=0;for(const e of [-1,1])for(let q=0;q<22;q++){const z=-.9-r()*13,y=.6+r()*5.6;add(win([e*(3.35+r()*.9),y,z],1.0+r()*.9,.8+r()*.7,-e*(.75+r()*.5),(r()-.5)*.3,id++));}
  /* the wreck of the last charge */
  for(const [x,z,l,a,b] of [[-2.15,-.7,3.6,-.12,.10],[-2.5,-.3,3.0,.1,.28],[2.3,-.8,3.8,-.08,-.16],[2.65,-.2,3.1,.12,-.3],[1.85,-2.6,3.6,-.2,.05],[-1.9,-3,3.8,-.1,-.06]])add(spear([x,0,z],l,[a,b]));
  add(skull([-2.25,2.95,-.98],.36,[.1,.3,.1]),skull([2.62,3.1,-1.0],.36,[.1,-.4,-.1],3));
  add(shield([-2.45,.5,-.1],.5,[-.3,.5,.2],'#5a2c3c',{round:true}),shield([2.4,.45,.1],.48,[-.4,-.4,-.3],'#2c3a5c',{round:true}),fallen(1.95,-1.0,.85,9),fallen(-1.95,.35,.7,12,{c:'#7a5a30'}));
  for(let i=0;i<13;i++){const e=i%2?1:-1;add(win([e*(1.9+r()*1.4),.08+r()*.16,1.6-r()*4],.7+r()*.4,.55+r()*.3,0,0,i+3).rotateX(-1.35+r()*.2));}
  for(let i=0;i<30;i++){const e=i%2?1:-1,s=.1+r()*.22;add(metal(poly([[0,s],[s*.6,-s*.5],[-s*.5,-s*.3]]),'#6a5490',{at:[e*(1.8+r()*1.6),.03+r()*.06,1.8-r()*5],rot:[-1.4+r()*.5,r(),r()*6]}));}
  /* panes drifting loose high up */
  for(const [px,py,Z,s,a] of [[-1.55,3.75,-3,.9,.5],[1.6,3.95,-4,1.0,-.4],[2.35,3.3,-2,.7,.35],[-2.5,2.9,-2.4,.75,-.3]]){const p=at(px,py,Z);add(win(p,s*1.2,s,-px*.2,a,Math.round(a*10+20)));}
  add(halo(0,2.4,-16,1.4,1.5,'#ff5ab0',.5),halo(0,2.4,-5,2.0,1.9,'#d83aa0',.28),spot(0,-3.5,2.4,5,'#ff4aa8',.36),lamp([0,3,-5.4],'#ff4ab0',10,11),lamp([0,3,-12],'#ff4ab0',13,12),mist(-9,.8,2.0,'#d84aa8',.26,{seed:4}),mist(-2.4,.05,.65,'#6a3a7a',.3,{seed:7}));
  return {root:g};}
