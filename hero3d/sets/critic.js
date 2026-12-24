/* The Inner Critic's set: porcelain, rose and gold, petals, real feathers, and ribbons somebody wrote kind words on. Crown piece: Greaves of Kind Words (mythic/m_critic.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,feather,HEART,blend,
  G,trunk,collar,vambrace,loin,buckle,TOES,footOf,instep,soleOf,shaft,under,hover,hoodAndEyes,ribbon,bar,blade,line,grip,wield,byY,fx} from './_kit.js';
const S={por:'#f4ead8',por2:'#e3cfb4',blush:'#f6d3cb',rose:'#d9657a',roseD:'#a63f58',gold:'#e2ae52',cloth:'#c98d86',cloth2:'#8f5258',lo:'#c4304e',hi:'#ffb0a4',ink:'#8a3350'},M=mesh;
/* one petal: grows +y, cupped, edge lighter than the heart */
const petal=(l,w,{cup=.18,bend=.25,c0=S.rose,c1=S.blush,tip=S.por,notch=.05,seed=1}={})=>{const R=[],q=rng(seed);for(let i=0;i<=4;i++){const u=i/4,e=w*[.28,.82,1,.80,.30][i]*(1+(q()-.5)*.08),y=l*u,z=-l*bend*u*u;R.push([[-e,y,z+cup*e],[0,y-(i===4?notch*l:0),z],[e,y,z+cup*e]]);}const v=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++)v.push(...R[i][j],...R[i][j+1],...R[i+1][j+1],...R[i][j],...R[i+1][j+1],...R[i+1][j]);const c=ramp([[0,c0],[.45,c1],[1,tip]]);return paintBy(geo(v),(x,y)=>c(y/l),{jit:.07,grad:0,seed});};
const quillC=ramp([[0,S.por],[.55,S.blush],[.8,'#ea9c9c'],[1,S.rose]]);
const plume=(l,w,seed=1,bend=.22)=>paintBy(feather(l,w,{bend,seed}),(x,y)=>quillC(y/l),{jit:.08,grad:0,seed});
/* fan of feathers in the xy plane on side d: angles from straight up */
const fan=(d,n,l,w,a0,a1,{fall=.5,row=0}={})=>Array.from({length:n},(_,i)=>{const u=i/(n-1);return place(group(plume(l*(1-fall*u),w*(1-.2*u),i+row*7)),[d*.03*i,-.03*i,-.014*i+row*.03],[0,0,-d*(a0+(a1-a0)*u)]);});
const heart=(s,h=.06)=>[M(cut(HEART.map(p=>[p[0]*s*1.28,p[1]*s*1.28+.02*s]),h*.5,.01),S.gold,G),lit(cut(HEART.map(p=>[p[0]*s,p[1]*s]),h,.0),S.lo,S.hi,{at:[0,0,h*.35],spark:.8})];
const bloom=(n,l,w,tilt,o={})=>Array.from({length:n},(_,k)=>place(group(place(petal(l,w,{seed:k,...o}),[0,l*.10,0],[tilt,0,0])),[0,0,0],[0,0,k/n*2*PI]));
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,4,'#a86a68');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* tiara: a porcelain band that rises to a heart */
  Q.push(M(arc([{y:.63,rx:.12,rz:.13,z:-.03},{y:.56,rx:.225,rz:.245,z:-.02},{y:.42,rx:.285,rz:.305,z:-.012}],{n:9}),S.cloth,{jit:.13,grad:.3}),M(arc([{y:.455,rx:.292,rz:.312,z:-.012,dip:-.10},{y:.375,rx:.308,rz:.330,z:-.012,dip:-.01},{y:.355,rx:.304,rz:.326,z:-.012,dip:-.01}],{a0:-1.75,a1:1.75,n:10}),S.por,{...G,jit:.07}),M(arc([{y:.385,rx:.318,rz:.340,z:-.012,dip:-.005},{y:.345,rx:.316,rz:.338,z:-.012,dip:-.005},{y:.342,rx:.29,rz:.31,z:-.012}],{a0:-1.8,a1:1.8,n:10}),S.gold,G),
    ...[1,-1].flatMap(d=>[M(pipe([[d*.03,.500,.305,.012],[d*.12,.565,.262,.014],[d*.20,.505,.232,.012],[d*.275,.545,.13,.010],[d*.30,.62,.02,0]],{n:4}),S.gold,G)]));
  Q.push(place(group(...heart(.150,.055),halo(.20,'#ff8a7c',.26,[0,0,.07])),[0,.500,.315],[-.18,0,0]));
  /* the great flower opens behind his head: two rings of petals */
  const fl=live([...Array.from({length:9},(_,k)=>{const a=-1.95+k*3.9/8;return place(group(petal(.50-.05*Math.abs(k-4)*.5,.105,{cup:.25,bend:-.05,seed:k,c0:S.roseD,c1:'#ee9a9c',tip:S.blush})),[Math.sin(a)*.20,Math.cos(a)*.20,-.03],[.10,0,-a]);}),...Array.from({length:8},(_,k)=>{const a=-1.72+k*3.44/7;return place(group(petal(.36,.080,{cup:.25,bend:-.10,seed:k+9,c0:S.rose,c1:S.blush,tip:'#fff6e8'})),[Math.sin(a)*.20,Math.cos(a)*.20,.02],[.05,0,-a]);})],[0,.42,-.20],[.12,0,0]);X.put(H,fl.o);X.ticks.push(t=>{fl.i.scale.setScalar(1+.022*Math.sin(t*1.1));});
  /* a wing on each temple */
  [1,-1].forEach((d,i)=>{const w=live([...fan(d,5,.44,.052,.55,1.65),M(cut(star(6,.062,.044),.03,.01),S.gold,{...G,at:[0,0,.05]}),lit(gem(.024,1.1),S.lo,S.hi,{at:[0,0,.075]})],[d*.305,.36,.02],[-.15,d*.55,0]);X.put(H,w.o);X.ticks.push(t=>{w.i.rotation.z=-d*(.03+.06*Math.sin(t*1.5+i));});});
  X.put(H,group(Q));X.fx(H,fx('petal',{color:'#ffd0cc',color2:'#e27488',n:4,at:[0,.80,-.1],size:[1.1,.2,.4],speed:.7,scale:.62,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.cloth2,sleeve:S.cloth,plate:S.por,plate2:S.por2,trim:S.gold,belt:'#7a3a48',arm:'#b77a74'},{});
  /* corset lacing in gold, a heart that beats */
  put(T,...[1,-1].flatMap(d=>[M(strip((u,v,e)=>on(v,u,e),[[d*.95,.76],[d*.60,.62],[d*.22,.60],[d*.10,.50]].map((p,i)=>[...p,[.3,1,1,.4][i]]),.030,.140),S.gold,G),M(strip((u,v,e)=>on(v,u,e),[[d*.98,.44,.3],[d*.62,.42,1],[d*.24,.36,.4]],.026,.140),S.gold,G)]),...[.27,.13].map((y,i)=>M(strip((u,v,e)=>on(v,u,e),[[-.35,y+.05],[0,y],[.35,y+.05]],.022,.090),S.rose,{grad:0})));
  const he=live([...heart(.20,.075),halo(.28,'#ff8a7c',.30,[0,0,.02])],[0,.55,.435],[-.08,0,0]);put(T,he.o);X.ticks.push(t=>{const u=(t*.9)%1;he.i.scale.setScalar(1+.10*(Math.exp(-u*9)+.6*Math.exp(-Math.pow((u-.24)*11,2))));});
  collar(X,S.por2,S.gold,{h:.985,flare:.12,n:12});
  /* shoulders: a flower upside down, three rings of petals */
  both((s,d,i)=>{const j='arm'+s,ring=(n,y,r,l,w,t,a0,k)=>Array.from({length:n},(_,q)=>{const a=d*PI/2+(q-(n-1)/2)*a0,p=petal(l,w,{cup:.35,bend:.30,seed:q+k*5,...k%2?{c0:S.roseD,c1:'#ee9a9c',tip:S.blush}:{c0:S.rose,c1:S.blush,tip:'#fff6e8'}}),g=group(place(p,[0,0,0],[PI-t,0,0]));g.position.set(Math.sin(a)*r+d*.01,y,Math.cos(a)*r);g.rotation.order='YXZ';g.rotation.y=a+0;return g;});
    put(j,...ring(6,-.02,.170,.36,.130,.42,.64,1),...ring(5,.10,.115,.31,.125,.72,.72,2),...ring(4,.185,.045,.24,.105,1.05,.95,3),M(gem(.050,1.1),S.gold,{...G,at:[d*.02,.215,0]}),M(arc([{y:-.20,rx:.212},{y:-.265,rx:.226},{y:-.27,rx:.19}],{n:7}),S.gold,G));});
  vambrace(X,{under:S.cloth2,plate:S.por,trim:S.gold,flare:.05,point:.12,gem:[S.lo,S.hi]});both((s,d)=>put('fore'+s,...[[.15,.26],[.45,.22],[.80,.17]].map(([a,l],i)=>place(group(plume(l,.040,i)),[d*.195,-.03-.03*i,-.04],[-.30,0,-d*a]))));
  /* wings of feathers: two rows, half open */
  both((s,d,i)=>{const w=live([...fan(d,8,1.16,.090,.62,2.55,{fall:.30}),...fan(d,6,.62,.082,.70,2.25,{fall:.25,row:1.6}),...fan(d,4,.34,.074,.80,1.95,{fall:.2,row:3}),M(pipe([[0,-.10,.02,.050],[d*.14,.02,.05,.055],[d*.24,.04,.05,.030],[d*.30,.0,.04,0]],{n:5}),S.gold,G)],[d*.13,.12,-.05],[.04,d*.40,0]);put('back',w.o);X.ticks.push(t=>{const k=Math.sin(t*1.05);w.i.rotation.set(0,d*(.08*k),-d*(.02+.05*k));});});
  put('back',place(group(...bloom(6,.13,.050,-.35),M(gem(.035,1),S.gold,G)),[0,.10,-.10],[0,PI,0]),...[1,-1].map(d=>ribbon([d*.06,.02,-.14],d,1.25,.052,'#f3c9bd',S.ink,{seed:2+d,drop:.95})));
  /* skirt of long petals */
  const sk=(n,l,w,y,r0,tl,k,a0=0)=>Array.from({length:n},(_,q)=>{const a=a0+(q+.5)/n*2*PI,A=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(A)<.32)return null;const p=petal(l*(1+.16*Math.abs(A)/PI),w,{cup:.25,bend:-.10,seed:q+k,...(q+k)%2?{c0:S.cloth2,c1:'#d98a8c',tip:S.blush}:{c0:S.roseD,c1:S.rose,tip:'#f6b8b0'}}),g=group(place(p,[0,0,0],[PI-tl,0,0]));g.position.set(Math.sin(a)*(.330+r0),y,Math.cos(a)*(.250+r0));g.rotation.order='YXZ';g.rotation.y=a;return g;});
  put('belt',...sk(9,.74,.185,-.03,.0,.32,0,.0),...sk(8,.44,.165,-.02,.045,.42,5,.4));
  loin(X,{len:.76,w:.54,paint:(x,y)=>new THREE.Color(y<-.60?S.rose:S.por),torn:.10},at=>[M(strip(at,[[-.8,.66],[0,.70],[.8,.66]],.018,.012),S.gold,G),M(geo(HEART.flatMap((p,i)=>{const q=HEART[(i+1)%12],f=a=>at(a[0]*.80,.42-a[1]*.17,.016);return [...at(0,.42,.018),...f(p),...f(q)];})),S.rose,{grad:0,jit:.05}),...[.15,.21,.27].map((v,i)=>M(strip(at,[[-.55+.12*i,v],[.0,v+.008],[.50-.15*i,v]],.012,.012),S.ink,{grad:0}))]);
  buckle(X,...heart(.13,.05));
  X.fx('back',fx('feather',{color:'#fff3ea',color2:'#eaa7a4',n:4,at:[0,.1,-.15],size:[2.0,.8,.3],speed:.75,scale:.75,seed:5}));X.fx(T,fx('petal',{color:'#ffd0cc',color2:'#e27488',n:5,at:[0,.6,0],size:[1.6,.5,.7],speed:.65,scale:.62,seed:9}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
/* dancing shoes of porcelain that open like a bud, feathers at the heel */
export function boots(o){const X=kit(o),Z=TOES.point;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.por,{...G,jit:.07}),soleOf(Z,S.rose),instep(Z,-.03,.11,S.blush),instep(Z,.22,.44,S.gold,{out:.010}),under('#ff9a98',.42,.40),place(group(...bloom(6,.082,.036,-.45),M(gem(.026,1),S.gold,G)),[0,.095,.115],[-.95,0,0]));
    X.put(N,shaft([[-.62,.122,.132],[-.42,.145,.153],[-.22,.180,.186]],S.cloth2),shaft([[-.60,.142,.152],[-.50,.152,.162],[-.36,.166,.174]],S.por,{...G,jit:.07}),M(arc([{y:-.44,rx:.170,rz:.178},{y:-.475,rx:.168,rz:.176}],{n:8}),S.gold,G));
    /* cuff: petals that fold outwards */
    [[7,.255,.105,.30,-.37,0],[6,.185,.085,.62,-.30,3]].forEach(([n,l,w,t,y,k])=>{for(let q=0;q<n;q++){const a=(q+(k?.5:0))/n*2*PI,p=petal(l,w,{cup:.35,bend:-.30,seed:q+k,...k?{c0:S.rose,c1:S.blush,tip:'#fff6e8'}:{c0:S.roseD,c1:'#ee9a9c',tip:S.blush}}),g=group(place(p,[0,0,0],[t*.6,0,0]));g.position.set(Math.sin(a)*.165,y,Math.cos(a)*.172);g.rotation.order='YXZ';g.rotation.y=a;X.put(N,g);}});
    const w=live([...fan(d,5,.46,.050,.35,1.45),M(cut(star(6,.050,.036),.026,.01),S.gold,{...G,at:[0,0,.045]})],[d*.170,-.40,-.05],[-.25,d*.40,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=-d*(.03+.08*Math.sin(t*2+i));});});
  X.fx('root',fx('petal',{color:'#ffd0cc',color2:'#e27488',n:6,at:[0,.42,.05],size:[1.5,.12,1.0],speed:.6,scale:.66,seed:8}));
  return X.out(['foot']);}
