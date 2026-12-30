/* Heartstone of the Open Door: a golem's stone made into armour. He carries the gate itself on his back: a stone arch full of morning light, its two doors thrown wide open like wings. In the chest a door stands open; a crystal heart beats in the warm light behind it.
   Effect: motes of door light drift out over the threshold. Cool stone and sea-green crystal around one warm place. */
import {THREE,C,rng,geo,loft,plate,box,gem,mesh,group,place,PI,kit,arms,arc,grow,on,outward,hang,hem,cape,strip,cluster,crystal,lit,light,halo,live,swing,cut,HEART,paintBy,ramp,blend,grid,pipe} from './g2.js';
import {fx} from '../fx.js';import {plate as whole} from '../kit.js';
const S={stone:'#7f8a96',stone2:'#667280',pale:'#a3abb0',dark:'#39424e',under:'#24343c',cloth:'#1f5a5e',clothD:'#123c42',gold:'#dba545',lo:'#0f7f80',hi:'#4fe0cc',tip:'#e2fff2',warm:'#ffb648'};
const G={kind:'metal'};
/* the door itself, facing +z, threshold at y -.23. w = half width of the opening */
export function door({w=.105,h=.17,y=-.235,frame=S.pale,frame2=S.stone,leaf='#8a5128',trim=S.gold,sky,open=.95,seed=3,deep=.13}={}){
  const O=[[w,y],[w,y+h],[w,y+h*2]],top=[[w*.86,y+h*2+.075],[w*.48,y+h*2+.150]],k=[0,y+h*2+.195],R=[...O,...top],L=R.map(p=>[-p[0],p[1]]).reverse(),line=[...R,k,...L],s=[],q=rng(seed);
  /* what lies behind: bright low in the middle */
  const back=line.map(p=>[p[0]*1.02,p[1]*1.02]),v=[],c=[0,y+h*.95];for(let i=0;i<back.length;i++){const a=back[i],b=back[(i+1)%back.length],A=[(a[0]+c[0])/2,(a[1]+c[1])/2],B=[(b[0]+c[0])/2,(b[1]+c[1])/2];[[c,A,B],[A,a,b],[A,b,B]].forEach(t=>t.forEach(p=>v.push(p[0],p[1],-.015)));}
  const sk=sky||ramp([[0,'#fffbe0'],[.35,'#ffdf86'],[.7,'#ff9f35'],[1,'#c9541a']]);
  s.push(paintBy(geo(v),(x,Y)=>sk(Math.hypot(x/w*.75,(Y-c[1])/(h*1.7)),x,Y),{kind:'glow',smooth:1,keep:0}));
  /* frame: big voussoirs, a keystone with a crystal */
  const stone=(a,b,o,i)=>{const n=(p,e)=>{const l=Math.hypot(p[0],Math.max(0,p[1]-y-h*1.7))||1;return p[1]>y+h*2+.01?[p[0]+p[0]/l*e*1.05,p[1]+(p[1]-y-h*1.7)/l*e*1.05]:[p[0]+Math.sign(p[0])*e,p[1]];},g=.006,m=(p,r)=>[p[0]+(r[0]-p[0])*g/.1,p[1]+(r[1]-p[1])*g/.1],A=m(a,b),B=m(b,a),wd=.075+o,pts=[A,B,n(B,wd),n(A,wd)];const f=pts.reduce((t,p,i)=>{const r=pts[(i+1)%4];return t+p[0]*r[1]-r[0]*p[1];},0)>0?pts:pts.reverse();s.push(mesh(plate(f,deep+q()*.02,{bevel:.014}),i%2?frame:frame2,{seed:seed+i,jit:.12,grad:.15,at:[0,0,.015]}));};
  for(let i=0;i<4;i++){stone(R[i],R[i+1],(i%2)*.014,i);stone([-R[i+1][0],R[i+1][1]],[-R[i][0],R[i][1]],(i%2)*.014,i+1);}
  s.push(mesh(plate([[-.052,.165+y+h*2],[.052,.165+y+h*2],[.092,.305+y+h*2],[0,.345+y+h*2],[-.092,.305+y+h*2]],deep+.05,{bevel:.018}),frame,{at:[0,0,.025]}));
  /* threshold: two worn steps */
  s.push(mesh(box(w*2+.20,.055,.20),frame,{at:[0,y-.025,.03]}),mesh(box(w*2+.30,.055,.25),frame2,{at:[0,y-.078,.02]}));
  /* two leaves, thrown wide open */
  const lf=[[0,y+.012],[w*.98,y+.012],[w*.98,y+h*2+.185],[w*.5,y+h*2+.135],[w*.12,y+h*2+.065],[0,y+h*2]];
  [1,-1].forEach(d=>{const g=group(mesh(plate(lf,.026),leaf,{jit:.16}),...[.10,.60,1.10,1.60].map((t,i)=>mesh(box(w*.98,.028,.040),trim,{...G,at:[w*.49,y+.03+h*t,0]})),mesh(gem(.022,1),trim,{...G,at:[w*.80,y+h*.9,.0],scale:[1,1,1.6]}));s.push(place(group(place(g,[-w*.98,0,0])),[d*(w+.012),0,.09],[0,-d*open,0],[-d,1,1]));});
  return s;}
