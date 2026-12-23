/* Echo of the Safe Choice: an angel of closed doors. Under the alabaster it is a cage, and somebody is in it. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cloth,oval,poly,box,fangs,fur} from '../bosskit.js';
import {curve,beam,shards,arcPlate,mirrored,sheet,chain} from './_beyond.js';
export const accent='#ffe9a0';
function door(w,h,c,seed){const g=group(mesh(box(w,h,.1),c,{seed}),mesh(box(w+.1,.09,.16),C.brass,{kind:'metal',at:[0,h/2,0]}),mesh(box(w+.1,.09,.16),C.brass,{kind:'metal',at:[0,-h/2,0]}));for(const s of [-1,1])g.add(mesh(box(.07,h,.15),C.brass,{kind:'metal',at:[s*w/2,0,0]}));for(const y of [.24,-.24])g.add(mesh(box(w*.66,h*.36,.05),'#4b6470',{at:[0,y*h,.06],seed:seed+2}),mesh(box(w*.42,h*.24,.05),c,{at:[0,y*h,.09],seed}));g.add(mesh(rock(.055,2,.1),C.gold,{kind:'metal',at:[w*.36,0,.12]}),aim(mesh(spike(w*.55,.42,{d:.3}),C.brass,{kind:'metal'}),[0,-h/2,0],[0,-1,0]));return g;}
export function build(){const A='#d9d3c4',A2='#aca596',G='#c0923f',D='#6d8a8c',V='#2a2430',root=group(),add=(...m)=>root.add(...m),r=rng(10);
  /* cage skirt */
  const R=u=>.42+1.05*Math.pow(u,.62),Y=u=>3.35-u*2.75;for(let i=0;i<16;i++){const a=(i+.5)/16*6.283,front=Math.cos(a)>.86;if(front)continue;add(mesh(tube([0,.15,.35,.6,.85,1].map(u=>[Math.sin(a)*R(u),Y(u),Math.cos(a)*R(u)*.9,.055]),{n:5}),i%4?G:'#8d6a34',{kind:'metal',seed:i}));add(aim(mesh(spike(.17,.6,{d:.7}),G,{kind:'metal'}),[Math.sin(a)*R(1),Y(1),Math.cos(a)*R(1)*.9],[Math.sin(a)*.35,-1,Math.cos(a)*.35]));}
  for(const u of [.12,.42,1])add(mesh(ring(R(u),u===1?.12:.075,{n:16,m:5}),G,{kind:'metal',at:[0,Y(u),0],rot:[1.57,0,0],scale:[1,.9,1]}));
  add(mesh(loft([{y:.5,rx:1.4,rz:1.26},{y:.62,rx:1.4,rz:1.26}],{n:14}),'#5a4738'));
  /* cage door, chained shut */
  add(place(group(mesh(plate([[-.44,0],[.44,0],[.44,1.35],[.26,1.72],[0,1.86],[-.26,1.72],[-.44,1.35]].map(p=>p),.02),V,{scale:[.01,.01,.01]}),...[-.44,-.15,.15,.44].map((x,i)=>mesh(tube([[x,0,0,.055],[x,i%3?1.75:1.4,0,.055]],{n:5}),'#d9ab52',{kind:'metal'})),mesh(tube([[-.44,0,0,.07],[.44,0,0,.07]],{n:5}),G,{kind:'metal'}),mesh(tube([[-.44,.75,0,.06],[.44,.75,0,.06]],{n:5}),G,{kind:'metal'}),mesh(tube(curve([[-.44,1.4,0],[-.25,1.72,0],[0,1.86,0],[.25,1.72,0],[.44,1.4,0]],8,.075),{n:5}),G,{kind:'metal'})),[0,.62,1.27],[-.2,0,0]));
  add(chain([-.95,1.35,1.05],[.95,.85,1.25],9,.085,'#6f6a72',-.02),chain([.9,1.4,1.05],[-1.0,.85,1.2],9,.085,'#6f6a72',-.02));
  add(place(group(mesh(plate([[-.24,-.3],[.24,-.3],[.28,.1],[.18,.2],[-.18,.2],[-.28,.1]],.2,{bevel:.04}),'#5e5a66',{kind:'metal'}),mesh(ring(.15,.05,{n:8,arc:3.14}),'#8b8790',{kind:'metal',at:[0,.2,0]}),mesh(oval(.13,.13,7,.115,0,-.02),accent,{kind:'glow'}),mesh(poly([[-.035,-.03],[.035,-.03],[.06,-.2],[-.06,-.2]],.115),accent,{kind:'glow'})),[-.12,.95,1.42],[-.1,0,.08],.95));
  /* the prisoner: curled up, lit, a hand through the bars */
  const p=group(mesh(loft([{y:0,rx:.42,rz:.36},{y:.5,rx:.34,rz:.3},{y:.85,rx:.36,rz:.24,z:.05},{y:1.0,rx:.12,rz:.12,z:.12}],{n:8,jag:.06}),'#7d8a94'),mesh(rock(.23,4,.12),'#d2b49a',{at:[0,1.12,.24]}),mesh(rock(.25,6,.15),'#4a3a34',{at:[0,1.2,.16]}));for(const s of [-1,1])p.add(limb([[s*.34,.85,.05,.1],[s*.42,.55,.5,.08],[s*.24,.95,.82,.07]],'#d2b49a',{seed:2}),limb([[s*.22,.12,.2,.15],[s*.26,.6,.5,.13],[s*.2,.1,.62,.1]],'#59636e',{seed:3}));add(place(p,[0,.62,.25],[.05,0,0],1.32));
  add(mesh(oval(1.7,2.1,12,-.62,0,1.7),'#7a5a26',{kind:'glow'}),mesh(oval(1.15,1.5,12,-.58,0,1.75),'#e8b75a',{kind:'glow'}));
  /* what the cage really stands on */
  for(let i=0;i<8;i++){const a=i/8*6.283+.35,x=Math.sin(a),z=Math.cos(a);add(limb([[x*.7,.55,z*.6,.18],[x*1.3,.62,z*1.1,.15],[x*1.5,.2,z*1.3,.1]],V,{seed:i}),horn([x*1.5,.22,z*1.3],[x*.5,-.35,z*.5],.4,.09,'#14101a',{curl:[0,-.3,0],rings:3}));}
  /* alabaster bust */
  add(mesh(loft([{y:3.2,rx:.5,rz:.42},{y:3.5,rx:.42,rz:.34},{y:4.05,rx:.74,rz:.5},{y:4.5,rx:.86,rz:.44,z:-.05},{y:4.72,rx:.3,rz:.26},{y:5.1,rx:.22,rz:.22,z:.05}],{n:10,jag:.03}),A,{seed:3}));
  for(let i=0;i<6;i++)for(const s of [-1,1])add(aim(mesh(spike(.3,.8-i*.05,{d:.3}),i%2?G:A2,{kind:i%2?'metal':'matte',seed:i}),[s*(.12+i*.1),4.2-i*.13,.5-i*.04],[s*(.5+i*.1),-1,.12]),aim(mesh(spike(.26,.62,{d:.35}),i%2?A2:G,{kind:i%2?'matte':'metal'}),[s*(.35+i*.11),4.62-i*.06,.18-i*.04],[s*1,.18+i*.1,.1]));
  add(mesh(tube([[.2,4.7,.42,.02],[.35,4.3,.52,.045],[.18,3.95,.55,.04],[.3,3.6,.42,0]],{n:4}),'#1b1420'));
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.6;add(place(mesh(cloth(.42,.55+(i%2)*.22+Math.abs(i-4)*.14,{nx:2,ny:4,torn:.35,seed:i}),i%2?A:'#8fa5a3',{seed:i}),[Math.sin(a)*.52,3.42,Math.cos(a)*.46],[-.42,a,0]));}
  /* wings of doors, never opened */
  for(const s of [-1,1]){[[.72,4.75,.85,1.75,.3],[1.32,5.35,.8,1.9,.12],[1.72,4.35,.72,1.6,.62],[1.55,3.25,.62,1.35,.85]].forEach(([x,y,w,h,t],i)=>add(place(door(w,h,[D,'#87a09b','#5b7b84','#7d918a'][i],i),[s*x,y+.35,-.62-i*.1],[0,-s*(.12+i*.08),-s*t])));add(limb([[s*.5,4.4,-.3,.16],[s*1.1,4.9,-.45,.13],[s*1.5,5.9,-.55,.09]],G,{kind:'metal'}));
    /* open arms, wrong hands */
    add(limb([[s*.85,4.45,.05,.22],[s*1.28,3.65,.45,.15],[s*1.12,3.35,1.25,.1]],A,{seed:4}),mesh(ring(.16,.045,{n:8}),G,{kind:'metal',at:[s*1.16,3.4,1.05]}),claw([s*1.12,3.33,1.25],[-s*.12,.45,1],.6,V,'#0f0c14',{n:4,side:s,curl:.6}));}
  /* the key, kept just out of reach */
  add(chain([1.05,3.4,1.65],[1.05,2.75,1.65],4,.055,G,0),place(group(mesh(ring(.15,.045,{n:7}),accent,{kind:'glow'}),mesh(box(.07,.5,.06),accent,{kind:'glow',at:[0,-.4,0]}),mesh(box(.2,.07,.06),accent,{kind:'glow',at:[.09,-.6,0]}),mesh(box(.15,.07,.06),accent,{kind:'glow',at:[.07,-.47,0]})),[1.05,2.6,1.65]));
  /* face: a kind mask, sleeping, and what looks out where it broke */
  const h=group();h.add(mesh(loft([{y:-.75,rx:.28,rz:.3,z:-.2},{y:-.2,rx:.52,rz:.4,z:-.22},{y:.5,rx:.56,rz:.42,z:-.25},{y:.9,rx:.34,rz:.26,z:-.25}],{n:9,jag:.04}),V),mesh(loft([{y:.55,rx:.72,rz:.56,z:-.2},{y:.95,rx:.56,rz:.46,z:-.2},{y:1.26,rx:.2,rz:.2,z:-.3}],{n:9,jag:.03}),A2));
  h.add(mesh(sheet([[[-1.02,-1.35,-.15],[-.86,-.3,.16],[-.8,.5,.2],[-.5,1.05,.18],[0,1.3,.16],[.5,1.05,.18],[.8,.5,.2],[.86,-.3,.12],[1.02,-1.35,-.15]],[[-.86,-1.3,-.55],[-.9,-.3,-.75],[-.82,.5,-.8],[-.5,1.0,-.75],[0,1.2,-.75],[.5,1.0,-.75],[.82,.5,-.8],[.9,-.3,-.75],[.86,-1.3,-.55]]]),A2,{seed:9}));for(const s of [-1,1])for(let i=0;i<3;i++)h.add(place(mesh(cloth(.45,1.5+i*.3,{nx:2,ny:4,torn:.3,seed:i+4}),i%2?A2:'#c9c2b2'),[s*(.8+i*.08),-.35,.1-i*.25],[.05,s*(.5+i*.4),s*.12]));
  const F=[[1.02,[0,.1],[.18,.07],[.34,-.02],[.46,-.2]],[.72,[0,.42],[.22,.39],[.45,.26],[.66,-.15]],[.36,[0,.5],[.2,.52],[.46,.4],[.74,-.1]],[.12,[0,.58],[.16,.42],[.44,.37],[.74,-.1]],[-.05,[0,.7],[.15,.43],[.44,.42],[.72,-.1]],[-.24,[0,.74],[.17,.46],[.44,.4],[.66,-.1]],[-.46,[0,.55],[.17,.5],[.36,.32],[.56,-.1]],[-.72,[0,.52],[.14,.44],[.28,.25],[.4,-.05]],[-.92,[0,.34],[.1,.28],[.18,.14],[.24,-.05]]].map(q=>q.slice(1).map(c=>[c[0],q[0],c[1]]));
  const half=(s,q)=>sheet(q.map(w=>w.map(c=>[c[0]*s,c[1],c[2]])));h.add(mesh(half(-1,F),'#ece6d6',{seed:4,jit:.05}),mesh(half(1,F.slice(0,3)),'#ece6d6',{seed:5,jit:.05}));
  h.add(mesh(tube(curve([[-.14,.1,.52],[-.34,.02,.47],[-.6,.14,.27]],5,.04),{n:4}),'#5e4a3c'),mesh(tube([[0,-.5,.57,.035],[-.14,-.49,.54,.03],[-.27,-.42,.45,0]],{n:4}),'#9c5a4c'),mesh(tube([[-.36,.0,.48,.02],[-.35,-.3,.45,.03],[-.3,-.6,.34,0]],{n:4}),G,{kind:'metal'}));
  /* broken half: chips drifting off, dark skull with an open eye and cage-bar teeth */
  h.add(mesh(half(1,F.slice(2).map(w=>w.map(c=>[c[0]*.93,c[1],c[2]-.17]))),'#3d3142',{seed:7}),glare([.38,.1,.36],.52,1,accent,{rot:[0,.35,0]}),mesh(poly([[.02,-.34],[.3,-.28],[.52,-.2],[.42,-.62],[.2,-.76],[.02,-.74]],.42),'#0e0a12'));for(let i=0;i<5;i++)h.add(mesh(tube([[.06+i*.095,-.28+i*.02,.47-i*.045,.035],[.06+i*.08,-.74+i*.05,.44-i*.04,.03]],{n:4}),C.bone));
  h.add(shards([[.62,.2,.55,.1],[.78,-.1,.45,.13],[.7,-.45,.5,.09],[.9,.3,.25,.08],[.55,-.8,.5,.07]],'#ece6d6'));
  for(let i=0;i<13;i++){const a=(i/12-.5)*2.9;h.add(aim(mesh(spike(.24,.55,{d:.3}),i%2?G:A2,{kind:i%2?'metal':'matte'}),[Math.sin(a)*.66,.55+Math.cos(a)*.42,-.02],[Math.sin(a),Math.cos(a)*.9,-.35]));}
  /* halo of bars */
  const ha=group(mesh(ring(1.05,.05,{n:18}),G,{kind:'metal'}),mesh(ring(.86,.028,{n:18,m:3}),accent,{kind:'glow'}));for(let i=0;i<15;i++){const a=(i/14)*3.9-.38;ha.add(aim(mesh(spike(.13,.62+(i%2)*.32+Math.sin(Math.max(0,a))*.2,{d:.7}),i%2?G:'#e4d7a8',{kind:'metal'}),[Math.cos(a)*1.05,Math.sin(a)*1.05,0],[Math.cos(a),Math.sin(a),0]));}h.add(place(ha,[0,.4,-.5]));
  add(place(h,[0,5.72,.32],[.16,-.02,.07],1.08));
  /* white lilies, laid as if on a grave */
  add(ground(1.9,'#4f5a50'));for(let i=0;i<9;i++){const a=(i/8-.5)*2.9,x=Math.sin(a)*1.6,z=Math.cos(a)*1.38,q=group(beam([0,0,0],[.05,.38,0],.025,C.moss));for(let k=0;k<5;k++)q.add(aim(mesh(spike(.13,.27,{d:.3,bend:.05}),'#e9e3d2',{seed:k}),[.05,.38,0],[Math.cos(k*1.257),.75,Math.sin(k*1.257)]));q.add(mesh(gem(.035),accent,{kind:'glow',at:[.05,.46,0]}));add(place(q,[x,0,z],[(r()-.5)*.5,a,(r()-.5)*.6],.8+r()*.4));}
  add(motes(14,1.1,1.8,.8,7,accent,{size:.045}));
  return {root,az:.2,el:-.05,exposure:1.12};}
