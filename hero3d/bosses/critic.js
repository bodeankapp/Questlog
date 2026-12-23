/* The Inner Critic: a gaunt judge whose own lips are sewn shut, because the second mouth in the chest does the talking. */
import {THREE,C,rng,loft,geo,rock,ring,gem,mesh,group,place,plate,box,tube,spike,aim,limb,horn,glare,motes,ground,cracks,poly} from '../bosskit.js';
import {curve,wrap,edge,beam,hand,GRIP,shard,halves,orient,banner,chain,slabs,sweep,half,V} from './_big2.js';
export const accent='#b9f03a';
export function build({echo}={}){const A=echo?'#e04bff':accent,A2=echo?'#ffc4ff':'#efffa8',ROBE=echo?'#6d5f86':'#6b2531',ROBE2=echo?'#3d3358':'#431b27',ROBE3=echo?'#574a72':'#54303a',SK=echo?'#d6cbd0':'#a59b80',WIG=echo?'#efe6ea':'#cfc4a4',GUM=echo?'#8a3b8f':'#8f2f3a',BR=echo?'#a99ab8':C.brass,INK='#25212f',root=group(),r=rng(6),add=(...m)=>root.add(...m);
  /* robe: open from throat to belly */
  const RB=wrap([{y:.05,rx:1.75,rz:1.45,g:.0},{y:.9,rx:1.36,rz:1.15,g:.0,z:.02},{y:1.75,rx:1.08,rz:.95,g:.04,z:.08},{y:2.3,rx:1.04,rz:.95,g:.42,z:.12},{y:3.0,rx:1.14,rz:1.02,g:.68,z:.18},{y:3.8,rx:1.34,rz:1.05,g:.62,z:.24},{y:4.5,rx:1.42,rz:.95,g:.42,z:.28},{y:5.0,rx:.8,rz:.7,g:.12,z:.36}],{n:20,jag:.025,torn:.0,pleat:.1,seed:3});
  add(mesh(RB.g,ROBE,{seed:3,jit:.12,grad:.4}));
  /* over-robe tails with brass hem */
  for(let i=0;i<9;i++){const a=(i/8-.5)*4.6+Math.PI*0,s=Math.sin(a),c=Math.cos(a);if(Math.abs(a)<.3)continue;add(orient(banner([[0,2.0,0,.6],[0,1.4,.12,.8],[0,.75,.3,1],[0,.1,.55,1.15]],.95,i%2?ROBE2:ROBE3,i+3,.12),[s*1.08,.0,c*.95],[0,1,0],[s,0,c]));}
  /* inside the split: dark hollow, light in the depth, ribs, gums and teeth */
  add(mesh(loft([{y:1.7,rx:.8,rz:.6},{y:3.2,rx:.95,rz:.55},{y:4.7,rx:.8,rz:.5}],{n:8}),'#1d0c13',{at:[0,0,-.05],jit:.1}));
  add(mesh(gem(.42,2.6),A,{kind:'glow',at:[0,3.25,.42]}),mesh(gem(.2,3.6),A2,{kind:'glow',at:[0,3.25,.62]}));
  for(let i=0;i<6;i++)for(const s of [-1,1])add(limb([[s*.9,2.35+i*.42,.5,.07],[s*.62,2.3+i*.42,.8,.06],[s*.2,2.2+i*.42,.62,.02]],SK,{n:4,seed:i}));
  const lip=[...RB.L.slice(2,8).map(p=>[p[0]+.0,p[1],p[2]+.03])],lc=curve([[0,1.62,1.06],...lip.slice(1,5),[0,4.98,1.12]],16),bulge=i=>.10+.07*Math.sin(i/16*Math.PI);
  for(const s of [-1,1]){add(mesh(tube(lc.map((p,i)=>[s*p[0],p[1],p[2]+.05,bulge(i)]),{n:6,jag:.09,seed:4}),GUM,{seed:4,kind:'metal'}));
    for(let i=1;i<16;i++){const p=lc[i],k=Math.sin(i/16*Math.PI),l=(.34+.34*k)*(.75+r()*.5)*(i%4===2?1.35:1);add(aim(mesh(tube([[0,0,0,.10+.03*k],[0,l*.5,.05,.075],[0,l,0,0]],{n:4,jag:.08,seed:i}),i%5===3?'#a88f5c':C.bone,{seed:i,grad:.4}),[s*(p[0]-.03),p[1],p[2]+.10],[-s,(i-8)*-.05+(r()-.5)*.3,.42]));}}
  /* tongue: long, forked, tipped with ink pens */
  const tg=curve([[0,2.7,.5,.24],[.05,2.55,1.2,.27],[.22,2.05,1.75,.22],[.12,1.45,1.75,.17],[-.18,1.0,1.95,.12]],9);add(mesh(tube(tg,{n:7,jag:.04,flat:.6}),echo?'#b0468f':'#b03a3f',{seed:3,kind:'metal'}));for(const s of [-1,1])add(limb([[-.18,1.02,1.95,.09],[-.18+s*.2,.75,2.1,.07],[-.18+s*.26,.55,2.3,.05]],'#b03a3f',{n:5}),horn([-.18+s*.26,.58,2.28],[s*.2,-.4,.7],.42,.075,BR,{kind:'metal',rings:3,curl:[0,-.3,0]}));
  /* shoulder mantle with brass edge */
  const MT=wrap([{y:3.95,rx:1.78,rz:1.28,g:.74,z:.2},{y:4.4,rx:1.6,rz:1.12,g:.6,z:.24},{y:4.85,rx:1.12,rz:.88,g:.45,z:.3},{y:5.2,rx:.62,rz:.6,g:.3,z:.4}],{n:16,jag:.04,torn:.42,seed:9});add(mesh(MT.g,ROBE2,{seed:9,jit:.13}),edge(MT.L,.06,BR,{kind:'metal'}),edge(MT.R,.06,BR,{kind:'metal'}));
  for(let i=1;i<16;i++){const p=MT.hem[i];if(p[2]<-.5)continue;add(mesh(gem(.07,1.7),BR,{kind:'metal',at:[p[0],p[1]-.06,p[2]],seed:i}));}
  /* arms: six, far too long. [shoulder, elbow, wrist, finger direction, palm, pose] */
  const arms=[[[-1.2,4.65,.1],[-2.35,5.35,-.25],[-1.95,6.75,.25],[.1,1,.25],[1,-.1,.5],'grip'],[[1.2,4.65,.1],[2.3,5.2,-.2],[2.05,6.5,.35],[-.1,1,.3],[-1,0,.6],'grip'],
    [[-1.25,4.1,.35],[-2.25,2.95,.7],[-1.45,3.15,2.0],[.28,.12,1],[.2,-1,.1],'point'],[[1.25,4.1,.35],[2.3,3.15,.6],[2.05,2.75,1.75],[.0,-.1,1],[-.3,-1,.2],'claw'],
    [[-1.0,3.0,.3],[-1.95,1.75,.75],[-1.35,2.2,1.35],[.75,.5,-.15],[.2,-.3,-1],'claw'],[[1.0,3.0,.3],[1.9,1.6,.8],[1.32,2.35,1.38],[-.8,.45,-.15],[-.2,-.3,-1],'claw']],H=[];
  arms.forEach(([a,b,c,d,p,ps],i)=>{const s=i%2?1:-1,big=i<2?1.1:1,th=i>3?.8:1,B=b,g1=echo?.18:0,m=(q,w,f)=>q.map((x,k)=>x+(w[k]-x)*f);
    add(limb([[...a,.26*th],[...m(a,b,.92-g1),.15*th]],SK,{n:6,seed:i+2,muscle:.2}),mesh(rock(.23*th,i+3,.2),i<4?BR:SK,{at:B,kind:i<4?'metal':'matte',seed:i}),aim(mesh(spike(.2,.55,{n:4}),SK),m(a,b,1.02),[b[0]-a[0],b[1]-a[1]-.4,-.6]),limb([[...m(b,c,.05+g1),.16*th],[...m(b,c,.4),.15*th],[...c,.10*th]],SK,{n:6,seed:i+5}));
    if(echo)add(cracks([[m(a,b,.7),b,m(b,c,.25)]],A,.07));
    /* torn sleeve bell */
    const sl=m(a,b,.55),sm=group(mesh(loft([{y:-.62,rx:.50*th,rz:.48*th},{y:-.2,rx:.38*th,rz:.38*th},{y:.45,rx:.27*th,rz:.27*th}],{n:9,jag:.10,cap:false,seed:i}),i%4<2?ROBE:ROBE3,{seed:i,jit:.14}));if(!echo||i<4)add(orient(sm,sl,[a[0]-b[0],a[1]-b[1],a[2]-b[2]]));
    const h=hand(c,d,p,.44*big*(i>3?.85:1),SK,ps==='point'?A:INK,{pose:ps,side:i===2?-1:s,seed:i+4,long:1.35,thick:.85,nl:.55,dark:'#7f745d'});H.push(h);add(h);});
  /* gavel: a war hammer of a judge */
  const gv=group(mesh(tube([[0,-1.0,0,.07],[0,.4,0,.085],[0,1.9,0,.07]],{n:6}),C.wood),mesh(tube([[0,-1.15,0,.12],[0,-.95,0,.12]],{n:6}),BR,{kind:'metal'}),place(group(mesh(loft([{y:-.72,rx:.40,rz:.40},{y:-.55,rx:.44,rz:.44},{y:-.48,rx:.33,rz:.33},{y:.48,rx:.33,rz:.33},{y:.55,rx:.44,rz:.44},{y:.72,rx:.40,rz:.40}],{n:8,jag:.03}),echo?'#6b5f78':'#5f3a24',{seed:3,jit:.14}),...[-.3,.3].map(y=>mesh(loft([{y:y-.07,rx:.38,rz:.38},{y:y+.07,rx:.38,rz:.38}],{n:8}),BR,{kind:'metal'})),...[0,1,2,3,4,5].map(i=>aim(mesh(spike(.16,.32,{n:4}),BR,{kind:'metal'}),[Math.cos(i*1.05)*.2,-.7,Math.sin(i*1.05)*.2],[0,-1,0]))),[0,1.75,0],[0,0,1.57]));
  place(gv,[GRIP[0],GRIP[1]*.48,GRIP[2]*.48],[-.25,0,1.75]);H[0].add(orient(gv,[0,.49,.18],[1,.1,.25],[0,1,0]));if(true){const w=gv;H[0].remove(w);add(orient(w,[-1.88,7.2,.42],[-.12,1,.1],[.5,0,1]));}
  /* quill blade: feather above, steel nib like a sword below */
  const q=group(mesh(tube([[0,-1.0,0,.07],[0,.6,0,.06],[.12,2.9,0,.015]],{n:5}),C.ivory),mesh(plate([[0,-3.0],[.20,-1.9],[.26,-1.25],[.1,-.85],[-.1,-.85],[-.26,-1.25],[-.20,-1.9]],.09,{bevel:.03}),C.steel,{kind:'metal'}),mesh(tube([[0,-2.75,.06,.012],[0,-1.3,.06,.035]],{n:4}),A,{kind:'glow'}));
  for(let i=0;i<13;i++)for(const s of [-1,1]){const u=i/12;q.add(aim(mesh(spike(.26,.62*(1-u*.55)*(i%4===3?.65:1),{d:.15}),(i+(s>0))%3?INK:'#4a4560',{seed:i}),[.12*u*u,.55+u*2.15,0],[s*.75,.8,0]));}
  add(orient(q,[1.95,6.95,.55],[-.10,1,-.12],[.1,0,1]));
  /* head */
  const h=group();const face=halves([[-.12,[[0,.30],[.12,.26],[.17,.1],[.12,-.1],[0,-.15]]],[.05,[[0,.44],[.15,.37],[.24,.12],[.2,-.2],[0,-.25]]],[.30,[[0,.40],[.15,.33],[.27,.10],[.26,-.25],[0,-.35]]],[.52,[[0,.46],[.2,.38],[.40,.18],[.33,-.28],[0,-.42]]],[.68,[[0,.42],[.18,.27],[.38,.16],[.36,-.3],[0,-.45]]],[.84,[[0,.52],[.23,.46],[.41,.2],[.37,-.3],[0,-.46]]],[1.15,[[0,.42],[.2,.36],[.35,.12],[.32,-.25],[0,-.4]]],[1.35,[[0,.2],[.12,.17],[.2,.05],[.15,-.15],[0,-.2]]]],{jag:.02}),GP=echo?.13:0;
  if(echo){for(const s of [-1,1])h.add(mesh(half(face,s,GP),SK,{seed:5,jit:.1,grad:.3}));h.add(mesh(rock(.46,3,.08),A,{kind:'glow',at:[0,.66,-.12],scale:[.8,1.5,.8]}));for(let i=0;i<7;i++)h.add(horn([(i%2?-1:1)*.16,.0+i*.2,.34],[i%2?1:-1,.1,.3],.2,.035,C.bone,{rings:3,n:4}));}else h.add(mesh(face,SK,{seed:5,jit:.1,grad:.3}));
  if(!echo)h.add(mesh(halves([[.36,[[0,.72],[.09,.46],[.07,.36],[0,.36]]],[.42,[[0,.74],[.08,.5],[.07,.36],[0,.36]]],[.78,[[0,.50],[.05,.44],[.05,.36],[0,.36]]]]),SK,{seed:8,jit:.06}));
  for(const s of [-1,1]){h.add(glare([s*(.2+GP),.665,.41],.33,s,A,{rot:[0,s*.42,0],tilt:.42}));h.add(aim(mesh(spike(.17,.52,{d:.7}),echo?SK:'#6f654f'),[s*(.03+GP),.77,.52],[s*1,.42,-.35]));h.add(mesh(geo([s*.16,.42,.42,s*.36,.5,.24,s*.20,.12,.36]),'#4e4436',{jit:.05}));}
  /* sewn lips */
  if(!echo)h.add(mesh(tube([[-.19,.14,.37,.02],[-.08,.19,.44,.03],[0,.17,.46,.03],[.08,.19,.44,.03],[.19,.13,.37,.02]],{n:4}),'#3a1519'));for(let i=0;i<6;i++){const u=i/5-.5;h.add(beam([u*.34,.27,.44-Math.abs(u)*.16],[u*.34+.02,.06,.46-Math.abs(u)*.18],.022,.03,'#1a1418'));}
  /* judge's wig: rolls */
  const roll=(p,d,w,l,sd)=>orient(mesh(loft([{y:-l/2,rx:w*.55,rz:w*.55},{y:-l*.32,rx:w,rz:w},{y:l*.32,rx:w,rz:w},{y:l/2,rx:w*.55,rz:w*.55}],{n:7,jag:.05,seed:sd}),sd%4?WIG:(echo?'#b8a7bd':'#a5987a'),{seed:sd,jit:.08,grad:.35}),p,d);
  for(const s of [-1,1]){for(let i=0;i<8;i++){const y=1.12-i*.255,x=.50+Math.sin(i*.42)*.13+(i>5?.05:0);if(echo&&s>0&&i>4)continue;h.add(roll([s*x,y,.16+i*.02],[.35*s,0,1],.165,.5,i+1),roll([s*(x+.05),y-.1,-.28],[.2*s,0,1],.18,.45,i+4));}for(let i=0;i<3;i++)h.add(roll([s*(.17+i*.14),1.43-i*.13,.08],[s*.12,-.1,1],.17,.85,i+9));}
  h.add(mesh(rock(.52,4,.1),echo?'#8f82a0':'#8c8068',{at:[0,.9,-.22],scale:[1,1.05,.9]}));
  /* crown of black quills behind the head, echo: antlers and a broken ring */
  for(let i=0;i<11;i++){const a=(i/10-.5)*2.3,l=1.05+Math.cos(a*2)*.25+(i%2)*.22,g=group(mesh(tube([[0,-.2,0,.035],[0,l,0,.01]],{n:4}),C.bone),mesh(spike(.30,l*.85,{d:.15}),i%2?INK:'#4a4258',{at:[0,l*.22,0],seed:i}));h.add(orient(g,[Math.sin(a)*.36,1.15+Math.cos(a)*.15,-.35],[Math.sin(a),Math.cos(a),-.12]));}
  for(const s of [-1,1])h.add(horn([s*.3,1.25,.2],[s*.7,.75,.05],echo?1.9:1.15,.13,echo?'#efe0ea':'#3a3038',{curl:[-s*.32,.45,.1],rings:6}));
  if(echo){for(const s of [-1,1])h.add(horn([s*.36,1.05,.1],[s,.25,.1],1.0,.10,'#efe0ea',{curl:[0,.7,.1]}));for(const s of [-1,1])h.add(cracks([[[s*.16,1.0,.46],[s*.3,1.1,.42],[s*.36,1.25,.3]],[[s*.3,.5,.36],[s*.42,.4,.22]]],A,.04));}
  add(place(h,[0,5.15,.85],[.16,-.02,.09],1.28));
  /* white ruff and bands of a judge */
  for(let i=0;i<13;i++){const a=(i/12-.5)*3.6;add(orient(mesh(loft([{y:0,rx:.07,rz:.1},{y:.34,rx:.17,rz:.16},{y:.42,rx:.15,rz:.12}],{n:5,jag:.08,seed:i}),WIG,{seed:i}),[Math.sin(a)*.42,5.08,.55+Math.cos(a)*.36],[Math.sin(a),-.12,Math.cos(a)*.9]));}
  /* brass hem, stole with struck-out marks, ink running down */
  for(let i=1;i<20;i++){const p=RB.rows[0][i],q=RB.rows[0][i+1]||p;add(edge([[p[0]*1.02,.2,p[2]*1.02],[q[0]*1.02,.2,q[2]*1.02]],.05,BR,{kind:'metal'}));}
  for(const s of [-1,1]){add(orient(banner([[0,0,0,1],[0,-.6,.10,1],[0,-1.2,.24,1.05],[0,-1.55,.36,1.1]],.42,WIG,s+4,.22),[s*.46,1.95,1.04],[0,1,0],[s*.35,0,1]));for(let k=0;k<4;k++)add(beam([s*.36,1.62-k*.3,1.22+k*.09],[s*.62,1.66-k*.3,1.13+k*.09],.045,.03,k===2?A:INK,{kind:k===2?'glow':'matte'}));}
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.7,l=.5+r()*.8;add(aim(mesh(tube([[0,0,0,.05],[0,l*.7,0,.035],[0,l*.9,0,.06],[0,l,0,0]],{n:4}),INK,{kind:'metal'}),[Math.sin(a)*1.2,1.75,.12+Math.cos(a)*1.08],[Math.sin(a)*.45,-1,Math.cos(a)*.35]));}
  /* halo of mirror pieces, each with an eye that watches */
  const N=echo?13:9;for(let i=0;i<N;i++){const a=(i/(N-1)-.5)*(echo?4.6:3.5),R=2.28+(i%2)*.24,e=i%3===1;const sh=shard(.62+(i%3)*.16,.95+(i%2)*.4,i*7+3,{eye:e?A:null,line:e?null:A,...(echo?{color:'#9a86b8',light:'#f1dcff',dark:'#4b3566'}:{})});add(orient(sh,[Math.sin(a)*R*.95,6.45+Math.cos(a)*R*1.05,-1.0],[Math.sin(a),Math.cos(a),0],[-Math.sin(a)*.25,-.15,1]));}
  /* verdicts: tablets and torn pages round its hem */
  add(ground(1.95,echo?'#544d62':'#4b4149',{z:.9}));for(let i=0;i<22;i++){const a=(r()-.5)*4.2,R=1.45+r()*.42;add(orient(mesh(plate([[-.2,-.27],[.18,-.25],[.21,.2],[.05,.28],[-.2,.24]],.02),i%3?C.linen:'#a8977a',{seed:i,jit:.1}),[Math.sin(a)*R,.05+r()*.12,Math.cos(a)*R*.9],[r()-.5,.12+r()*.3,r()-.5],[r()*.3,1,r()*.4]));}
  for(const [x,z,ry,s,y] of [[-1.25,1.25,.4,1,.42],[1.45,.95,-.5,.8,.34]]){const t=group(mesh(plate([[-.36,-.5],[.36,-.5],[.37,.25],[.2,.52],[.02,.38],[-.2,.55],[-.38,.3]],.16,{bevel:.03}),'#7c7682',{jit:.14}));for(let k=0;k<4;k++)t.add(beam([-.22,.18-k*.17,.1],[.1+(k%2)*.13,.2-k*.17,.1],.035,.02,k===1?A:'#2c2833',{kind:k===1?'glow':'matte'}));add(place(t,[x,y,z],[-.25,ry,.12*Math.sign(x)],s));}
  add(motes(20,1.4,2.5,.8,8,A,{size:.05}));
  return {root,az:.26,el:-.10,accent:A,exposure:1.25};}
