/* The Inner Critic's set: a rose in full bloom that wears porcelain. Two wings close behind him into one great heart, open roses lie on his shoulders and a crown of petals opens round his head. Crown piece: Greaves of Kind Words (mythic/m_critic.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,feather,HEART,blend,
  G,trunk,collar,vambrace,loin,buckle,TOES,footOf,instep,soleOf,shaft,under,hover,hoodAndEyes,ribbon,bar,blade,line,grip,wield,byY,fx} from './_kit.js';
const S={por:'#f4ead8',por2:'#e3cfb4',blush:'#f6d3cb',rose:'#d9657a',roseD:'#a63f58',gold:'#e2ae52',cloth:'#c98d86',cloth2:'#8f5258',lo:'#c4304e',hi:'#ffb0a4',ink:'#8a3350',wine:'#7a1a38',red:'#c42e55'},M=mesh;
/* one petal: grows +y, cupped, edge lighter than the heart */
const petal=(l,w,{cup=.18,bend=.25,c0=S.rose,c1=S.blush,tip=S.por,notch=.05,seed=1}={})=>{const R=[],q=rng(seed);for(let i=0;i<=4;i++){const u=i/4,e=w*[.28,.82,1,.80,.30][i]*(1+(q()-.5)*.08),y=l*u,z=-l*bend*u*u;R.push([[-e,y,z+cup*e],[0,y-(i===4?notch*l:0),z],[e,y,z+cup*e]]);}const v=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++)v.push(...R[i][j],...R[i][j+1],...R[i+1][j+1],...R[i][j],...R[i+1][j+1],...R[i+1][j]);const c=ramp([[0,c0],[.45,c1],[1,tip]]);return paintBy(geo(v),(x,y)=>c(y/l),{jit:.07,grad:0,seed});};
const quillC=ramp([[0,S.por],[.55,S.blush],[.8,'#ea9c9c'],[1,S.rose]]);
const plume=(l,w,seed=1,bend=.22)=>paintBy(feather(l,w,{bend,seed}),(x,y)=>quillC(y/l),{jit:.08,grad:0,seed});
/* fan of feathers in the xy plane on side d: angles from straight up */
const fan=(d,n,l,w,a0,a1,{fall=.5,row=0}={})=>Array.from({length:n},(_,i)=>{const u=i/(n-1);return place(group(plume(l*(1-fall*u),w*(1-.2*u),i+row*7)),[d*.03*i,-.03*i,-.014*i+row*.03],[0,0,-d*(a0+(a1-a0)*u)]);});
const heart=(s,h=.06)=>[M(cut(HEART.map(p=>[p[0]*s*1.28,p[1]*s*1.28+.02*s]),h*.5,.01),S.gold,G),lit(cut(HEART.map(p=>[p[0]*s,p[1]*s]),h,.0),S.lo,S.hi,{at:[0,0,h*.35],spark:.8})];
const bloom=(n,l,w,tilt,o={})=>Array.from({length:n},(_,k)=>place(group(place(petal(l,w,{seed:k,...o}),[0,l*.10,0],[tilt,0,0])),[0,0,0],[0,0,k/n*2*PI]));
/* an open rose that looks along +z: rings of petals, tight and dark in the middle, wide and light outside. R = how far the outer petals reach */
const rose=(R,{rings=3,seed=1}={})=>{const o=[];for(let r=0;r<rings;r++){const n=[6,6,5][r],l=R*[.78,.62,.44][r],t=[.42,.80,1.18][r],c=[{c0:S.red,c1:'#ee7088',tip:'#ffd0cc'},{c0:S.wine,c1:S.red,tip:'#f2849a'},{c0:'#5a0f28',c1:'#a82246',tip:'#dc5674'}][r];for(let k=0;k<n;k++){const a=(k+r*.5)/n*2*PI;o.push(place(group(place(petal(l,l*.52,{cup:.42,bend:-.12,seed:k+r*7+seed,notch:.10,...c}),[0,R*[.22,.13,.05][r],R*.10*r],[t,0,0])),null,[0,0,a]));}}
  o.push(M(gem(R*.10,1),'#8c1a3a',{at:[0,0,R*.34]}));return o;};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,4,'#a86a68');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* tiara: a porcelain band that rises to a heart */
  Q.push(M(arc([{y:.63,rx:.12,rz:.13,z:-.03},{y:.56,rx:.225,rz:.245,z:-.02},{y:.42,rx:.285,rz:.305,z:-.012}],{n:9}),S.cloth,{jit:.13,grad:.3}),M(arc([{y:.455,rx:.292,rz:.312,z:-.012,dip:-.10},{y:.375,rx:.308,rz:.330,z:-.012,dip:-.01},{y:.355,rx:.304,rz:.326,z:-.012,dip:-.01}],{a0:-1.75,a1:1.75,n:10}),S.por,{...G,jit:.07}),M(arc([{y:.385,rx:.318,rz:.340,z:-.012,dip:-.005},{y:.345,rx:.316,rz:.338,z:-.012,dip:-.005},{y:.342,rx:.29,rz:.31,z:-.012}],{a0:-1.8,a1:1.8,n:10}),S.gold,G),
    ...[1,-1].flatMap(d=>[M(pipe([[d*.03,.500,.305,.012],[d*.12,.565,.262,.014],[d*.20,.505,.232,.012],[d*.275,.545,.13,.010],[d*.30,.62,.02,0]],{n:4}),S.gold,G)]));
  Q.push(place(group(...heart(.150,.055),halo(.20,'#ff8a7c',.26,[0,0,.07])),[0,.500,.315],[-.18,0,0]));
  /* the crown: a rose opens round the head, two rings of petals, dark at the heart and light at the edge */
  const ringP=(n,r,y,l,w,t,c,k)=>Array.from({length:n},(_,q)=>{const a=(q+(k%2)*.5)/n*2*PI,b=Math.cos(a),g=group(place(petal(l*(1-.22*Math.max(0,b)),w,{cup:.34,bend:-.10,seed:q+k*9,notch:.08,...c}),null,[t*(1-.95*Math.max(0,b)),0,0]));g.position.set(Math.sin(a)*r,y+.05*b,Math.cos(a)*r-.03);g.rotation.order='YXZ';g.rotation.y=a;return g;});
  const fl=live([...ringP(9,.27,.42,.62,.135,.86,{c0:'#ee7088',c1:'#ffb3bd',tip:'#fff6ee'},1),...ringP(9,.24,.48,.60,.125,.50,{c0:S.red,c1:'#f2849a',tip:'#ffe4dc'},2),...ringP(7,.17,.53,.52,.115,.24,{c0:S.wine,c1:S.red,tip:'#ff9db0'},3)]);X.put(H,fl.o);X.ticks.push(t=>{fl.i.scale.set(1+.03*Math.sin(t*1.1),1,1+.03*Math.sin(t*1.1));});
  /* small hearts that circle over it */
  const hr=live(Array.from({length:6},(_,k)=>{const a=k/6*2*PI;return place(group(...heart(k%2?.075:.105,.036)),[Math.sin(a)*.60,.04*Math.sin(k*2),Math.cos(a)*.60],[0,a,0]);}),[0,.82,-.03],[.16,0,-.10]);X.put(H,hr.o);X.ticks.push(t=>{hr.i.rotation.y=t*.45;});
  /* a wing on each temple */
  [1,-1].forEach((d,i)=>{const w=live([...fan(d,5,.40,.056,.75,1.75),M(cut(star(6,.062,.044),.03,.01),S.gold,{...G,at:[0,0,.05]}),lit(gem(.024,1.1),S.lo,S.hi,{at:[0,0,.075]})],[d*.305,.36,.02],[-.15,d*.55,0]);X.put(H,w.o);X.ticks.push(t=>{w.i.rotation.z=-d*(.03+.06*Math.sin(t*1.5+i));});});
  X.put(H,group(Q));X.fx(H,fx('petal',{color:'#ffd0cc',color2:'#e27488',n:4,at:[0,.80,-.1],size:[1.1,.2,.4],speed:.7,scale:.62,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.cloth2,sleeve:S.cloth,plate:S.por,plate2:S.por2,trim:S.gold,belt:'#7a3a48',arm:'#b77a74'},{});
  /* corset lacing in gold, a heart that beats */
  put(T,...[1,-1].flatMap(d=>[M(strip((u,v,e)=>on(v,u,e),[[d*.95,.76],[d*.60,.62],[d*.22,.60],[d*.10,.50]].map((p,i)=>[...p,[.3,1,1,.4][i]]),.030,.140),S.gold,G),M(strip((u,v,e)=>on(v,u,e),[[d*.98,.44,.3],[d*.62,.42,1],[d*.24,.36,.4]],.026,.140),S.gold,G)]),...[.27,.13].map((y,i)=>M(strip((u,v,e)=>on(v,u,e),[[-.35,y+.05],[0,y],[.35,y+.05]],.022,.090),S.rose,{grad:0})));
  const he=live([...Array.from({length:14},(_,k)=>{const a=k/14*2*PI;return place(group(M(cut([[-.016,0],[.016,0],[.003,k%2?.085:.150],[-.003,k%2?.085:.150]],.02,.0),k%2?S.gold:'#ffe0a0',{kind:k%2?'metal':'glow'})),[-Math.sin(a)*.205,Math.cos(a)*.205+.01,-.02],[0,0,a]);}),...heart(.31,.11),halo(.52,'#ff6a80',.50,[0,0,.02],{n:12})],[0,.535,.440],[-.08,0,0]);put(T,he.o);X.ticks.push(t=>{const u=(t*.9)%1;he.i.scale.setScalar(1+.10*(Math.exp(-u*9)+.6*Math.exp(-Math.pow((u-.24)*11,2))));});
  collar(X,S.por2,S.gold,{h:.985,flare:.12,n:12});
  /* shoulders: an open rose on each, on a cap of porcelain with golden thorns */
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2;put(j,M(arc([{y:.24,rx:.08},{y:.17,rx:.24},{y:.02,rx:.325},{y:-.13,rx:.335,dip:.04}],{a0:O-2,a1:O+2,n:7}),S.por,{...G,jit:.07}),M(arc([{y:-.115,rx:.340,dip:.04},{y:-.165,rx:.350,dip:.05}],{a0:O-2,a1:O+2,n:7}),S.gold,G),
      ...[-1.1,-.4,.4,1.1].map((q,k)=>{const p=petal(.34,.125,{cup:.35,bend:.25,seed:k+3,c0:S.wine,c1:S.red,tip:'#ff9db0'}),g=group(place(p,null,[PI-.45,0,0]));g.position.set(Math.sin(O+q)*.28,-.10,Math.cos(O+q)*.28);g.rotation.order='YXZ';g.rotation.y=O+q;return g;}),
      ...[.5,1.15,1.8].map((q,k)=>M(pipe([[d*Math.sin(q)*.30,.02,Math.cos(q)*.30,.032],[d*Math.sin(q)*.44,.12,Math.cos(q)*.42,.022],[d*Math.sin(q)*.50,.27,Math.cos(q)*.46,0]],{n:4}),S.gold,G)));
    const r=group(rose(.40,{seed:i*3+2}));r.position.set(d*.15,.20,.12);r.rotation.order='YXZ';r.rotation.set(-.62,d*.62,0);put(j,r);});
  vambrace(X,{under:S.cloth2,plate:S.por,trim:S.gold,flare:.05,point:.12,gem:[S.lo,S.hi]});both((s,d)=>put('fore'+s,...[[.15,.26],[.45,.22],[.80,.17]].map(([a,l],i)=>place(group(plume(l,.040,i)),[d*.195,-.03-.03*i,-.04],[-.30,0,-d*a]))));
  /* the wings: each is half a heart, a golden bow with feathers all round it. Closed they are one */
  both((s,d,i)=>{const C=[[.02,-1.06],[.20,-.84],[.40,-.60],[.59,-.34],[.76,-.06],[.88,.24],[.90,.52],[.79,.75],[.59,.87],[.37,.86],[.18,.72],[.05,.50]],V=new THREE.CatmullRomCurve3(C.map(([x,y])=>new THREE.Vector3(d*x,y,0))),Q=[M(pipe(Array.from({length:25},(_,k)=>[...V.getPoint(k/24).toArray(),.030+.014*Math.sin(k/24*PI)]),{n:5}),S.gold,G),M(pipe(Array.from({length:19},(_,k)=>{const p=V.getPoint(.03+k/18*.94);return [p.x*.955,p.y*.965,.03,.011];}),{n:3}),'#ff8a9a',{kind:'glow',jit:.05})];
    const row=(n,l,w,z,c,u0,u1)=>{for(let k=0;k<n;k++){const u=u0+(u1-u0)*k/(n-1),p=V.getPoint(u),t=V.getTangent(u),L=l*(.62+.46*Math.sin(Math.min(1,u*1.15)*PI)),cc=ramp(c);let nx=t.y*d,ny=-t.x*d;/* outwards, and a little up */ny+=.12;const g=place(group(paintBy(feather(L,w,{bend:.10,seed:k}),(x,y)=>cc(y/L),{jit:.08,grad:0,seed:k})),[p.x,p.y,z-.004*(k%2)],[0,0,Math.atan2(-nx,ny)]);Q.push(g);}};
    row(18,.68,.092,-.045,[[0,S.wine],[.45,S.red],[.75,'#ff9db0'],[1,'#fff2ec']],.03,.97);row(15,.36,.088,.0,[[0,'#c42e55'],[.5,'#f2849a'],[1,'#fff6ee']],.05,.95);
    const w=live(Q,[0,.10,-.20],[-.06,0,0]);w.o.userData.rigid=true;put('back',w.o);X.ticks.push(t=>{w.i.rotation.y=-d*(.10+.10*Math.sin(t*1.05));});});
  put('back',place(group(...bloom(6,.13,.050,-.35),M(gem(.035,1),S.gold,G)),[0,.10,-.10],[0,PI,0]),...[1,-1].map(d=>ribbon([d*.06,.02,-.14],d,1.25,.052,'#f3c9bd',S.ink,{seed:2+d,drop:.95})));
  /* skirt of long petals */
  const sk=(n,l,w,y,r0,tl,k,a0=0)=>Array.from({length:n},(_,q)=>{const a=a0+(q+.5)/n*2*PI,A=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(A)<.32)return null;const p=petal(l*(1+.16*Math.abs(A)/PI),w,{cup:.25,bend:-.10,seed:q+k,...(q+k)%2?{c0:S.wine,c1:S.red,tip:'#ff9db0'}:{c0:S.red,c1:'#ee7088',tip:'#ffe4dc'}}),g=group(place(p,[0,0,0],[PI-tl,0,0]));g.position.set(Math.sin(a)*(.330+r0),y,Math.cos(a)*(.250+r0));g.rotation.order='YXZ';g.rotation.y=a;return g;});
  put('belt',...sk(9,.84,.200,-.03,.0,.32,0,.0),...sk(8,.50,.180,-.02,.045,.42,5,.4));
  loin(X,{len:.76,w:.54,paint:(x,y)=>new THREE.Color(y<-.60?S.rose:S.por),torn:.10},at=>[M(strip(at,[[-.8,.66],[0,.70],[.8,.66]],.018,.012),S.gold,G),M(geo(HEART.flatMap((p,i)=>{const q=HEART[(i+1)%12],f=a=>at(a[0]*.80,.42-a[1]*.17,.016);return [...at(0,.42,.018),...f(p),...f(q)];})),S.rose,{grad:0,jit:.05}),...[.15,.21,.27].map((v,i)=>M(strip(at,[[-.55+.12*i,v],[.0,v+.008],[.50-.15*i,v]],.012,.012),S.ink,{grad:0}))]);
  buckle(X,...heart(.13,.05));
  X.fx('back',fx('feather',{color:'#fff3ea',color2:'#eaa7a4',n:4,at:[0,.1,-.15],size:[2.0,.8,.3],speed:.75,scale:.75,seed:5}));X.fx(T,fx('petal',{color:'#ffd0cc',color2:'#e27488',n:5,at:[0,.6,0],size:[1.6,.5,.7],speed:.65,scale:.62,seed:9}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
/* dancing shoes of porcelain that open like a bud, feathers at the heel */
export function boots(o){const X=kit(o),Z=TOES.point;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.por,{...G,jit:.07}),soleOf(Z,S.rose),instep(Z,-.03,.11,S.blush),instep(Z,.22,.44,S.gold,{out:.010}),under('#ff9a98',.42,.40),place(group(rose(.165,{seed:i+2})),[0,.075,.150],[-.85,0,0]));
    X.put(N,shaft([[-.62,.122,.132],[-.42,.145,.153],[-.22,.180,.186]],S.cloth2),shaft([[-.60,.142,.152],[-.50,.152,.162],[-.36,.166,.174]],S.por,{...G,jit:.07}),M(arc([{y:-.44,rx:.170,rz:.178},{y:-.475,rx:.168,rz:.176}],{n:8}),S.gold,G));
    /* cuff: petals that fold outwards */
    [[7,.38,.095,.42,-.42,0],[7,.30,.085,.86,-.32,3]].forEach(([n,l,w,t,y,k])=>{for(let q=0;q<n;q++){const a=(q+(k?.5:0))/n*2*PI,p=petal(l,w,{cup:.35,bend:-.30,seed:q+k,...k?{c0:S.red,c1:'#f2849a',tip:'#fff6ee'}:{c0:S.wine,c1:S.red,tip:'#ffb3bd'}}),g=group(place(p,[0,0,0],[t*1.15,0,0]));g.position.set(Math.sin(a)*.165,y,Math.cos(a)*.172);g.rotation.order='YXZ';g.rotation.y=a;X.put(N,g);}});
    const w=live([...fan(d,6,.62,.066,.30,1.55),M(cut(star(6,.050,.036),.026,.01),S.gold,{...G,at:[0,0,.045]})],[d*.170,-.40,-.05],[-.25,d*.40,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=-d*(.03+.08*Math.sin(t*2+i));});});
  X.fx('root',fx('petal',{color:'#ffd0cc',color2:'#e27488',n:6,at:[0,.42,.05],size:[1.5,.12,1.0],speed:.6,scale:.66,seed:8}));
  return X.out(['foot']);}
