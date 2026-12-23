/* helm pieces: cap hat hood helm visor band crown beanie. build({kind,r,name,seed,colors,eq}) -> {add:{joint:[Mesh|Group]}, hide:[body piece names], tick?(t)}
   Everything hangs on the head joint (origin = chin). The hood also has a shoulder mantle on the torso joint.
   The hero is always covered: hair and eyes are never seen. Every kind sits on a cloth coif whose brow drops the upper face into darkness; nose tip, mouth and chin stay visible.
   Everything is worn low over the brow. In the narrow shadow below it two calm eyes glow, faint at common, bright at mythic, and blink now and then.
   Rule for the neck: nothing wider than .20 goes lower than y .09, so the head can turn 0.3 rad without touching scarf, collar or shoulders. */
import {herZ} from '../herface.js';
import {THREE,C,RARITY,rng,loft,geo,plate,box,gem,mesh as kmesh,group,cloth,place} from '../kit.js';
export const KINDS=['cap','hat','hood','helm','visor','band','crown','beanie'];
const PI=Math.PI,F=PI/8,DARK='#15100f';
/* turn first, then tilt and roll in the turned frame: badges, spikes and patches lie flat on a round head */
const mesh=(g,c,o)=>{const m=kmesh(g,c,o);m.rotation.order='YXZ';return m;};
/* ---- shapes ---- */
const tri=(v,...p)=>p.forEach(q=>v.push(...q));
function grid(v,R,flip){for(let y=0;y<R.length-1;y++)for(let i=0;i<R[y].length-1;i++){const a=R[y][i],b=R[y][i+1],c=R[y+1][i+1],d=R[y+1][i];(i+y+(flip?1:0))%2?tri(v,a,d,b,b,d,c):tri(v,a,d,c,a,c,b);}}
/* open surface from rows of points */
const sheet=R=>{const v=[];grid(v,R);return geo(v);};
/* thick surface: outer rows, inner rows and the edge between them */
function solid(A,B){const v=[];grid(v,A);grid(v,B);const e=R=>[...R[0],...R.slice(1).map(q=>q[q.length-1]),...R[R.length-1].slice(0,-1).reverse(),...R.slice(1,-1).reverse().map(q=>q[0])],a=e(A),b=e(B);a.forEach((p,i)=>{const j=(i+1)%a.length;tri(v,p,b[i],b[j],p,b[j],a[j]);});return geo(v);}
/* thick plate wrapped round the head. rows {y,rx,rz,a0,a1,z?,dy?}, angles from the face (0) towards the left ear; ridge = keel along the middle; dy = the middle hangs lower or higher */
function wrap(rows,{n=4,t=.022,ridge=0}={}){const mk=k=>rows.map(q=>Array.from({length:n+1},(_,i)=>{const u=i/n,a=q.a0+(q.a1-q.a0)*u,m=1-Math.abs(u-.5)*2,e=(q.ridge===undefined?ridge:q.ridge)*(m>.99?1:0);return [Math.sin(a)*(q.rx-k),q.y+(q.dy||0)*m,Math.cos(a)*(q.rz-k)+(q.z||0)+e];}));return solid(mk(0),mk(t));}
/* closed hoop round the head */
const hoop=(y,h,rx,rz,{t=.03,n=8,z=0,top=1,jag=0,seed=1}={})=>loft([{y:y,rx:rx-t,rz:rz-t,z},{y:y,rx,rz,z},{y:y+h,rx:rx*top,rz:rz*top,z},{y:y+h,rx:rx*top-t,rz:rz*top-t,z}],{n,rot:F*8/n,cap:false,jag,seed});
/* tube along a path of [x,y,z,r]: horns, braid, trims, twigs */
function tube(P,n=5,flat=1){const V=P.map(p=>new THREE.Vector3(p[0],p[1],p[2])),R=V.map((p,i)=>{const d=V[Math.min(i+1,V.length-1)].clone().sub(V[Math.max(i-1,0)]).normalize(),u=(Math.abs(d.y)>.9?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0)).cross(d).normalize(),w=d.clone().cross(u);return Array.from({length:n+1},(_,k)=>{const a=k/n*PI*2,q=p.clone().addScaledVector(u,Math.cos(a)*P[i][3]).addScaledVector(w,Math.sin(a)*P[i][3]*flat);return [q.x,q.y,q.z];});});return sheet(R);}
/* bent feather with a raised quill, grows +y, bends to -z */
function feather(l,w,{bend=.3,n=4,seed=1}={}){const r=rng(seed),R=[];for(let i=0;i<=n;i++){const u=i/n,e=w*(i===n?.05:.55+.75*Math.sin(u*2.5))*(1+(r()-.5)*.3),y=l*u*(1-bend*.25*u),z=-l*bend*u*u;R.push([[-e,y-.12*l*(i>0),z],[0,y,z+w*.35],[e,y-.12*l*(i>0),z]]);}return sheet(R);}
/* flames as one piece, so mythic items cost one live object */
function flames(list,seed=1){const v=[];list.forEach(([x,y,z,h,w],i)=>{const g=loft([{y:0,rx:w*.55,rz:w*.45},{y:h*.32,rx:w,rz:w*.7,x:w*.15,rot:.4},{y:h*.65,rx:w*.5,rz:w*.4,x:-w*.3,rot:.8},{y:h,rx:.002,rz:.002,x:w*.25}],{n:4,rot:i,cap:false,seed:seed+i}),p=g.attributes.position;for(let k=0;k<p.count;k++)v.push(p.getX(k)+x,p.getY(k)+y,p.getZ(k)+z);});return geo(v);}
/* ---- shared pieces ---- */
const metal=(g,c,o)=>mesh(g,c,{kind:'metal',...o}),glow=(g,c,o)=>mesh(g,c,{kind:'glow',...o});
const both=f=>[-1,1].flatMap(s=>f(s));
/* arched sections, front lip to back. half profile [x,y,z] from the bottom to the ridge */
const arch=h=>[...h.map(p=>[-p[0],p[1],p[2]]),...h.slice(0,-1).reverse()];
const COIF=[[[.15,.03,.19],[.225,.11,.18],[.246,.205,.200],[.160,.282,.250],[0,.288,.286]],[[.20,.03,.07],[.256,.13,.09],[.268,.29,.085],[.185,.470,.135],[0,.515,.17]],[[.20,.03,-.05],[.256,.13,-.06],[.262,.30,-.06],[.190,.505,-.06],[0,.585,-.06]],[[.15,.03,-.15],[.190,.13,-.185],[.188,.30,-.19],[.150,.46,-.205],[0,.56,-.215]],[[.06,.04,-.21],[.08,.13,-.245],[.08,.26,-.258],[.065,.40,-.275],[0,.47,-.32]]].map(arch),
  /* the tight one goes under caps, hats and helmets */
  TIGHT=[[[.15,.03,.165],[.212,.11,.145],[.234,.20,.135],[.150,.278,.208],[0,.284,.240]],[[.20,.03,.05],[.252,.13,.06],[.258,.29,.05],[.170,.44,.10],[0,.47,.13]],[[.20,.03,-.05],[.252,.13,-.06],[.256,.30,-.06],[.170,.47,-.05],[0,.52,-.045]],[[.15,.03,-.15],[.190,.13,-.185],[.180,.30,-.185],[.125,.43,-.16],[0,.47,-.16]],[[.06,.04,-.21],[.08,.13,-.245],[.08,.26,-.245],[.05,.36,-.23],[0,.39,-.23]]].map(arch);