/* the gate behind him: a pointed arch of great stones with light in it, two heavy doors thrown open. frame(put, ticks) hangs it on the back */
export function archway(X){const M=mesh,W=.66,Y0=-1.02,Y1=.62,K=[],n=9,A=i=>{const a=i/n*PI;return [Math.cos(a)*W,Y1+Math.sin(a)*.56*(1+.12*Math.sin(a))];},q=rng(5);
  /* the arch: standing blocks, then a ring of wedges and a keystone with crystal */
  [1,-1].forEach(d=>[[Y0,.40],[Y0+.42,.38],[Y0+.82,.40],[Y0+1.24,.38]].forEach(([y,h],i)=>K.push(M(whole([[-.10,0],[.10,0],[.115,h*.5],[.10,h],[-.10,h],[-.115,h*.5]],.24+.03*(i%2),{bevel:.025}),[S.stone,S.pale,S.stone2][(i+(d>0))%3],{seed:i+d,jit:.13,grad:.25,at:[d*(W+.05),y,0]}))));
  for(let i=0;i<n;i++){const a=A(i),b=A(i+1),e=.23+.05*(i%2),o=(p)=>{const l=Math.hypot(p[0],p[1]-Y1)||1;return [p[0]+p[0]/l*e,p[1]+(p[1]-Y1)/l*e];},m=(p,r,t=.05)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t],P=[m(a,b),o(m(a,b)),o(m(b,a)),m(b,a)];K.push(M(whole(P,.25+q()*.05,{bevel:.022}),i===4?S.pale:i%2?S.stone:S.stone2,{seed:i+20,jit:.13,grad:.2}));}
  K.push(M(whole([[-.10,.0],[.10,.0],[.16,.30],[0,.42],[-.16,.30]],.36,{bevel:.03}),S.pale,{jit:.1,at:[0,Y1+.55,.02]}),lit(gem(.085,1.5),S.lo,S.tip,{at:[0,Y1+.74,.21],scale:[1,1,.6]}),M(new THREE.TorusGeometry(W-.015,.022,4,18,PI),S.gold,{...G,at:[0,Y1,.14],scale:[1,.93,1]}));
  /* crystal has grown over the top */
  K.push(...cluster([[.44,Y1+.62,0,.080,.46,-.1,-.62],[-.44,Y1+.62,0,.080,.46,-.1,.62],[.70,Y1+.36,0,.065,.36,-.1,-1.0],[-.70,Y1+.36,0,.065,.36,-.1,1.0],[.27,Y1+.78,-.04,.062,.36,-.1,-.32],[-.27,Y1+.78,-.04,.062,.36,-.1,.32]],S.lo,S.hi,S.tip,40));
  /* the morning behind it */
  const v=[],sky=ramp([[0,'#fff3c0'],[.30,'#ffcf70'],[.62,'#f58a34'],[1,'#8a3a1c']]),R=[[W,Y0],[W,-.2],...Array.from({length:n+1},(_,i)=>A(i)),[-W,-.2],[-W,Y0]],c=[0,.62];R.forEach((a,i)=>{const b=R[(i+1)%R.length],m=(p,t)=>[c[0]+(p[0]-c[0])*t,c[1]+(p[1]-c[1])*t],r=[.3,.65,1];v.push(...c,-.03,...m(a,.3),-.03,...m(b,.3),-.03);[0,1].forEach(k=>v.push(...m(a,r[k]),-.03,...m(a,r[k+1]),-.03,...m(b,r[k+1]),-.03,...m(a,r[k]),-.03,...m(b,r[k+1]),-.03,...m(b,r[k]),-.03));});
  K.push(paintBy(geo(v),(x,y)=>sky(Math.min(1,Math.hypot(x*1.1,(y-.62)*.72)/1.05)),{kind:'glow',jit:.07,grad:0}),...Array.from({length:9},(_,i)=>{const a=(i-4)*.36;return M(cut([[-.022,0],[.022,0],[.004,.30],[-.004,.30]],.004,0),'#fff6d0',{kind:'glow',at:[Math.sin(a)*.42,.62+Math.cos(a)*.42,.0],rot:[0,0,-a]});}));
  /* and the land that waits on the other side, for whoever walks behind him */
  const land=(L,z,c)=>{const w=[];for(let i=0;i<L.length-1;i++){const [x,y]=L[i],[X1,Y2]=L[i+1];w.push(x,Y0+.01,z,X1,Y0+.01,z,X1,Y2,z,x,Y0+.01,z,X1,Y2,z,x,y,z);}K.push(M(geo(w),c,{kind:'glow',jit:.10,grad:0}));};
  K.push(M(new THREE.CircleGeometry(.24,14),'#fffbe0',{kind:'glow',at:[.06,.30,-.045],rot:[0,PI,0],jit:.03,grad:0}));land([[-.65,-.05],[-.42,.16],[-.20,-.02],[.05,.12],[.30,-.06],[.50,.10],[.65,.0]],-.055,'#e08a4a');land([[-.65,-.28],[-.35,-.16],[0,-.34],[.32,-.18],[.65,-.32]],-.065,'#4f9a72');land([[-.65,-.62],[-.2,-.50],[.25,-.66],[.65,-.54]],-.075,'#1f6a62');
  {const w=[];[[-.05,Y0+.01,.16],[.02,-.74,.09],[-.06,-.52,.05],[.02,-.36,.02]].reduce((A,B)=>{w.push(A[0]-A[2],A[1],-.085,A[0]+A[2],A[1],-.085,B[0]+B[2],B[1],-.085,A[0]-A[2],A[1],-.085,B[0]+B[2],B[1],-.085,B[0]-B[2],B[1],-.085);return B;});K.push(M(geo(w),'#ffe0a0',{kind:'glow',jit:.05,grad:0}));}
  const g=live(K,[0,.02,-.34],[-.05,0,0]);g.o.userData.rigid=true;X.put('back',g.o);
  /* the doors: they swing a little in the draught */
  [1,-1].forEach(d=>{const L=.60,T=Y1+.50,D=[],pt=[[0,Y0+.02],[L,Y0+.02],[L,Y1+.06],[L*.80,Y1+.30],[L*.42,Y1+.50],[0,T+.10]];D.push(M(whole(pt,.075,{bevel:.012}),'#9a5f30',{jit:.18,grad:.3}),...[.20,.40].map(x=>M(whole([[x-.008,Y0+.05],[x+.008,Y0+.05],[x+.008,Y1+.30],[x-.008,Y1+.30]],.086),'#5e3618',{jit:.1})),...[Y0+.22,-.18,Y1-.02].map(y=>M(whole([[-.02,y-.055],[L-.10,y-.04],[L-.02,y],[L-.10,y+.04],[-.02,y+.055]],.105,{bevel:.012}),S.gold,G)),...[Y0+.22,-.18,Y1-.02].flatMap(y=>[.12,.32].map(x=>M(gem(.026,.8),'#ffe0a0',{...G,at:[x,y,.058]}))),
      M(new THREE.TorusGeometry(.085,.018,4,10),S.gold,{...G,at:[L-.17,-.42,.065]}),M(pipe([[0,Y0+.02,.0,.024],[L,Y0+.02,0,.024],[L,Y1+.06,0,.024],[L*.80,Y1+.30,0,.024],[L*.42,Y1+.50,0,.024],[0,T+.10,0,.024]],{n:4}),S.gold,G),...cluster([[L*.75,Y1+.30,0,.045,.26,0,-.5],[L*.5,Y1+.44,0,.035,.18,0,-.2],[L-.02,Y0+.06,.04,.045,.24,.2,-1.0]],S.lo,S.hi,S.tip,51));
    const w=live([place(group(D),null,null,[d,1,1])],[d*(W+.10),.02,-.32],[-.05,-d*.40,0]);w.o.userData.rigid=true;X.put('back',w.o);X.ticks.push(t=>{w.i.rotation.y=d*(.05+.07*Math.sin(t*.9+d*.4));});});}
