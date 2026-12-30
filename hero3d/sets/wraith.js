/* The Perfection Wraith's set: the last ronin. Every sword he ever broke stands behind him like a fan, mended with light. Black lacquer laced in crimson, a bitten straw hat with demon horns through it,
   and the white demon mask that once broke and was mended with gold.
   Crown piece: Good Enough, the Blade (mythic/m_wraith.js). Wearing all six he drops into a stance (crouch), sword drawn (DRAWN in mythic/m_wraith.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,box,grid,C,blend,cape,
  G,ringOf,skirts,soleOf,footOf,shaft,under,hoodAndEyes,mosaic,legAt,TH,SH,onLeg,pelvis,arms,grow,fx,hornOf,flip} from './_kit.js';
import {demon,stump} from './demon.js';
const S={lac:'#1a1a23',lac2:'#262630',red:'#b01f2b',red2:'#6f1420',gold:'#e8ab3e',lit:'#ffcf62',hot:'#ff4a22',straw:'#c49a56',straw2:'#7d5a30',cloth:'#23212b',cloth2:'#16151d',bone:'#efe6d0',hair:'#dfe2ea',rope:'#d9c79a'},M=mesh;
const wire=(P,r=.010,n=4,c=S.gold,k=G)=>M(pipe(P.map(p=>p.length>3?p:[...p,r]),{n}),c,k);
export const whole=eq=>!!eq&&['weapon','helm','chest','legs','boots','trinket'].every(k=>/^([me]_wraith|s_wraith_)/.test((eq[k]||{}).id||''));
/* a long torn strip of cloth on the wind, two hinged halves. path(u) -> [x,y,z], w(u) = half width; it hangs on a joint at path(0) */
const mist=ramp([[0,'#5e101c'],[.45,'#a01c28'],[.85,'#d23a34'],[1,'#ff8a5a']]),silver=ramp([[0,'#6f7488'],[.35,'#c3c8d6'],[1,'#ffffff']]);
export function streamer(path,w,paint=mist,{n=9,seed=1,lean=.35,sway=.12,s=1.2}={}){const r=rng(seed),R=Array.from({length:n+1},(_,i)=>{const u=i/n,p=path(u),k=w*(1-.30*u)*(i&&i<n?.88+r()*.24:1),z=lean*k*Math.sin(u*7+seed);return [[p[0],p[1]+k,p[2]+z],[p[0]+(i===n?-.10*Math.sign(p[0]||1):0),p[1],p[2]-k*.45],[p[0],p[1]-k*(i===n?1.7:1),p[2]+z]];}),m=n>>1;
  const part=(a,b)=>{const v=grid(R.slice(a,b+1)),us=[];for(let i=a;i<b;i++)for(let j=0;j<4;j++)us.push((i+.5)/n);const g=M(geo(v),'#ffffff',{jit:.13,grad:0,seed}),c=g.geometry.attributes.color;us.forEach((u,t)=>{const q=paint(u);for(let k=t*3;k<t*3+3;k++)c.setXYZ(k,c.getX(k)*q.r,c.getY(k)*q.g,c.getZ(k)*q.b);});return g;};
  const tail=swing(path(m/n),{y:sway*1.7,z:sway*.9,s,p:seed-1},part(m,n)),root=swing(path(0),{y:sway,z:sway*.5,s,p:seed},part(0,m));tail.position.sub(new THREE.Vector3(...path(0)));root.add(tail);return root;}

