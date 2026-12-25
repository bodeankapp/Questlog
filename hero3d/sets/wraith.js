/* The Perfection Wraith's set: the last ronin. Black lacquer laced in crimson, a straw hat with a piece bitten out of the rim, an oni half-mask that once broke and was mended with gold.
   Crown piece: Good Enough, the Blade (mythic/m_wraith.js). Wearing all six he drops into a stance (crouch), sword drawn (DRAWN in mythic/m_wraith.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,box,grid,C,blend,cape,
  G,ringOf,skirts,soleOf,footOf,shaft,under,hoodAndEyes,mosaic,legAt,TH,SH,onLeg,pelvis,arms,grow,fx,hornOf,flip} from './_kit.js';
import {herZ} from '../herface.js';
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
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#14131a'),her=o.female,Q=[];X.put(H,E.head.slice(0,-1));
  const fz=(x,y)=>her?herZ(Math.abs(x),y)-.004:.198-2.6*x*x,sk='#'+new THREE.Color(C.skin).multiplyScalar(.34).getHexString(),row=y=>[-.165,-.11,-.05,0,.05,.11,.165].map(x=>[x,y,fz(x,y)]);
  Q.push(M(geo(grid([row(.150),row(.215),row(.262)])),sk,{jit:.07,grad:0}),M(geo(grid([row(.262),row(.36)])),'#0c0b10',{jit:.05,grad:0}));
  /* the surface of the half-mask */
  const mk=(u,v,e)=>{const c=Math.cos(u),y=-.030+v*.215+.040*Math.max(0,Math.abs(u)-.7),n=Math.exp(-u*u*26),ch=Math.exp(-Math.pow((Math.abs(u)-.55)/.28,2));return [Math.sin(u)*(.226+e+.016*ch),y,c*(.236+e+.010*(1-v))+.060*n*Math.min(1,v*1.4+.25)+.024*ch*(v>.45?1:.2)];};
  /* eyes: two thin slits deep in the shadow of the hat */
  const slit=(at,c,k=1,e=.012,h=1)=>[1,-1].forEach(d=>{const P=[[.034,-.012],[.070,.006*h],[.126,.030],[.084,-.010*h]].map(([x,y])=>at(d*x*k,.226+y*k,e));Q.push(M(geo((d>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]).flatMap(i=>P[i])),c,{kind:'glow',jit:0,grad:0}));}),
    fc=(x,y,e)=>[x,y,fz(x,y)+e]
    ,gr=(f,U,W)=>geo(grid(W.map(v=>U.map(u=>f(u,v,0)))));
  Q.push(M(geo(grid([row(.17),row(.23),row(.30),row(.40)].map(r=>r.map(([x,y,z])=>[x*1.12,y,z+.004])))),'#0b0a0e',{jit:.03,grad:0}));
  const U=[-1.35,-1.0,-.62,-.30,-.10,0,.10,.30,.62,1.0,1.35],topY=u=>.92+.05*Math.cos(u*4)+.22*Math.max(0,Math.abs(u)-.8),low=u=>-.22+.34*Math.pow(Math.abs(u)/1.35,1.6),f=(u,t,e=.022)=>mk(u,lerp(low(u),topY(u),t),e);
  /* the crow: a beak without a mouth, fins of gold swept back over the cheeks */slit(fc,'#ffe2c0',1.0,.012,.9);
      const g=(u,t)=>{const p=f(u,t),q=Math.pow(Math.max(0,1-Math.abs(u)/.62),1.3);return [p[0]*(1-.25*q),p[1]-.045*q*(1-t),p[2]+.105*q*(.35+.65*Math.sin(Math.min(1,t*1.1)*PI*.75))];};
      Q.push(M(gr(g,U,[0,.25,.5,.75,1]),S.lac,{...G,jit:.10,grad:.2}),wire(U.map(u=>[...g(u,1),.012])),...[1,-1].flatMap(q=>[[.86,.16],[.58,.11],[.32,.06]].map(([t,l],k)=>{const a=g(q*.55,t),b=g(q*1.05,t+.05);return M(pipe([[...a,.006],[(a[0]+b[0])/2+q*.012,(a[1]+b[1])/2,(a[2]+b[2])/2+.018,.017],[b[0]+q*.016,b[1]+.02,b[2],.014],[b[0]+q*(.045+l*.35),b[1]+.05+l*.35,b[2]-.09,0]],{n:4}),k===1?S.red:S.gold,G);})));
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
  /* long silver hair on the wind */
  const T=(d,y,l,z=0)=>u=>[d*.10+(.20+.80*u)*u*l,y+.13*Math.sin(u*2.5)-.36*u*u+.045*Math.sin(u*8+d*2),-.27-z-(.30*u-.12*u*u)*l];
  X.put(H,streamer(T(-1,.24,1.05),.090,silver,{seed:3,sway:.12,lean:.5}),streamer(T(1,.10,1.12,.05),.105,silver,{seed:5,sway:.14,s:1.05,lean:.5}),streamer(T(0,-.05,.86,.02),.080,silver,{seed:8,sway:.15,s:1.1,lean:.5}));
  [1,-1].forEach(d=>Q.push(M(pipe([[d*.24,.42,.06,.045],[d*.275,.22,.10,.052],[d*.27,.0,.13,.036],[d*.245,-.20,.17,0]],{n:5}),S.hair,{jit:.16})));
  X.fx(H,fx('ember',{color:'#ffb060',color2:'#c81e12',n:7,at:[0,.95,.1],size:[.8,.4,.4],speed:.6,scale:.65,seed:5}));
  X.put(H,group(Q));return X.out(['hair','face']);}
