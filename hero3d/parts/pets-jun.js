/* companion of the season jun: Endless Summer, risen at last. A sandstone lion cub with a mane of short golden rays and the sunstone on his brow. */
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
/* a ridged golden ray along +y */
const rayG=(l,w)=>{const P=[[-w*.6,0,0],[-w,l*.35,0],[0,l,0],[w,l*.35,0],[w*.6,0,0]],m=[0,l*.32,w*.5],b=[0,l*.32,-w*.4],v=[];for(let i=0;i<4;i++)v.push(...P[i],...P[i+1],...m,...P[i],...b,...P[i+1]);return geo(v);};
function shell(s,c,seed=1){const n=5,v=[],p=(q,k,z)=>[sin(q)*k,-cos(q)*k+.12,z];for(let i=0;i<n;i++){const a=-.95+1.9*i/n,b=-.95+1.9*(i+1)/n,m=(a+b)/2;v.push(...p(0,.1,.02),...p(a,1,0),...p(m,1.08,.25),...p(0,.1,.02),...p(m,1.08,.25),...p(b,1,0));}return group(mesh(geo(v.map(x=>x*s)),c,{seed,jit:.14}));}
export function build(colors={}){const S1='#b5845f',S2='#8f6047',S3='#dbb184',S4='#7a5240',GO='#f0a92c',GO2='#cf8220',GO3='#ffcf62',A='#ffb52e',HOT='#fff0b0',TEAL='#2f8580',r=rng(6);
  const m=(g,c,o)=>mesh(g,c,{jit:.13,grad:.3,...o}),st=[];
  /* sitting body: haunches, back, chest */
  st.push(m(tube([[0,.13,-.20,.15],[0,.24,-.13,.205],[0,.40,-.02,.185],[0,.54,.05,.145]],{n:9,k:5,up:[0,0,1],jag:.035}),S1),m(tube([[0,.20,.10,.10],[0,.36,.13,.135],[0,.50,.11,.12]],{n:8,k:3,up:[0,0,1],jag:.03}),S3));
  for(const s of SIDES){st.push(m(rock(.165,s+4,.07),S1,{at:[s*.155,.17,-.08],scale:[.78,1.05,1.12],seed:s+3}),
      /* hind paws, straight fore legs */
      m(loft([{y:0,rx:.075,rz:.125},{y:.055,rx:.072,rz:.115},{y:.09,rx:.04,rz:.07}],{n:7}),S2,{at:[s*.215,0,.06],rot:[0,s*.3,0]}),
      m(tube([[s*.115,.46,.10,.082],[s*.135,.26,.17,.066],[s*.125,.07,.20,.064]],{n:7,k:4,up:[0,0,1],jag:.03}),S1,{seed:s+5}),m(loft([{y:0,rx:.082,rz:.10},{y:.055,rx:.080,rz:.095},{y:.09,rx:.05,rz:.06}],{n:8}),S3,{at:[s*.125,0,.235]}),
      m(tube(Array.from({length:8},(_,i)=>{const a=i/7*PI*2;return [s*.13+cos(a)*.072,.155,.185+sin(a)*.072,.014];}),{n:4}),GO,{kind:'metal'}));
    for(let i=-1;i<2;i++){st.push(m(box(.042,.045,.05,{top:.8}),i?S1:S3,{at:[s*.125+i*.05,.024,.325-Math.abs(i)*.018]}),mesh(tube([[s*.125+i*.05,.02,.345-Math.abs(i)*.018,.010],[s*.125+i*.052,.006,.375-Math.abs(i)*.018,.001]],{n:3}),S4),m(box(.036,.04,.045,{top:.8}),S1,{at:[s*(.235)+i*.042,.02,.175-Math.abs(i)*.012],rot:[0,s*.3,0]}));}
    /* sandstone plates on the haunch, and a warm crack */
    for(const [x,y,z,w] of [[.275,.25,-.06,.07],[.285,.15,-.13,.06],[.262,.17,.02,.05]])st.push(orient(m(loft([{y:-.02,rx:w,rz:w*.8},{y:.014,rx:w*.8,rz:w*.62}],{n:6,jag:.06}),w>.055?S3:S2,{grad:0}),[s*x,y,z],[s,.25,.1]));
    st.push(mesh(tube([[s*.205,.42,.02,.004],[s*.215,.36,.05,.010],[s*.20,.31,.03,.008],[s*.215,.27,.05,.002]],{n:3}),A,{kind:'glow'}));}
  for(const l of [[[.02,.44,.245],[-.02,.39,.27],[.025,.34,.272],[.0,.29,.262]],[[-.06,.39,.248],[-.085,.35,.245],[-.065,.31,.245]]])st.push(mesh(tube(l.map((p,i)=>[...p,i&&i<l.length-1?.009:.002]),{n:3}),A,{kind:'glow'}));
  /* necklace of shells, with a bead in the player's colour */
  const nk=Array.from({length:9},(_,i)=>{const u=i/8*2-1;return [u*.165,.545-.105*(1-u*u),.10+.165*Math.sqrt(1-u*u*.85),.012];});st.push(m(tube(nk,{n:4,k:10}),TEAL));nk.forEach((p,i)=>{if(i<1||i>7)return;const g=i===4?group(mesh(gem(.036,1.2),colors.accent||C.orange,{at:[0,-.04,.012],kind:'metal'})):shell(.058,['#f6dcc6','#eaa58c','#fff0dc'][i%3],i);g.position.set(p[0],p[1]-.012,p[2]+.012);g.rotation.set(-.12,p[0]*3.4,0);st.push(g);});
  /* tail with a sun */
  const tl=[m(tube([[0,0,0,.04],[.15,-.04,-.04,.036],[.27,.02,.02,.031],[.31,.15,.03,.027],[.28,.25,.02,.022]],{n:6,k:7}),S1),mesh(gem(.045,1),HOT,{kind:'glow',at:[.275,.30,.02]})];for(let i=0;i<8;i++){const a=i/8*PI*2;tl.push(orient(mesh(rayG(.085,.026),i%2?GO:GO3,{kind:'metal',seed:i}),[.275+sin(a)*.032,.30+cos(a)*.032,.02],[sin(a),cos(a),0]));}
  const tail=part([0,.12,-.30],null,tl);
  /* mane: three rings of short rays */
  const mn=[];[[15,.205,.185,.052,-.075,GO2,-.10],[15,.195,.135,.048,-.025,GO,.14],[13,.165,.095,.040,.025,GO3,.45]].forEach(([n,R,l,w,z,c,f],q)=>{for(let i=0;i<n;i++){const a=(i+(q%2)*.5)/n*PI*2,low=cos(a)<-.6?.8:1;mn.push(orient(mesh(rayG(l*low*(i%2?1:.82),w),c,{kind:'metal',seed:i+q*20,jit:.12,grad:-.2}),[sin(a)*R,cos(a)*R*.96,z],[sin(a),cos(a),f]));}});
  const mane=part([0,.03,0],null,mn);
  /* head */
  const e=eyes(.080,.048,.158,.043,'#ffc23a',.40,-.05,.55),hd=[m(tube([[0,.01,-.10,.13],[0,.03,-.02,.182],[0,.03,.08,.172],[0,.02,.15,.115]],{n:9,k:4,flat:.95,jag:.025}),S1),
    /* muzzle, nose, chin */
    m(tube([[0,-.045,.10,.095],[0,-.045,.19,.078],[0,-.045,.225,.045]],{n:8,flat:.72}),S3,{grad:.1}),m(tube([[0,-.10,.10,.065],[0,-.10,.175,.040]],{n:7,flat:.6}),S2),mesh(plate([[-.034,.014],[.034,.014],[.018,-.018],[0,-.028],[-.018,-.018]],.03,{bevel:.006}),S4,{at:[0,-.012,.228],rot:[-.25,0,0]}),mesh(box(.007,.03,.006),S4,{at:[0,-.05,.234]}),
    m(tube([[0,.055,.20,.030],[0,.12,.15,.042],[0,.18,.08,.035]],{n:5}),S3),
    ...SIDES.flatMap(s=>[mesh(tube([[0,-.066,.232,.005],[s*.035,-.082,.218,.006],[s*.068,-.068,.188,.003]],{n:3}),S4),m(tube([[s*.036,-.086,.205,.010],[s*.038,-.118,.207,.001]],{n:4}),'#fff2d8'),mesh(gem(.0055,1),S4,{at:[s*.045,-.035,.226]}),mesh(gem(.0055,1),S4,{at:[s*.058,-.052,.215]}),
      /* sleepy lid, brow, cheek, ear */
      m(tube([[s*.034,.083,.182,.012],[s*.082,.089,.172,.019],[s*.128,.074,.140,.010]],{n:5}),S3),m(rock(.05,s+3,.1),S3,{at:[s*.115,-.035,.115],scale:[1,.8,.9]}),
      m(loft([{y:-.02,rx:.06,rz:.035},{y:.045,rx:.056,rz:.03},{y:.09,rx:.018,rz:.012}],{n:7}),S1,{at:[s*.135,.165,.055],rot:[.1,s*.25,-s*.55]}),mesh(oval(.032,.034,7),'#c96a4a',{at:[s*.150,.195,.089],rot:[-.05,s*.25,-s*.55]})]),
    /* the sunstone */
    m(new THREE.CylinderGeometry(.046,.05,.02,10),GO,{kind:'metal',at:[0,.158,.138],rot:[1.08,0,0]}),mesh(new THREE.CylinderGeometry(.031,.031,.026,9),A,{kind:'glow',at:[0,.160,.141],rot:[1.08,0,0]}),mesh(gem(.017,.9),HOT,{kind:'glow',at:[0,.166,.153]}),
    /* one last drop of gold on the cheek */
    mesh(tube([[.150,.02,.085,.012],[.155,-.02,.083,.007],[.152,-.055,.08,.013],[.15,-.075,.078,.001]],{n:5}),A,{kind:'glow'})];
  const head=part([0,.72,.10],[.05,0,0],hd,mane,e);head.scale.setScalar(1.12);
  const still=bake(group(st)),root=new THREE.Group(),P=group(still,tail,head);P.position.set(1.05,0,.42);P.rotation.y=-.38;P.scale.setScalar(1.04);root.add(P);
  const tick=t=>{const b=sin(t*1.3),q=glance(t,5);still.scale.set(1+b*.008,1+b*.004,1+b*.012);head.position.y=.72+b*.004;turn(head,b*.02-q*.16,-q*.5+sin(t*.45)*.12,sin(t*.7)*.04+q*.09);const w=1+.035*sin(t*1.6);mane.scale.set(w,w,1);turn(mane,0,0,sin(t*.5)*.06);turn(tail,sin(t*1.1)*.05,sin(t*1.5)*.14,sin(t*1.2)*.06);e.scale.y=blink(t,.6);};tick(0);return {root,tick};}
