/* The Dawnbreaker's set: whoever wears it is the firebird that brings the morning. Two great wings that run from night to daylight, a beaked helm with a burning crest, copper, and a sun in the breast. Crown piece: Dawnbreaker (mythic/m_snooze.js). */
import {legAt,TH,THREE,hull,geo,loft,mesh,group,place,PI,kit,arc,arms,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,box,plate,ring,lerp,sat,
  G,trunk,collar,vambrace,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,TOES,footOf,instep,soleOf,shaft,under,hover,hoodAndEyes,turned,byY,dart,shine,line,fx,pipe as pipeOf} from './_kit.js';
const S={night:'#4a3a78',deep:'#2c2152',rose:'#e8557a',coral:'#ff7d4d',amber:'#ffb545',pale:'#fff0b0',copper:'#cb7350',copper2:'#a5553c',shade:'#7a3346',peach:'#ffcf9a',ink:'#43204a'};
const SKY=[[0,'#241a4a'],[.34,'#4a3784'],[.56,'#b0467e'],[.74,'#f0645f'],[.88,'#ff9a48'],[1,'#ffd27a']],sky=ramp(SKY),M=mesh;
const ray=(w,l,k=.32)=>byY(shine(dart(w,l,{k}),'#fff'),[[0,S.rose],[l*.42,S.amber],[l,S.pale]],{keep:.5});
/* fan of sun rays in the xy plane: from a0 to a1 (0 = up), long and short in turn */
const fan=(n,a0,a1,r,l,w,{short=.62,mid=0}={})=>Array.from({length:n},(_,i)=>{const u=i/(n-1),a=a0+(a1-a0)*u,L=l*(i%2?short:1)*(1+mid*(1-Math.abs(2*u-1)));return place(group(ray(w*(i%2?.8:1),L)),[Math.sin(a)*r,Math.cos(a)*r,0],[0,0,-a]);});
/* half a sun that comes over a line: disc of light in bands, a copper rim */
const rising=(R,z=0)=>{const v=[],k=9;for(let i=0;i<k;i++){const a=i/k*PI,b=(i+1)/k*PI;v.push(0,0,z+.012,Math.cos(a)*R,Math.sin(a)*R,z,Math.cos(b)*R,Math.sin(b)*R,z);}return paintBy(geo(v),(x,y)=>new THREE.Color(Math.hypot(x,y)>R*.45?'#ffab3d':'#fff3bd'),{kind:'glow',grad:0,jit:.06});};
/* the sign of the set: two wings of a firebird round one gem */
const dial=(R,k=1)=>{const q=[];[1,-1].forEach(d=>[[.35,1.55,.24],[.80,1.40,.22],[1.25,1.15,.20],[1.70,.85,.18]].forEach(([a,l,w],i)=>q.push(place(group(byY(shine(dart(w*R,l*R*k,{k:.40}),'#fff'),[[0,S.rose],[l*R*k*.45,S.amber],[l*R*k,S.pale]],{keep:.45})),[d*R*.16,-R*.12+.02*R*i,.004*i],[0,0,-d*a]))));
  [-.32,0,.32].forEach((a,i)=>q.push(place(group(ray(R*.18,R*(i===1?1.15:.85))),[0,-R*.2,0],[0,0,PI+a])));q.push(M(gem(R*.34,1),'#ffb23a',{kind:'glow',at:[0,0,.035],scale:[.8,1.15,.7]}),M(gem(R*.17,1),'#fff6d0',{kind:'glow',at:[0,R*.10,.035+R*.22],scale:[.8,1.1,.4]}));return q;};