/* Kind Regards: a slim bow grown from one rose stem, gold at the tips, a small bud where the hand rests, a string of light. The arrow is a quill and it always lands gently */
export function weapon(o){const Q=[],L=[];
  const C=[[0,0],[.0,.16],[-.070,.38],[-.055,.62],[.070,.84],[.215,1.0],[.265,1.11],[.225,1.22]],R=[.034,.036,.032,.027,.022,.018,.012,.001];
  [1,-1].forEach(d=>{const V=C.map(([x,y])=>[x,d*y]);Q.push(byY(M(bar(V,R,R.map(r=>r*.95)),'#fff',{...G,jit:.07}),d>0?[[0,S.wine],[.6,S.red],[1.0,'#f2849a'],[1.2,S.gold]]:[[-1.2,S.gold],[-1.0,'#f2849a'],[-.6,S.red],[0,S.wine]],{keep:.8}),
      M(pipe(V.slice(1,7).map(([x,y],k)=>[x-.030,y,0,.009-.001*k]),{n:3}),'#ffd9a0',{kind:'glow',jit:.05}),
      ...[[.27,-1],[.50,1],[.73,-1]].map(([y,q],k)=>{const x=[-.03,-.075,.0][k];return M(pipe([[x,d*y,0,.014],[x-.055,d*(y+.035),0,.008],[x-.095,d*(y+.085),0,0]],{n:3}),S.gold,G);}),
      M(loft([{y:-.02,rx:.034,rz:.034},{y:0,rx:.044,rz:.044},{y:.02,rx:.034,rz:.034}],{n:7}),S.gold,{...G,at:[.215,d*1.0,0],rot:[0,0,-d*.5]}));
    Q.push(place(group(rose(.075,{rings:2,seed:3})),[-.062,d*.42,.030]));});
  Q.push(...grip(-.13,.13,.040,{wrap:S.roseD,trim:S.gold},{turns:4}),M(pipe([[.252,-1.10,0,.0075],[.262,0,0,.0075],[.252,1.10,0,.0075]],{n:4}),'#ffe3e6',{kind:'glow',jit:.02,grad:0}));
  /* the quill hangs along the bow until he needs it */
  Q.push(M(pipe([[-.020,-.52,.050,.009],[-.030,.46,.050,.009]],{n:4}),S.por,G),M(cut([[-.030,.0],[0,-.085],[.030,.0],[0,.03]],.018,.018,[0,0],1),S.gold,{...G,at:[-.018,-.53,.050]}),...[1,-1].flatMap(d=>[0,1].map(i=>place(group(plume(.15-.02*i,.026,i,.08)),[-.030,.30+.055*i,.050],[0,0,-d*.42]))));
  const f=fx('petal',{color:'#ffd0cc',color2:'#e27488',n:5,at:[-.05,.55,0],size:[.3,1.0,.2],speed:.7,scale:.50,seed:4});L.push(f.o);
  return wield({o:Q,fl:L,hold:{at:[-.98,1.52,.40],el:[-1.2,1.2,-.5],dir:[-.22,.97,.02],face:[.10,0,1]},ticks:[f.tick]});}