/* lacquered lames: a gold hem and crimson lacing in pairs */
const lame=(y,h,x,z,A,c,o={})=>[M(arc([{y,rx:x-.022,rz:z-.022},{y:y-.02,rx:x,rz:z},{y:y-h,rx:x+.020,rz:z+.020,dip:o.dip||0}],A),c,{...G,jit:.08,grad:.35}),M(arc([{y:y-h+.014,rx:x+.024,rz:z+.024,dip:o.dip||0},{y:y-h-.012,rx:x+.026,rz:z+.026,dip:o.dip||0}],A),S.gold,G)];
const lace=(f,a,w=.022,c=S.red)=>[-.055,.055].map(q=>M(geo([...f(a+q-w,0),...f(a+q-w,1),...f(a+q+w,1),...f(a+q-w,0),...f(a+q+w,1),...f(a+q+w,0)]),c,{jit:.14,grad:0}));
/* an oni face in relief, on the shoulder and in the hand */
export function oni(k=1){const Q=[],f=(P,h,c,z=0,m=[0,0],o={})=>M(cut(P,h,0,m),c,{...G,at:[0,0,z],jit:.08,grad:.1,...o});
  Q.push(f([[0,-.21],[.10,-.17],[.165,-.06],[.18,.06],[.13,.16],[0,.19],[-.13,.16],[-.18,.06],[-.165,-.06],[-.10,-.17]],.105,S.red,0,[0,.02]));
  [1,-1].forEach(d=>{Q.push(M(cut([[d*.02,.055],[d*.075,.125],[d*.17,.150],[d*.155,.095],[d*.07,.045]].slice()[d>0?'reverse':'slice'](),.045,0,[d*.09,.095]),S.gold,{...G,at:[0,0,.070]}),
    M(cut([[d*.030,.022],[d*.080,.046],[d*.135,.066],[d*.090,.022]][d>0?'reverse':'slice'](),.012,0,[d*.08,.04]),'#0b0709',{at:[0,0,.084],grad:0,jit:0}),
    hornOf([[d*.085,.14,.05,.036],[d*.15,.23,.075,.032],[d*.165,.33,.055,.020],[d*.13,.41,.03,0]],[[0,'#5d4420'],[.6,S.gold],[1,'#fff0c0']],{n:5}));});
  Q.push(M(cut([[-.022,.050],[.022,.050],[.030,-.045],[0,-.060],[-.030,-.045]].reverse(),.045,0,[0,0]),'#c42a33',{...G,at:[0,0,.080]}),M(cut([[-.070,-.110],[.070,-.110],[.050,-.122],[-.050,-.122]].reverse(),.010,0,[0,-.115]),'#0b0709',{at:[0,0,.078],grad:0}));
  return place(group(Q),null,null,k);}