/* one feather along +y: night at the root, morning at the tip; the outer half is light. l = length, w = half width, d = the side it bends to, k0 = how early in the morning it starts */
export const plumeOf=(l,w,{d=1,bend=.10,z=.10,k0=.22,seed=1,hot=.52}={})=>{const U=[0,.22,.46,hot+.06,.80,1],W=[.34,.80,1,.96,.70,.03],P=U.map((u,i)=>[-1,0,1].map(e=>[e*w*W[i]+d*bend*l*u*u,l*u-Math.abs(e)*l*.045*(i>0),-z*l*u*u+(e?0:w*.36*(1-u))])),g=(a,b)=>{const v=[];for(let i=a;i<b;i++)for(let j=0;j<2;j++)v.push(...P[i][j],...P[i][j+1],...P[i+1][j+1],...P[i][j],...P[i+1][j+1],...P[i+1][j]);return geo(v);},c=(x,y)=>sky(lerp(k0,1.05,sat(y/l)));return [paintBy(g(0,3),c,{...G,jit:.12,grad:0,seed}),paintBy(g(3,5),c,{kind:'glow',jit:.10,grad:0,seed})];};
/* a wing from its shoulder joint: long feathers, a row half as long over them, small ones on the arm. L = the longest feather, a0..a1 = from almost up to down and out */
export const wingOf=(d,L,{n=8,a0=.42,a1=2.25,w=.098,rows=3,k0=.14,out=.50}={})=>{const o=[];for(let r=0;r<rows;r++){const m=n-r,q=[1,.60,.34][r];for(let i=0;i<m;i++){const u=i/(m-1),a=lerp(a0+r*.10,a1-r*.12,u),l=L*q*(1-.46*u)*(.94+.08*((i*5)%3)/2),x=.05+out*L*Math.sin(Math.min(1,(1-u)*1.25)*1.45)*(r?.95:1),y=.36*L*(1-u)*(1-u*.2)+.06*L-.20*L*u;o.push(place(group(plumeOf(l,w*L*(r?1.05:1),{d,k0:k0+r*.16,seed:i+r*9,bend:-.10})),[d*x,y,-.022*i*(r?.5:1)+r*.050],[0,0,-d*a]));}}
  o.push(M(pipeOf([[0,-.02,.05,.075*L],[d*out*.42*L,.14*L,.09,.080*L],[d*out*.80*L,.36*L,.08,.058*L],[d*out*1.12*L,.50*L,.05,0]]),S.copper,{...G,grad:.3}));return o;};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,4,'#3a2d66');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* copper skull cap with a ridge, open in front */
  const cap=[{y:.665,rx:.03,rz:.03,z:-.03},{y:.635,rx:.165,rz:.18,z:-.03},{y:.53,rx:.262,rz:.285,z:-.025},{y:.395,rx:.292,rz:.310,z:-.012}];Q.push(M(arc(cap,{n:10}),S.copper,{...G,grad:.35}),M(arc([{y:.425,rx:.292,rz:.312,z:-.012,dip:.0},{y:.415,rx:.316,rz:.338,z:-.012},{y:.345,rx:.312,rz:.334,z:-.012},{y:.34,rx:.28,rz:.30,z:-.012}],{n:12}),S.peach,G));
  Q.push(...[-1,1].map(d=>paintBy(arc([{y:.640,rx:.150,rz:.170,z:-.03,a0:d*.35,a1:d*1.3},{y:.535,rx:.268,rz:.292,z:-.025,a0:d*.45,a1:d*1.42},{y:.430,rx:.300,rz:.320,z:-.012,a0:d*.62,a1:d*1.42}],{n:3}),(x,y)=>sky(sat((.66-y)/.26)*.72),{...G,jit:.1})),...[-1,1].map(d=>paintBy(arc([{y:.640,rx:.150,rz:.170,z:-.03,a0:PI-d*.12,a1:PI-d*1.2},{y:.535,rx:.268,rz:.292,z:-.025,a0:PI-d*.16,a1:PI-d*1.3},{y:.430,rx:.300,rz:.320,z:-.012,a0:PI-d*.2,a1:PI-d*1.4}],{n:4}),(x,y)=>sky(sat((.66-y)/.26)*.72),{...G,jit:.1})),M(arc([{y:.36,rx:.316,rz:.340,z:-.012,dip:-.01},{y:.33,rx:.30,rz:.325,z:-.012}],{a0:-1.1,a1:1.1,n:6}),S.copper2,G));
  /* neck guard and cheeks: three lames that fan out behind */
  [[.36,.300,.315,.13],[.26,.305,.325,.15],[.17,.300,.330,.15]].forEach(([y,x,z,h],i)=>Q.push(M(arc([{y,rx:x,rz:z,z:-.02},{y:y-h,rx:x+.030,rz:z+.045,z:-.03}],{a0:1.15+i*.14,a1:2*PI-1.15-i*.14,n:8,teeth:.02}),i%2?S.copper2:S.copper,{...G,grad:.3})));
  /* the head of the bird: a hooked beak over the brow, burning eyes above his own */
  Q.push(M(hull([{z:.24,h:[[.012,.60],[.135,.53],[.200,.42],[.190,.345]]},{z:.36,h:[[.012,.555],[.095,.50],[.135,.42],[.125,.350]]},{z:.47,h:[[.010,.480],[.055,.445],[.078,.390],[.066,.340]]},{z:.555,h:[[.004,.385],[.020,.365],[.026,.320],[.018,.275]]},{z:.575,h:[[.002,.300],[.006,.290],[.008,.265],[.004,.235]]}],{seed:3}),S.amber,{...G,jit:.12,grad:.45}),M(hull([{z:.24,h:[[.012,.645],[.110,.585],[.215,.470],[.225,.430]]},{z:.33,h:[[.012,.615],[.080,.570],[.150,.485],[.160,.455]]},{z:.40,h:[[.004,.560],[.030,.545],[.050,.515],[.052,.500]]}],{seed:5}),S.copper2,{...G,jit:.12}));
  [1,-1].forEach(d=>{const e=[[d*.060,.455],[d*.145,.462],[d*.205,.520],[d*.120,.500]];Q.push(M(cut(d>0?e:e.slice().reverse(),.02,0,[d*.13,.485]),'#fff6d0',{kind:'glow',at:[0,0,.345],rot:[0,d*.30,0]}),halo(.13,'#ffb23a',.6,[d*.15,.485,.36],{n:8}));
    /* cheeks like folded wings */[0,1,2].forEach(k=>Q.push(place(group(plumeOf(.46-.07*k,.075,{d,k0:.45,seed:k+4,z:.0})),[d*(.300+.012*k),.33-.09*k,.10-.06*k],[-.15,d*(1.15+.2*k),d>0?-.5-.25*k:.5+.25*k])));});
  /* the crest: a fan of burning feathers from the brow to the neck, and a wing behind each temple */
  const C=[[.52,.10,.58,.080,.42],[.62,.02,.78,.092,.12],[.655,-.07,.92,.105,-.22],[.63,-.16,.82,.094,-.58],[.55,-.24,.70,.086,-.95],[.42,-.29,.56,.078,-1.32]].flatMap(([y,z,l,w,a],i)=>[place(group(plumeOf(l*.72,w,{d:1,bend:0,z:.16,k0:.86,hot:.30,seed:i})),[0,y,z],[a,0,0]),place(group(plumeOf(l*.64,w*.9,{d:1,bend:.10,z:.14,k0:.70,hot:.40,seed:i+7})),[.05,y-.03,z-.02],[a-.08,0,-.30]),place(group(plumeOf(l*.64,w*.9,{d:-1,bend:.10,z:.14,k0:.70,hot:.40,seed:i+14})),[-.05,y-.03,z-.02],[a-.08,0,.30])]);
  const cr=live(C);X.put(H,cr.o);X.ticks.push(t=>{cr.i.rotation.z=.018*Math.sin(t*1.5);cr.i.scale.y=1+.02*Math.sin(t*2.2);});
  [1,-1].forEach(d=>[[.42,.62,.080],[.80,.56,.074],[1.18,.44,.066]].forEach(([a,l,w],i)=>Q.push(place(group(plumeOf(l,w,{d,k0:.34,seed:i+20,bend:-.06})),[d*(.27+.02*i),.44-.07*i,-.08-.04*i],[-.34,0,-d*a]))));
  X.put(H,place(group(Q),[0,0,0]));
  X.fx(H,fx('ember',{color:'#ffe9a8',color2:'#ff7f6a',n:7,at:[0,.90,-.1],size:[.8,.4,.4],speed:.6,scale:.75,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.deep,sleeve:S.night,paint:(x,y)=>sky(sat((.84-y)/.40)*.80),plate:S.copper,plate2:S.copper2,trim:S.peach,belt:'#3b2b5e'},{});
  /* the breastplate is a landscape: night at the foot, hills, and the sun behind them */
  const hor=.475,at=(u,v,e)=>on(v,u,e);put(T,paintBy(geo([...Array(8)].flatMap((_,i)=>{const a=-1.02+i*.255,b=a+.255,h=x=>hor+.030*Math.sin(x*3.1+.6)-.050*x*x*.4,P=(x,y)=>on(y,x,.110-.035*Math.abs(x));return [...P(a,h(a)),...P(a,.36+.07*Math.abs(a)),...P(b,.36+.07*Math.abs(b)),...P(a,h(a)),...P(b,.36+.07*Math.abs(b)),...P(b,h(b))];})),(x,y)=>new THREE.Color(Math.abs(x)<.12?'#7a3a80':S.night),{jit:.16,grad:0}));
  /* the sun itself, half up over the hills: rays right across the breast */
  put(T,place(group([[S.rose,.215,0],['#ff9a3a',.180,.012],['#ffd66a',.135,.024],['#fffbe0',.075,.036]].map(([c,r,z])=>M(cut(star(12,r,r*.94),.012,0),c,{kind:'glow',jit:.05,at:[0,0,z]})),fan(13,-2.05,2.05,.200,.30,.034,{short:.60,mid:.15}),halo(.58,'#ff9a48',.50,[0,.02,.03],{n:14})),[0,.52,.425],[-.12,0,0]));
  /* breast feathers of copper under it */
  [[.33,3],[.21,4]].forEach(([y,n],k)=>Array.from({length:n},(_,i)=>{const a=(i-(n-1)/2)*.42;put(T,outward(place(group(M(cut([[-.095,.09],[-.075,-.05],[0,-.145],[.075,-.05],[.095,.09]],.035,0,[0,.0]),k?S.copper2:S.copper,{...G,jit:.12}),M(cut([[-.06,.02],[0,-.06],[.06,.02],[0,-.02]],.012,0),S.amber,{kind:'glow',at:[0,-.03,.028]})),null),y,a,.105,0));}));
  collar(X,S.copper2,S.peach,{h:.99});
  /* the wings: they carry the whole morning, and they breathe */
  both((s,d,i)=>{const w=live(wingOf(d,1.16,{a0:.38,a1:2.2,out:.58}),[d*.16,.14,-.16],[-.12,d*.16,-d*.34]);w.o.userData.rigid=true;put('back',w.o);X.ticks.push(t=>{w.i.rotation.y=-d*(.10+.12*Math.sin(t*1.15));w.i.rotation.z=d*(.03+.045*Math.sin(t*1.15+.6));});});
  /* shoulders: feathers of copper over each other, a rising sun on top */
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2,Q=[];[[-.235,.335,S.copper2],[-.09,.345,S.copper],[.07,.300,S.copper2]].forEach(([y,r,c],k)=>{const n=6-k;for(let q=0;q<n;q++){const a=O+(q-(n-1)/2)*.50,h=.29-.02*k,g=group(M(cut([[-.110,.11],[-.105,-.04],[-.05,-.13],[0,-.185],[.05,-.13],[.105,-.04],[.110,.11]],.045,0,[0,.01]),c,{...G,jit:.12,seed:q}),paintBy(cut([[-.105,-.05],[-.05,-.145],[0,-.205],[.05,-.145],[.105,-.05],[0,-.115]],.014,0,[0,-.13]),()=>new THREE.Color(k===1?S.amber:'#ff8a4a'),{kind:'glow',at:[0,0,.012],jit:.1}));g.position.set(Math.sin(a)*r,y,Math.cos(a)*r);g.rotation.order='YXZ';g.rotation.set(-.42-.10*k,a,0);Q.push(g);}});
    Q.push(M(turned([[.355,-.10],[.340,.03],[.262,.17],[.13,.255],[.03,.27]],{n:10,thick:0}),S.copper,{...G,grad:.4}),place(group([[S.rose,.175,0],['#ffb03a',.140,.014],['#fff3bd',.080,.028]].map(([c,r,z])=>M(cut(star(10,r,r*.94),.012,0),c,{kind:'glow',at:[0,0,z],jit:.05})),fan(9,-1.75,1.75,.160,.40,.040,{short:.62,mid:.35})),[d*.17,.20,.20],[-.30,d*.62,-d*.10]));
    put(j,place(group(Q),[d*.045,.03,0],[0,0,-d*.36]));});
  vambrace(X,{under:S.deep,plate:S.copper,trim:S.peach,flare:.045,point:.10});both((s,d)=>put('fore'+s,...[[.0,.30,.030],[-.10,.22,.024]].map(([y,l,w],i)=>place(group(ray(w,l)),[d*.19,y,-.03],[-.20,0,-d*(.42+.2*i)]))));
  /* cape: the whole morning from top to hem, stars above, the sun at the foot */
  yoke(X,'#2c2152');cloak(X,{len:1.50,w0:.38,w1:.78,torn:.10,seed:14,ny:8,paint:v=>sky(v*1.02),hemC:'#ffe6a0'},K=>{const st=[[-.55,.12,.030],[.42,.10,.036],[-.10,.20,.024],[.66,.25,.026],[-.72,.32,.022],[.18,.31,.030],[-.36,.36,.020]].map(([u,v,s])=>place(group(M(cut(star(4,s,s*.32),.006,0),'#fff6d8',{kind:'glow',rot:[0,PI,0]})),K.at(u,v,.030)));
    const c=[.02,.90],R=.30,P=(a,r)=>K.at(c[0]+Math.cos(a)*r*1.55,Math.min(.985,c[1]-Math.sin(a)*r*.74),.022),v=[],w=[],z=[];for(let i=0;i<10;i++){const a=i/10*PI,b=(i+1)/10*PI;v.push(...P(0,0),...P(a,R*.62),...P(b,R*.62));w.push(...P(a,R*.62),...P(a,R),...P(b,R),...P(a,R*.62),...P(b,R),...P(b,R*.62));}for(let i=0;i<9;i++){const a=(i+.5)/9*PI,L=i%2?.50:.68;z.push(...P(a-.075,R*1.12),...P(a,R+L*.42),...P(a+.075,R*1.12));}
    return [st,M(geo(v),'#fff3bd',{kind:'glow',jit:.04}),M(geo(w),'#ffc258',{kind:'glow',jit:.05}),M(geo(z),'#ffb545',{kind:'glow',jit:.06})];});
  /* skirts dip into the morning */
  const dip=(x,y)=>sky(sat(.20+(-y-.02)/.80*.95));skirts(X,[[1.22,1.05,.66],[-1.22,1.05,.72],[2.45,1.1,.84],[-2.45,1.1,.78]],0,{paint:dip,torn:.16});
  loin(X,{len:.74,w:.56,paint:(x,y)=>new THREE.Color(y<-.56?S.coral:y<-.50?S.shade:'#f2dcb0'),torn:.10},at=>[M(strip(at,[[-.8,.62],[-.28,.62]],.018,.014),S.shade,{grad:0}),M(strip(at,[[.28,.62],[.8,.62]],.018,.014),S.shade,{grad:0}),M(geo(Array.from({length:6},(_,i)=>{const a=i/6*PI,b=(i+1)/6*PI,p=(q,r)=>at(Math.cos(q)*r*2.6,.62-Math.sin(q)*r,.016);return [...at(0,.62,.016),...p(a,.115),...p(b,.115)];}).flat()),S.coral,{grad:0,jit:.05}),M(geo([-.9,-.45,0,.45,.9].flatMap(a=>{const p=(q,r)=>at(Math.sin(q)*r*2.6,.62-Math.cos(q)*r,.016);return [...p(a-.12,.15),...p(a,.24),...p(a+.12,.15)];})),S.coral,{grad:0})]);
  [.70,-.70].forEach((a,i)=>{put('belt',M(arc([{...hemR(-.06,.055),y:-.04},{...hemR(-.26,.055),y:-.26,dip:.05}],{a0:a-.40,a1:a+.40,n:3}),S.night,{...G,grad:.3}),M(arc([{...hemR(-.24,.060),y:-.235,dip:.05},{...hemR(-.29,.072),y:-.285,dip:.055}],{a0:a-.42,a1:a+.42,n:3}),S.peach,G));});
  buckle(X,group(dial(.105)));
  X.fx('back',fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:12,pts:[[-.55,-1.02,-.42],[-.25,-1.10,-.46],[.10,-1.12,-.46],[.45,-1.08,-.44],[.72,-1.0,-.40],[.2,-.6,-.35]],size:[.18,.10,.08],speed:.65,scale:.85,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
const hemR=(y,o)=>{const t=Math.min(1.25,-y/.8),s=1-Math.pow(Math.max(0,1-t),1.7);return {rx:.358+.20*s+o,rz:.275+.17*s+o};};
export function legs(o){const X=kit(o);hose(X,S.night,S.deep);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s;
    /* tassets of copper feathers over the cloth of the night */
    const at=legAtS(d);[[-.44,3,S.copper2],[-.27,4,S.copper],[-.10,4,S.night]].forEach(([y,n,c],k)=>{for(let q=0;q<n;q++){const a=.42+(q-(n-1)/2)*.46,g=group(M(cut([[-.105,.12],[-.10,-.04],[-.05,-.135],[0,-.19],[.05,-.135],[.10,-.04],[.105,.12]],.040,0,[0,.01]),c,{...G,jit:.12,seed:q}),M(cut([[-.10,-.05],[-.05,-.150],[0,-.212],[.05,-.150],[.10,-.05],[0,-.118]],.012,0,[0,-.14]),k===1?S.amber:'#ff8a4a',{kind:'glow',at:[0,0,.012],jit:.1}));const p=at(a,y,.075+.012*k);g.position.set(...p);g.rotation.order='YXZ';g.rotation.set(-.30,d*a,0);X.put(L,g);}});
    /* the knee is a small sunrise, its rays stand far out */
    X.put(N,onKnee(d,group([[S.rose,.135,0],['#ffb03a',.108,.016],['#fff3bd',.060,.032]].map(([c,r,z])=>M(cut(star(10,r,r*.92),.014,0),c,{kind:'glow',at:[0,0,z],jit:.05})),fan(11,-2.0,2.0,.125,.27,.030,{short:.58,mid:.30}),M(arc([{y:0,rx:.145,rz:.05},{y:-.05,rx:.155,rz:.07},{y:-.09,rx:.13,rz:.05}],{a0:-PI/2,a1:PI/2,n:5}),S.copper2,{...G,at:[0,-.09,0]}),halo(.30,'#ff9a48',.35,[0,.03,.05],{n:10})),{off:.082}),
      greave(d,[[-.10,.040,.95,.0,.012],[-.22,.056,1.1,0,.028],[-.36,.048,.85,0,.024],[-.46,.036,.50,-.02,.014]],S.copper),greave(d,[[-.355,.058,.90,.03,.024],[-.395,.060,.82,.035,.024]],S.peach),place(group(ray(.034,.32,.6)),[0,-.13,.262],[PI-.08,0,0]));
    /* a small wing sweeps up from the outside of each knee */
    const w=live(wingOf(d,.32,{n:5,a0:.25,a1:1.45,rows:2,w:.13,k0:.30}),[d*.17,-.02,-.05],[-.30,d*.25,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=d*.07*Math.sin(t*1.7+i);});});
  X.fx('hips',fx('ember',{color:'#ffd98a',color2:'#ff6a6a',n:5,at:[0,-.62,.08],size:[.8,.4,.3],speed:.5,scale:.55,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
const legAtS=d=>legAt(TH,d);
export function boots(o){const X=kit(o),Z=TOES.point;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.night),soleOf(Z,'#ffb35a'),instep(Z,-.02,.115,S.copper),instep(Z,.095,.225,S.copper2),instep(Z,.205,.40,S.copper,{out:.014}),under('#ff9a48',.75,.56));
    X.put(N,shaft([[-.62,.125,.135],[-.46,.150,.160],[-.26,.196,.202]],S.night),shaft([[-.60,.150,.158],[-.54,.158,.166],[-.42,.166,.176],[-.40,.15,.16]],S.copper2,G),
      M(arc([{y:-.40,rx:.170,rz:.180},{y:-.22,rx:.226,rz:.232,dip:-.07},{y:-.215,rx:.19,rz:.20,dip:-.07}],{n:8}),S.copper,{...G,grad:.3}),M(arc([{y:-.235,rx:.222,rz:.228,dip:-.07},{y:-.185,rx:.248,rz:.254,dip:-.07},{y:-.18,rx:.20,rz:.21,dip:-.07}],{n:8}),S.peach,G));
    /* the wings of the morning at his heels: they beat as he stands */
    const w=live(wingOf(d,.58,{n:6,a0:.12,a1:1.75,rows:3,w:.12,k0:.20}),[d*.15,-.40,-.10],[-.30,d*.30,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=d*(.04+.09*Math.sin(t*2+i));w.i.rotation.y=-d*.14*Math.sin(t*2+i);});
    X.put(N,place(group([[S.rose,.105,0],['#ffb03a',.082,.014],['#fff3bd',.045,.028]].map(([c,r,z])=>M(cut(star(8,r,r*.9),.014,0),c,{kind:'glow',at:[0,0,z],jit:.05})),fan(9,-2.1,2.1,.095,.17,.022,{short:.6})),[0,-.315,.245],[-.12,0,0]));
    /* talons */X.put(F,...[-.085,0,.085].map(x=>M(pipeOf([[x,-.02,.30+.06*(x===0),.034],[x*1.25,-.015,.40+.06*(x===0),.026],[x*1.4,-.10,.49+.06*(x===0),0]],{n:5}),S.amber,{...G,jit:.1})));});
  X.fx('root',fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:9,pts:[[.46,.08,.02],[-.50,.08,-.18],[.42,.05,.34],[-.44,.05,.14]],size:[.22,.05,.22],speed:.6,scale:.70,seed:8}));
  return X.out(['foot']);}
