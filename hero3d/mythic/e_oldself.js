/* Becoming, Unbound: the last weapon of the game, a greatsword for two hands. The core has opened; inside is a sky full of light. The swords you were have become the wings of its guard,
   and a broken halo turns behind them. Held like the first one (STAND in m_oldself.js): point down, both hands on the grip */
import {THREE,geo,loft,gem,mesh,group,place,plate,tint,float,dart,bar,sheet,blade,shine,line,grip,pipe,wield,fx} from './_forge.js';
import {PAST,STAND} from './m_oldself.js';
const STAR='#1c1f3d',MOON='#dfe8ff',WHITE='#ffffff',CY='#6fe6ff',VI='#a77bff',RO='#ff8fd0',AU='#ffd57a';
export function build(o){const S=[],L=[],M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  /* the opened blade: two halves of moon metal that meet again at the point */
  const F=[0,.10,.24,.46,.66,.80,1],Out=[.11,.195,.165,.175,.215,.175,0],In=[.030,.078,.080,.085,.105,.070,0],TH=[.06,.068,.062,.06,.056,.045,.003],y0=.34,len=1.39;
  const band=(s,k0,k1,z0,z1)=>{const v=[],P=(i,k,z)=>[s*(In[i]+(Out[i]-In[i])*k),y0+F[i]*len,TH[i]*z];for(let i=0;i<6;i++)[1,-1].forEach(q=>{const a=P(i,k0,z0*q),b=P(i+1,k0,z0*q),c=P(i+1,k1,z1*q),d=P(i,k1,z1*q);v.push(...a,...b,...c,...a,...c,...d);});return geo(v);};
  [1,-1].forEach(s=>S.push(tint(M(band(s,0,.55,.75,1),'#fff'),[[.4,'#2f2f78'],[1.1,'#7d8ae0'],[2.0,'#eef2ff']],{keep:.9}),tint(M(band(s,.55,1,1,.05),'#fff'),[[.4,'#b8862f'],[1.2,'#f5b942'],[2.0,'#ffe9a8']],{keep:.8})));
  /* the sky inside: from violet night to white, cut like a crystal */
  const heart=blade([[0,-.02,.02],[.10,-.080,.080],[.24,-.080,.080],[.46,-.090,.090],[.66,-.115,.115],[.80,-.070,.070],[.97,0,0]],{edge:'#fff',blade:'#fff'},{y:y0,len,t:.030,mid:.35,seed:5,kind:'glow'});
  S.push(tint(shine(heart[0].geometry,'#fff'),[[.45,'#4522c4'],[.8,'#8a4bff'],[1.15,'#ff5fb4'],[1.5,'#ffb03a'],[1.95,'#fff0b0']],{keep:.55}),tint(shine(heart[1].geometry,'#fff'),[[.45,'#2a7dff'],[.85,'#4fd8ff'],[1.2,'#e6c8ff'],[1.55,'#ffe6a8'],[1.95,WHITE]],{keep:.45}));
  /* stairs of light in the heart: every step so far */
  for(let i=0;i<6;i++){const y=.60+i*.145;S.push(mesh(line([[-.050-.004*i,y-.018,.5],[0,y+.018],[.050+.004*i,y-.018,.5]],.011,.040),WHITE,{kind:'glow'}));}
  /* wings: the five you were and the one you are, three to a side, longest on top */
  const old=(c,e,st,len,i)=>group(...blade(st,{blade:c,edge:e},{len,t:.034,mid:.5,seed:i*5+2})),shp=[[[0,-.045,.045],[.30,-.065,.065],[.36,-.03,.065],[.43,-.065,.065],[.80,-.06,.06],[1,.01,.01]],[[0,-.04,.04],[.25,-.080,.080],[.5,-.062,.062],[.74,-.078,.078],[1,0,0]],[[0,-.04,.04],[.14,-.092,.092],[.28,-.065,.065],[.62,-.085,.085],[1,0,0]],[[0,-.045,.045],[.22,-.055,.10],[.32,-.055,.06],[.55,-.06,.105],[.66,-.055,.065],[1,.04,.04]],[[0,-.04,.04],[.12,-.10,.10],[.26,-.08,.08],[.66,-.112,.112],[1,0,0]],[[0,-.03,.03],[.20,-.075,.075],[.60,-.095,.095],[1,0,0]]],
    side=(s,list)=>float([0,.27,-.03],{},...list.map(([i,a,l,r])=>{const c=PAST[i]||['#bfeeff','#ffffff'];return place(old(c[0],c[1],shp[i],l,i),[s*Math.sin(a)*r,Math.cos(a)*r,-.02*i%.03],[0,0,-s*a]);}));
  const WL=side(-1,[[4,1.42,.58,.14],[2,1.12,.38,.15],[0,1.72,.34,.14]]),WR=side(1,[[3,1.42,.58,.14],[1,1.12,.38,.15],[5,1.72,.34,.14]]);L.push(WL,WR);
  /* halo: three pieces of a ring with rungs, turning behind the wings */
  const H=[];for(let j=0;j<3;j++){const a0=j*2.0944+.25,p=Array.from({length:6},(_,i)=>{const a=a0+i/5*1.82;return [Math.cos(a)*.27,Math.sin(a)*.27];});H.push(M(bar(p,[.006,.022,.030,.030,.022,.006],.024),AU));for(let i=1;i<5;i+=1){const a=a0+i/5*1.82;H.push(M(dart(.020,i%2?.08:.05,{k:.2}),i%2?AU:MOON,{at:[Math.cos(a)*.28,Math.sin(a)*.28,0],rot:[0,0,a-Math.PI/2]}));}}
  const halo=float([0,.28,-.08],{spin:.28},...H);L.push(halo);
  /* guard: star metal collar around a white heart, six stones */
  S.push(M(plate([[0,.21],[.15,.06],[.13,-.10],[0,-.20],[-.13,-.10],[-.15,.06]],.20,{bevel:.04}),STAR,{at:[0,.25,0],jit:.3}),M(plate([[0,.165],[.115,.04],[.10,-.08],[0,-.155],[-.10,-.08],[-.115,.04]],.225,{bevel:.012}),AU,{at:[0,.25,0]}));
  [1,-1].forEach(z=>S.push(shine(gem(.088,1.35),WHITE,{at:[0,.255,z*.105],scale:[1,1,.55]}),mesh(line([[-.055,.255],[0,.255,1.4],[.055,.255]],.006,.158),CY,{kind:'glow'})));
  [1,-1].forEach(s=>S.push(M(bar([[s*.10,.22],[s*.26,.19],[s*.40,.20],[s*.50,.29]],[.050,.044,.030,.003],[.06,.05,.035,.003]),STAR,{jit:.3}),M(bar([[s*.10,.165],[s*.27,.135],[s*.42,.150],[s*.545,.28]],[.012,.014,.012,.002],[.045,.04,.03,.002]),AU)));
  S.push(...grip(-.47,-.13,.054,{wrap:'#3a3a78',trim:AU},{turns:4}),...grip(-.105,.12,.056,{wrap:'#3a3a78',trim:AU},{turns:4}),M(loft([{y:-.56,rx:.05,rz:.05},{y:-.51,rx:.082,rz:.082},{y:-.46,rx:.056,rz:.056}],{n:7}),AU),shine(gem(.066,1.5),CY,{at:[0,-.61,0]}));
  const f=fx('stardust',{color:'#ffffff',color2:'#a77bff',n:18,at:[0,.95,0],size:[.6,1.3,.3],scale:1,speed:.8,seed:12}),g=fx('shard',{color:'#d9c2ff',color2:'#7fdcff',n:5,at:[0,1.0,0],size:[.75,.5,.6],scale:.55,speed:1.1,seed:5});L.push(f.o,g.o);
  return wield({o:S,fl:L,lock:true,hold:STAND,ticks:[f.tick,g.tick,t=>{const k=Math.sin(t*1.05);WL.children[0].rotation.z=.045*k;WR.children[0].rotation.z=-.045*k;}]});}