export function build(o){const X=kit(o),{put,both}=X,T='torso',M=mesh,q=rng(7);
  put(T,M(arc(grow(.012),{n:9,tw:1,jag:.02,seed:4}),S.under,{jit:.12}));
  /* chest: heavy fitted blocks with dark joints between them */
  const block=(y,a,w,h,d,c,off=.02,tip=0,cor=.22,s=1)=>{const k=()=>1-q()*.10,x=w/2,z=h/2,e=Math.min(w,h)*cor,p=[[-x+e,-z],[x-e,-z],[x*k(),-z+e],[x*k(),z-e],[x-e,z],[-x+e,z],[-x*k(),z-e],[-x*k(),-z+e]];return outward(M(plate(p,d,{bevel:.022}),c,{seed:s*7+3,jit:.12,grad:.26}),y,a,off,tip);};
  [1,-1].forEach((d,i)=>{put(T,block(.625,d*.80,.34,.30,.13,S.stone,.055,-.20,.26,1+i),block(.60,d*1.36,.30,.30,.11,S.stone2,.03,-.10,.24,3+i),block(.375,d*.90,.25,.19,.11,S.stone2,.055,.10,.22,5+i),block(.345,d*1.42,.27,.20,.10,S.stone,.03,.05,.2,7+i),
      block(.175,d*.86,.18,.17,.09,S.stone,.055,.05,.2,9+i),block(.155,d*1.25,.22,.18,.09,S.stone2,.04,.0,.2,11+i),block(.02,d*.98,.22,.13,.08,S.dark,.045,.0,.2,13+i),
      /* back */
      block(.62,PI-d*.52,.36,.30,.12,S.stone2,.05,-.12,.24,15+i),block(.36,PI-d*.46,.28,.20,.11,S.stone,.055,.1,.22,17+i),block(.17,PI-d*.42,.24,.17,.09,S.stone2,.055,0,.2,19+i),block(.36,PI-d*1.05,.22,.20,.09,S.dark,.045,.1,.22,23+i));
    /* crystal veins on the chest blocks */
    put(T,...[[.70,.60,.045,.10],[.655,.50,.03,.07],[.66,.74,.032,.08]].map(([y,a,r,h],j)=>place(group(lit(crystal(r,h,{seed:j+3}),S.lo,S.hi,{rot:[1.0,0,-d*.35],seed:j})),on(y,d*a,.09),[0,d*a,0])));});
  /* collar: a ring of standing stones with a gold rim, low in front */
  const col=(y,x,z,dp)=>({y,rx:x,rz:z,z:.03,dip:dp});put(T,M(arc([col(.985,.262,.28,.10),col(.90,.275,.29,.08),col(.79,.40,.33,.04)],{n:10,jag:.02,seed:8}),S.dark),M(arc([col(1.0,.245,.262,.10),col(1.012,.272,.290,.10),col(.955,.285,.30,.095)],{n:10}),S.gold,G));
  /* the open door */
  const D=[0,.415,.375];put(T,place(group(door({w:.142,h:.158,y:-.225,open:.85})),D,[-.03,0,0]));
  const he=live([lit(cut(HEART.map(p=>[p[0]*.205,p[1]*.225]),.07,.05),'#b3122c','#ff4d55',{spark:.9}),halo(.17,'#ff7a4a',.35,[0,0,-.03])],[0,.40,.445]);put(T,he.o);X.ticks.push(t=>{const u=(t*.95)%1,b=Math.exp(-u*9)+.6*Math.exp(-Math.pow((u-.24)*11,2));he.i.scale.setScalar(1+.17*b);he.i.position.y=Math.sin(t*1.3)*.008;});
  /* the light falls out over the threshold and down the skirt */
  put(T,halo(.42,S.warm,.42,[0,.42,.50],{sy:1.15}),light([[-.10,.19,.40,.7],[.10,.19,.40,.7],[.27,-.32,.60,0],[-.10,.19,.40,.7],[.27,-.32,.60,0],[-.27,-.32,.60,0]],S.warm,.45));
  /* shoulders: boulders with a carved gold band and a grove of crystal */
  arms(X,{sleeve:S.clothD});both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2.05,a1:d*PI/2+2.05,n:7};
    put(j,M(arc([{y:-.19,rx:.262},{y:-.31,rx:.285,dip:.03},{y:-.305,rx:.22}],{...A,n:5,jag:.03,seed:i+3}),S.stone2,{jit:.14}),M(arc([{y:-.09,rx:.29},{y:-.215,rx:.325,dip:.035},{y:-.21,rx:.25}],{...A,n:5,jag:.03,seed:i+5}),S.dark,{jit:.14}),
      M(arc([{y:.27,rx:.07,x:-d*.05},{y:.245,rx:.23,x:d*.0},{y:.11,rx:.36,x:d*.03},{y:-.04,rx:.405,x:d*.03,dip:.03},{y:-.12,rx:.375,x:d*.03,dip:.04},{y:-.11,rx:.27,dip:.04}],{...A,jag:.045,seed:i+9}),S.stone,{jit:.15,grad:.32}),
      M(arc([{y:.035,rx:.395,x:d*.03,dip:.02},{y:.02,rx:.425,x:d*.03,dip:.02},{y:-.035,rx:.435,x:d*.03,dip:.03},{y:-.045,rx:.39,x:d*.03,dip:.03}],A),S.gold,G),
      ...[-.8,0,.8].map((a,k)=>{const A2=d*PI/2+a,g=lit(gem(.034,1.5),S.lo,S.hi);g.position.set(Math.sin(A2)*.435+d*.03,-.02,Math.cos(A2)*.435);return g;}));
    put(j,...cluster([[d*.17,.13,-.02,.125,.62,-.05,-d*.62],[d*.04,.16,-.11,.066,.40,-.35,-d*.08],[d*.28,.05,.07,.095,.50,.22,-d*1.0],[d*.30,.03,-.10,.085,.44,-.30,-d*1.15],[d*.08,.19,.12,.052,.22,.45,-d*.18],[d*.37,-.01,-.02,.05,.22,.0,-d*1.2]],S.lo,S.hi,S.tip,i+2));
    /* forearms: stone guard, gold rim, one crystal blade */
    const f='fore'+s,B={a0:d*PI/2-1.7,a1:d*PI/2+1.7,n:5};put(f,M(arc([{y:-.05,rx:.172},{y:-.25,rx:.16},{y:-.44,rx:.132}],{n:7}),S.under),M(arc([{y:.09,rx:.16,dip:-.09},{y:-.05,rx:.235},{y:-.24,rx:.205},{y:-.39,rx:.172},{y:-.39,rx:.14}],{...B,jag:.04,seed:i}),S.stone,{jit:.15}),M(arc([{y:-.36,rx:.170},{y:-.385,rx:.196},{y:-.435,rx:.184},{y:-.44,rx:.13}],{n:7}),S.gold,G),
      ...cluster([[d*.20,-.17,.02,.036,.24,0,-d*.35],[d*.19,-.22,-.05,.026,.15,-.3,-d*.55]],S.lo,S.hi,S.tip,i+8));});
  archway(X);
  /* cape: deep green cloth with the sign of the open door in gold */
  X.both((s,d)=>put(T,M(outward(new THREE.Object3D(),0,0,0)&&gem(.055,.8),S.gold,{...G,at:[d*.30,.80,-.23]})));
  const K=cape({len:1.42,w0:.37,w1:.70,seed:12,torn:.16}),dy=ramp([[0,S.clothD],[.45,S.cloth],[1,'#2f8079']]),gate=(w,a,b,k=0)=>[[w,b],[w,a+.10],[w*.62,a+.03],[k,a],[-w*.62,a+.03],[-w,a+.10],[-w,b]];
  const cl=[paintBy(K.g,(x,y)=>dy((.25-y)/1.42),{jit:.14,grad:0}),M(K.edge(.05,.012),S.gold,{jit:.14}),M(K.side(1,.07),S.gold,{jit:.14}),M(K.side(-1,.07),S.gold,{jit:.14}),M(strip(K.at,gate(.42,.40,.80),.034,.016),S.gold,{jit:.1,grad:0}),lit(strip(K.at,gate(.20,.49,.80),.020,.016),S.hi,S.hi,{jit:0}),lit(strip(K.at,[[0,.56,.3],[0,.62,1],[0,.69,.2]],.09,.018),'#ffb648','#ffd98a')];
  put('back',swing([0,.20,-.08],{x:.085,z:.03,y:.04,s:1.05,p:0},...cl));
  /* belt and hanging stones over torn cloth */
  const J='belt';put(J,M(arc([{y:.075,rx:.33,rz:.25},{y:.07,rx:.356,rz:.276},{y:-.075,rx:.372,rz:.289},{y:-.08,rx:.33,rz:.25}],{n:10}),'#4a3326'),M(plate([[-.075,-.09],[.075,-.09],[.10,0],[.075,.09],[-.075,.09],[-.10,0]],.05,{bevel:.014}),S.gold,{...G,at:[0,0,.318]}),lit(gem(.042,1.3),S.lo,S.hi,{at:[0,0,.35],scale:[1,1,.6]}));
  [[1.25,1.0,.60],[-1.25,1.0,.66],[2.45,1.1,.78],[-2.45,1.1,.72]].forEach(([a,w,l],i)=>put(J,M(hang(a,w,l,{y0:-.02,seed:i+5,off:i%2*.012,slope:(a>0?1:-1)*(Math.abs(a)>2?-.18:.30)}),i%2?S.clothD:S.cloth,{grad:.35,jit:.14})));
  const at=(u,v,e=0)=>{const h=hem(-.62*v,e-.004);return [Math.sin(u*.24)*h.rx,-.02-.62*v,Math.cos(u*.24)*h.rz];};put(J,swing([0,-.02,.27],{x:-.06,z:.02,one:1,s:1.2,p:1},M(hang(0,.58,.70,{n:4,ny:3,torn:.14,pleat:.008,off:-.008,wide:-.12,dip:.06,y0:-.02,seed:2}),'#d9cfae',{jit:.1,grad:.3}),M(strip(at,gate(.62,.34,.86),.030,.016),S.gold,{jit:.1,grad:0}),M(strip(at,[[-.95,.96],[0,1.02],[.95,.96]],.05,.014),S.cloth,{jit:.1})));
  const slab=(a,y,w,h,off,c,sd)=>{const e=hem(y,off),p=[[-w*.44,-h/2+.02],[-w*.18,-h/2-.03],[w*.2,-h/2-.02],[w*.46,-h/2+.03],[w*.5,h/2-.03],[w*.40,h/2],[-w*.40,h/2],[-w*.5,h/2-.03]],m=M(plate(p,.075,{bevel:.018}),c,{seed:sd,jit:.13,grad:.25,at:[Math.sin(a)*e.rx,y,Math.cos(a)*e.rz]});m.rotation.order='YXZ';m.rotation.set(-.30,a,0);return m;};
  [.74,-.74,1.55,-1.55].forEach((a,i)=>{put(J,slab(a,-.12,.27,.20,.045,S.stone,i+31),slab(a,-.305,.23,.19,.045,S.stone2,i+41));const e=hem(-.12,.095);const g=lit(gem(.028,1.5),S.lo,S.hi,{at:[Math.sin(a)*e.rx,-.13,Math.cos(a)*e.rz]});put(J,g);});
  put(J,slab(2.35,-.13,.27,.20,.045,S.stone2,51),slab(-2.35,-.13,.27,.20,.045,S.stone2,52));
  X.fx(T,fx('ember',{color:'#fff2b8',color2:'#ff9430',n:12,at:[0,.30,.50],size:[.62,.30,.04],dir:[0,-.10,.10],speed:.55,scale:.55,seed:3}));
  X.fx('back',fx('shard',{color:'#c8fff0',color2:'#1f9c98',n:5,at:[0,-.42,.26],r:.86,size:[1,.34,.8],scale:.62,speed:.7,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
