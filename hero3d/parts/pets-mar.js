/* companion of the season mar: the Fair-Weather Friend after the storm. A lamb: thundercloud in front, fair weather behind, stone horns that still crackle a little. */
import {THREE,C,rng,loft,geo,plate,box,gem,rock,ring,mesh,group,bake} from '../kit.js';
const V=a=>new THREE.Vector3(a[0],a[1],a[2]),sin=Math.sin,cos=Math.cos,PI=Math.PI,SIDES=[1,-1];
/* faceted tube along a curve: pts = [[x,y,z,radius],..], k = steps, n = sides */
function tube(pts,{n=6,k=0,up=[0,1,0],flat=1,jag=0,seed=1}={}){const r=rng(seed),cv=new THREE.CatmullRomCurve3(pts.map(V)),N=k||pts.length-1,R=[],v=[],T=(...q)=>q.forEach(x=>v.push(x.x,x.y,x.z)),u=V(up);let c0,c1;
  for(let i=0;i<=N;i++){const f=i/N,p=cv.getPoint(f),t=cv.getTangent(f),q=f*(pts.length-1),j=Math.min(pts.length-2,Math.floor(q)),w=pts[j][3]+(pts[j+1][3]-pts[j][3])*(q-j);u.addScaledVector(t,-u.dot(t)).normalize();const s=new THREE.Vector3().crossVectors(u,t).normalize();if(!i)c0=p;c1=p;R.push([...Array(n)].map((_,a)=>{const e=w*(1+(r()-.5)*2*jag);return p.clone().addScaledVector(s,cos(a/n*PI*2)*e).addScaledVector(u,sin(a/n*PI*2)*e*flat);}));}
  for(let i=0;i<N;i++)for(let a=0;a<n;a++){const b=(a+1)%n,[p,q,x,y]=[R[i][a],R[i][b],R[i+1][b],R[i+1][a]];if(pts[pts.length-1][3]<.004&&i===N-1)T(p,q,y);else if((i+a)%2)T(p,q,y,q,x,y);else T(p,q,x,p,x,y);}
  if(pts[0][3]>.012)for(let a=0;a<n;a++)T(R[0][a],R[0][(a+1)%n],c0);if(pts[pts.length-1][3]>.012)for(let a=0;a<n;a++)T(R[N][a],R[N][(a+1)%n],c1);return geo(v);}