/* a paper charm with brush strokes */
const charm=(l=.30,s=1)=>group(M(geo(grid([0,.5,1].map(v=>[-.055,.055].map(x=>[x*(1+.06*v),-l*v,.02*Math.sin(v*3)])))),S.bone,{jit:.08,grad:.1}),...[[.18,.030],[.34,.036],[.52,.024],[.70,.034]].map(([v,w],i)=>M(geo(grid([v-.045,v+.045].map(q=>[-w,w].map(x=>[x,-l*q+(i%2?x*.4:-x*.3),.02*Math.sin(q*3)+.006])))),S.red,{jit:.1,grad:0})));
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  put(T,M(arc(grow(.010),{n:10,tw:1,jag:.02,seed:4}),S.cloth2,{jit:.13,grad:.35}));arms(X,{sleeve:S.cloth2,under:S.cloth});
  /* breastplate in lames, a crimson coat that falls open over it */
  [[.80,.17,.445,.335],[.655,.16,.470,.355],[.515,.15,.455,.345],[.385,.14,.415,.330],[.265,.135,.388,.312],[.150,.135,.380,.304]].forEach(([y,h,x,z],i)=>{const A=i?{a0:-PI,a1:PI,n:12}:{a0:-.95,a1:.95,n:6};put(T,...lame(y,h,x,z,A,i%2?S.lac:S.lac2));if(i)[-1.02,-.60,-.20,.20,.60,1.02].forEach(a=>put(T,...lace((u,v)=>[Math.sin(u)*(x+.030),y-.025-v*(h-.045),Math.cos(u)*(z+.030)],a,.020)));});
  /* a mended crack across the breast */
  put(T,M(strip(at,[[-.44,.76,.3],[-.20,.64],[-.30,.55],[.04,.46],[-.08,.36],[.20,.26,.2]],.026,.125),S.lit,{kind:'glow'}),M(strip(at,[[-.20,.64],[.10,.62],[.26,.70,.2]],.018,.125),S.lit,{kind:'glow'}));
  /* coat: two crimson lapels, black inside */
  put(T,...[1,-1].flatMap(d=>[M(strip(at,[[d*.62,.90,.8],[d*.80,.74],[d*.92,.50],[d*.98,.24,.9]],.20,.115),S.red,{jit:.12,grad:.2}),M(strip(at,[[d*.50,.90,.8],[d*.64,.74],[d*.74,.50],[d*.80,.24,.9]],.040,.130),S.gold,G)]),M(arc([{y:.94,rx:.25,rz:.24},{y:.86,rx:.40,rz:.32},{y:.62,rx:.53,rz:.42},{y:.30,rx:.47,rz:.40}],{a0:PI-1.75,a1:PI+1.75,n:8,jag:.02}),S.red2,{jit:.14,grad:.2}));
  const K=cape({len:1.62,w0:.42,w1:.86,torn:.34,seed:5,sweep:.36,nx:10,ny:7,split:.30,fold:.06}),cp=ramp([[0,S.red2],[.35,'#971a26'],[.75,'#7a1522'],[1,'#1d1118']]);
  put('back',swing([0,.20,-.08],{x:.09,z:.04,y:.05,s:1.05,p:0},paintBy(K.g,(x,y)=>cp(sat((.25-y)/1.6)),{jit:.15,grad:0}),...[-.62,-.2,.25,.66].map((u,i)=>M(geo(grid([.50,.60,.70].map((v,j)=>[-.05,.05].map(w=>K.at(u+w*(1.2-j*.3)+(j%2?.05:0),v+(i%2)*.10,.014))))),S.lit,{kind:'glow',jit:.1,grad:0}))));
  /* great shoulder boards: five lames, crimson lacing, an oni on the left one */
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2,B=[],n=5,W=y=>.315+.10*y;
    /* flat board in the frame of the outside of the arm: u across (-1..1), v down 0..1 */
    const P=(u,v,e=0)=>{const a=u*.98,r=.330+.155*v+e;return [d*(Math.cos(a)*r+.02),.235-.72*v-.05*Math.abs(u)*(1-v),Math.sin(a)*(r+.055)];};
    for(let k=0;k<n;k++){const v0=k/n,v1=(k+1.12)/n,us=[-1,-.5,0,.5,1],fl=a=>d>0?a.slice().reverse():a,row=(v,e)=>fl(us.map(u=>P(u,v,e)));
      B.push(M(geo(grid([row(v0,-.012),row(lerp(v0,v1,.15),.022),row(v1,.030)])),k%2?S.lac:S.lac2,{...G,jit:.09,grad:.3}),M(geo(grid([row(v1-.022,.036),row(v1+.012,.040)])),S.gold,G),M(geo(grid([row(v0,-.03),row(v1,.0)].reverse())),'#120f14',{jit:.1,grad:0}));
      [-.80,-.40,0,.40,.80].forEach(u=>{if(d>0&&u===0&&k>0&&k<4)return;const f=(q,t)=>P(q,lerp(v0,v1,.12+t*.72),.040+.004*t);B.push(...lace((q,t)=>d>0?f(2*u-q,t):f(q,t),u,.030));});}
    B.push(wire([-1,-.5,0,.5,1].map(u=>P(u,.0,.004)),.024,5),M(gem(.040,1),S.gold,{...G,at:P(0,-.02,.02)}));
    if(d>0)B.push(place(oni(1.12),P(0,.50,.050),[-.22,PI/2,0,'YXZ']));
    put(j,place(group(B),[0,.055,0],[0,-d*.42,-d*.16]));
    /* torn sleeve, lacquered splints on the forearm, gold rings */
    const f='fore'+s;put(f,M(arc([{y:.06,rx:.185},{y:-.06,rx:.205},{y:-.17,rx:.190}],{n:8,jag:.03,torn:.05,seed:i+3}),S.red2,{jit:.14}),M(arc([{y:-.04,rx:.165},{y:-.42,rx:.128}],{n:8}),S.cloth,{jit:.12}));
    [-.78,-.26,.26,.78].forEach((u,k)=>put(f,M(arc([{y:-.05-.03*(1-Math.abs(u)),rx:.205},{y:-.12,rx:.215},{y:-.40,rx:.168}],{a0:O+u-.22,a1:O+u+.22,n:2}),k%2?S.lac:S.lac2,{...G,jit:.08,grad:.3})));put(f,...[-.14,-.27,-.39].map((y,k)=>M(arc([{y:y+.016,rx:.222-k*.018},{y:y-.016,rx:.220-k*.018}],{a0:O-1.15,a1:O+1.15,n:6}),k===1?S.red:S.gold,G)));});
  /* scarf: a heavy fold and two long torn ends */
  put(T,M(arc([{y:.97,rx:.235,rz:.245,z:.02,dip:.05},{y:.925,rx:.325,rz:.335,z:.025,dip:.075},{y:.83,rx:.365,rz:.355,z:.025,dip:.10},{y:.77,rx:.30,rz:.29,z:.02,dip:.08}],{n:11,tw:1,jag:.05,seed:6}),S.red,{jit:.18,grad:.35}));
  const sc=(l,h,z,k)=>u=>[.12+l*u,.90+h*Math.sin(u*2.3)-.22*u*u+.05*Math.sin(u*8+k),-.34-z*Math.sin(u*1.7)];put(T,streamer(sc(1.28,.20,.30,0),.135,mist,{seed:2,n:11,sway:.10}),streamer(sc(1.02,-.10,.40,2),.110,mist,{seed:7,n:9,sway:.12,s:1.05}));
  /* belt: black sash, straw rope of a shrine with charms and a great knot */
  const J='belt',W=(y,r,h)=>arc([{y:y+h,rx:.375+r,rz:.305+r},{y,rx:.402+r,rz:.332+r},{y:y-h,rx:.380+r,rz:.312+r}],{n:11,jag:.02,seed:3+r*99});put(J,M(W(.035,0,.075),S.red2,{jit:.13}));
  const rope=(P,r)=>{const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),n=P.length*3;return M(pipe(Array.from({length:n+1},(_,i)=>[...V.getPoint(i/n).toArray(),r*(i%2?1.20:.84)]),{n:6}),S.rope,{jit:.16,grad:0});};
  put(J,rope(Array.from({length:11},(_,i)=>{const a=PI+i/10*2*PI;return [Math.sin(a)*.435,-.01-.045*Math.cos(a),Math.cos(a)*.368];}),.042));
  put(J,M(gem(.070,.9),S.rope,{at:[0,-.055,.395],jit:.15}),...[[-.05,.30,1],[.06,.38,2]].map(([x,l,k])=>swing([x,-.08,.40],{x:.12,z:.08,s:1.2,p:k},rope([[x*.4,-.07,.40],[x*1.1,-.07-l*.5,.43],[x*1.6,-.07-l,.44]],.030),M(loft([{y:-.14,rx:.055,rz:.055},{y:0,rx:.028,rz:.028}],{n:6,jag:.1}),S.rope,{at:[x*1.6,-.07-l,.44]}))));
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
    /* wide pleated trousers, gathered under the knee */
    X.put(L,M(ringOf([[.10,.195,.225],[-.10,.262,.272],[-.34,.300,.300],[-.55,.290,.292],[-.68,.235,.245]].reverse(),{n:14,rot:i*.3,jag:.10,seed:i+3}),S.cloth,{jit:.16,grad:.35}));X.put(N,M(ringOf([[.12,.245,.255],[-.03,.285,.290],[-.15,.270,.275],[-.235,.185,.190]].reverse(),{n:14,rot:i*.3,jag:.10,seed:i+6}),S.cloth,{jit:.16,grad:.3}),M(arc([{y:-.195,rx:.205,rz:.21},{y:-.245,rx:.200,rz:.205}],{n:9}),S.red,{jit:.13}));
    /* thigh apron: small plates sewn on crimson */
    const at=legAt(TH,d);[[-.12],[-.255],[-.39]].forEach(([y],k)=>[-.52,-.02,.48].forEach((u,q)=>{const w=.215,P=[[u-w,y+.055],[u+w,y+.055],[u+w,y-.055],[u-w,y-.055]].map(([a,b])=>at(a+.35,b,.120+.02*k));X.put(L,M(geo([...P[0],...P[3],...P[2],...P[0],...P[2],...P[1]].reduce((r,_,n,A)=>n%3?r:r.concat([A.slice(n,n+3)]),[])[d>0?'slice':'reverse']().flat()),(k+q)%2?S.lac:S.lac2,{...G,jit:.12,grad:.2}));const m=at(u+.35,y,.128+.02*k);X.put(L,M(gem(.017,1),S.gold,{...G,at:m}));}));
    X.put(L,M(geo(grid([[-.05],[-.47]].map(([y])=>[-.80,-.30,.20,.74].map(u=>at(u+.35,y,.105+.05*sat(-y)))).map(r=>d>0?r:r.slice().reverse()))),S.red2,{jit:.12}));
    /* knee: a gold-rimmed cap */
    X.put(N,...mosaic((u,v,e)=>{const r=.262+e+.034*Math.cos(u*1.3)*Math.cos(v*1.4);return [Math.sin(u)*r,.025+v*.17,Math.cos(u)*(r+.006)];},[[0,1.15],[.42,.62],[.62,.05],[.38,-.62],[0,-1.10],[-.38,-.62],[-.62,.05],[-.42,.62]],[[-.28,.35],[.25,.45],[.0,-.15],[-.25,-.55],[.28,-.50]],{gap:.05,h:.040,c:k=>k===2?S.red:k%2?S.lac:S.lac2,seam:S.lit,seed:i+4}));});
  const out=X.out(['thigh','shin','pelvis']);if(whole(o.eq))out.pose=crouch;return out;}
