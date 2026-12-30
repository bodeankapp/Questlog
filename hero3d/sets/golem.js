/* The Comfort Golem's set: a castle that decided to go for a walk. A gatehouse on his head, the open gate on his back; fitted stone, gold bands and sea-green crystal, and wherever a door stands open there is warm light behind it. Crown piece: Heartstone of the Open Door (mythic/m_golem.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,strip,cut,star,lit,light,halo,live,paintBy,ramp,gem,lerp,sat,pipe,rng,box,plate,crystal,cluster,
  G,hose,thigh,greave,onKnee,onLeg,TOES,footOf,soleOf,shaft,under,hover,legAt,TH,SH,hoodAndEyes,grip,wield,ring,fx} from './_kit.js';
import {door} from '../mythic/m_golem.js';
const S={stone:'#7f8a96',stone2:'#667280',pale:'#a3abb0',dark:'#39424e',under:'#24343c',cloth:'#1f5a5e',clothD:'#123c42',gold:'#dba545',lo:'#0f7f80',hi:'#4fe0cc',tip:'#e2fff2',warm:'#ffb648',wood:'#8a5128'},M=mesh;
/* a dressed stone: corners cut off, a raised face */
const block=(w,h,d,c,seed,cor=.20)=>{const q=rng(seed*7+3),k=()=>1-q()*.12,x=w/2,y=h/2,e=Math.min(w,h)*cor;P=[[-x+e,-y],[x-e,-y],[x*k(),-y+e],[x*k(),y-e],[x-e,y],[-x+e,y],[-x*k(),y-e],[-x*k(),-y+e]],i=1-Math.min(.35,.032/Math.min(x,y)),I=P.map(p=>[p[0]*i,p[1]*i]),v=[];P.forEach((p,j)=>{const n=(j+1)%8,A=[...p,-d*.35],B=[...P[n],-d*.35],C=[...I[n],d/2],D=[...I[j],d/2];v.push(...A,...B,...C,...A,...C,...D);if(j&&j<7)v.push(...I[0],d/2,...D,...C);});return M(geo(v),c,{seed,jit:.12,grad:.26});};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#1c3a40');X.put(H,E.head);X.ticks.push(E.tick);const Q=[],c3=[S.stone,S.stone2,S.pale];
  /* the skull: courses of stone, and a gatehouse arch round the face: he looks out of an open door */
  Q.push(M(arc([{y:.645,rx:.06,rz:.06,z:-.03},{y:.615,rx:.19,rz:.20,z:-.03},{y:.50,rx:.270,rz:.285,z:-.03},{y:.30,rx:.285,rz:.305,z:-.03}],{n:10}),S.dark,{jit:.14}));
  [[.525,8,.262,.285,.15,.5],[.375,9,.288,.312,.15,0],[.225,9,.292,.315,.14,.5]].forEach(([y,n,rx,rz,h,f],j)=>{for(let i=0;i<n;i++){const a=(i+f)/n*2*PI,A=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(A)<(j?1.15:.55))continue;const b=block(.205,h,.085,c3[(i+j)%3],i+j*9);b.position.set(Math.sin(a)*rx,y,Math.cos(a)*rz-.03);b.rotation.order='YXZ';b.rotation.set(j?0:-.42,a,0);Q.push(b);}});
  const AR=[[.292,.085,0],[.300,.225,.06],[.268,.365,.38],[.155,.478,.86]];[1,-1].forEach(d=>AR.forEach(([x,y,r],i)=>Q.push(place(group(block(i>2?.150:.135,.150,.15,i%2?S.pale:S.stone,i+31)),[d*x,y,.150+.035*i],[-.05,d*.30,d*r]))));
  Q.push(place(group(M(plate([[-.060,-.075],[.060,-.075],[.100,.080],[0,.135],[-.100,.080]],.18,{bevel:.018}),S.pale,{jit:.1})),[0,.510,.272],[-.12,0,0]),lit(gem(.046,1.5),S.lo,S.tip,{at:[0,.520,.375],scale:[1,1,.6]}),halo(.16,S.hi,.30,[0,.520,.385]));
  /* gold band over the arch */
  Q.push(...[1,-1].map(d=>M(pipe([[d*.335,.10,.215,.016],[d*.348,.24,.225,.016],[d*.310,.400,.250,.016],[d*.200,.535,.285,.016],[d*.10,.60,.305,.012]],{n:4}),S.gold,G)));
  /* battlements round the top, with two watchtowers: a light burns in every window */
  for(let i=0;i<9;i++){const a=(i+.5)/9*2*PI,b=block(.150,.20,.11,c3[i%3],i+60);b.position.set(Math.sin(a)*.275,.665,Math.cos(a)*.285-.03);b.rotation.order='YXZ';b.rotation.set(.10,a,0);Q.push(b);}
  Q.push(M(arc([{y:.60,rx:.300,rz:.312,z:-.03},{y:.565,rx:.318,rz:.330,z:-.03},{y:.53,rx:.304,rz:.316,z:-.03}],{n:12}),S.gold,G));
  [1,-1].forEach(d=>{const T=[M(loft([{y:-.22,rx:.075,rz:.075},{y:-.08,rx:.125,rz:.125},{y:.26,rx:.115,rz:.115}],{n:7,jag:.03,seed:3}),S.stone,{jit:.14,grad:.35}),M(loft([{y:.24,rx:.118,rz:.118},{y:.29,rx:.150,rz:.150},{y:.34,rx:.150,rz:.150}],{n:7}),S.pale,{jit:.1}),M(loft([{y:.215,rx:.122,rz:.122},{y:.25,rx:.132,rz:.132}],{n:7,cap:false}),S.gold,G),lit(crystal(.115,.34,{seed:4}),S.lo,S.hi,{at:[0,.34,0]})];
    for(let k=0;k<5;k++){const a=k/5*2*PI+.3;T.push(M(box(.060,.075,.045),S.pale,{at:[Math.sin(a)*.135,.375,Math.cos(a)*.135],rot:[0,a,0],jit:.1}));}
    [0,d*1.1].forEach(a=>T.push(M(cut([[-.026,-.055],[.026,-.055],[.026,.025],[0,.060],[-.026,.025]],.008,0),'#ffd070',{kind:'glow',at:[Math.sin(a)*.119,.09,Math.cos(a)*.119],rot:[0,a,0]})));Q.push(place(group(T),[d*.355,.37,-.06],[0,0,-d*.16]));});
  /* and the great crystal of the keep */
  Q.push(...cluster([[0,.62,-.05,.115,.54,-.06,0],[.13,.60,-.04,.080,.40,-.05,-.26],[-.13,.60,-.04,.080,.40,-.05,.26],[.04,.60,-.16,.075,.40,-.35,-.1]],S.lo,S.hi,S.tip,3));
  X.put(H,group(Q));X.fx(H,fx('shard',{color:'#c8fff0',color2:'#1f9c98',n:4,at:[0,.95,-.05],r:.48,size:[.9,.24,.7],scale:.45,speed:.7,seed:5}));
  return X.out(['hair']);}