const spike=(a,b,r,n=4)=>tube([[...a,r],[...b,.001]],{n,up:Math.abs(a[1]-b[1])>Math.abs(a[2]-b[2])?[0,0,1]:[0,1,0]});
/* pointed leaf from a to b with a raised spine towards nrm */
function leaf(a,b,w,nrm=[0,0,1],{t=.25,root=.45,at=.6}={}){const A=V(a),d=V(b).sub(A),s=new THREE.Vector3().crossVectors(d,V(nrm)).normalize(),N=new THREE.Vector3().crossVectors(s,d).normalize(),P=(f,x,h)=>A.clone().addScaledVector(d,f).addScaledVector(s,x*w).addScaledVector(N,h*w),q=[P(0,-root,0),P(at,-1,0),P(1,0,0),P(at,1,0),P(0,root,0)],m=P(at*.8,0,t*2),v=[];for(let i=0;i<5;i++)[q[i],q[(i+1)%5],m].forEach(x=>v.push(x.x,x.y,x.z));return geo(v);}
const oval=(w,h,n=8)=>geo([...Array(n)].flatMap((_,i)=>[0,0,0,cos(i/n*PI*2+.39)*w,sin(i/n*PI*2+.39)*h,0,cos((i+1)/n*PI*2+.39)*w,sin((i+1)/n*PI*2+.39)*h,0]));
function part(at,rot,...kids){const g=bake(group(...kids));g.position.set(...at);if(rot)g.rotation.set(...rot);g.userData.live=true;g.userData.r0=g.rotation.clone();return g;}
const turn=(g,x=0,y=0,z=0)=>{const r=g.userData.r0;g.rotation.set(r.x+x,r.y+y,r.z+z);};
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},glance=(t,o=0)=>{const q=(t+o)%11;return ease((q-4)/.7)*(1-ease((q-6.6)/.9));},blink=(t,o=0)=>{const q=(t+o)%4.7;return q>4.55?.12:1;};
/* two friendly eyes in one live part: dark almond, coloured iris, a spark of light */
const eyes=(x,y,z,r,c,ry,rx=0)=>part([0,y,0],null,SIDES.flatMap(s=>{const L=(q,k,dz,dx=0,dy=0,o={})=>{const g=group(mesh(q,k,{kind:'glow',jit:0,at:[dx,dy,dz]}));g.position.set(s*x,0,z);g.rotation.set(rx,s*ry,0);return g;};return [L(oval(r,r*.92),'#1b1220',0),L(oval(r*.74,r*.74),c,.004),L(oval(r*.34,r*.52,6),'#140c16',.008),L(oval(r*.2,r*.2,5),'#ffffff',.012,-r*.26,r*.32)];}));
const bell=(p,s,i=0)=>[mesh(rock(s,3+i,.04),'#d9a443',{kind:'metal',seed:i,at:p}),mesh(ring(s,s*.16,{n:7,m:3}),'#a87428',{kind:'metal',at:p,rot:[1.57,0,0]})];
const tubeL=(p,n=5)=>tube(p,{n,up:[.1,.2,1]});
/* a soft faceted lump of wool */
function rockB(r,seed){const g=new THREE.DodecahedronGeometry(r*1.04,0),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)*(p.getY(i)<0?.8:1));return g;}
function lamb(){const ST=['#5c678a','#48527a','#7683a6'],FW=['#f1ece0','#d9dee4','#fbf5e6'],FACE='#5b5370',FACE2='#463f5a',ST0='#b5aa94',HF='#36313e',Y='#ffe14d';
  const w=(p,s,k,i)=>mesh(s>.105?rockB(s,i):rock(s*1.05,i,.1),k,{seed:i,jit:.08,grad:.35,at:p,rot:[0,i*1.3,0]});
  const legs=[[.115,.12,0],[-.115,.12,1],[.115,-.24,2],[-.115,-.24,3]].flatMap(([x,z,i])=>[mesh(tube([[x,.36,z,.066],[x*1.04,.20,z+.01,.046],[x*1.06,.09,z,.044]],{n:6,up:[0,0,1]}),i<2?FACE:'#a79fae',{seed:i,grad:.3}),...SIDES.map(t=>mesh(loft([{y:0,rx:.030,rz:.058,z:.012},{y:.06,rx:.027,rz:.046},{y:.10,rx:.020,rz:.034}],{n:6}),HF,{at:[x*1.06+t*.026,0,z+.005],seed:i+t}))]);
  const wool=[mesh(tube([[0,.44,-.36,.08],[0,.47,-.22,.19],[0,.48,.0,.20],[0,.52,.16,.17],[0,.62,.24,.10]],{n:8}),'#565f80')];let q=0;for(let j=0;j<6;j++)for(let i=0;i<8;i++){const a=(i+(j%2)*.5)/8*PI*2,z=.22-j*.118,R=[.165,.205,.215,.21,.20,.14][j];if(sin(a)<-.93)continue;q++;wool.push(w([cos(a)*R,.49+(j===0?.035:0)+sin(a)*R*.95,z+sin(q*3)*.018],.098+.02*((q*7)%3)/2,z+sin(q*5)*.05>-.10?ST[q%3]:FW[q%3],q));}
  /* a small thunderhead on his shoulders */
  [[0,.76,.04,.125],[.12,.75,-.02,.10],[-.12,.76,.0,.105],[.03,.88,-.02,.10],[-.07,.86,.03,.08],[.02,.68,-.16,.11]].forEach((p,i)=>wool.push(w(p.slice(0,3),p[3],ST[(i+2)%3],60+i)));
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.2;wool.push(w([sin(a)*.14,.47-cos(a)*.045,.27+cos(a)*.035],.075,ST[i%3],80+i));}
  const tail=part([0,.52,-.42],null,w([0,-.02,-.02],.085,FW[0],3),w([0,-.10,-.045],.07,FW[1],5));
  const st=bake(group(legs,wool,mesh(tubeL([[-.15,.66,.30,.013],[-.08,.555,.355,.015],[0,.525,.37,.016],[.08,.555,.355,.015],[.15,.66,.30,.013]]),'#8a3f3a',{jit:.1}),mesh(loft([{y:-.075,rx:.058,rz:.058},{y:-.055,rx:.046,rz:.046},{y:0,rx:.036,rz:.036},{y:.022,rx:.012,rz:.012}],{n:7}),'#d9a443',{kind:'metal',at:[0,.50,.392]}),mesh(rock(.017,2,.1),'#7d5a24',{kind:'metal',at:[0,.422,.392]})));
  const B=(l,s)=>mesh(tubeL(l.map((p,i)=>[...p,i===l.length-1?0:s])),Y,{kind:'glow'}),fl=part([0,0,0],null,B([[.17,.60,.335],[.215,.54,.325],[.175,.505,.35],[.225,.42,.31]],.011),B([[-.20,.56,.32],[-.235,.50,.29],[-.20,.47,.32],[-.235,.40,.28]],.011),B([[.05,.945,.09],[.085,.885,.115],[.055,.865,.11],[.09,.795,.13]],.011));
  const e=eyes(.098,.075,.125,.042,'#ffc928',.66,-.05);
  const head=part([0,.76,.25],[.04,0,0],mesh(tube([[0,.03,-.07,.10],[0,.055,.01,.132],[0,.045,.09,.122],[0,-.005,.17,.082],[0,-.03,.225,.058],[0,-.035,.245,.03]],{n:8,k:6,jag:.02}),FACE,{jit:.09}),mesh(tube([[0,-.055,.10,.06],[0,-.075,.20,.034]],{n:6}),FACE2),
    mesh(plate([[-.032,-.10],[.032,-.10],[.05,.09],[0,.13],[-.05,.09]],.02,{bevel:.006}),ST0,{at:[0,.10,.155],rot:[-.98,0,0]}),mesh(geo([-.022,.012,0,.022,.012,0,0,-.016,0]),'#2a2030',{at:[0,-.008,.262],rot:[-.2,0,0]}),mesh(tubeL([[-.04,-.052,.218,.004],[0,-.062,.244,.005],[.04,-.052,.218,.004]]),'#2a2030'),
    ...SIDES.flatMap(s=>{const H=[],n=22;for(let i=0;i<=n;i++){const u=i/n,a=-.95+u*6.6,R=.125*(1-u*.66);H.push([s*(.168+sin(a)*R*.82+u*.035),.105+cos(a)*R,-.015-sin(a)*R*.35+u*.05,i===n?0:.052*(1-u*.76)*(i%3===0?1.15:.95)]);}
      return [mesh(tubeL(H,7),ST0,{jit:.12,seed:5+s}),mesh(tubeL(H.slice(6,10).map((p,i)=>[p[0]+s*(i%2?.012:-.008),p[1]+.01,p[2]+p[3]*1.0,i===3?0:.008])),Y,{kind:'glow'}),mesh(leaf([s*.10,.02,-.05],[s*.245,-.055,-.03],.042,[0,.5,1]),FACE,{seed:3}),mesh(leaf([s*.125,.012,-.035],[s*.225,-.045,-.018],.022,[0,.5,1]),'#c79aa0')];}),
    ...[[0,.175,.045,.062],[.055,.16,.0,.055],[-.055,.165,.0,.058],[0,.17,-.06,.065],[.0,.215,.0,.045]].map((p,i)=>w(p.slice(0,3),p[3],ST[i%3],30+i)),e);head.scale.setScalar(1.22);
  return {root:group(st,fl,tail,head),tick(t){const b=sin(t*1.9),g=glance(t,2),f=(t*.55)%3.1;st.scale.set(1+b*.008,1+b*.008,1+b*.01);fl.visible=f<.12||f>.2&&f<.42||t<.5;turn(head,g*-.14+b*.025,-g*.55+sin(t*.6)*.10*(1-g),g*.12+sin(t*.43)*.03);head.position.y=.76+b*.006;turn(tail,0,sin(t*7)*.35*Math.max(0,sin(t*.8)),0);e.scale.y=blink(t,1);}};}
export function build(){const p=lamb(),root=new THREE.Group();p.root.position.set(1.05,0,.42);p.root.rotation.y=-.42;p.root.scale.setScalar(1.02);root.add(p.root);p.tick(0);return {root,tick:p.tick};}
