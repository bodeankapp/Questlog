/* Clutter Colossus: a brute that grew out of everything you would sort out "someday" */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,rock,cloth,oval,bar,chain,crate,book,page,PointLight} from './_small2.js';
export const accent='#ffae34';
const W1='#7d5a3c',W2='#523a2a',TEAL='#3f6f6c',RED='#8e3b30',CR='#a98b5a',IR='#7c8086';
function chair(c){const g=group(mesh(box(.9,.12,.85),c,{at:[0,.8,0]}));for(const x of [-.38,.38]){g.add(bar([x,.8,.36],[x*1.15,0,.42],.075,c),bar([x,0,-.45],[x,1.9,-.4],.075,c));}for(let i=0;i<4;i++)g.add(bar([-.38,1.05+i*.25,-.4],[.38,1.05+i*.25,-.4],.055,c,{seed:i}));return g;}
function drawer(w,h,d,c){return group(mesh(box(w,h,.12),c,{at:[0,0,d/2]}),mesh(box(w*.86,h*.7,.05),W2,{at:[0,0,d/2+.07]}),mesh(box(w*.9,.06,d),W2,{at:[0,-h*.4,0]}),mesh(box(.06,h*.8,d),c,{at:[-w*.44,0,0]}),mesh(box(.06,h*.8,d),c,{at:[w*.44,0,0]}),mesh(ring(.1,.035,{n:6}),C.brass,{kind:'metal',at:[0,-.04,d/2+.12]}));}
export function build(){const root=group(),r=rng(3),add=(...m)=>root.add(...m);
  add(ground(2.3,'#51483f'));
  /* legs of stacked crates, a safe and books */
  add(place(crate(1.25,.95,1.3,W1,W2,{seed:1}),[-1.0,.5,.35],[0,.2,0]),place(crate(1.0,.8,1.0,TEAL,'#6f938a',{seed:2}),[-.92,1.35,.1],[0,-.2,.08]));
  add(place(group(mesh(box(1.25,1.0,1.25),'#585f66',{kind:'metal'}),mesh(box(1.0,.76,.1),'#737b83',{kind:'metal',at:[0,0,.64]}),mesh(ring(.19,.055,{n:8}),C.brass,{kind:'metal',at:[0,0,.75]}),bar([-.24,0,.75],[.24,0,.75],.035,C.brass),bar([0,-.24,.75],[0,.24,.75],.035,C.brass)),[1.0,.5,.45],[0,-.12,0]));
  for(let i=0;i<4;i++)add(place(book(1.05-i*.04,.22,.95,[RED,'#4e6a45','#46587a',CR][i],{seed:i}),[.95+(i%2)*.07,1.13+i*.22,.2],[0,i*.35-.3,0]));
  /* torso: a split wardrobe with a furnace of glowing junk inside and planks for ribs */
  add(place(mesh(box(2.3,2.5,1.5,{top:1.28,topZ:1.15}),W1,{seed:4,jit:.12}),[0,3.0,-.1],[.1,0,.03]));
  add(mesh(poly2(),'#1c100b',{at:[0,3.1,.86],rot:[.06,0,0]}),...[[0,3.2,.42],[-.45,2.7,.3],[.5,2.75,.26],[.4,3.6,.24],[-.4,3.65,.28]].map(([x,y,q],i)=>mesh(rock(q,i+5,.35),i%2?'#ff7a1e':'#ffb347',{kind:'glow',at:[x,y,.78]})),...[-.62,-.2,.25,.68].map(x=>bar([x,2.15,1.0],[x*1.1,4.1,1.0],.045,'#2a2422',{kind:'metal'})));
  for(const s of [-1,1]){for(let i=0;i<4;i++){const y=2.15+i*.5;add(limb([[s*1.42,y+.26,.55,.15],[s*.92,y+.1,1.25,.15],[s*(.22+(i%2)*.12),y-.12,1.36,.09]],i%2?W2:CR,{n:4,seed:i+s*5,muscle:0}),mesh(rock(.05,i),IR,{kind:'metal',at:[s*.98,y+.13,1.4]}));}
    add(place(group(mesh(box(.95,2.2,.12),i2(s),{seed:8}),mesh(box(.62,.8,.1),W2,{at:[0,.5,.06]}),mesh(box(.62,.72,.1),W2,{at:[0,-.55,.06]})),[s*1.62,3.0,.72],[0,-s*1.05+(s>0?.2:0),s*.1]));}
  add(place(drawer(1.3,.46,1.0,TEAL),[-.2,1.98,.85],[.16,.12,-.1]),place(drawer(1.0,.36,.8,RED),[.45,1.62,.75],[.3,-.2,.16]));
  add(place(mesh(cloth(.55,.95,{torn:.4,seed:3}),'#a8452f'),[-.45,1.95,1.42]),place(mesh(cloth(.4,.7,{torn:.4,seed:5}),C.linen),[.6,1.6,1.22],[0,.2,0]));
  /* hunched heap on the back */
  add(place(crate(1.5,1.1,1.2,CR,W2,{seed:9}),[-.35,4.75,-.7],[.1,.3,.16]),place(crate(1.0,.85,.9,'#8d6a48','#c4a56c',{seed:12}),[.85,4.75,-.55],[0,-.3,-.25]),place(chair(W2),[.45,5.05,-.75],[2.7,.4,.35],1.05),place(chair('#7a4a2b'),[-.75,5.2,-.6],[.1,.5,.6],.95));
  for(let i=0;i<4;i++)add(place(book(.8,.17,.6,[RED,TEAL,'#c29a4b','#4a5b80'][i],{seed:i+5}),[.0+i*.05,5.4+i*.17,-.6],[0,i*.5,.08]));
  add(place(group(mesh(ring(.72,.07,{n:12}),IR,{kind:'metal'}),...Array.from({length:7},(_,i)=>{const a=i*.9;return bar([0,0,0],[Math.cos(a)*.7,Math.sin(a)*.7,0],.02,IR,{kind:'metal'});})),[1.15,5.35,-.35],[.1,-.4,0]));
  /* shoulders: burst armchair and a dented drum bristling with table legs */
  add(place(group(mesh(box(1.5,.6,1.35),RED,{seed:3}),mesh(box(.4,.95,1.4),'#a04a3a',{at:[-.72,.2,0]}),mesh(box(.4,.95,1.4),'#a04a3a',{at:[.72,.2,0]}),mesh(box(1.5,1.25,.36),'#7c3229',{at:[0,.55,-.6]}),mesh(rock(.3,4,.3),C.linen,{at:[.1,.35,.4]}),bar([-.6,-.25,.6],[-.7,-.75,.7],.09,W2),bar([.6,-.25,.6],[.7,-.75,.7],.09,W2)),[-1.75,4.25,.05],[.15,.35,.4]));
  add(place(mesh(loft([{y:-.65,rx:.62,rz:.62},{y:-.2,rx:.6,rz:.66},{y:-.12,rx:.7,rz:.7},{y:0,rx:.62,rz:.62},{y:.6,rx:.64,rz:.6},{y:.7,rx:.7,rz:.7}],{n:9,jag:.04}),TEAL,{kind:'metal'}),[1.72,4.2,.0],[.2,0,-.9]));
  for(let i=0;i<5;i++)add(horn([1.65+i*.16,4.65-i*.22,.35-(i%2)*.5],[.45+i*.12,1,.1-(i%2)*.3],1.0-(i%2)*.25,.13,i%2?W2:CR,{curl:[-.1,.1,0],seed:i}));
  /* arms: bundled planks to a rake claw, and an anvil fist on a carpet roll */
  add(limb([[-1.95,4.0,.15,.42],[-2.25,3.0,.35,.34],[-2.1,2.2,.85,.4]],W2,{n:6,seed:4}));for(let i=0;i<5;i++)add(bar([-2.1+i*.1,3.9,.4-(i%2)*.4],[-2.35+i*.13,2.0-(i%3)*.15,.9-(i%2)*.4],.1,i%2?W1:CR,{seed:i}));
  add(chain([[-1.75,2.9,.75],[-2.2,2.8,.95],[-2.6,2.95,.4]],.26,IR),chain([[-1.7,2.5,1.1],[-2.15,2.4,1.25],[-2.6,2.5,.7]],.26,IR));
  add(place(group(mesh(loft([{y:-.35,rx:.62,rz:.42,sq:1},{y:-.15,rx:.34,rz:.28,sq:1},{y:.12,rx:.42,rz:.32,sq:1},{y:.2,rx:.78,rz:.4,sq:1},{y:.62,rx:.82,rz:.42,sq:1}],{n:8,rot:.39}),'#5d646c',{kind:'metal'}),horn([.7,.4,0],[1,.1,0],.75,.3,'#5d646c',{kind:'metal',curl:[0,.15,0]})),[-2.1,1.5,1.05],[2.95,.75,.12],1.15));
  add(limb([[1.9,3.9,.15,.42],[2.2,3.0,.35,.4]],W2,{n:6,seed:4}),place(mesh(loft([{y:-.75,rx:.36,rz:.36},{y:-.5,rx:.42,rz:.42},{y:.4,rx:.46,rz:.46},{y:.75,rx:.4,rz:.4}],{n:9}),'#9b5a3a',{seed:6}),[2.18,2.55,.65],[-.35,0,.05]));
  for(const y of [2.2,2.85])add(mesh(ring(.46,.06,{n:9}),C.linen,{at:[2.18,y,.65-(y-2.55)*.35],rot:[1.25,0,0]}));
  add(mesh(rock(.42,8,.2),W2,{at:[2.15,1.72,1.0]}));for(let i=0;i<4;i++)add(horn([1.85+i*.2,1.7,1.12],[(i-1.5)*.25,-1,.45],1.15,.12,i%2?C.steel:IR,{kind:'metal',curl:[0,-.1,-.45],seed:i}));
  /* head: a travelling trunk whose lid is the brow */
  const h=group(mesh(box(1.5,.5,1.1,{top:1.06}),'#6d4227',{at:[0,-.42,0],seed:2}),mesh(box(1.42,.95,.6),'#130b09',{at:[0,.15,-.1]}));
  const lid=group(mesh(loft([{y:0,rx:.83,rz:.68,sq:1},{y:.3,rx:.8,rz:.64,sq:.9},{y:.58,rx:.55,rz:.42,sq:.8},{y:.66,rx:.25,rz:.2}],{n:8,rot:.39,jag:.03}),'#8a5432',{seed:3}));for(const x of [-.58,0,.58])lid.add(limb([[x,.02,.74,.075],[x,.36,.68,.075],[x*.9,.64,.32,.075],[x*.8,.68,-.2,.06]],C.brass,{kind:'metal',n:4,muscle:0}));
  lid.add(mesh(plate([[-.85,.08],[.85,.08],[.5,-.08],[0,-.24],[-.5,-.08]],.12,{bevel:.02}),C.brass,{kind:'metal',at:[0,.02,.74]}));
  h.add(place(lid,[0,.52,-.06],[-.05,0,-.05]));for(const x of [-.6,.6])h.add(mesh(box(.12,.52,.06),C.brass,{kind:'metal',at:[x,-.42,.56]}));h.add(mesh(box(1.54,.09,.08),C.brass,{kind:'metal',at:[0,-.62,.56]}));
  for(const s of [-1,1])h.add(glare([s*.35,.3,.6],.58,s,'#ffb52e',{rot:[0,s*.1,0]}));
  h.add(fangs([0,-.2,.56],1.36,9,.27,{dir:1,color:'#cfd3d6',seed:4,long:[0,8]}),fangs([0,.16,.4],1.2,8,.24,{color:'#b9bdc0',seed:7}));
  /* coat-stand antlers */
  for(const s of [-1,1])h.add(limb([[s*.55,.9,-.1,.13],[s*.95,1.25,-.15,.1],[s*.95,1.85,-.05,.07]],W2,{n:5}),horn([s*.9,1.2,-.15],[s*.8,.6,.4],.6,.09,CR,{}),horn([s*.95,1.8,-.05],[s*-.3,1,.2],.5,.08,CR,{}),horn([s*.75,1.0,-.12],[s*.2,.4,1],.5,.08,CR,{}));
  add(place(h,[0,4.15,1.25],[.16,-.02,.06],1.22));
  /* scraps at the feet */
  for(let i=0;i<12;i++){const a=r()*6.28;add(place(i%3?page(.3,.4,{seed:i,lines:3}):book(.4,.12,.3,[RED,TEAL,CR][i%2],{seed:i}),[Math.cos(a)*1.9,.08,Math.sin(a)*1.5+.2],[i%3?-1.4:0,r()*3,0]));}
  add(motes(16,1.2,2.2,.8,5.6,'#ffc45a',{size:.05}));
  const L=new PointLight('#ff8a2a',5,2.6);L.position.set(0,3.1,1.7);add(L);
  return {root,az:.36,el:-.06,exposure:1.08};}
const i2=s=>s>0?TEAL:W1;
const poly2=()=>plate([[-1.0,-1.1],[1.0,-1.1],[1.15,1.1],[-1.15,1.1]],.04);