/* The Last Word: a pen as long as he is. It only writes nice things, and it is very sharp */
export function weapon(o){const Q=[],L=[],y0=-1.28;
  /* the shaft is the quill of one great feather, the nib on top */
  Q.push(M(loft([{y:y0,rx:.012,rz:.012},{y:y0+.12,rx:.036,rz:.036},{y:.3,rx:.042,rz:.042},{y:1.10,rx:.050,rz:.050}],{n:6}),S.por,{...G,jit:.07}),...grip(-.18,.18,.056,{wrap:S.roseD,trim:S.gold},{turns:5}),...[-.42,.44,.98].map(y=>M(loft([{y:y-.03,rx:.054,rz:.054},{y,rx:.070,rz:.070},{y:y+.03,rx:.054,rz:.054}],{n:7}),S.gold,G)));
  Q.push(...blade([[0,-.075,.075],[.14,-.155,.155],[.36,-.185,.185],[.62,-.105,.105],[.86,-.035,.035],[1,0,0]],{blade:S.por,edge:S.gold},{y:1.06,len:.98,t:.052,mid:.60,seed:4}),M(line([[0,2.02,.3],[0,1.62,1],[0,1.44,1]],.012,.058),S.ink,{grad:0}),...[1,-1].map(z=>M(new THREE.CircleGeometry(.038,8),S.ink,{at:[0,1.42,z*.060],grad:0})),...[1,-1].map(z=>place(group(...heart(.125,.045)),[0,1.24,z*.050],[0,z>0?0:PI,0])),M(line([[0,2.05,.2],[0,1.95,1],[0,1.86,.4]],.020,.045),'#ff8a94',{kind:'glow'}));
  /* wings of the guard */
  [1,-1].forEach(d=>Q.push(place(group(...fan(d,5,.56,.066,.42,1.75)),[d*.05,1.05,0]),M(bar([[d*.04,1.02],[d*.15,1.05],[d*.24,1.00],[d*.26,.90]],[.026,.024,.018,.003],[.03,.028,.02,.003]),S.gold,G)));
  /* the vane of the feather, low on the shaft */
  [1,-1].forEach(d=>{for(let i=0;i<5;i++)Q.push(place(group(plume(.40-.035*Math.abs(i-1.5),.050,i+3,.10)),[d*.02,-1.05+i*.115,0],[0,0,-d*(.42+.03*i)]));});
  const r=group(ribbon([0,.44,-.05],1,.95,.044,'#f3c9bd',S.ink,{seed:3,drop:.60}));r.userData.live=true;L.push(r);
  const f=fx('petal',{color:'#ffd0cc',color2:'#e27488',n:6,at:[0,1.35,0],size:[.7,.7,.4],speed:.7,scale:.62,seed:4}),g=fx('mote',{color:'#fff0d0',color2:'#ff9a98',n:5,at:[0,1.45,0],r:.34,size:[.7,.8,.5],speed:.6,scale:.6,seed:6});L.push(f.o,g.o);
  return wield({o:Q,fl:L,lock:true,hold:{at:[-.92,1.40,.42],el:[-1.1,1.2,-.6],dir:[-.06,1,.03],face:[.10,0,1]},ticks:[f.tick,g.tick]});}
