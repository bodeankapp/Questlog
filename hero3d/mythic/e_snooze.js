/* Dawnbreaker Unbound: the alarm rings where there is no bed. The sun is in eclipse, the blade has become a tuning fork, and the ring of the alarm climbs up between its two tines without end */
import {REST} from './m_snooze.js';import {THREE,geo,loft,gem,mesh,group,place,tint,float,dart,shell,bar,sheet,blade,shine,line,grip,pipe,wield,fx} from './_forge.js';
const VOID='#17173a',DUSK='#39327e',HOT='#fff3cf',FIRE='#ffb04a',PINK='#ff5f8f',ICE='#9fd4ff';
export function build(o){const S=[],L=[],Y=.40,M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.15,...k});
  /* two tines: night outside, dawn along the inner edge */
  const y0=.60,len=1.38,row=(f,a,b)=>[f,a,b],In=[.075,.115,.130,.130,.110,.055],Out=[.150,.245,.262,.285,.255,.050],F=[0,.16,.42,.66,.84,1],TH=[.05,.055,.05,.05,.04,.004];
  [1,-1].forEach(s=>{const l=len*(s>0?1:.93),R=(k)=>F.map((f,i)=>{const a=In[i],b=Out[i],m=a+(b-a)*k;return [s*m,y0+f*l];}),band=(k0,k1,z0,z1)=>{const A=R(k0),B=R(k1),v=[];for(let i=0;i<5;i++)[1,-1].forEach(q=>{const a=[...A[i],TH[i]*z0*q],b=[...A[i+1],TH[i+1]*z0*q],c=[...B[i+1],TH[i+1]*z1*q],d=[...B[i],TH[i]*z1*q];v.push(...a,...b,...c,...a,...c,...d);});return geo(v);};
    S.push(tint(shine(band(0,.30,.1,1),'#fff'),[[.6,PINK],[1.05,FIRE],[1.5,'#ffe08a'],[1.95,HOT]],{keep:.45}),tint(M(band(.30,.72,1,1),'#fff'),[[.6,VOID],[1.4,DUSK],[1.95,'#6a5cc4']],{keep:.9}),tint(M(band(.72,1,1,.05),'#fff'),[[.6,DUSK],[1.3,'#7f78d8'],[1.95,'#e8dcff']],{keep:.8}));
    /* thorn on the outside of each tine */
    S.push(M(sheet([[[s*.225,y0+.18],[s*.25,y0+.36]],[[s*.33,y0+.36],[s*.30,y0+.42]],[[s*.355,y0+.56],[s*.353,y0+.56]]],[.045,.03,.003]),DUSK));});
  /* the eclipse: a black disc, a hard bright ring, flares that turn slowly */
  S.push(M(loft([{y:-.075,rx:.12,rz:.12},{y:-.045,rx:.185,rz:.185},{y:.045,rx:.185,rz:.185},{y:.075,rx:.12,rz:.12}],{n:12}),'#0c0b1e',{at:[0,Y,0],rot:[Math.PI/2,0,0],jit:.35}));
  const hoop=(R,w,d)=>bar(Array.from({length:17},(_,i)=>{const a=i/16*6.2832;return [Math.cos(a)*R,Math.sin(a)*R];}),w,d,{cap:false});
  S.push(shine(hoop(.200,.020,.052),HOT,{at:[0,Y,0]}),shine(gem(.042,1),'#ffffff',{at:[.135,Y+.145,.03],scale:[1,1,1.2]}));
  const fl=[];for(let i=0;i<12;i++){const a=i/12*6.2832,l=[.34,.15,.24,.13,.30,.17,.20][i%7],m=tint(shine(dart(.040,l,{k:.12,d:.5}),'#fff'),[[0,'#fff0b8'],[l*.45,FIRE],[l,PINK]],{keep:.45});fl.push(place(m,[-Math.sin(a)*.21,Math.cos(a)*.21,0],[0,0,a+.18]));}
  const cor=float([0,Y,0],{spin:.22},...fl);L.push(cor);
  /* hour marks of a dial that has come loose: a tilted ring of twelve around the blade */
  const H=[];for(let i=0;i<12;i++){const a=i/12*6.2832,b=i%3===0;H.push(mesh(loft([{y:b?-.085:-.045,rx:.022,rz:.011},{y:b?.085:.045,rx:.014,rz:.008}],{n:3,cap:false}),b?HOT:ICE,{kind:'glow',at:[Math.cos(a)*.43,0,Math.sin(a)*.43],rot:[0,-a+Math.PI/2,0]}));}
  H.push(shine(bar(Array.from({length:19},(_,i)=>{const a=i/18*6.2832;return [Math.cos(a)*.43,Math.sin(a)*.43];}),.006,.006,{cap:false}).rotateX(Math.PI/2),'#ffcf8a'));
  const dial=float([0,.86,0],{bob:[.86,.015,.35]},...H);dial.rotation.set(.80,0,.10);L.push(dial);
  /* the ringing: arcs that climb between the tines */
  const N=5,arcs=[];for(let i=0;i<N;i++){const w=.098,p=[[-w,-.050],[-w*.6,.005],[0,.028],[w*.6,.005],[w,-.050]];arcs.push(shine(bar(p,[.003,.009,.012,.009,.003],[.003,.010,.014,.010,.003]),'#ffe9a8'));}
  /* one mesh: the arcs are stacked at even steps, so moving by one step is an endless climb */
  const one=float([0,0,0],{},...arcs.map((m,i)=>{m.position.y=.72+i*.22;return m;}));L.push(one);
  S.push(shine(gem(.062,1.7),'#ffffff',{at:[0,1.86,0],scale:[.8,1,.8]}));
  /* what is left of the twin bells: two dark crescents that carry the fork */
  [1,-1].forEach(s=>S.push(M(bar([[s*.09,Y+.13],[s*.27,Y+.11],[s*.37,Y-.06],[s*.31,Y-.22]],[.055,.055,.042,.004],[.075,.06,.045,.004]),DUSK),M(bar([[s*.12,Y+.185],[s*.30,Y+.165],[s*.415,Y-.06],[s*.34,Y-.24]],[.013,.015,.013,.003],[.05,.045,.035,.003]),'#e9a24e'),M(bar([[s*.05,Y+.10],[s*.11,Y+.18],[s*.11,Y+.26]],[.05,.05,.04],[.05,.055,.05]),VOID)));
  S.push(...grip(-.30,.13,.058,{wrap:DUSK,trim:'#e9a24e'},{turns:4}),M(loft([{y:.12,rx:.06,rz:.06},{y:.17,rx:.095,rz:.095},{y:.24,rx:.06,rz:.06}],{n:6}),'#e9a24e'),M(shell([[.095,-.46],[.088,-.42],[.060,-.35],[.03,-.31]],{n:8,thick:.015}),'#e9a24e'),shine(gem(.040,1.3),PINK,{at:[0,-.47,0]}));
  const f=fx('stardust',{color:'#fff4d0',color2:'#ff6fa0',n:14,at:[0,1.15,0],size:[.6,1.4,.3],scale:.9,speed:.8,seed:3}),g=fx('sunray',{color:'#ffcf8a',color2:'#ff5f8f',n:7,at:[0,Y,0],scale:.72,alpha:.5,seed:9});L.push(f.o,g.o);
  /* as slim as the first one: planted beside him, so the armour stays in sight */
  const K=.66;L.forEach(m=>{m.position.multiplyScalar(K);m.scale.set(m.scale.x*K*.86,m.scale.y*K*1.0,m.scale.z*K*.86);});
  return wield({o:[place(group(S),null,null,[K*.86,K*1.08,K])],fl:L,hold:REST,ticks:[f.tick,g.tick,t=>{one.children[0].position.y=(t*.34%1)*.22;}]});}
