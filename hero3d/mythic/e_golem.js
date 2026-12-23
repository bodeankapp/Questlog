/* Heartstone of the Wide Door: the golem's stone, reborn as sky stone. The pieces no longer touch: gold and light hold them.
   The door in the chest is a wide gate to a dawn sky, a ring of standing stones hangs behind the shoulders, the cape is the night turning into morning. */
import {THREE,C,rng,geo,loft,plate,box,gem,mesh,group,place,PI,kit,arms,arc,grow,on,outward,hang,hem,cape,strip,lit,light,halo,live,swing,cut,HEART,paintBy,ramp,star,grid} from './g2.js';
import {door} from './m_golem.js';import {fx} from '../fx.js';
const S={rock:'#3b3654',rock2:'#2b2742',pale:'#57507a',under:'#1c1a33',gold:'#f0c25a',lo:'#e0567c',hi:'#ffb98a',tip:'#fff6dc',night:'#1b1c48'};
const G={kind:'metal'},SKY=[[0,'#fff6d6'],[.16,'#ffd08a'],[.36,'#ff8f7c'],[.58,'#b254a6'],[.80,'#48379a'],[1,'#1c1f5c']];
/* a standing stone of black sky rock along +y with a heart of light: broad, broken top */
const mono=(w,h,d,sd)=>{const q=rng(sd),k=()=>(q()-.5)*w*.18;return [mesh(cut([[-w*.36,0],[w*.36,0],[w*.5,h*.30+k()],[w*.46,h*.80],[w*.10+k(),h],[-w*.42,h*.86+k()],[-w*.5,h*.28]],d*.62,d*.62,[0,h*.5],1),sd%2?S.rock:S.pale,{seed:sd,jit:.14,grad:.35}),...[1,-1].map(f=>lit(cut([[0,h*.14],[w*.15,h*.42],[w*.06,h*.74],[0,h*.84],[-w*.14,h*.46]],f*d*.40,0,[0,h*.5]),S.lo,S.tip,{at:[0,0,f*d*.33],fn:(x,y)=>[S.lo,y>h*.5?S.tip:S.hi]}))];};
/* a slab of the armour with a gold rim under it */
export function build(o){const X=kit(o),{put,both}=X,T='torso',M=mesh,q=rng(11);
  put(T,M(arc(grow(.012),{n:9,tw:1,jag:.015,seed:4}),S.under,{jit:.1}));
  const slab=(p,d,c,sd)=>[M(plate(p,d,{bevel:.02}),c,{seed:sd,jit:.13,grad:.28}),M(plate(p.map(a=>[a[0]*1.09,a[1]*1.09]),d*.4,{bevel:.008}),S.gold,{...G,at:[0,0,-d*.32]})],lay=(y,a,off,tip,p,c,sd)=>outward(group(slab(p,.10,c,sd)),y,a,off,tip);
  [1,-1].forEach((d,i)=>{const P=l=>(d>0?l:l.map(p=>[-p[0],p[1]]).reverse());
    put(T,lay(.62,d*1.02,.065,-.18,P([[-.16,-.10],[.06,-.17],[.18,-.06],[.17,.12],[-.02,.17],[-.17,.10]]),S.rock,3+i),lay(.36,d*1.12,.055,.08,P([[-.12,-.08],[.09,-.13],[.15,.05],[.03,.12],[-.13,.08]]),S.rock2,5+i),lay(.13,d*1.05,.055,0,P([[-.12,-.05],[.05,-.11],[.13,.02],[.06,.09],[-.12,.07]]),S.pale,7+i),
      lay(.58,PI-d*.55,.055,-.12,P([[-.16,-.12],[.10,-.17],[.18,.04],[.08,.16],[-.16,.12]]),S.rock,9+i),lay(.26,PI-d*.50,.06,.08,P([[-.13,-.14],[.10,-.10],[.14,.08],[-.02,.15],[-.13,.10]]),S.rock2,11+i),
      /* light runs between the stones */
      lit(strip((a,y,e)=>on(y,a,e),[[d*.72,.50,.3],[d*1.0,.47,1],[d*1.35,.50,1],[d*1.65,.44,.2]],.034,.022),S.lo,S.hi),lit(strip((a,y,e)=>on(y,a,e),[[d*.80,.245,.3],[d*1.1,.235,1],[d*1.45,.25,.2]],.03,.022),S.lo,S.hi));});
  /* high collar of dark stone, gold lip */
  const col=(y,x,z,dp)=>({y,rx:x,rz:z,z:.03,dip:dp});put(T,M(arc([col(1.01,.275,.29,.12),col(.90,.265,.28,.08),col(.78,.40,.33,.03)],{n:10,jag:.015,seed:8}),S.rock2),M(arc([col(1.02,.255,.27,.12),col(1.035,.288,.303,.12),col(.985,.292,.305,.115)],{n:10}),S.gold,G));
  /* the wide gate */
  const y0=-.225,sk=ramp(SKY),D=[0,.415,.365],W=.205,h=.168;
  put(T,place(group(door({w:W,h,y:y0,frame:S.gold,frame2:'#d79b3c',leaf:'#5b4a92',trim:S.gold,open:.42,deep:.10,sky:(r,x,y)=>sk(Math.hypot(x/W*.55,Math.max(0,y-y0-.05)/(h*2.9)))}),
    /* first stars and far hills */
    ...[[-.10,.17,.016],[.09,.20,.020],[.02,.245,.013],[-.13,.07,.012],[.135,.08,.014],[-.045,.225,.010]].map(([x,y,s])=>M(cut(star(4,s,s*.3),.003,0),'#ffffff',{kind:'glow',at:[x,y,-.008]})),M(geo([[-.20,y0,0],[.0,y0,0],[-.12,y0+.075,0],[-.06,y0,0],[.12,y0,0],[.03,y0+.050,0],[.04,y0,0],[.20,y0,0],[.14,y0+.09,0]].flatMap(p=>[p[0],p[1],-.004])),'#6b3f86',{kind:'glow'})),D,[-.03,0,0]));
  /* the heart is the rising sun */
  const ray=[];for(let i=0;i<10;i++){const a=i/10*PI*2,b=a+.20,c=a-.20,R=i%2?.215:.165;ray.push([0,0,0,1],[Math.cos(c)*R,Math.sin(c)*R,0,0],[Math.cos(b)*R,Math.sin(b)*R,0,0]);}
  const he=live([lit(cut(HEART.map(p=>[p[0]*.20,p[1]*.22]),.075,.06),'#d8275f','#ffb08a',{spark:.5}),light(ray,'#ffd890',.26)],[0,.375,.45]);put(T,he.o);X.ticks.push(t=>{const u=(t*.7)%1,b=Math.exp(-u*7)+.6*Math.exp(-Math.pow((u-.24)*10,2));he.i.scale.setScalar(1+.15*b);he.i.position.y=Math.sin(t*1.1)*.012;});
  put(T,halo(.52,'#ff9a72',.22,[0,.42,.49],{sy:1.1}),light([[-.17,.19,.40,.8],[.17,.19,.40,.8],[.36,-.36,.62,0],[-.17,.19,.40,.8],[.36,-.36,.62,0],[-.36,-.36,.62,0]],'#ffb07a',.45));
  /* shoulders: a cap of sky stone; long stones hover over it like a wing */
  arms(X,{sleeve:S.night});both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2.05,a1:d*PI/2+2.05,n:6};
    put(j,M(arc([{y:-.13,rx:.265},{y:-.30,rx:.30,dip:.05},{y:-.295,rx:.23}],{...A,n:5,jag:.02,seed:i+3}),S.rock2,{jit:.14}),M(arc([{y:-.285,rx:.300,dip:.05},{y:-.325,rx:.312,dip:.05},{y:-.33,rx:.27,dip:.05}],{...A,n:5}),S.gold,G),
      M(arc([{y:.23,rx:.06,x:-d*.06},{y:.20,rx:.21,x:-d*.02},{y:.07,rx:.33},{y:-.07,rx:.37,dip:.05},{y:-.13,rx:.345,dip:.06},{y:-.12,rx:.26,dip:.06}],{...A,jag:.035,seed:i+9}),S.rock,{jit:.15,grad:.32}),M(arc([{y:-.075,rx:.375,dip:.055},{y:-.085,rx:.402,dip:.055},{y:-.135,rx:.385,dip:.065},{y:-.14,rx:.33,dip:.065}],A),S.gold,G),
      lit(cut(star(4,.085,.030),.03,0),S.hi,S.tip,{at:[d*.355,.03,.0],rot:[0,d*PI/2,0]}));
    const w=live([[.02,.30,.105,.46,-.12],[.15,.27,.120,.60,-.48],[.29,.17,.105,.50,-.86],[.37,.03,.085,.36,-1.22]].map(([x,y,wd,h,a],k)=>place(group(mono(wd,h,.075,k+i*4+3)),[d*x,y,-.05-.02*k],[-.10,-d*.25,d*a])),[0,0,0]);put(j,w.o);X.ticks.push(t=>{w.i.position.set(d*(.012+.012*Math.sin(t*1.2+i)),.018*Math.sin(t*1.2+i),0);w.i.rotation.z=d*.025*Math.sin(t*.8+i*2);});
    const f='fore'+s,B={a0:d*PI/2-1.7,a1:d*PI/2+1.7,n:5};put(f,M(arc([{y:-.05,rx:.172},{y:-.25,rx:.16},{y:-.44,rx:.132}],{n:7}),S.under),M(arc([{y:.11,rx:.16,dip:-.12},{y:-.05,rx:.232},{y:-.24,rx:.20},{y:-.39,rx:.170},{y:-.39,rx:.14}],{...B,jag:.03,seed:i}),S.rock,{jit:.15}),M(arc([{y:-.37,rx:.168},{y:-.39,rx:.192},{y:-.435,rx:.182},{y:-.44,rx:.13}],{n:7}),S.gold,G),M(arc([{y:-.04,rx:.236},{y:-.08,rx:.236}],B),S.gold,G),lit(plate([[-.022,-.30],[0,-.34],[.022,-.30],[.03,-.16],[0,-.10],[-.03,-.16]],.03),S.lo,S.hi,{at:[d*.205,0,0],rot:[0,PI/2,0]}));});
  /* ring of standing stones behind the shoulders, light between them */
  const N=9,Rr=.80,st=[],ringV=[];for(let i=0;i<N;i++){const a=-.30+i/(N-1)*(PI+.60),l=[.20,.25,.30,.27,.36][Math.min(i,N-1-i)];st.push(...mono(.165,l*1.15,.08,i+20).map(m=>{const g=group(m);g.position.set(Math.cos(a)*Rr,Math.sin(a)*Rr,0);g.rotation.z=a-PI/2;return g;}));}
  for(let i=0;i<28;i++){const A=-.42+i/28*(PI+.84),B=-.42+(i+1)/28*(PI+.84),p=(a,r,b)=>[Math.cos(a)*r,Math.sin(a)*r,0,b],e=Math.sin(sat01((i+.5)/28)*PI);ringV.push(p(A,.79,.75*e),p(A,.42,0),p(B,.42,0),p(A,.79,.75*e),p(B,.42,0),p(B,.79,.75*e));}
  const thin=(r,w)=>grid([r-w,r+w].map(k=>Array.from({length:33},(_,i)=>{const a=-.46+i/32*(PI+.92);return [Math.cos(a)*k,Math.sin(a)*k,.0];})));
  const gate=live([...st,M(geo(thin(.765,.011)),S.gold,{kind:'glow'}),light(ringV,'#ff8c86',.50)],[0,.24,-.20],[-.10,0,0]);put('back',gate.o);X.ticks.push(t=>{gate.i.position.y=.02*Math.sin(t*.9);gate.i.rotation.z=.035*Math.sin(t*.35);});
  put('back',place(group(slab([[-.20,-.05],[-.10,-.16],[.10,-.16],[.20,-.05],[.13,.10],[-.13,.10]],.09,S.rock,31),lit(cut(star(4,.085,.028),.03,0),S.hi,S.tip,{at:[0,-.02,.05]})),[0,.10,-.10],[0,PI,0]));
  /* cape: night above, morning along the hem, with stars and the wide gate */
  both((s,d)=>put(T,M(gem(.055,.8),S.gold,{...G,at:[d*.30,.80,-.23]})));
  const K=cape({len:1.56,w0:.38,w1:.82,nx:9,ny:7,seed:15,torn:.12,sweep:.10}),dawn=ramp([[0,'#14153a'],[.34,'#2a2568'],[.56,'#6a3a8a'],[.76,'#d0608a'],[.90,'#ff9f74'],[1,'#ffe0a0']]),sq=rng(5);
  put('back',swing([0,.20,-.08],{x:.085,z:.03,y:.04,s:.95,p:0},paintBy(K.g,(x,y)=>dawn((.25-y)/1.46),{jit:.10,grad:0,smooth:0}),lit(K.edge(.045,.012),'#ffb070','#fff2c4'),M(K.side(1,.045),S.gold,{jit:.14}),M(K.side(-1,.045),S.gold,{jit:.14}),
    M(strip(K.at,[[.40,.74],[.40,.50],[.30,.39],[.16,.33],[0,.31],[-.16,.33],[-.30,.39],[-.40,.50],[-.40,.74]],.030,.016),S.gold,{jit:.1,grad:0}),M(strip(K.at,[[-.62,.755],[-.3,.735],[0,.75],[.3,.735],[.62,.755]],.024,.016),S.gold,{jit:.1,grad:0}),
    ...[[0,.52,.075]].map(([u,v,s])=>lit(cut(star(8,s,s*.45),.012,0),'#ffc27a','#fffbe6',{at:K.at(u,v,.02),rot:[.25,PI,0]})),...Array.from({length:9},()=>{const s=.013+sq()*.014;return M(cut(star(4,s,s*.3),.002,0),'#fff4dc',{kind:'glow',at:K.at(sq()*1.5-.75,.12+sq()*.52,.018),rot:[.2,PI,0]});})));
  /* belt, hanging stones, loin cloth with the horizon */
  const J='belt';put(J,M(arc([{y:.075,rx:.33,rz:.25},{y:.07,rx:.356,rz:.276},{y:-.075,rx:.372,rz:.289},{y:-.08,rx:.33,rz:.25}],{n:10}),S.gold,G),lit(cut(star(8,.12,.062),.05,.02),'#ffb35c','#fff6d2',{at:[0,0,.315]}));
  const du=ramp([[0,'#1b1c48'],[.55,'#4a3186'],[.85,'#b8528e'],[1,'#ff9f74']]);[[1.25,1.0,.62],[-1.25,1.0,.68],[2.45,1.1,.80],[-2.45,1.1,.76]].forEach(([a,w,l],i)=>put(J,paintBy(hang(a,w,l,{y0:-.02,seed:i+5,off:i%2*.012,torn:.18,slope:(a>0?1:-1)*(Math.abs(a)>2?-.18:.30)}),(x,y)=>du(-y/l*1.1),{grad:0,jit:.12})));
  put(J,swing([0,-.02,.27],{x:-.06,z:.02,one:1,s:1.1,p:1},paintBy(hang(0,.56,.74,{n:4,ny:4,torn:.10,pleat:.008,off:-.008,wide:-.10,dip:.08,y0:-.02,seed:2}),(x,y)=>du(-y/.70),{grad:0,jit:.1}),lit(cut(star(8,.075,.034),.02,0),'#ffc27a','#fffbe6',{at:[0,-.36,hem(-.36).rz+.012],rot:[-.25,0,0]})));
  [.78,-.78,1.55,-1.55,2.3,-2.3].forEach((a,i)=>{const e=hem(-.17,.075),m=group(slab([[-.10,.12],[-.13,-.03],[-.05,-.17],[.02,-.19],[.12,-.05],[.11,.11],[0,.14]].reverse(),.07,i%2?S.rock2:S.rock,i+31),i<4?lit(gem(.028,1.7),S.lo,S.hi,{at:[0,-.02,.04]}):null);m.position.set(Math.sin(a)*e.rx,-.17,Math.cos(a)*e.rz);m.rotation.order='YXZ';m.rotation.set(-.32,a,0);put(J,m);});
  X.fx('back',fx('sunray',{color:'#ffd6a0',color2:'#ff7a8c',n:5,at:[0,.30,-.24],scale:.80,alpha:.55,seed:4}));
  X.fx('back',fx('stardust',{color:'#fff3d0',color2:'#ff7fa0',n:14,at:[.1,-1.0,-.45],size:[1.1,.35,.15],speed:.8,seed:6}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
const sat01=t=>Math.max(0,Math.min(1,t));
