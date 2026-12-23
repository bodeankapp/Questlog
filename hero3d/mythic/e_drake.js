/* Crown of Deadlines Kept: the drake has become a dragon of the night sky. Six swept horns of star metal form the crown, small wings open at the temples
   and behind the head turns a clock of light whose twelve hours are all won. Effect: stardust falls from the wings. */
import {THREE,C,rng,geo,plate,box,gem,mesh,group,place,PI,kit,pipe,lit,light,halo,live,cut,star,paintBy,ramp,blend,grid} from './g2.js';
import {hoodAndEyes,hornOf,flip,skull} from './m_drake.js';import {fx} from '../fx.js';
const S={scale:'#2f4a9c',scale2:'#22306f',dark:'#141a42',belly:'#7fa8ff',bone:'#dfe6f4',gold:'#f2c65c',lo:'#3f7dff',hi:'#dff4ff'};
export function build(o){const X=kit(o),{put}=X,H='head',M=mesh,E=hoodAndEyes(o,4,'#1f2a5e');put(H,E.head);X.ticks.push(E.tick);const Q=[...skull(S,{len:1.12})];
  const star4=(s,at,rot)=>M(cut(star(4,s,s*.3),.004,0),'#ffffff',{kind:'glow',at,rot});
  [1,-1].forEach((d,i)=>{const f=P=>d>0?P:flip(P);
    Q.push(M(pipe(f([[.08,.548,.265,.012],[.170,.566,.215,.040],[.268,.560,.10,.046],[.34,.64,-.08,.004]]),{n:5,seed:3}),S.gold,{kind:'metal',jit:.12}),lit(plate([[-.075,-.012],[-.01,-.034],[.075,.004],[.03,.030],[-.045,.022]].map(p=>[p[0]*d,p[1]]).sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0])),.03),'#58b4ff','#ffffff',{at:[d*.232,.492,.195],rot:[-.12,d*.95,-d*.10],spark:.6}));
    /* gold line along the jaw, small teeth */
    Q.push(M(pipe(f([[.262,.388,.13,.014],[.205,.376,.255,.016],[.150,.366,.37,.016],[.115,.362,.46,.015],[.02,.360,.545,.012]]),{n:4}),S.gold,{kind:'metal'}));[[.05,.535,.055],[.112,.465,.070],[.150,.375,.045],[.195,.27,.055]].forEach(([x,z,l],k)=>Q.push(M(pipe([[d*x,.362,z,.019],[d*x*.99,.362-l,z+.004,0]],{n:4,seed:k}),S.bone,{grad:.3})));
    Q.push(M(pipe(f([[.285,.40,-.02,.050],[.294,.26,.04,.048],[.272,.13,.13,.038],[.230,.055,.225,.018],[.195,.055,.285,0]]),{n:6,flat:.7,seed:7}),S.scale,{jit:.16,grad:.35}));
    /* three horns a side: a crown of star metal, light in the tips */
    const hot=[[0,'#6f7fae'],[.3,S.bone],[.66,'#b9d8ff'],[.86,'#6fc0ff'],[1,'#ffffff']];
    Q.push(hornOf(f([[.10,.62,-.05,.058],[.19,.83,-.12,.048],[.25,1.06,-.12,.032],[.22,1.30,-.02,0]]),hot,{seed:3+i}),hornOf(f([[.20,.57,-.08,.062],[.38,.72,-.19,.052],[.52,.93,-.21,.034],[.55,1.16,-.10,0]]),hot,{seed:5+i}),hornOf(f([[.255,.46,-.12,.050],[.44,.50,-.25,.040],[.62,.62,-.29,.024],[.70,.80,-.22,0]]),hot,{seed:7+i,n:5}));});
  /* scales, stars between them */
  const sc=cut([[0,-.090],[.064,-.025],[.056,.05],[-.056,.05],[-.064,-.025]].reverse().reverse(),.030,0,[0,-.030]);[[.40,.262,.262,7],[.30,.268,.268,8],[.20,.262,.262,7],[.115,.235,.245,6]].forEach(([y,rx,rz,n],j)=>{for(let i=0;i<n;i++){const a=PI+(i-(n-1)/2)*.42,k=(i*3+j*5)%7===0;Q.push(place(group(M(sc,(i+j)%2?S.scale:S.scale2,{seed:i+j*9,jit:.16,rot:[.22,0,0]}),k?star4(.032,[0,-.01,.022]):null),[Math.sin(a)*rx,y,Math.cos(a)*rz],[0,a,0]));}});
  [[.655,-.06,.16,-.45],[.645,-.17,.19,-.95],[.575,-.265,.17,-1.35],[.46,-.31,.14,-1.75],[.33,-.315,.10,-2.0]].forEach(([y,z,l,a],i)=>Q.push(lit(pipe([[0,0,0,.034],[0,l*.5,-.008,.026],[0,l,-.03,0]],{n:4,flat:1.7}),S.lo,S.hi,{at:[0,y,z],rot:[a,0,0]})));
  /* star of the finished day on the brow, constellation over the snout */
  Q.push(M(cut(star(8,.105,.05),.03,.02),S.gold,{kind:'metal',at:[0,.555,.245],rot:[-.55,0,0]}),lit(cut(star(4,.085,.030),.045,.0),'#7fc4ff','#ffffff',{at:[0,.562,.262],rot:[-.55,0,0]}),star4(.022,[.05,.478,.375],[-1.0,.3,0]),star4(.017,[-.045,.480,.41],[-1.0,-.3,0]),star4(.018,[.015,.475,.455],[-1.1,0,0]));
  put(H,group(Q));
  /* wings at the temples: three bones, skin like the evening sky. They breathe */
  [1,-1].forEach((d,i)=>{const R=[.0,.0],tip=[[.10,.30,-.05],[.42,.34,-.16],[.50,.10,-.20],[.40,-.12,-.20],[.20,-.20,-.13]],dip=[[.24,.24,-.10],[.38,.17,-.16],[.36,-.02,-.17],[.25,-.12,-.14]],root=[0,0,0],v=[];const L=[];tip.forEach((p,k)=>{L.push(p);if(dip[k])L.push(dip[k]);});const D=p=>[p[0]*d,p[1],p[2]];for(let k=0;k<L.length-1;k++){const m=q=>q.map(a=>a*.5);v.push(...root,...D(m(L[k])),...D(m(L[k+1])),...D(m(L[k])),...D(L[k]),...D(L[k+1]),...D(m(L[k])),...D(L[k+1]),...D(m(L[k+1])));}
    const sk=ramp([[0,S.dark],[.35,'#2c3f9a'],[.70,'#7a5fd0'],[1,'#ff9fc4']]);const w=live([paintBy(geo(v),(x,y)=>sk(Math.hypot(x,y)/.50),{jit:.12,grad:0}),...tip.map((p,k)=>M(pipe([[0,0,0,.020],[p[0]*.5*d,p[1]*.52,p[2]*.5+.012,.017],[p[0]*1.05*d,p[1]*1.05,p[2],0]],{n:4,seed:k}),S.gold,{kind:'metal'})),...[[.22,.10],[.31,.0],[.24,.20]].map(([x,y])=>star4(.020,[d*x,y,-.06],[0,d*.35,0]))],[d*.285,.36,-.06]);
    put(H,w.o);X.ticks.push(t=>{const b=Math.sin(t*1.5);w.i.rotation.set(0,d*(.10+.16*b),d*(.05*b));});});
  /* the clock behind the head */
  const ringG=(a,b)=>geo(grid([a,b].map(r=>Array.from({length:37},(_,i)=>{const q=i/36*PI*2;return [Math.cos(q)*r,Math.sin(q)*r,0];})))),K=[M(ringG(.555,.580),S.gold,{kind:'glow'}),M(ringG(.425,.434),'#ffe7a8',{kind:'glow'})];for(let i=0;i<12;i++){const a=i/12*PI*2,b=i%3===0;K.push(b?lit(cut(star(4,.075,.024),.02,.02),S.gold,'#fffbe0',{at:[Math.cos(a)*.60,Math.sin(a)*.60,0]}):M(plate([[-.010,-.04],[.010,-.04],[.013,.03],[0,.05],[-.013,.03]],.012),'#ffe08a',{kind:'glow',at:[Math.cos(a)*.500,Math.sin(a)*.500,0],rot:[0,0,a-PI/2]}));}
  const c=live(K),h1=live([M(plate([[-.012,.10],[.012,.10],[.020,.33],[0,.41],[-.020,.33]],.010),'#fff3c4',{kind:'glow'}),M(plate([[-.010,-.02],[.010,-.02],[.018,.22],[0,.30],[-.018,.22]],.010),S.gold,{kind:'glow',rot:[0,0,-1.05],at:[.0,.0,.004]}),(()=>{const v=[];for(let i=0;i<20;i++){const a=i/20*PI*2,b=(i+1)/20*PI*2,p=(q,r,e)=>[Math.cos(q)*r,Math.sin(q)*r,-.01,e];v.push(p(a,.565,.5),p(a,.22,0),p(b,.22,0),p(a,.565,.5),p(b,.22,0),p(b,.565,.5));}return light(v,'#7a8cff',.45);})()]);
  /* with the Heartstone of the Wide Door its ring of standing stones already is the clock */
  const ch=o.eq&&o.eq.chest;if(!(ch&&ch.id==='e_golem')){const cl=group(c.o,h1.o);cl.position.set(0,.55,-.42);cl.rotation.x=-.10;cl.userData.live=true;put(H,cl);X.ticks.push(t=>{c.i.rotation.z=-t*.10;h1.i.rotation.z=-.04*Math.sin(t*.5);});}
  X.fx(H,fx('stardust',{color:'#ffffff',color2:'#7f9bff',n:18,pts:[[.72,.62,-.22],[-.72,.62,-.22],[.55,1.10,-.12],[-.55,1.10,-.12],[.6,.25,-.25],[-.6,.25,-.25]],size:[.10,.10,.08],speed:.8,seed:9}));
  return X.out(['hair']);}
