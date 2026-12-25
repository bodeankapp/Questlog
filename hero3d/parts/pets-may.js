/* companion of the season may: the Overgrowth, small and looked after. A little tortoise with a tidy flower bed, a fence and a tiny watering can on its shell. */
import {THREE,C,rng,loft,geo,plate,box,gem,rock,ring,mesh,group,bake} from '../kit.js';
const V=a=>new THREE.Vector3(a[0],a[1],a[2]),sin=Math.sin,cos=Math.cos,PI=Math.PI,SIDES=[1,-1];
/* faceted tube through [x,y,z,radius] points; k = steps, n = sides */
function tube(pts,{n=6,k=0,up=[0,1,0],flat=1,jag=0,seed=1}={}){const r=rng(seed),cv=new THREE.CatmullRomCurve3(pts.map(V)),N=k||pts.length-1,R=[],v=[],T=(...q)=>q.forEach(x=>v.push(x.x,x.y,x.z)),C0=[];let u=V(up);
  for(let i=0;i<=N;i++){const f=i/N,q=f*(pts.length-1),j=Math.min(pts.length-2,Math.floor(q)),p=k?cv.getPoint(f):V(pts[i]),t=cv.getTangent(f),w=pts[j][3]+(pts[j+1][3]-pts[j][3])*(q-j);u.addScaledVector(t,-u.dot(t)).normalize();const s=new THREE.Vector3().crossVectors(u,t).normalize();C0.push(p);R.push([...Array(n)].map((_,a)=>{const an=(a+.5)/n*PI*2,e=w*(1+(r()-.5)*2*jag);return p.clone().addScaledVector(s,cos(an)*e).addScaledVector(u,sin(an)*e*flat);}));}
  for(let i=0;i<N;i++)for(let a=0;a<n;a++){const b=(a+1)%n;if((i+a)%2)T(R[i][a],R[i][b],R[i+1][a],R[i][b],R[i+1][b],R[i+1][a]);else T(R[i][a],R[i][b],R[i+1][b],R[i][a],R[i+1][b],R[i+1][a]);}
  for(let a=0;a<n;a++){T(R[0][(a+1)%n],R[0][a],C0[0]);T(R[N][a],R[N][(a+1)%n],C0[N]);}return geo(v);}
