/* Heartstone of the Open Door: a golem's stone made into armour. In the chest a door stands open; a crystal heart beats in the warm light behind it.
   Effect: motes of door light drift out over the threshold. Cool stone and sea-green crystal around one warm place. */
import {THREE,C,rng,geo,loft,plate,box,gem,mesh,group,place,PI,kit,arms,arc,grow,on,outward,hang,hem,cape,strip,cluster,crystal,lit,light,halo,live,swing,cut,HEART,paintBy,ramp,blend,grid} from './g2.js';
import {fx} from '../fx.js';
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
  /* back: a ridge of crystal that rises behind the shoulders like a mountain range */
  put('back',...cluster([[0,.02,-.05,.095,.46,-.62,0],[-.16,.10,-.04,.085,.74,-.40,.44],[.16,.10,-.04,.085,.74,-.40,-.44],[-.28,.06,-.03,.060,.52,-.35,.86],[.28,.06,-.03,.060,.52,-.35,-.86],[-.08,-.12,-.05,.052,.24,-1.0,.25],[.09,-.14,-.05,.046,.22,-1.05,-.3]],S.lo,S.hi,S.tip,21),M(arc([{y:.16,rx:.36,rz:.10,z:.03},{y:.02,rx:.41,rz:.13,z:.03,dip:.03},{y:-.10,rx:.37,rz:.10,z:.03,dip:.10}],{a0:PI-1.45,a1:PI+1.45,n:6,jag:.05,seed:3}),S.stone,{jit:.15}));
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