/* the hat: a wide cone of straw. at(a,t): a = angle (0 = front), t 0 at the top .. 1 at the rim; the front hangs lower */
const HAT=(a,t,e=0)=>{const r=.700*t,y=.840-.375*Math.pow(t,.86)+e;return [Math.sin(a)*r,y-.055*Math.cos(a)*t,Math.cos(a)*r+.035];};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#14131a'),Q=[];X.put(H,E.head.slice(0,-1));
  /* the demon mask: white, broken over one eye, gold poured into the breaks, a fire behind it */
  Q.push(place(group(demon({c:S.bone,c2:'#b9a98c',brow:S.red,cracks:1,seed:4})),[0,.165,.150],[.02,0,0],[.60,.56,.62]));
  /* two horns go right through the hat. The left one snapped: its point hangs in the air on a thread of light */
  const HC=[[0,'#17121a'],[.30,'#4a1420'],[.62,S.red],[.86,S.gold],[1,'#fff2c4']],hp=d=>[[d*.20,.46,.20,.090],[d*.40,.66,.24,.088],[d*.62,.80,.22,.074],[d*.76,.97,.14,.052],[d*.75,1.14,.04,.026],[d*.68,1.25,-.02,0]];
  Q.push(hornOf(hp(-1),HC,{n:6}),hornOf([...hp(1).slice(0,3),[.67,.85,.20,.066]],[[0,'#17121a'],[.5,'#4a1420'],[1,S.red]],{n:6}));
  const tip=live([hornOf([[.715,.915,.18,.060],[.765,1.00,.13,.050],[.76,1.16,.04,.026],[.69,1.27,-.02,0]],[[0,S.red],[.55,S.gold],[1,'#fff2c4']],{n:6}),M(gem(.050,1.3),S.lit,{kind:'glow',at:[.69,.88,.19]})]);X.put(H,tip.o);X.ticks.push(t=>{tip.i.position.set(.012+.010*Math.sin(t*1.3),.018+.014*Math.sin(t*1.1),0);});
  [1,-1].forEach(d=>[.30,.62].forEach((u,i)=>{const [A,B]=[hp(d)[i+1],hp(d)[i+2]],m=A.map((v,k)=>(v+B[k])/2);if(d>0&&i)return;Q.push(M(gem(m[3]*1.25,.42),S.gold,{...G,at:m.slice(0,3),rot:[0,0,-d*(i?.7:1.0)]}));}));
  /* hat: straw in rays, a bite out of the rim, a crack mended with gold */
  const N=30,bite=i=>{const a=i/N*2*PI-PI;return a>.42&&a<1.05?[.80,.73,.84,.90][i%4]:1+((i*7)%5-2)*.009;},A=i=>i/N*2*PI-PI,TT=[.035,.22,.42,.62,.82,1];
  const top=geo(grid(TT.map(t=>Array.from({length:N+1},(_,i)=>HAT(A(i),t*(t>.8?bite(i%N):1)))))),r0=new THREE.Color();
  Q.push(paintBy(top,(x,y,z)=>{const a=Math.atan2(x,z-.035),R=Math.hypot(x,z-.035)/.70,k=Math.floor((a+PI)/(2*PI)*N);return r0.set(blend(blend(S.straw,S.straw2,(k%3)*.26+(Math.floor(R*5)%2)*.16),'#3a2718',sat((R-.72)*1.5)+sat((.16-R)*4))).clone();},{jit:.13,grad:0}),
    M(geo(grid(TT.slice().reverse().map(t=>Array.from({length:N+1},(_,i)=>HAT(A(i),t*(t>.8?bite(i%N):1)*.995,-.022))))),'#2a1c14',{jit:.16,grad:0}));
  [.40,.70].forEach(t=>Q.push(wire(Array.from({length:N+1},(_,i)=>HAT(A(i),t,.006)),.011,4,S.red2,{jit:.1})));
  Q.push(wire(Array.from({length:N+1},(_,i)=>HAT(A(i),bite(i%N),-.008)),.019,4,S.straw2,{jit:.2}));
  const cr=(P,w)=>M(strip((a,t,e)=>HAT(a,t,e),P,w,.014),S.lit,{kind:'glow',jit:.05});Q.push(cr([[.72,.74,1],[.55,.60],[.80,.46],[.45,.30,.2]],.024),cr([[.55,.60],[.28,.66],[.12,.56,.2]],.015),cr([[-.62,.99,.8],[-.55,.84],[-.72,.72,.1]],.016));
  Q.push(M(loft([{y:.79,rx:.085,rz:.085,z:.035},{y:.845,rx:.060,rz:.060,z:.035},{y:.90,rx:0.002,rz:.002,z:.035}],{n:6}),S.gold,G));
  /* crimson cords from under the hat, with tassels */
  [1,-1].forEach(d=>Q.push(wire([[d*.30,.52,.10],[d*.275,.25,.13],[d*.19,.02,.17],[d*.05,-.10,.20]],.014,4,S.red,{jit:.1})));
  X.put(H,...[1,-1].map(d=>swing([d*.50,.45,.42],{x:.12,z:.14,s:1.3,p:d},wire([[d*.50,.45,.42],[d*.505,.33,.43]],.008,4,S.red,{jit:.1}),M(gem(.026,1),S.gold,{...G,at:[d*.505,.315,.43]}),M(loft([{y:.13,rx:.034,rz:.034},{y:.22,rx:.030,rz:.030},{y:.30,rx:.010,rz:.010}],{n:5,jag:.1,seed:3}),S.red,{at:[d*.505,0,.43],jit:.18}))));
  /* a great white mane on the wind */
  const T=(d,y,l,z=0)=>u=>[d*.10+(.22+.78*u)*u*l,y+.20*Math.sin(u*2.5)-.40*u*u+.06*Math.sin(u*8+d*2),-.27-z-(.30*u-.12*u*u)*l];
  X.put(H,streamer(T(-1,.20,1.05),.120,silver,{seed:3,sway:.12,lean:.5}),streamer(T(1,.04,1.15,.05),.130,silver,{seed:5,sway:.14,s:1.05,lean:.5}),streamer(T(0,-.14,.95,.02),.110,silver,{seed:8,sway:.15,s:1.1,lean:.5}));
  [1,-1].forEach(d=>Q.push(M(pipe([[d*.24,.44,.08,.060],[d*.31,.22,.13,.078],[d*.33,-.04,.17,.058],[d*.27,-.34,.24,0]],{n:5}),S.hair,{jit:.16}),M(pipe([[d*.27,.40,.0,.055],[d*.36,.14,.03,.064],[d*.40,-.14,.07,0]],{n:5}),'#b9becb',{jit:.16})));
  X.fx(H,fx('ember',{color:'#ffb060',color2:'#c81e12',n:7,at:[0,.95,.1],size:[.8,.4,.4],speed:.6,scale:.65,seed:5}));
  X.put(H,group(Q));return X.out(['hair','face']);}