const CLOTH=['#6f6247','#4e5636','#35557c','#3b2c60','#8f3527','#3a1b1c'];
function closeBack(v,S,at){for(let i=0;i<S.length-1;i++)tri(v,S[i],at,S[i+1]);tri(v,S[S.length-1],at,S[0]);}
const dim=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
/* underside of a brim or hood: from the lip back to the face, in ever darker cloth */
const lining=(lip,face,col)=>{const mid=lip.map((p,i)=>p.map((v,k)=>v+(face[i][k]-v)*.5+(k===1?.012:0)));return [mesh(sheet([lip,mid]),dim(col,.40),{jit:.22,grad:0}),mesh(sheet([mid,face]),dim(col,.20),{jit:.22,grad:0})];};
const BROW=arch([[.145,.03,.10],[.206,.11,.07],[.216,.20,.06],[.135,.285,.165],[0,.295,.205]]);
/* two calm, almond-shaped eyes with a soft glow, one live object. x = half the distance between them */
const EYE=['#d9c49c','#ecd6a8','#62c4ff','#b878ff','#ffd35a','#ff8a2e'];
let HER=false;/* set for every build: she has larger, rounder eyes with lashes and thin brows */
function eyes(r,{x=.070,y=.229,z=.220,s=1.22,turn=.05}={}){if(HER)s*=1.12;const g=new THREE.Group(),v=[],w=[],h=[],hc=[],pu=[],hl=[],col=new THREE.Color(EYE[r]).multiplyScalar(HER?(r<2?.10:.26+.05*r):.42+.06*r);
  for(const k of [-1,1]){const P=(a,b,o=0)=>{const X=x+a*s*Math.cos(turn);/* hers lie on the face itself, so her hair can fall over them */return HER?[k*X,b*s,herZ(X,y+b*s)+.004+o+(z-.220)]:[k*X,b*s,z+o-(a*s)*Math.sin(turn)];},q=(o,c)=>{const L=(HER?[[-.034,-.004],[-.014,.0095],[.012,.0125],[.040,.008],[.016,-.0115],[-.012,-.0115]]:[[-.034,.000],[-.004,.015],[.037,.005],[.004,-.013]]).map(p=>P(p[0]*c+.004*(1-c),p[1]*c,o));for(let i=1;i<L.length-1;i++)tri(o?w:v,L[0],L[i],L[i+1]);};q(0,1);if(!HER)q(.003,.52);else{const C=(R,z,l)=>{for(let i=0;i<8;i++){const a=i/8*PI*2,b=a+PI/4,q=t=>P(.002+Math.cos(t)*R,Math.max(-.0112,Math.min(.0105,.0005+Math.sin(t)*R*1.05)),z);tri(l,P(.002,.0005,z),q(a),q(b));}};C(.0170,.002,w);C(.0080,.003,pu);tri(hl,P(k*.004+.001,.0095,.004),P(k*.004+.001-.005,.0045,.004),P(k*.004+.001+.005,.0045,.004));}
    if(HER){const S=(l,c)=>{const t=[];for(let i=0;i<l.length-1;i++){const [a,b,h]=l[i],[d,e,f]=l[i+1],A=P(a,b,.004),B=P(d,e,.004),D=P(d,e+f,.004),E=P(a,b+h,.004);tri(t,A,B,D);tri(t,A,D,E);}const n=mesh(geo(t),c,{jit:.03,grad:0});n.userData.twoSided=1;g.add(n);};
      S([[-.037,-.005,.004],[-.015,.0090,.0075],[.012,.0120,.0095],[.040,.0075,.0100],[.058,.0170,.001]],'#170c0a');S([[-.034,.034,.007],[.004,.043,.009],[.034,.043,.007],[.058,.032,.001]],'#3a2015');}
    /* halo: bright in the middle, nothing at the edge */
    for(let i=0;i<8;i++){const a=i/8*PI*2,b=a+PI/4,R=(.046+.003*r)*Math.min(s,1.2);tri(h,P(.004,0,-.004),P(.004+Math.cos(a)*R*1.25,Math.sin(a)*R*.8,-.004),P(.004+Math.cos(b)*R*1.25,Math.sin(b)*R*.8,-.004));hc.push(col.r,col.g,col.b,0,0,0,0,0,0);}}
  const H=mesh(geo(h),'#ffffff',{kind:'haze'});H.geometry.setAttribute('color',new THREE.Float32BufferAttribute(hc,3));
  if(HER){const I=r<2?'#3f8f7c':EYE[r];g.add(H,glow(geo(v),'#d8cfc4',{grad:0,jit:0}),glow(geo(w),I,{grad:0,jit:0}),glow(geo(pu),'#120b0a',{grad:0,jit:0}),glow(geo(hl),'#ffffff',{grad:0,jit:0}));g.position.y=y;return live(g);}
  g.add(H,glow(geo(v),dim(EYE[r],[.8,.88,.95,1,1,1][r]),{grad:0,jit:0}));g.add(glow(geo(w),'#'+new THREE.Color(EYE[r]).lerp(new THREE.Color('#ffffff'),[.35,.45,.45,.5,.6,.55][r]).getHexString(),{grad:0,jit:0}));g.position.y=y;return live(g);}
/* close cloth hood worn under everything that is not a hood itself */
function coif(r,col,loose){col=col||CLOTH[r];const K=loose==='visor'?[TIGHT[0],...COIF.slice(1)]:loose?COIF:TIGHT,v=[],o=[];grid(v,K);closeBack(v,K[4],loose?[0,.24,-.29]:[0,.22,-.255]);o.push(mesh(geo(v),col,{jit:.15,grad:.3,seed:r+2}),mesh(tube(K[0].map(p=>[p[0],p[1],p[2]+.002,.015]),4),col,{jit:.16,grad:-.3,seed:r+4}),...lining(K[0],BROW,col));
  if(loose)/* seam over the top */o.push(mesh(tube(K.map((k,i)=>[0,k[4][1]+.004,k[4][2],i?.012:.006]),4),col,{jit:.2,grad:-.6}));
  if(loose&&loose!=='crown')/* hanging tip */o.push(mesh(tube([[0,.47,-.25,.085],[.015,.44,-.34,.062],[.035,.33,-.385,.042],[.04,.22,-.38,.004]],5),col,{jit:.16}));return o;}
