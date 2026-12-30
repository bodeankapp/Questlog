/* The Deadline Drake's set: whoever wears it carries the living drake. In the breast its great eye looks round and blinks, black and crimson scales with fire in the seams, two wings raised high that burn at the edge, and its tail behind him. Crown piece: the drake's head (mythic/m_drake.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,paintBy,ramp,gem,plate,lerp,sat,pipe,hull,rng,blend,
  G,trunk,collar,skirts,buckle,hose,thigh,greave,onKnee,soleOf,shaft,under,hover,hornOf,flip,skull,byY,bar,blade,shine,line,sheet,grip,wield,float,legAt,TH,SH,fx} from './_kit.js';
const S={scale:'#b8281c',scale2:'#5a141a',dark:'#2c0c14',belly:'#dc9040',belly2:'#b86a2c',bone:'#ecdcb4',boneD:'#8a5a3a',gold:'#e6ab3e',cloth:'#3c0f16',ember:'#ff7a1e',hot:'#ffd36a'},M=mesh;
const HOT=[[0,S.boneD],[.25,S.bone],[.62,'#e8a04a'],[.82,'#ff6a1e'],[1,'#ffd36a']];
const SC=cut([[0,-.095],[.064,-.030],[.056,.05],[-.056,.05],[-.064,-.030]],.030,0,[0,-.030]);
/* the eye of the drake, looking along +z. R = half its width, h = how far it is open. ball = glowing iris, slit = the pupil, lids = scales round it */
const IRIS=ramp([[0,'#fff4b0'],[.38,'#ffd63e'],[.72,'#ff8c14'],[1,'#e2360a'],[1.35,'#8a120a']]);
const almond=(R,h,n=10)=>{const P=[];for(const s of [1,-1])for(let i=0;i<n;i++){const x=s*(1-2*i/n);P.push([x*R,s*h*R*(1-Math.pow(Math.abs(x),1.8))-x*R*0]);}return P;};
const ringsOf=(O,L)=>geo(L.slice(0,-1).flatMap(([a,za],k)=>{const [b,zb]=L[k+1];return O.flatMap((p,i)=>{const q=O[(i+1)%O.length],f=(e,s,z)=>[e[0]*s,e[1]*s,z],A=f(p,a,za),B=f(q,a,za),D=f(q,b,zb),E=f(p,b,zb);return a?[...A,...D,...B,...A,...E,...D]:[...A,...E,...D];});}));
export const ball=(R,h=.62)=>paintBy(ringsOf(almond(R,h),[[0,R*.42],[.34,R*.38],[.68,R*.24],[1,0]]),(x,y)=>IRIS(Math.hypot(x,y)/(R*.66)*(1+.10*Math.sin(Math.atan2(y,x)*14))),{kind:'glow',jit:.16,grad:0});
export const slit=(R,h=.62)=>[[.27,'#fff0a0',.455],[.185,'#1a0306',.495]].map(([w,c,z],i)=>M(geo([[0,1],[w,.40],[w,-.40],[0,-1],[-w,-.40],[-w,.40]].map(([x,y])=>[x*R,y*R*h*(i?.86:.93),R*z*(Math.abs(y)>.9?.52:1)]).flatMap((p,k,A)=>[0,0,R*(z+.035),...p,...A[(k+1)%6]])),c,{kind:'glow',jit:0,grad:0})).concat(M(gem(R*.085,1),'#fffbe0',{kind:'glow',at:[R*.17,R*.20,R*.42]}));
export const lids=(R,h=.62,c=S.scale2)=>M(ringsOf(almond(R,h),[[.97,R*.02],[1.13,R*.34],[1.36,R*.12],[1.50,-R*.25]]),c,{...G,jit:.18,grad:.3});
export const eye=(R,h,c)=>[ball(R,h),...slit(R,h),lids(R,h,c)];
/* tongues of fire along +y that lick. list of [x,y,z,height,width] */
const fire=L=>L.flatMap(([x,y,z,h,w],i)=>[['#e8380c',1,0],['#ff8a1c',.70,w*.42],['#ff8a1c',.70,-w*.42],['#ffe27a',.40,w*.72],['#ffe27a',.40,-w*.72]].map(([c,k,e],j)=>M(pipe([[x,y,z+e,w*.45*k],[x+w*.35*(i%2?1:-1),y+h*.32*k,z+e,w*k],[x-w*.25*(i%2?1:-1),y+h*.66*k,z+e,w*.55*k],[x+w*.30*(i%2?1:-1),y+h*k,z+e,0]],{n:4,seed:i,flat:.6}),c,{kind:'glow',jit:.06})));
/* rows of lapping scales on the torso: [y, how many, from, to] */
const coat=(rows,off=.05,k=1)=>rows.flatMap(([y,n,a0,a1,f=0],j)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*(n>1?i/(n-1):.5);return outward(M(SC,(i+j)%2?S.scale:S.scale2,{...G,seed:i+j*9,jit:.16,scale:k}),y,a,off+f,.20);}));
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.dark,sleeve:S.cloth,plate:S.scale2,plate2:S.dark,trim:null,belt:'#3a1a16'},{});
  /* fire behind the plates, amber belly plates down the middle, scales on both sides */
  put(T,M(arc([{y:.44,rx:.45,rz:.405},{y:.30,rx:.37,rz:.355},{y:.08,rx:.33,rz:.300}],{a0:-.62,a1:.62,n:4}),'#ff5a14',{kind:'glow',jit:.2}));
  [[.345,.170,.092],[.235,.150,.086],[.130,.130,.080]].forEach(([y,w,h],i)=>put(T,outward(M(cut([[-w*.72,-h*.52],[0,-h*.72],[w*.72,-h*.52],[w,h*.18],[w*.72,h*.52],[-w*.72,h*.52],[-w,h*.18]],.045,0,[0,-h*.12]),i%2?S.belly2:S.belly,{...G,seed:i,jit:.10,grad:.25}),y,0,i<1?.110:.080,.06)));
  put(T,...[1,-1].flatMap(d=>coat([[.70,3,d*.62,d*1.35,.03],[.58,3,d*.50,d*1.30,.045],[.46,3,d*.60,d*1.38,.04],[.33,3,d*.52,d*1.30],[.20,2,d*.60,d*1.10]],.045,1.18)),...coat([[.70,5,PI-.95,PI+.95,.03],[.56,4,PI-.8,PI+.8,.035],[.42,5,PI-.95,PI+.95,.02],[.28,4,PI-.8,PI+.8]],.045,1.15));
  collar(X,S.scale2,S.gold,{h:.99});
  /* the eye in the breast: it looks round, and now and then it blinks */
  {const R=.262,B=live([ball(R)],[0,.590,.425],[-.10,0,0]),P=live(slit(R),[0,.590,.425],[-.10,0,0]),dn=M(ringsOf(almond(R,.62),[[0,R*.30],[.5,R*.24],[1,-.01]]),S.dark,{...G,jit:.16});
    put(T,place(group(lids(R,.62,S.scale),dn,
      /* brow and lower lid: scales that lap outwards, bone at the corners */
      ...[-.72,-.36,0,.36,.72].flatMap(u=>[1,-1].map(q=>{const m=M(SC,Math.round(u*3)%2?S.scale:S.scale2,{...G,seed:u*9+q,jit:.16,scale:q>0?1.25:.95});m.position.set(u*R*1.32,q*R*(.62*(1-Math.pow(Math.abs(u),1.8))*1.36+.05),R*.14);m.rotation.set(-q*.45,0,(q>0?PI:0)-q*u*.75);return m;})),
      ...[1,-1].flatMap(d=>{const f=P=>d>0?P:flip(P);return [hornOf(f([[R*1.10,.05,.05,.040],[R*1.50,.12,.09,.032],[R*1.78,.27,.06,0]]),HOT,{n:5,seed:3}),hornOf(f([[R*1.10,-.05,.04,.030],[R*1.42,-.10,.07,.022],[R*1.60,-.20,.05,0]]),HOT,{n:4,seed:4})];}),halo(.52,'#ff5a14',.42,[0,0,-.02])),[0,.590,.425],[-.10,0,0]));
    put(T,B.o,P.o);X.ticks.push(t=>{const u=t%6.3,b=u>5.7?1-Math.sin((u-5.7)/.6*PI):1,e=.045*Math.sin(t*.9)+.040*Math.sin(t*.37+1);B.i.scale.y=Math.max(.04,b);P.i.scale.set(1+.22*Math.sin(t*.8),Math.max(.04,b),1);P.i.position.set(e,.012*Math.sin(t*.6),-Math.abs(e)*.12);});}
  /* shoulders: a brow of scales with three horns that curl up */
  both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2,a1:d*PI/2+2,n:6};
    [[-.13,.268,S.scale2],[-.05,.288,S.scale]].forEach(([y,r,c],k)=>put(j,M(arc([{y:y+.05,rx:r-.03},{y:y-.075,rx:r+.016,dip:.045},{y:y-.07,rx:r-.02,dip:.045}],{...A,teeth:.03}),c,{...G,grad:.3})));put(j,M(arc([{y:-.02,rx:.262},{y:-.17,rx:.272}],{...A,n:5}),'#ff5a14',{kind:'glow',jit:.2}));
    put(j,M(arc([{y:.235,rx:.05,x:-d*.10},{y:.190,rx:.185,x:-d*.04},{y:.075,rx:.290},{y:-.045,rx:.325,dip:.04},{y:-.04,rx:.27,dip:.04}],{...A,teeth:.035}),S.scale,{...G,jit:.15,grad:.3}),M(arc([{y:-.005,rx:.326,dip:.04},{y:-.055,rx:.340,dip:.045},{y:-.060,rx:.30,dip:.045}],A),S.gold,G));
    const f=P=>d>0?P:flip(P);put(j,hornOf(f([[.08,.17,.02,.078],[.30,.27,-.02,.068],[.47,.47,-.05,.044],[.45,.72,.02,0]]),HOT,{seed:3+i}),hornOf(f([[.20,.10,-.06,.052],[.40,.13,-.13,.042],[.54,.27,-.18,.026],[.56,.42,-.14,0]]),HOT,{seed:6+i}),hornOf(f([[.24,.03,.10,.040],[.38,.03,.16,.030],[.47,.13,.18,0]]),HOT,{seed:9+i}));
    /* forearm: scales, a gold ring and a spur at the elbow */
    const F='fore'+s,B={a0:d*PI/2-1.7,a1:d*PI/2+1.7,n:5};put(F,M(arc([{y:-.05,rx:.170},{y:-.25,rx:.158},{y:-.44,rx:.130}],{n:7}),S.dark),...[[.07,.180],[-.09,.188],[-.23,.172]].map(([y,r],k)=>M(arc([{y,rx:r},{y:y-.13,rx:r+.040-k*.008,dip:.03},{y:y-.125,rx:r-.01,dip:.03}],{...B,teeth:.03}),k%2?S.scale:S.scale2,{...G,grad:.3})),M(arc([{y:-.37,rx:.158},{y:-.395,rx:.186},{y:-.44,rx:.176},{y:-.445,rx:.13}],{n:7}),S.gold,G),
      hornOf(f([[.19,-.02,-.04,.036],[.28,.08,-.12,.026],[.31,.22,-.14,0]]),HOT,{seed:12+i,n:4}));});
  /* wings raised high over him: five fingers, skin that glows through and burns at the edge. They breathe */
  both((s,d,i)=>{const K=[.60,.60,-.10],W0=[.08,.02,-.06],tips=[[.46,1.42,-.06],[1.02,1.26,-.12],[1.30,.74,-.18],[1.25,.10,-.22],[.86,-.46,-.24],[.20,-.52,-.16]],D=p=>[d*p[0],...p.slice(1)],in0=[],out=[],vein=[];
    const skin=ramp([[0,'#2a0a14'],[.38,'#7a1418'],[.62,'#d63a14'],[.84,'#ff8c22'],[1,'#ffe07a']]),U=[0,.30,.58,.80,1],E=(k,q)=>{const a=tips[k],b=tips[k+1],w=.24*Math.sin(q*PI);return [0,1,2].map(c=>lerp(lerp(a[c],b[c],q),K[c],w));},P=(k,q,u)=>{const e=E(k,q);return D([lerp(K[0],e[0],u),lerp(K[1],e[1],u),lerp(K[2],e[2],u)-.07*Math.sin(u*PI)*Math.sin(q*PI)-(u>.99?.02:0)]);},n=4;
    for(let k=0;k<5;k++){for(let u=0;u<4;u++)for(let q=0;q<n;q++){const a=P(k,q/n,U[u]),b=P(k,(q+1)/n,U[u]),c=P(k,(q+1)/n,U[u+1]),e=P(k,q/n,U[u+1]);(u<2?in0:out).push(...a,...e,...c,...(u?[...a,...c,...b]:[]));}
      const z=[[.16,.5],[.34,.40],[.50,.58],[.70,.44],[.90,.52]].map(([u,q])=>P(k,q,u));for(let j=0;j<4;j++)vein.push(M(pipe([[...z[j],.013*(1-j*.2)],[...z[j+1],.010*(1-j*.22)]],{n:3}),'#ff7a1c',{kind:'glow'}));}
    const col=(x,y)=>skin(sat(Math.hypot(Math.abs(x)-K[0],y-K[1])/.78)),g=[paintBy(geo(in0),col,{jit:.14,grad:0}),paintBy(geo(out),col,{kind:'glow',jit:.13,grad:0}),...vein,
      M(pipe([[...D(W0),.075],[...D([.34,.22,-.02]),.066],[...D(K),.062]],{n:6}),S.scale2,{...G,jit:.14}),...[.2,.45,.7].map((u,k)=>M(SC,k%2?S.scale:'#8a1c1a',{...G,scale:1.15,at:[d*lerp(.12,.56,u),lerp(.06,.56,u),.055],rot:[0,0,-d*.8]})),
      ...tips.slice(0,5).map((a,k)=>paintBy(pipe([[...D(K),.042],[...D([lerp(K[0],a[0],.5),lerp(K[1],a[1],.5),lerp(K[2],a[2],.5)+.04]),.032],[...D(a.map((c,j)=>c+(c-K[j])*.07)),0]],{n:4,seed:k}),(x,y)=>new THREE.Color(blend(S.scale2,'#ffb45a',Math.hypot(x-d*K[0],y-K[1])/.75-.15)),{...G,jit:.12,grad:0})),
      hornOf([[...D(K),.058],[...D([.52,.84,.04]),.042],[...D([.36,.98,.12]),0]],HOT,{seed:20,n:5})];
    const w=live(g,[d*.14,.10,-.10]);w.o.userData.rigid=true;put('back',w.o);X.ticks.push(t=>{const k=Math.sin(t*1.15);w.i.rotation.set(-.06+.02*k,d*(.06+.11*k),d*(-.02+.040*k));});});
  /* the tail: round behind him to his left, a tongue of fire at the end */
  {const A=[[0,-.04,-.24,.125],[.05,-.36,-.56,.122],[.28,-.72,-.72,.105],[.58,-.90,-.66,.088]],B2=[[0,0,0,.088],[.24,-.02,.14,.070],[.40,.02,.36,.050],[.42,.10,.50,.032],[.40,.18,.54,.014]],c=(x,y,z)=>new THREE.Color(Math.sin(x*31+y*23+z*19)>0?S.scale2:'#8a1d1a'),
      sp=(L,k)=>L.slice(0,-1).flatMap((p,i)=>[.25,.75].map(u=>{const q=L[i+1],a=[0,1,2].map(j=>lerp(p[j],q[j],u)),r=lerp(p[3],q[3],u);return hornOf([[a[0],a[1]+r*.6,a[2]-r*.3*k,r*.42],[a[0]+.03,a[1]+r*1.6,a[2]-r*.9*k,r*.26],[a[0]+.02,a[1]+r*2.3,a[2]-r*1.1*k,0]],HOT,{n:4,seed:i});}));
    const b=live([paintBy(pipe(B2,{n:7,jag:.04}),c,{...G,jit:.13,grad:.1}),...sp(B2.slice(0,4),.6),...fire([[.40,.12,.54,.38,.080],[.34,.13,.52,.24,.050],[.46,.13,.54,.26,.050]]),halo(.26,'#ff6a1e',.55,[.40,.28,.52])],[.58,-.90,-.66]),a=live([paintBy(pipe(A,{n:7,jag:.04}),c,{...G,jit:.13,grad:.1}),...sp(A.slice(1),1),b.o],[0,0,0]);
    put('belt',a.o);X.ticks.push(t=>{a.i.rotation.y=.07*Math.sin(t*.9);b.i.rotation.y=.16*Math.sin(t*.9-.9);b.i.rotation.z=.08*Math.sin(t*1.3);});}
  put('back',...[[.22,-.05],[.05,-.075],[-.12,-.06]].map(([y,z],k)=>M(pipe([[0,y,z,.050],[0,y+.05,z-.10,.032],[0,y+.14,z-.17,0]],{n:4,flat:1.5}),k%2?S.gold:S.belly,{...G,grad:.4})));
  /* torn cloth, tassets of scales */
  skirts(X,[[1.25,1.0,.56],[-1.25,1.0,.62],[2.55,1.0,.62],[-2.55,1.0,.58]],[S.cloth,'#471014']);
  const tas=(a,rows)=>rows.forEach(([y,n,sp],j)=>{for(let i=0;i<n;i++){const A=a+(i-(n-1)/2)*sp,t=Math.min(1.25,-(y-.05)/.8),s=1-Math.pow(Math.max(0,1-t),1.7),m=M(SC,(i+j)%2?S.scale:S.scale2,{...G,seed:i+j*7,jit:.15,scale:1.42});m.position.set(Math.sin(A)*(.358+.2*s+.045),y,Math.cos(A)*(.275+.17*s+.045));m.rotation.order='YXZ';m.rotation.set(-.12,A,0);put('belt',m);}});
  [.80,-.80].forEach(a=>tas(a,[[-.30,1,.3],[-.20,2,.42],[-.08,3,.38]]));[1.95,-1.95].forEach(a=>tas(a,[[-.20,2,.42],[-.08,2,.42]]));
  [[-.13,.125],[-.27,.115],[-.41,.095],[-.54,.070]].forEach(([y,w],i)=>{const t=-(y)/.8,s=1-Math.pow(Math.max(0,1-t),1.7);put('belt',M(cut([[-w*.8,-.06],[0,-.095],[w*.8,-.06],[w,.03],[w*.8,.07],[-w*.8,.07],[-w,.03]],.034,0,[0,-.01]),i%2?S.belly2:S.belly,{...G,at:[0,y,.290+.17*s],rot:[-.16,0,0],seed:i}));});
  buckle(X,M(cut(star(7,.105,.066),.03,.02),S.gold,G),lit(gem(.045,1.3),'#ff4a10','#ffe08a',{at:[0,0,.030],scale:[1,1,.6]}));
  X.fx('back',fx('ember',{n:13,pts:[[1.38,.85,-.26],[-1.38,.85,-.26],[1.30,.20,-.30],[-1.30,.20,-.30],[.7,1.5,-.20],[-.7,1.5,-.20]],size:[.12,.16,.06],speed:.75,scale:.85,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
export function legs(o){const X=kit(o);hose(X,S.cloth,S.dark);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,at=legAt(TH,d);
    const sc=(y,a,k,c)=>{const m=M(SC,c,{...G,seed:k*3+i,jit:.15,scale:1.25});m.position.set(...at(a,y,.030));m.rotation.order='YXZ';m.rotation.set(.16,d*a,0);return m;};
    [-.50,-.39,-.28,-.17,-.06].forEach((y,j)=>{for(let k=0;k<4;k++)X.put(L,sc(y,-.55+k*.62+(j%2)*.30,k+j*4,(k+j*2)%3?S.scale2:S.scale));});
    /* knee: a smaller eye under two horns */
    X.put(N,onKnee(d,group(...eye(.112,.66,S.scale),hornOf([[-.105,.070,.01,.036],[-.165,.150,.03,.026],[-.150,.265,.075,0]],HOT,{n:5}),hornOf([[.105,.070,.01,.036],[.165,.150,.03,.026],[.150,.265,.075,0]],HOT,{n:5}),halo(.19,'#ff5a14',.35,[0,0,.0])),{off:.075}),
      hornOf((d>0?P=>P:flip)([[.13,.02,-.06,.044],[.25,.10,-.12,.034],[.32,.28,-.14,0]]),HOT,{seed:7+i,n:5}));
    /* fire between the scales of the thigh */
    X.put(L,thigh(d,[[-.02,.022,1.5,0],[-.52,.022,1.5,0]],'#ff5a14',{kind:'glow',jit:.2}));
    /* shin: amber belly plates between scales */
    X.put(N,greave(d,[[-.08,.026,1.15,0],[-.24,.040,1.25,0,.008],[-.42,.030,.9,0]],S.scale2),...[-.12,-.225,-.33].map((y,k)=>greave(d,[[y+.045,.052,.42,0,.012],[y-.055,.060,.46,-.030,.016]],k%2?S.belly2:S.belly,{th:.03})),
      hornOf((d>0?P=>P:flip)([[.13,-.10,-.10,.036],[.21,-.02,-.20,.026],[.23,.13,-.25,0]]),HOT,{seed:4+i,n:5}));});
  X.fx('hips',fx('ember',{n:5,at:[0,-.70,.05],size:[.9,.4,.4],speed:.6,scale:.55,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
/* dragon feet: three toes with hot claws, scales up the ankle, a spur */
export function boots(o){const X=kit(o);X.both((s,d,i)=>{const N='shin'+s,F='foot'+s,f=d>0?P=>P:flip,sec=(z,x,b,t)=>({z,h:[[.012,t],[x*.62,t-.020],[x,(b+t)/2],[x*.98,b]]});
    X.put(F,M(hull([sec(-.20,.105,-.165,.05),sec(-.05,.140,-.168,.10),sec(.10,.160,-.168,.045),sec(.22,.165,-.168,-.02)],{seed:2,jag:.03}),S.scale2,{jit:.15,grad:.35,...G}));
    [[-.115,.30,-.20,.056],[0,.345,0,.064],[.115,.30,.20,.056]].forEach(([x,z,a,w],k)=>X.put(F,M(pipe([[x*.8,-.055,z-.16,w*.95],[x,-.045,z-.02,w*1.08],[x+a*.10,-.085,z+.07,w*.80]],{n:5,seed:k}),k%2?S.scale:S.scale,{...G,jit:.14,grad:.3}),hornOf([[x+a*.08,-.080,z+.05,w*.72],[x+a*.18,-.085,z+.125,w*.50],[x+a*.24,-.165,z+.190,0]],[[0,S.boneD],[.35,S.bone],[.75,'#ff8a2e'],[1,S.hot]],{seed:k,n:5})));
    for(let r=0;r<3;r++)for(let k=0;k<3-r%2;k++)X.put(F,M(SC,(r+k)%2?S.scale:S.scale2,{...G,seed:r*3+k,scale:.92,at:[(k-(2-r%2)/2)*.085,.088-r*.045,.02+r*.082],rot:[-.95,0,0]}));
    X.put(F,hornOf([[0,.02,-.19,.044],[0,.07,-.30,.030],[0,.20,-.36,0]],HOT,{n:5}),under('#ff7a22',.42,.38));
    X.put(N,shaft([[-.60,.128,.138],[-.42,.158,.168],[-.22,.203,.209]],'#ff5a14',{kind:'glow',jit:.2}));
    /* the heels burn */
    {const f=live(fire([[d*.16,0,-.10,.50,.090],[-d*.02,-.02,-.16,.38,.075],[d*.24,-.01,.06,.36,.070],[-d*.13,-.02,-.06,.28,.055]]),[0,-.06,-.06],[-.30,0,-d*.22]);X.put(F,f.o);X.ticks.push(t=>f.i.scale.set(1+.06*Math.sin(t*9+i),1+.16*Math.sin(t*6.7+i*2)+.07*Math.sin(t*12+i),1));}
    X.put(F,...[-1,1].map(k=>M(pipe([[k*.03,.085,.06,.012],[k*.075,.045,.13,.014],[k*.045,.015,.20,.011],[k*.085,-.02,.26,0]],{n:3}),'#ffa62e',{kind:'glow'})));
    [[-.50,.155],[-.39,.176],[-.28,.198]].forEach(([y,r],j)=>{for(let k=0;k<7;k++){const a=(k+(j%2)*.5)/7*2*PI,m=M(SC,(k+j)%2?S.scale:S.scale2,{...G,seed:k+j*7,scale:1.28,jit:.15});m.position.set(Math.sin(a)*r,y,Math.cos(a)*(r+.006));m.rotation.order='YXZ';m.rotation.set(.12,a,0);X.put(N,m);}});
    X.put(N,M(arc([{y:-.225,rx:.212,rz:.218,dip:-.05},{y:-.170,rx:.240,rz:.246,dip:-.05},{y:-.165,rx:.19,rz:.20,dip:-.05}],{n:8}),S.gold,G),hornOf(f([[.20,-.22,-.03,.040],[.32,-.15,-.09,.030],[.38,.02,-.11,0]]),HOT,{seed:8+i,n:5}),hornOf(f([[.18,-.32,-.08,.032],[.28,-.28,-.16,.022],[.33,-.15,-.19,0]]),HOT,{seed:10+i,n:4}));});
  X.fx('root',fx('ember',{n:8,pts:[[.46,.05,.30],[-.50,.05,.12],[.44,.05,.02],[-.48,.05,-.18]],size:[.24,.04,.20],speed:.7,scale:.75,seed:8}));
  return X.out(['foot']);}
/* Duefang: a battle axe. Its two blades are the drake's wings, spread; his head sits between them and the fire runs along both edges */
export function weapon(o){const Q=[],H=[],L=[],Y=0;
  Q.push(M(pipe([[0,-.62,0,.040],[.010,-.2,0,.046],[-.008,.35,0,.048],[0,1.02,0,.060]],{n:6}),'#4a2a1e',{jit:.16}),...grip(-.24,.22,.060,{wrap:'#5a1a18',trim:S.gold},{turns:5}),...[.30].map(y=>M(loft([{y:y-.030,rx:.060,rz:.060},{y,rx:.076,rz:.076},{y:y+.030,rx:.060,rz:.060}],{n:7}),S.gold,G)),
    /* the end of the shaft: a claw */
    M(loft([{y:-.66,rx:.052,rz:.052},{y:-.58,rx:.072,rz:.072},{y:-.50,rx:.050,rz:.050}],{n:6}),S.gold,G),hornOf([[0,-.63,0,.052],[.015,-.74,0,.036],[.075,-.84,0,0]],HOT,{n:5}));
  /* a wing as a blade: from the shaft out, scalloped below, one long horn up and one down */
  const R=[[.030,.17,-.17,0],[.15,.17,-.20,0],[.30,.265,-.32,.03],[.405,.40,-.47,.045]],n=8,row=([x,a,b,bow])=>Array.from({length:n+1},(_,i)=>{const u=i/n;return [x+bow*Math.sin(u*PI),lerp(a,b,u)+(i===0||i===n?0:0)];});
  const edge=Array.from({length:n+1},(_,i)=>{const u=i/n;return [.41+.105*Math.sin(u*PI)-(i===0?.015:i===n?.030:0),lerp(.49,-.57,u)];});
  [1,-1].forEach(d=>{const f=r=>r.map(([x,y])=>[d*x,y+Y]),rows=[...R.map(row),edge].map(f),th=[.052,.046,.034,.024,.003];
    const body=M(sheet(rows.slice(0,4),th.slice(0,4)),'#fff',{...G,jit:.16,grad:.05,seed:3}),fire=ramp([[0,'#2c0b14'],[.45,'#4a0f18'],[.8,'#7d1a1a'],[1,'#c8401c']]);
    H.push(paintBy(body.geometry,(x,y)=>fire(sat(Math.abs(x)/.44)),{...G,jit:.15,grad:0}),paintBy(M(sheet(rows.slice(3),th.slice(3)),'#fff').geometry,(x,y)=>ramp([[0,S.bone],[.45,'#ffe6b0'],[1,'#ff9a35']])(sat(Math.abs(y-Y)/.52)),{...G,jit:.08,grad:0}));
    /* the fingers of the wing, bone that glows towards the edge */
    [[0,.0],[2,.02],[4,0],[6,-.02],[8,0]].forEach(([k],q)=>{const e=edge[k],m=row(R[2])[k];H.push(hornOf([[d*.03,Y+.10-.050*q,0,.034],[d*m[0],Y+m[1]*.96,0,.040],[d*e[0]*.985,Y+e[1]*.97,0,0]],[[0,S.boneD],[.5,S.bone],[.85,'#ff9a3a'],[1,S.hot]],{n:4,seed:q}));});
    /* embers behind the edge: thin line of light */
    H.push(byY(mesh(line(row(R[3]).map(([x,y],i)=>[d*x,Y+y,i===0||i===n?.3:1]),.019,.031),'#fff',{kind:'glow'}),[[Y-.5,'#ff5a14'],[Y,'#ffd76a'],[Y+.45,'#ff5a14']]));});
  /* his head looks out between the wings; a spine on top */
  H.push(place(group(...skull({scale:'#c23424',scale2:S.scale2,dark:S.dark},{len:.8}),...[1,-1].flatMap(d=>[lit(cut([[-.06,-.012],[0,-.034],[.062,.006],[.02,.032],[-.04,.022]].map(p=>[p[0]*d,p[1]]),.02),'#ff7a14','#fff0a0',{at:[d*.232,.492,.195],rot:[-.12,d*.95,-d*.10],scale:1.25}),hornOf((d>0?P=>P:flip)([[.16,.58,-.04,.080],[.30,.74,-.10,.066],[.36,.98,-.06,.040],[.28,1.16,.0,0]]),HOT,{seed:4}),M(pipe([[d*.10,.375,.42,.022],[d*.095,.29,.43,0]],{n:4}),S.bone),M(pipe([[d*.16,.375,.30,.022],[d*.155,.30,.31,0]],{n:4}),S.bone)])),[0,Y-.27,-.045],[.12,0,0],[.60,.60,.52]),
    M(loft([{y:Y-.24,rx:.072,rz:.072},{y:Y-.18,rx:.094,rz:.094},{y:Y+.12,rx:.090,rz:.090},{y:Y+.20,rx:.05,rz:.05}],{n:7}),S.scale2,G),place(group(M(cut(star(7,.105,.068),.03),S.gold,G),lit(gem(.052,1.2),'#ff4a10','#ffe89a',{at:[0,0,.030],scale:[1,1,.6]})),[0,Y-.02,-.105],[0,PI,0]));
  Q.push(place(group(H),[0,.80,0],null,.86));
  const Z=.80,k=.86,f=fx('ember',{n:14,pts:[[.50,0,0],[-.50,0,0],[.46,.35,0],[-.46,.35,0],[.44,-.42,0],[-.44,-.42,0]].map(([x,y])=>[x*k,Z+y*k,0]),size:[.06,.24,.05],speed:.8,scale:.85,seed:3});L.push(f.o);
  return wield({o:Q,fl:L,hold:{at:[-.79,1.44,.48],out:.70,el:[-1.1,1.15,-.6],dir:[-.02,1,.05],face:[-.05,0,1]},ticks:[f.tick]});}
/* the last egg: it hatches when you hand it in on time */
export function trinket(o){const X=kit(o),Q=[],E=[{y:-.185,r:.055},{y:-.150,r:.120},{y:-.070,r:.168},{y:.030,r:.166},{y:.120,r:.122},{y:.180,r:.060},{y:.200,r:.004}];
  Q.push(paintBy(loft(E.map(e=>({y:e.y,rx:e.r*.93,rz:e.r*.93})),{n:9,rot:.2}),(x,y)=>ramp([[0,'#ff4a10'],[.5,'#ff9a30'],[1,'#ffe59a']])(sat((y+.18)/.36)),{kind:'glow'}));
  /* shell of scales with gaps where the fire shows */
  [[-.120,.128,7],[-.045,.166,8],[.040,.160,8],[.112,.118,6]].forEach(([y,r,n],j)=>{for(let k=0;k<n;k++){if((k*3+j*5)%11===4||j===3&&k%2)continue;const a=(k+(j%2)*.5)/n*2*PI,m=M(SC,(k+j)%2?S.scale:S.scale2,{...G,seed:k+j*9,scale:[1.02,1.05,.9],jit:.16});m.position.set(Math.sin(a)*r,y,Math.cos(a)*r);m.rotation.order='YXZ';m.rotation.set(j<1?.5:j>2?-.55:-.05+.1*(1-j),a,PI);Q.push(m);}});
  /* a claw of gold holds it */
  for(let k=0;k<4;k++){const a=k/4*2*PI+.4,s=Math.sin(a),c=Math.cos(a);Q.push(M(pipe([[s*.03,-.255,c*.03,.030],[s*.150,-.205,c*.150,.026],[s*.205,-.080,c*.205,.018],[s*.185,.035,c*.185,0]],{n:4,seed:k}),S.gold,G));}
  Q.push(M(loft([{y:-.36,rx:.004,rz:.004},{y:-.29,rx:.045,rz:.045},{y:-.245,rx:.055,rz:.055}],{n:6}),S.gold,G),halo(.36,'#ff6a1e',.36,[0,.05,-.10],{n:14}));
  /* and today it hatches: head and wings of a very small drake */
  {const C2={scale:'#d8402a',scale2:'#9a2420',dark:'#5c1518'},h=group(...skull(C2,{len:.62}),M(hull([{z:-.05,h:[[.012,.36],[.20,.34],[.22,.24],[.14,.16]]},{z:.22,h:[[.012,.33],[.15,.31],[.16,.22],[.10,.17]]},{z:.40,h:[[.012,.30],[.08,.29],[.08,.24],[.05,.21]]}],{seed:3}),S.belly,G),...[1,-1].flatMap(d=>[place(group(...eye(.105,.90,C2.scale2)),[d*.235,.505,.17],[-.10,d*.85,0]),hornOf((d>0?P=>P:flip)([[.15,.58,-.04,.066],[.24,.74,-.14,.048],[.22,.92,-.18,0]]),HOT,{n:5})]));
    const b=live([M(pipe([[0,.08,-.02,.085],[0,.20,-.03,.066],[0,.30,.0,.060]],{n:6}),C2.scale,G),place(group(M(pipe([[0,.10,.055,.06],[0,.21,.035,.045],[0,.29,.055,.040]],{n:5}),S.belly,G))),place(h,[0,.145,-.015],[.10,0,0],.42)],[0,.0,0]);
    [1,-1].forEach(d=>{const K=[.13,.13],T2=[[.13,.33],[.28,.27],[.33,.12],[.24,-.02]],v=[],D=(p,z)=>[d*p[0],p[1],z];T2.slice(0,-1).forEach((a,k)=>{const b2=T2[k+1],m=[(a[0]+b2[0])/2*.86+K[0]*.14,(a[1]+b2[1])/2*.86+K[1]*.14];v.push(...D(K,0),...D(a,0),...D(m,-.02),...D(K,0),...D(m,-.02),...D(b2,0));});
      const w=live([paintBy(geo(v),(x,y)=>new THREE.Color(blend('#c0301c','#ffb040',Math.hypot(Math.abs(x)-.13,y-.13)/.20)),{kind:'glow',jit:.12,grad:0}),M(pipe([[0,.02,0,.026],[d*K[0],K[1],0,.020]],{n:4}),C2.scale2,G),...T2.map(a=>M(pipe([[...D(K,0),.016],[...D(a,0),0]],{n:3}),C2.scale2,G))],[d*.07,.13,-.05]);b.i.add(w.o);X.ticks.push(t=>{w.i.rotation.y=-d*(.25+.35*Math.sin(t*4.4));});});
    Q.push(b.o);X.ticks.push(t=>{b.i.rotation.y=.28*Math.sin(t*1.3);b.i.rotation.z=.07*Math.sin(t*2.1);});}
  hover(X,Q,{at:[.93,1.42,.24],turn:.6,scale:1.05});
  X.fx('root',fx('ember',{n:8,at:[.93,1.48,.24],size:[.30,.18,.26],speed:.75,scale:.75,seed:11}));
  return X.out([]);}
