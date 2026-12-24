/* Good Enough, Forever: the katana reborn as a nodachi, longer than he is comfortable with. Glazed with night sky, its pieces hang around a river of gold and never quite touch;
   the guard is the sign for without end, the point is a sliver of moon */
import {THREE,geo,loft,gem,mesh,group,place,tint,float,dart,shatter,tile,bar,shine,line,pipe,wield,fx} from './_forge.js';
import {curve,seam,tsuka,sheath} from './m_wraith.js';
const DEEP='#0f3f52',TEAL='#1d7f86',MILK='#f4fbf6',GOLD='#f5bd45',LIT='#ffe08a',JADE='#7ff5d6',M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.12,...k});
export function build(o){const S=[],L=[],K=curve({y:.22,len:1.92,bend:.40,w:.106}),half=[[],[]];
  /* night glaze on the back, a wave of milk along the cutting edge */
  const U=Array.from({length:14},(_,i)=>i/13*.955),out=[...U.map(u=>K.at(u,-1)),K.at(1.0,-.30),K.at(1.035,.55),...U.slice().reverse().map(u=>K.at(u,1))],seeds=[];for(let i=0;i<8;i++){const u=(i+.45)/8*.98;seeds.push(K.at(u,.34),K.at(u+.055,-.66));}
  shatter(out,seeds,.030).forEach((p,i)=>{const edge=seeds.findIndex(s=>Math.hypot(s[0]-p.c[0],s[1]-p.c[1])<.09)%2===1||p.c[1]>1.93,[r,f]=tile(p,.044,{inset:.76}),z=(i%3-1)*.009;half[i%2].push(M(r,edge?'#fffdf6':MILK,{seed:i,grad:.05,at:[0,0,z]}),tint(M(f,'#fff',{seed:i+9,jit:.2,at:[0,0,z]}),edge?[[.2,'#d5ebe2'],[2.2,'#ffffff']]:[[.2,DEEP],[1.2,'#17606f'],[2.1,TEAL]],{keep:.9}));
    if(!edge)half[i%2].push(...[1,-1].map(q=>shine(dart(.012+.004*(i%3),.040,{k:.5}),i%3?'#fff6d0':JADE,{at:[p.c[0]+.018*((i*7)%3-1),p.c[1]+.03*((i*5)%3-1),z+.050*q],scale:[1,1,.5]})));});
  const A=float([0,0,0],{},...half[0]),B=float([0,0,0],{},...half[1]);L.push(A,B);S.push(seam(K,.99,.060,.030,LIT),seam(K,.97,.022,.056,'#fff6d6'));
  /* new moons that fly behind the back of the blade */
  L.push(float([0,0,0],{bob:[.4,.022,0]},...[[.42,1.95,.10],[.62,2.25,.13],[.80,2.0,.085]].flatMap(([u,s,l],i)=>{const [x,y]=K.at(u,s),n=6,v=[];for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,P=(q,w)=>[x+.05*Math.sin(q*Math.PI)+w*.030*Math.sin(q*Math.PI),y+(q-.5)*l*2,0];v.push([P(a,-1),P(b,-1),P(b,1)],[P(a,-1),P(b,1),P(a,1)]);}return [shine(geo(v.flat(2)),i%2?JADE:LIT)];})));
  /* guard: a lying eight, small */
  const eight=(R,h,w,m=4,n=18)=>pipe(Array.from({length:n+1},(_,i)=>{const a=i/n*6.2832+Math.PI/2,d=1+Math.sin(a)*Math.sin(a);return [Math.cos(a)*R/d,.125+Math.sin(a)*Math.cos(a)*h/d,Math.sin(a)*.030,w];}),{n:m});
  S.push(M(eight(.270,.34,.030),GOLD,{jit:.2}),shine(eight(.270,.34,.014,3),JADE,{at:[0,0,.026]}),shine(eight(.270,.34,.014,3),JADE,{at:[0,0,-.026]}),...[1,-1].flatMap(s=>[shine(gem(.030,1.3),JADE,{at:[s*.170,.125,0],scale:[1,1,.7]})]),
    M(loft([{y:.06,rx:.050,rz:.045},{y:.13,rx:.085,rz:.060},{y:.25,rx:.112,rz:.046},{y:.28,rx:.104,rz:.040}],{n:6}),GOLD),...[1,-1].map(s=>shine(gem(.034,1.5),'#fffbe8',{at:[0,.17,s*.060],scale:[1,1,.6]})));
  S.push(...tsuka(-.64,.070,DEEP,GOLD,{r:.052}),shine(gem(.042,1.7),JADE,{at:[0,-.76,0]}));
  const f=fx('mote',{color:'#a8ffe6',color2:'#ffe08a',n:9,at:[.1,1.2,0],size:[.6,1.7,.5],scale:.85,speed:.8,seed:6}),g=fx('petal',{color:'#f2fffa',color2:'#4fc4bb',n:8,pts:[.2,.4,.6,.8,.95].map(k=>[...K.at(k,-1),0]),size:[.08,.2,.08],scale:.55,speed:.8,seed:3});L.push(f.o,g.o);
  const W=wield({o:S,fl:L,hold:{at:[-.74,1.50,.56],el:[-1.0,1.2,-.7],dir:[-.17,.985,.02],face:[-.06,0,1]},ticks:[f.tick,g.tick,t=>{const k=.5+.5*Math.sin(t*1.0),q=.5+.5*Math.sin(t*1.0+1.7);A.children[0].position.set(-.012*k,.006*q,.010*k);B.children[0].position.set(.012*q,-.006*k,-.010*q);}]});
  W.add.belt=[group(sheath({main:'#0c2f40',ring:JADE,trim:GOLD,cord:TEAL,w:.066,P:[[.40,.14,.42],[.48,.02,.12],[.54,-.14,-.22],[.56,-.32,-.58],[.52,-.46,-.90]]}))];return W;}
