/* The Sunk Cost's set: a diver who let go of the anchor. Brass and rivets, deep-sea glass, scallop shells for shoulders and a wave that never breaks for a cape. Crown piece: Anchor Cut Free (mythic/m_sunk.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,box,crystal,blend,rock,
  G,trunk,collar,vambrace,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,onLeg,TOES,footOf,instep,soleOf,shaft,under,legAt,TH,SH,hoodAndEyes,turned,bar,blade,line,grip,wield,byY,fx} from './_kit.js';
const S={gold:'#e8b040',gold2:'#b87a26',brass:'#c8923a',lo:'#0b4f86',hi:'#4fd6e6',tip:'#e8ffff',navy:'#12395e',deep:'#0c2540',cloth:'#1c5f86',foam:'#effeff',kelp:'#3f8f78',coral:'#ff8f78',coral2:'#d95f62'},M=mesh;
const sea=ramp([[0,'#0c2b4c'],[.35,'#0f5a92'],[.65,'#1d9cc4'],[.85,'#6fdfe8'],[1,'#f2ffff']]);
const glass=(r,h,sd)=>lit(crystal(r,h,{seed:sd,n:5}),S.lo,S.hi,{fn:(X,Y)=>[blend(S.lo,S.hi,Y/h*.8),blend(S.hi,S.tip,Y/h*1.3)],seed:sd});
const rivet=(at,s=.020)=>M(gem(s,.9),S.gold,{...G,at,seed:3});
const torus=(R,t,c,n=12,m=4)=>M(new THREE.TorusGeometry(R,t,m,n),c,G);
/* branch of coral: thick stem, short arms with round ends */
const coral=(l,sd,c=S.coral)=>{const q=rng(sd*17+3),o=[],w=.030*l/.3,col=(x,y)=>new THREE.Color(blend(S.coral2,c,y/l*1.2));const tw=(x,y,z,a,b,k,d)=>{const X=x+Math.sin(a)*k,Y=y+Math.cos(a)*k,Z=z+b*k;o.push(paintBy(pipe([[x,y,z,w*(1.15-.25*d)],[(x+X)/2,(y+Y)/2+.01,(z+Z)/2,w*(1-.25*d)],[X,Y,Z,w*(.92-.2*d)],[X+Math.sin(a)*w*.8,Y+Math.cos(a)*w*.8,Z,0]],{n:5,seed:sd+o.length}),col,{jit:.10,grad:0}));if(d<2)[-1,1].forEach((s,i)=>{if(d&&i&&q()<.5)return;tw(x+(X-x)*(.55+.4*i),y+(Y-y)*(.55+.4*i),z+(Z-z)*.7,a+s*(.55+q()*.35),(q()-.5)*.8,k*(.55+q()*.15),d+1);});};tw(0,0,0,0,0,l*.62,0);return group(o);};
/* scallop shell: fan of ribs, cupped, grows +y */
const scallop=(R,{n=8,c0=S.gold2,c1=S.gold,cup=.34,open=1.15}={})=>{const v=[],P=(i,r)=>{const a=lerp(-open,open,i/n),k=i%2?1:.955,z=cup*R*(1-Math.pow(r,1.8))*Math.cos(a*.9)+(i%2?.035:-.01)*R*Math.sin(r*PI*.75+.4);return [Math.sin(a)*R*r*k,Math.cos(a)*R*r*k,z];};for(const [a,b] of [[.10,.42],[.42,.74],[.74,1]])for(let i=0;i<n;i++)v.push(...P(i,a),...P(i+1,a),...P(i+1,b),...P(i,a),...P(i+1,b),...P(i,b));const col=ramp([[0,c0],[.55,c1],[.80,'#f6dca0'],[.9,S.hi],[1,S.foam]]);
  return [paintBy(geo(v),(x,y)=>col(Math.hypot(x,y)/R),{...G,jit:.13,grad:0}),M(cut([[-.20*R,-.02*R],[.20*R,-.02*R],[.13*R,.16*R],[-.13*R,.16*R]],.10*R),c1,{...G,at:[0,0,cup*R*.8]})];};
