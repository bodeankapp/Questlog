/* companion of the season july: the Busy Bee with a day off. Round and fluffy, brass wings and key, two clock hands for feelers and one flower to hold. */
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
const leafG=(l,w,b=.012)=>geo([-w*.8,0,0,0,0,b*2.4,0,l,0,0,0,b*2.4,w*.8,0,0,0,l,0,-w,l*.42,0,0,l*.3,b*3,0,l,0,0,l*.3,b*3,w,l*.42,0,0,l,0]);
const hexa=(s,d)=>loft([{y:0,rx:s,rz:s},{y:d,rx:s,rz:s},{y:d,rx:s*.74,rz:s*.74},{y:d*.45,rx:s*.68,rz:s*.68}],{n:6});
export function build(colors={}){const B1='#34477c',B2='#27335c',B3='#5168a6',HO='#f2ae3c',HO2='#d98a26',CR='#ffd98a',BR='#c8963c',BR3='#e6bd62',TU='#5fe3d0',DK='#171c33',r=rng(4),m=(g,c,o)=>mesh(g,c,{jit:.12,grad:.25,...o}),br=(g,c=BR,o={})=>mesh(g,c,{kind:'metal',jit:.14,...o}),st=[];
  /* egg-shaped body in stripes, a coat of fur over it */
  const rx=.255,ry=.245,rz=.32,cy=.50,cz=-.10,col=z=>{const u=(z+1)/2*5;return Math.floor(u)%2===1?[B1,B2,B3]:[HO,HO2,CR];};
  st.push(m(new THREE.IcosahedronGeometry(1,1),B2,{at:[0,cy,cz],scale:[rx*.95,ry*.95,rz*.95]}));
  for(let j=0;j<11;j++){const v=-.93+1.72*j/10,q=Math.sqrt(1-v*v),n=Math.max(6,Math.round(21*q));for(let i=0;i<n;i++){const a=(i+(j%2)*.5+(r()-.5)*.3)/n*PI*2,N=[cos(a)*q/rx*.25,sin(a)*q/ry*.25,v/rz*.25],c=col(v)[Math.floor(r()*2.99)];st.push(orient(mesh(leafG(.125+.05*r(),.042,.010),c,{seed:i+j*30,jit:.12,grad:-.35}),[cos(a)*q*rx,cy+sin(a)*q*ry,cz+v*rz],[N[0]*.55,N[1]*.55-.10,N[2]*.4-.62],N));}}
  /* small brass stinger, comb with honey on the back, the key */
  st.push(br(tube([[0,cy-.01,cz-rz*.95,.05],[0,cy-.02,cz-rz*1.12,.035],[0,cy-.05,cz-rz*1.38,.002]],{n:7}),BR3));
  for(const [x,z,f] of [[0,-.20,1],[-.093,-.147,0],[.093,-.147,1],[-.093,-.255,1],[.093,-.255,0]]){const y=cy+ry*Math.sqrt(Math.max(0,1-(x/rx)**2-((z-cz)/rz)**2))+.012,o=[x/rx/rx,(y-cy)/ry/ry,(z-cz)/rz/rz];st.push(orient(group(br(hexa(.060,.055),f?BR3:BR),mesh(poly(Array.from({length:6},(_,i)=>[cos(i*PI/3)*.043,sin(i*PI/3)*.043])),f?'#ffb52e':'#4a2f1c',{kind:f?'glow':'matte',at:[0,.040,0],rot:[-PI/2,0,0]})),[x,y,z],o,[0,0,1]));}
  const key=part([.225,cy+.10,cz-.10],[0,0,-1.05],br(tube([[0,-.05,0,.020],[0,.13,0,.018]],{n:6,up:[0,0,1]})),...SIDES.map(s=>br(ring(.042,.013,{n:8,m:4}),BR3,{at:[s*.045,.165,0]})),br(gem(.026,1),BR3,{at:[0,.135,0]}));
  /* fluffy collar */
  for(let k=0;k<2;k++)for(let i=0;i<17;i++){const a=(i+k*.5)/17*PI*2;st.push(orient(mesh(leafG(.15-.02*k,.048,.012),[CR,HO,'#ffe7b0'][(i+k)%3],{seed:i+k*20,grad:-.3}),[cos(a)*(.185-.02*k),cy+.035+sin(a)*(.175-.02*k),.125+.035*k],[cos(a),sin(a),-.35+.5*k],[cos(a)*.2,sin(a)*.2,1]));}
  /* wings: neat glass in brass ribs */
  const wing=s=>{const L=[],pt=(q,k)=>q.map(p=>[p[0]*s,p[1],p[2],k]);for(const [o,e] of [[[[0,0,0],[.10,.21,-.03],[.24,.38,-.07],[.37,.41,-.10],[.40,.31,-.10],[.28,.13,-.06],[0,-.02,0]],[.35,.36,-.095]],[[[0,-.02,0],[.20,.06,-.06],[.33,.07,-.10],[.34,-.02,-.11],[.22,-.07,-.08],[0,-.05,0]],[.30,.02,-.10]]]){const v=[],c=[.18*s*(o===o?1:1),0,0],M=o.reduce((q,p)=>[q[0]+p[0]*s/o.length,q[1]+p[1]/o.length,q[2]+p[2]/o.length],[0,0,.012]);o.forEach((p,i)=>{const q=o[(i+1)%o.length];v.push(...M,p[0]*s,p[1],p[2],q[0]*s,q[1],q[2]);});L.push(mesh(geo(v),'#bfeaf0',{jit:.10,grad:-.2}),br(tube(pt(o,.0085),{n:4,k:10})),br(tube([[0,-.01,0,.009],[e[0]*s*.5,e[1]*.5+.02,e[2]*.5+.004,.007],[e[0]*s,e[1],e[2],.004]],{n:4}),BR3));for(let i=1;i<4;i++){const p=o[i],u=.35+.2*i;L.push(br(tube([[e[0]*s*u,e[1]*u,e[2]*u,.005],[p[0]*s*.98,p[1]*.98,p[2],.004]],{n:3})));}}
    return part([s*.085,cy+ry*.86,-.02],[-.35,0,0],L);};const w1=wing(1),w2=wing(-1);
  /* head: midnight blue, honey cheeks, big turquoise eyes */
  const e=eyes(.094,.030,.140,.055,TU,.50,-.04),hd=[m(new THREE.IcosahedronGeometry(.185,1),B1,{scale:[1.06,.96,.90]}),
    br(tube([[0,.13,.115,.030],[0,.04,.168,.026],[0,-.035,.180,.018]],{n:6}),BR3),br(tube(Array.from({length:7},(_,i)=>{const u=i/3-1;return [u*.058,-.085+.028*u*u,.158-.016*u*u,.0065];}),{n:4}),CR),
    ...SIDES.flatMap(s=>[m(tube([[s*.05,.16,.05,.017],[s*.075,.27,.075,.014],[s*.15,.33,.10,.011]],{n:5,k:5}),B3),br(gem(.020,1),BR,{at:[s*.078,.275,.077]}),place2(group(br(plate([[-.012,0],[-.036,.055],[0,.13],[.036,.055],[.012,0]],.014),BR3),mesh(poly([[-.016,.055],[0,.034],[.016,.055],[0,.092]]),TU,{kind:'glow',at:[0,0,.010]})),[s*.145,.328,.10],[0,0,-s*.85]),
      br(tube([[s*.035,.118,.135,.011],[s*.10,.140,.125,.017],[s*.162,.105,.075,.009]],{n:5}),BR),m(tube([[s*.13,-.05,.125,.024],[s*.14,-.055,.13,.002]],{n:6}),'#f0846a')])];
  for(let i=0;i<9;i++){const a=-1.1+i*.275;hd.push(orient(mesh(leafG(.10,.034,.01),i%2?HO:CR,{seed:i,grad:-.3}),[sin(a)*.10,.148-.02*Math.abs(a),.02],[sin(a)*.8,1,.15]));}
  const head=part([0,cy+.045,.265],null,hd,e);head.scale.setScalar(.98);
  /* six small legs; the front ones hold the flower */
  for(const s of SIDES)for(const [z,l] of [[.04,.10],[-.10,.11]])st.push(m(tube([[s*.13,cy-.19,z,.026],[s*.175,cy-.27,z+.03,.022],[s*.15,cy-.27-l,z+.05,.012]],{n:5}),B3),br(gem(.017,1),BR,{at:[s*.175,cy-.27,z+.03]}));
  const fx=.135,arm=[m(tube([[.15,-.09,-.15,.028],[.23,-.13,-.04,.024],[.14,-.105,.035,.020]],{n:5}),B3),m(tube([[-.14,-.10,-.15,.028],[-.10,-.20,-.02,.024],[.09,-.175,.045,.020]],{n:5}),B3),m(gem(.028,1),B1,{at:[fx,-.105,.04]}),m(gem(.028,1),B1,{at:[fx-.015,-.17,.045]})];
  const F=[mesh(tube([[fx-.03,-.33,.045,.010],[fx,-.12,.045,.011],[fx+.085,.10,.05,.009]],{n:5,k:5}),'#5f9a3a'),orient(mesh(leafG(.11,.034),'#7ab044'),[fx-.02,-.26,.05],[-.8,.35,.5]),orient(mesh(leafG(.10,.032),'#5f9a3a'),[fx-.02,-.23,.05],[.9,.2,.4])],bl=group();for(const [n,R,z,c] of [[11,.108,0,'#ffc22e'],[11,.090,.012,'#ffd95e']])for(let i=0;i<n;i++){const a=(i+(z?.5:0))/n*PI*2;bl.add(orient(mesh(leafG(R-.03,.020,.005),c,{seed:i,grad:-.2}),[cos(a)*.032,sin(a)*.032,z],[cos(a),sin(a),.12],[0,0,1]));}bl.add(m(loft([{y:-.012,rx:.05,rz:.05},{y:.016,rx:.047,rz:.047},{y:.028,rx:.025,rz:.025}],{n:9}),'#7a431e',{rot:[PI/2,0,0]}));place2(bl,[fx+.095,.105,.075],[-.05,.42,0],1.15);F.push(bl);
  const hold=part([.045,cy-.03,.285],null,arm,F);
  /* ribbon in the player's colour */
  st.push(m(tube(Array.from({length:9},(_,i)=>{const a=i/8*PI*2;return [cos(a)*.150,cy+.03+sin(a)*.140,.185-.012*sin(a),.013];}),{n:4}),colors.accent||C.orange));
  const still=bake(group(st)),P=group(still,key,w1,w2,head,hold),root=new THREE.Group();P.rotation.y=-.62;P.scale.setScalar(1.12);root.add(P);
  const tick=t=>{const b=sin(t*2.1),q=glance(t,2);P.position.set(1.06+sin(t*.7)*.012,.03+b*.022,.44);P.rotation.z=sin(t*1.05)*.03;still.scale.set(1+b*.006,1-b*.006,1);turn(key,0,t*1.6%(PI*2),0);const f=sin(t*21)*.24;turn(w1,0,-f*.5,f);turn(w2,0,f*.5,-f);turn(head,-b*.02-q*.10,-q*.42+sin(t*.45)*.12,sin(t*.6)*.05+q*.10);turn(hold,b*.02,0,sin(t*1.1)*.05);e.scale.y=blink(t,1.4);};tick(0);return {root,tick};}
function place2(o,at,rot,sc=1){o.position.set(...at);if(rot)o.rotation.set(...rot);o.scale.setScalar(sc);return o;}