/* things worn on top of the coif instead of tight on the head */
const over=(...k)=>place(group(...k),[0,-.046,0],null,[1.06,1.04,1.06]);
/* worn low: everything of the item moves down together */
const low=(dy,...k)=>place(group(...k.flat(3).filter(Boolean)),[0,-dy,0]);
const stud=(x,y,z,c,s=.018)=>metal(gem(s,1),c,{at:[x,y,z]});
const wing=(s,c,{n=3,l=.34,w=.055,at=[.27,.36,-.02],glowTip=null}={})=>group(...Array.from({length:n},(_,i)=>mesh(feather(l*(1-i*.17),w,{bend:.35,seed:i+3}),i%2?c[1]:c[0],{at:[s*(at[0]+i*.006),at[1]-i*.055,at[2]-i*.02],rot:[-.45-i*.33,0,-s*(.42+i*.16)],seed:i,jit:.12,grad:.3})));
const horn=(s,c,{r=.055,l=1,at=[.24,.40,.02],up=1}={})=>mesh(tube([[0,0,0,r],[.09,.015,.01,r*.95],[.17,.08*up,.03,r*.75],[.205,.18*up,.05,r*.48],[.185,.29*up,.09,.004]].map(p=>[s*p[0]*l,p[1]*l,p[2]*l,p[3]]),5),c,{at:[s*at[0],at[1],at[2]],jit:.14,grad:-.35});
const live=o=>{o.userData.live=true;return o;};
/* flicker: scales live flames, lets gems hover */
function ticker(L){return L.length?t=>L.forEach(([o,k],i)=>{const b=o.userData.b||(o.userData.b={s:o.scale.clone(),p:o.position.clone(),q:o.rotation.clone()});if(k==='eyes'){/* slow blink every few seconds, sometimes twice */const c=(t+2.2)%5.3,d=Math.min(Math.abs(c-.3),(t+2.2)%15.9>10.6?Math.abs(c-.95):9),u=Math.min(1,d/.22);o.scale.set(b.s.x,b.s.y*Math.max(.04,u*u*(3-2*u)),b.s.z);}else if(k==='hover'){o.position.y=b.p.y+Math.sin(t*2+i)*.014;o.rotation.y=b.q.y+t*.9;}else{const f=1+.16*Math.sin(t*7+i*2)+.09*Math.sin(t*12.7+i);o.scale.set(b.s.x*(1+.05*Math.sin(t*9+i)),b.s.y*f,b.s.z);}}):undefined;}
/* ---- kinds ---- each returns {head:[], torso?:[], hide:[], live?:[[object,'flame'|'hover']]} */
const dome=(y,rx,rz,h,o={})=>loft([{y,rx,rz,z:-.012},{y:y+h*.42,rx:rx*.98,rz:rz*.98,z:-.016},{y:y+h*.78,rx:rx*.72,rz:rz*.74,z:-.02},{y:y+h,rx:rx*.26,rz:rz*.28,z:-.025}],{n:8,rot:F,...o});
function bill(l,w,{y=.33,drop=.09,t=.022,z=.17}={}){const R=k=>[0,.5,1].map(u=>[-1,-.5,0,.5,1].map(q=>[q*w*(1-u*u*.28),y-drop*u-Math.abs(q)**2*.045-k,z+(l*u+.02)*(1-Math.abs(q)**2.2*.55)+(1-Math.abs(q))*.045]));return solid(R(0),R(t));}
function cap({r,q,R,sd,accent}){const H=[],L=[],main=[C.moss,'#5d6b78','#4d6f92',q.cloth,q.main,q.main][r],band=[C.leather,C.leatherDark,q.main2,q.main2,q.under,q.main2][r],trim=q.trim,top=.30+(r>=4?.05:0);
  H.push(mesh(dome(.335,.272,.282,top,{jag:.025,seed:R()*99|0}),main,{jit:.13,grad:.25}),mesh(hoop(.315,.085,.284,.294,{z:-.012,t:.03}),band,{jit:.12}),mesh(bill(.22,.235,{y:.370,drop:r>=4?.030:.020}),r===4?q.under:band,{jit:.12,seed:3}));
  const topY=.335+top;H.push((r<2?mesh:metal)(gem(.034,.7),r<2?band:trim,{at:[0,topY,-.03]}));
  if(r<2)H.push(mesh(plate([[-.07,-.05],[.05,-.065],[.07,.045],[-.055,.06]],.02),r?accent:C.linen,{at:[sd*.165,.47,.185],rot:[-.35,sd*.75,.2],jit:.1}),...[-1,1].map(k=>mesh(box(.012,.04,.026),C.strap,{at:[sd*(.165+k*.05),.47,.196-k*.05],rot:[-.35,sd*.75,.5]})));
  if(r===1)H.push(metal(plate([[-.05,-.04],[.05,-.04],[.06,.035],[0,.07],[-.06,.035]],.03,{bevel:.008}),q.metal,{at:[0,.375,.285]}));
  if(r>=2){/* turned-up ear flaps, metal bill edge, badge */
    H.push(...both(s=>[mesh(wrap([{y:.19,rx:.275,rz:.275,a0:s*1.35,a1:s*2.0},{y:.30,rx:.292,rz:.30,a0:s*1.15,a1:s*2.2},{y:.40,rx:.30,rz:.308,a0:s*1.2,a1:s*2.15}],{n:2,t:.03}),band,{seed:5+s,jit:.13}),stud(s*.285,.355,.105,trim,.024)]));
    H.push(metal(tube([-1,-.5,0,.5,1].map(k=>[k*.235*.72,.375-(r>=4?.030:.020)-k*k*.045-.01,.17+.24*(1-Math.abs(k)**2.2*.55)+(1-Math.abs(k))*.045,Math.abs(k)===1?.004:.016]),4),r===5?q.glow:trim,{kind:r===5?'glow':'metal'}));
    H.push(metal(plate([[0,-.075],[.06,-.03],[.075,.05],[0,.105],[-.075,.05],[-.06,-.03]],.03,{bevel:.01}),trim,{at:[0,.415,.292],rot:[-.12,0,0]}),(q.glow?glow:metal)(gem(.028,1.4),q.glow||'#5f9fd0',{at:[0,.425,.315]}));}
  if(r===2||r===3)H.push(mesh(feather(.34,.05,{bend:.5,seed:4}),r===2?C.bone:'#b79be0',{at:[sd*.27,.40,-.02],rot:[-.55,0,-sd*.32],jit:.12}),mesh(feather(.24,.042,{bend:.5,seed:8}),r===2?accent:q.cloth,{at:[sd*.285,.39,-.06],rot:[-.85,0,-sd*.5],jit:.12}));
  if(r===3)H.push(...[0,1,2].map(i=>glow(plate([[0,-.03],[.018,0],[0,.03],[-.018,0]],.012),q.glow,{at:[-sd*(.13+i*.055),.50-i*.012,.225-i*.065],rot:[-.35,-sd*(.55+i*.25),0]})));
  if(r===4)H.push(metal(hoop(.40,.028,.29,.30,{z:-.012,t:.03}),trim),...[0,1,2,3].map(i=>metal(tube([[0,0,0,.013],[0,.12,-.028,.013],[0,.19,-.10,.010]],4),trim,{at:[Math.sin(i*PI/2+PI/4)*.262,.44,Math.cos(i*PI/2+PI/4)*.27-.012],rot:[0,i*PI/2+PI/4,0]})),...both(s=>[wing(s,[C.ivory,trim],{l:.32,at:[.285,.40,-.03]})]));
  if(r===5){H.push(...both(s=>[horn(s,'#4a3a40',{r:.042,l:.78,at:[.24,.44,.0]})]),glow(hoop(.398,.016,.288,.298,{z:-.012,t:.03}),q.glow));
    const f=live(glow(flames([[0,0,0,.26,.055],[0,.0,-.10,.21,.048],[0,-.03,-.19,.17,.042],[0,-.02,.09,.17,.042]]),q.glow,{at:[0,.62,-.02]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r,{y:.221});L.push([e,'eyes']);return {head:[...coif(r),e,low(.044,H)],hide:['hair'],live:L};}
function brimmed(P,w,d,{y=.36,droop=.07,curl=null,n=12,jag=0,seed=1,t=.02,z=-.012}){const r=rng(seed),mk=k=>[0,.55,1].map((u,j)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*PI*2,j2=j===2?(1-r()*jag):1,e=curl?curl(a)*u*u:0,rx=.245+(w-.245)*u*j2*(1-Math.max(0,e)*.5),rz=.255+(d-.255)*u*j2;o.push([Math.sin(a)*rx,y-droop*u+Math.cos(a*3+seed)*.012*u+e-k,Math.cos(a)*rz+z]);}o.push(o[0]);return o;});const A=mk(0);return solid(A,A.map(q=>q.map(p=>[p[0],p[1]-t,p[2]])));}
function hat(o){const {r,q,R,sd,accent,name}=o;if(/hard ?hat/i.test(name))return hard(o);const H=[],L=[],straw=r===0,main=['#c39a52','#6e5a3e','#466a8c',q.cloth,q.main,q.main][r],band=[accent,C.moss,C.leatherDark,q.main2,q.under,'#6a1f16'][r];
  const w=[.55,.56,.58,.60,.62,.62][r],curl=r===2?a=>Math.max(0,Math.sin(a)*sd)**2*.24:r===4?a=>Math.sin(a)**2*.13:r===5?a=>Math.sin(a)**2*-.03:null;
  H.push(mesh(brimmed(0,w,w*.94,{droop:[.035,.035,.03,.035,.025,.045][r],curl,jag:[.14,.05,0,0,0,.20][r],n:straw?14:12,seed:3+(R()*20|0)}),main,{jit:straw?.2:.13,grad:.1}));
  /* crown: low and pinched, or tall and bent for the magic ones */
  const tall=r===3||r===5,cr=tall?[{y:.35,rx:.262,rz:.27},{y:.50,rx:.225,rz:.235,z:-.02},{y:.66,rx:.165,rz:.17,z:-.045,x:sd*.01},{y:.80,rx:.105,rz:.11,z:-.10,x:sd*.05},{y:.88,rx:.06,rz:.065,z:-.19,x:sd*.11},{y:.87,rx:.008,rz:.008,z:-.31,x:sd*.15}]:
    [{y:.35,rx:.262,rz:.27},{y:.52,rx:.232,rz:.25,z:-.015},{y:.60+r*.01,rx:.185,rz:.215,z:-.02},{y:.565+r*.01,rx:.08,rz:.12,z:-.02}];
  H.push(mesh(loft(cr,{n:8,rot:F,jag:straw?.04:.025,seed:9}),main,{jit:straw?.2:.13,grad:.25}),mesh(hoop(.36,.085,.272,.282,{t:.03,top:.95}),band,{jit:.12}));
  if(straw)H.push(...[0,1,2,3,4].map(i=>mesh(box(.016,.15,.012),'#dcb868',{at:[Math.sin(i*1.3+1)*.5,.318,Math.cos(i*1.3+1)*.47],rot:[1.45,i*1.3+1,.3]})),mesh(plate([[-.05,-.05],[.06,-.04],[.05,.05],[-.06,.045]],.02),C.linen,{at:[-sd*.13,.50,.215],rot:[-.2,-sd*.55,.3]}),mesh(cloth(.09,.2,{nx:2,ny:3,torn:.3,bow:0}),band,{at:[sd*.2,.38,-.22],rot:[-.5,PI-sd*.6,0]}));
  if(r===1||r===2)H.push(mesh(feather(.36,.055,{bend:.55,seed:2}),r===1?C.bone:'#dfe6ea',{at:[sd*.26,.40,.02],rot:[-.65,0,-sd*.3],jit:.12}),mesh(feather(.25,.045,{bend:.55,seed:6}),accent,{at:[sd*.272,.39,-.01],rot:[-.95,0,-sd*.45],jit:.12}));
  if(r>=1&&r!==4)H.push((r>=2?metal:mesh)(plate([[-.055,-.055],[.055,-.055],[.055,.055],[-.055,.055]],.03,{bevel:.01}),r>=2?q.trim:C.leather,{at:[0,.402,.262],rot:[-.06,0,0]}),(q.glow?glow:mesh)(plate([[0,-.03],[.03,0],[0,.03],[-.03,0]],.02),q.glow||C.leatherDark,{at:[0,.402,.277]}));
  if(r===2)H.push(stud(sd*.268,.50,.03,q.trim,.035),...both(s=>[mesh(tube([[s*.215,.34,.06,.009],[s*.18,.13,.10,.009],[s*.10,.03,.16,.009]],4),C.strap)]));
  if(r>=3)H.push((r===5?glow:metal)(tube(Array.from({length:13},(_,i)=>{const a=i/12*PI*2,e=curl?curl(a):0;const dr=[0,0,0,.035,.025,.045][r];return [Math.sin(a)*w*(1-Math.max(0,e)*.5)*(r===5?.56:1),r===5?.336:.35-dr+e+Math.cos(a*3)*.004,Math.cos(a)*w*.94*(r===5?.56:1)-.012,r===5?.008:.015];}),4),r===5?q.glow:q.trim));
  const on=(k,y)=>{const a=k*PI/4,u=y<.50?(y-.35)/.15:(y-.50)/.16,rr=(y<.50?.262-.037*u:.225-.06*u)*.945,z0=y<.50?-.02*u:-.02-.025*u;return {at:[Math.sin(a)*rr,y,Math.cos(a)*rr*1.04+z0],rot:[-.30,a,0]};};
  if(r===3){const g=live(glow(gem(.045,1.5),q.glow,{at:[sd*.15,.75,-.33]}));H.push(g,...[[0,.55],[1,.62],[-1,.57],[2,.54],[-2,.63],[3,.60],[-3,.56]].map(([k,y])=>glow(plate([[0,.034],[.010,.010],[.032,0],[.010,-.010],[0,-.034],[-.010,-.010],[-.032,0],[-.010,.010]],.012),q.glow,on(k,y))));L.push([g,'hover']);}
  if(r===4)H.push(metal(hoop(.435,.022,.268,.278,{t:.03,top:.98}),q.trim),metal(hoop(.352,.022,.28,.29,{t:.03}),q.trim),metal(plate(Array.from({length:12},(_,i)=>{const a=i/12*PI*2,e=i%2?.045:.09;return [Math.sin(a)*e,Math.cos(a)*e];}),.028,{bevel:.008}),q.trim,{at:[0,.41,.285]}),glow(gem(.03,1),q.glow,{at:[0,.41,.30]}),
    ...[0,1,2].map(i=>mesh(feather(.52-i*.08,.085,{bend:.75,n:5,seed:i+2}),['#a8412f',C.ivory,'#c9573a'][i],{at:[sd*(.24+i*.015),.42,-.03-i*.04],rot:[-.75-i*.3,0,-sd*(.28+i*.2)],jit:.14,seed:i})));
  if(r===5){const f=live(glow(flames([[0,0,0,.22,.05],[-.05*sd,.01,.07,.15,.036]]),q.glow,{at:[sd*.13,.86,-.24],rot:[-.35,0,0]}));H.push(f);L.push([f,'flame']);H.push(...[[0,1],[1,.8],[-1,1.1],[3,1],[-3,.8]].map(([k,h],i)=>{const o=on(k,.46);return glow(plate([[-.012,0],[.012,0],[.034,.06*h],[.016,.07*h],[.030,.15*h],[-.004,.085*h],[.010,.075*h]].map(p=>[p[0]*(i%2?-1:1),p[1]]),.012),q.glow,o);}));}
  const e=eyes(r,{y:.221});L.push([e,'eyes']);return {head:[...coif(r),e,low(.026,H)],hide:['hair'],live:L};}
function hard({r,q,sd,accent}){const H=[],L=[],main=['#d59a2c','#c8682c','#5d86ad','#6b4a9c',C.ivory,q.main][r],tr=r?q.trim:C.leatherDark,rib=['#e3b04a','#dd8646','#86abc9','#8a6cc0',C.gold,'#4b3d45'][r];
  H.push(metal(dome(.345,.285,.30,.30),main,{jit:.10,grad:.25}),metal(hoop(.325,.05,.312,.325,{t:.05,z:-.008}),main),metal(bill(.17,.24,{y:.370,drop:.010,t:.026}),main),
    ...[0,-1,1].map(k=>metal(tube([[k*.115,.36,.285-Math.abs(k)*.03,.024],[k*.115,.50,.262-Math.abs(k)*.03,.026],[k*.10,.60-Math.abs(k)*.02,.15,.026],[k*.08,.655-Math.abs(k)*.02,-.02,.026],[k*.10,.60-Math.abs(k)*.02,-.19,.026],[k*.115,.48,-.28,.024]],4),rib)));
  /* lamp on a strap */
  const lc=q.glow||'#fff0b8';H.push(mesh(hoop(.40,.05,.29,.305,{t:.02,z:-.012}),C.leatherDark),metal(loft([{y:-.03,rx:.075,rz:.075},{y:.045,rx:.06,rz:.06}],{n:6}),r>1?tr:C.iron,{at:[0,.435,.335],rot:[-PI/2,0,0]}),glow(loft([{y:0,rx:.052,rz:.052},{y:.02,rx:.03,rz:.03}],{n:6}),lc,{at:[0,.435,.365],rot:[PI/2,0,0]}));
  if(r<2)H.push(mesh(plate([[-.05,-.035],[.05,-.045],[.045,.04],[-.055,.045]],.014),r?accent:C.linen,{at:[sd*.20,.49,.17],rot:[-.25,sd*.85,.2]}));
  if(r>=2)H.push(...both(s=>[metal(loft([{y:-.02,rx:.085,rz:.095},{y:.03,rx:.07,rz:.08}],{n:6}),tr,{at:[s*.262,.22,0],rot:[0,0,-s*PI/2]}),metal(tube([[s*.275,.24,0,.016],[s*.30,.36,0,.016]],4),tr)]));
  if(r===3)H.push(...both(s=>[glow(gem(.03,1.6),q.glow,{at:[s*.305,.22,0]})]));
  if(r===4)H.push(...both(s=>[wing(s,[C.ivory,C.gold],{at:[.30,.40,-.05],l:.34})]));
  if(r===5){H.push(...both(s=>[horn(s,'#4a3a40',{r:.05,l:.95,at:[.26,.42,-.02]})]));const f=live(glow(flames([[0,0,.08,.17,.042],[0,.02,-.02,.25,.055],[0,0,-.12,.19,.045]]),q.glow,{at:[0,.63,-.02]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r,{y:.221});L.push([e,'eyes']);return {head:[...coif(r),e,low(.050,H)],hide:['hair'],live:L};}
/* hood: half profiles [x,y,z] from the bottom to the peak, front lip to back */
const HOOD=[[[.165,.03,.205],[.268,.095,.235],[.308,.195,.262],[.190,.308,.345],[.080,.338,.405],[0,.268,.460]],[[.20,.02,.14],[.290,.12,.16],[.330,.265,.175],[.235,.43,.25],[.095,.505,.335],[0,.515,.375]],[[.225,.02,.03],[.298,.14,.04],[.328,.33,.05],[.250,.53,.09],[.105,.655,.125],[0,.695,.150]],[[.23,.02,-.08],[.298,.14,-.10],[.318,.32,-.11],[.235,.55,-.11],[.110,.69,-.10],[0,.745,-.095]],[[.18,.02,-.18],[.240,.14,-.22],[.250,.30,-.25],[.18,.48,-.26],[.085,.61,-.275],[0,.665,-.28]],[[.08,.04,-.24],[.12,.14,-.29],[.12,.27,-.32],[.075,.40,-.345],[.035,.49,-.39],[0,.53,-.43]]];
/* where the lining meets the face */
const DEEP=arch([[.150,.03,.10],[.215,.105,.07],[.222,.205,.06],[.150,.29,.155],[.070,.30,.200],[0,.30,.21]]);
function hood({r,q,R,sd,accent,eq,start}){const H=[],T=[],L=[],main=start?'#4a5266':['#7b6a4a',C.moss,'#3f5f86',q.cloth,'#e4d6b4','#2b252f'][r],dark=start?'#3a4153':['#5d4f37','#3c4529','#33506f',q.main2,'#a8412f','#3d1a1a'][r],trim=[C.leather,C.leather,q.trim,'#9a86c8',q.trim,q.trim][r],jr=rng((R()*1e6|0)+1),J=()=>(jr()-.5)*.022;
  const S=HOOD.map((s,i)=>{const h=s.map((p,k)=>[p[0]+J()*(p[0]>0),p[1]+(k>1?J():0)+(r===5&&k===5&&i>2?.03:0),p[2]+J()]),lean=sd*.012*i;return arch(h).map((p,k)=>[p[0]+(p[1]>.4?lean:0),p[1]+(k>5?J()*.6:0),p[2]]);});
  const v=[];grid(v,S);closeBack(v,S[5],[0,.24,-.40]);H.push(mesh(geo(v),main,{jit:.15,grad:.3}));
  /* folded lip and the underside of the peak: cloth that gets darker towards the face */
  const e=eyes(r,{z:.222}),fold=S[0].map((p,i)=>[p[0]*.93,p[1]+(i>1&&i<9?.016:0),p[2]-.03]);L.push([e,'eyes']);H.push(e,mesh(sheet([S[0],fold]),dim(dark,.85),{jit:.14}),...lining(fold,DEEP,main));
  /* a pressed fold and a seam give the cloth weight */
  H.push(mesh(tube(S.map((s,i)=>[s[5][0],s[5][1]+.004,s[5][2]+(i<2?.004:0),i%5?.013:.006]),4),dark,{jit:.14}));
  /* mantle: rows round the shoulders, lower at the throat. Without chest gear the low ones leave the scarf in the player's colour on show */
  const low=!(eq&&eq.chest)&&r<2,N=12,row=(y,rx,rz,z,dip,jag)=>Array.from({length:N+1},(_,i)=>i).map(i=>{const a=(i%N)/N*PI*2,c=Math.cos(a),g=rng(i%N*31+ms+y*100|0),j=1+(g()-.5)*jag;return [Math.sin(a)*rx*j,y-dip*Math.max(0,c)**2+(g()-.5)*jag*.3,c*rz*j+z];}),ms=2+(R()*30|0);
  const rows=low?[row(.845,.375,.335,.01,.05,.05),row(.75,.475,.425,.005,.04,.07),row(.60,.515,.465,0,.05,.09)]:[row(1.0,.285,.295,.03,.075,.05),row(.955,.335,.345,.025,.07,.05),row(.87,.385,.38,.015,.05,.06),row(.74,.480,.430,0,.03,.07),row(.60,.515,.465,0,.05,.09)];
  T.push(mesh(sheet(rows),main,{jit:.15,grad:.35,seed:ms}));
  const hem=rows[rows.length-1],teeth=(P,l,c,out,s)=>Array.from({length:N},(_,i)=>{const A=P[i],B=P[i+1],a=(i+.5)/N*PI*2,fr=Math.abs(Math.cos(a)),d=l*(.45+fr)*(.7+jr()*.6),sx=Math.sin(a)*out,cz=Math.cos(a)*out,k=.35+jr()*.3,m=A.map((p,j)=>p+(B[j]-p)*k);return mesh(geo([...A,m[0]+sx*.5,m[1]-d*.35,m[2]+cz*.5,...B,...A,A[0]+(m[0]-A[0])*.6+sx,m[1]-d,A[2]+(m[2]-A[2])*.6+cz,m[0]+sx*.5,m[1]-d*.35,m[2]+cz*.5,...B,m[0]+sx*.5,m[1]-d*.35,m[2]+cz*.5,B[0]+(m[0]-B[0])*.6+sx,m[1]-d*(.55+jr()*.3),B[2]+(m[2]-B[2])*.6+cz]),c,{jit:.16,grad:.3,seed:s+i});});
  T.push(...teeth(hem,.22,main,.012,20),mesh(tube(hem.map(p=>[p[0]*1.004,p[1]+.004,p[2]*1.004,r>=2?.013:.010]),4),r>=2&&r!==5?trim:dark,{jit:.12,kind:r>=2&&r!==5?'metal':'matte'}));
  /* second layer on the better ones */
  if(r>=1){const y0=low?.80:.87,k=low?1.10:1.045,p2=[row(y0,.40*k,.37*k,.008,.05,.05),row(y0-.13,.47*k,.42*k,.004,.05,.08)];T.push(mesh(sheet(p2),dark,{jit:.15,grad:.3,seed:ms+3}),...teeth(p2[1],.11,dark,.01,50));}
  /* clasp */
  const cy=low?.735:.80,cz=low?.475:.465;
  if(r===0)T.push(...both(s=>[mesh(gem(.026,1),start?C.bone:C.leather,{at:[s*.075,cy+.02,cz-.02]}),mesh(tube([[s*.075,cy+.02,cz,.012],[0,cy-.01,cz+.022,.013],[s*-.02,cy-.09,cz+.035,.012],[s*-.045,cy-.17,cz+.035,.015]],4),start?C.leather:C.linen)]),mesh(plate([[-.065,-.055],[.055,-.065],[.07,.05],[-.055,.065]],.014),start?accent:C.leather,{at:[sd*.27,.50,.02],rot:[-.45,sd*1.45,.2]}));
  if(r===1)T.push(metal(plate([[-.05,-.06],[.05,-.06],[.07,.02],[0,.08],[-.07,.02]],.03,{bevel:.01}),C.iron,{at:[0,cy,cz+.02],rot:[-.25,0,0]}),mesh(gem(.026,1),accent,{at:[0,cy,cz+.04]}));
  if(r>=1){const lip=S[0].slice(1,10).map(p=>[p[0],p[1],p[2]+.006,r>=2?.017:.014]);H.push((r===5?glow:r>=2?metal:mesh)(tube(lip,4),r===5?q.glow:trim));}
  if(r>=2)T.push(metal(plate(Array.from({length:r>=4?16:8},(_,i,n=r>=4?16:8)=>{const a=i/n*PI*2,e=i%2?.062:.10;return [Math.sin(a)*e,Math.cos(a)*e];}),.03,{bevel:.008}),trim,{at:[0,cy,cz+.015],rot:[-.25,0,0]}),(q.glow?glow:metal)(gem(.036,1),q.glow||'#5f9fd0',{at:[0,cy+.006,cz+.037]}));
  if(r===2)T.push(...both(s=>[metal(tube([[s*.09,cy+.01,.475,.011],[s*.2,cy-.03,.455,.011],[s*.32,cy+.03,.36,.011]],4),trim)]));
  if(r===2)H.push(metal(plate([[0,-.05],[.045,.0],[0,.09],[-.045,.0]],.026,{bevel:.008}),trim,{at:[0,.40,.432],rot:[-.34,0,0]}));
  if(r===3)H.push(...both(s=>[glow(plate([[0,.045],[.018,0],[0,-.045],[-.018,0]],.01),q.glow,{at:[s*.318,.40,.10],rot:[0,s*1.4,s*.35]}),glow(plate([[0,.03],[.013,0],[0,-.03],[-.013,0]],.01),q.glow,{at:[s*.33,.29,.09],rot:[0,s*1.5,0]})]),glow(gem(.034,1.7),q.glow,{at:[0,.40,.440]}),mesh(tube([[sd*.03,.60,-.30,.10],[sd*.05,.50,-.44,.07],[sd*.09,.33,-.50,.045],[sd*.13,.16,-.48,.004]],5),main,{jit:.14}));
  if(r===4)H.push(metal(plate([[-.075,.05],[-.045,-.015],[0,-.055],[.045,-.015],[.075,.05],[.03,.045],[0,.13],[-.03,.045]],.03,{bevel:.008}),trim,{at:[0,.40,.435],rot:[-.32,0,0]}),glow(gem(.026,1.5),q.glow,{at:[0,.405,.460]}),...both(s=>[metal(tube([0,1,2,3,4].map(i=>S[i][s<0?3:7]).map(p=>[p[0],p[1]+.006,p[2],.015]),4),trim)]));
  if(r>=3)T.push(...both(s=>[0,1].map(i=>metal(wrap([{y:.63,rx:.575,rz:.51,a0:s*(.95+i*.55),a1:s*(1.4+i*.55),dy:-.05},{y:.77,rx:.525,rz:.47,a0:s*(.92+i*.55),a1:s*(1.43+i*.55)}],{n:2,t:.02}),r===3?q.metal:r===4?trim:q.main2,{jit:.12,seed:i}))));
  if(r===5){H.push(...both(s=>[horn(s,'#54424a',{r:.055,l:.95,at:[.235,.50,-.02]})]));const f=live(glow(flames([[0,0,0,.24,.055],[.0,-.05,-.12,.20,.048],[0,-.02,.11,.17,.04]]),q.glow,{at:[0,.72,-.06]}));H.push(f);L.push([f,'flame']);}
  return {head:H,torso:T,hide:['hair'],live:L};}
function helm({r,q,R,sd,accent}){const closed=r===5,H=[],L=[],main=[C.leather,'#83888e','#93a7b8','#5d4d7c',C.ivory,'#2b2630'][r],pl=r===0?mesh:metal,trim=[C.iron,C.leather,C.brass,'#a9a2bd',C.gold,'#7c3420'][r],dk=[C.leatherDark,'#5b6066','#5f7488','#352a50','#cbb98f','#3a2f36'][r];
  /* skull and rim */
  const tp=r===1?.36:r===4?.33:.31;H.push(pl(loft([{y:.315,rx:.292,rz:.300,z:-.01},{y:.44,rx:.288,rz:.298,z:-.014},{y:.315+tp*.72,rx:.215,rz:.23,z:-.02},{y:.315+tp,rx:.06,rz:.075,z:-.025}],{n:8,rot:F}),main,{jit:.10,grad:.25}),
    (r===0?metal:pl)(hoop(.30,.07,.306,.314,{z:-.01,t:.04}),r===0?C.iron:r===1?dk:trim,{jit:.12}));
  /* neck guard */
  H.push(pl(wrap([{y:.19,rx:.305,rz:.325,a0:1.75,a1:2*PI-1.75},{y:.235,rx:.285,rz:.30,a0:1.62,a1:2*PI-1.62},{y:.32,rx:.290,rz:.30,a0:1.55,a1:2*PI-1.55}],{n:4,t:.025}),r===0?dk:main,{jit:.12,seed:3}));
  if(!closed)/* cheeks */H.push(...both(s=>[pl(wrap([{y:[.18,.16,.13,.125,.12][r],rx:.268,rz:.268,a0:s*(r>1?.72:1.0),a1:s*1.25},{y:.22,rx:.286,rz:.292,a0:s*(r>1?.74:.95),a1:s*1.6},{y:.32,rx:.292,rz:.302,a0:s*(r>1?.92:1.0),a1:s*1.62}],{n:2,t:.025}),r===0?dk:main,{seed:4+s,jit:.12}),stud(s*.294,.27,.02,trim,.024)]));
  if(r<2||r===4)/* nose guard */H.push(metal(plate([[-.05,.09],[.05,.09],[.032,-.01],[.036,-.06],[0,-.095],[-.036,-.06],[-.032,-.01]],.03,{bevel:.009}),r===0?C.iron:r===1?main:trim,{at:[0,.295,.302],rot:[.02,0,0]}));
  if(r===0)H.push(...both(s=>[mesh(tube([[s*.262,.19,.08,.012],[s*.21,.08,.16,.012],[s*.12,.02,.215,.012]],4),C.strap)]),metal(wrap([{y:0,rx:.302,rz:.31,a0:-.12,a1:.12},{y:.20,rx:.275,rz:.285,a0:-.12,a1:.12}],{n:1}),C.iron,{at:[0,.35,-.01]}),...[1,2,3,5,6,7].map(i=>stud(Math.sin(i*PI/4)*.292,.336,Math.cos(i*PI/4)*.298-.01,C.bone,.020)),mesh(plate([[-.05,-.05],[.06,-.04],[.045,.06],[-.055,.045]],.02),C.linen,{at:[sd*.182,.50,.182],rot:[-.32,sd*.785,.1]}),...[-1,1].map(k=>mesh(box(.012,.04,.026),C.strap,{at:[sd*(.182+k*.038),.50,.186-k*.038],rot:[-.32,sd*.785,.4]})),metal(gem(.045,1.2),C.iron,{at:[0,.63,-.025]}));
  if(r===1)/* ribs, spike, and a rim round each eye */H.push(...[0,1,2,3].map(i=>metal(tube([[0,.35,.292,.020],[0,.45,.285,.020],[0,.575,.205,.020],[0,.67,.05,.016]],4),dk,{rot:[0,i*PI/2+PI/4,0],at:[0,0,-.018]})),metal(loft([{y:0,rx:.05,rz:.05},{y:.05,rx:.035,rz:.035},{y:.14,rx:.004,rz:.004}],{n:5}),C.iron,{at:[0,.655,-.025]}),mesh(cloth(.10,.30,{nx:2,ny:4,torn:.35,bow:0,wave:.08}),accent,{at:[0,.74,-.04],rot:[-1.0,PI,0]}),...[1,2,3,5,6,7].map(i=>stud(Math.sin(i*PI/4)*.292,.336,Math.cos(i*PI/4)*.298-.01,C.bone,.018)),
    ...both(s=>[metal(tube([[s*.018,.235,.300,.015],[s*.060,.208,.290,.016],[s*.130,.208,.262,.016],[s*.190,.245,.215,.016],[s*.215,.32,.205,.014]],4),main)]));
  if(r===2||r===3)/* visor with a dark slit; the mouth stays free */H.push(metal(wrap([{y:.190,rx:.278,rz:.278,a0:-.95,a1:.95,ridge:.045,dy:.025},{y:.238,rx:.296,rz:.300,a0:-1.3,a1:1.3,ridge:.06}],{n:6,t:.025}),r===3?main:dk,{jit:.12,seed:6}),metal(wrap([{y:.300,rx:.300,rz:.304,a0:-1.35,a1:1.35,ridge:.05,dy:r===3?-.012:0},{y:.36,rx:.314,rz:.320,a0:-1.35,a1:1.35,ridge:.035}],{n:6,t:.03}),trim,{jit:.12,seed:8}));
  if(r===4)/* stern brow */H.push(...both(s=>[metal(plate([[0,0],[s*.15,.055],[s*.24,.05],[s*.21,.10],[s*.02,.075]],.03,{bevel:.008}),trim,{at:[s*.02,.285,.300],rot:[0,s*.42,0]})]));
  /* brush crest: a row of bristle tufts over the skull */
  const crest=(c,h,w=.034)=>Array.from({length:10},(_,i)=>{const a=.42+i*.262,k=h*(.72+.5*Math.sin(i/9*PI*.9+.35));return mesh(loft([{y:-.03,rx:w,rz:.050},{y:k*.62,rx:w*1.25,rz:.062,z:-.01},{y:k,rx:w*.25,rz:.014,z:-.045}],{n:4,rot:PI/4,jag:.06,seed:i}),c,{at:[0,.36+Math.sin(a)*.275,Math.cos(a)*.27-.018],rot:[PI/2-a-.12,0,0],jit:.16,grad:-.2,seed:i});});
  if(r===2)H.push(...crest('#3d6d9c',.15),metal(tube([[0,.40,.30,.022],[0,.53,.250,.030],[0,.635,.08,.034],[0,.64,-.10,.034],[0,.52,-.28,.024]],4),trim),metal(gem(.032,1.5),'#5f9fd0',{at:[0,.385,.345]}));
  if(r===3)H.push(...both(s=>[horn(s,'#cfc3a4',{r:.06,l:1.05,at:[.265,.43,.0]}),metal(hoop(0,.04,.078,.078,{n:6,t:.03}),trim,{at:[s*.285,.432,.0],rot:[0,0,-s*1.4]})]),metal(tube([[0,.37,.335,.022],[0,.53,.26,.032],[0,.65,.08,.036],[0,.66,-.10,.034],[0,.52,-.29,.022]],4),trim),glow(gem(.034,1.7),q.glow,{at:[0,.40,.358]}),...[0,1].map(i=>mesh(feather(.50-i*.12,.075,{bend:.55,n:5,seed:5+i}),i?'#8a6cc0':q.cloth,{at:[0,.60-i*.05,-.14-i*.04],rot:[-1.15-i*.3,0,sd*(i?.25:-.1)],jit:.15})));
  if(r===4)H.push(...crest('#b5452f',.21,.038),metal(tube([[0,.40,.30,.024],[0,.545,.255,.032],[0,.655,.08,.036],[0,.66,-.10,.036],[0,.54,-.285,.026]],4),trim),glow(gem(.036,1.6),q.glow,{at:[0,.385,.335]}),
    ...both(s=>[wing(s,[C.ivory,'#d9b75c'],{n:4,l:.46,w:.07,at:[.30,.40,.0]}),metal(loft([{y:-.02,rx:.075,rz:.075},{y:.025,rx:.05,rz:.05}],{n:6}),trim,{at:[s*.30,.36,.01],rot:[0,0,-s*PI/2]})]));
  if(r===5){/* fully closed: two plates with a burning slit between them */
    H.push(mesh(loft([{y:-.16,rx:.125,rz:.125,z:-.03},{y:.14,rx:.15,rz:.15,z:-.01}],{n:7}),'#1d181f',{grad:.4}),mesh(loft([{y:.10,rx:.19,rz:.20},{y:.34,rx:.245,rz:.245}],{n:8,rot:F}),DARK,{jit:.04}),
      metal(wrap([{y:.092,rx:.205,rz:.222,a0:-1.1,a1:1.1,ridge:.03},{y:.14,rx:.265,rz:.272,a0:-1.45,a1:1.45,ridge:.055},{y:.205,rx:.288,rz:.292,a0:-1.62,a1:1.62,ridge:.07,dy:.035}],{n:6,t:.025}),dk,{jit:.12,seed:6}),
      metal(wrap([{y:.275,rx:.296,rz:.300,a0:-1.6,a1:1.6,ridge:.045,dy:.008},{y:.36,rx:.312,rz:.318,a0:-1.6,a1:1.6,ridge:.035}],{n:6,t:.03}),trim,{jit:.12,seed:8}),
      ...both(s=>[...[0,1,2].map(i=>glow(box(.012,.052-i*.008,.02),'#c4481c',{at:[s*(.055+i*.038),.138+i*.006,.306-i*.017],rot:[-.3,s*.35,-s*.15]}))]));
    H.push(...both(s=>[mesh(tube([[0,0,0,.07],[.11,-.01,-.01,.07],[.22,.07,.0,.058],[.27,.20,.04,.044],[.24,.33,.10,.028],[.17,.42,.17,.004]].map(p=>[s*p[0],p[1],p[2],p[3]]),6),'#5a474f',{at:[s*.25,.41,-.02],jit:.14,grad:-.35}),glow(tube([[s*.105,0,-.01,.073],[s*.125,.002,-.01,.073]],6),q.glow,{at:[s*.25,.41,-.02]})]),...[0,1,2].map(i=>metal(loft([{y:-.02,rx:.03,rz:.06},{y:.16-i*.02,rx:.003,rz:.004,z:-.05}],{n:4}),dk,{at:[0,.50+[.03,.12,.10][i],[.24,.10,-.12][i]],rot:[[.5,.05,-.5][i],0,0]})),glow(gem(.03,1.7),q.glow,{at:[0,.385,.355]}));
    const f=live(glow(flames([[0,-.02,.13,.20,.05],[0,.03,.02,.32,.068],[0,.02,-.10,.27,.06],[0,-.06,-.21,.20,.05]]),q.glow,{at:[0,.60,-.02]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r,closed?{x:.092,y:.246,z:.302,s:1.55,turn:.12}:r===2||r===3?{x:.076,z:.250}:{});L.push([e,'eyes']);return {head:closed?[e,H]:[...coif(r),e,low(.036,H)],hide:closed?['hair','face']:['hair'],live:L};}
function visor({r,q,R,sd,accent,name}){const H=[],L=[],gog=/goggle/i.test(name),blind=/blinder/i.test(name),strap=[C.leather,C.leatherDark,C.leather,'#3a2f55','#8c3b2a','#1a161d'][r],pl=r===0?mesh:metal,main=[C.leatherDark,'#7d8288','#93a7b8','#54466f',C.ivory,'#2b2630'][r],trim=[C.brass,C.leather,C.brass,'#a9a2bd',C.gold,'#7c3420'][r],lens=['#3b5a3a','#a8763a','#3f7fa6','#b06cff','#ffd35a',C.ember][r];
  H.push(mesh(hoop(.235,.085,.280,.282,{t:.025,z:-.012}),strap,{jit:.12}),metal(plate([[-.03,-.05],[.03,-.05],[.03,.05],[-.03,.05]],.02,{bevel:.006}),trim,{at:[sd*.19,.278,-.205],rot:[0,sd*2.4,0]}));
  if(gog||r===2){H.push(...both(s=>[metal(loft([{y:-.05,rx:.098,rz:.092},{y:.03,rx:.105,rz:.098},{y:.055,rx:.085,rz:.08}],{n:8,rot:F}),r===2||r>2?trim:C.brass,{at:[s*.105,.25,.262],rot:[PI/2,0,s*-.2]}),(r>=3?glow:metal)(loft([{y:0,rx:.074,rz:.069},{y:.02,rx:.04,rz:.04}],{n:8,rot:F}),dim(lens,.5),{at:[s*.115,.25,.314],rot:[PI/2,0,s*-.2],jit:.2}),stud(s*.22,.265,.205,trim,.024)]),metal(box(.07,.035,.04),trim,{at:[0,.255,.285]}));
    if(r>=2)H.push(pl(wrap([{y:.315,rx:.29,rz:.33,a0:-1.1,a1:1.1},{y:.375,rx:.285,rz:.305,a0:-.95,a1:.95,dy:.04}],{n:4,t:.025}),main,{jit:.1}));}
  else{/* one wide plate over the eyes with a slit */
    const lo=wrap([{y:.155,rx:.262,rz:.268,a0:-.95,a1:.95,ridge:.05,dy:.03},{y:.215,rx:.288,rz:.292,a0:-1.35,a1:1.35,ridge:.055}],{n:6,t:.025}),up=wrap([{y:.265,rx:.29,rz:.294,a0:-1.35,a1:1.35,ridge:.055},{y:.355,rx:.290,rz:.305,a0:-1.15,a1:1.15,ridge:.055,dy:r>=2?.06:.02}],{n:6,t:.025});
    H.push(pl(lo,main,{jit:.12,seed:2}),pl(up,main,{jit:.12,seed:4}),(r>=3?glow:mesh)(wrap([{y:.205,rx:.272,rz:.276,a0:-1.3,a1:1.3,ridge:.045},{y:.275,rx:.274,rz:.278,a0:-1.3,a1:1.3,ridge:.045}],{n:6,t:.01}),r<3?DARK:dim(lens,.2)),...both(s=>[stud(s*.262,.31,.125,trim,.024),stud(s*.255,.19,.125,trim,.02)]));
    if(r===0)H.push(mesh(tube([[-.13,.345,.292,.008],[-.05,.352,.325,.008],[.05,.352,.325,.008],[.13,.345,.292,.008]],3),C.linen));
    if(r>=1)H.push((r===1?mesh:metal)(tube([-1.15,-.6,0,.6,1.15].map(a=>[Math.sin(a)*.292,.355+(1-Math.abs(a)/1.15)*(r>=2?.06:.02),Math.cos(a)*.308+(a===0?.055:0),.016]),4),trim));}
  if(blind||r===1||r>=4)H.push(...both(s=>[pl(wrap([{y:.14,rx:.292,rz:.30,a0:s*1.2,a1:s*1.75},{y:.26,rx:.312,rz:.31,a0:s*1.05,a1:s*2.0},{y:.37,rx:.305,rz:.30,a0:s*1.2,a1:s*1.85}],{n:2,t:.03}),r===1?C.leather:trim,{seed:s+4,jit:.12})]));
  if(r===3)H.push(...both(s=>[metal(plate([[-.05,-.03],[.06,-.05],[.05,.02],[-.02,.20]],.026,{bevel:.008}),trim,{at:[s*.292,.31,.0],rot:[0,-s*PI/2+(s<0?PI:0),0]}),glow(gem(.028,1.6),q.glow,{at:[s*.305,.29,.02]})]),glow(gem(.03,1.7),q.glow,{at:[0,.40,.352]}));
  if(r===4)H.push(...both(s=>[wing(s,[C.ivory,'#d9b75c'],{n:3,l:.36,w:.055,at:[.312,.32,-.02]})]),glow(gem(.034,1.6),'#e2553a',{at:[0,.40,.352]}));
  if(r===5){H.push(...both(s=>[horn(s,'#5a474f',{r:.045,l:.85,at:[.27,.34,.06]})]));const f=live(glow(flames([[-.14,0,-.05,.15,.034],[-.07,.03,.0,.17,.036],[0,.06,.03,.22,.042],[.07,.03,.0,.17,.036],[.14,0,-.05,.15,.034]]),q.glow,{at:[0,.36,.30]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r,gog||r===2?{x:.118,y:.216,z:.366,s:1.3}:{x:.082,y:.206,z:.316,s:1.3});L.push([e,'eyes']);return {head:[...coif(r,undefined,'visor'),e,over(...H.flat(3).filter(Boolean))],hide:['hair'],live:L};}
function band({r,q,R,sd,accent,name}){const H=[],L=[],cl=/circlet/i.test(name)||r>=2&&!/sweat|headband/i.test(name),y=.325,main=[accent,C.moss,q.main,q.cloth,q.under,'#4a1d1a'][r],trim=[C.linen,C.iron,C.steel,'#a9a2bd',C.gold,'#4a3f48'][r];
  if(!cl){H.push(mesh(hoop(y,.10,.272,.278,{t:.03,z:-.012,jag:.02,seed:2}),main,{jit:.15}),mesh(hoop(y+.036,.026,.279,.285,{t:.03,z:-.012}),r?C.leather:C.linen,{jit:.1}));
    /* knot and tails behind */
    H.push(mesh(gem(.06,.9),main,{at:[sd*.05,y+.05,-.30]}),mesh(cloth(.10,.40,{nx:2,ny:4,torn:.35,bow:0,wave:.09,seed:3}),main,{at:[sd*.08,y+.05,-.30],rot:[-.6,PI-sd*.35,sd*.25],jit:.15}),mesh(cloth(.085,.30,{nx:2,ny:4,torn:.35,bow:0,wave:.09,seed:8}),main,{at:[sd*.02,y+.04,-.30],rot:[-.4,PI+sd*.25,-sd*.2],jit:.15}));
    if(r>=1)H.push(metal(wrap([{y:y-.012,rx:.29,rz:.296,a0:-.62,a1:.62},{y:y+.105,rx:.29,rz:.296,a0:-.55,a1:.55,dy:.02}],{n:4,t:.022,ridge:.01}),r===1?C.iron:trim),...both(s=>[stud(s*.135,y+.05,.262,C.brass,.018)]));
    if(r>=2)H.push((q.glow?glow:metal)(gem(.036,1.4),q.glow||'#5f9fd0',{at:[0,y+.055,.305]}));}
  else{const rail=r===5?'#3a2f36':trim;H.push(metal(hoop(y+.02,.045,.272,.278,{t:.025,z:-.012}),rail,{jit:.12}));
    if(r<2)H.push(metal(plate([[0,-.045],[.05,.02],[0,.09],[-.05,.02]],.03,{bevel:.01}),trim,{at:[0,y+.04,.28]}));
    if(r>=2)H.push(metal(plate([[0,-.085],[.05,-.02],[.13,.03],[.055,.055],[0,.14],[-.055,.055],[-.13,.03],[-.05,-.02]],.03,{bevel:.01}),r===2?C.brass:rail,{at:[0,y+.045,.285]}),(q.glow?glow:metal)(gem(.04,1.6),q.glow||'#4f9bd8',{at:[0,y+.055,.305]}));
    if(r===2)H.push(...both(s=>[metal(tube([[s*.11,y+.06,.275,.014],[s*.21,y+.10,.19,.014],[s*.275,y+.045,.06,.012]],4),C.brass),metal(gem(.022,1.6),'#4f9bd8',{at:[s*.262,y+.045,.10]})]));
    if(r===3){H.push(...both(s=>[0,1,2].map(i=>metal(plate([[-.028,0],[.028,0],[0,.15-i*.03]],.022,{bevel:.006}),trim,{at:[s*(.125+i*.062),y+.055,.245-i*.082],rot:[-.18,s*(.45+i*.4),0]}))),...both(s=>[metal(tube([[s*.27,y+.03,.02,.010],[s*.272,y-.10,.03,.010]],4),trim),glow(gem(.026,1.9),q.glow,{at:[s*.274,y-.145,.03]})]));const g=live(glow(gem(.05,1.6),q.glow,{at:[0,y+.31,.25]}));H.push(g);L.push([g,'hover']);}
    if(r===4)/* golden laurel */H.push(...both(s=>Array.from({length:6},(_,i)=>{const a=s*(.42+i*.38);return [0,1].map(k=>metal(plate([[0,0],[.034,.06],[.012,.15],[0,.165],[-.022,.09]],.018),k?'#c98f33':C.gold,{at:[Math.sin(a)*.285,y+(k?.035:.055),Math.cos(a)*.292-.012],rot:[k?.15:-.25,a,-s*(k?1.75:.95)],seed:i+k}));}).flat()));
    if(r===5){H.push(...Array.from({length:9},(_,i)=>{const a=(i+.5)/9*PI*2;if(Math.abs(Math.sin(a/2))<.3)return null;return mesh(loft([{y:0,rx:.032,rz:.028},{y:.17+(i%2)*.06,rx:.003,rz:.003,z:.05}],{n:4}),i%2?'#5a474f':'#40333a',{at:[Math.sin(a)*.275,y+.045,Math.cos(a)*.282-.012],rot:[.18,a,(i%2?.25:-.2)]});}),glow(hoop(y+.034,.016,.277,.283,{t:.025,z:-.012}),q.glow));const f=live(glow(flames([[0,0,0,.26,.05],[-.075,-.02,-.02,.17,.036],[.075,-.02,-.02,.17,.036]]),q.glow,{at:[0,y+.14,.27]}));H.push(f);L.push([f,'flame']);}}
  const e=eyes(r);L.push([e,'eyes']);return {head:[...coif(r,r===0?'#5b6175':undefined,true),e,over(...H.flat(3).filter(Boolean))],hide:['hair'],live:L};}
function crown({r,q,R,sd,accent}){const H=[],L=[],y=.355,rx=.282,rz=.288,zc=-.018,main=['#7a5232','#7d8288',C.steel,'#7d6aa6',C.gold,'#2f2832'][r],trim=[C.strap,C.leather,C.brass,'#c9bfe0','#f0cf7a','#7c3420'][r];
  const on=(a,yy,k=1)=>[Math.sin(a)*rx*k,yy,Math.cos(a)*rz*k+zc];
  if(r===0){/* twisted twigs with leaves and one bone tooth */
    H.push(...[0,1].map(k=>mesh(tube(Array.from({length:11},(_,i)=>{const a=i/10*PI*2;return [...on(a,y+.03+Math.sin(a*3+k*PI)*.024),.024];}),4),k?'#5f3f27':main,{jit:.2,seed:k})),...Array.from({length:7},(_,i)=>{const a=(i+.0)/7*PI*2;return mesh(loft([{y:0,rx:.026,rz:.024},{y:.11,rx:.018,rz:.018,x:(i%2?.02:-.02)},{y:.20+(i%3)*.035,rx:.003,rz:.003}],{n:4}),i%2?'#5f3f27':main,{at:on(a,y+.04),rot:[.18,a,(i%2?.14:-.12)],seed:i});}),...[.5,1.9,-1.1,-2.3,2.9].map((a,i)=>mesh(plate([[0,0],[.035,.05],[0,.13],[-.035,.05]],.012),i%2?C.olive:'#7f8a4a',{at:on(a,y+.05,1.04),rot:[.35,a,i%2?.9:-.9],seed:i})),mesh(gem(.035,1.7),C.bone,{at:[0,y+.03,.30]}));
    const e=eyes(r);L.push([e,'eyes']);return {head:[...coif(r,undefined,'crown'),e,over(...H.flat(3).filter(Boolean))],hide:['hair'],live:L};}
  const spike=(at,rot,...k)=>{const g=group(...k);g.rotation.order='YXZ';return place(g,at,rot);};
  /* metal: base hoop with rims, pointed plates standing round it */
  const n=[0,6,8,8,8,9][r],tall=[0,.15,.17,.24,.21,.25][r];
  H.push(metal(hoop(y,.085,rx,rz,{t:.03,z:zc}),main,{jit:.12}),(r===5?glow:metal)(hoop(y-.008,.02,rx+.012,rz+.012,{t:.04,z:zc}),r===5?q.glow:trim),r>1&&metal(hoop(y+.072,.022,rx+.010,rz+.010,{t:.04,z:zc}),trim));
  H.push(...Array.from({length:n},(_,i)=>{const a=i/n*PI*2,big=i%2===0,front=i===0,h=tall*(front?1.35:big?1:.62),w=[0,.075,.075,.055,.085,.065][r],at=on(a,y+.075),rot=[.16,a,0];
    if(r===3)return spike(at,rot,metal(plate([[-w,0],[w,0],[0,h*.55]],.028,{bevel:.007}),main,{seed:i}),glow(gem(.03+(big?.012:0),2.1),i%2?'#8a4fd6':q.glow,{at:[0,h*.62,0]}));
    if(r===5)return [mesh(loft([{y:-.02,rx:w,rz:.034},{y:h*.55,rx:w*.6,rz:.028,z:.02},{y:h*1.15,rx:.003,rz:.003,z:.035+(big?.03:0),x:(i%2?.03:-.02)}],{n:4,rot:PI/4}),i%2?'#46383f':main,{at,rot,seed:i,jit:.16})];
    const pt=r===4&&big?[[-w,0],[w,0],[w*.55,h*.42],[w*1.0,h*.62],[w*.42,h*.70],[0,h],[-w*.42,h*.70],[-w*1.0,h*.62],[-w*.55,h*.42]]:[[-w,0],[w,0],[w*.45,h*.45],[0,h],[-w*.45,h*.45]];
    return spike(at,rot,metal(plate(pt,.028,{bevel:.008}),main,{seed:i}),(r>1||front)&&metal(gem(.021,1),trim,{at:[0,h,0]}));}).flat());
  if(r===1)H.push(...[1,2,3,4,5].map(i=>stud(...on(i/6*PI*2,y+.04,1.02),C.bone,.02)),metal(gem(.036,1.3),accent,{at:[0,y+.045,.285]}));
  if(r===2)H.push(...[0,1,2,-1,-2].map(i=>metal(gem(i?.026:.042,1.35),i%2?'#c25a4a':'#4f9bd8',{at:on(i*PI/4,y+.045,1.02)})));
  if(r===3)H.push(glow(gem(.045,1.5),q.glow,{at:on(0,y+.045,1.03)}),...both(s=>[metal(tube([[s*.285,y+.03,.0,.010],[s*.295,y-.10,.02,.010]],4),trim),glow(gem(.026,2),q.glow,{at:[s*.296,y-.145,.02]})]));
  if(r===4){/* gems, red velvet inside, arches with a sun on top */
    H.push(...[0,1,2,-1,-2,3,-3].map(i=>(i?metal:glow)(gem(i?.028:.045,1.35),i?(i%2?'#b5352c':'#3f8f6a'):'#ffd35a',{at:on(i*PI/4,y+.042,1.02)})),mesh(loft([{y:y+.06,rx:.25,rz:.255,z:zc},{y:y+.21,rx:.262,rz:.268,z:zc},{y:y+.30,rx:.16,rz:.17,z:zc},{y:y+.32,rx:.03,rz:.03,z:zc}],{n:8,rot:F,jag:.05,seed:3}),'#a03527',{jit:.15}),...[0,1].map(k=>metal(tube([[0,y+.09,.275,.018],[0,y+.25,.265,.018],[0,y+.35,.15,.02],[0,y+.36,0,.02],[0,y+.35,-.15,.02],[0,y+.25,-.265,.018],[0,y+.09,-.275,.018]],4),main,{at:[0,0,zc],rot:[0,k*PI/2,0]})),metal(gem(.05,1),main,{at:[0,y+.39,zc]}),glow(plate(Array.from({length:12},(_,i)=>{const a=i/12*PI*2,e=i%2?.035:.075;return [Math.sin(a)*e,Math.cos(a)*e];}),.02,{bevel:.005}),q.glow,{at:[0,y+.49,zc]}));}
  if(r===5){H.push(glow(gem(.05,1.6),q.glow,{at:on(0,y+.05,1.03)}),...[1,2,-1,-2].map(i=>glow(plate([[0,.045],[.014,0],[0,-.045],[-.014,0]],.01),q.glow,{at:on(i*PI/4.5,y+.12,1.10),rot:[.1,i*PI/4.5,i*.2]})));
    const f=live(glow(flames([[.0,.03,.06,.30,.065],[.13,0,.0,.24,.055],[-.13,0,.0,.24,.055],[.07,.02,-.13,.28,.06],[-.08,.02,-.13,.26,.058]]),q.glow,{at:[0,y+.10,zc]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r);L.push([e,'eyes']);return {head:[...coif(r,undefined,'crown'),e,over(...H.flat(3).filter(Boolean))],hide:['hair'],live:L};}
function beanie({r,q,R,sd,accent}){const H=[],L=[],main=['#7a6a4a','#6b7a4c','#4c79a8',q.cloth,'#a8412f','#2f2832'][r],cuff=['#94815a',C.linen,'#dfe0d6','#3f2f63',C.ivory,'#5c1f1a'][r],tip=r===3||r===5;
  /* ribbed knit: alternate in and out points */
  const rib=(rows,c,o)=>mesh(loft(rows.map(p=>({y:p.y,pts:Array.from({length:20},(_,i)=>{const a=i/20*PI*2,k=i%2?1:.945;return [Math.sin(a)*p.rx*k,Math.cos(a)*p.rz*k];}),x:p.x||0,z:p.z||0}))),c,o);
  const body=tip?[{y:.36,rx:.272,rz:.282,z:-.01},{y:.50,rx:.265,rz:.272,z:-.02},{y:.62,rx:.19,rz:.20,z:-.05},{y:.70,rx:.12,rz:.13,z:-.12,x:sd*.03}]:[{y:.36,rx:.275,rz:.285,z:-.01},{y:.49,rx:.268,rz:.278,z:-.018},{y:.60,rx:.195,rz:.21,z:-.03},{y:.66,rx:.075,rz:.085,z:-.04}];
  H.push(rib(body,main,{jit:.13,grad:.3}),mesh(loft([{y:.305,rx:.285,rz:.295,z:-.01},{y:.33,rx:.312,rz:.322,z:-.01},{y:.405,rx:.316,rz:.326,z:-.01},{y:.43,rx:.28,rz:.29,z:-.012}],{n:16,cap:false}),cuff,{jit:.22,grad:.2}));
  const pom=(x,y,z,s,c)=>{const g=new THREE.IcosahedronGeometry(s,1),p=g.attributes.position,m={},k=rng(5);for(let i=0;i<p.count;i++){const id=[p.getX(i),p.getY(i),p.getZ(i)].map(a=>a.toFixed(3)).join(),f=m[id]||(m[id]=.78+k()*.42);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f);}return mesh(g,c,{at:[x,y,z],jit:.2});};
  if(r===0)H.push(mesh(plate([[-.07,-.055],[.055,-.065],[.07,.05],[-.06,.06]],.02),C.leather,{at:[sd*.14,.505,.225],rot:[-.25,sd*.55,.15]}),...[-1,0,1].map(k=>mesh(box(.012,.04,.02),C.linen,{at:[sd*.14+k*.045,.565-k*sd*.004,.215-k*sd*.028],rot:[-.3,sd*.55,.2]})),mesh(tube([[0,.65,-.04,.02],[.02*sd,.70,-.05,.016],[.05*sd,.72,-.06,.004]],4),main));
  if(r===1||r===2)H.push(pom(0,.735,-.045,r===1?.095:.115,r===1?accent:C.linen));
  /* knitted zigzag */
  const zig=(y,k,c,f=mesh)=>f(tube(Array.from({length:17},(_,i)=>{const a=i/16*PI*2;return [Math.sin(a)*.274*k,y+(i%2?.045:0),Math.cos(a)*.284*k-.017,.016];}),3),c);
  if(r===1)H.push(mesh(hoop(.475,.035,.283,.293,{n:10,t:.03,z:-.017}),C.linen));
  if(r===2)H.push(zig(.465,1.015,C.linen));
  if(r>=2&&r!==5)H.push(...both(s=>[mesh(wrap([{y:.115,rx:.262,rz:.262,a0:s*1.45,a1:s*1.75},{y:.21,rx:.285,rz:.285,a0:s*1.2,a1:s*2.0},{y:.33,rx:.30,rz:.30,a0:s*1.1,a1:s*2.1}],{n:2,t:.03}),r===4?cuff:main,{jit:.14,seed:s+3}),mesh(tube([[s*.262,.13,.0,.018],[s*.285,.04,.03,.024],[s*.295,-.02,.06,.016]],4),r===2?C.linen:q.trim),mesh(gem(.03,1.4),r===4?C.gold:accent,{at:[s*.297,-.045,.065]})]));
  if(tip)H.push(mesh(tube([[sd*.02,.67,-.09,.125],[sd*.07,.72,-.20,.085],[sd*.15,.68,-.31,.055],[sd*.20,.58,-.36,.02]],7),main,{jit:.14}));
  if(r===3){const g=live(glow(gem(.06,1.4),q.glow,{at:[sd*.205,.50,-.365]}));H.push(g,zig(.47,1.0,q.glow,glow),metal(plate([[0,-.06],[.055,0],[0,.075],[-.055,0]],.026,{bevel:.008}),q.trim,{at:[0,.372,.318]}),glow(gem(.028,1.3),q.glow,{at:[0,.376,.336]}));L.push([g,'hover']);}
  if(r===4)H.push(zig(.465,1.015,C.gold,metal),pom(0,.76,-.045,.13,C.ivory),metal(hoop(.43,.022,.288,.298,{t:.03,z:-.012}),C.gold),metal(plate(Array.from({length:12},(_,i)=>{const a=i/12*PI*2,e=i%2?.04:.08;return [Math.sin(a)*e,Math.cos(a)*e];}),.026,{bevel:.007}),C.gold,{at:[0,.37,.322]}),glow(gem(.026,1),q.glow,{at:[0,.37,.34]}));
  if(r===5){H.push(zig(.465,1.0,q.glow,glow),...both(s=>[horn(s,'#5a474f',{r:.048,l:.85,at:[.235,.47,.02]})]));const f=live(glow(flames([[0,0,0,.24,.058],[.03,.0,.06,.17,.042]]),q.glow,{at:[sd*.205,.555,-.365]}));H.push(f);L.push([f,'flame']);}
  const e=eyes(r);L.push([e,'eyes']);return {head:[...coif(r),e,low(.046,H)],hide:['hair'],live:L};}
const MAKE={cap,hat,hood,helm,visor,band,crown,beanie};
/* worn when no helm is equipped: plain slate hood and torn mantle */
export function starterHood(colors,eq,female){return build({female,kind:'hood',r:0,name:'starter',seed:7,colors:colors||{},eq:eq||{},start:true});}
export function build(o){HER=!!o.female;const r=Math.max(0,Math.min(5,o.r|0)),q=RARITY[r],R=rng((o.seed||1)^0x51ab),sd=R()<.5?-1:1,p=(MAKE[o.kind]||helm)({r,q,R,sd,accent:(o.colors||{}).accent||C.orange,name:o.name||'',eq:o.eq||{},start:o.start}),add={head:p.head.flat(3).filter(Boolean)};
  /* a chest piece of the same rarity or better shows its own shoulders: then the hood comes without its shoulder cape */
  if(p.torso&&!((o.eq||{}).chest&&((o.eq.chest.r|0)>=r)))add.torso=p.torso.flat(3).filter(Boolean);return {add,hide:p.hide,tick:ticker(p.live||[])};}