export function legs(o){const X=kit(o);hose(X,S.clothD,S.under);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,q=(b,at,P,a,y,off,tip)=>X.put(b,onLeg(P,d,at,a,y,off,tip));
    [[.12,-.15,.21,.22,S.stone,.045],[1.05,-.12,.26,.32,S.pale,.070],[-.62,-.17,.15,.19,S.stone2,.030],[.30,-.365,.21,.17,S.pale,.045],[1.15,-.36,.18,.18,S.stone,.038],[-.45,-.37,.14,.16,S.stone,.030],[2.2,-.20,.20,.24,S.dark,.030],[2.3,-.42,.18,.16,S.stone2,.026]].forEach(([a,y,w,h,c,off],k)=>q(L,block(w,h,.075,c,k+i*11),TH,a,y,off,.04));
    X.put(L,M(strip((a,y,e)=>legAt(TH,d)(a,y,e),[[-1.0,-.262],[.2,-.268],[1.6,-.250]],.030,.082),S.gold,G),...[[.75,-.262,.10]].map(([a,y,e])=>lit(gem(.030,1.4),S.lo,S.hi,{at:legAt(TH,d)(a,y,e)})));
    /* the knee is a small door that stands open: warm light falls out of it, crystal stands on both sides */
    X.put(N,onKnee(d,group(place(group(...door({w:.070,h:.066,y:-.105,open:1.25,deep:.09,seed:i+5})),[0,.0,0]),halo(.24,S.warm,.40,[0,.0,.09],{n:10})),{off:.075}),
      ...cluster([[d*.185,.02,-.02,.060,.40,-.2,-d*.50],[d*.190,-.06,-.06,.045,.28,-.4,-d*.95],[-d*.150,.02,.03,.036,.20,-.1,d*.45]],S.lo,S.hi,S.tip,i+4));
    [[.05,-.20,.21,.19,S.pale,.045],[.95,-.19,.17,.20,S.stone2,.035],[-.85,-.19,.17,.20,S.stone2,.035],[.05,-.385,.18,.16,S.stone,.045],[.95,-.38,.15,.16,S.stone,.035],[-.85,-.38,.15,.16,S.stone,.035],[PI,-.24,.20,.24,S.dark,.030]].forEach(([a,y,w,h,c,off],k)=>q(N,block(w,h,.070,c,k+20+i*9),SH,a,y,off,.02));});
  X.fx('hips',fx('shard',{color:'#c8fff0',color2:'#1f9c98',n:3,at:[0,-.72,0],r:.52,size:[1,.3,.9],scale:.40,speed:.7,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
/* two thresholds: square stone with a worn step in front and crystal at the heel */
export function boots(o){const X=kit(o),Z=TOES.square;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.stone2,{jit:.14}),soleOf(Z,S.dark,{th:.060,out:.022}),M(box(.33,.075,.17,{top:.92}),S.pale,{at:[0,-.055,.285],jit:.12}),M(box(.30,.060,.13,{top:.90}),S.stone,{at:[0,.010,.215],jit:.12}),M(box(.27,.055,.11,{top:.90}),S.pale,{at:[0,.065,.140],jit:.12}),M(box(.345,.024,.185),S.gold,{...G,at:[0,-.108,.285]}),
      lit(gem(.045,1.3),S.lo,S.hi,{at:[0,-.040,.378],scale:[1.3,1,.6]}),...[-.09,.09].map(x=>M(cut([[-.022,-.04],[.022,-.04],[.022,.015],[0,.040],[-.022,.015]],.008,0),'#ffd070',{kind:'glow',at:[x,-.052,.374]})),under('#ffb648',.60,.50),...cluster([[d*.10,.02,-.17,.040,.22,-.75,-d*.35],[-d*.03,.03,-.18,.034,.18,-.95,d*.1]],S.lo,S.hi,S.tip,i+2));
    X.put(N,shaft([[-.62,.130,.138],[-.42,.160,.168],[-.22,.200,.206]],S.under));
    [[-.505,7,.172,.15,0],[-.350,7,.202,.15,.5]].forEach(([y,n,r,h,f],j)=>{for(let k=0;k<n;k++){const a=(k+f)/n*2*PI,b=block(.185,h,.075,[S.stone,S.stone2,S.pale][(k+j*2)%3],k+j*7+i*3);b.position.set(Math.sin(a)*r,y,Math.cos(a)*(r+.004));b.rotation.order='YXZ';b.rotation.set(.08,a,0);X.put(N,b);}});
    X.put(N,M(arc([{y:-.265,rx:.225,rz:.232},{y:-.250,rx:.256,rz:.262},{y:-.195,rx:.260,rz:.266},{y:-.185,rx:.20,rz:.21}],{n:8}),S.gold,G),...cluster([[d*.225,-.23,-.06,.085,.56,-.18,-d*.40],[d*.245,-.27,.06,.066,.40,.14,-d*.72],[d*.14,-.22,-.19,.070,.44,-.50,-d*.20],[d*.30,-.40,-.03,.050,.28,0,-d*1.1]],S.lo,S.hi,S.tip,i+6));});
  X.fx('root',fx('shard',{color:'#c8fff0',color2:'#1f9c98',n:4,at:[0,.16,0],r:.74,size:[1.4,.16,1.2],scale:.42,speed:.6,seed:8}));
  return X.out(['foot']);}