/* the firebird itself: it flies beside him, wings wide, three long tail feathers behind it */
export function trinket(o){const X=kit(o),Q=[],w=[];
  [1,-1].forEach(d=>{const l=live(wingOf(d,.50,{n:6,a0:.10,a1:1.85,rows:2,w:.125,k0:.42}),[d*.040,.05,-.01]);Q.push(l.o);w.push([l,d]);});
  [-.34,0,.34].forEach((a,i)=>Q.push(place(group(plumeOf(i===1?.62:.46,.055,{d:i-1||1,k0:.50,seed:i,bend:i===1?0:.12})),[a*.08,-.09,-.02],[-.12,0,PI+a*.8])));
  Q.push(paintBy(hull([{z:-.07,h:[[.004,.080],[.045,.05],[.058,-.03],[.026,-.14]]},{z:.03,h:[[.004,.120],[.055,.07],[.070,-.02],[.032,-.13]]},{z:.09,h:[[.004,.070],[.030,.05],[.040,-.01],[.018,-.07]]}]),(x,y)=>new THREE.Color(y>.03?'#ffd76a':'#ff8a3a'),{kind:'glow',jit:.2}),M(gem(.060,1),'#ffd76a',{kind:'glow',at:[0,.165,.055]}),M(pipeOf([[0,.165,.10,.026],[0,.160,.15,.018],[0,.130,.185,0]],{n:4}),S.copper2,G),...[1,-1].map(d=>M(gem(.012,1),S.ink,{at:[d*.034,.180,.090],grad:0})),
    ...[-.4,0,.4].map((a,i)=>place(group(ray(.018,i===1?.19:.14)),[0,.20,.02],[-.35,0,-a])),halo(.62,'#ffa04a',.45,[0,.02,-.08],{n:16}));
  X.ticks.push(t=>w.forEach(([l,d])=>{const f=Math.sin(t*3.0);l.i.rotation.y=d*(.12+.42*f);l.i.rotation.z=d*(-.05+.16*f);}));
  hover(X,Q,{at:[1.0,1.50,.26],scale:.84,bob:.05});
  X.fx('root',fx('ember',{color:'#fff0b0',color2:'#ff7f6a',n:9,at:[.96,1.30,.22],size:[.5,.30,.2],speed:.6,scale:.85,seed:11}));
  return X.out([]);}
