/* Good Enough, Forever: the porcelain let go of its shape. The pieces hang around a river of gold in the curve of a new moon, glazed with night sky; the guard is the sign for without end */
import {THREE,geo,loft,gem,mesh,group,place,tint,float,shatter,tile,bar,shine,line,grip,pipe,wield,fx} from './_forge.js';
const DEEP='#0f3f52',TEAL='#1d7f86',MILK='#f4fbf6',GOLD='#f5bd45',LIT='#ffe08a',JADE='#7ff5d6';
export function build(o){const S=[],L=[],M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.12,...k});
  /* the moon: outside curve and inside curve from the hilt to the point */
  const arc=(k,out)=>{const y=.50+1.42*k,b=Math.sin(Math.PI*Math.pow(k,.82)),c=-.225*b+.26*k*k*k*1.15,w=out?-(.080+.195*b*(1-.2*k))*(1-k**6):(.080+.115*b)*(1-k**6);return [c+w,y+(out?0:.02*b)];};
  const ks=[0,.12,.25,.38,.5,.62,.74,.86,.95,1],out=[...ks.map(k=>arc(k,true)),...ks.slice(0,-1).reverse().map(k=>arc(k,false))],mid=k=>{const a=arc(k,true),b=arc(k,false);return [(a[0]+b[0])/2,(a[1]+b[1])/2];};
  const seeds=[];for(let i=0;i<6;i++){const k=.06+i*.165,m=mid(k),q=arc(k,true),z=arc(k,false),d=i%2?.55:.45;seeds.push([m[0]+(q[0]-m[0])*d,m[1]-.03],[m[0]+(z[0]-m[0])*d,m[1]+.045]);}
  const T=shatter(out,seeds,.034),half=[[],[]];T.forEach((p,i)=>{const milk=i%5===1||i===T.length-1,[r,f]=tile(p,.052,{inset:.76}),z=(i%3-1)*.012;half[i%2].push(M(r,milk?GOLD:MILK,{seed:i,grad:.05,at:[0,0,z]}),tint(M(f,'#fff',{seed:i+9,jit:.2,at:[0,0,z]}),milk?[[.5,'#dfeee6'],[2,'#ffffff']]:[[.5,DEEP],[1.2,'#17606f'],[2.0,TEAL]],{keep:.9}));
    if(!milk)half[i%2].push(...[1,-1].map(q=>shine(gem(.013+.006*(i%3),1),i%3?'#fff6d0':JADE,{at:[p.c[0]+.022*((i*7)%3-1),p.c[1]+.03*((i*5)%3-1),z+.058*q],scale:[1,1,.5]})));});
  const A=float([0,0,0],{},...half[0]),B=float([0,0,0],{},...half[1]);L.push(A,B);
  /* the river of gold inside, with thin arms into the cracks */
  const river=[];for(let i=0;i<=12;i++){const k=i/12*.985,m=mid(k);river.push([m[0]+(i%2?.016:-.016)*(1-k),m[1]]);}
  S.push(shine(bar(river,river.map((_,i)=>.040*(1-i/14)),river.map((_,i)=>.040*(1-i/14))),LIT));[1,3,5,7,9].forEach((i,j)=>{const p=river[i],k=i/12*.985,a=arc(k+.03,true),b=arc(k+.05,false);S.push(shine(bar([p,[(p[0]+a[0])/2,p[1]-.01],[a[0]*.985,a[1]]],[.020,.014,.003],[.026,.018,.004]),LIT),shine(bar([p,[(p[0]+b[0])/2,p[1]+.05],b],[.020,.014,.003],[.026,.018,.004]),LIT));});
  /* pieces that fly behind the curve */
  L.push(float([.17,1.52,0],{bob:[.4,.03,.25]},...[[.02,-.18,.05,.055,.4],[.06,.02,-.04,.040,1.2],[-.01,.20,.03,.030,2.1]].flatMap(([x,y,z,r,a],i)=>{const p=Array.from({length:4+i%2},(_,j)=>{const q=j/(4+i%2)*6.28+a;return [Math.cos(q)*r*(j%2?1.15:.8),Math.sin(q)*r*1.25];}),[e,f]=tile({pts:p,c:[0,0]},.022);return [M(e,i%2?GOLD:MILK,{at:[x,y,z]}),M(f,i%2?MILK:TEAL,{at:[x,y,z]})];})));
  /* guard: a lying eight */
  const eight=(R,h,w,n=22)=>pipe(Array.from({length:n+1},(_,i)=>{const a=i/n*6.2832+Math.PI/2,d=1+Math.sin(a)*Math.sin(a);return [Math.cos(a)*R/d,.33+Math.sin(a)*Math.cos(a)*h/d,Math.sin(a*1)*.035,w];}),{n:5});
  S.push(M(eight(.44,.60,.040),GOLD,{jit:.2}),shine(eight(.44,.60,.017),JADE,{at:[0,0,.034]}),shine(eight(.44,.60,.017),JADE,{at:[0,0,-.034]}));
  [1,-1].forEach(s=>S.push(shine(gem(.052,1.35),JADE,{at:[s*.285,.33,0],scale:[1,1,.7]}),M(loft([{y:0,rx:.03,rz:.03},{y:.13,rx:.002,rz:.002}],{n:4}),GOLD,{at:[s*.44,.33,0],rot:[0,0,-s*1.57]})));
  S.push(M(loft([{y:.12,rx:.06,rz:.06},{y:.22,rx:.095,rz:.085},{y:.36,rx:.10,rz:.085},{y:.50,rx:.055,rz:.05},{y:.56,rx:.02,rz:.02}],{n:7}),MILK),...[1,-1].map(s=>shine(gem(.050,1.5),LIT,{at:[0,.32,s*.085],scale:[1,1,.6]})));
  S.push(...grip(-.30,.12,.056,{wrap:DEEP,trim:GOLD},{turns:6}),M(loft([{y:-.42,rx:.03,rz:.03},{y:-.37,rx:.072,rz:.072},{y:-.30,rx:.045,rz:.045}],{n:7}),MILK),shine(gem(.042,1.6),JADE,{at:[0,-.47,0]}));
  const f=fx('mote',{color:'#a8ffe6',color2:'#ffe08a',n:10,at:[-.05,1.2,0],size:[.75,1.5,.6],scale:.9,speed:.8,seed:6}),g=fx('petal',{color:'#f2fffa',color2:'#4fc4bb',n:9,pts:[.2,.4,.6,.8].map(k=>[...arc(k,true),0]),size:[.08,.2,.08],scale:.55,speed:.8,seed:3});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:{at:[-.70,1.60,.50],el:[-1.0,1.25,-.7],dir:[-.17,.98,-.05],face:[-.06,0,1]},ticks:[f.tick,g.tick,t=>{const k=.5+.5*Math.sin(t*1.0),q=.5+.5*Math.sin(t*1.0+1.7);A.children[0].position.set(-.016*k,.006*q,.012*k);B.children[0].position.set(.014*q,-.006*k,-.012*q);}]});}