/* The Big Knock: a hammer of stone. On its face a door with a ring for a knocker, a little open; the back is grown over with crystal */
export function weapon(o){const Q=[],L=[],y=1.16;
  Q.push(M(loft([{y:-.56,rx:.040,rz:.040},{y:.2,rx:.046,rz:.046},{y:y,rx:.050,rz:.050}],{n:6}),S.wood,{jit:.16}),...grip(-.20,.20,.060,{wrap:S.cloth,trim:S.gold},{turns:5}),...[.42,.82].map(v=>M(loft([{y:v-.03,rx:.060,rz:.060},{y:v,rx:.074,rz:.074},{y:v+.03,rx:.060,rz:.060}],{n:7}),S.gold,G)),...cluster([[0,-.53,0,.060,.24,PI,0],[.03,-.53,0,.036,.15,PI-.4,.3]],S.lo,S.hi,S.tip,3));
  /* the head: blocks bound with gold */
  Q.push(M(plate([[-.30,-.23],[.26,-.25],[.33,-.17],[.33,.17],[.26,.25],[-.30,.23],[-.36,.13],[-.36,-.13]],.44,{bevel:.035}),S.stone,{jit:.13,grad:.3,at:[0,y,0]}),...[1,-1].map(z=>M(plate([[-.17,-.17],[.12,-.18],[.17,-.10],[.17,.10],[.12,.18],[-.17,.17],[-.22,.08],[-.22,-.08]],.06,{bevel:.015}),S.pale,{jit:.12,at:[-.02,y,z*.225]})));
  [-.285,.245].forEach((x,i)=>Q.push(M(plate([[-.030,-.275],[.030,-.275],[.030,.275],[-.030,.275]],.49,{bevel:.008}),S.gold,{...G,at:[x,y,0]})));
  /* open door on both broad sides, warm inside, a ring to knock with */
  [1,-1].forEach(z=>Q.push(place(group(...door({w:.075,h:.078,y:-.090,open:1.0,frame:S.pale,frame2:S.stone,deep:.07}).map(m=>m)),[-.02,y-.03,z*.245],[0,z>0?0:PI,0]),halo(.24,S.warm,.34,[-.02,y,z*.33])));
  /* striking face to the left (away from him): a heavy block; crystals burst from the other end */
  Q.push(place(group(M(plate([[-.20,-.20],[.20,-.20],[.23,0],[.20,.20],[-.20,.20],[-.23,0]],.12,{bevel:.03}),S.stone2,{jit:.13}),M(new THREE.TorusGeometry(.095,.022,5,12),S.gold,{...G,at:[0,-.02,.085]}),M(gem(.036,1),S.gold,{...G,at:[0,.085,.075]})),[-.42,y,0],[0,-PI/2,0]));
  Q.push(...cluster([[.32,y,.0,.085,.42,0,-PI/2],[.31,y+.12,.05,.064,.34,.2,-1.05],[.31,y-.10,.05,.058,.28,.2,-2.05],[.30,y+.10,-.09,.056,.28,-.3,-1.2],[.30,y-.09,-.09,.050,.24,-.3,-1.95],[.12,y+.22,.04,.056,.30,.1,-.42],[-.08,y+.21,-.05,.044,.22,-.15,.12],[.02,y+.22,.09,.034,.16,.3,-.05]],S.lo,S.hi,S.tip,9));
  const f=fx('ember',{color:'#fff2b8',color2:'#ff9430',n:7,at:[-.02,y,.30],size:[.22,.24,.06],speed:.5,scale:.55,seed:3}),g=fx('shard',{color:'#c8fff0',color2:'#1f9c98',n:5,at:[.10,y,0],r:.52,size:[1,.5,.9],scale:.5,speed:.7,seed:5});L.push(f.o,g.o);
  return wield({o:Q,fl:L,hold:{at:[-.72,1.62,.56],el:[-1.1,1.25,-.6],dir:[-.24,.96,.06],face:[-.05,0,1]},ticks:[f.tick,g.tick]});}