/* the crest of a wave, laid along at(u): foam that curls over */
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#143d5c');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* a brass diving helmet, its front window swung open for good */
  const R=.365,cy=.315,sh=[],n=14;const ph=[1.42,1.05,.68,.30,-.08,-.46,-.72];const P=(i,k)=>{const a=i/n*2*PI,f=ph[k],r=Math.cos(f)*R;return [Math.sin(a)*r,cy+Math.sin(f)*R*1.03,Math.cos(a)*r-.015];};
  for(let k=0;k<ph.length-1;k++)for(let i=0;i<n;i++){const a=((i+.5)/n*2*PI+PI)%(2*PI)-PI,fm=(ph[k]+ph[k+1])/2;if(Math.abs(a)<.80&&fm<.42&&fm>-.62)continue;const A=P(i,k),B=P(i+1,k),C=P(i+1,k+1),D=P(i,k+1);(i+k)%2?sh.push(...A,...D,...B,...B,...D,...C):sh.push(...A,...D,...C,...A,...C,...B);}
  Q.push(M(geo(sh),S.brass,{...G,jit:.12,grad:.35}),M(arc([{y:.66,rx:.13,rz:.13,z:-.015},{y:.685,rx:.10,rz:.10,z:-.015},{y:.70,rx:.02,rz:.02,z:-.015}],{n:8}),S.gold,G));
  /* window ring round the face with six bolts */
  const ring=[];for(let i=0;i<=16;i++){const a=i/16*2*PI;ring.push([Math.sin(a)*.262,.262+Math.cos(a)*.250,.285-.02*Math.abs(Math.sin(a)),.034]);}Q.push(M(pipe(ring,{n:5}),S.gold,G),...Array.from({length:8},(_,i)=>{const a=(i+.5)/8*2*PI;return M(gem(.026,.8),S.gold2,{...G,at:[Math.sin(a)*.262,.262+Math.cos(a)*.250,.322]});}));
  /* the round glass, thrown open above the brow on its hinge */
  Q.push(place(group(torus(.170,.026,S.gold,14),lit(cut(star(7,.158,.152),.055),S.lo,S.tip,{fn:(x,y)=>y>0?['#1f9cc4',S.tip]:[S.lo,S.hi]}),M(bar([[-.155,0],[.155,0]],.014,.03),S.gold2,G),M(bar([[0,-.155],[0,.155]],.014,.03),S.gold2,G)),[0,.690,.235],[-1.02,0,0]));
  /* side windows, and an air pipe that runs over the top */
  [1,-1].forEach(d=>Q.push(place(group(torus(.098,.022,S.gold,10),lit(cut(star(5,.088,.082),.040),S.lo,S.tip),M(bar([[-.09,0],[.09,0]],.010,.045),S.gold2,G)),[d*.345,.345,.04],[0,d*1.42,0])));
  Q.push(M(arc([{y:.075,rx:.300,rz:.315,z:-.01},{y:.045,rx:.350,rz:.360,z:-.01},{y:.0,rx:.355,rz:.365,z:-.01},{y:-.01,rx:.29,rz:.30,z:-.01}],{a0:.55,a1:2*PI-.55,n:12}),S.gold,G),...Array.from({length:7},(_,i)=>{const a=PI+(i-3)*.62;return rivet([Math.sin(a)*.358,.022,Math.cos(a)*.368-.01],.024);}));
  Q.push(M(pipe([[0,.45,-.37,.040],[0,.56,-.45,.042],[.02,.44,-.55,.040],[.06,.22,-.56,.038],[.05,.05,-.50,.036]],{n:6}),S.gold2,G),torus(.052,.016,S.gold,8));Q[Q.length-1].position.set(0,.47,-.385);
  /* sea life moved in: coral on one side, glass on the other */
  Q.push(place(coral(.44,3),[-.17,.585,-.06],[-.15,0,.42]),place(coral(.32,5,'#ffb0a0'),[-.27,.50,-.12],[-.3,.6,.85]),place(coral(.26,8),[-.10,.64,-.14],[-.5,0,.05]),...[[.19,.585,-.04,.052,.34,-.1,-.42],[.25,.52,.02,.040,.24,.1,-.80],[.12,.63,-.10,.042,.26,-.35,-.15],[.27,.47,-.12,.036,.22,-.4,-1.0]].map(([x,y,z,r,h,a,b],i)=>place(group(glass(r,h,i+4)),[x,y,z],[a,0,b])));
  X.put(H,group(Q));X.fx(H,fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:6,at:[0,.75,-.1],size:[.6,.1,.4],speed:.8,scale:.8,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  trunk(X,{under:S.deep,sleeve:S.cloth,paint:(x,y)=>new THREE.Color(y>.60?S.gold:y>.45?S.brass:S.gold2),plate:S.brass,plate2:S.gold2,trim:null,belt:'#5a3a22',arm:S.navy},{lames:0});
  /* corselet of a diving suit: a wide brass bib with bolts, blue padding under it */
  [[.33,.340,.268],[.215,.330,.258],[.10,.336,.262]].forEach(([y,x,z],i)=>put(T,M(arc([{y,rx:x,rz:z},{y:y-.050,rx:x+.030,rz:z+.032},{y:y-.115,rx:x+.004,rz:z+.004}],{n:10}),i%2?S.navy:S.cloth,{jit:.12,grad:.3})));
  put(T,M(arc([{y:.845,rx:.34,rz:.300,z:.02},{y:.80,rx:.455,rz:.375,z:.015},{y:.74,rx:.468,rz:.385,z:.01}],{n:12}),S.gold,G),...Array.from({length:10},(_,i)=>{const a=(i+.5)/10*2*PI;return rivet([Math.sin(a)*.430,.805,Math.cos(a)*.352+.015],.028);}));
  collar(X,S.brass,S.gold,{h:.975,flare:.06,n:12});
  /* a pressure gauge on the left breast, straps, glass that grew in a dent on the right */
  put(T,outward(group(torus(.070,.016,S.gold,10),M(new THREE.CircleGeometry(.064,10),'#f4efd8',{kind:'glow',at:[0,0,.004]}),M(geo([-.008,-.012,.014,.012,.004,.014,-.040,.040,.014]),'#b3282a',{grad:0}),...[-.8,0,.8,1.6,-1.6].map(a=>M(geo([Math.sin(a)*.044-.004,Math.cos(a)*.044,.010,Math.sin(a)*.044+.004,Math.cos(a)*.044,.010,Math.sin(a)*.058,Math.cos(a)*.058,.010]),S.deep,{grad:0}))),.64,.62,.085,-.12),
    ...[[.60,-.62,.050,.20,1.1,.3],[.56,-.50,.036,.15,1.3,-.2],[.66,-.72,.034,.14,.9,.7],[.52,-.70,.034,.13,1.6,.4]].map(([y,a,r,h,t,z],i)=>place(group(place(group(glass(r,h,i+3)),[0,0,0],[t,0,z])),on(y,a,.050),[0,a,0])));
  /* shoulders: a great shell over a small one, foam at the rim */
  both((s,d,i)=>{const j='arm'+s;put(j,M(arc([{y:.16,rx:.12,x:-d*.04},{y:.03,rx:.245},{y:-.10,rx:.262}],{a0:d*PI/2-2,a1:d*PI/2+2,n:6}),S.navy,{jit:.13}));
    [[.52,[-d*.02,.265,-.06],[-.80,0,PI],8],[.40,[d*.05,.05,.0],[-.42,0,PI],6]].forEach(([R,p,t,n],k)=>{const g=group(...scallop(R,{n,cup:.30,open:1.22}));g.rotation.set(...t);const h=group(g);h.rotation.set(0,d*(k?1.15:.80),0);h.position.set(...p);put(j,h);});
    if(d>0)put(j,place(coral(.30,11),[d*.05,.22,-.10],[-.35,0,-d*.10]),place(coral(.22,14,'#ffb0a0'),[d*.16,.18,-.14],[-.5,0,-d*.55]));else put(j,...[[.05,.21,-.08,.050,.36,-.25,.12],[.15,.17,-.12,.042,.28,-.35,.5],[-.02,.20,-.15,.038,.24,-.6,-.1]].map(([x,y,z,r,h,a,b],q)=>place(group(glass(r,h,q+9)),[d*x,y,z],[a,0,b])));});
  vambrace(X,{under:S.navy,plate:S.brass,trim:S.gold,flare:.035,point:.06});both((s,d)=>put('fore'+s,...[.04,-.09,-.22].map((y,i)=>place(group(M(cut([[-.05,-.03],[.05,-.03],[.10,.065],[0,.02],[-.02,.05]],.02,.02),i%2?S.hi:'#8feaf0',{kind:'glow',jit:.08})),[d*(.205-.012*i),y,-.02],[0,d>0?0:PI,d>0?.9:.9])),...[-.9,.9].map(a=>rivet([Math.sin(d*PI/2+a)*.196,-.10,Math.cos(d*PI/2+a)*.196],.020))));
  /* the wave: rises over the shoulders behind him and falls into foam at the heels */
  yoke(X,S.navy);cloak(X,{len:1.52,w0:.40,w1:.80,torn:.10,seed:27,ny:8,fold:.060,paint:v=>sea(v*1.0),hemC:S.foam},K=>{const v=[],w=(v0,am,ph,th,u0=-1,u1=1)=>M(strip(K.at,Array.from({length:13},(_,i)=>{const u=lerp(u0,u1,i/12);return [u,v0+am*Math.sin(u*5+ph),(i===0||i===12)?.3:1+.4*Math.sin(u*9+ph)];}),th,.020),S.foam,{kind:'glow',jit:.05});
    for(let i=0;i<9;i++){const u=-1+i*.25,a=K.at(u,.985,.0),b=K.at(Math.min(1,u+.25),.985,.0),z=[(a[0]+b[0])/2,(a[1]+b[1])/2+.05,(a[2]+b[2])/2-.16];v.push(...a,...z,...b);}
    return [w(.36,.035,0,.026,-.9,.6),w(.55,.040,1.8,.034,-.6,.95),w(.73,.040,3.4,.044),w(.88,.030,5,.056),M(geo(v),S.foam,{jit:.10,grad:0})];});
  const tide=(x,y)=>sea(sat(.10+(-y)/.86));skirts(X,[[1.2,1.05,.66],[-1.2,1.05,.72],[2.45,1.1,.84],[-2.45,1.1,.78]],0,{paint:tide,torn:.12,n:5});
  loin(X,{len:.72,w:.50,paint:(x,y)=>new THREE.Color(y<-.58?S.gold:'#f1ead2'),torn:.06},at2=>{const g=(pts,w)=>M(strip(at2,pts,w,.016),S.navy,{grad:0,jit:.05});return [g([[0,.22],[0,.68]],.030),g([[-.42,.31],[.42,.31]],.026),g([[-.72,.52,.4],[-.55,.64],[0,.70],[.30,.67,.9]],.030),M(cut(star(4,.030,.026),.01),S.navy,{at:at2(0,.17,.018)})];});
  /* belt of lead weights, a net bag, two ends of cut rope */
  [[.55,.13],[1.05,.13],[-.55,.13],[-1.05,.13],[1.6,.13],[-1.6,.13],[2.2,.13],[-2.2,.13]].forEach(([a,w],i)=>{const m=M(box(w,.15,.075,{top:.86}),i%2?'#6f7d88':'#86949c',{...G,jit:.12});m.position.set(Math.sin(a)*.385,-.005,Math.cos(a)*.300);m.rotation.y=a;put('belt',m);});
  buckle(X,torus(.085,.022,S.gold,10),lit(rock(.052,3,.05),S.lo,S.tip,{at:[0,0,.02],scale:[1,1,.6]}));
  X.fx('back',fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:7,pts:[[-.5,-1.0,-.45],[.0,-1.1,-.48],[.5,-1.0,-.45],[.3,-.6,-.35],[-.3,-.5,-.35]],size:[.3,.1,.1],speed:.7,scale:.85,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
export function legs(o){const X=kit(o);hose(X,S.navy,S.deep);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s;
    /* padded suit: rings of cloth, brass caps */
    [-.12,-.24,-.36,-.48].forEach((y,k)=>X.put(L,thigh(d,[[y+.055,.012,PI*.98,0],[y,.045,PI*.98,0],[y-.055,.012,PI*.98,0]],k%2?S.cloth:'#174c70',{kind:'matte',n:8,mid:0})));
    X.put(L,thigh(d,[[-.06,.060,.85,.02],[-.20,.082,1.0,0,.012],[-.34,.070,.70,-.05,.012]],S.brass),thigh(d,[[-.325,.076,.76,-.052,.012],[-.360,.080,.70,-.056,.012]],S.gold),...[-.55,.95].map(a=>rivet(legAt(TH,d)(a,-.13,.082),.022)));
    X.put(N,onKnee(d,group(torus(.112,.026,S.gold,12),lit(cut(star(6,.104,.100),.060),S.lo,S.tip,{fn:(x,y)=>y>0?['#1f9cc4',S.tip]:[S.lo,S.hi]}),...[0,1,2,3].map(k=>rivet([Math.sin(k*PI/2+PI/4)*.115,Math.cos(k*PI/2+PI/4)*.115,.028],.020)),M(bar([[-.10,0],[.10,0]],.011,.055),S.gold2,G)),{off:.060}),
      greave(d,[[-.10,.036,.85,.0],[-.24,.050,1.05,0,.014],[-.42,.038,.70,-.02,.010]],S.brass),greave(d,[[-.10,.045,.88,0],[-.145,.050,.92,0]],S.gold),greave(d,[[-.385,.050,.78,-.01],[-.43,.050,.70,-.02]],S.gold));
    /* kelp and a sprig of glass on the outside */
    X.put(N,...[[.10,.30,0],[.55,.24,1]].map(([a,l,k])=>place(group(paintBy(pipe([[0,0,0,.020],[.03,l*.35,0,.030],[-.02,l*.7,.01,.024],[.02,l,0,0]],{n:4,flat:.35,seed:k}),(x,y)=>new THREE.Color(blend('#1f5f56','#6fc79a',y/l)),{jit:.12,grad:0})),[d*.165,-.10,-.05],[-.2,0,-d*a])),place(group(glass(.034,.22,i+3)),[d*.165,-.06,-.02],[-.25,0,-d*.95]));});
  X.fx('hips',fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:4,at:[0,-.80,.1],size:[.8,.2,.4],speed:.7,scale:.65,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
/* lead boots of a diver: brass caps, two straps, and the water that splashes up at every step */
export function boots(o){const X=kit(o),Z=TOES.square;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,'#6d4a2e',{jit:.12}),soleOf(Z,'#5f6c76',{th:.070,out:.024}),instep(Z,.17,.375,S.gold,{out:.022}),instep(Z,-.02,.10,S.brass,{out:.020}),...[-.10,.10].map(x=>rivet([x,.035,.285],.022)),rivet([0,.060,.285],.022),under('#38c8e0',.42,.44));
    X.put(N,shaft([[-.62,.130,.140],[-.42,.158,.166],[-.22,.200,.206]],'#6d4a2e'),...[-.50,-.37].map(y=>M(arc([{y:y+.028,rx:.178-(y+.5)*-.12,rz:.188-(y+.5)*-.12},{y:y-.028,rx:.174-(y+.5)*-.12,rz:.184-(y+.5)*-.12}],{n:8}),S.navy,{jit:.12})),...[-.50,-.37].map(y=>place(group(M(box(.075,.070,.03),S.gold,G)),[d*.06,y,.190+(y+.5)*.12],[0,d*.3,0])),M(arc([{y:-.255,rx:.215,rz:.222},{y:-.235,rx:.248,rz:.254},{y:-.185,rx:.250,rz:.256},{y:-.170,rx:.20,rz:.21}],{n:9}),S.gold,G),...Array.from({length:5},(_,k)=>{const a=(k-2)*.62;return rivet([Math.sin(a)*.250,-.210,Math.cos(a)*.256],.020);}));
    /* splash: a crown of water round the ankle */
    const w=live(Array.from({length:8},(_,k)=>{const a=(k+.5)/8*2*PI,h=[.20,.13,.24,.15][k%4],t=lit(pipe([[0,0,0,.040],[0,h*.5,.035,.030],[0,h,.105,0]],{n:4,flat:.6,seed:k}),'#1480b4',S.foam,{fn:(x,y)=>['#1480b4',y>h*.5?S.foam:S.hi]}),g=group(t);g.position.set(Math.sin(a)*.215,0,Math.cos(a)*.275+.05);g.rotation.y=a;return g;}),[0,-.150,0]);X.put(F,w.o);X.ticks.push(t=>{const k=Math.sin(t*2.2+i*2);w.i.scale.set(1+.04*k,1+.22*k,1+.04*k);});});
  X.fx('root',fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:7,at:[0,.12,.05],size:[1.5,.06,1.0],speed:.75,scale:.8,seed:8}));
  return X.out(['foot']);}