/* lacquered lames: a gold hem and crimson lacing in pairs */
const lame=(y,h,x,z,A,c,o={})=>[M(arc([{y,rx:x-.022,rz:z-.022},{y:y-.02,rx:x,rz:z},{y:y-h,rx:x+.020,rz:z+.020,dip:o.dip||0}],A),c,{...G,jit:.08,grad:.35}),M(arc([{y:y-h+.014,rx:x+.024,rz:z+.024,dip:o.dip||0},{y:y-h-.012,rx:x+.026,rz:z+.026,dip:o.dip||0}],A),S.gold,G)];
const lace=(f,a,w=.022,c=S.red)=>[-.055,.055].map(q=>M(geo([...f(a+q-w,0),...f(a+q-w,1),...f(a+q+w,1),...f(a+q-w,0),...f(a+q+w,1),...f(a+q+w,0)]),c,{jit:.14,grad:0}));
/* a paper charm with brush strokes */
const charm=(l=.30,s=1)=>group(M(geo(grid([0,.5,1].map(v=>[-.055,.055].map(x=>[x*(1+.06*v),-l*v,.02*Math.sin(v*3)])))),S.bone,{jit:.08,grad:.1}),...[[.18,.030],[.34,.036],[.52,.024],[.70,.034]].map(([v,w],i)=>M(geo(grid([v-.045,v+.045].map(q=>[-w,w].map(x=>[x,-l*q+(i%2?x*.4:-x*.3),.02*Math.sin(q*3)+.006])))),S.red,{jit:.1,grad:0})));
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  put(T,M(arc(grow(.010),{n:10,tw:1,jag:.02,seed:4}),S.cloth2,{jit:.13,grad:.35}));arms(X,{sleeve:S.cloth2,under:S.cloth});
  /* breastplate in lames, a crimson coat that falls open over it */
  [[.80,.17,.445,.335],[.655,.16,.470,.355],[.515,.15,.455,.345],[.385,.14,.415,.330],[.265,.135,.388,.312],[.150,.135,.380,.304]].forEach(([y,h,x,z],i)=>{const A=i?{a0:-PI,a1:PI,n:12}:{a0:-.95,a1:.95,n:6};put(T,...lame(y,h,x,z,A,i%2?S.lac:S.lac2));if(i)[-1.02,-.60,-.20,.20,.60,1.02].forEach(a=>put(T,...lace((u,v)=>[Math.sin(u)*(x+.030),y-.025-v*(h-.045),Math.cos(u)*(z+.030)],a,.020)));});
  /* a mended crack across the breast */
  [[S.hot,1.9,.132],[S.lit,1,.137],['#fff6da',.42,.142]].forEach(([c,w,e])=>put(T,M(strip(at,[[-.46,.80,.3],[-.20,.66,1.2],[-.32,.55],[.05,.47,1.3],[-.10,.35],[.22,.22,.9],[.10,.10,.2]],.046*w,e),c,{kind:'glow',jit:.05}),M(strip(at,[[-.20,.66,1.1],[.12,.63],[.34,.74,.2]],.032*w,e),c,{kind:'glow',jit:.05}),M(strip(at,[[.05,.47,1],[.32,.44],[.50,.52,.2]],.028*w,e),c,{kind:'glow',jit:.05})));put(T,halo(.42,S.hot,.34,[0,.52,.50],{n:12}));
  /* coat: two crimson lapels, black inside */
  put(T,...[1,-1].flatMap(d=>[M(strip(at,[[d*.62,.90,.8],[d*.80,.74],[d*.92,.50],[d*.98,.24,.9]],.20,.115),S.red,{jit:.12,grad:.2}),M(strip(at,[[d*.50,.90,.8],[d*.64,.74],[d*.74,.50],[d*.80,.24,.9]],.040,.130),S.gold,G)]),M(arc([{y:.94,rx:.25,rz:.24},{y:.86,rx:.40,rz:.32},{y:.62,rx:.53,rz:.42},{y:.30,rx:.47,rz:.40}],{a0:PI-1.75,a1:PI+1.75,n:8,jag:.02}),S.red2,{jit:.14,grad:.2}));
  const K=cape({len:1.62,w0:.42,w1:.86,torn:.34,seed:5,sweep:.36,nx:10,ny:7,split:.30,fold:.06}),cp=ramp([[0,S.red2],[.35,'#971a26'],[.75,'#7a1522'],[1,'#1d1118']]);
  put('back',swing([0,.20,-.08],{x:.09,z:.04,y:.05,s:1.05,p:0},paintBy(K.g,(x,y)=>cp(sat((.25-y)/1.6)),{jit:.15,grad:0}),...[-.62,-.2,.25,.66].map((u,i)=>M(geo(grid([.50,.60,.70].map((v,j)=>[-.05,.05].map(w=>K.at(u+w*(1.2-j*.3)+(j%2?.05:0),v+(i%2)*.10,.014))))),S.lit,{kind:'glow',jit:.1,grad:0}))));
  /* every sword he broke, in a fan behind him. The points hang loose, and light holds them where they belong */
  const N=7,st=[],tips=[[],[]];for(let i=0;i<N;i++){const a=(i-3)*.47,q=[.90,1.0,1.04,.98,1.04,1.0,.90][i],[body,tip]=stump(q*1.62,.125,[.66,.72,.68,.80,.68,.72,.66][i],[2,4,6,8,5,3,1][i]),pos=[Math.sin(a)*.10,-.02+Math.cos(a)*.10,-.30-.018*(i%2)],r=[0,0,-a];st.push(place(group(body),pos,r));tips[i%2].push(place(group(tip),pos,r));}
  const F=live(st);F.o.userData.rigid=true;put('back',F.o);tips.forEach((k,i)=>{const L=live(k);L.o.userData.rigid=true;put('back',L.o);X.ticks.push(t=>{L.i.scale.setScalar(1.018+.016*Math.sin(t*1.2+i*2.6));L.i.position.y=.006*Math.sin(t*.9+i);});});
  /* shoulders: on the left the demon he fought, horns and all; on the right great boards that sweep out like a wing */
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2,B=[],k0=d>0?.92:.96;
    const P=(u,v,e=0)=>{const a=u*1.02,r=.335+(d>0?.17:.20)*v*v+.05*v+e;return [d*(Math.cos(a)*r+.02),.26-.72*v-.05*Math.abs(u)*(1-v)+(d>0?0:.10*u*u*v),Math.sin(a)*(r+.075)];},n=5;
    for(let k=0;k<n;k++){const v0=k/n,v1=(k+1.12)/n,us=[-1,-.5,0,.5,1],fl=a=>d>0?a.slice().reverse():a,row=(v,e)=>fl(us.map(u=>P(u,v+(k===n-1&&e>0&&v>.9?.10*(1-Math.abs(u)):0),e)));
      B.push(M(geo(grid([row(v0,-.012),row(lerp(v0,v1,.15),.026),row(v1,.036)])),k===2?S.red:k%2?S.lac:S.lac2,{...G,jit:.09,grad:.3}),M(geo(grid([row(v1-.034,.044),row(v1+.014,.050)])),S.gold,G),M(geo(grid([row(v0,-.03),row(v1,.0)].reverse())),'#120f14',{jit:.1,grad:0}));
      if(d<0||k>2)[-.72,-.24,.24,.72].forEach(u=>{const f=(q,t)=>P(q,lerp(v0,v1,.12+t*.62),.046+.004*t);B.push(...lace((q,t)=>d>0?f(2*u-q,t):f(q,t),u,.036,k===2?S.lit:S.red));});}
    B.push(wire([-1,-.5,0,.5,1].map(u=>P(u,.0,.004)),.034,5));
    if(d>0){B.push(place(group(demon({c:'#c22532',c2:'#5a0f1a',brow:S.gold,horns:.62,seed:7})),P(-.30,.50,.06),[-.16,PI/2-.80,-.10,'YXZ'],[.86,.80,.84]));}
    else [[-.62,.66,-.25],[-.05,.86,.0]].forEach(([u,l,z],q)=>{const p=P(u,-.02,-.05);B.push(place(hornOf([[0,-.06,0,.060],[-.10,l*.30,0,.066],[-.13,l*.55,0,.045],[-.06,l*.86,0,0]],[[0,'#17121a'],[.5,S.red],[.85,S.gold],[1,'#fff2c4']],{n:5}),p,[z*.9,0,.42]));});
    const g=place(group(B),[0,.075,0],[0,-d*.34,-d*(d>0?.10:.02)]);g.scale.setScalar(k0);
    /* the boards of the sword arm hang from the shoulder, not from the arm: in a blow they stay at his side instead of in front of him */
    if(d>0)put(j,g);else{const h=live([g],[d*.46,.74,0],[-.02,0,-.40]);h.o.userData.sway={x:.03,z:.02,s:1.1,p:1};put(T,h.o);}
    /* torn sleeve, lacquered splints on the forearm, gold rings */
    const f='fore'+s;put(f,M(arc([{y:.06,rx:.185},{y:-.06,rx:.205},{y:-.17,rx:.190}],{n:8,jag:.03,torn:.05,seed:i+3}),S.red2,{jit:.14}),M(arc([{y:-.04,rx:.165},{y:-.42,rx:.128}],{n:8}),S.cloth,{jit:.12}));
    [-.78,-.26,.26,.78].forEach((u,k)=>put(f,M(arc([{y:-.05-.03*(1-Math.abs(u)),rx:.205},{y:-.12,rx:.215},{y:-.40,rx:.168}],{a0:O+u-.22,a1:O+u+.22,n:2}),k%2?S.lac:S.lac2,{...G,jit:.08,grad:.3})));put(f,...[-.14,-.27,-.39].map((y,k)=>M(arc([{y:y+.016,rx:.222-k*.018},{y:y-.016,rx:.220-k*.018}],{a0:O-1.15,a1:O+1.15,n:6}),k===1?S.red:S.gold,G)));});
  /* scarf: a heavy fold and two long torn ends */
  put(T,M(arc([{y:.97,rx:.235,rz:.245,z:.02,dip:.05},{y:.925,rx:.325,rz:.335,z:.025,dip:.075},{y:.83,rx:.365,rz:.355,z:.025,dip:.10},{y:.77,rx:.30,rz:.29,z:.02,dip:.08}],{n:11,tw:1,jag:.05,seed:6}),S.red,{jit:.18,grad:.35}));
  const sc=(l,h,z,k)=>u=>[.12+l*u,.90+h*Math.sin(u*2.3)-.22*u*u+.05*Math.sin(u*8+k),-.34-z*Math.sin(u*1.7)];put(T,streamer(sc(1.02,-.16,.46,0),.125,mist,{seed:2,n:11,sway:.10}),streamer(sc(.82,-.42,.52,2),.100,mist,{seed:7,n:9,sway:.12,s:1.05}));
  /* belt: black sash, straw rope of a shrine with charms and a great knot */
  const J='belt',W=(y,r,h)=>arc([{y:y+h,rx:.375+r,rz:.305+r},{y,rx:.402+r,rz:.332+r},{y:y-h,rx:.380+r,rz:.312+r}],{n:11,jag:.02,seed:3+r*99});put(J,M(W(.035,0,.075),S.red2,{jit:.13}));
  const rope=(P,r)=>{const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),n=P.length*3;return M(pipe(Array.from({length:n+1},(_,i)=>[...V.getPoint(i/n).toArray(),r*(i%2?1.20:.84)]),{n:6}),S.rope,{jit:.16,grad:0});};
  put(J,rope(Array.from({length:11},(_,i)=>{const a=PI+i/10*2*PI;return [Math.sin(a)*.45,-.01-.055*Math.cos(a),Math.cos(a)*.385];}),.062));
  put(J,M(gem(.110,.9),S.rope,{at:[0,-.065,.425],jit:.15}),...[[-.05,.30,1],[.06,.38,2]].map(([x,l,k])=>swing([x,-.08,.40],{x:.12,z:.08,s:1.2,p:k},rope([[x*.4,-.07,.40],[x*1.1,-.07-l*.5,.43],[x*1.6,-.07-l,.44]],.030),M(loft([{y:-.14,rx:.055,rz:.055},{y:0,rx:.028,rz:.028}],{n:6,jag:.1}),S.rope,{at:[x*1.6,-.07-l,.44]}))));
  [-.62,.55].forEach((a,i)=>put(J,swing([Math.sin(a)*.45,-.04,Math.cos(a)*.39],{x:.16,z:.10,s:1.4,p:i*2},place(charm(.32),[Math.sin(a)*.47,-.06,Math.cos(a)*.41],[-.10,a,0]))));
  /* skirt of lames round the hips, laced */
  [[-.52,.62],[.52,.62],[-1.45,.68],[1.45,.68],[2.45,.6],[-2.45,.6]].forEach(([a,w],q)=>{const h=y=>{const t=-y/.8,s=1-Math.pow(1-Math.min(1,t),1.7);return [.385+.21*s,.315+.19*s];};[-.09,-.215,-.34].forEach((y,k)=>{const [x,z]=h(y),[x2,z2]=h(y-.14),A={a0:a-w*.5-.02*k,a1:a+w*.5+.02*k,n:3};put(J,M(arc([{y,rx:x,rz:z},{y:y-.14,rx:x2+.02,rz:z2+.02}],A),(k+q)%2?S.lac:S.lac2,{...G,jit:.08,grad:.3}),M(arc([{y:y-.126,rx:x2+.024,rz:z2+.024},{y:y-.152,rx:x2+.028,rz:z2+.028}],A),S.gold,G));[-.16,.16].forEach(u=>put(J,...lace((t,v)=>{const X1=lerp(x,x2,v)+.028,Z1=lerp(z,z2,v)+.028;return [Math.sin(t)*X1,y-.02-v*.10,Math.cos(t)*Z1];},a+u*(w/.62),.018)));});});
  X.fx(T,fx('ember',{color:'#ffb060',color2:'#c81e12',n:10,pts:[[.7,.9,-.2],[-.6,.6,-.2],[.9,.3,-.3],[-.4,.1,-.4]],size:[.4,.4,.2],speed:.6,scale:.75,seed:2}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase'],{glove:'#1b1a22'});}
/* the stance: lower, left foot forward, body turned, head to the front. Two-bone legs, feet flat */
function crouch(J,f){const V=(...a)=>new THREE.Vector3(...a),Qn=()=>new THREE.Quaternion(),D=V(0,-1,0);J.hips.position.y-=.15;J.hips.rotation.set(0,-.34,0);J.torso.rotation.set(.20,.04,.02);J.head.rotation.set(-.12,.26,-.02);J.root.updateMatrixWorld(true);
  const a=.60*f.ll,b=.56*f.ll,y=.17*f.ft+.002,w=(f.hp+f.lt)/2;[['L',.33*w+.06,.24,.26,[.55,1,1.0]],['R',-.36*w-.07,-.30,-.62,[-.80,1,.55]]].forEach(([s,x,z,yaw,k])=>{const leg=J['leg'+s],shin=J['shin'+s],foot=J['foot'+s],hq=J.hips.getWorldQuaternion(Qn()),P=leg.getWorldPosition(V()),u=V(x,y,z).sub(P),d=Math.min(u.length(),(a+b)*.999);u.normalize();const c=Math.min(1,(a*a+d*d-b*b)/(2*a*d)),n=V(k[0],0,k[2]);n.addScaledVector(u,-n.dot(u)).normalize();
    const e=u.clone().multiplyScalar(a*c).addScaledVector(n,a*Math.sqrt(1-c*c)),g=u.clone().multiplyScalar(d).sub(e).normalize();const fr=(down,fw)=>{const Y=down.clone().normalize().negate(),Z=fw.clone().addScaledVector(Y,-fw.dot(Y)).normalize();return Qn().setFromRotationMatrix(new THREE.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z));},F=V(Math.sin(yaw),0,Math.cos(yaw)),A=fr(e,F),B=fr(g,F),T=Qn().setFromAxisAngle(V(0,1,0),yaw);
    leg.quaternion.copy(hq.clone().invert().multiply(A));shin.quaternion.copy(A.clone().invert().multiply(B));foot.quaternion.copy(B.clone().invert().multiply(T));});J.root.updateMatrixWorld(true);}
export function legs(o){const X=kit(o);X.put('hips',pelvis(S.cloth2));X.both((s,d,i)=>{const L='leg'+s,N='shin'+s;
    /* wide split trousers that hang over the knee, blood red inside, and a hem that smoulders */
    X.put(L,M(ringOf([[.10,.195,.225],[-.10,.275,.285],[-.34,.325,.325],[-.58,.335,.335]].reverse(),{n:14,rot:i*.3,jag:.10,seed:i+3}),S.cloth,{jit:.16,grad:.35}));
    const hem=[[.10,.300,.310],[-.06,.345,.350],[-.22,.375,.385],[-.34,.400,.415]],hg=ramp([[0,'#ff9a3a'],[.22,S.red],[.55,S.red2],[1,S.cloth]]);
    X.put(N,paintBy(arc(hem.map(([y,x,z])=>({y,rx:x,rz:z})),{n:14,torn:.17,jag:.06,seed:i+6}),(x,y)=>hg(sat((y+.44)/.46)),{jit:.16,grad:0}),M(arc(hem.map(([y,x,z])=>({y,rx:x-.022,rz:z-.022})),{n:14,torn:.12,jag:.05,seed:i+9}),S.red2,{jit:.16}),M(ringOf([[.0,.20,.21],[-.30,.165,.175]].reverse(),{n:8}),S.cloth2,{jit:.13}));
    /* thigh: three broad boards that stand off the leg. One lace is gone and nobody noticed */
    const O=d*.55;[[.02,.300,.330],[-.155,.345,.365],[-.33,.385,.400]].forEach(([y,x,z],k)=>{const A={a0:O-1.02,a1:O+1.02,n:6};X.put(L,...lame(y,.185,x,z,A,k===1?S.red:k?S.lac:S.lac2,{dip:.035}));[-.70,-.24,.24,.70].forEach((u,q)=>{if(i&&k===1&&q===1)return;X.put(L,...lace((t,v)=>[Math.sin(t)*(x+.028),y-.03-v*.115,Math.cos(t)*(z+.028)],O+u,.022,k===1?S.lit:S.red));});});
    /* knee: a small white demon that bites, one eye broken */
    X.put(N,place(group(demon({c:S.bone,c2:'#a8977a',brow:S.gold,horns:1,nx:8,ny:9,seed:i+4})),[0,.02,.275],[-.10,0,0],[.40,.40,.52]));});
  const out=X.out(['thigh','shin','pelvis']);if(whole(o.eq))out.pose=crouch;return out;}
/* split-toe boots on straw; three blades stand up from every shin and the ground smoulders where he stepped */
export function boots(o){const X=kit(o),Z=[[-.185,.105,-.115,.07],[-.06,.135,-.115,.11],[.08,.146,-.115,.060],[.20,.142,-.115,.018]];X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    const toe=(x0,x1,z1,r0,r1)=>M(pipe([[x0,-.058,.13,r0],[(x0+x1)/2,-.058,.22,r0*1.02],[x1,-.066,z1-.05,r1],[x1,-.088,z1,r1*.45]],{n:6,flat:.95}),S.cloth,{jit:.12,grad:.3});
    X.put(F,footOf(Z,S.cloth),toe(-d*.076,-d*.086,.385,.062,.054),toe(d*.048,d*.042,.365,.088,.072),soleOf([...Z,[.35,.130]],S.straw,{th:.062,out:.032}),M(pipe([[-d*.155,-.10,.03,.022],[-d*.10,.05,.045,.024],[0,.112,.04,.024],[d*.10,.05,.045,.024],[d*.155,-.10,.03,.022]],{n:4}),S.red,{jit:.14}),
      /* a lacquered plate over the instep with a golden claw at each toe */...[[.02,.150,.105,S.red],[.12,.150,.062,S.lac2]].map(([z,w,y,c])=>M(arc([{y:0,rx:w,rz:.02},{y:-.075,rx:w*1.04,rz:.05}],{a0:-1.4,a1:1.4,n:4}),c,{...G,at:[0,y,z],rot:[-1.05,0,0]})),
      ...[[-d*.086,.350],[d*.005,.340],[d*.085,.330]].map(([x,z],k)=>M(pipe([[x,-.030,z-.03,.026],[x,-.030,z+.05,.022],[x,-.075,z+.115,0]],{n:4}),S.gold,G)),under(S.hot,.60,.50));
    X.put(N,shaft([[-.62,.125,.135],[-.44,.150,.158],[-.22,.186,.192]],S.cloth2));
    [-1.0,-.5,0,.5,1.0].forEach((u,k)=>X.put(N,M(arc([{y:-.165+.05*(1-Math.abs(u)),rx:.250,rz:.262},{y:-.34,rx:.232,rz:.244},{y:-.585+.03*Math.abs(u),rx:.180,rz:.192}],{a0:u-.22,a1:u+.22,n:2}),k===2?S.red:k%2?S.lac:S.lac2,{...G,jit:.08,grad:.3})));
    X.put(N,...[-.24,-.40,-.55].map((y,k)=>M(arc([{y:y+.022,rx:.260-k*.026,rz:.270-k*.026},{y:y-.022,rx:.256-k*.026,rz:.266-k*.026}],{a0:-1.32,a1:1.32,n:8}),S.gold,G)),...[-1,1].map(q=>M(pipe([[q*.03,-.36,.25,.030],[q*.10,-.22,.275,.034],[q*.13,-.08,.25,.022],[q*.09,.03,.20,0]],{n:5}),S.gold,G)),M(gem(.075,1.6),S.hot,{kind:'glow',at:[0,-.30,.262]}),M(gem(.040,1.7),'#ffe9a8',{kind:'glow',at:[0,-.29,.305]}));
    /* the blades: broken off, like everything he owns */
    (/_wraith_/.test(((o.eq||{}).legs||{}).id||'')?[]:[[1.15,.74,.42],[1.75,.62,.66]]).forEach(([a,l,t],k)=>{const [b]=stump(l,.080,.84,k+i*3+2);X.put(N,place(group(b.slice(0,-1)),[d*Math.sin(a)*.20,-.50,Math.cos(a)*.20],[-.18,d>0?0:PI,-t*.62]));});});
  /* fire that will not leave the ground he stands on */
  X.both((s,d,i)=>{const Q=[],R=rng(i+5);for(let k=0;k<11;k++){const a=.62+(k/10)*(2*PI-1.24),h=(.20+.20*R())*(1+.5*Math.max(0,-Math.cos(a))),x=Math.sin(a)*.205,z=.04+Math.cos(a)*.30;[['#c81e12',1,0],['#ff6a1c',.70,.012],['#ffd070',.38,.022]].forEach(([c,q,o])=>Q.push(M(pipe([[x,-.16,z,.050*q],[x*1.14,-.16+h*.32*q,z*1.10-.004,.056*q],[x*1.10+.02*Math.sin(k*2),-.16+h*.66*q,z*1.06-.02,.030*q],[x*1.22,-.16+h*q,z*1.10-.05,0]].map(p=>[p[0]+Math.sin(a)*o,p[1],p[2]+Math.cos(a)*o,p[3]]),{n:4}),c,{kind:'glow',jit:.08})));}
    const f=live(Q);X.put('foot'+s,f.o);X.ticks.push(t=>{f.i.scale.y=1+.14*Math.sin(t*6.1+i*2)+.08*Math.sin(t*9.7);f.i.position.y=-.16+.16*f.i.scale.y;});});
  X.fx('root',fx('smoke',{color:'#5a3038',color2:'#160c12',n:7,pts:[[.46,.05,.0],[-.50,.05,-.18],[.42,.05,.30],[-.44,.05,.12]],size:[.4,.04,.4],speed:.5,scale:1.15,alpha:.8,seed:8}));
  return X.out(['foot']);}
