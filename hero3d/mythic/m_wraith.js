/* Good Enough, the Blade: a porcelain blade that was broken, mended with gold and never finished. The point is only drawn: a golden line where it could have gone on */
import {THREE,C,geo,loft,gem,mesh,group,place,tint,float,shell,shatter,tile,bar,shine,line,haze,grip,pipe,wield,fx} from './_forge.js';
const WHITE='#f3f1ea',CEL='#a9cfc2',INK='#1f4a5c',GOLD='#f2b53a',LIT='#ffd566';
export function build(o){const S=[],L=[],M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.10,...k});
  /* the whole idea of the blade; the porcelain stops where the work stopped */
  const back=[[-.10,.36],[-.155,.62],[-.15,.95],[-.115,1.25]],edge=[[.10,.36],[.165,.60],[.225,.90],[.245,1.18],[.21,1.46],[.15,1.60]],rag=[[.06,1.50],[.015,1.56],[-.03,1.38],[-.075,1.41]];
  const out=[...edge,...rag,...back.slice().reverse()],seeds=[[-.03,.44],[.09,.56],[-.08,.70],[.05,.78],[.16,.86],[-.07,.98],[.07,1.04],[.19,1.14],[-.04,1.24],[.09,1.31],[.17,1.44]],T=shatter(out,seeds,.026);
  T.forEach((p,i)=>{const ink=i===3,cel=i===5||i===0||i===7,[r,f]=tile(p,.052);S.push(M(r,ink?'#2f6878':cel?'#cfe5dc':'#fffdf6',{seed:i,grad:.05}),M(f,ink?INK:cel?CEL:WHITE,{seed:i+20,grad:.08}));});
  /* gold in every seam: a glowing sheet inside, a little smaller than the porcelain */
  S.push(shine(tile({pts:out.map(([x,y])=>[x*.965+.002,y<.4?y:y-.008]),c:[.04,.95]},.034,{rim:.6,inset:.8})[1],LIT),shine(tile({pts:out.map(([x,y])=>[x*.965+.002,y<.4?y:y-.008]),c:[.04,.95]},.034,{rim:.6,inset:.8})[0],LIT));
  /* a brush drawing on the mended piece: a single wave */
  S.push(mesh(line([[-.035,.73,.2],[.01,.79],[.065,.775],[.06,.735],[.03,.745,.2]],.008,.062),'#e9f6f0',{jit:.03,grad:0}));
  /* the rest is a line of gold, and two pieces that found their place without being fixed */
  S.push(M(bar([[-.112,1.27],[-.075,1.50],[-.005,1.72],[.09,1.93],[.115,1.82],[.142,1.62]],[.012,.011,.010,.008,.009,.012],[.014,.013,.012,.010,.011,.014]),GOLD),M(bar([[-.045,1.60],[.06,1.66],[.135,1.66]],.006,.008),GOLD),M(bar([[.012,1.76],[.075,1.70],[.06,1.66]],.005,.007),GOLD));
  const loose=(p,at,b,i)=>{const [r,f]=tile({pts:p,c:p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0])},.034);return [place(M(r,GOLD,{seed:i}),at),place(M(f,i?CEL:WHITE,{seed:i}),at)];};
  L.push(float([.035,1.60,0],{bob:[.2,.014,0]},...loose([[-.07,-.05],[.03,-.055],[.075,.01],[.0,.045]],[0,0,0],0,0),...loose([[-.03,-.04],[.04,-.01],[.035,.05],[-.01,.045]],[.030,.16,0],0,1)));
  L.push(float([-.27,1.36,0],{bob:[.5,.03,.35]},...loose([[-.05,-.05],[.045,-.03],[.03,.055],[-.035,.04]],[0,0,0],0,1),...loose([[-.03,-.03],[.03,-.02],[.0,.045]],[.02,.18,.03],0,0)));
  /* hand guard: half of a tea bowl, its rim mended too */
  const bite=[0,.03,-.02,.05,.01,-.05,-.03,.04,.0,-.03];S.push(M(shell([[.075,.13],[.185,.17],[.265,.27],[.295,.38]],{n:10,thick:.028,bite:i=>bite[i]}),WHITE,{jit:.12}),M(shell([[.150,.147],[.202,.178]],{n:10,thick:.0}),INK),M(shell([[.274,.268],[.292,.318]],{n:10,thick:.0}),CEL));
  S.push(M(pipe(Array.from({length:11},(_,i)=>{const a=i/10*6.2832;return [Math.cos(a)*.282,.385+bite[i%10],Math.sin(a)*.282,.017];}),{n:4}),GOLD));
  [[.35,.0],[1.75,.01],[2.7,-.02],[4.3,.0],[5.5,.01]].forEach(([a,d],i)=>{const P=(r,y,b)=>[Math.cos(a+b)*r,y,Math.sin(a+b)*r];S.push(mesh(pipe([[...P(.30,.36,0),.012],[...P(.285,.30,.14),.011],[...P(.245,.23,-.02+d),.010],[...P(.16,.158,.10),.004]],{n:4}),LIT,{kind:'glow'}));});
  S.push(M(loft([{y:.10,rx:.075,rz:.075},{y:.14,rx:.10,rz:.10},{y:.17,rx:.075,rz:.075}],{n:6}),GOLD),haze(.21,LIT,.30,{at:[0,.42,0]}));
  S.push(...grip(-.29,.11,.056,{wrap:INK,trim:GOLD},{turns:6}),M(loft([{y:-.44,rx:.02,rz:.02},{y:-.40,rx:.066,rz:.066},{y:-.34,rx:.072,rz:.072},{y:-.29,rx:.04,rz:.04}],{n:7}),WHITE),M(loft([{y:-.375,rx:.075,rz:.075},{y:-.355,rx:.077,rz:.077}],{n:7}),GOLD));
  /* tassel */
  const t=group(M(gem(.030,1.3),GOLD,{at:[0,-.04,0]}),mesh(loft([{y:-.34,rx:.050,rz:.050},{y:-.24,rx:.040,rz:.040},{y:-.075,rx:.022,rz:.022}],{n:6,jag:.08}),'#2f7f80',{jit:.22}));const ts=float([0,-.44,0],{},t);L.push(ts);
  const f=fx('petal',{color:'#ffffff',color2:'#bfe0d4',n:7,at:[0,1.2,0],size:[.4,.8,.2],scale:.55,speed:.8,seed:2}),g=fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:13,at:[0,1.05,0],size:[.42,1.2,.16],scale:.85,speed:.7,seed:4});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:{at:[-.72,1.62,.52],el:[-1.0,1.3,-.7],dir:[-.27,.96,-.04],face:[-.10,0,1]},ticks:[f.tick,g.tick,t=>{ts.children[0].rotation.set(Math.sin(t*1.3)*.12,0,-.26+Math.sin(t*1.05)*.10);}]});}