/* Low Tide: a trident with teeth of glass; a ring of water runs along the shaft */
export function weapon(o){const Q=[],L=[],y0=-1.30;
  Q.push(M(loft([{y:y0,rx:.036,rz:.036},{y:.2,rx:.042,rz:.042},{y:1.02,rx:.048,rz:.048}],{n:6}),S.gold2,{...G,jit:.12}),M(loft([{y:y0-.12,rx:.004,rz:.004},{y:y0,rx:.055,rz:.055},{y:y0+.08,rx:.040,rz:.040}],{n:6}),S.gold,G),...grip(-.18,.18,.056,{wrap:S.navy,trim:S.gold},{turns:5}),...[-.55,.45,.72].map(y=>M(loft([{y:y-.03,rx:.056,rz:.056},{y,rx:.072,rz:.072},{y:y+.03,rx:.056,rz:.056}],{n:7}),S.gold,G)));
  /* rope wound round it, one end loose */
  Q.push(M(pipe(Array.from({length:20},(_,i)=>{const u=i/19,a=u*2*PI*3.5;return [Math.sin(a)*.056,lerp(.47,.70,u),Math.cos(a)*.056,.014];}),{n:3}),'#d9c79a',{jit:.12}),M(pipe([[.05,.48,.02,.014],[.11,.36,.03,.013],[.09,.22,.02,.012],[.12,.12,.02,.018],[.12,.06,.02,0]],{n:4}),'#d9c79a',{jit:.12}));
  /* the fork: an anchor turned upside down */
  Q.push(M(bar([[-.33,1.40],[-.31,1.20],[-.20,1.06],[0,1.00],[.20,1.06],[.31,1.20],[.33,1.40]],[.030,.042,.050,.056,.050,.042,.030],[.034,.044,.050,.054,.050,.044,.034]),S.gold,G),M(bar([[0,.98],[0,1.44]],[.050,.034],[.050,.036]),S.gold,G),...[1,-1].map(d=>M(plate([[d*.27,1.28],[d*.42,1.18],[d*.375,1.34]].sort((a,b)=>Math.atan2(a[1]-1.27,a[0]-d*.35)-Math.atan2(b[1]-1.27,b[0]-d*.35)),.06,{bevel:.012}),S.gold,G)));
  const tooth=(x,y,l,w,k)=>{const b=blade([[0,-w*.8,w*.8],[.18,-w,w],[.40,-w*.70,w*.70],[1,0,0]],{blade:'#fff',edge:'#fff'},{y,len:l,t:w*.62,mid:.35,seed:k});return b.map((m,q)=>place(group(byY(M(m.geometry,'#ffffff',{kind:'glow',jit:.16,seed:k+q}),[[y,q?'#0f6aa0':'#1480b4'],[y+l*.45,q?S.hi:'#8feaf0'],[y+l,S.foam]],{keep:.7})),[x,0,0]));};
  Q.push(...tooth(0,1.42,.72,.088,3),...tooth(.335,1.36,.50,.070,4),...tooth(-.335,1.36,.50,.070,5),...[[0,1.44],[.33,1.38],[-.33,1.38]].map(([x,y])=>M(loft([{y:y-.04,rx:.045,rz:.045},{y,rx:.068,rz:.060},{y:y+.04,rx:.045,rz:.045}],{n:7}),S.gold,G)),...[1,-1].map(z=>group(M(cut(star(7,.088,.074),.03),S.gold,{...G,at:[0,1.05,z*.045],rot:[0,z>0?0:PI,0]}),lit(rock(.056,3,.05),S.lo,S.tip,{at:[0,1.05,z*.075],scale:[1,1,.6]}))),place(coral(.22,21),[.10,1.03,.04],[.2,0,-.9]));
  /* water that circles the head of the fork */
  const w=live(Array.from({length:18},(_,i)=>{const a=i/18*2*PI,b=(i+1.05)/18*2*PI,e=x=>.045+.040*Math.pow(.5+.5*Math.sin(x*2+.6),2),P=(x,r,y)=>[Math.sin(x)*r,y+.055*Math.sin(x*2),Math.cos(x)*r],v=[];v.push(...P(a,.40,-e(a)*.6),...P(b,.40,-e(b)*.6),...P(b,.44+e(b)*.5,e(b)),...P(a,.40,-e(a)*.6),...P(b,.44+e(b)*.5,e(b)),...P(a,.44+e(a)*.5,e(a)));return paintBy(geo(v),(x,y)=>new THREE.Color(y>.03?S.foam:y>-.01?S.hi:'#1480b4'),{kind:'glow',jit:.10,grad:0,smooth:1});}),[0,.90,0],[.22,0,.10]);L.push(w.o);
  const f=fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:10,at:[0,1.25,0],size:[.75,.6,.5],speed:.8,scale:.9,seed:3});L.push(f.o);
  return wield({o:Q,fl:L,lock:true,hold:{at:[-.92,1.40,.42],el:[-1.1,1.2,-.6],dir:[-.05,1,.03],face:[.08,0,1]},ticks:[f.tick,t=>{w.i.rotation.y=t*.9;}]});}
