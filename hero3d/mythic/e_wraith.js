/* Good Enough, Forever: the katana reborn as a nodachi, longer than he is comfortable with. Glazed with night sky, its pieces hang around a river of gold and never quite touch;
   the guard is the sign for without end, the point is a sliver of moon */
import {THREE,geo,loft,gem,mesh,group,place,tint,float,dart,tile,bar,shine,pipe,wield,fx} from './_forge.js';
import {curve,shards,veins,seam,tsuka,sheath} from './m_wraith.js';
const DEEP='#0f3f52',TEAL='#1d7f86',MILK='#f4fbf6',GOLD='#f5bd45',LIT='#ffe08a',JADE='#7ff5d6',M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.12,...k});
export function build(o){const S=[],L=[],K=curve({y:.22,len:1.72,bend:.50,w:.104}),half=[[],[]];
  /* night glaze on the back with stars in it, a line of milk along the cutting edge; both broken in long pieces that do not quite touch */
  const CB=[[0,0],[.15,.21],[.36,.30],[.52,.58],[.73,.68],[.90,.95]],CE=[[0,0],[.24,.21],[.43,.46],[.64,.60],[.82,.85],[1.0,.955]];
  shards(K,CB,{s0:-.30,s1:1,gap:.009,d:.046,colour:i=>[[DEEP,'#1a5c6b'],['#12505f','#1f6f7b'],[TEAL,'#2a8f94'],['#17606f','#22808a'],[TEAL,'#35a09f']][i]}).forEach((m,i)=>half[(i>>1)%2].push(m));
  shards(K,CE,{s0:-1.12,s1:-.38,gap:.009,d:.030,colour:()=>[MILK,'#ffffff']}).forEach((m,i)=>half[((i>>1)+1)%2].push(m));
  half[0].push(M(tile({pts:[K.at(.965,-.30),K.at(1.02,-.40),K.at(1.05,.62),K.at(.965,.96)],c:K.at(1.0,.25)},.030)[0],MILK),M(tile({pts:[K.at(.965,-.30),K.at(1.02,-.40),K.at(1.05,.62),K.at(.965,.96)],c:K.at(1.0,.25)},.030)[1],MILK));
  for(let i=0;i<13;i++){const u=.06+i*.067,p=K.at(u,.42+.34*Math.sin(i*2.4));half[i%2].push(...[1,-1].map(q=>shine(dart(.011+.004*(i%3),.036,{k:.5}),i%3?'#fff6d0':JADE,{at:[p[0],p[1]-.018,.050*q],scale:[1,1,.5]})));}
  const A=float([0,0,0],{},...half[0]),B=float([0,0,0],{},...half[1]);L.push(A,B);S.push(seam(K,.98,.060,.010,LIT),...veins(K,CB,{s0:-.30,z:.049,w:.012}),shine(bar(Array.from({length:12},(_,i)=>K.at(i/11*.96,-.34)),.013,.036),LIT));
  /* new moons that fly behind the back of the blade */
  L.push(float([0,0,0],{bob:[.4,.022,0]},...[[.42,1.95,.10],[.62,2.25,.13],[.80,2.0,.085]].flatMap(([u,s,l],i)=>{const [x,y]=K.at(u,s),n=6,v=[];for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,P=(q,w)=>[x+.05*Math.sin(q*Math.PI)+w*.030*Math.sin(q*Math.PI),y+(q-.5)*l*2,0];v.push([P(a,-1),P(b,-1),P(b,1)],[P(a,-1),P(b,1),P(a,1)]);}return [shine(geo(v.flat(2)),i%2?JADE:LIT)];})));
  /* guard: a lying eight, small */
  const eight=(R,h,w,m=4,n=18)=>pipe(Array.from({length:n+1},(_,i)=>{const a=i/n*6.2832+Math.PI/2,d=1+Math.sin(a)*Math.sin(a);return [Math.cos(a)*R/d,.125+Math.sin(a)*Math.cos(a)*h/d,Math.sin(a)*.030,w];}),{n:m});
  S.push(M(eight(.270,.34,.030),GOLD,{jit:.2}),shine(eight(.270,.34,.014,3),JADE,{at:[0,0,.026]}),shine(eight(.270,.34,.014,3),JADE,{at:[0,0,-.026]}),...[1,-1].flatMap(s=>[shine(gem(.030,1.3),JADE,{at:[s*.170,.125,0],scale:[1,1,.7]})]),
    M(loft([{y:.06,rx:.050,rz:.045},{y:.13,rx:.085,rz:.060},{y:.25,rx:.112,rz:.046},{y:.28,rx:.104,rz:.040}],{n:6}),GOLD),...[1,-1].map(s=>shine(gem(.034,1.5),'#fffbe8',{at:[0,.17,s*.060],scale:[1,1,.6]})));
  S.push(...tsuka(-.64,.070,DEEP,GOLD,{r:.052}),shine(gem(.042,1.7),JADE,{at:[0,-.76,0]}));
  const f=fx('mote',{color:'#a8ffe6',color2:'#ffe08a',n:9,at:[.1,1.2,0],size:[.6,1.7,.5],scale:.85,speed:.8,seed:6}),g=fx('petal',{color:'#f2fffa',color2:'#4fc4bb',n:8,pts:[.2,.4,.6,.8,.95].map(k=>[...K.at(k,-1),0]),size:[.08,.2,.08],scale:.55,speed:.8,seed:3});L.push(f.o,g.o);
  const W=wield({o:S,fl:L,hold:{at:[-.74,1.36,.58],el:[-1.0,1.2,-.7],dir:[-.25,.968,.02],face:[-.06,0,1]},ticks:[f.tick,g.tick,t=>{const k=.5+.5*Math.sin(t*1.0),q=.5+.5*Math.sin(t*1.0+1.7);A.children[0].position.set(-.012*k,.006*q,.010*k);B.children[0].position.set(.012*q,-.006*k,-.010*q);}]});
  W.add.belt=[group(sheath({main:'#0c2f40',ring:JADE,trim:GOLD,cord:TEAL,w:.066,P:[[.40,.14,.42],[.48,.02,.12],[.54,-.14,-.22],[.56,-.32,-.58],[.52,-.46,-.90]]}))];return W;}