/* straw sandals over split-toe socks, lacquered splints up the shin */
export function boots(o){const X=kit(o),Z=[[-.185,.100,-.115,.06],[-.06,.128,-.115,.10],[.08,.138,-.115,.050],[.20,.136,-.115,.010]];X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    const toe=(x0,x1,z1,r0,r1)=>M(pipe([[x0,-.058,.13,r0],[(x0+x1)/2,-.062,.22,r0*1.02],[x1,-.074,z1-.05,r1],[x1,-.092,z1,r1*.45]],{n:6,flat:.95}),S.cloth,{jit:.12,grad:.3});
    X.put(F,footOf(Z,S.cloth),toe(-d*.072,-d*.082,.375,.058,.050),toe(d*.046,d*.040,.350,.084,.068),soleOf([...Z,[.34,.125]],S.straw,{th:.058,out:.026}),...[.03,.13].map((z,k)=>M(pipe([[-d*.150,-.10,z,.020],[-d*.095,.015+.035*(1-k),z+.015,.022],[0,.092-.035*k,z+.01,.022],[d*.095,.015+.035*(1-k),z+.015,.022],[d*.150,-.10,z,.020]],{n:4}),k===0?S.red:S.straw,{jit:.14})),under(S.hot,.36,.42));
    X.put(N,shaft([[-.62,.122,.132],[-.44,.146,.154],[-.25,.176,.182]],S.cloth2));
    [-1.0,-.5,0,.5,1.0].forEach((u,k)=>X.put(N,M(arc([{y:-.225-.02*Math.abs(u),rx:.225,rz:.232},{y:-.36,rx:.212,rz:.220},{y:-.585+.03*Math.abs(u),rx:.168,rz:.178}],{a0:u-.215,a1:u+.215,n:2}),k===2?S.red:k%2?S.lac:S.lac2,{...G,jit:.08,grad:.3})));
    X.put(N,...[-.27,-.42,-.55].map((y,k)=>M(arc([{y:y+.017,rx:.236-k*.022,rz:.243-k*.022},{y:y-.017,rx:.233-k*.022,rz:.240-k*.022}],{a0:-1.28,a1:1.28,n:8}),S.gold,G)),M(gem(.034,1.4),S.hot,{kind:'glow',at:[0,-.34,.232]}));});
  X.fx('root',fx('smoke',{color:'#5a3038',color2:'#160c12',n:6,pts:[[.46,.05,.0],[-.50,.05,-.18],[.42,.05,.30],[-.44,.05,.12]],size:[.4,.04,.4],speed:.5,scale:1.15,alpha:.8,seed:8}));
  return X.out(['foot']);}
/* The Mended Mask: half of an oni mask, burning where the rest should be. It floats beside him */
export function trinket(o){const X=kit(o),a=live([oni(1.25),halo(.42,S.hot,.35,[0,.02,-.05],{n:12}),wire([[-.20,.10,.02],[-.30,-.02,0],[-.26,-.22,0],[-.30,-.36,0]],.010,4,S.red,{jit:.1}),wire([[.20,.10,.02],[.29,.0,0],[.26,-.20,0],[.31,-.32,0]],.010,4,S.red,{jit:.1}),M(strip((u,v,e)=>[u,v,e],[[.02,.18,.4],[-.03,.10],[.03,.03],[-.02,-.05,.2]],.018,.108),S.lit,{kind:'glow'})],[.98,1.42,.30],[-.06,-.30,.08]);
  a.o.userData.rigid=true;X.put('root',a.o);X.ticks.push(t=>{a.i.position.y=Math.sin(t*1.25)*.035;a.i.rotation.y=Math.sin(t*.7)*.30;});
  X.fx('root',fx('ember',{color:'#ffb060',color2:'#c81e12',n:9,at:[.98,1.50,.26],size:[.36,.3,.1],scale:.7,speed:.7,seed:12}));
  return X.out([]);}
