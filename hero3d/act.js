/* FIGHTING: what the hero does with his body in the arena (app-fight.js, battle.js). It lies on top of idle() and lets go of it again by itself.
   A move is a list of moments [p, {..}], p = 0..1 of its length. Anything a moment leaves out keeps the value it had.
   F = where the weapon fist is, D = which way the weapon points, G = the other fist (all seen from his feet: x+ = his left, y up, z = straight ahead),
   K, E = where the elbow of the weapon arm and of the other arm points. The free arm (off) travels with its fist, in front of the body.
   T, N, H = torso, head, hips turned (x,y,z), y = hips lower, L/R = [thigh, knee] of a leg, run = running legs, yaw = how far he turns, w = how much of all this counts */
import {THREE,mesh} from './kit.js';
const V=(...a)=>new THREE.Vector3(...a),Q=()=>new THREE.Quaternion(),UP=V(0,1,0);
const REST={K:null,F:null,D:null,G:null,X:null,E:null,T:[0,0,0],N:[0,0,0],H:[0,0,0],y:0,L:[0,0],R:[0,0],run:0,yaw:0,w:0};
/* every blow lands at HIT; battle.js counts on that */
export const HIT=.42;
export const MOVES={
  slash:{trail:[.24,.60],k:[[0,{w:0}],[.24,{w:1,F:[-.72,2.78,-.22],D:[-.35,.70,-.62],G:[.30,2.10,.62],E:[.80,-.55,.10],T:[-.08,-.60,.06],N:[0,.35,0],y:-.06,L:[-.45,.40],R:[.30,.30],yaw:.25}],[HIT,{F:[.18,2.02,.80],D:[.42,-.06,.90],G:[.52,1.84,.36],E:[.80,-.35,-.50],T:[.24,.50,-.06],N:[-.1,-.35,0],y:-.20,L:[-.85,.95],R:[.55,.20],yaw:.35}],[.58,{F:[.50,1.42,.42],D:[.82,-.55,-.05],G:[.56,1.74,.14],E:[.62,-.20,-.80],T:[.30,.78,-.08]}],[.74,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  back:{trail:[.22,.60],k:[[0,{w:0}],[.22,{w:1,F:[.48,1.55,.42],D:[.80,-.45,-.30],G:[.32,2.00,.58],E:[.75,-.60,.10],T:[.22,.72,0],N:[0,-.3,0],y:-.16,L:[-.60,.80],R:[.40,.25],yaw:.25}],[HIT,{F:[-.35,2.25,.78],D:[-.25,.25,.93],G:[.52,1.80,.36],E:[.80,-.35,-.50],T:[.05,-.15,.05],N:[0,.1,0],y:-.12}],[.58,{F:[-.86,2.60,.05],D:[-.75,.60,-.25],G:[.56,1.74,.14],E:[.62,-.20,-.80],T:[-.10,-.62,.10],N:[0,.4,0]}],[.72,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  smash:{trail:[.28,.50],k:[[0,{w:0}],[.28,{w:1,F:[-.03,3.06,.16],D:[.04,.50,-.86],K:[-1,-.30,.05],G:[.10,2.95,.24],E:[1,-.30,.05],T:[-.30,-.10,0],N:[.1,0,0],y:.06,L:[-.30,.30],R:[.25,.25],yaw:.20}],/* in front of his face, not through it */[.35,{F:[-.03,2.80,.70],D:[-.02,.82,.57],K:[-1,-.45,0],G:[.08,2.70,.60],E:[1,-.45,0],T:[.05,0,0],y:-.10}],[HIT,{F:[-.05,1.52,.88],D:[.10,-.42,.90],K:[-.70,-.60,-.35],G:[.16,1.55,.74],E:[.85,-.45,-.30],T:[.55,.10,0],N:[-.35,0,0],y:-.34,L:[-1.0,1.20],R:[.45,.70],yaw:.30}],[.66,{F:[-.05,1.44,.84],D:[.10,-.52,.85],y:-.36,w:1}],[1,{w:0,yaw:0,y:0}]]},
  thrust:{trail:[.30,.50],k:[[0,{w:0}],[.28,{w:1,F:[-.66,1.95,-.40],D:[.22,.06,.97],G:[.30,2.05,.55],T:[.02,-.70,0],N:[0,.55,0],y:-.14,L:[-.50,.50],R:[.45,.55],yaw:.25}],[HIT,{F:[.02,2.10,.86],D:[.10,.04,.99],G:[.70,1.8,-.3],T:[.26,.42,0],N:[-.15,-.3,0],y:-.30,L:[-1.05,1.15],R:[.75,.15],yaw:.35}],[.62,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  cast:{trail:null,k:[[0,{w:0}],[.28,{w:1,F:[-.60,2.55,.05],D:[-.10,.98,-.15],G:[.55,2.3,.55],T:[-.14,-.40,0],N:[-.1,.25,0],y:-.04,L:[-.25,.25],R:[.25,.25],yaw:.15}],[HIT,{F:[-.12,2.30,.82],D:[.10,.42,.90],G:[.72,1.75,-.2],T:[.20,.30,0],N:[0,-.2,0],y:-.18,L:[-.75,.80],R:[.45,.20],yaw:.25}],[.66,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  /* the way archers stand: side on, the bow arm straight at the enemy, the string drawn to the chin, the elbow behind the arrow. X = where the string side of the bow looks (at him), E = where the drawing elbow points */
  shoot:{trail:null,k:[[0,{w:0}],[.16,{w:1,F:[.16,2.10,1.10],D:[.10,.98,.10],X:[0,0,-1],G:[.10,2.08,.80],E:[-.7,-.2,-.6],T:[.02,-.95,0],N:[0,.80,0],H:[0,-.25,0],L:[-.30,.12],R:[.30,.12],yaw:.45}],[.24,{F:[.10,2.42,1.24],D:[.04,1,.03],G:[.02,2.47,.90],E:[-.8,.25,-.2]}],[.38,{G:[-.17,2.49,.27],E:[-.8,.42,-.5],T:[-.02,-1.12,0],N:[0,.98,0]}],[HIT,{G:[-.18,2.49,.25]}],[.50,{G:[-.40,2.47,.02],F:[.12,2.36,1.26]}],[.68,{w:1}],[1,{w:0,yaw:0}]]},
  fist:{trail:null,k:[[0,{w:0}],[.26,{w:1,F:[-.58,2.10,-.15],G:[.30,2.25,.50],T:[0,-.60,0],N:[0,.5,0],y:-.10,L:[-.45,.45],R:[.35,.40],yaw:.25}],[HIT,{F:[.05,2.25,.88],G:[.55,2.0,.1],T:[.20,.50,0],N:[0,-.4,0],y:-.22,L:[-.90,1.0],R:[.60,.20],yaw:.35}],[.60,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  /* running in: only the legs and a lean, the arms stay with the weapon */
  dash:{k:[[0,{w:0}],[.15,{w:1,T:[.34,0,0],N:[-.25,0,0],y:-.10,run:1,yaw:.35}],[.85,{w:1}],[1,{w:0,run:0,yaw:.2,y:0}]]},
  block:{k:[[0,{w:0}],[.22,{w:1,F:[-.02,2.18,.62],D:[.80,.58,.12],G:[.42,2.42,.52],T:[.12,-.15,0],N:[.15,.1,0],y:-.22,L:[-.70,.80],R:[.35,.55],yaw:.2}],[.42,{T:[-.06,-.15,0],F:[-.06,2.20,.44],y:-.30}],[.72,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  hurt:{k:[[0,{w:0}],[.14,{w:1,F:[-.92,2.05,.30],D:[-.65,.50,.55],G:[.95,2.20,.25],T:[-.42,.25,.10],N:[-.35,.1,0],y:-.10,L:[-.55,.25],R:[.35,.65],yaw:-.1}],[.40,{F:[-.70,1.55,.45],G:[.50,1.60,.45],T:[.34,.05,0],N:[.25,0,0],y:-.22,L:[-.55,.75],R:[.20,.70]}],[.65,{w:1}],[1,{w:0,yaw:0,y:0}]]},
  dodge:{k:[[0,{w:0}],[.30,{w:1,T:[.10,.10,.45],N:[0,0,-.25],H:[0,0,.12],y:-.32,L:[-.70,.95],R:[-.10,.75]}],[.60,{w:1}],[1,{w:0,y:0}]]},
  /* beaten: to his knees, and there he stays */
  fall:{stay:1,k:[[0,{w:0}],[.18,{w:1,F:[-.90,2.15,.30],D:[-.65,.50,.55],G:[.95,2.30,.20],T:[-.45,.20,.10],N:[-.40,0,0],y:-.06}],[.55,{F:[-.62,1.05,.42],D:[-.30,-.35,.90],G:[.50,1.10,.50],T:[.45,0,0],N:[.45,0,0],y:-.62,L:[-1.25,1.95],R:[-.15,1.75]}],[.75,{T:[.72,.10,.06],N:[.62,0,.1],F:[-.58,.72,.50],G:[.45,.72,.58]}],[1,{w:1}]]},
  win:{stay:1,k:[[0,{w:0}],[.30,{w:.8,y:-.18,L:[-.45,.60],R:[-.30,.60],F:[-.55,1.6,.5],D:[-.3,.6,.7],T:[.2,0,0]}],[.55,{w:1,F:[-.42,3.10,.10],D:[-.06,1,.06],G:[.62,1.72,.12],T:[-.12,-.10,0],N:[-.28,0,0],y:0,L:[-.10,.05],R:[.05,.05]}],[1,{w:1}]]}
};
/* the blow that goes with a weapon */
export const STYLE={sword:'slash',dagger:'slash',axe:'slash',pen:'slash',hammer:'smash',mace:'smash',kettlebell:'smash',spear:'thrust',staff:'cast',wand:'cast',bow:'shoot'};
const mix=(a,b,k)=>a==null||b==null?(k<.5&&a!=null?a:b==null?a:b):typeof a==='number'?a+(b-a)*k:a.map((v,i)=>v+(b[i]-v)*k);
/* every moment filled in once: what it leaves out comes from the one before (or, before the first, from the one after) */
const full={};function keys(n){if(full[n])return full[n];const K=MOVES[n].k,o=[];let c={...REST};K.forEach(([p,q])=>{c={...c,...q};o.push([p,c]);});['F','D','G','X','E','K'].forEach(f=>{const x=o.find(e=>e[1][f]);if(x)o.forEach(e=>{if(!e[1][f])e[1][f]=x[1][f];});});return full[n]=o;}
/* a blow: slow while he winds up, fast at the hit */
export function at(n,p){const K=keys(n);let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a,A]=K[i],[b,B]=K[i+1];let k=Math.max(0,Math.min(1,(p-a)/(b-a||1)));k=MOVES[n].trail&&Math.abs(b-HIT)<.001?k*k*(2.2-1.2*k):1-(1-k)*(1-k);const o={};Object.keys(REST).forEach(f=>{o[f]=mix(A[f],B[f],k);});return o;}
const E=new THREE.Euler(),q0=Q(),q1=Q(),q2=Q(),qp=Q();
const turnBy=(o,r,w)=>{E.set(r[0]*w,r[1]*w,r[2]*w);o.quaternion.multiply(q0.setFromEuler(E));};
/* bends arm s so that its fist gets to goal (in the hero's own space); w = how far on the way there */
function arm(J,s,goal,dir,axis,w,look,el){const A=J['arm'+s],O=J['fore'+s],h=J['hand'+s],R=J.root,chain=[J.hips,J.torso];q1.identity();chain.forEach(o=>q1.multiply(o.quaternion));const tq=q1.clone(),S=A.position.clone();[J.torso,J.hips].forEach(o=>S.applyQuaternion(o.quaternion).add(o.position));
  const a=O.position.length(),b=h.position.length(),g=V(...goal).sub(S),d=Math.max(.12,Math.min(a+b-.01,g.length())),n=g.clone().normalize(),sd=s==='L'?1:-1,pole=el?V(...el):V(sd*.75,-.8,-.35);pole.addScaledVector(n,-pole.dot(n)).normalize();
  const c=(a*a+d*d-b*b)/(2*a*d),e=n.clone().multiplyScalar(c*a).addScaledVector(pole,Math.sqrt(Math.max(0,1-c*c))*a),f=n.clone().multiplyScalar(d).sub(e).normalize(),u=e.clone().normalize(),DN=V(0,-1,0);
  /* shortest turn from where the arm already is, so the sleeve does not spin */
  const aw=tq.clone().multiply(A.quaternion),A2=q0.setFromUnitVectors(DN.clone().applyQuaternion(aw),u).clone().multiply(aw),al=tq.clone().invert().multiply(A2);
  const fw=A2.clone().multiply(O.quaternion),F2=q0.setFromUnitVectors(DN.clone().applyQuaternion(fw),f).clone().multiply(fw),fl=A2.clone().invert().multiply(F2);let hl=null;
  if(dir&&axis){const hw=F2.clone().multiply(h.quaternion),to=V(...dir).normalize(),H2=q0.setFromUnitVectors(axis.clone().applyQuaternion(hw),to).clone().multiply(hw);/* and which way the bow faces */if(look){const n1=J.wp.side.clone().applyQuaternion(H2),n2=V(...look);[n1,n2].forEach(v=>v.addScaledVector(to,-v.dot(to)).normalize());H2.premultiply(q0.setFromAxisAngle(to,Math.atan2(V().crossVectors(n1,n2).dot(to),n1.dot(n2))));}hl=F2.clone().invert().multiply(H2);}
  A.quaternion.slerp(al,w);O.quaternion.slerp(fl,w);if(hl)h.quaternion.slerp(hl,w);}
/* puts the pose of moment p on the joints; idle() has set them first */
export function pose(J,n,p,t){const W=J.wp,m=n==='shoot'&&W&&W.s==='R'?flip(at(n,p)):at(n,p),w=m.w;if(W)W.busy=n==='shoot'&&w>0;if(w<=0)return m;turnBy(J.hips,m.H,w);turnBy(J.torso,m.T,w);turnBy(J.head,m.N,w);
  let L=m.L,R=m.R;if(m.run>0){const c=Math.sin(t*19),r=m.run,k=v=>Math.max(0,v);L=mix(L,[-.95*c-.15,.35+1.1*k(-c)],r);R=mix(R,[.95*c-.15,.35+1.1*k(c)],r);}
  [['L',L],['R',R]].forEach(([s,[a,b]])=>{turnBy(J['leg'+s],[a,0,0],w);turnBy(J['shin'+s],[b,0,0],w);turnBy(J['foot'+s],[-(a+b)*.75,0,0],w);});
  const s=W&&W.s||'R',o=s==='R'?'L':'R';if(m.F)arm(J,s,m.F,W&&m.D,W&&W.axis,w,W&&m.X,m.K);if(m.G){if(W&&OFF[n])off(J,W,m,w,n==='smash'&&!W.hang&&(W.len||1)>.75?.165:0,o);else arm(J,o,m.G,null,null,w,null,m.E);}if(W&&W.busy&&W.str)string(J,W,o,p);
  /* the lowest boot (or knee) always touches the ground */
  J.hips.position.y+=J.low-low(J)+(m.run>0?Math.abs(Math.cos(t*19))*.09*m.run*w:0)+(m.up||0)*w;return m;}
/* the free arm goes with its fist, in front of him, from where it hung to where it must be (turning the joints instead would swing it round behind his back).
   two = how far below the first hand the second one closes round the handle */
const OFF={slash:1,back:1,smash:1},chainM=(J,s)=>{const M=new THREE.Matrix4();[J.hips,J.torso,J['arm'+s],J['fore'+s],J['hand'+s]].forEach(j=>{j.updateMatrix();M.multiply(j.matrix);});return M;};
function off(J,W,m,w,two,o){const A=J['arm'+o],O=J['fore'+o],h=J['hand'+o],sd=o==='L'?1:-1,mx=a=>[a[0]*sd,a[1],a[2]],M=chainM(J,o),p0=V().setFromMatrixPosition(M),B=new THREE.Matrix4();[J.hips,J.torso,A].forEach(j=>{j.updateMatrix();B.multiply(j.matrix);});
  const sh=V().setFromMatrixPosition(B),pole0=O.position.clone().applyMatrix4(B).sub(sh),ax=p0.clone().sub(sh).normalize();pole0.addScaledVector(ax,-pole0.dot(ax));const e=w*w*(3-2*w),pole=pole0.normalize().lerp(V(...mx(m.E||[.75,-.8,-.35])).normalize(),e).normalize(),keep=[A,O,h].map(j=>j.quaternion.clone());
  let goal=V(...mx(m.G)),dir=null,at=null;const gx=W.axis.clone(),ga=W.at.clone();gx.x*=-1;ga.x*=-1;if(two){const R=chainM(J,W.s);at=W.at.clone().addScaledVector(W.axis,-two).applyMatrix4(R);dir=W.axis.clone().transformDirection(R);goal.copy(at);}
  for(let i=0;i<(two?4:1);i++){[A,O,h].forEach((j,k)=>j.quaternion.copy(keep[k]));const g=p0.clone().lerp(goal,e);g.z+=Math.sin(Math.PI*e)*.24;arm(J,o,g.toArray(),dir&&dir.toArray(),dir&&gx,1,null,pole.toArray());if(two){goal.add(at.clone().sub(ga.clone().applyMatrix4(chainM(J,o))).multiplyScalar(e));if(e<.5)break;}}
  if(two)h.quaternion.copy(keep[2].slerp(h.quaternion,e));}
/* a bow in the other hand: the same in the mirror */
const flip=m=>{const x=a=>a&&[-a[0],a[1],a[2]],r=a=>[a[0],-a[1],-a[2]];return {...m,F:x(m.F),D:x(m.D),G:x(m.G),X:x(m.X),E:x(m.E),T:r(m.T),N:r(m.N),H:r(m.H),L:m.R,R:m.L};};
/* the string goes where the drawing hand is, until he lets go */
function string(J,W,o,p){const at=s=>{const M=new THREE.Matrix4();[J.hips,J.torso,J['arm'+s],J['fore'+s],J['hand'+s]].forEach(j=>{j.updateMatrix();M.multiply(j.matrix);});return M;};if(p<.17||p>HIT){W.str.set(null,W);W.str.arrow(null);return;}
  const n=V(0,-.10,.07).applyMatrix4(at(o)).applyMatrix4(at(W.s).invert()).sub(W.o).applyQuaternion(W.q.clone().invert()).divideScalar(W.k),k=Math.max(0,Math.min(1,(p-.17)/.07)),r=V(W.str.tip[0],.02,0);r.lerp(n,k);r.x=Math.max(W.str.tip[0],r.x);W.str.set(r,W);W.str.arrow(r,W);}
const lv=V(),LM=new THREE.Matrix4(),LM2=new THREE.Matrix4();
export function low(J){let y=9;J.hips.updateMatrix();['L','R'].forEach(s=>{LM.copy(J.hips.matrix);['leg','shin','foot'].forEach(n=>{const j=J[n+s];j.updateMatrix();LM.multiply(LM2.copy(j.matrix));lv.setFromMatrixPosition(LM);if(n==='foot'){y=Math.min(y,lv.y);/* the toes */lv.set(0,-.14,.30).applyMatrix4(LM);y=Math.min(y,lv.y+.14);}else if(n==='shin')y=Math.min(y,lv.y-.02);});});return y;}
/* the light a weapon leaves behind: worked out from the move itself, so it is as smooth on a slow phone */
const N=16;export function trail(){const g=new THREE.BufferGeometry(),P=new Float32Array(N*2*3),C=new Float32Array(N*2*4),I=[];for(let i=0;i<N-1;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(C,4));g.setIndex(I);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;const col=new THREE.Color('#fff'),c2=new THREE.Color(),M=new THREE.Matrix4(),v=V();
  return {o:m,color(c){col.set(c);},
    /* put(p) sets the joints to moment p; afterwards the caller sets them back */
    draw(J,n,p,put){const W=J.wp,T=MOVES[n]&&MOVES[n].trail;m.visible=false;if(!W||!T||p<T[0]||p>T[1]+.16)return;const p1=Math.min(p,T[1]),p0=Math.max(T[0],p-.17);if(p1-p0<.004)return;const fade=1-Math.max(0,p-T[1])/.16,chain=[J.root,J.hips,J.torso,J['arm'+W.s],J['fore'+W.s],J['hand'+W.s]];
      for(let i=0;i<N;i++){const k=i/(N-1);put(p0+(p1-p0)*k);M.identity();for(let j=1;j<chain.length;j++){chain[j].updateMatrix();M.multiply(chain[j].matrix);}[[1,1],[.52,0]].forEach(([l,e],j)=>{v.copy(W.axis).multiplyScalar(W.len*l).add(W.at).applyMatrix4(M);v.toArray(P,(i*2+j)*3);c2.copy(col).lerp(WHITE,k*k*.6);C.set([c2.r,c2.g,c2.b,(e?.9:0)*k*fade],(i*2+j)*4);});}
      g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;m.visible=true;},free(){g.dispose();m.material.dispose();}};}
const WHITE=new THREE.Color('#fff');
/* how long the weapon is, measured once */
export function gauge(J){const W=J.wp;if(!W||W.len)return;const v=V();J.root.updateMatrixWorld(true);const inv=J['hand'+W.s].matrixWorld.clone().invert();let L=.3;J['hand'+W.s].traverse(m=>{const a=m.isMesh&&!m.userData.fx&&m.userData.k!=='haze'&&m.geometry.attributes.position;if(!a)return;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).applyMatrix4(inv).sub(W.at);L=Math.max(L,v.dot(W.axis));}});W.len=Math.min(L,2.4);}