/* a letter to himself, sealed with a heart. It has wings, because it could not wait */
export function trinket(o){const X=kit(o),Q=[],w=.215,h=.145;
  Q.push(M(plate([[-w,-h],[w,-h],[w,h],[-w,h]],.045,{bevel:.010}),S.por,{jit:.05,grad:.12}),...[1,-1].flatMap(z=>[M(geo([-w*.97,h*.97,.026*z,0,-h*.18,.050*z,w*.97,h*.97,.026*z]),S.blush,{jit:.03,grad:0}),M(geo([-w*.95,-h*.95,.026*z,w*.95,-h*.95,.026*z,0,h*.05,.034*z]),S.por2,{jit:.03,grad:0})]),...[1,-1].flatMap(d=>[M(pipe([[d*w,h,.028,.009],[0,-h*.18,.056,.009]],{n:3}),S.gold,G),M(pipe([[d*w,h,.0,.014],[d*w,-h,.0,.014]],{n:4}),S.gold,G)]),...[1,-1].map(d=>M(pipe([[-w,d*h,0,.014],[w,d*h,0,.014]],{n:4}),S.gold,G)),
    place(group(...heart(.145,.050)),[0,-.02,.058]),halo(.34,'#ff9a90',.32,[0,0,-.10],{n:14}),
    /* the page sticks out, a few words on it */
    M(geo([-.17,h*.6,-.012,.17,h*.6,-.012,.165,h+.115,-.016,-.17,h*.6,-.012,.165,h+.115,-.016,-.165,h+.095,-.016]),'#fffaf0',{jit:.02,grad:0}),...[.075,.045].map((y,i)=>M(geo([-.12,h+y,-.006,.10-.05*i,h+y,-.006,.10-.05*i,h+y-.012,-.006,-.12,h+y,-.006,.10-.05*i,h+y-.012,-.006,-.12,h+y-.012,-.006]),S.ink,{grad:0})));
  const a=hover(X,Q,{at:[.95,1.44,.24],turn:.45,tilt:[-.10,-.15,-.08],scale:1.05});
  [1,-1].forEach((d,i)=>{const w2=live(fan(d,5,.38,.046,.50,1.75),[d*w,.04,-.03],[0,d*.35,0]);a.i.add(w2.o);X.ticks.push(t=>{w2.i.rotation.y=d*.45*Math.sin(t*3.2);});});
  X.fx('root',fx('petal',{color:'#ffd0cc',color2:'#e27488',n:4,at:[.95,1.44,.24],size:[.5,.2,.3],speed:.6,scale:.55,seed:11}));
  return X.out([]);}