/* a letter to himself, sealed with a heart. It has wings, because it could not wait */
export function trinket(o){const X=kit(o),Q=[],w=.215,h=.145;
  Q.push(M(plate([[-w,-h],[w,-h],[w,h],[-w,h]],.045,{bevel:.010}),S.por,{jit:.05,grad:.12}),...[1,-1].flatMap(z=>[M(geo([-w*.97,h*.97,.026*z,0,-h*.18,.050*z,w*.97,h*.97,.026*z]),S.blush,{jit:.03,grad:0}),M(geo([-w*.95,-h*.95,.026*z,w*.95,-h*.95,.026*z,0,h*.05,.034*z]),S.por2,{jit:.03,grad:0})]),...[1,-1].flatMap(d=>[M(pipe([[d*w,h,.028,.009],[0,-h*.18,.056,.009]],{n:3}),S.gold,G),M(pipe([[d*w,h,.0,.014],[d*w,-h,.0,.014]],{n:4}),S.gold,G)]),...[1,-1].map(d=>M(pipe([[-w,d*h,0,.014],[w,d*h,0,.014]],{n:4}),S.gold,G)),
    place(group(...heart(.205,.070)),[0,-.02,.058]),halo(.50,'#ff7a8c',.50,[0,0,-.10],{n:14}),place(group(rose(.115,{seed:4})),[-.17,.10,.05],[-.1,-.2,0]),place(group(rose(.090,{seed:6})),[.18,-.10,.05],[0,.2,0]),
    /* the page sticks out, a few words on it */
    M(geo([-.17,h*.6,-.012,.17,h*.6,-.012,.165,h+.115,-.016,-.17,h*.6,-.012,.165,h+.115,-.016,-.165,h+.095,-.016]),'#fffaf0',{jit:.02,grad:0}),...[.075,.045].map((y,i)=>M(geo([-.12,h+y,-.006,.10-.05*i,h+y,-.006,.10-.05*i,h+y-.012,-.006,-.12,h+y,-.006,.10-.05*i,h+y-.012,-.006,-.12,h+y-.012,-.006]),S.ink,{grad:0})));
  const a=hover(X,Q,{at:[.95,1.44,.24],turn:.45,tilt:[-.10,-.15,-.08],scale:1.05});
  [1,-1].forEach((d,i)=>{const w2=live(fan(d,6,.52,.058,.40,1.85),[d*w,.04,-.03],[0,d*.35,0]);a.i.add(w2.o);X.ticks.push(t=>{w2.i.rotation.y=d*.45*Math.sin(t*3.2);});});
  X.fx('root',fx('petal',{color:'#ffd0cc',color2:'#e27488',n:4,at:[.95,1.44,.24],size:[.5,.2,.3],speed:.6,scale:.55,seed:11}));
  return X.out([]);}
