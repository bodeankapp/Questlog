/* The Deadline Drake's set: crimson scales, a belly of amber plates, bone horns that still glow and the drake's own wings for a cape. Crown piece: the drake's head (mythic/m_drake.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,paintBy,ramp,gem,plate,lerp,sat,pipe,hull,rng,blend,
  G,trunk,collar,skirts,buckle,hose,thigh,greave,onKnee,soleOf,shaft,under,hover,hornOf,flip,skull,byY,bar,blade,shine,line,sheet,grip,wield,float,legAt,TH,SH,fx} from './_kit.js';
const S={scale:'#b52a20',scale2:'#841b1d',dark:'#4a1119',belly:'#dc9040',belly2:'#b86a2c',bone:'#ecdcb4',boneD:'#8a5a3a',gold:'#e6ab3e',cloth:'#5c1518',ember:'#ff7a1e',hot:'#ffd36a'},M=mesh;
const HOT=[[0,S.boneD],[.25,S.bone],[.62,'#e8a04a'],[.82,'#ff6a1e'],[1,'#ffd36a']];
const SC=cut([[0,-.095],[.064,-.030],[.056,.05],[-.056,.05],[-.064,-.030]],.030,0,[0,-.030]);
/* rows of lapping scales on the torso: [y, how many, from, to] */
const coat=(rows,off=.05,k=1)=>rows.flatMap(([y,n,a0,a1,f=0],j)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*(n>1?i/(n-1):.5);return outward(M(SC,(i+j)%2?S.scale:S.scale2,{...G,seed:i+j*9,jit:.16,scale:k}),y,a,off+f,.20);}));
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.dark,sleeve:S.cloth,plate:S.scale2,plate2:S.dark,trim:null,belt:'#3a1a16'},{});
  /* amber belly plates down the middle, scales on both sides */
  [[.745,.135,.115],[.635,.165,.120],[.515,.170,.118],[.395,.155,.112],[.275,.140,.100],[.160,.125,.092]].forEach(([y,w,h],i)=>put(T,outward(M(cut([[-w*.72,-h*.52],[0,-h*.72],[w*.72,-h*.52],[w,h*.18],[w*.72,h*.52],[-w*.72,h*.52],[-w,h*.18]],.045,0,[0,-h*.12]),i%2?S.belly2:S.belly,{...G,seed:i,jit:.10,grad:.25}),y,0,i<2?.045:i<4?.098:.062,i===0?-.50:i===1?-.18:.10)));
  put(T,...[1,-1].flatMap(d=>coat([[.70,3,d*.62,d*1.35,.03],[.58,3,d*.50,d*1.30,.045],[.46,3,d*.60,d*1.38,.04],[.33,3,d*.52,d*1.30],[.20,2,d*.60,d*1.10]],.045,1.18)),...coat([[.70,5,PI-.95,PI+.95,.03],[.56,4,PI-.8,PI+.8,.035],[.42,5,PI-.95,PI+.95,.02],[.28,4,PI-.8,PI+.8]],.045,1.15));
  collar(X,S.scale2,S.gold,{h:.99});
  /* the heart fire behind the top plate */
  put(T,place(group(M(cut(star(6,.092,.060),.03,.02),S.gold,G),lit(gem(.056,1.15),'#ff4a10','#ffe89a',{at:[0,0,.030],scale:[1,1,.6]}),halo(.24,'#ff6a1e',.30,[0,0,.0])),[0,.655,.425],[-.22,0,0]));
  /* shoulders: a brow of scales with three horns that curl up */
  both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2,a1:d*PI/2+2,n:6};
    [[-.13,.268,S.scale2],[-.05,.288,S.scale]].forEach(([y,r,c],k)=>put(j,M(arc([{y:y+.05,rx:r-.03},{y:y-.075,rx:r+.016,dip:.045},{y:y-.07,rx:r-.02,dip:.045}],{...A,teeth:.03}),c,{...G,grad:.3})));
    put(j,M(arc([{y:.235,rx:.05,x:-d*.10},{y:.190,rx:.185,x:-d*.04},{y:.075,rx:.290},{y:-.045,rx:.325,dip:.04},{y:-.04,rx:.27,dip:.04}],{...A,teeth:.035}),S.scale,{...G,jit:.15,grad:.3}),M(arc([{y:-.005,rx:.326,dip:.04},{y:-.055,rx:.340,dip:.045},{y:-.060,rx:.30,dip:.045}],A),S.gold,G));
    const f=P=>d>0?P:flip(P);put(j,hornOf(f([[.10,.17,-.02,.066],[.30,.28,-.08,.058],[.44,.47,-.12,.038],[.43,.68,-.06,0]]),HOT,{seed:3+i}),hornOf(f([[.20,.10,-.06,.052],[.40,.13,-.13,.042],[.54,.27,-.18,.026],[.56,.42,-.14,0]]),HOT,{seed:6+i}),hornOf(f([[.24,.03,.10,.040],[.38,.03,.16,.030],[.47,.13,.18,0]]),HOT,{seed:9+i}));
    /* forearm: scales, a gold ring and a spur at the elbow */
    const F='fore'+s,B={a0:d*PI/2-1.7,a1:d*PI/2+1.7,n:5};put(F,M(arc([{y:-.05,rx:.170},{y:-.25,rx:.158},{y:-.44,rx:.130}],{n:7}),S.dark),...[[.07,.180],[-.09,.188],[-.23,.172]].map(([y,r],k)=>M(arc([{y,rx:r},{y:y-.13,rx:r+.040-k*.008,dip:.03},{y:y-.125,rx:r-.01,dip:.03}],{...B,teeth:.03}),k%2?S.scale:S.scale2,{...G,grad:.3})),M(arc([{y:-.37,rx:.158},{y:-.395,rx:.186},{y:-.44,rx:.176},{y:-.445,rx:.13}],{n:7}),S.gold,G),
      hornOf(f([[.19,-.02,-.04,.036],[.28,.08,-.12,.026],[.31,.22,-.14,0]]),HOT,{seed:12+i,n:4}));});
  /* wings: folded, arm bone up over the shoulder, fingers down like a cloak; they breathe */
  both((s,d,i)=>{const f=P=>d>0?P:flip(P),K=[.80,.74,-.22],W=[.10,.02,-.10],tips=[[1.24,.16,-.22],[1.06,-.46,-.34],[.66,-.96,-.42],[.16,-1.14,-.38]],v=[],ed=[],col=[];
    const pt=(a,b,u,sag)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-0,lerp(a[2],b[2],u)-sag*Math.sin(u*PI)];
    const mem=paintBy(geo(tips.flatMap((a,k)=>{if(k===tips.length-1)return [];const b=tips[k+1],q=[],n=4;const m=[(a[0]+b[0])/2-.07,(a[1]+b[1])/2+.15,(a[2]+b[2])/2+.03];for(let u=0;u<n;u++){const t0=u/n,t1=(u+1)/n,A0=pt(K,a,t0,.05),A1=pt(K,a,t1,.05),M0=pt(K,m,t0,-.03),M1=pt(K,m,t1,-.03),B0=pt(K,b,t0,.05),B1=pt(K,b,t1,.05);if(u)q.push(A0,A1,M1,A0,M1,M0,M0,M1,B1,M0,B1,B0);else q.push(A0,A1,M1,M0,M1,B1);}return q.flat();}).concat([...K,...tips[3],...W,...W,...tips[3],0*d+.02,-.55,-.20])),(x,y)=>ramp([[0,'#5a1016'],[.45,'#a8261c'],[.8,'#e2602a'],[1,'#ffae4a']])(sat((.55-y)/1.6)),{jit:.13,grad:0});
    const bones=[[...W,.05],[.44,.46,-.22,.046],[...K,.050]];
    const g=group(d>0?mem:place(group(mem),null,null,[-1,1,1]),paintBy(pipe(f(bones),{n:5}),()=>new THREE.Color(S.scale2),{...G,jit:.14}),...tips.map((a,k)=>paintBy(pipe(f([[...K,.036],[...pt(K,a,.5,.05),.026],[...a,0]]),{n:4,seed:k}),(x,y)=>new THREE.Color(blend(S.scale2,S.belly,(.6-y)/1.7)),{...G,jit:.12})),hornOf(f([[...K,.046],[.86,.92,-.18,.030],[.80,1.10,-.06,0]]),HOT,{seed:20,n:5}));
    const w=live([g],[0,.12,-.02]);put('back',w.o);X.ticks.push(t=>{const k=Math.sin(t*1.15);w.i.rotation.set(.02*k,d*(-.12+.10*k),d*(.05+.045*k));});});
  put('back',...[[.22,-.05],[.05,-.075],[-.12,-.06]].map(([y,z],k)=>M(pipe([[0,y,z,.050],[0,y+.05,z-.10,.032],[0,y+.14,z-.17,0]],{n:4,flat:1.5}),k%2?S.gold:S.belly,{...G,grad:.4})));
  /* torn cloth, tassets of scales */
  skirts(X,[[1.25,1.0,.56],[-1.25,1.0,.62],[2.55,1.0,.62],[-2.55,1.0,.58]],[S.cloth,'#471014']);
  const tas=(a,rows)=>rows.forEach(([y,n,sp],j)=>{for(let i=0;i<n;i++){const A=a+(i-(n-1)/2)*sp,t=Math.min(1.25,-(y-.05)/.8),s=1-Math.pow(Math.max(0,1-t),1.7),m=M(SC,(i+j)%2?S.scale:S.scale2,{...G,seed:i+j*7,jit:.15,scale:1.42});m.position.set(Math.sin(A)*(.358+.2*s+.045),y,Math.cos(A)*(.275+.17*s+.045));m.rotation.order='YXZ';m.rotation.set(-.12,A,0);put('belt',m);}});
  [.80,-.80].forEach(a=>tas(a,[[-.30,1,.3],[-.20,2,.42],[-.08,3,.38]]));[1.95,-1.95].forEach(a=>tas(a,[[-.20,2,.42],[-.08,2,.42]]));
  [[-.13,.125],[-.27,.115],[-.41,.095],[-.54,.070]].forEach(([y,w],i)=>{const t=-(y)/.8,s=1-Math.pow(Math.max(0,1-t),1.7);put('belt',M(cut([[-w*.8,-.06],[0,-.095],[w*.8,-.06],[w,.03],[w*.8,.07],[-w*.8,.07],[-w,.03]],.034,0,[0,-.01]),i%2?S.belly2:S.belly,{...G,at:[0,y,.290+.17*s],rot:[-.16,0,0],seed:i}));});
  buckle(X,M(cut(star(7,.105,.066),.03,.02),S.gold,G),lit(gem(.045,1.3),'#ff4a10','#ffe08a',{at:[0,0,.030],scale:[1,1,.6]}));
  X.fx('back',fx('ember',{n:13,pts:[[.98,.08,-.26],[-.98,.08,-.26],[.84,-.45,-.34],[-.84,-.45,-.34],[.5,-.85,-.40],[-.5,-.85,-.40]],size:[.12,.16,.06],speed:.75,scale:.85,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
export function legs(o){const X=kit(o);hose(X,S.cloth,S.dark);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,at=legAt(TH,d);
    const sc=(y,a,k,c)=>{const m=M(SC,c,{...G,seed:k*3+i,jit:.15,scale:1.25});m.position.set(...at(a,y,.030));m.rotation.order='YXZ';m.rotation.set(.16,d*a,0);return m;};
    [-.50,-.39,-.28,-.17,-.06].forEach((y,j)=>{for(let k=0;k<4;k++)X.put(L,sc(y,-.55+k*.62+(j%2)*.30,k+j*4,(k+j)%2?S.scale:S.scale2));});
    /* knee: the drake's brow with one horn, eye lit */
    X.put(N,onKnee(d,group(M(cut([[0,-.135],[.085,-.06],[.120,.045],[.055,.105],[-.055,.105],[-.120,.045],[-.085,-.06]],.075,0,[0,-.02]),S.scale,{...G,jit:.13,grad:.2}),M(cut([[0,-.05],[.035,0],[0,.045],[-.035,0]],.022),'#ffb347',{kind:'glow',at:[0,-.002,.068]}),hornOf([[-.085,.075,.01,.030],[-.120,.150,.015,.020],[-.105,.235,.045,0]],HOT,{n:4}),hornOf([[.085,.075,.01,.030],[.120,.150,.015,.020],[.105,.235,.045,0]],HOT,{n:4})),{off:.055}));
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
    X.put(N,shaft([[-.60,.125,.135],[-.42,.155,.165],[-.22,.200,.206]],S.dark));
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
  [[-.120,.128,7],[-.045,.166,8],[.040,.160,8],[.120,.112,6]].forEach(([y,r,n],j)=>{for(let k=0;k<n;k++){if((k*3+j*5)%11===4)continue;const a=(k+(j%2)*.5)/n*2*PI,m=M(SC,(k+j)%2?S.scale:S.scale2,{...G,seed:k+j*9,scale:[1.02,1.05,.9],jit:.16});m.position.set(Math.sin(a)*r,y,Math.cos(a)*r);m.rotation.order='YXZ';m.rotation.set(j<1?.5:j>2?-.55:-.05+.1*(1-j),a,PI);Q.push(m);}});
  /* a claw of gold holds it, two little horns have come through */
  for(let k=0;k<4;k++){const a=k/4*2*PI+.4,s=Math.sin(a),c=Math.cos(a);Q.push(M(pipe([[s*.03,-.255,c*.03,.030],[s*.150,-.205,c*.150,.026],[s*.205,-.080,c*.205,.018],[s*.185,.035,c*.185,0]],{n:4,seed:k}),S.gold,G));}
  Q.push(M(loft([{y:-.36,rx:.004,rz:.004},{y:-.29,rx:.045,rz:.045},{y:-.245,rx:.055,rz:.055}],{n:6}),S.gold,G),...[1,-1].map(d=>hornOf((d>0?P=>P:flip)([[.055,.150,.04,.028],[.105,.225,.05,.020],[.095,.320,.075,0]]),HOT,{n:5})),halo(.34,'#ff6a1e',.36,[0,0,-.10],{n:14}));
  hover(X,Q,{at:[.93,1.42,.24],turn:.6,scale:1.05});
  X.fx('root',fx('ember',{n:8,at:[.93,1.48,.24],size:[.30,.18,.26],speed:.75,scale:.75,seed:11}));
  return X.out([]);}
