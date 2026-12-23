/* The Late Fee: a stooped, towering collector with an abacus for ribs and coins for eyes */
import {C,rng,loft,box,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,claw,motes,ground,rock,cloth,cracks,bar,chain,robe,page,skull,book,poly} from './_small2.js';
export const accent='#46e08c';
export function build(){const root=group(),r=rng(5),add=(...m)=>root.add(...m),CO='#544a5c',CO2='#372f40',G=C.gold,P='#dccb9f',WAX='#b3202a',SK='#cbbd97';
  const coin=(q=.16)=>group(mesh(ring(q*.55,q*.5,{n:9,m:3}),G,{kind:'metal'}));
  add(ground(1.75,'#454a48'));
  /* the long coat, open in front */
  add(mesh(robe([{y:5.2,rx:.75,rz:.5,z:.05},{y:4.6,rx:1.12,rz:.75,z:0},{y:3.4,rx:.82,rz:.7,z:-.02},{y:2.6,rx:.95,rz:.8},{y:1.4,rx:1.25,rz:1.0,z:-.05},{y:.08,rx:1.65,rz:1.25,z:-.15}],{n:22,fold:.09,torn:.4,seed:3,cut:.52}),CO,{seed:3,jit:.12}));
  add(mesh(robe([{y:4.9,rx:.6,rz:.4},{y:3.2,rx:.6,rz:.45},{y:1.6,rx:.85,rz:.65},{y:.3,rx:1.05,rz:.8}],{n:16,fold:.12,torn:.35,seed:8}),'#1e1a24',{seed:4}));
  for(const s of [-1,1]){add(limb([[s*.28,5.1,.62,.1],[s*.62,4.4,.78,.1],[s*.5,3.4,.72,.08],[s*.62,2.2,.92,.08],[s*.75,.5,1.12,.06]],G,{kind:'metal',n:4,muscle:0}));for(let i=0;i<4;i++)add(mesh(gem(.08,1),G,{kind:'metal',at:[s*(.78+i*.02),3.0-i*.42,.86+i*.05]}));
    /* high collar and shoulder capes */
    add(place(mesh(plate([[0,0],[.75,.1],[.95,1.25],[.5,.95],[.1,.7]],.09,{bevel:.02}),CO2,{seed:4}),[s*.28,4.95,.1],[0,s>0?-.5:Math.PI+.5,0]));
    for(let i=0;i<7;i++)add(aim(mesh(spike(.55,1.15-(i%2)*.2,{d:.25}),i%2?CO:'#6a5d70',{seed:i}),[s*(.65+i*.1),5.05-i*.05,.42-i*.16],[s*(.65+i*.03),-1,.25-i*.09]));}
  /* abacus ribcage */
  const ab=group();for(const s of [-1,1])ab.add(bar([s*.52,-.95,0],[s*.6,.95,0],.075,'#7a5232'));for(const y of [-.95,.95])ab.add(bar([-.66,y,0],[.66,y,0],.085,'#7a5232'));for(let i=0;i<6;i++){const y=-.7+i*.28;ab.add(bar([-.55,y,0],[.55,y,0],.022,C.steel,{kind:'metal'}));for(let j=0;j<5;j++){const x=-.45+j*.13+(j>=(i*2)%5?.3:0);ab.add(mesh(loft([{y:-.05,rx:.06,rz:.06},{y:0,rx:.13,rz:.13},{y:.05,rx:.06,rz:.06}],{n:6}),(i*3+j)%7===0?'#46e08c':(i%2?G:'#a33a2c'),{kind:(i*3+j)%7===0?'glow':'metal',at:[x,y,0],rot:[0,0,1.57]}));}}add(place(ab,[0,3.98,.78],[-.06,0,.03],.92));
  /* belt with watches that stopped */
  add(mesh(ring(.84,.09,{n:12}),'#5a3822',{at:[0,2.85,.02],rot:[1.57,0,0],scale:[1.02,.92,1.6]}));for(const x of [-.5,.05,.55]){const z=.95-Math.abs(x)*.25,y=2.25-Math.abs(x)*.3;add(chain([[x,2.85,z-.1],[x,y+.2,z]],.13,G),place(group(mesh(ring(.17,.05,{n:8}),G,{kind:'metal'}),mesh(plate([[-.13,-.1],[.13,-.1],[.13,.1],[0,.16],[-.13,.1]],.03),'#e9dfc2'),bar([0,0,.03],[.02,.12,.03],.014,'#1a1412'),bar([0,0,.03],[-.09,.03,.03],.014,'#1a1412')),[x,y,z+.04]));}
  /* four thin arms. right: the seal scythe. left: the open hand asking for payment */
  const arm=(p,c=CO,n=1)=>add(limb(p,c,{n:7,seed:6}));
  arm([[1.0,4.85,.0,.34],[1.75,4.1,-.05,.25],[1.62,3.45,.6,.2]]);add(limb([[1.62,3.5,.55,.13],[1.55,3.4,.85,.11]],SK),claw([1.52,3.38,.8],[-.1,.1,1],.5,SK,'#2a2320',{n:4,curl:.9}));for(let i=0;i<5;i++)add(aim(mesh(spike(.26,.6,{d:.3}),CO2,{seed:i}),[1.6+(i-2)*.09,3.65,.45],[(i-2)*.25,-1,.0]));
  arm([[-1.0,4.85,.0,.32],[-1.75,4.35,.1,.24],[-1.6,4.75,.95,.18]]);add(limb([[-1.6,4.7,.85,.12],[-1.5,4.95,1.2,.1]],SK),claw([-1.5,4.95,1.15],[.1,1,.45],.78,SK,'#2a2320',{n:4,side:-1,curl:.55}));for(let i=0;i<5;i++)add(aim(mesh(spike(.3,.85,{d:.3}),CO2,{seed:i}),[-1.68+(i-2)*.08,4.5,.6],[(i-2)*.2,-1,.05]));
  arm([[.8,4.1,.1,.22],[1.35,2.95,.35,.17],[.8,2.35,1.15,.13]],'#6a5d70');add(claw([.8,2.35,1.15],[-.4,-.35,1],.52,SK,'#2a2320',{n:4,curl:.7}));
  arm([[-.8,4.1,.1,.22],[-1.45,3.05,.25,.17],[-1.2,2.5,1.0,.13]],'#6a5d70');add(claw([-1.2,2.5,1.0],[-.1,-.8,.7],.6,SK,'#2a2320',{n:4,side:-1,curl:.6}));
  /* ledger in the small right hand */
  add(place(group(place(book(.75,.2,.95,'#7a2a26'),[-.36,0,0],[0,0,-.25]),place(book(.75,.2,.95,'#7a2a26'),[.36,0,0],[0,0,.25])),[.3,2.1,1.55],[.75,.2,0],.8));
  /* scythe: iron staff, wax seal as hub, crescent blade */
  add(bar([1.75,0,1.15],[1.35,6.9,.75],.075,'#5a4030',{n:6}));for(let i=0;i<5;i++)add(mesh(ring(.1,.035,{n:6}),G,{kind:'metal',at:[1.71-i*.075,.6+i*1.35,1.12-i*.075],rot:[1.57,0,0]}));
  const sc=group(mesh(plate([[.2,-.12],[.1,.5],[-.6,.78],[-1.5,.62],[-2.3,.02],[-2.62,-.7],[-2.05,-.12],[-1.4,.2],[-.7,.26],[-.1,.05]],.12,{bevel:.045}),C.steel,{kind:'metal'}),mesh(plate([[.0,.42],[-.6,.66],[-1.4,.54],[-2.0,.12],[-1.4,.42],[-.6,.48]],.15),'#46e08c',{kind:'glow'}));
  sc.add(mesh(loft([{y:-.16,rx:.5,rz:.5},{y:0,rx:.58,rz:.58},{y:.16,rx:.46,rz:.46}],{n:10,jag:.09,seed:4}),WAX,{kind:'metal',rot:[1.57,0,0]}),...[-1,1].flatMap(z=>[mesh(ring(.34,.05,{n:9}),'#e0525a',{kind:'metal',at:[0,0,z*.17]}),mesh(plate([[-.05,-.03],[.05,-.03],[.1,.24],[-.1,.24]],.1),'#ffd0c0',{at:[0,.02,z*.18]}),mesh(gem(.07,1),'#ffd0c0',{at:[0,-.14,z*.2]})]),horn([.4,.1,0],[1,.35,0],.6,.16,C.steel,{kind:'metal'}));for(let i=0;i<3;i++)sc.add(place(mesh(cloth(.16,.9,{nx:2,seed:i}),WAX),[-.2+i*.2,-.42,.05]));
  add(place(sc,[1.36,6.7,.82],[0,Math.PI-.35,.12],.86));
  /* neck, head, crooked hat */
  add(limb([[0,4.9,-.05,.32],[0,5.3,.3,.24],[0,5.55,.65,.25]],SK,{seed:3}));
  const h=skull(SK,'#ffd23a',{eyes:false,long:.1,jaw:.22,teeth:9,seed:6});for(const s of [-1,1]){h.add(place(group(mesh(loft([{y:-.05,rx:.2,rz:.2},{y:.03,rx:.17,rz:.17}],{n:9}),G,{kind:'metal',rot:[1.57,0,0]}),mesh(plate([[-.14,.03],[.12,.06],[.14,-.02],[0,-.08],[-.1,-.05]],.05),'#7dffb4',{kind:'glow',at:[0,0,.06],rot:[0,0,s*.35],scale:[s,1,1]}),mesh(plate([[-.2,.08],[.2,.08],[.2,.2],[-.2,.2]],.08),SK,{at:[0,.0,.07],rot:[0,0,s*.4]})),[s*.215,.02,.58],[0,s*.25,0],1.08));}
  h.add(limb([[-.43,.02,.55,.02],[-.6,-.6,.4,.02],[-.5,-1.2,.2,.02]],G,{kind:'metal',n:3}));
  const hat=group(mesh(loft([{y:0,rx:.98,rz:.88},{y:.07,rx:1.0,rz:.9},{y:.1,rx:.55,rz:.52}],{n:12,jag:.05,seed:3}),CO2,{seed:3}),mesh(loft([{y:.05,rx:.55,rz:.52},{y:.5,rx:.47,rz:.45,x:.06},{y:.95,rx:.5,rz:.48,x:.12},{y:1.3,rx:.42,rz:.42,x:-.06},{y:1.75,rx:.5,rz:.48,x:-.3},{y:1.82,rx:.3,rz:.3,x:-.33}],{n:9,jag:.05,seed:5}),CO,{seed:5}),mesh(ring(.53,.09,{n:10}),WAX,{at:[0,.22,0],rot:[1.57,0,0],scale:[1,1,1.5]}));for(let i=0;i<3;i++)hat.add(place(page(.34,.62,{seed:i,lines:3,curl:.1,seal:i===1?WAX:0}),[-.32+i*.26,.72,.5-Math.abs(i-1)*.08],[-.12,(i-1)*.35,(i-1)*-.18]));hat.add(place(coin(.2),[.42,.3,.38],[0,.7,0]));h.add(place(hat,[0,.42,-.05],[-.16,0,.1],.95));
  add(place(h,[0,5.75,.95],[.2,-.08,.06],1.12));
  /* chains of overdue slips */
  const slips=(pts,n,sd)=>{add(chain(pts,.17,C.iron));for(let i=0;i<n;i++){const u=(i+.5)/n*(pts.length-1),k=Math.floor(u),f=u-k,a=pts[k],b=pts[Math.min(k+1,pts.length-1)];add(place(page(.42,.66,{seed:sd+i,seal:i%2?WAX:0,lines:4,curl:.12}),[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-.05,a[2]+(b[2]-a[2])*f+.06],[0,(r()-.5)*.5,(r()-.5)*.35]));}};
  slips([[-1.45,5.0,1.35],[-1.6,4.0,1.45],[-1.5,3.0,1.45],[-1.62,1.9,1.4],[-1.45,.9,1.45]],7,3);slips([[-1.25,2.0,1.3],[-.4,1.35,1.35],[.5,1.3,1.35],[1.25,1.75,1.1]],5,20);
  for(let i=0;i<26;i++){const a=r()*6.28,q=1+r()*.65;add(place(coin(.13),[Math.cos(a)*q,.05+r()*.05,Math.sin(a)*q*.85+.2],[1.3+r()*.5,r(),0]));}
  add(motes(14,1,1.9,.6,6.4,'#7dffb4',{size:.045}));return {root,az:.3,el:-.07};}