/* the key to every door he would rather not open */
export function trinket(o){const X=kit(o),Q=[],b=[[-.028,-.34],[.028,-.34],[.028,.02],[-.028,.02]];
  Q.push(M(plate(b,.050,{bevel:.012}),S.gold,G),M(plate([[.02,-.33],[.150,-.33],[.150,-.27],[.110,-.27],[.110,-.235],[.02,-.235]],.045,{bevel:.010}),S.gold,G),M(plate([[.02,-.20],[.115,-.20],[.115,-.145],[.02,-.145]],.045,{bevel:.010}),S.gold,G),...[.02,-.115].map(y=>M(loft([{y:y-.022,rx:.046,rz:.046},{y,rx:.060,rz:.060},{y:y+.022,rx:.046,rz:.046}],{n:7}),S.gold,G)));
  /* the bow of the key is a doorway of stone: warm light, crystal growing over it */
  Q.push(place(group(...door({w:.072,h:.080,y:-.10,open:1.15,deep:.075})),[0,.165,0]),place(group(...door({w:.072,h:.080,y:-.10,open:1.15,deep:.075})),[0,.165,-.01],[0,PI,0]),...cluster([[.14,.18,-.01,.036,.20,0,-.75],[-.14,.18,-.01,.036,.20,0,.75],[.115,.29,-.01,.032,.17,0,-.40],[-.115,.29,-.01,.032,.17,0,.40]],S.lo,S.hi,S.tip,5),halo(.52,S.warm,.55,[0,.19,-.10],{n:14}),M(new THREE.TorusGeometry(.265,.014,4,16),S.gold,{...G,at:[0,.17,0]}),...Array.from({length:8},(_,k)=>{const a=k/8*2*PI;return place(group(lit(crystal(.024,k%2?.09:.15,{seed:k}),S.lo,S.tip)),[Math.sin(a)*.27,.17+Math.cos(a)*.27,0],[0,0,-a]);}));
  hover(X,Q,{at:[.94,1.40,.24],turn:.6,tilt:[.05,0,-.10],scale:1.18});
  X.fx('root',fx('ember',{color:'#fff2b8',color2:'#ff9430',n:6,at:[.94,1.60,.26],size:[.22,.20,.2],speed:.5,scale:.6,seed:11}));
  return X.out([]);}