/* put an object at `at` with its y axis along y, z axis near z */
function orient(o,at,y,z=[0,0,1]){const Y=V(y).normalize(),X=new THREE.Vector3().crossVectors(Y,V(z));if(X.lengthSq()<1e-5)X.set(1,0,0);X.normalize();o.position.set(...at);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,new THREE.Vector3().crossVectors(X,Y)));return o;}
/* a moving part: its still pieces are merged, its pivot is at `at` */
function part(at,rot,...kids){const g=bake(group(...kids));g.position.set(...at);if(rot)g.rotation.set(...rot);g.userData.live=true;g.userData.r0=g.rotation.clone();return g;}
const turn=(g,x=0,y=0,z=0)=>{const r=g.userData.r0;g.rotation.set(r.x+x,r.y+y,r.z+z);};
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},glance=(t,o=0)=>{const q=(t+o)%11;return ease((q-4)/.7)*(1-ease((q-6.6)/.9));},blink=(t,o=0)=>{const q=(t+o)%4.7;return q>4.55?.12:1;};
const poly=(p,z=0)=>{const v=[];for(let i=1;i<p.length-1;i++)v.push(...p[0],z,...p[i],z,...p[i+1],z);return geo(v);},oval=(w,h,n=9,cut=1)=>poly(Array.from({length:n},(_,i)=>{const a=i/n*PI*2;return [cos(a)*w,Math.min(sin(a)*h,h*cut)];}));
/* big friendly eyes: dark rim, glowing iris, dark pupil, a spark; both in one part so a blink is one scale */
const eyes=(x,y,z,r,c,ry,rx=0,cut=1)=>part([0,y,0],null,SIDES.map(s=>{const g=group(mesh(oval(r*1.16,r*1.18,9,cut),'#1b1410',{jit:0,grad:0}),mesh(oval(r,r*1.02,9,cut),c,{kind:'glow',at:[0,0,.004],jit:0}),mesh(oval(r*.52,r*.72,7),'#170f0c',{at:[-s*r*.12,-r*.05,.008],jit:0,grad:0}),mesh(oval(r*.2,r*.2,5),'#fffdf0',{kind:'glow',at:[r*.12-s*r*.12,r*.28,.012],jit:0}));g.position.set(s*x,0,z);g.rotation.set(rx,s*ry,0);return g;}));
function bloom(s,c,seed=1){const g=group();for(let i=0;i<6;i++){const a=i/6*PI*2,x=cos(a),z=sin(a);g.add(mesh(geo([0,0,0,x*.6-z*.42,.3,z*.6+x*.42,x,.42,z,0,0,0,x,.42,z,x*.6+z*.42,.3,z*.6-x*.42].map(q=>q*s)),c,{seed:seed+i,jit:.1,grad:-.2}));}g.add(mesh(gem(.24*s,.9),'#ffe48a',{kind:'glow',at:[0,.12*s,0]}));return g;}
const leafG=(l,w)=>geo([0,0,0,w,l*.45,.012,0,l,0,0,0,0,0,l,0,-w,l*.45,.012]);
export function build(colors={}){const SK='#76834e',SK2='#586345',SK3='#98a066',HB='#7a6040',SH=['#8f6a3c','#6e4c2c','#b38a4c'],L=['#5f8a33','#86a83e','#416b2c'],CO=['#ff7a5c','#ff9a78','#ffd0a8'],RT='#7b5838',LI='#b6ff4d',r=rng(4);
  const m=(g,c,o)=>mesh(g,c,{jit:.12,grad:.3,...o});
  /* shell: dome, scutes, rim */
  const rx=.37,ry=.25,rz=.42,y0=.27,dm=(a,e,k=1)=>[sin(a)*cos(e)*rx*k,y0+sin(e)*ry*k,cos(a)*cos(e)*rz*k-.03],nr=(a,e)=>[sin(a)*cos(e)/rx,sin(e)/ry,cos(a)*cos(e)/rz],st=[];
  st.push(m(loft([{y:.14,rx:.27,rz:.32},{y:.20,rx:.34,rz:.39}],{n:10}),'#cbb27a',{at:[0,0,-.03]}),m(loft([{y:0,rx:rx*.97,rz:rz*.97},{y:.10,rx:rx*.9,rz:rz*.9},{y:.19,rx:rx*.63,rz:rz*.63},{y:.235,rx:rx*.45,rz:rz*.45}],{n:12}),'#3b3220',{at:[0,y0,-.03]}));
  for(let i=0;i<9;i++){const a=(i+.5)/9*PI*2;st.push(orient(m(loft([{y:-.02,rx:.118,rz:.10},{y:.025,rx:.112,rz:.095},{y:.05,rx:.07,rz:.058}],{n:6,jag:.04,seed:i,rot:.52}),SH[i%3],{seed:i,grad:-.3}),dm(a,.42,.97),nr(a,.42),[0,1,.01]));}
  for(let i=0;i<14;i++){const a=i/14*PI*2;st.push(orient(m(loft([{y:-.03,rx:.088,rz:.05},{y:.035,rx:.075,rz:.036}],{n:6,jag:.05,seed:i}),i%2?SH[2]:SH[1],{seed:i}),[sin(a)*rx*1.0,y0-.012,cos(a)*rz*1.0-.03],[sin(a),-.15,cos(a)],[0,1,0]));}
  /* the bed on top: a round wooden edge, dark soil, flowers in a ring, a neat fence */
  const bt=y0+.215,bz=-.05;st.push(m(loft([{y:-.05,rx:.215,rz:.235},{y:.035,rx:.225,rz:.245},{y:.038,rx:.19,rz:.21},{y:.02,rx:.185,rz:.205}],{n:12,cap:false}),C.wood,{at:[0,bt,bz],jit:.18}),m(loft([{y:0,rx:.195,rz:.215},{y:.03,rx:.17,rz:.19}],{n:12}),'#4a3322',{at:[0,bt-.005,bz]}));
  for(let i=0;i<13;i++){const a=PI*(.30+1.4*i/12)-.0+PI*.5-PI*.5,x=sin(a)*.222,z=cos(a)*.242;st.push(mesh(plate([[-.02,-.03],[.02,-.03],[.02,.075],[0,.10],[-.02,.075]],.014),i%2?'#f0e2c0':'#dcc79c',{at:[x,bt+.03,z+bz],rot:[0,a,0],seed:i}));}
  st.push(mesh(tube(Array.from({length:13},(_,i)=>{const a=PI*(.30+1.4*i/12);return [sin(a)*.225,bt+.065,cos(a)*.245+bz,.010];}),{n:4}),'#dcc79c'));
  const fl=[];[[.0,-.12,.23,0],[-.10,-.07,.19,1],[.11,-.10,.20,2],[-.13,.05,.14,0],[.09,-.01,.15,1],[-.045,.11,.075,2],[.03,.0,.17,0]].forEach(([x,z,h,c],i)=>{fl.push(mesh(tube([[x,0,z,.008],[x*1.1,h,z*1.05,.007]],{n:3}),L[2]));const b=bloom(.062+.008*(i%3),CO[c],i);b.position.set(x*1.1,h,z*1.05);b.rotation.set(.35,0,-x*2.5);fl.push(b);for(let q=0;q<3;q++){const l=mesh(leafG(.085,.022),L[(i+q)%2],{seed:q,jit:.16});l.position.set(x,.01,z);l.rotation.set(.75,q*2.1+i,0,'YXZ');fl.push(l);}});
  const bed=part([0,bt+.02,bz],null,fl);
  /* tiny watering can */
  const can=part([.17,bt+.045,bz+.10],[0,-.5,0],m(loft([{y:0,rx:.05,rz:.05},{y:.075,rx:.043,rz:.043}],{n:8}),'#cf6a3a',{kind:'metal'}),mesh(tube([[.035,.02,0,.013],[.09,.075,0,.008],[.10,.085,0,.02]],{n:5}),'#cf6a3a',{kind:'metal'}),mesh(ring(.036,.006,{n:8,m:3,arc:3.4}),C.brass,{kind:'metal',at:[-.005,.07,0]}));can.scale.setScalar(1.45);
  /* moss on the shell edge */
  for(const [a,e] of [[.9,.2],[-1.1,.25],[2.3,.3],[-2.2,.2],[.25,.12]])for(let i=0;i<4;i++){const p=dm(a+(r()-.5)*.35,e+(r()-.5)*.2,1.10),l=mesh(leafG(.085,.026),L[i%3],{seed:i,jit:.18});orient(l,p,[sin(a)+(r()-.5),.9*r()-.2,cos(a)+(r()-.5)],nr(a,e));st.push(l);}
  for(const [a,e,s,c] of [[.62,.18,.055,0],[-.75,.2,.05,1],[1.6,.2,.05,2]])st.push(orient(bloom(s,CO[c],3),dm(a,e,1.07),nr(a,e)));
  /* legs: stumps with little root toes */
  for(const [s,z,w] of [[1,.23,1],[-1,.23,1],[1,-.29,.9],[-1,-.29,.9]]){st.push(m(tube([[s*.21,.24,z*.85,.095*w],[s*.29,.13,z,.088*w],[s*.295,0,z+.01,.092*w]],{n:7,k:3,up:[0,0,1],jag:.04}),SK,{seed:z>0?3:6}));for(let i=-1;i<2;i++)st.push(m(loft([{y:0,rx:.032,rz:.045},{y:.035,rx:.022,rz:.028}],{n:5}),i?RT:'#93704a',{at:[s*.295+i*.055+s*.012,0,z+.09-Math.abs(i)*.018]}));for(let i=0;i<3;i++)st.push(orient(m(loft([{y:-.01,rx:.035,rz:.03},{y:.012,rx:.02,rz:.017}],{n:6}),i%2?SK2:SK3),[s*(.375-.01*i),.07+i*.055,z+.03-(i%2)*.05],[s,.1,.35]));}
  const tail=part([0,.20,-.42],null,m(tube([[0,0,.04,.05],[0,-.03,-.07,.03],[.02,.0,-.15,.004]],{n:5}),SK));{const l=mesh(leafG(.08,.028),L[1]);l.position.set(.02,-.005,-.14);l.rotation.set(-.8,0,0);tail.add(l);}
  /* neck and head */
  const e=eyes(.103,.055,.082,.040,LI,.72,-.06),hd=[m(tube([[0,-.02,-.10,.09],[0,.025,-.03,.128],[0,.03,.06,.122],[0,.0,.135,.075]],{n:8,k:4,flat:.92,jag:.02}),SK),
    /* horn beak with a small hook and a mild smile line */
    m(tube([[0,-.005,.10,.085],[0,.0,.165,.062],[0,-.03,.205,.028],[0,-.068,.20,.004]],{n:7,k:4}),HB,{grad:-.2}),m(tube([[0,-.055,.03,.085],[0,-.055,.12,.055],[0,-.05,.165,.012]],{n:7,flat:.55}),'#a08a5c'),
    ...SIDES.flatMap((s,i)=>[m(tube([[s*.04,-.043,.185,.006],[s*.085,-.04,.115,.007],[s*.115,-.012,.05,.004]],{n:3}),'#3a2a1c'),mesh(gem(.007,1),'#2a1c14',{at:[s*.02,.02,.212]}),
      /* mossy brows, twigs that were horns, cheek scales */
      m(tube([[s*.05,.128,.095,.014],[s*.10,.135,.065,.022],[s*.13,.115,.02,.012]],{n:5}),RT),m(tube([[s*.07,.12,-.02,.024],[s*.125,.18,-.07,.017],[s*.155,.245,-.06,.003]],{n:5,k:3,up:[0,0,1]}),RT),m(tube([[s*.12,.17,-.065,.012],[s*.19,.195,-.085,.002]],{n:4}),RT),...[0,1].map(q=>{const l=mesh(leafG(.075,.024),L[q]);return orient(l,[s*.145,.22,-.062],[s*(q?1:.2),.7,q?.3:-.5]);}),
      ...[0,1,2].map(q=>orient(m(loft([{y:-.01,rx:.034,rz:.028},{y:.012,rx:.02,rz:.016}],{n:6}),q%2?SK3:SK2),[s*(.122-.008*q),.0+.035*(q%2),-.0-q*.045],[s,.1,0]))]),
    orient(bloom(.062,CO[0],2),[.04,.142,.01],[.25,1,.35]),...[0,1,2,3].map(i=>orient(mesh(leafG(.08,.028),L[i%3]),[.02,.135,-.01],[cos(i*1.7),.35,sin(i*1.7)]))];
  /* a short combed moss beard */
  for(let i=0;i<9;i++){const u=i/4-1;hd.push(m(tube([[u*.062,-.085,.105-Math.abs(u)*.05,.017],[u*.066,-.12-.02*(1-u*u),.10-Math.abs(u)*.05,.020],[u*.05,-.155-.055*(1-u*u),.085-Math.abs(u)*.05,.002]],{n:4,up:[0,0,1]}),i%2?'#6f9436':'#567a30',{seed:i}));}
  const head=part([0,.375,.50],[.04,0,0],hd,e);head.scale.setScalar(1.18);
  const neck=m(tube([[0,.24,.24,.115],[0,.26,.36,.10],[0,.36,.46,.092]],{n:8,k:4,jag:.03}),SK2);st.push(neck);for(let i=0;i<3;i++)st.push(m(tube([[-.085,.25+i*.03,.37+i*.035,.012],[0,.17+i*.045,.42+i*.04,.016],[.085,.25+i*.03,.37+i*.035,.012]],{n:4,k:4}),SK3));
  /* a ribbon in the player's colour */
  st.push(m(tube(Array.from({length:9},(_,i)=>{const a=i/8*PI*2;return [cos(a)*.108,.305-sin(a)*.05,.405+sin(a)*.085,.014];}),{n:4}),colors.accent||C.orange));
  const still=bake(group(st)),root=new THREE.Group(),P=group(still,bed,can,tail,head);P.position.set(1.06,0,.46);P.rotation.y=-.42;P.scale.setScalar(1.12);root.add(P);
  const tick=t=>{const b=sin(t*1.1),q=glance(t,2);still.scale.set(1+b*.006,1+b*.010,1+b*.006);bed.position.y=bt+.02+b*.005;turn(bed,sin(t*.9)*.03,0,sin(t*1.3)*.045);can.position.y=bt+.045+b*.005;turn(can,0,0,-Math.pow(Math.max(0,sin(t*.5)),10)*.35);turn(tail,sin(t*1.4)*.08,sin(t*1.9)*.22,0);turn(head,b*.025-q*.20,-q*.45+sin(t*.4)*.14,sin(t*.6)*.05+q*.08);head.position.z=.50+b*.008;e.scale.y=blink(t,1.2);};tick(0);return {root,tick};}
