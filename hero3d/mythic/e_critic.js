/* Greaves of the Kind Voice: the porcelain has turned to pearl, the feathers to light. Each leg carries great wings in the colours of the northern lights,
   and the kind voice itself goes round the knees as a ring of soft notes. Effect: feathers of light. */
import {THREE,C,rng,geo,loft,plate,gem,mesh,group,place,PI,kit,lit,light,halo,live,swing,cut,star,HEART,paintBy,ramp,feather,grid,strip,sat,lerp,blend} from './g2.js';
import {TH,SH,G,legAt,tubeOf,shell,onLeg,pelvis} from './m_critic.js';import {fx} from '../fx.js';
const S={pearl:'#eef0fa',pearl2:'#c9c8ec',ink:'#4b3f86',ink2:'#332a63',gold:'#f0cd7e',mint:'#6ff0c8',lilac:'#c69bff',pink:'#ffb3e0',lo:'#3cc7ae',hi:'#e6fff4'};
export function build(o){const X=kit(o),{put,both}=X,M=mesh,aur=ramp([[0,'#ffffff'],[.30,'#c9fff0'],[.55,S.mint],[.80,'#8fa8ff'],[1,S.lilac]]);put('hips',pelvis(S.ink2));
  both((s,d,i)=>{const L='leg'+s,N='shin'+s,at=legAt(TH,d),as=legAt(SH,d);
    put(L,M(tubeOf(TH,[.10,-.08,-.24,-.40,-.54,-.65],.010,{n:9,d,jag:.008,seed:i+2}),S.ink,{grad:.3}),
      M(shell(TH,d,[[-.02,.026,.9,.03],[-.18,.052,1.2,0,.014],[-.36,.048,.70,-.09,.016]],{mid:.25}),S.pearl,{jit:.06}),M(shell(TH,d,[[-.345,.055,.76,-.094,.016],[-.378,.060,.70,-.098,.016]],{mid:.25,th:.03}),S.gold,G),
      M(shell(TH,d,[[-.34,.030,.95,-.04],[-.45,.046,.95,-.02,.012],[-.55,.038,.55,-.05,.012]],{mid:.05}),S.pearl2,{jit:.06}),
      /* the voice as a line of light that winds round the leg */
      lit(strip(at,Array.from({length:9},(_,k)=>[-1.4+k*.62,-.30-k*.034,k===0||k===8?.2:1]),.024,.072),S.mint,S.hi));
    /* knee: a star flower of pearl, a heart of mint light */
    const fl=[];for(let k=0;k<8;k++){const a=k/8*PI*2+PI/2,b=k%2===0;fl.push(place(group(M(cut(b?[[-.034,.02],[.034,.02],[.052,.10],[0,.225],[-.052,.10]]:[[-.030,.02],[.030,.02],[.046,.09],[0,.150],[-.046,.09]],.030,.01,[0,.09]),b?S.pearl:S.lilac,{seed:k,jit:.05,grad:0,rot:[-.20,0,0]})),[0,0,b?0:-.016],[0,0,a-PI/2]));}
    fl.push(M(cut(star(8,.116,.090),.035,.01),S.gold,G),lit(cut(HEART.map(p=>[p[0]*.165,p[1]*.165]),.060,.02),'#0f9a8c','#9ffbe0',{at:[0,.004,.030],spark:.8}),halo(.30,S.mint,.10,[0,0,.07]));
    put(N,onLeg(SH,d,group(fl),0,.03,.074,-.05),M(tubeOf(SH,[.07,-.06,-.17,-.28,-.36,-.50],.010,{n:9,d,jag:.006,seed:i+5}),S.ink2,{grad:.3}),
      M(shell(SH,d,[[-.10,.030,.70,.02,.010],[-.22,.042,.95,0,.026],[-.35,.038,.70,0,.020],[-.43,.030,.40,-.04,.014]],{mid:0}),S.pearl,{jit:.06}),M(shell(SH,d,[[-.02,.026,.75],[-.18,.032,.9],[-.36,.028,.6]],{mid:PI}),S.pearl2,{jit:.06}),
      M(shell(SH,d,[[-.13,.050,.80,-.045,.022],[-.158,.052,.80,-.05,.022]],{mid:0,th:.03}),S.gold,G),lit(strip(as,[[0,-.21,.3],[0,-.28,1],[0,-.38,.2]],.040,.074),S.lo,S.hi));
    /* two pairs of light wings a leg: long quills, gold shoulder */
    const fan=(n,l,w,a0,da,z,sd)=>Array.from({length:n},(_,k)=>{const q=l*(1-Math.abs(k-1.2)*.10),g=feather(q,w,{bend:.20,seed:sd+k,notch:.10});return place(group(lit(g,'#ffffff','#ffffff',{seed:k,spark:0,fn:(x,y)=>{const c=aur(sat(y/q)*.92+k*.03);return ['#'+c.clone().multiplyScalar(.52).getHexString(),'#'+c.getHexString()];}})),[0,0,z-.014*k],[0,0,-d*(a0+k*da)]);});
    const w=live([...fan(8,.82,.074,.52,.235,0,3),...fan(6,.48,.064,.62,.29,.026,20),M(cut(star(6,.070,.046),.035,.01),S.gold,{...G,at:[0,0,.05]}),lit(gem(.028,1.3),S.lo,'#ffffff',{at:[0,0,.082]})],[d*.190,.0,-.03],[.05,d*.36,0]);put(N,w.o);X.ticks.push(t=>{const b=Math.sin(t*1.2+i*.6);w.i.rotation.set(.04*b,d*.16*b,-d*.07*Math.sin(t*1.2+i*.6+.8));});
    /* ring of notes: small hearts and beads on a thin circle of light */
    const R=.262,ringG=geo(grid([-.006,.006].map(h=>Array.from({length:25},(_,k)=>{const a=k/24*PI*2;return [Math.cos(a)*R,h,Math.sin(a)*R];}))));const r=live([M(ringG,'#d8fff0',{kind:'glow'}),...Array.from({length:6},(_,k)=>{const a=k/6*PI*2,p=[Math.cos(a)*R,k%2?0:.004,Math.sin(a)*R];return k%2?lit(gem(.018,1.2),S.gold,'#fff6d8',{at:p}):lit(cut(HEART.map(q=>[q[0]*.062,q[1]*.062]),.02,.02),'#ff86c4','#ffe6f4',{at:p,rot:[0,PI/2-a,0]});})],[0,-.02,0],[.16,0,d*.14]);put(N,r.o);X.ticks.push(t=>{r.i.rotation.y=t*.45*d;r.i.position.y=.018*Math.sin(t*1.1+i);});
    X.fx(N,fx('feather',{color:'#f2fffb',color2:'#a99bff',n:4,at:[d*.28,.12,-.12],size:[.40,.20,.24],speed:.7,scale:.72,seed:3+i}));X.fx(N,fx('mote',{color:'#d6fff0',color2:'#d0a0ff',n:4,at:[0,0,0],r:.36,size:[.7,.5,.7],speed:.7,scale:.55,seed:8+i}));});
  return X.out(['thigh','shin','pelvis']);}
