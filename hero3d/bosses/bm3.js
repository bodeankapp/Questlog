/* Echo of the Old Excuse: the dog that ate the homework, three heads, one reason in each mouth. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,motes,ground,fangs,box,oval,hull,fur,poly} from '../bosskit.js';
import {curve,beam,paper,chain} from './_beyond.js';
export const accent='#c4ee2c';
const F='#4b4038',F2='#6a5742',S='#c9bd9c';
function head(seed,open=.5){const h=group();
  h.add(fur(hull([{z:-.75,h:[[0,.4],[.36,.28],[.44,-.05],[.26,-.38],[0,-.42]]},{z:-.25,h:[[0,.6],[.42,.44],[.6,.02],[.42,-.3],[0,-.36]]},{z:.2,h:[[0,.5],[.36,.4],[.52,.0],[.4,-.24],[0,-.26]]},{z:.5,h:[[0,.24],[.2,.2],[.34,-.02],[.32,-.22],[0,-.2]]},{z:1.15,h:[[0,.14],[.17,.1],[.27,-.06],[.26,-.22],[0,-.18]]},{z:1.45,h:[[0,.08],[.14,.05],[.2,-.06],[.17,-.2],[0,-.2]]}],{jag:.06,seed}),F,(x,y,z,q)=>z>.45&&y>-.1?S:q>.8?F2:null,{seed}));
  h.add(mesh(rock(.17,seed),'#17120f',{at:[0,.02,1.5],scale:[1.1,.8,.8]}));
  const j=group(mesh(hull([{z:-.35,h:[[0,.05],[.34,.05],[.36,-.12],[.2,-.24],[0,-.26]]},{z:.45,h:[[0,.02],[.27,.03],[.27,-.1],[.14,-.19],[0,-.2]]},{z:1.2,h:[[0,.03],[.16,.04],[.15,-.08],[.07,-.13],[0,-.14]]}],{jag:.05,seed:seed+1}),S,{seed}));
  for(const s of [-1,1])for(let i=0;i<6;i++)j.add(aim(mesh(spike(.12,.24+(i===5?.22:0),{d:.8}),C.bone,{seed:i}),[s*(.27-i*.022),.0,.1+i*.19],[s*.1,1,.1]));
  j.add(mesh(tube(curve([[0,.02,-.2],[0,.12,.5],[.12,.06,1.1],[.24,-.22,1.3]],7,u=>.17*(1-u*.75)),{n:6,flat:.5}),'#6f7c22'));
  h.add(place(j,[0,-.26,0],[open,0,0]));h.add(place(mesh(oval(.62,.55,8),accent,{kind:'glow',jit:.02}),[0,-.36,.1],[.3,0,0]));
  for(const s of [-1,1]){for(let i=0;i<7;i++)h.add(aim(mesh(spike(.13,(i===5?.62:.24+(i%2)*.08),{d:.8}),C.bone,{seed:i}),[s*(.38-i*.03),-.2,.12+i*.2],[s*.12,-1,.08]));
    h.add(glare([s*.36,.24,.47],.42,s,accent,{rot:[-.15,s*.62,0]}));h.add(aim(mesh(spike(.26,.72,{d:.5}),S),[s*.1,.33,.55],[s*.85,.5,-.6]));
    h.add(aim(mesh(spike(.44,1.05,{d:.28,bend:-.2}),F2),[s*.42,.42,-.2],[s*.6,.85,-.55]),aim(mesh(spike(.24,.7,{d:.3}),'#7a3f36'),[s*.43,.46,-.1],[s*.6,.85,-.5]));
    for(let i=0;i<4;i++)h.add(aim(mesh(spike(.3,.65,{d:.4}),i%2?F:F2,{seed:i}),[s*.48,.1-i*.14,-.3],[s*.8,-.3-i*.15,-.7]));}
  return h;}
function tag(seed){const g=group(mesh(plate([[-.24,-.36],[.24,-.36],[.24,.2],[.1,.36],[-.1,.36],[-.24,.2]],.05,{bevel:.015}),'#c9b27a',{seed}),mesh(ring(.06,.02,{n:6,m:3}),C.brass,{at:[0,.23,.04],kind:'metal'}));for(const q of [.75,-.75])g.add(mesh(box(.06,.42,.03),'#a2301f',{at:[0,-.1,.04],rot:[0,0,q]}));return g;}
export function build(){const root=group(),add=(...m)=>root.add(...m),r=rng(5);
  /* starved barrel of a body, chest open */
  add(fur(hull([{z:-2.0,y:1.85,h:[[0,.55],[.5,.35],[.62,-.1],[.4,-.55],[0,-.6]]},{z:-1.2,y:2.1,h:[[0,.62],[.5,.4],[.52,-.05],[.3,-.45],[0,-.5]]},{z:-.4,y:2.35,h:[[0,.8],[.7,.5],[.82,-.1],[.5,-.75],[0,-.85]]},{z:.35,y:2.5,h:[[0,.9],[.85,.55],[1.0,-.1],[.62,-.95],[0,-1.05]]},{z:.85,y:2.5,h:[[0,.65],[.6,.4],[.7,-.1],[.4,-.7],[0,-.8]]}],{jag:.07,seed:4}),F,(x,y,z,q)=>q>.74?F2:q<.12?'#352b28':null,{seed:4}));
  for(const s of [-1,1])for(let i=0;i<6;i++)add(mesh(tube(curve([[s*.3,3.1-i*.08,.45-i*.3],[s*(1.0-i*.05),2.6-i*.06,.52-i*.3],[s*(.82-i*.04),1.95-i*.03,.6-i*.3],[s*.25,1.6,.65-i*.3]],7,u=>.085-.03*u),{n:4}),S,{seed:i}));
  add(mesh(rock(.62,3),accent,{kind:'glow',at:[0,2.2,.42],scale:[.75,1.05,.95]}));for(let i=0;i<5;i++)for(const s of [-1,1])add(mesh(tube(curve([[s*.06,2.75-i*.24,1.12-i*.02],[s*.45,2.7-i*.25,1.02],[s*.75,2.75-i*.24,.62]],5,.075-.005*i),{n:4}),S,{seed:i}));
  add(beam([0,2.95,1.08],[0,1.55,1.0],.09,S));
  /* legs */
  for(const s of [-1,1]){add(limb([[s*.78,2.45,.3,.48],[s*1.05,1.5,.2,.27],[s*.95,.75,.5,.17],[s*1.0,.22,.62,.2]],F,{seed:6,jag:.09}),limb([[s*.55,1.9,-1.6,.55],[s*.85,1.15,-1.15,.32],[s*.8,.8,-1.95,.16],[s*.85,.2,-1.65,.17]],F,{seed:7,jag:.09}));
    for(const [x,z] of [[.98,.75],[.85,-1.5]])for(let i=0;i<4;i++){const q=(i-1.5)*.17;add(limb([[s*x+q*.7,.24,z,.13],[s*x+q*1.35,.13,z+.38,.11]],F2,{seed:i}),horn([s*x+q*1.35,.13,z+.42],[q*.8,.05,1],.42,.09,'#1f1a18',{curl:[0,-.45,0],rings:3}));}
    for(let i=0;i<6;i++)add(aim(mesh(spike(.4,.85,{d:.4}),i%2?F2:F,{seed:i}),[s*(.75+(i%2)*.15),2.9-i*.22,.05-(i%3)*.15],[s*.8,-.7,-.4]));
    add(aim(mesh(spike(.25,.5),F2),[s*1.05,1.5,.1],[s*.2,-.3,-1]));}
  /* hackles, and the pencils, rulers and crutch that were supposed to stop it */
  for(let i=0;i<13;i++)add(aim(mesh(spike(.42,.95-(i%3)*.15,{d:.35}),i%2?F2:'#352b28',{seed:i}),[(i%3-1)*.22,3.25-i*.085,.4-i*.2],[(i%3-1)*.35,.9,-.55]));
  const pencil=(l,c)=>group(mesh(tube([[0,0,0,.09],[0,l,0,.09]],{n:6}),c),mesh(tube([[0,l,0,.095],[0,l+.12,0,.095]],{n:6}),C.steel,{kind:'metal'}),mesh(tube([[0,l+.12,0,.09],[0,l+.3,0,.08]],{n:6}),'#b5605a'),mesh(tube([[0,0,0,.09],[0,-.25,0,0]],{n:6}),S));
  [[.35,3.0,-.2,.35,1,-.25,1.5,'#c79a2f'],[-.4,2.95,-.5,-.4,1,-.5,1.7,'#8d3a2a'],[.15,2.8,-.9,.1,1,-.6,1.5,'#4b6b57'],[-.75,2.7,.0,-.9,1,-.2,1.15,'#c79a2f']].forEach(([x,y,z,a,b,c,l,k])=>add(aim(pencil(l,k),[x,y,z],[a,b,c])));
  /* necks + collars */
  const H=[[0,3.4,1.5,[.06,-.06,.06],1.15,.72],[-1.12,4.5,.5,[-.02,-.42,.16],.88,.62],[1.05,4.75,.3,[.02,.3,-.14],.86,.5]];
  add(limb([[0,2.75,.3,.72],[0,3.15,.75,.56],[0,3.35,1.0,.5]],F,{seed:8,jag:.09}),limb([[-.45,2.9,.1,.5],[-.95,3.65,.0,.33],[-1.08,4.3,.15,.33]],F,{seed:9,jag:.09}),limb([[.45,2.9,.1,.5],[.95,3.85,-.2,.33],[1.0,4.5,-.1,.33]],F,{seed:10,jag:.09}));
  for(const s of [-1,1])for(let i=0;i<8;i++)add(aim(mesh(spike(.36,.7,{d:.35}),i%2?F2:'#352b28',{seed:i}),[s*(.62+i*.06),3.0+i*.19,-.05-(i%2)*.15],[s*(i%2?.9:.4),.3,-.8]));
  H.forEach(([x,y,z,q,k,o],i)=>add(place(head(i*7+3,o),[x,y,z],q,k)));
  /* what each mouth holds: homework, clock, thermometer */
  for(let i=0;i<3;i++)add(place(paper(.6,.85,i+5,{torn:.4,lines:4,color:i%2?'#e2d9bf':'#cabd98'}),[.3+i*.12,3.2-i*.05,2.75-i*.42],[-.15+i*.06,.5+i*.35,.2+i*.18]));add(place(paper(.5,.6,9,{torn:.4,lines:3}),[-.22,2.62,2.55],[-.5,-.3,-.25]));
  const ck=group(mesh(loft([{y:-.14,rx:.4,rz:.4},{y:.14,rx:.4,rz:.4}],{n:11}),'#a83a2c',{kind:'metal',rot:[1.57,0,0]}),mesh(oval(.62,.62,11,.17),'#e6dcc0'),mesh(box(.05,.26,.02,{y:.12}),'#1b1518',{at:[0,0,.19]}),mesh(box(.05,.2,.02,{y:.1}),'#1b1518',{at:[0,0,.19],rot:[0,0,-1.9]}));for(const s of [-1,1])ck.add(mesh(rock(.16,2,.05),C.brass,{kind:'metal',at:[s*.26,.42,0]}));add(place(ck,[-1.62,3.86,1.5],[.1,-.42,.4],.82));
  add(place(group(mesh(tube([[-.75,0,0,.06],[.55,0,0,.07]],{n:6}),'#dfe6dc',{kind:'metal'}),mesh(rock(.12,2,.05),accent,{kind:'glow',at:[.62,0,0]}),mesh(box(.8,.03,.02),accent,{kind:'glow',at:[.1,.02,.07]})),[1.36,4.42,1.2],[0,.4,-.25]));
  /* iron collar, expired tags */
  add(place(mesh(ring(.68,.12,{n:12,m:5}),'#7c7468',{kind:'metal'}),[0,3.05,.72],[.95,0,0]));for(let i=0;i<9;i++){const a=(i/8-.5)*3.6;add(aim(mesh(spike(.18,.42),C.steel,{kind:'metal'}),[Math.sin(a)*.72,2.98-Math.cos(a)*.4,.8+Math.cos(a)*.42],[Math.sin(a),-.3*Math.cos(a),.9*Math.cos(a)]));}
  [[-.5,2.3,1.35,.3],[0,2.05,1.5,-.12],[.5,2.32,1.35,-.35],[.28,1.62,1.42,.2]].forEach(([x,y,z,q],i)=>add(place(tag(i),[x,y,z],[-.1,x*.5,q],1.1),beam([x*.8,y+.75,z-.2],[x,y+.3,z],.025,C.brass,{kind:'metal'})));
  add(limb([[0,2.1,-1.95,.2],[.3,2.6,-2.5,.14],[.7,3.2,-2.5,.08]],F2));
  add(place(ground(2.0,'#4d4a3c'),[0,0,-.1]));for(let i=0;i<10;i++){const a=i*2.1;add(place(paper(.5,.6,i+40,{color:'#b7aa86'}),[Math.cos(a)*(1.1+r()*.6),.06+r()*.05,Math.sin(a)*1.2+.2],[-1.5+r()*.2,0,a]));}
  add(motes(14,1,1.9,.4,4.6,accent,{size:.045}));
  return {root,az:.4,el:-.03};}