/* The Mended Mask: it broke in two. Light keeps the halves together, and what is behind it looks back */
export function trinket(o){const X=kit(o),at=[.98,1.46,.28],all=group(),D=q=>demon({c:q>0?S.bone:'#c22532',c2:q>0?'#a8977a':'#5a0f1a',brow:S.gold,horns:1,half:q,seed:5}),K=.56,mk=q=>{const a=live([place(group(D(q)),null,null,K)],null,[0,0,q*-.06]);all.add(a.o);return a;},A=mk(1),B=mk(-1);
  const c=live([halo(.52,S.hot,.55,[0,.02,-.10],{n:14}),...[[S.hot,.050],[S.lit,.028],['#fff6da',.012]].map(([k,w],i)=>M(strip((u,v,e)=>[u,v,e],[[.03,.42,.2],[-.02,.26],[.03,.10],[-.03,-.06],[.02,-.18],[-.01,-.33,.2]],w,.02+.012*i),k,{kind:'glow',jit:.04})),...[[.42,.30,.5],[-.40,-.26,-.7],[.36,-.36,1.1],[-.44,.12,.3]].map(([x,y,r],i)=>M(cut([[-.05,-.04],[.04,-.06],[.06,.03],[-.01,.07]],.022,.01),i%2?'#c22532':S.bone,{...G,at:[x,y,.02],rot:[0,.3,r]}))]);all.add(c.o);/* one group, so the halves stay together whatever room there is */place(all,at,[-.06,-.42,.04]);all.userData={live:true,rigid:true};X.put('root',all);
  X.ticks.push(t=>{const y=Math.sin(t*1.25)*.035,r=Math.sin(t*.7)*.26,g=.030+.022*Math.sin(t*1.9);all.position.y=at[1]+y;all.rotation.y=-.42+r;A.i.position.x=g;B.i.position.x=-g;c.i.rotation.z=.06*Math.sin(t*.8);});
  X.fx('root',fx('ember',{color:'#ffb060',color2:'#c81e12',n:9,at:[.98,1.62,.24],size:[.46,.3,.1],scale:.8,speed:.7,seed:12}));
  return X.out([]);}
