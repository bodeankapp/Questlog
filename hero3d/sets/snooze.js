/* The Dawnbreaker's set: copper and bells of the alarm clock, cloth of the last night, and the sun that comes up in it. Crown piece: Dawnbreaker (mythic/m_snooze.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,arms,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,box,plate,ring,lerp,sat,
  G,trunk,collar,vambrace,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,TOES,footOf,instep,soleOf,shaft,under,hover,hoodAndEyes,turned,byY,dart,shine,line,fx} from './_kit.js';
const S={night:'#4a3a78',deep:'#2c2152',rose:'#e8557a',coral:'#ff7d4d',amber:'#ffb545',pale:'#fff0b0',copper:'#cb7350',copper2:'#a5553c',shade:'#7a3346',peach:'#ffcf9a',ink:'#43204a'};
const SKY=[[0,'#241a4a'],[.34,'#4a3784'],[.56,'#b0467e'],[.74,'#f0645f'],[.88,'#ff9a48'],[1,'#ffd27a']],sky=ramp(SKY),M=mesh;
const ray=(w,l,k=.32)=>byY(shine(dart(w,l,{k}),'#fff'),[[0,S.rose],[l*.42,S.amber],[l,S.pale]],{keep:.5});
/* fan of sun rays in the xy plane: from a0 to a1 (0 = up), long and short in turn */
const fan=(n,a0,a1,r,l,w,{short=.62,mid=0}={})=>Array.from({length:n},(_,i)=>{const u=i/(n-1),a=a0+(a1-a0)*u,L=l*(i%2?short:1)*(1+mid*(1-Math.abs(2*u-1)));return place(group(ray(w*(i%2?.8:1),L)),[Math.sin(a)*r,Math.cos(a)*r,0],[0,0,-a]);});
/* half a sun that comes over a line: disc of light in bands, a copper rim */
const rising=(R,z=0)=>{const v=[],k=9;for(let i=0;i<k;i++){const a=i/k*PI,b=(i+1)/k*PI;v.push(0,0,z+.012,Math.cos(a)*R,Math.sin(a)*R,z,Math.cos(b)*R,Math.sin(b)*R,z);}return paintBy(geo(v),(x,y)=>new THREE.Color(Math.hypot(x,y)>R*.45?'#ffab3d':'#fff3bd'),{kind:'glow',grad:0,jit:.06});};
/* the face of the clock that will not be snoozed again: hands at six */
const dial=(R,{n=10,hands=1}={})=>{const v=[],w=[];for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI;v.push(0,0,.030,Math.cos(a)*R*.80,Math.sin(a)*R*.80,.024,Math.cos(b)*R*.80,Math.sin(b)*R*.80,.024);}for(let i=0;i<8;i++){const a=i/8*2*PI,c=Math.cos(a),d=Math.sin(a),e=R*.05;w.push(c*R*.56-d*e,d*R*.56+c*e,.036,c*R*.56+d*e,d*R*.56-c*e,.036,c*R*.74,d*R*.74,.036);}
  return [M(cut(star(n,R*1.06,R*1.0,0),.026,0),S.copper,G),M(ring(R*.88,R*.13,{n:n*2,m:4}),S.peach,{...G,at:[0,0,.008]}),paintBy(geo(v),(x,y)=>sky(.45+.55*sat((y/R+1)/2)),{kind:'glow',grad:0,jit:.05}),M(geo(w),S.ink,{grad:0}),...(hands?[M(geo([-R*.05,0,.040,R*.05,0,.040,0,R*.66,.040, -R*.06,0,.040,0,-R*.48,.040,R*.06,0,.040]),S.ink,{grad:0})]:[])];};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,4,'#3a2d66');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* copper skull cap with a ridge, open in front */
  const cap=[{y:.665,rx:.03,rz:.03,z:-.03},{y:.635,rx:.165,rz:.18,z:-.03},{y:.53,rx:.262,rz:.285,z:-.025},{y:.395,rx:.292,rz:.310,z:-.012}];Q.push(M(arc(cap,{n:10}),S.copper,{...G,grad:.35}),M(arc([{y:.425,rx:.292,rz:.312,z:-.012,dip:.0},{y:.415,rx:.316,rz:.338,z:-.012},{y:.345,rx:.312,rz:.334,z:-.012},{y:.34,rx:.28,rz:.30,z:-.012}],{n:12}),S.peach,G));
  Q.push(...[-1,1].map(d=>paintBy(arc([{y:.640,rx:.150,rz:.170,z:-.03,a0:d*.35,a1:d*1.3},{y:.535,rx:.268,rz:.292,z:-.025,a0:d*.45,a1:d*1.42},{y:.430,rx:.300,rz:.320,z:-.012,a0:d*.62,a1:d*1.42}],{n:3}),(x,y)=>sky(sat((.66-y)/.26)*.72),{...G,jit:.1})),...[-1,1].map(d=>paintBy(arc([{y:.640,rx:.150,rz:.170,z:-.03,a0:PI-d*.12,a1:PI-d*1.2},{y:.535,rx:.268,rz:.292,z:-.025,a0:PI-d*.16,a1:PI-d*1.3},{y:.430,rx:.300,rz:.320,z:-.012,a0:PI-d*.2,a1:PI-d*1.4}],{n:4}),(x,y)=>sky(sat((.66-y)/.26)*.72),{...G,jit:.1})),M(arc([{y:.36,rx:.316,rz:.340,z:-.012,dip:-.01},{y:.33,rx:.30,rz:.325,z:-.012}],{a0:-1.1,a1:1.1,n:6}),S.copper2,G));
  /* neck guard and cheeks: three lames that fan out behind */
  [[.36,.300,.315,.13],[.26,.305,.325,.15],[.17,.300,.330,.15]].forEach(([y,x,z,h],i)=>Q.push(M(arc([{y,rx:x,rz:z,z:-.02},{y:y-h,rx:x+.030,rz:z+.045,z:-.03}],{a0:1.15+i*.14,a1:2*PI-1.15-i*.14,n:8,teeth:.02}),i%2?S.copper2:S.copper,{...G,grad:.3})));
  /* the sun comes up over the brow */
  Q.push(place(group(rising(.150,.010),M(arc([{y:.0,rx:.155,rz:.02},{y:-.03,rx:.165,rz:.04},{y:-.05,rx:.15,rz:.03}],{a0:-PI/2,a1:PI/2,n:4}),S.shade,G)),[0,.425,.318],[-.16,0,0]),place(group(fan(7,-1.32,1.32,.165,.30,.030,{mid:.75,short:.60})),[0,.425,.300],[-.20,0,0]));
  /* a small alarm bell on each temple */
  [1,-1].forEach(d=>{Q.push(place(group(M(turned([[.105,0],[.098,.030],[.070,.070],[.018,.092]],{n:8,thick:0}),S.copper,G),M(turned([[.118,-.012],[.106,.016]],{n:8,thick:.012}),S.peach,G),M(gem(.024,1),S.peach,{...G,at:[0,.105,0]})),[d*.300,.385,-.02],[0,0,-d*1.45]),
    /* and wings of light behind them */
    ...[[.55,.40,.040],[.95,.34,.036],[1.34,.26,.030]].map(([a,l,w],i)=>place(group(ray(w,l)),[d*(.31+.015*i),.43-.045*i,-.10-.02*i],[-.30,0,-d*a])));});
  X.put(H,place(group(Q),[0,0,0]));
  X.fx(H,fx('ember',{color:'#ffe9a8',color2:'#ff7f6a',n:7,at:[0,.78,.24],size:[.62,.22,.12],speed:.6,scale:.62,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.deep,sleeve:S.night,paint:(x,y)=>sky(sat((.84-y)/.40)*.80),plate:S.copper,plate2:S.copper2,trim:S.peach,belt:'#3b2b5e'},{});
  /* the breastplate is a landscape: night at the foot, hills, and the sun behind them */
  const hor=.475,at=(u,v,e)=>on(v,u,e);put(T,paintBy(geo([...Array(8)].flatMap((_,i)=>{const a=-1.02+i*.255,b=a+.255,h=x=>hor+.030*Math.sin(x*3.1+.6)-.050*x*x*.4,P=(x,y)=>on(y,x,.110-.035*Math.abs(x));return [...P(a,h(a)),...P(a,.36+.07*Math.abs(a)),...P(b,.36+.07*Math.abs(b)),...P(a,h(a)),...P(b,.36+.07*Math.abs(b)),...P(b,h(b))];})),(x,y)=>new THREE.Color(Math.abs(x)<.12?'#7a3a80':S.night),{jit:.16,grad:0}));
  put(T,place(group(rising(.135,.014),fan(7,-1.35,1.35,.155,.185,.021,{short:.62,mid:.10}),halo(.34,'#ff9a48',.30,[0,.02,-.01])),[0,.485,.425],[-.10,0,0]));
  collar(X,S.copper2,S.peach,{h:.99});
  /* shoulders: the great alarm bells, tilted outwards, with a sun ray crest */
  both((s,d,i)=>{const j='arm'+s,prof=[[.375,-.115],[.345,-.055],[.318,.060],[.235,.185],[.105,.255],[.030,.270]];
    const b=group(paintBy(turned(prof,{n:10,thick:0}),(x,y)=>new THREE.Color(y>.20?S.peach:y>.03?S.copper:'#5a4590'),{...G,jit:.13,grad:.22}),M(turned([[.400,-.140],[.372,-.085]],{n:10,thick:.030}),S.peach,G),M(turned([[.336,.045],[.350,.020],[.352,-.005]],{n:10,thick:0}),S.peach,G),M(turned([[.33,-.10],[.05,.02]],{n:8,thick:0}),'#ff9a4a',{kind:'glow',jit:.08}),M(gem(.052,1.15),S.peach,{...G,at:[0,.310,0]}),
      M(loft([{y:-.27,rx:.045,rz:.045},{y:-.21,rx:.060,rz:.060},{y:-.14,rx:.018,rz:.018}],{n:6}),S.shade,G));
    put(j,place(b,[d*.055,.015,0],[0,0,-d*.42]));
    put(j,place(group(fan(5,-.15,1.30,.02,.42,.036,{short:.68})),[d*.06,.17,-.13],[-.32,d<0?PI:0,0]));
    put(j,M(arc([{y:-.20,rx:.215},{y:-.34,rx:.232,dip:.03},{y:-.335,rx:.19}],{a0:d*PI/2-2,a1:d*PI/2+2,n:5}),S.copper2,{...G,grad:.3}));});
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
    X.put(L,thigh(d,[[-.05,.026,1.0,.02],[-.20,.050,1.10,0,.014],[-.32,.044,.78,-.05,.014]],S.night),thigh(d,[[-.305,.052,.84,-.052,.014],[-.345,.056,.78,-.056,.014]],S.peach),thigh(d,[[-.30,.032,.95,-.02],[-.42,.046,1.0,-.01,.012],[-.53,.036,.62,-.05,.012]],S.copper2,{mid:.10}),
      ...[-.35,.35,.95].map((a,k)=>onThigh(d,group(ray(.017,.17-.03*Math.abs(k-1))),a,-.29,.066)));
    /* knee: the clock, struck still; short rays all around */
    X.put(N,onKnee(d,group(dial(.115),place(group(fan(9,-2.2,2.2,.120,.115,.018,{short:.6})),[0,0,-.004])),{off:.068}),
      greave(d,[[-.10,.034,.80,.0,.012],[-.22,.044,1.0,0,.024],[-.36,.038,.74,0,.020],[-.44,.032,.46,-.02,.014]],S.copper),greave(d,[[-.355,.046,.80,.03,.020],[-.395,.048,.74,.035,.020]],S.peach),place(group(ray(.022,.22,.7)),[0,-.135,.232],[PI-.10,0,0]));
    X.put(N,...[[.55,.32,.030],[1.0,.24,.025]].map(([a,l,w],k)=>place(group(ray(w,l)),[d*.150,-.05-.05*k,-.03],[-.25,0,-d*a])));});
  X.fx('hips',fx('ember',{color:'#ffd98a',color2:'#ff6a6a',n:5,at:[0,-.62,.08],size:[.8,.4,.3],speed:.5,scale:.55,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
const onThigh=(d,g,a,y,off)=>{const x=.20+off;g.position.set(d*Math.sin(a)*x,y,Math.cos(a)*x+.01);g.rotation.order='YXZ';g.rotation.set(.08,d*a,0);return g;};
export function boots(o){const X=kit(o),Z=TOES.point;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.night),soleOf(Z,'#ffb35a'),instep(Z,-.02,.115,S.copper),instep(Z,.095,.225,S.copper2),instep(Z,.205,.40,S.copper,{out:.014}),under('#ff9a48',.50,.42));
    X.put(N,shaft([[-.62,.125,.135],[-.46,.150,.160],[-.26,.196,.202]],S.night),shaft([[-.60,.150,.158],[-.54,.158,.166],[-.42,.166,.176],[-.40,.15,.16]],S.copper2,G),
      M(arc([{y:-.40,rx:.170,rz:.180},{y:-.22,rx:.226,rz:.232,dip:-.07},{y:-.215,rx:.19,rz:.20,dip:-.07}],{n:8}),S.copper,{...G,grad:.3}),M(arc([{y:-.235,rx:.222,rz:.228,dip:-.07},{y:-.185,rx:.248,rz:.254,dip:-.07},{y:-.18,rx:.20,rz:.21,dip:-.07}],{n:8}),S.peach,G));
    /* ankle wings made of morning light */
    const w=live(fan(4,.25,1.45,.03,.44,.034,{short:.78}),[d*.165,-.36,-.06],[-.30,d<0?PI:0,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=(.05+.07*Math.sin(t*2+i));});
    X.put(N,place(group(dial(.062,{n:8,hands:0})),[d*.192,-.375,-.02],[0,d*PI/2,0]));});
  X.fx('root',fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:9,pts:[[.46,.08,.02],[-.50,.08,-.18],[.42,.05,.34],[-.44,.05,.14]],size:[.22,.05,.22],speed:.6,scale:.70,seed:8}));
  return X.out(['foot']);}
/* the watch that rang first: lid open, light pouring out, on a chain that hangs in the air */
export function trinket(o){const X=kit(o),R=.150,Q=[];Q.push(M(turned([[.02,-.060],[.120,-.052],[.172,-.010],[.172,.018]],{n:12,thick:0}).rotateX(PI/2),S.copper,{...G,at:[0,0,-.006]}),...dial(R),
    M(loft([{y:.155,rx:.030,rz:.030},{y:.205,rx:.040,rz:.040},{y:.225,rx:.020,rz:.020}],{n:6}),S.peach,G),M(ring(.045,.012,{n:8,m:4}),S.peach,{...G,at:[0,.265,0]}));
  /* lid, thrown open to the left, and the twin bells of the alarm */
  Q.push(place(group(M(cut(star(12,R*1.04,R*1.0,0),.040,.012,[0,0],1),S.copper,G),M(ring(R*.92,.014,{n:14,m:3}),S.peach,G),M(cut(star(8,.060,.026),.02,0),S.amber,{kind:'glow',at:[0,0,.040]})),[-R*1.02-.075,0,.075],[0,1.05,0]));
  [1,-1].forEach(d=>Q.push(place(group(M(turned([[.070,0],[.062,.028],[.042,.052],[.010,.062]],{n:8,thick:0}),S.copper,G),M(turned([[.078,-.008],[.070,.010]],{n:8,thick:.008}),S.peach,G)),[d*.105,.150,0],[0,0,-d*.62])));
  Q.push(place(group(fan(12,0,2*PI*11/12,.185,.150,.018,{short:.55})),[0,0,-.02]),halo(.30,'#ffa04a',.34,[0,0,-.05],{n:16}));
  hover(X,Q,{at:[.92,1.42,.24],scale:1.1});
  const L=[];for(let i=0;i<9;i++){const u=i/8,a=lerp(.0,1,u);L.push(M(ring(.020,.0065,{n:6,m:3}),S.peach,{...G,at:[.92-.10*Math.sin(u*PI)-.42*u*u,1.70-.10*u*u*0-.62*u*u+.05*Math.sin(u*PI),.24+.04*u],rot:[i%2?PI/2:0,0,.6+u]}));}
  X.fx('root',fx('ember',{color:'#fff0b0',color2:'#ff7f6a',n:7,at:[.92,1.42,.24],size:[.34,.30,.2],speed:.6,scale:.7,seed:11}));
  return X.out([]);}
