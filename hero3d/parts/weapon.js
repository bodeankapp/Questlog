/* weapon pieces. build({kind,r,name,seed,colors,eq}) -> {add:{joint:[Mesh|Group]}, hide:[], tick(t), pose(J)}
   Every weapon is drawn standing up: the fist is at the origin, the business end points to +y, the broad side faces +z, thickness along z.
   pose() bends the arm so the fist reaches a point in the world (GRIP below) and then turns the weapon to a world direction,
   so a weapon always hangs the same way, whatever the rest of the pose is. */
import {HOLD} from '../body.js';
import {THREE,C,rng,loft,geo,plate,box,gem,rock,ring,mesh,group,place,bake} from '../kit.js';
import {fx} from '../fx.js';
export const KINDS=['sword','dagger','hammer','mace','kettlebell','axe','spear','staff','wand','bow','pen'];

/* colours per rarity: blade = broad faces, edge = sharpened bevel, guard = fittings, trim = small bands, wood = shafts, wrap = grip binding, gem = stone, lit = glow */
const PAL=[
 {blade:'#80858b',edge:'#c3c8cc',guard:'#666a70',trim:'#8b8f94',wood:C.wood,wrap:C.leather,gem:'#a9b0b6',lit:null},
 {blade:'#76876c',edge:'#d3dcc2',guard:'#8f7440',trim:'#a98a4c',wood:'#6b4a2c',wrap:'#5d6b3a',gem:'#63c04c',lit:null},
 {blade:'#4a83b8',edge:'#bfe3f7',guard:'#8fa3b5',trim:C.brass,wood:'#5a4436',wrap:'#34567c',gem:'#46b8ff',lit:'#8fdcff'},
 {blade:'#5b3a99',edge:'#b794f2',guard:'#a39bbb',trim:'#cfc6e2',wood:'#3f3152',wrap:'#2e2444',gem:'#b45cff',lit:'#d79bff'},
 {blade:'#efe0b8',edge:'#f0b83c',guard:'#e0a93a',trim:'#f4cf6a',wood:'#8c3b2a',wrap:'#a8412f',gem:'#38b6ff',lit:'#ffe07a'},
 {blade:'#2c2530',edge:'#8a3a22',guard:'#40353f',trim:'#9a4526',wood:'#2a2026',wrap:'#5c1f1a',gem:'#ff5a1c',lit:'#ff8a2a'}];

/* ---- shape helpers ---- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/* rows of points [x,y], one thickness per row (half depth): a sculpted plate, front and back. pick = which band between two rows */
function sheet(rows,th,pick){const v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<rows.length-1;i++){if(pick!=null&&pick!==i)continue;const A=rows[i],B=rows[i+1],s=th[i],e=th[i+1],n=A.length;
    for(let j=0;j<n-1;j++)[1,-1].forEach(k=>q([...A[j],s*k],[...B[j],e*k],[...B[j+1],e*k],[...A[j+1],s*k]));
    [0,n-1].forEach(j=>q([...A[j],s],[...B[j],e],[...B[j],-e],[...A[j],-s]));}
  return geo(v);}
/* blade from stations [y,left,right,halfThickness?]: flat middle + sharpened bevels. bend curves it sideways */
function blade(st,P,{y=0,len=1,t=.05,bend=0,mid=.52,kind='metal',seed=1,edge=P.edge,core=P.blade}={}){const R=st.map(([f,l,r,k])=>{const c=bend*f*f,m=(l+r)/2,yy=y+f*len,h=f>=1?.004:(k||t);return {y:yy,l:l+c,r:r+c,a:m+(l-m)*mid+c,b:m+(r-m)*mid+c,h};});
  const E=[],K=[],q=(o,a,b,c,d)=>o.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<R.length-1;i++){const p=R[i],n=R[i+1];[1,-1].forEach(s=>{q(E,[p.l,p.y,0],[n.l,n.y,0],[n.a,n.y,n.h*s],[p.a,p.y,p.h*s]);q(E,[p.b,p.y,p.h*s],[n.b,n.y,n.h*s],[n.r,n.y,0],[p.r,p.y,0]);q(K,[p.a,p.y,p.h*s],[n.a,n.y,n.h*s],[n.b,n.y,n.h*s],[p.b,p.y,p.h*s]);});}
  return [mesh(geo(E),edge,{kind,seed,jit:.10,grad:.10}),mesh(geo(K),core,{kind,seed:seed+1,jit:.12,grad:.12})];}
/* bar with a square section along a curve in the xy plane; w = half width (number or list), d = half depth */
function bar(pts,w,d,{cap=true}={}){const W=i=>Array.isArray(w)?w[i]:w,D=i=>Array.isArray(d)?d[i]:d,S=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,k=W(i),z=D(i);return [[p[0]+nx*k,p[1]+ny*k,z],[p[0]-nx*k,p[1]-ny*k,z],[p[0]-nx*k,p[1]-ny*k,-z],[p[0]+nx*k,p[1]+ny*k,-z]];});
  const v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<S.length-1;i++)for(let j=0;j<4;j++){const k=(j+1)%4;q(S[i][j],S[i+1][j],S[i+1][k],S[i][k]);}if(cap){q(...S[0]);q(...S[S.length-1]);}return geo(v);}
/* thin line lying on both faces at depth z: cracks, runes, inlays */
function line(pts,w,z){const v=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*w,ny=(b[0]-a[0])/l*w,k0=a[2]??1,k1=b[2]??1;[z,-z].forEach(s=>{const A=[a[0]+nx*k0,a[1]+ny*k0,s],B=[b[0]+nx*k1,b[1]+ny*k1,s],D=[b[0]-nx*k1,b[1]-ny*k1,s],E=[a[0]-nx*k0,a[1]-ny*k0,s];v.push(...A,...B,...D,...A,...D,...E);});}return geo(v);}
const mir=h=>[...h,...h.slice().reverse().filter(p=>Math.abs(p[0])>1e-6).map(p=>[-p[0],p[1]])];
const tube=(rs,n=6,o={})=>loft(rs.map(q=>({y:q[0],rx:q[1],rz:q[2]??q[1]})),{n,...o});
/* faceted lit stone: every facet its own brightness, so it still reads as cut */
function shine(g,color,o={}){const m=mesh(g,color,{kind:'glow',...o}),c=m.geometry.attributes.color,f=[1.25,.62,.95,.75,1.1,.55,.85,1.4];for(let i=0;i<c.count;i++){const k=f[Math.floor(i/3)%8],w=Math.max(0,k-1)*.5;c.setXYZ(i,Math.min(1,c.getX(i)*k+w),Math.min(1,c.getY(i)*k+w),Math.min(1,c.getZ(i)*k+w));}return m;}
const stone=(P,rad,h,o)=>P.lit?shine(gem(rad,h),P.gem,o):mesh(gem(rad,h),P.gem,{kind:'metal',jit:.2,...o});
const haze=(rad,color,f,o)=>mesh(new THREE.IcosahedronGeometry(rad,1),new THREE.Color(color).multiplyScalar(f),{kind:'haze',...o});
const live=o=>{o.userData.live=true;return o;};
/* wrapped grip: bulging turns of leather, thin cord between */
function grip(y0,y1,rad,P,{n=5,turns=4,color=P.wrap,cord=P.trim}={}){const R=[],d=(y1-y0)/turns;for(let i=0;i<turns;i++)R.push([y0+d*i,rad*.84],[y0+d*(i+.5),rad*1.08]);R.push([y1,rad*.84]);return [mesh(tube(R,n,{rot:.3}),color,{jit:.16,seed:turns}),...[y0,y1].map(y=>mesh(tube([[y-.018,rad*1.16],[y+.018,rad*1.16]],n,{rot:.3}),cord,{kind:'metal'}))];}
/* fire: gradient from hot yellow to dark red; each flame is a live group whose inner mesh flickers */
function flame(at,out,w,h,seed){const q=rng(seed+3),b=(q()-.5)*.6,m=mesh(loft([{y:-.05,rx:.55,rz:.4},{y:.22,rx:.95,rz:.6,x:b*.3},{y:.55,rx:.5,rz:.35,x:-b*.9},{y:1.08,rx:.02,rz:.02,x:b*1.6}].map(o=>({...o,rx:o.rx*w,rz:o.rz*w,x:(o.x||0)*w})),{n:4,rot:q()*3,cap:false}),'#fff',{kind:'glow'});
  const p=m.geometry.attributes.position,c=m.geometry.attributes.color,k=['#ffe27a','#ffa02e','#f4511a','#8e1d10'].map(x=>new THREE.Color(x)),o=new THREE.Color();for(let i=0;i<p.count;i++){const y=Math.min(.999,Math.max(0,p.getY(i)))*3,j=Math.floor(y);o.copy(k[j]).lerp(k[j+1],y-j);c.setXYZ(i,o.r,o.g,o.b);}
  m.scale.set(1,h,1);const g=live(group(m));g.position.set(...at);g.userData.out=out;g.userData.h=h;g.userData.ph=q()*6;return g;}
/* a few sparks that drift up and fade by shrinking */
function sparks(at,spread,n,color,seed,rise=spread*1.3+.25){const q=rng(seed),g=live(group());for(let i=0;i<n;i++){const m=shine(gem(.022+q()*.014,1.5),color,{seed:i});m.userData.p=[(q()-.5)*spread,q(),(q()-.5)*spread*.4,.25+q()*.2];g.add(m);}g.position.set(...at);g.userData.sparks=rise;return g;}
/* small angular runes, drawn as strokes */
const RUNE=[[[-1,-1],[-1,1],[1,.2]],[[-1,1],[0,0],[1,1]],[[0,-1],[0,1],[1,0]],[[-1,-.6],[0,1],[1,-.6]],[[-1,1],[1,.3],[-1,-.3],[1,-1]]];
const runes=(list,z,s,color,seed)=>list.map(([x,y],i)=>{const a=RUNE[(seed+i*2)%5];return mesh(line(a.map(p=>[x+p[0]*s*.6,y+p[1]*s]),s*.2,z),color,{kind:'glow'});});
const crack=(pts,w,z,P)=>[mesh(line(pts,w*2.1,z),'#a8300e',{kind:'glow'}),mesh(line(pts,w,z+.004),'#ffb13d',{kind:'glow'})];

/* ---- swords and daggers ---- */
/* cross guards: outline of the right half from top to bottom, mirrored */
function guard(r,P,y,w,seed){const S=(h,d=.11,c=P.guard)=>mesh(plate(mir(h),d,{bevel:.018}),c,{kind:'metal',at:[0,y,0],scale:[w,w,1],seed,jit:.13}),dia=(s,c,d)=>mesh(plate([[0,s*1.35],[s,0],[0,-s*1.35],[-s,0]],d,{bevel:.015}),c,{kind:'metal',at:[0,y,0]});
  const o=[];
  if(r===0)o.push(S([[0,.055],[.24,.045],[.25,.075],[.33,.07],[.33,-.07],[.25,-.075],[.24,-.045],[0,-.055]]),mesh(box(.12,.10,.15),P.trim,{kind:'metal',at:[0,y,0]}));
  if(r===1)o.push(S([[0,.07],[.13,.05],[.25,.10],[.32,.22],[.36,.05],[.24,-.06],[.10,-.05],[0,-.10]]),dia(.075,P.trim,.15));
  if(r===2)o.push(S([[0,.09],[.13,.09],[.34,.24],[.25,.05],[.40,-.02],[.22,-.06],[.24,-.19],[.09,-.09],[0,-.12]],.10,'#5f97c6'),dia(.105,P.trim,.15));
  if(r===3)o.push(S([[0,.08],[.14,.06],[.27,.13],[.31,.34],[.41,.14],[.33,-.03],[.36,-.15],[.20,-.08],[.07,-.08],[0,-.14]]),dia(.10,P.blade,.15));
  if(r===4){o.push(S([[0,.09],[.12,.07],[.24,.13],[.34,.10],[.40,.0],[.30,-.03],[.12,-.10],[0,-.15]],.10,'#9c3b2b'),mesh(bar([[-.40*w,y+.02],[-.24*w,y-.035],[0,y-.10],[.24*w,y-.035],[.40*w,y+.02]],[.006,.022,.026,.022,.006],.066),P.trim,{kind:'metal'}),dia(.12,P.trim,.16),dia(.09,'#8c3b2a',.175));}
  if(r===5)o.push(S([[0,.10],[.12,.07],[.22,.28],[.27,.10],[.44,.22],[.34,0],[.42,-.15],[.22,-.08],[.10,-.17],[0,-.12]],.12),dia(.115,P.trim,.16));
  if(r>0)[1,-1].forEach(s=>o.push(stone(P,.052+r*.004,1.35,{at:[0,y,s*.07],scale:[1,1,.62]})));
  return o;}
function pommel(r,P,y){return r===0?[mesh(tube([[y-.07,.05],[y,.075],[y+.06,.045]],6),P.guard,{kind:'metal'})]:[mesh(tube([[y+.01,.058],[y+.07,.05]],6),P.trim,{kind:'metal'}),stone(P,.066+r*.004,1.5,{at:[0,y-.055,0]})];}
const BROAD=[
 [[0,-.13,.13],[.24,-.13,.13],[.285,-.13,.075],[.33,-.13,.13],[.60,-.13,.125],[.63,-.09,.125],[.67,-.13,.125],[.84,-.135,.13],[1,.03,.03]],
 [[0,-.10,.10],[.07,-.16,.14],[.15,-.115,.115],[.58,-.17,.165],[.80,-.14,.14],[1,0,0]],
 [[0,-.10,.10],[.05,-.23,.23],[.17,-.135,.135],[.52,-.15,.15],[.72,-.215,.205],[1,.01,.01]],
 [[0,-.11,.11],[.10,-.16,.25],[.17,-.14,.14],[.36,-.16,.26],[.42,-.15,.15],[.60,-.17,.28],[.66,-.15,.17],[.84,-.10,.17],[1,.10,.10]],
 [[0,-.12,.12],[.09,-.20,.20],[.17,-.15,.15],[.66,-.175,.175],[.76,-.235,.235],[1,0,0]],
 [[0,-.13,.13],[.07,-.27,.22],[.15,-.16,.16],[.29,-.17,.29],[.36,-.16,.17],[.49,-.28,.18],[.56,-.16,.17],[.70,-.17,.27],[.77,-.16,.15],[1,-.03,-.03]]];
function sword({r,P,seed,name}){const n=name.toLowerCase(),q=rng(seed),v=/katana/.test(n)?'katana':/sab(er|re)/.test(n)?'saber':/rapier/.test(n)?'rapier':'broad',y0=.24,o=[],fl=[],sd=seed%97;let len=[1.14,1.18,1.24,1.26,1.46,1.32][r]*(.98+q()*.04),t=.05,bend=0,st,flip=q()<.5?-1:1;
  if(v==='broad'){{const w=[1.2,1.2,1.15,1.1,1.14,1.08][r];st=BROAD[r].map(([f,a,b])=>flip>0?[f,a*w,b*w]:[f,-b*w,-a*w]);};if(r===3)bend=-.10*flip;}
  if(v==='katana'){len*=1.04;bend=.33;const w=.078+r*.005;st=[[0,-w,w],[.2,-w,w],[.45,-w,w],[.68,-w,w],[.86,-w*.95,w],[1,-w*.7,-w*.7]];if(r>=3)st.splice(2,0,[.27,-w*2.1,w],[.33,-w,w]);if(r===5)st.splice(5,0,[.52,-w*2.2,w],[.58,-w,w]);}
  if(v==='saber'){bend=.33;const w=.10+r*.005;st=[[0,-w*.8,w*.8],[.25,-w*.85,w],[.52,-w,w*1.25],[.74,-w*1.35,w*1.6],[.80,-w*.9,w*1.55],[1,-w*.2,-w*.2]];if(r>=3)st.splice(2,0,[.30,-w*2,w*1.05],[.37,-w*.9,w*1.1]);if(r===5)st.splice(1,0,[.10,-w*.9,w*1.9],[.16,-w*.9,w]);}
  if(v==='rapier'){len*=1.03;const w=.062+r*.004;st=[[0,-w,w],[.06,-w*(1+r*.3),w*(1+r*.3)],[.15,-w,w],[.7,-w*.8,w*.8],[1,0,0]];t=.042;if(r>=3)st.splice(3,0,[.36,-w*2,w*2],[.44,-w,w]);}
  o.push(...blade(st,P,{y:y0,len,t,bend,seed:sd,mid:v==='rapier'?.45:v==='katana'?.4:r===4?.62:.54}));
  const X=f=>bend*f*f,Yb=f=>y0+f*len;
  /* inlays: fuller, runes, shining heart, cracks */
  if(r<=2&&v!=='rapier')o.push(mesh(line([[X(.06),Yb(.06),.5],[X(.3),Yb(.3)],[X(.55),Yb(.55)],[X(.72),Yb(.72),.1]],r===0?.016:.02,t+.004),r===2?P.lit:r===1?'#4d5c40':'#585d63',{kind:r===2?'glow':'matte'}));
  if(r===3)o.push(...runes([.14,.27,.40,.53,.66].map(f=>[X(f),Yb(f)]),t+.005,v==='rapier'?.022:.04,P.lit,sd));
  if(r===4)o.push(mesh(line([[X(.05),Yb(.05),.3],[X(.16),Yb(.16)],[X(.45),Yb(.45),.8],[X(.62),Yb(.62),1.2],[X(.82),Yb(.82),.05]],v==='broad'?.058:.026,t+.004),'#2f8fe0',{kind:'glow'}),mesh(line([[X(.12),Yb(.12),.2],[X(.45),Yb(.45),.8],[X(.76),Yb(.76),.1]],v==='broad'?.022:.010,t+.009),'#c8f1ff',{kind:'glow'}));
  if(r===5){const w=v==='broad'?1:.45;o.push(...crack([[0,.03,.6],[.05*w,.16],[-.05*w,.28],[.04*w,.42,1.2],[-.03*w,.55],[.04*w,.70],[-.01,.90,.1]].map(([x,f,k])=>[x+X(f),Yb(f),k??1]),v==='broad'?.017:.011,t+.005,P));
    st.filter((s,i)=>i&&s[0]>.05&&s[0]<.95).slice(0,7).forEach(([f,a,b],i)=>{const s=Math.abs(a)>Math.abs(b)?-1:Math.abs(b)>Math.abs(a)?1:i%2?1:-1;fl.push(flame([(s>0?b*.72:a*.72)+X(f),Yb(f),0],[s,.35,0],.07,.24+(i%3)*.05,sd+i));});fl.push(flame([X(.93),Yb(.92),0],[0,1,0],.06,.26,sd+9),sparks([0,Yb(.5),0],.5,4,'#ffb040',sd));}
  /* hilt */
  if(v==='katana')o.push(mesh(tube([[y0-.045,.16],[y0-.02,.185],[y0+.015,.185],[y0+.04,.15]],r>=3?6:8,{jag:r===5?.12:0}),P.guard,{kind:'metal'}),mesh(tube([[y0+.03,.10,.06],[y0+.10,.095,.058]],6),P.trim,{kind:'metal'}),...(r?[-1,1].map(s=>stone(P,.045,1.2,{at:[.10*s,y0,.13],scale:[1,1,.6]})):[]));
  else if(v==='rapier')o.push(mesh(loft([{y:y0-.10,rx:.19,rz:.19},{y:y0-.01,rx:.16,rz:.16},{y:y0+.05,rx:.05,rz:.05}],{n:8,cap:false}),P.guard,{kind:'metal',jit:.16}),...guard(r,P,y0-.02,.85,sd));
  else o.push(...guard(r,P,y0,v==='saber'?.8:.92+r*.02,sd));
  if(v==='saber'||v==='rapier')o.push(mesh(bar([[.20,y0-.04],[.235,.05],[.20,-.18],[.05,-.30]],[.03,.036,.03,.022],.028),P.guard,{kind:'metal'}));
  if(v==='saber'&&r)o.push(mesh(tube([[-.02,.085],[.02,.085]],8),P.trim,{kind:'metal',at:[0,y0,.09],rot:[Math.PI/2,0,0]}));
  o.push(...grip(-.28,.17,.058,P,{turns:5}),...pommel(r,P,-.34));
  return {o,fl,hold:GRIP.sword};}
function dagger({r,P,seed}){const q=rng(seed),sd=seed%89,y0=.20,len=[.56,.60,.64,.68,.80,.74][r],o=[],fl=[],t=.042,S=[
   [[0,-.095,.095],[.42,-.095,.10],[.50,-.095,.055],[.57,-.095,.10],[.75,-.085,.10],[1,.05,.05]],[[0,-.08,.08],[.2,-.12,.12],[.55,-.085,.085],[.72,-.095,.095],[1,0,0]],[[0,-.08,.08],[.12,-.19,.19],[.28,-.10,.10],[.66,-.13,.13],[1,0,0]],
   [[0,-.09,.09],[.16,-.12,.22],[.27,-.11,.11],[.5,-.13,.23],[.60,-.12,.13],[.82,-.09,.13],[1,.09,.09]],[[0,-.09,.09],[.14,-.18,.18],[.28,-.11,.11],[.62,-.165,.165],[1,0,0]],[[0,-.10,.10],[.12,-.23,.18],[.24,-.12,.12],[.42,-.13,.23],[.52,-.13,.13],[.68,-.21,.14],[.77,-.11,.11],[1,0,0]]][r],bend=r===3?-.10:r===0?.02:0;
  o.push(...blade(S,P,{y:y0,len,t,bend,seed:sd}),...guard(r,P,y0,.70,sd),...grip(-.17,.14,.052,P,{turns:4}),...pommel(r,P,-.22));
  if(r===2)o.push(mesh(line([[0,.28,.4],[0,.5],[0,.7,.1]],.024,t+.005),P.lit,{kind:'glow'}));if(r===3)o.push(...runes([[0,.36],[-.02,.50],[-.04,.63]],t+.005,.036,P.lit,sd));
  if(r===4)o.push(mesh(line([[0,.26,.2],[0,.40],[0,.62,.9],[0,.80,.1]],.045,t+.005),'#2f8fe0',{kind:'glow'}),mesh(line([[0,.32,.2],[0,.55],[0,.74,.1]],.016,t+.01),'#c8f1ff',{kind:'glow'}));
  if(r===5){o.push(...crack([[0,.24,.6],[.04,.36],[-.04,.48],[.03,.62],[0,.80,.1]],.015,t+.005,P));[[.15,.42],[-.15,.62],[.09,.75],[-.17,.30]].forEach(([x,y],i)=>fl.push(flame([x*.8,y,0],[Math.sign(x),.4,0],.06,.22+(i%2)*.05,sd+i)));fl.push(flame([0,.86,0],[0,1,0],.055,.22,sd+8),sparks([0,.6,0],.4,3,'#ffb040',sd));}
  return {o,fl,hold:GRIP.dagger};}

/* ---- shafts ---- */
const shaft=(y0,y1,rad,P,{n=6,jag=0,seed=1,k=5,taper=1}={})=>mesh(loft(Array.from({length:k},(_,i)=>{const f=i/(k-1);return {y:y0+(y1-y0)*f,rx:rad*(1+(taper-1)*f),rz:rad*(1+(taper-1)*f),x:jag?Math.sin(i*2.1+seed)*jag:0};}),{n,rot:.2,seed}),P.wood,{jit:.16,seed,kind:P===PAL[5]?'metal':'matte'});
const band=(y,rad,h,c,n=6)=>mesh(tube([[y-h/2,rad*.94],[y,rad*1.08],[y+h/2,rad*.94]],n,{rot:.2}),c,{kind:'metal'});
const butt=(y,rad,P,r)=>r<1?band(y+.03,rad*1.25,.09,P.guard):mesh(tube([[y-.10,.012],[y-.02,rad*1.5],[y+.07,rad*1.25]],6),r>3?P.guard:P.trim,{kind:'metal'});
/* chamfered block along x, used for hammer heads */
const cham=(w,d,c)=>[[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c],[-w+c,-d],[w-c,-d],[w,-d+c]];
const block=(rs)=>{const g=loft(rs.map(([x,h,d,c])=>({y:x,pts:cham(h,d,c??.05)})));g.rotateZ(-Math.PI/2);return g;};
function hammer({r,P,seed}){const q=rng(seed),sd=seed%83,o=[],fl=[],y=1.12,h=[.19,.20,.205,.215,.25,.23][r],d=h*.92,L=[.33,.34,.355,.36,.41,.37][r],M=(g,c,k={})=>o.push(mesh(g,c,{kind:'metal',jit:.13,seed:sd,at:[0,y,0],...k}));
  o.push(shaft(-.58,y+.1,.05,P,{k:5}),...grip(.20,.48,.060,P,{turns:3}),...grip(-.30,-.02,.060,P,{turns:3}),butt(-.60,.055,P,r));
  const face=(s,col,hh=h,l=L)=>M(block(s>0?[[.13,hh*.72,d*.72],[.19,hh*.78,d*.78],[.225,hh,d],[l-.035,hh*1.04,d*1.04],[l,hh*.90,d*.90]]:[[-l,hh*.90,d*.90],[-l+.035,hh*1.04,d*1.04],[-.225,hh,d],[-.19,hh*.78,d*.78],[-.13,hh*.72,d*.72]]),col,{seed:sd+s});
  const rim=(s,x,col,k=1.09)=>M(block([[s*x-.022,h*k,d*k],[s*x+.022,h*k,d*k]]),col);
  if(r===0){M(block([[-L,h*.86,d*.86],[-L+.05,h*1.0,d],[-.10,h*.97,d*.95],[.02,h*.88,d*.9],[.12,h,d],[L-.07,h*1.02,d],[L,h*.80,d*.84]]),'#7f8387',{jit:.2});M(block([[-.21,h*1.07,d*1.07],[-.15,h*1.07,d*1.07]]),P.guard);M(block([[.15,h*1.07,d*1.07],[.21,h*1.07,d*1.07]]),P.guard);
    o.push(mesh(box(.10,h*2.25,d*2.2),P.wrap,{at:[0,y,0],rot:[0,0,.35],jit:.18}),mesh(box(.09,h*2.25,d*2.24),C.leatherDark,{at:[0,y,0],rot:[0,0,-.38],jit:.18}));}
  if(r>0){[1,-1].forEach(s=>{if(r===3&&s>0)return;face(s,r===5?P.blade:r===4?P.blade:r===1?'#6f7f66':r===3?P.blade:'#4f7ba6');});M(block([[-.15,h*.82,d*.84],[-.09,h*1.06,d*1.08],[.09,h*1.06,d*1.08],[.15,h*.82,d*.84]]),P.guard);}
  if(r===1){[1,-1].forEach(s=>rim(s,.29,P.trim,1.07));}
  if(r===2){[1,-1].forEach(s=>{rim(s,.24,P.trim,1.07);rim(s,.325,P.trim,1.08);});M(tube([[h,.07],[h+.05,.085],[h+.17,.01]],6),P.trim);}
  if(r===3){/* one crushing face, one curved claw */M(sheet([[[.12,.17],[.12,0],[.12,-.17]],[[.27,.13],[.27,-.02],[.25,-.15]],[[.38,.0],[.37,-.09],[.33,-.18]],[[.40,-.20],[.395,-.22],[.385,-.24]]],[.15,.12,.07,.01]),P.blade,{jit:.16});rim(-1,.24,P.guard,1.08);rim(-1,.335,P.guard,1.08);rim(1,.145,P.guard,.95);M(tube([[h,.075],[h+.06,.09],[h+.24,.01]],5),P.guard);o.push(...runes([[-.29,y]],d*1.0+.012,.075,P.lit,sd));}
  if(r===4){[1,-1].forEach(s=>{rim(s,.24,P.guard,1.08);rim(s,.35,P.guard,1.09);});M(tube([[h,.09],[h+.05,.11],[h+.10,.05],[h+.25,.01]],6),P.trim);[1,-1].forEach(s=>M(sheet([[[s*.08,h*.95],[s*.16,h*.98]],[[s*.12,h+.11],[s*.20,h+.05]],[[s*.23,h+.20],[s*.24,h+.18]]],[.05,.035,.008]),P.trim));}
  if(r===5){[1,-1].forEach(s=>{rim(s,.35,P.trim,1.07);[[.20,.16],[.30,.12]].forEach(([x,k])=>M(sheet([[[s*x-.05,h*.95],[s*x+.05,h*.95]],[[s*x+s*.02-.004,h+k],[s*x+s*.02+.004,h+k]]],[.09,.005]),P.guard));
      o.push(...crack([[s*.21,y+h*.7,.5],[s*.30,y+h*.25],[s*.24,y-h*.1],[s*.33,y-h*.7,.3]],.014,d*1.04+.008,P));});[-.33,-.17,0,.17,.33].forEach((x,i)=>fl.push(flame([x,y+h*.85,0],[x*.8,1,0],.085,[.25,.20,.32,.20,.25][i],sd+i)));fl.push(flame([-.35,y-.05,0],[-.7,1,0],.07,.20,sd+7),sparks([0,y,0],.45,4,'#ffb040',sd,.72));}
  if(r>0)[1,-1].forEach(s=>o.push(mesh(plate([[0,.13],[.10,0],[0,-.13],[-.10,0]],.03,{bevel:.01}),r===4?'#8c3b2a':P.guard,{kind:'metal',at:[0,y,s*(d*1.09+.005)]}),stone(P,.07+r*.004,1.3,{at:[0,y,s*(d*1.09+.02)],scale:[1,1,.6]})));
  return {o,fl,hold:GRIP.hammer};}
function mace({r,P,seed}){const sd=seed%79,o=[],fl=[],y=.80;o.push(shaft(-.38,y,.045,P,{k:4}),...grip(-.28,.20,.060,P,{turns:5}),butt(-.38,.05,P,r),band(.52,.065,.07,P.trim));
  const core=[.17,.155,.155,.16,.185,.17][r];o.push(mesh(tube([[y-.20,.07],[y-.12,core*.9],[y,core*1.08],[y+.12,core*.85],[y+.20,.06]],8,{jag:r?0:.05,seed:sd}),r===4?'#9c3b2b':r===5?P.blade:r===0?'#777b80':P.guard,{kind:'metal',jit:.16}));
  const F=[null,[[.10,-.20],[.25,-.06],[.27,.07],[.10,.20]],[[.10,-.22],[.24,-.10],[.30,.03],[.22,.09],[.20,.20],[.08,.23]],[[.10,-.22],[.24,-.17],[.23,-.05],[.35,.03],[.23,.09],[.25,.24],[.08,.20]],[[.10,-.27],[.30,-.17],[.28,-.05],[.41,.05],[.29,.13],[.24,.32],[.08,.24]],[[.10,-.22],[.31,-.20],[.24,-.07],[.38,.02],[.25,.08],[.31,.26],[.08,.22]]][r];
  if(r===0)[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[.7,.55,.6],[-.7,.55,.6],[.7,-.5,.6],[-.7,-.5,.6],[.6,.5,-.7],[-.6,-.5,-.7]].forEach((d,i)=>{const v=V(...d).normalize(),m=mesh(tube([[0,.05],[.12,.006]],4),P.edge,{kind:'metal',seed:i});m.position.copy(v).multiplyScalar(.155).add(V(0,y,0));m.quaternion.setFromUnitVectors(V(0,1,0),v);o.push(m);});
  else for(let i=0;i<6;i++){const a=i*Math.PI/3,c=r===4?(i%2?P.guard:P.blade):i%2&&r>2?P.trim:P.blade;o.push(mesh(sheet([F.map(p=>[p[0]*.55,p[1]]),F.map(p=>[p[0]*.8,p[1]]),F],[.04,.035,.004],0),c,{kind:'metal',at:[0,y,0],rot:[0,a,0],seed:i}),mesh(sheet([F.map(p=>[p[0]*.8,p[1]]),F],[.035,.004]),P.edge,{kind:'metal',at:[0,y,0],rot:[0,a,0],seed:i+7}));}
  if(r>0)o.push(band(y-.23,.085,.08,P.trim),mesh(tube([[y+.19,.075],[y+.25,.06],[y+(r>2?.42:.34),.008]],6),P.trim,{kind:'metal'}));
  if(r>=2)[Math.PI/6,Math.PI/2,Math.PI*5/6].forEach(a=>o.push(stone(P,.06,1.5,{at:[Math.cos(a)*core*1.02,y,Math.sin(a)*core*1.02]})));
  if(r===4)o.push(mesh(ring(.30,.018,{n:12,m:4}),P.trim,{kind:'metal',at:[0,y+.02,0],rot:[Math.PI/2,0,0]}));
  if(r===5){for(let i=0;i<6;i++){const a=i*Math.PI/3+.5;fl.push(flame([Math.cos(a)*.20,y+.05+(i%2)*.10,Math.sin(a)*.20],[Math.cos(a)*.6,1,Math.sin(a)*.4],.08,.30+(i%3)*.05,sd+i));}fl.push(sparks([0,y+.2,0],.5,4,'#ffb040',sd));}
  return {o,fl,hold:GRIP.mace};}
/* a flail with a kettlebell on the chain; the chain part always hangs straight down and swings a little */
function kettlebell({r,P,seed}){const sd=seed%73,o=[],fl=[],y=.72,b=[],R=[.215,.215,.225,.23,.25,.235][r],K=-.58,body=r===0?'#5a5e64':r===1?'#65745a':P.blade;
  o.push(shaft(-.34,y,.05,P,{k:4}),...grip(-.24,.20,.062,P,{turns:5}),butt(-.34,.055,P,r),band(y-.10,.07,.07,P.trim),mesh(tube([[y-.04,.075],[y+.05,.08],[y+.10,.04]],6),P.guard,{kind:'metal'}));
  if(r>2)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.05,y-.03],[s*.05,y+.06]],[[s*.17,y+.05],[s*.15,y+.09]],[[s*.19,y+.19],[s*.185,y+.19]]],[.04,.03,.005]),P.trim,{kind:'metal'})));
  const link=(yy,k)=>mesh(ring(.062,.021,{n:5,m:3}),k%2?P.edge:P.trim,{kind:'metal',at:[0,yy,0],rot:[0,k%2?1.25:.15,0],scale:[.85,1.25,1]});
  [-.03,-.14,-.25,-.36].forEach((yy,k)=>b.push(link(yy,k)));
  const hd=[[-.13,K+.02],[-.15,K+.11],[-.09,K+.19],[.09,K+.19],[.15,K+.11],[.13,K+.02]];
  b.push(mesh(bar(hd,.036,.04),r>=4?P.guard:P.edge,{kind:'metal'}),mesh(tube([[K-.40,R*.68],[K-.34,R*.93],[K-.20,R*1.08],[K-.07,R*.90],[K+.03,R*.50]],8,{rot:.39,jag:r?0:.03}),body,{kind:'metal',jit:.15,seed:sd}));
  if(r>0)b.push(mesh(tube([[K-.225,R*1.13],[K-.175,R*1.13]],8,{rot:.39}),P.trim,{kind:'metal'}));
  if(r===0)b.push(mesh(line([[-.07,K-.13],[.07,K-.13]],.018,R*1.08),P.edge),mesh(line([[0,K-.13],[-.03,K-.28]],.018,R*1.09),P.edge));
  if(r>0)[1,-1].forEach(s=>b.push(mesh(plate([[0,.12],[.10,0],[0,-.12],[-.10,0]],.04,{bevel:.012}),r===4?'#8c3b2a':P.guard,{kind:'metal',at:[0,K-.20,s*R*1.10]}),stone(P,.066,1.3,{at:[0,K-.20,s*(R*1.10+.02)],scale:[1,1,.6]})));
  if(r>=2)(r===2?[0,Math.PI]:[0,Math.PI,.62,-.62,Math.PI-.62,Math.PI+.62]).forEach((a,i)=>{const m=mesh(tube([[0,.055],[r===2?.08:.10,.006]],4),r===4?P.trim:P.edge,{kind:'metal',seed:i});m.position.set(Math.cos(a)*R*1.05,K-.20+Math.sin(a)*R*.95,0);m.rotation.z=a-Math.PI/2;b.push(m);});
  if(r===3)b.push(...runes([[-.115,K-.09],[.115,K-.09]],R*.98,.035,P.lit,sd));
  const F=[];if(r===5){b.push(...[1,-1].flatMap(s=>crack([[s*.09,K-.06,.5],[s*.14,K-.14],[s*.10,K-.24],[s*.13,K-.33,.4]],.011,R*.99,P)));[[-.21,-.10,-.7],[.21,-.10,.7],[-.13,.0,-.4],[.13,0,.4],[0,.10,0]].forEach(([x,yy,k],i)=>F.push(flame([x,K+yy,-.04],[k,1,0],.08,.26+(i%2)*.06,sd+i)));F.push(sparks([0,K,0],.5,3,'#ffb040',sd));}
  const hang=live(group(bake(group(...b)),...F));hang.position.set(0,y+.09,0);return {o,fl,hang,b,swing:F,hold:GRIP.flail};}
/* axe blades: rows from the shaft out to the cutting edge; s = side */
function axeHead(r,P,y,s,k,sd){const S=[[[[.03,.12],[.03,0],[.03,-.10]],[[.20,.17],[.21,.0],[.20,-.17]],[[.29,.24],[.33,.02],[.28,-.27]]],
   [[[.03,.13],[.03,.03],[.03,-.06],[.03,-.12]],[[.18,.19],[.22,.06],[.22,-.10],[.17,-.24]],[[.26,.30],[.345,.08],[.335,-.14],[.22,-.38]]],
   [[[.04,.13],[.04,.04],[.04,-.04],[.04,-.13]],[[.19,.23],[.25,.08],[.25,-.08],[.19,-.23]],[[.24,.38],[.36,.12],[.36,-.12],[.24,-.38]]],
   [[[.04,.13],[.04,.05],[.04,-.04],[.04,-.13]],[[.17,.24],[.23,.09],[.25,-.10],[.19,-.27]],[[.30,.46],[.31,.14],[.38,-.10],[.20,-.44]]],
   [[[.04,.15],[.04,.05],[.04,-.05],[.04,-.15]],[[.17,.27],[.26,.10],[.26,-.10],[.17,-.27]],[[.21,.46],[.38,.15],[.38,-.15],[.21,-.46]]],
   [[[.04,.15],[.04,.08],[.04,0],[.04,-.07],[.04,-.15]],[[.17,.27],[.25,.13],[.21,.01],[.26,-.12],[.17,-.27]],[[.27,.50],[.38,.18],[.28,.02],[.385,-.16],[.20,-.46]]]][r].map(a=>a.map(p=>[p[0]*s*k,p[1]*k]));
  return [mesh(sheet(S.slice(0,2),[.075,.04]),r===1?'#6f7f66':P.blade,{kind:'metal',at:[0,y,0],seed:sd,jit:.15}),mesh(sheet(S.slice(1),[.04,.004]),['#a3a8ac','#a9b596','#93c4e2'][r]||P.edge,{kind:'metal',at:[0,y,0],seed:sd+2,jit:.10})];}
function axe({r,P,seed}){const sd=seed%71,o=[],fl=[],y=1.12,dbl=r>=2;o.push(shaft(-.58,y+.16,.047,P,{k:6,jag:r===0?.008:0,seed:sd}),...grip(.20,.48,.060,P,{turns:3}),...grip(-.30,-.02,.060,P,{turns:3}),butt(-.60,.05,P,r));
  o.push(...axeHead(r,P,y,-1,r===4?1.14:1,sd));if(dbl)o.push(...axeHead(r,P,y,1,r===3?.72:r===4?1.14:.96,sd+5));else o.push(mesh(sheet([[[.03,.08],[.03,-.08]],[[.14,.07],[.14,-.06]],[[.22,.01],[.22,-.02]]],[.07,.055,.02]),P.guard,{kind:'metal',at:[0,y,0]}));
  o.push(mesh(box(.13,.27,.16,{top:.85}),r===0?P.guard:r===5?P.guard:r===4?P.guard:P.trim,{kind:'metal',at:[0,y,0]}),band(y-.24,.062,.07,P.trim));
  if(r===0)o.push(mesh(box(.14,.05,.17),P.wrap,{at:[0,y-.05,0],rot:[0,0,.3]}),mesh(box(.14,.05,.17),P.wrap,{at:[0,y+.05,0],rot:[0,0,-.3]}));
  if(r>0)[1,-1].forEach(s=>o.push(stone(P,.066,1.4,{at:[0,y,s*.085],scale:[1,1,.6]})));
  if(r>=2)o.push(mesh(tube([[y+.13,.06],[y+.19,.07],[y+[0,0,.32,.38,.42,.40][r],.006]],r===5?4:6),r===4?P.trim:P.edge,{kind:'metal'}));
  if(r===2)o.push(mesh(line([[-.09,y+.10],[-.20,y+.13],[-.225,y],[-.20,y-.13],[-.09,y-.10]],.012,.062),P.lit,{kind:'glow'}),mesh(line([[.09,y+.10],[.20,y+.13],[.225,y],[.20,y-.13],[.09,y-.10]],.012,.062),P.lit,{kind:'glow'}));
  if(r===3)o.push(...runes([[-.17,y+.10],[-.18,y-.09]],.066,.05,P.lit,sd),...runes([[.13,y]],.066,.045,P.lit,sd+1));
  if(r===4){[1,-1].forEach(s=>o.push(mesh(line([[s*.09,y+.13],[s*.17,y+.19],[s*.23,y+.05],[s*.23,y-.05],[s*.17,y-.19],[s*.09,y-.13]],.016,.066),'#c98a1e',{kind:'metal'}),mesh(plate([[0,.07],[.045,0],[0,-.07],[-.045,0]],.13),'#38b6ff',{kind:'glow',at:[s*.15,y,0]})));}
  if(r===5){[1,-1].forEach(s=>o.push(...crack([[s*.08,y+.08,.5],[s*.15,y+.13],[s*.17,y+.02],[s*.13,y-.08],[s*.21,y-.17,.3]],.012,.068,P)));[[-.30,.36,-.3],[.29,.34,.3],[-.34,.06,-.5],[.34,.06,1],[-.20,.20,-.2],[.19,.20,.2]].forEach(([x,yy,k],i)=>fl.push(flame([x*.93,y+yy*.9,0],[k,1,0],.075,.26+(i%2)*.05,sd+i)));fl.push(sparks([0,y,0],.45,4,'#ffb040',sd,.7));}
  return {o,fl,hold:GRIP.axe};}

/* ---- long weapons, planted on the ground. y 0 is the fist; the ground is at -GRIP.spear.at[1] ---- */
function spear({r,P,seed,name,colors}){const n=name.toLowerCase(),sd=seed%67,o=[],fl=[],lance=/lance/.test(n),hi=/highlighter/.test(n),G=-GRIP.spear.at[1]+.04,t=.05;
  if(lance){/* tapering jousting lance with a big hand shield */const c2=r===4?P.guard:r===5?P.trim:r===0?C.linen:P.trim,R=k=>.135-.095*k;
    o.push(shaft(G+.08,-.10,.075,P,{k:3}),butt(G+.10,.075,P,Math.max(1,r)),...grip(-.16,.16,.066,P,{turns:4}),band(-.62,.095,.09,P.trim),mesh(loft([{y:.17,rx:.27,rz:.27},{y:.21,rx:.275,rz:.275},{y:.36,rx:.14,rz:.14}],{n:8}),P.guard,{kind:'metal',jit:.16}));
    for(let i=0;i<5;i++)o.push(mesh(tube([[.30+i*.235,R(i/5)],[.30+(i+1)*.235,R((i+1)/5)]],6,{rot:i*.35}),i%2?c2:r===5?P.blade:r===4?P.blade:r===0?P.wood:P.blade,{jit:.14,seed:i,kind:r>1?'metal':'matte'}));
    const tip=hi?(r===5?'#ff9a2e':'#e8ff4a'):null;if(hi)o.push(mesh(tube([[1.44,.075],[1.56,.085]],6),P.guard,{kind:'metal'}),shine(loft([{y:1.56,pts:[[-.06,-.05],[.06,-.05],[.06,.05],[-.06,.05]]},{y:1.66,pts:[[-.06,-.05],[.06,-.05],[.06,.05],[-.06,.05]]},{y:1.80,pts:[[-.06,-.03],[-.02,-.03],[-.02,.03],[-.06,.03]]}]),tip));
    else o.push(...blade([[0,-.05,.05],[.25,-.10-r*.008,.10+r*.008],[1,0,0]],P,{y:1.42,len:.34+r*.015,t:.05}));
    if(r>0)for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;o.push(stone(P,.042,1.3,{at:[Math.cos(a)*.23,.27,Math.sin(a)*.23]}));}
    if(r>=3)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.13,.25],[s*.24,.20]],[[s*.27,.36],[s*.33,.28]],[[s*.33,.58],[s*.335,.58]]],[.04,.03,.004]),r===4?P.trim:P.edge,{kind:'metal'})));
    if(r===5){[[.10,.55],[-.09,.85],[.07,1.1],[-.05,1.32],[.24,.34],[-.24,.34]].forEach(([x,y],i)=>fl.push(flame([x,y,0],[x*4,1,0],.075,.26+(i%2)*.06,sd+i)));fl.push(sparks([0,1.1,0],.4,4,'#ffb040',sd));}
    return {o,fl,hold:GRIP.spear,lock:true};}
  const y=1.02;o.push(shaft(G+.08,y+.1,.044,P,{k:7,jag:r===0?.012:0,seed:sd}),butt(G+.10,.046,P,Math.max(1,r)),...grip(-.17,.17,.056,P,{turns:4}),band(y-.10,.062,.09,P.trim),band(-.80,.056,.06,P.trim),band(.62,.054,.05,P.trim));
  const S=[[[0,-.06,.06],[.22,-.13,.12],[.5,-.115,.115],[.55,-.115,.065],[.61,-.10,.10],[1,.01,.01]],[[0,-.06,.06],[.25,-.14,.14],[.45,-.12,.12],[1,0,0]],[[0,-.07,.07],[.14,-.20,.20],[.27,-.11,.11],[.55,-.145,.145],[1,0,0]],
    [[0,-.07,.07],[.16,-.13,.21],[.26,-.11,.12],[.44,-.13,.21],[.54,-.12,.13],[.8,-.08,.12],[1,.05,.05]],[[0,-.08,.08],[.12,-.15,.15],[.24,-.11,.11],[.58,-.17,.17],[1,0,0]],[[0,-.08,.08],[.12,-.21,.16],[.22,-.12,.12],[.36,-.13,.22],[.45,-.12,.13],[.60,-.20,.14],[.68,-.11,.11],[1,0,0]]][r],len=[.50,.54,.60,.64,.80,.68][r];
  o.push(...blade(S,P,{y,len,t,seed:sd}));
  if(r===0)o.push(...[0,1,2].map(i=>mesh(tube([[y-.13+i*.05,.066],[y-.10+i*.05,.066]],6,{rot:i}),C.linen,{jit:.2})));
  if(r===1)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.04,y-.06],[s*.04,y+.04]],[[s*.17,y+.01],[s*.15,y+.05]],[[s*.21,y+.12],[s*.205,y+.12]]],[.035,.03,.005]),P.trim,{kind:'metal'})));
  if(r===2)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.04,y-.10],[s*.04,y+.03]],[[s*.19,y-.05],[s*.17,y+.04]],[[s*.30,y+.17],[s*.295,y+.17]]],[.04,.032,.005]),'#5f97c6',{kind:'metal'})));
  if(r===3)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.04,y-.12],[s*.04,y+.0]],[[s*.22,y-.08],[s*.18,y+.03]],[[s*.33,y+.10],[s*.26,y+.11]],[[s*.30,y+.36],[s*.295,y+.36]]],[.04,.035,.028,.004]),P.guard,{kind:'metal'})));
  if(r===4)[1,-1].forEach(s=>[[.30,.32],[.34,.18],[.30,.04]].forEach(([x,yy],i)=>o.push(mesh(sheet([[[s*.04,y-.12+i*-.02],[s*.04,y-.02-i*.03]],[[s*x*.6,y+yy*.35-.06],[s*x*.55,y+yy*.35+.02]],[[s*x,y+yy],[s*x*.99,y+yy]]],[.04,.032,.005]),i%2?P.trim:P.guard,{kind:'metal'}))));
  if(r===5)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.04,y-.12],[s*.04,y+.02]],[[s*.20,y-.12],[s*.17,y+.0]],[[s*.34,y+.12],[s*.33,y+.12]]],[.045,.035,.004]),P.guard,{kind:'metal'}),mesh(sheet([[[s*.04,y-.20],[s*.04,y-.12]],[[s*.23,y-.28],[s*.23,y-.27]]],[.04,.004]),P.trim,{kind:'metal'})));
  if(r>0)[1,-1].forEach(s=>o.push(stone(P,.058,1.4,{at:[0,y,s*.06],scale:[1,1,.7]})));
  if(r===2)o.push(mesh(line([[0,y+.14,.5],[0,y+.32],[0,y+.48,.1]],.02,t+.005),P.lit,{kind:'glow'}));if(r===3)o.push(...runes([[.01,y+.19],[.01,y+.31],[.02,y+.43]],t+.005,.036,P.lit,sd));if(r===4)o.push(mesh(line([[0,y+.14,.2],[0,y+.26],[0,y+.42,.9],[0,y+.56,.1]],.042,t+.005),'#2f8fe0',{kind:'glow'}));
  /* war pennant in the player's own colour */
  if(r>=1&&r<5)o.push(mesh(sheet([[[-.045,y-.16],[-.045,y-.46]],[[-.19,y-.20],[-.17,y-.44]],[[-.30,y-.17],[-.24,y-.37]]],[.012,.008,.008]),(colors&&colors.accent)||C.orange,{jit:.16}),mesh(sheet([[[-.26,y-.185],[-.21,y-.40]],[[-.36,y-.25],[-.33,y-.45]]],[.007,.004]),(colors&&colors.accent)||C.orange,{jit:.2,seed:3}));
  if(r===5){o.push(...crack([[0,y+.08,.6],[.04,y+.20],[-.04,y+.32],[.03,y+.45],[0,y+.62,.1]],.014,t+.005,P));[[.15,.10],[-.15,.10],[.17,.26],[-.16,.40],[.07,.52],[-.28,.06],[.28,.06]].forEach(([x,yy],i)=>fl.push(flame([x,y+yy,0],[x*4,1,0],.07,.24+(i%2)*.06,sd+i)));fl.push(sparks([0,y+.1,0],.45,4,'#ffb040',sd,.75));}
  return {o,fl,hold:GRIP.spear,lock:true};}
/* floating crystal that bobs and turns */
const floater=(m,at,amp=.02,turn=.8)=>{const g=live(group(m));g.position.set(...at);g.userData.bob=[at[1],amp,turn];return g;};
function staff({r,P,seed}){const sd=seed%61,o=[],fl=[],G=-GRIP.staff.at[1]+.04,y=1.10,arc=(R,a0,a1,n,cx=0,cy=0)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [cx+Math.cos(a)*R,cy+Math.sin(a)*R];}),A=(pts,w,d,c,k='metal')=>o.push(mesh(bar(pts,w,d),c,{kind:k,seed:sd,jit:.15}));
  o.push(shaft(G+(r?.08:0),y-.12,.052,P,{k:8,jag:r<2?.018:0,seed:sd,taper:1.12}),...grip(-.18,.18,.066,P,{turns:4}));if(r)o.push(butt(G+.10,.055,P,r),band(-.75,.068,.07,P.trim),band(.58,.07,.07,P.trim));
  if(r===0){/* gnarled branch, fork holding a rough stone */A([[0,y-.16],[-.10,y-.02],[-.19,y+.14],[-.13,y+.34],[-.04,y+.42]],[.06,.052,.045,.035,.012],[.055,.05,.045,.035,.012],P.wood,'matte');A([[0,y-.16],[.10,y-.02],[.18,y+.10],[.17,y+.26],[.25,y+.36]],[.055,.05,.04,.03,.01],[.05,.045,.04,.03,.01],P.wood,'matte');A([[.02,y-.32],[.13,y-.24],[.17,y-.14]],[.035,.025,.008],[.035,.025,.008],P.wood,'matte');o.push(mesh(rock(.125,sd,.2),'#a3adb2',{kind:'metal',at:[0,y+.14,0],scale:[1,1.25,1],jit:.2}),mesh(tube([[y-.20,.078],[y-.12,.082]],6),C.linen,{jit:.2}));}
  if(r===1){A([[0,y-.16],[-.05,y],[-.18,y+.12],[-.24,y+.30],[-.14,y+.46],[.05,y+.49],[.18,y+.38],[.17,y+.24],[.09,y+.19]],[.06,.058,.055,.05,.046,.04,.034,.026,.012],[.06,.056,.052,.048,.044,.04,.034,.026,.012],P.wood,'matte');o.push(stone(P,.10,1.6,{at:[-.03,y+.26,0]}),band(y-.12,.075,.09,P.trim));[[-.27,y+.36,.9],[.03,y+.56,-.2],[-.24,y+.12,1.5]].forEach(([x,yy,z],i)=>o.push(mesh(sheet([[[0,-.07],[0,-.07]],[[-.045,0],[.045,0]],[[0,.10],[0,.10]]],[.006,.016,.004]),'#6f9a45',{at:[x,yy,0],rot:[0,0,z],seed:i,jit:.18})));}
  if(r===2){A(arc(.235,-Math.PI*.5,Math.PI*1.5,10,0,y+.16),.032,.045,P.trim);A(arc(.19,-Math.PI*.5,Math.PI*1.5,8,0,y+.16),.012,.055,'#5f97c6');[0,1,2].forEach(i=>{const a=Math.PI/2+(i-1)*Math.PI/2;o.push(mesh(tube([[0,.05],[.13,.006]],4),'#5f97c6',{kind:'metal',at:[Math.cos(a)*.25,y+.16+Math.sin(a)*.25,0],rot:[0,0,a-Math.PI/2]}));});o.push(mesh(tube([[y-.18,.07],[y-.10,.10],[y-.05,.06]],6),P.trim,{kind:'metal'}));fl.push(floater(shine(gem(.105,1.5),P.gem),[0,y+.16,0]));}
  if(r===3){[1,-1].forEach(s=>{A([[0,y-.10],[s*.17,y-.02],[s*.29,y+.14],[s*.27,y+.34],[s*.15,y+.52]],[.055,.055,.055,.04,.008],[.055,.05,.045,.035,.008],P.guard);A([[s*.27,y+.05],[s*.37,y+.02],[s*.40,y+.14]],[.035,.028,.006],[.035,.028,.006],P.blade);});o.push(mesh(tube([[y-.20,.065],[y-.10,.11],[y-.03,.05]],6),P.blade,{kind:'metal'}),...[1,-1].map(s=>stone(P,.05,1.3,{at:[0,y-.10,s*.09]})),haze(.21,P.gem,.35,{at:[0,y+.22,0]}));fl.push(floater(shine(gem(.115,1.9),P.gem),[0,y+.22,0],.03));[[-.13,.42],[.12,.05],[.14,.38]].forEach(([x,yy],i)=>fl.push(floater(shine(gem(.028,1.7),P.lit),[x,y+yy,0],.03+i*.008,2)));}
  if(r===4){/* sun disc */const cy=y+.18;A(arc(.20,-Math.PI*.5,Math.PI*1.5,10,0,cy),.04,.05,P.guard);for(let i=0;i<9;i++){const a=Math.PI/2+(i-4)*.56,k=i%2?.12:.20;o.push(mesh(sheet([[[-.045,.225],[.045,.225]],[[-.002,.225+k],[.002,.225+k]]],[.03,.004]),i%2?P.guard:P.trim,{kind:'metal',at:[0,cy,0],rot:[0,0,a-Math.PI/2]}));}
    [1,-1].forEach(s=>o.push(mesh(sheet([[[s*.05,y-.16],[s*.05,y-.05]],[[s*.20,y-.10],[s*.18,y-.02]],[[s*.36,y+.02],[s*.35,y+.03]]],[.045,.035,.005]),P.blade,{kind:'metal'})));o.push(mesh(tube([[y-.22,.065],[y-.12,.11],[y-.04,.06]],6),P.trim,{kind:'metal'}),haze(.17,'#ffcf55',.45,{at:[0,cy,0],scale:[1,1,.5]}));fl.push(floater(shine(gem(.12,1.25),P.gem),[0,cy,0],.0,1.0),sparks([0,cy,0],.5,3,'#ffe07a',sd,.55));}
  if(r===5){/* obsidian claw around a burning heart */[1,-1].forEach(s=>{A([[0,y-.14],[s*.18,y-.05],[s*.28,y+.13],[s*.23,y+.33],[s*.09,y+.48]],[.06,.06,.055,.045,.006],[.06,.055,.05,.04,.006],P.blade);A([[s*.25,y+.02],[s*.345,y+.06],[s*.37,y+.21]],[.04,.032,.005],[.04,.03,.005],P.trim);o.push(...crack([[s*.09,y-.095,.5],[s*.20,y-.01],[s*.275,y+.13],[s*.235,y+.27,.2]],.010,.060,P));});A([[0,y-.36],[.10,y-.26],[.13,y-.14]],[.04,.03,.006],[.04,.03,.006],P.trim);A([[0,y-.36],[-.10,y-.26],[-.13,y-.14]],[.04,.03,.006],[.04,.03,.006],P.trim);
    fl.push(floater(shine(new THREE.IcosahedronGeometry(.10,0),'#ffb43a'),[0,y+.13,0],.012,1.2));[[0,.20,0,.12,.44],[-.09,.14,-.25,.08,.30],[.09,.14,.25,.08,.30],[-.36,.19,-.3,.05,.20],[.36,.19,.3,.05,.20]].forEach(([x,yy,k,w,h],i)=>fl.push(flame([x,y+yy,-.02],[k,1,0],w,h,sd+i)));fl.push(sparks([0,y+.1,0],.45,4,'#ffb040',sd,.7));}
  return {o,fl,hold:GRIP.staff,lock:true};}
/* wand: short rod, big star at the tip */
const star=(n,R,k,rot=Math.PI/2)=>Array.from({length:n*2},(_,i)=>{const a=rot+i*Math.PI/n,q=i%2?R*k:R;return [Math.cos(a)*q,Math.sin(a)*q];});
function wand({r,P,seed}){const sd=seed%59,o=[],fl=[],y=.66;o.push(mesh(loft([{y:-.26,rx:.04,rz:.04},{y:-.05,rx:.055,rz:.055},{y:.16,rx:.052,rz:.052,x:r<2?.018:0},{y:.34,rx:.045,rz:.045,x:r<2?-.018:0},{y:.52,rx:.04,rz:.04}],{n:6}),P.wood,{jit:.17}),...grip(-.20,.15,.062,P,{turns:4}),stone(P,.055,1.3,{at:[0,-.30,0]}),mesh(tube([[.40,.052],[.46,.085],[.52,.05]],6),r?P.trim:P.wrap,{kind:'metal'}));
  const ST=(pts,d,c,k='metal')=>o.push(mesh(plate(pts,d,{bevel:.02}),c,{kind:k,at:[0,y,0],jit:.16}));
  if(r===0){[[0,.10,0,1.7],[-.075,.06,.5,1.2],[.08,.055,-.55,1.1]].forEach(([x,g,z,h],i)=>o.push(mesh(gem(g,h),i?'#8f999f':'#c4ced4',{kind:'metal',at:[x,y-.04+(i?-.04:0),0],rot:[0,0,z],jit:.2})));}
  if(r===1){o.push(stone(P,.115,1.45,{at:[0,y,0]}));[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.02,y-.20],[s*.02,y-.18]],[[s*.17,y-.10],[s*.10,y-.02]],[[s*.22,y+.12],[s*.21,y+.12]]],[.02,.024,.004]),'#6f9a45',{jit:.18})));}
  if(r===2){ST(star(4,.25,.36),.08,'#5f97c6');ST(star(4,.15,.6,Math.PI/4),.10,P.trim);[1,-1].forEach(s=>o.push(stone(P,.085,1.2,{at:[0,y,s*.045],scale:[1,1,.6]})));}
  if(r===3){const m=[];for(let i=0;i<=8;i++){const a=Math.PI*.42+i*Math.PI*1.66/8;m.push([Math.cos(a)*.22,y+.06+Math.sin(a)*.22]);}o.push(mesh(bar(m,[.004,.028,.046,.056,.06,.056,.046,.028,.004],[.01,.03,.04,.045,.045,.045,.04,.03,.01]),P.guard,{kind:'metal'}),haze(.15,P.gem,.35,{at:[.02,y+.08,0]}));fl.push(floater(shine(plate(star(5,.115,.45),.05,{bevel:.015}),P.gem),[.02,y+.08,0],.012,.0));[[-.22,.30],[.24,.26]].forEach(([x,yy],i)=>fl.push(floater(shine(gem(.03,1.6),P.lit),[x,y+yy,0],.03,2)));}
  if(r===4){ST(star(8,.17,.7),.07,P.guard);ST(star(5,.27,.44),.10,P.trim);[1,-1].forEach(s=>o.push(stone(P,.075,1.15,{at:[0,y,s*.05],scale:[1,1,.6]}),mesh(sheet([[[s*.04,y-.22],[s*.04,y-.14]],[[s*.18,y-.20],[s*.17,y-.13]],[[s*.29,y-.06],[s*.285,y-.06]]],[.03,.025,.004]),P.blade,{kind:'metal'})));fl.push(sparks([0,y,0],.6,4,'#ffe07a',sd));}
  if(r===5){ST(star(5,.25,.42),.10,P.blade);o.push(...crack([[0,y+.17,.3],[.015,y+.08],[0,y]],.013,.056,P),...crack([[-.15,y+.045,.3],[-.07,y+.02],[0,y]],.013,.056,P),...crack([[.15,y+.045,.3],[.07,y+.02],[0,y]],.013,.056,P));[1,-1].forEach(s=>o.push(stone(P,.066,1.2,{at:[0,y,s*.05],scale:[1,1,.6]})));[[0,.20,0,.30],[-.20,.07,-.5,.24],[.20,.07,.5,.24],[-.13,-.14,-.9,.18],[.13,-.14,.9,.18]].forEach(([x,yy,k,h],i)=>fl.push(flame([x,y+yy,-.01],[k,1,0],.07,h,sd+i)));fl.push(sparks([0,y,0],.5,4,'#ffb040',sd));}
  return {o,fl,hold:GRIP.wand};}

/* ---- bow (left hand) with a quiver on the back ---- */
function bow({r,P,seed}){const sd=seed%53,o=[],fl=[],H=[.78,.80,.84,.86,.98,.90][r];
  /* limb curve: the grip at the origin, tips swept towards +x where the string is */
  const C1=r===0?[[0,.10],[-.015,.28],[.05,.50],[.17,.68],[.29,H]]:[[0,.10],[-.05,.24],[-.03,.44],[.10,.62],[.24,.72],[.31,H-.02],[.27,H+.07]],w=r===0?[.05,.048,.042,.034,.022]:[.05,.055,.052,.046,.038,.03,.012],d=w.map(k=>k*1.05),tip=r===0?[.28,H-.01]:[.315,H-.04],lit=r>=3;
  [1,-1].forEach(s=>{const c=C1.map(p=>[p[0],p[1]*s]),k=r===0?5:4;o.push(mesh(bar(c.slice(0,k),w.slice(0,k).map(x=>x*(1+r*.05)),d),r>=4?P.blade:r===2?P.blade:P.wood,{kind:r>=2?'metal':'matte',jit:.16,seed:sd+s}));if(r)o.push(mesh(bar(c.slice(3),w.slice(3).map(x=>x*1.12),d.slice(3).map(x=>x*1.15)),r===4||r===5?P.guard:P.trim,{kind:'metal'}));
    [[1,.075],[2,.07]].forEach(([i,b])=>{const a=c[i],q=c[i+1],z=Math.atan2(q[1]-a[1],q[0]-a[0])-Math.PI/2;o.push(mesh(box(b*1.9,r?.06:.085,b*1.75),r?P.trim:C.linen,{kind:r?'metal':'matte',at:[a[0],a[1],0],rot:[0,0,z],jit:.18}));});
    if(r===2)o.push(mesh(sheet([[[-.05,s*.30],[-.05,s*.42]],[[-.16,s*.46],[-.155,s*.47]]],[.035,.004]),P.guard,{kind:'metal'}));
    if(r===3)[[-.07,.28,-.20,.44],[-.0,.50,-.09,.68]].forEach(a=>o.push(mesh(sheet([[[a[0],s*(a[1]-.06)],[a[0]+.02,s*(a[1]+.07)]],[[a[2],s*a[3]],[a[2]+.005,s*(a[3]+.01)]]],[.04,.004]),P.edge,{kind:'metal'})));
    if(r===4)[[-.06,.20,-.26,.36],[-.05,.30,-.24,.50],[-.03,.40,-.17,.62]].forEach((a,i)=>o.push(mesh(sheet([[[a[0],s*(a[1]-.05)],[a[0]+.02,s*(a[1]+.06)]],[[a[2],s*a[3]],[a[2]+.005,s*(a[3]+.01)]]],[.04,.004]),i%2?P.trim:P.guard,{kind:'metal'})));
    if(r===5){[[-.07,.24,-.23,.34],[-.05,.38,-.20,.54],[.06,.56,-.03,.76]].forEach(a=>o.push(mesh(sheet([[[a[0],s*(a[1]-.06)],[a[0]+.02,s*(a[1]+.07)]],[[a[2],s*a[3]],[a[2]+.005,s*(a[3]+.01)]]],[.045,.004]),P.trim,{kind:'metal'})));o.push(...crack([[-.02,s*.16,.5],[-.045,s*.28],[-.02,s*.42],[.09,s*.60,.3]],.010,.068,P));}});
  /* the string stands loose from the bow: it bends to the hand that draws it, with an arrow on it (act.js) */
  const sc=[r===5?'#ffb040':r===3?'#d79bff':r===4?'#ffe9a0':'#e6dcc0',r===5?'#ff7a2a':r===3?'#b06cff':r===4?'#ffd35a':'#cbbf9d'],half=()=>group(bake(group(mesh(line([[0,0],[0,1]],lit?.011:.009,.006),sc[0],{kind:lit?'glow':'matte'}),mesh(bar([[0,0],[0,1]],.007,.009),sc[1],{kind:lit?'glow':'matte'})))),up=live(half()),lo=live(half()),
    ar=live(group(bake(group(mesh(bar([[0,0],[0,1.16]],.013,.013),r===5?'#5c1f1a':C.wood),mesh(sheet([[[-.045,1.12],[.045,1.12]],[[-.002,1.30],[.002,1.30]]],[.03,.004]),P.edge,{kind:'metal'}),...[0,Math.PI/2].map(ry=>mesh(sheet([[[-.05,.06],[0,.03],[.05,.06]],[[-.045,.26],[0,.24],[.045,.26]]],[.004,.004]),'#e2d3ae',{rot:[0,ry,0]}))))));ar.visible=false;fl.push(up,lo,ar);
  /* they hang from the hand, so places on the bow are first turned into places on the hand: wp = {o, q, k} of the bow in it */
  const hang=(v,w)=>v.clone().multiplyScalar(w.k).applyQuaternion(w.q).add(w.o),str={tip,set(n,w){const N=n||V(tip[0],0,0);[[up,1],[lo,-1]].forEach(([g,k])=>{const a=V(tip[0],tip[1]*k,0),d=N.clone().sub(a),q=g.children[0];g.position.copy(hang(a,w));q.scale.set(1,d.length(),1);q.quaternion.setFromUnitVectors(UP,d.normalize());});},
    arrow(n,w){ar.visible=!!n;if(!n)return;ar.position.copy(hang(n,w));ar.children[0].quaternion.setFromUnitVectors(UP,V(0,.05,.07).sub(n).normalize());}};
  o.push(...grip(-.13,.13,.062,P,{turns:4}));
  if(r)[1,-1].forEach(s=>o.push(stone(P,.05,1.4,{at:[-.03,s*.20,.05]})));
  if(r===5){[[-.20,.36],[-.17,-.30],[-.14,.56],[-.10,-.52],[.27,.88],[.0,.72]].forEach(([x,y],i)=>fl.push(flame([x,y,0],[x>0?.2:-.5,1,0],.065,.22+(i%2)*.06,sd+i)));fl.push(sparks([-.05,.2,0],.6,4,'#ffb040',sd));}
  /* quiver: leather tube with a rim, four fletched arrows */
  const Q=[mesh(tube([[-.34,.085],[-.30,.10],[.16,.125],[.22,.12]],7),r===5?P.blade:r===4?P.wrap:P===PAL[0]?C.leather:P.wrap,{jit:.15}),mesh(tube([[.15,.142],[.22,.142]],7),P.trim,{kind:'metal'}),mesh(tube([[-.24,.115],[-.18,.118]],7),P.trim,{kind:'metal'}),mesh(tube([[.215,.11],[.222,.11]],6),'#1a130d')];
  [[-.05,.03,.50,.10],[.05,.04,.56,-.07],[.0,-.05,.46,.0]].forEach(([x,z,h,a],i)=>{const g=[mesh(bar([[0,.10],[0,h]],.016,.016),r===5?'#5c1f1a':C.wood),...[0,Math.PI/2].map(ry=>mesh(sheet([[[-.055,h-.12],[0,h-.16],[.055,h-.12]],[[-.06,h+.03],[0,h-.02],[.06,h+.03]]],[.004,.004]),['#e2d3ae','#e2d3ae',r===0?'#b8a27a':P.gem][i],{kind:r===5&&i===2?'glow':'matte',rot:[0,ry,0]}))];Q.push(place(group(...g),[x,0,z],[0,i,a]));});
  return {o,fl,hold:GRIP.bow,left:true,str,back:place(group(...Q),[-.25,.17,-.13],[-.12,0,.46])};}

/* ---- pen: a fountain pen the size of a war club, or a great quill ---- */
function pen({r,P,seed,name}){const sd=seed%47,o=[],fl=[],quill=/quill/.test(name.toLowerCase()),dark='#1c1822',nibC=r===0?'#a9adb0':r===1?'#c9ab5c':r===2?'#d8e6ee':r===3?'#cfc6e2':r===4?'#f0b83c':'#57434a';
  if(quill){/* nib at the bottom, feather sweeping up and out */const f=[C.ivory,'#8fae6a','#6db3e0','#8a5fd0','#f2dfa8','#3a2f36'][r],e=['#bfae88','#5d7a40','#34679a','#4a2c86','#e0a93a','#a83a1c'][r],L=r===4?1.52:1.30+r*.03,cx=k=>-.02-.26*k*k,W=k=>Math.sin(Math.PI*Math.min(1,(k*.92+.08)))*(.21+r*.012)+.02;
    o.push(mesh(bar([[0,-.42],[0,0],[cx(.4),.20+L*.4],[cx(.95),.20+L*.95]],[.03,.036,.024,.008],[.03,.036,.024,.01]),r===4?P.guard:r===5?P.trim:'#e9dcc0',{kind:'metal'}),...grip(-.17,.16,.056,P,{turns:4}),mesh(sheet([[[-.045,-.38],[0,-.38],[.045,-.38]],[[-.075,-.48],[0,-.48],[.075,-.48]],[[-.004,-.72],[0,-.72],[.004,-.72]]],[.03,.022,.004]),nibC,{kind:'metal'}),mesh(line([[0,-.48],[0,-.68]],.007,.026),dark),band(-.36,.05,.07,P.trim));
    [-1,1].forEach(s=>{const rows=[[],[],[]];for(let i=0;i<=8;i++){const k=i/8,y=.24+L*k,n=(i%3===2&&i<8)?.62:1,w=W(k)*(s<0?1:.8)*n;rows[0].push([cx(k),y]);rows[1].push([cx(k)+s*w*.55,y+.05*(1-k)]);rows[2].push([cx(k)+s*w,y+.11*(1-k)]);}o.push(mesh(sheet(rows.slice(0,2),[.022,.014]),f,{jit:.13,seed:sd+s}),mesh(sheet(rows.slice(1),[.014,.003]),e,{jit:.15,seed:sd+s+4}));});
    if(r>0)[1,-1].forEach(s=>o.push(stone(P,.05,1.4,{at:[0,.22,s*.04]})));if(r===3)o.push(...runes([[-.03,.55],[-.09,.80],[-.16,1.05]],.032,.04,P.lit,sd));if(r===4)o.push(mesh(line([[cx(.15),.24+L*.15,.3],[cx(.5),.24+L*.5],[cx(.85),.24+L*.85,.2]],.016,.03),P.lit,{kind:'glow'}));
    if(r===5){[[.9,-1],[.72,1],[.6,-1],[.45,1],[.35,-1],[1,0]].forEach(([k,s],i)=>fl.push(flame([cx(k)+s*W(k)*.7,.24+L*k,0],[s*.6,1,0],.075,.26+(i%2)*.06,sd+i)));fl.push(sparks([0,1,0],.5,4,'#ffb040',sd));}
    return {o,fl,hold:GRIP.quill};}
  const col=[P.wood,'#4e6a3c','#2f6aa6','#5a3a9a',P.blade,P.blade][r],R=[.10,.105,.11,.115,.12,.12][r],y=.92,B=(a)=>mesh(tube(a,8,{rot:.39}),col,{kind:r?'metal':'matte',jit:.13,seed:sd});
  o.push(B([[-.46,R*.62],[-.40,R*.86],[-.16,R*.80]]),...grip(-.17,.17,.072,P,{turns:4}),B([[.16,R*.86],[.24,R*1.12],[.62,R*1.18],[.74,R*1.05]]),mesh(tube([[.72,R*1.10],[.76,R*1.18],[.80,R*1.10]],8,{rot:.39}),P.trim,{kind:'metal'}),mesh(tube([[.79,R*.98],[.95,R*.72],[.99,R*.84],[1.02,R*.7]],8,{rot:.39}),r===4?P.guard:r===5?P.guard:dark,{kind:'metal'}),band(.24,R*1.18,.05,P.trim,8),mesh(tube([[-.58,.012],[-.52,R*.6],[-.45,R*.7]],6),r?P.trim:P.guard,{kind:'metal'}));
  /* nib: shoulders, slit and breather hole */
  const nw=.135+r*.010,nl=.46+r*.02,y0=.98,N=[[[-.055,y0],[0,y0],[.055,y0]],[[-nw,y0+nl*.30],[0,y0+nl*.26],[nw,y0+nl*.30]],[[-nw*.62,y0+nl*.62],[0,y0+nl*.60],[nw*.62,y0+nl*.62]],[[-.006,y0+nl],[0,y0+nl],[.006,y0+nl]]];
  [1,-1].forEach(s=>{const v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),z=[.05,.062,.05,.012].map(k=>k*s),ed=[.03,.02,.014,.006].map(k=>k*s);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const Z=(k,m)=>m===1?z[k]:ed[k];q([...N[i][j],Z(i,j)],[...N[i+1][j],Z(i+1,j)],[...N[i+1][j+1],Z(i+1,j+1)],[...N[i][j+1],Z(i,j+1)]);}o.push(mesh(geo(v),nibC,{kind:'metal',jit:.12,seed:sd+s}));});
  o.push(mesh(sheet([N.map(p=>p[0]),N.map(p=>[p[0][0]*1.16,p[0][1]+.012])],[.022,.003]),r===5?P.trim:P.edge,{kind:'metal'}),mesh(sheet([N.map(p=>p[2]),N.map(p=>[p[2][0]*1.16,p[2][1]+.012])],[.022,.003]),r===5?P.trim:P.edge,{kind:'metal'}));
  const ink=r===5?'#ffb13d':r>=2?P.lit:dark;o.push(mesh(line([[0,y0+nl*.34,1],[0,y0+nl*.62,.8],[0,y0+nl*.95,.4]],.013,.066),ink,{kind:P.lit?'glow':'matte'}),mesh(plate([[0,.045],[.034,0],[0,-.045],[-.034,0]],.14),ink,{kind:P.lit?'glow':'matte',at:[0,y0+nl*.31,0]}));
  /* clip down one side */
  o.push(mesh(bar([[R*1.05,.72],[R*1.75,.69],[R*1.8,.40],[R*1.35,.30]],[.022,.026,.024,.03],.03),P.trim,{kind:'metal'}));
  if(r===0)o.push(mesh(tube([[.44,R*1.22],[.52,R*1.22]],8,{rot:.39}),C.linen,{jit:.2}));
  if(r>=1)[1,-1].forEach(s=>o.push(stone(P,.052,1.4,{at:[0,.50,s*R*1.12],scale:[1,1,.7]})));
  if(r===3)o.push(...runes([[0,.36],[0,.63]],R*1.18,.035,P.lit,sd));
  if(r===2||r===3)[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.06,y+.03],[s*.09,y-.10]],[[s*.20,y+.06],[s*.17,y-.04]],[[s*.24,y+.20],[s*.235,y+.20]]],[.03,.025,.004]),P.guard,{kind:'metal'})));
  if(r===4)[1,-1].forEach(s=>[[.30,.24],[.31,.12]].forEach(([x,yy],i)=>o.push(mesh(sheet([[[s*.07,y+.02-i*.06],[s*.10,y-.08-i*.05]],[[s*x*.75,y+yy*.4+.0],[s*x*.7,y+yy*.4-.08]],[[s*x,y+yy],[s*x*.99,y+yy]]],[.035,.028,.004]),i?P.guard:P.trim,{kind:'metal'}))));
  if(r===5){[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.07,y+.02],[s*.10,y-.10]],[[s*.27,y+.12],[s*.27,y+.11]]],[.04,.004]),P.guard,{kind:'metal'})));o.push(...crack([[-.03,.28,.5],[.03,.38],[-.03,.50],[.03,.60],[0,.70,.3]],.011,R*1.16,P));[[-.15,1.14],[.15,1.14],[-.09,1.28],[.09,1.28],[0,1.40],[-.25,1.02],[.25,1.02]].forEach(([x,yy],i)=>fl.push(flame([x,yy,0],[x*4,1,0],.07,.24+(i%2)*.06,sd+i)));fl.push(sparks([0,1.0,0],.45,4,'#ffb040',sd));}
  return {o,fl,hold:GRIP.pen};}

/* ---- how each kind is carried. at = where the closed hand goes, el = where the elbow points, dir = where the business end points, face = what its broad side looks at
   (world units, hero facing +z). rev: held the other way up, blade on the little finger's side. grab: how far up the shaft the first hand sits. off: a second hand on the shaft, {at: distance below the first hand, el} ---- */
const GRIP={
 /* pic = how the pictures (dev/icons-page.js) hold it: upright, so that flames rise along the blade */
 /* one-handed blade: low ready, a forehand grip. The arm hangs a little away from the body, elbow just bent, thumb and index finger behind the guard; the blade carries on
    from the forearm: down, out and forward. tilt = the handle lies that much aslant across the palm, so the wrist does not have to bend for it.
    hang = the way the arm hangs from the shoulder: nearly stretched on every body, instead of a fixed place for the fist (at) */
 sword:{at:[-.70,1.4,.16],hang:[-.27,-.96,.06],el:[-2.2,1.7,-.7],dir:[-.40,-.75,.52],face:[.3,0,.6],tilt:.26,pic:{at:[-.70,1.66,.56],el:[-1.0,1.3,-.7],dir:[-.36,.92,.12],face:[-.25,0,1]}},
 /* dagger: rogue's reverse grip, fist raised in guard, blade out and down along the forearm side */
 dagger:{at:[-.74,1.88,.60],el:[-1.2,1.5,-.4],dir:[-.74,-.58,.34],face:[0,.3,1],rev:true},
 /* big two-handers: both hands on the shaft, across the body, head up by the shoulder */
 hammer:{at:[-.24,2.00,.54],el:[-1.3,1.3,-.2],dir:[-.80,.60,.0],face:[0,0,1],grab:.34,off:{at:.50,el:[1.3,1.3,-.2]}},
 axe:{at:[-.24,2.05,.54],el:[-1.3,1.3,-.2],dir:[-.74,.67,.0],face:[0,0,1],grab:.34,off:{at:.50,el:[1.3,1.3,-.2]}},
 mace:{at:[-.70,1.4,.16],hang:[-.27,-.96,.06],el:[-2.2,1.7,-.7],dir:[-.40,-.75,.52],face:[.3,0,.6],tilt:.26,pic:{at:[-.74,1.74,.56],el:[-1.1,1.3,-.6],dir:[-.46,.88,.06],face:[0,0,1]}},
 flail:{at:[-.70,1.86,.54],el:[-1.0,1.2,-.3],dir:[-.50,.86,.05],face:[0,0,1]},
 /* long weapons stand on the ground beside him */
 spear:{at:[-.90,1.66,.42],el:[-1.1,1.3,-.6],dir:[-.062,1,.03],face:[0,0,1]},
 staff:{at:[-.90,1.66,.42],el:[-1.1,1.3,-.6],dir:[-.062,1,.03],face:[0,0,1]},
 wand:{at:[-.66,1.86,.62],el:[-1.1,1.3,-.5],dir:[-.42,.86,.28],face:[0,0,1]},
 /* bow: carried low at his side, the string on HIS side and the belly of the bow towards the enemy, upper limb leaning forward */
 bow:{at:[.84,1.56,.46],el:[1.2,1.5,-.6],dir:[.20,.94,.26],face:[.62,0,-.78],pic:{at:[.86,1.56,.50],el:[1.1,1.4,-.6],dir:[.10,1,0],face:[0,0,1]}},
 pen:{at:[-.70,1.4,.16],hang:[-.27,-.96,.06],el:[-2.2,1.7,-.7],dir:[-.40,-.75,.52],face:[.3,0,.6],tilt:.26,pic:{at:[-.74,1.66,.54],el:[-1.1,1.3,-.6],dir:[-.30,.95,.06],face:[0,0,1]}},
 quill:{at:[-.74,1.62,.54],el:[-1.1,1.3,-.6],dir:[-.22,.97,.06],face:[0,0,1]}};
const Q=()=>new THREE.Quaternion(),DOWN=V(0,-1,0),UP=V(0,1,0);
/* two-bone arm that brings the closed hand to `at` with the handle along y. The hand's own z axis (through the curled fingers, thumb first) lies on the handle; the wrist does the rest */
function reach(J,s,at,el,y,f){J.root.updateMatrixWorld(true);const tq=J.torso.getWorldQuaternion(Q()),arm=J['arm'+s],fore=J['fore'+s],hand=J['hand'+s],S=arm.getWorldPosition(V()),a=.46*f.al,b=.44*f.al,H=V(...HOLD).multiplyScalar(f.hn),goal=V(...at),pole=V(...el);
  let hq=null,fq=null,wrist=goal.clone();
  for(let i=0;i<4;i++){const u=wrist.clone().sub(S),d=Math.min(u.length(),(a+b)*.998);u.normalize();const c=Math.min(1,(a*a+d*d-b*b)/(2*a*d)),p=pole.clone().sub(S);p.addScaledVector(u,-p.dot(u)).normalize();
    const e=u.clone().multiplyScalar(a*c).addScaledVector(p,a*Math.sqrt(Math.max(0,1-c*c))),f=u.clone().multiplyScalar(d).sub(e).normalize();
    arm.quaternion.setFromUnitVectors(DOWN,e.normalize().applyQuaternion(tq.clone().invert()));const aq=tq.clone().multiply(arm.quaternion);fore.quaternion.setFromUnitVectors(DOWN,f.clone().applyQuaternion(aq.clone().invert()));fq=aq.multiply(fore.quaternion);
    /* hand frame: z on the handle, -y as close to the forearm as that allows */
    const z=y.clone(),hy=f.clone().negate();hy.addScaledVector(z,-hy.dot(z)).normalize();hq=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(hy.clone().cross(z),hy,z));wrist=goal.clone().sub(H.clone().applyQuaternion(hq));}
  hand.quaternion.copy(fq.clone().invert().multiply(hq));return hq;}
/* h.out: never closer to the middle than this, so a wide head stays beside the face of a slim hero */
/* f = the hero's proportions: narrower shoulders bring the hands closer. What stands on the ground keeps its length, the rest follows the size of the hand */
function carry(J,s,h,W,f,plant){const ws=plant?1:(f.hn+1)/2,P=(a,y)=>[a[0]*(f.sh+.12)/1.12,a[1]+y,a[2]*(f.dp+1)/2],Y=f.dy+.86*(f.ty-1),at=P(h.at,plant?Y*.7:Y),wide=h.out&&Math.abs(at[0])<h.out&&(at[0]=Math.sign(at[0])*h.out),y=V(...h.dir).normalize(),arm=h.hang&&(J.root.updateMatrixWorld(true),J['arm'+s].getWorldPosition(V()).addScaledVector(V(...h.hang).normalize(),.835*f.al+.13*f.hn).toArray().forEach((v,i)=>{at[i]=v;})),yh=h.tilt?y.clone().applyAxisAngle(DOWN.clone().cross(y).normalize(),h.tilt):h.rev?y.clone().negate():y,hq=reach(J,s,at,P(h.el,Y),yh,f),z=V(...h.face);z.addScaledVector(y,-z.dot(y)).normalize();
  const w=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z),y,z));W.quaternion.copy(hq.clone().invert().multiply(w));W.scale.setScalar(ws/f.hn);const up=plant?Y*.7:h.grab||0;W.position.set(HOLD[0],HOLD[1],HOLD[2]-up*ws/f.hn);
  if(h.off)reach(J,s==='R'?'L':'R',V(...at).addScaledVector(y,-h.off.at*ws).toArray(),P(h.off.el,Y),h.rev?y.clone().negate():y,f);return {hq,w};}
const MAKE={sword,dagger,hammer,mace,kettlebell,axe,spear,staff,wand,bow,pen};
/* ---- the legendary family: ivory feathers with golden edges, a small crown that floats and turns, golden motes ---- */
/* fan of feathers on side s (-1, 1). from/to = angles from straight up, longest feather first */
function wing(P,s,[x,y],{n=3,from=.45,to=1.45,l=.46,w=.062,z=0,shrink=.24,t=.034}={}){return Array.from({length:n},(_,i)=>{const k=n>1?i/(n-1):0,L=l*(1-shrink*2*k*(.6+.4*k)),g=group(...blade([[0,-w*.55,w*.55],[.40,-w*(s>0?1.15:.75),w*(s>0?.75:1.15)],[.72,-w*.8,w*.8],[1,0,0]],P,{len:L,t,bend:-s*.10*L,mid:.74,seed:i+3,core:i%2?'#e6d6ac':'#f6ecd2'}));return place(g,[s*x,y-i*.035,z],[0,0,-s*(from+(to-from)*k)]);});}
/* floating crown: a band with points that turns around the handle */
function crown(R,at,{h=.13,n=8,speed=.7,tilt=.12,color='#f0b83c'}={}){const v=[],q=(a,b,c)=>v.push(...a,...b,...c),A=(i,r,y)=>{const a=i/n*Math.PI*2;return [Math.cos(a)*r,y,Math.sin(a)*r];};for(let i=0;i<n;i++)[1,.88].forEach(k=>{const b=A(i,R*k,0),c=A(i+1,R*k,0),d=A(i+1,R*1.03*k,h*.36),e=A(i,R*1.03*k,h*.36);q(b,c,d);q(b,d,e);q(e,d,A(i+.5,R*1.16,i%2?h*.78:h*1.15));});
  const g=live(group(mesh(geo(v),color,{kind:'metal',jit:.16})));g.position.set(...at);g.rotation.set(tilt,0,tilt*.6);g.userData.bob=[at[1],.018,speed];return g;}
/* a sun wheel that turns in the plane of the weapon */
function wheel(P,R,at,{n=10,l=.10,speed=.35,w=.020}={}){const m=[mesh(bar(Array.from({length:n*2+1},(_,i)=>{const a=i/n*Math.PI;return [Math.cos(a)*R,Math.sin(a)*R];}),w,.022,{cap:false}),P.trim,{kind:'metal'})];for(let i=0;i<n;i++)m.push(mesh(sheet([[[-.034,R],[.034,R]],[[-.002,R+l*(i%2?.6:1)],[.002,R+l*(i%2?.6:1)]]],[.020,.003]),i%2?P.edge:P.trim,{kind:'metal',rot:[0,0,i/n*Math.PI*2]}));const g=live(group(bake(group(...m))));g.position.set(...at);g.userData.spin=speed;return g;}
function regal(kind,w,P,seed,name){const n=name.toLowerCase(),o=w.o,fl=w.fl,W=(at,k)=>[1,-1].forEach(s=>o.push(...wing(P,s,at,k))),dust=(at,size,k=12,to)=>{const f=fx('mote',{color:'#ffd15a',color2:'#fff3c4',n:k,at,size,speed:.8,scale:.85,seed});to?to.add(f.o):fl.push(f.o);w.ticks=[f.tick];};
  if(kind==='sword'){const thin=/katana|rapier/.test(n),sab=/sab/.test(n);W([thin?.10:.14,.27],{l:thin?.42:.60,w:thin?.058:.074,t:.062,from:thin?.62:.52,to:1.62});fl.push(crown(thin?.17:sab?.23:.25,[0,thin?.44:.50,0],{h:thin?.10:.14}));if(!thin)o.push(mesh(tube([[-.45,.012],[-.38,.055],[-.34,.075]],6),P.trim,{kind:'metal'}));dust([0,.95,0],[.62,1.3,.5],12);}
  if(kind==='dagger'){W([.08,.22],{l:.38,w:.056,t:.060,from:.6,to:1.6});fl.push(crown(.17,[0,.36,0],{h:.10}));dust([0,.55,0],[.5,.8,.4],10);}
  if(kind==='hammer'){[1,-1].forEach(s=>o.push(...wing(P,s,[.13,1.36],{l:.42,from:.30,to:1.15,w:.058}),mesh(plate([[0,.10],[.10,0],[0,-.10],[-.10,0]],.05,{bevel:.012}),'#8c3b2a',{kind:'metal',at:[s*.415,1.12,0],rot:[0,Math.PI/2,0]}),shine(gem(.055,1.3),P.gem,{at:[s*.44,1.12,0],scale:[.6,1,1]})));fl.push(crown(.17,[0,1.54,0],{h:.16}));dust([0,1.25,0],[1,.6,.7]);}
  if(kind==='mace'){W([.07,.46],{l:.30,w:.05,n:2,from:.75,to:1.35});fl.push(crown(.17,[0,1.13,0],{h:.15}));dust([0,.85,0],[.8,.7,.7]);}
  if(kind==='kettlebell'){W([.05,.70],{l:.34,w:.052,from:.35,to:1.35});[1,-1].forEach(s=>w.b.push(...wing(P,s,[.17,-.70],{l:.30,w:.05,from:.35,to:1.25})));const c=crown(.155,[0,-.40,0],{h:.12}),at=w.hang.position.clone();w.hang=live(group(bake(group(...w.b)),c));w.hang.position.copy(at);w.swing=[c];dust([0,-.7,0],[.8,.6,.7],12,w.hang);}
  if(kind==='axe'){W([.05,1.32],{l:.40,w:.055,n:2,from:.32,to:.72});[1,-1].forEach(s=>o.push(mesh(sheet([[[s*.05,.98],[s*.05,.88]],[[s*.17,.86],[s*.13,.80]],[[s*.20,.68],[s*.196,.68]]],[.045,.035,.004]),P.guard,{kind:'metal'})));fl.push(crown(.15,[0,1.38,0],{h:.14}));dust([0,1.15,0],[1,.8,.6]);}
  if(kind==='spear'){if(/lance/.test(n)){W([.22,.24],{l:.44,from:.35,to:1.35});fl.push(crown(.19,[0,1.02,0],{h:.14}));dust([0,1.0,0],[.6,1.3,.6]);}else{W([.06,.96],{l:.48,from:.42,to:1.40});fl.push(crown(.21,[0,1.22,0],{h:.13}));dust([0,1.3,0],[.7,.9,.6]);}}
  if(kind==='staff'){fl.push(wheel(P,.47,[0,1.28,0],{n:12,l:.11}));W([.07,.98],{l:.42,from:.95,to:1.75,w:.05});dust([0,1.28,0],[1.1,.9,.7],14);}
  if(kind==='wand'){fl.push(wheel(P,.33,[0,.66,0],{l:.09,w:.016}));W([.05,.46],{l:.30,w:.045,n:2,from:1.0,to:1.55});dust([0,.66,0],[.8,.7,.5]);}
  if(kind==='bow'){[1,-1].forEach(s=>[0,1,2].forEach(i=>o.push(place(group(...blade([[0,-.032,.032],[.45,-.052,.05],[1,0,0]],P,{len:.40-.07*i,t:.024,mid:.6,seed:i,core:i%2?'#e3cf9c':P.blade})),[-.03+i*.012,s*(.24+i*.11),0],[0,0,s>0?.98-i*.20:Math.PI-.98+i*.20]))));fl.push(wheel(P,.20,[-.02,0,0],{n:8,l:.07,w:.014}));dust([0,0,0],[.7,1.7,.4],14);}
  if(kind==='pen'){if(/quill/.test(n)){W([.03,.22],{l:.34,w:.05,n:2,from:.8,to:1.4});fl.push(crown(.16,[0,.36,0],{h:.11}));dust([-.1,1,0],[.7,1.3,.4]);}else{W([.12,.86],{l:.42,from:.40,to:1.35});fl.push(crown(.21,[0,.36,0],{h:.12}));dust([0,.95,0],[.7,1.1,.5]);}}}
/* w = {o: still pieces, fl: moving pieces, hold: GRIP entry, ticks?} -> what a part file returns: the weapon, and the arm that holds it */
export function wield(w,{dx=0}={}){const s=w.left?'L':'R',W=group(...w.o,...w.fl);W.position.set(...HOLD);if(w.hang)W.add(w.hang);
  let J0=null,HQ=null;const fires=[...w.fl,...(w.swing||[])],tmp=Q(),e=new THREE.Euler();
  const add={['hand'+s]:[W]};if(w.back)add.back=[w.back];
  return {add,hide:[],grips:w.hold.off?['L','R']:[s],
    pose(J,f){const {hq,w:wq}=carry(J,s,{...w.hold,at:[w.hold.at[0]+dx,w.hold.at[1],w.hold.at[2]]},W,f,!!w.lock);J0=J;/* for act.js: which hand, where the grip is and which way the weapon points, all seen from that hand */Object.defineProperty(J,'wp',{configurable:true,value:{s,at:V(...HOLD).multiplyScalar(f.hn),axis:V(0,w.hang?-1:1,0).applyQuaternion(W.quaternion),side:V(1,0,0).applyQuaternion(W.quaternion),q:W.quaternion.clone(),k:W.scale.x*f.hn,o:W.position.clone().multiplyScalar(f.hn),str:w.str,hang:!!w.hang}});if(w.lock)HQ=hq;const inv=wq.clone().invert(),up=UP.clone().applyQuaternion(inv);
      /* fire and sparks always rise, whichever way the weapon points */
      w.fl.forEach(f=>{if(f.userData.out)f.quaternion.setFromUnitVectors(UP,V(...f.userData.out).normalize().multiplyScalar(.55).add(up).normalize());else if(f.userData.sparks)f.quaternion.copy(inv);});
      (w.swing||[]).forEach(f=>{if(f.userData.out)f.quaternion.setFromUnitVectors(UP,V(...f.userData.out).normalize());});if(w.hang)w.hang.quaternion.copy(inv);},
    tick(t){(w.ticks||[]).forEach(f=>f(t));fires.forEach(f=>{const u=f.userData;if(u.out){const m=f.children[0],k=Math.sin(t*7.3+u.ph)+Math.sin(t*11.7+u.ph*2.3)*.6;m.scale.set(1+k*.06,u.h*(1+k*.14),1);m.rotation.z=Math.sin(t*4.1+u.ph)*.14;}
        else if(u.sparks)f.children.forEach(m=>{const p=m.userData.p,k=(p[1]+t*p[3])%1;m.position.set(p[0]+Math.sin(t*2+p[1]*9)*.03,k*u.sparks,p[2]);m.scale.setScalar(Math.sin(Math.PI*Math.min(1,k*1.05))+.01);});
        else if(u.bob){const m=f.children[0];m.position.y=Math.sin(t*1.6+u.bob[0]*9)*u.bob[1];if(u.bob[2])m.rotation.y=t*u.bob[2];}
        else if(u.spin)f.children[0].rotation.z=t*u.spin;});
      if(w.hang){if(!w.hang.userData.q)w.hang.userData.q=w.hang.quaternion.clone();e.set(Math.sin(t*1.3)*.05,0,Math.sin(t*1.05+.6)*.07);w.hang.quaternion.copy(w.hang.userData.q).multiply(tmp.setFromEuler(e));}
      /* planted weapons stay upright while the arm breathes */
      if(w.str&&J0&&!J0.wp.busy){w.str.set(null,J0.wp);w.str.arrow(null);}
      if(HQ&&J0){tmp.copy(J0.hips.quaternion).multiply(J0.torso.quaternion).multiply(J0['arm'+s].quaternion).multiply(J0['fore'+s].quaternion).invert();J0['hand'+s].quaternion.copy(tmp.multiply(HQ));}}};}
export function build(q){const r=Math.max(0,Math.min(5,q.r|0)),kind=MAKE[q.kind]?q.kind:'sword',P=PAL[r],w=MAKE[kind]({r,P,seed:q.seed||1,name:q.name||'',colors:q.colors||{}});if(q.pic&&w.hold.pic)w.hold=w.hold.pic;if(r===4)regal(kind,w,P,q.seed||1,q.name||'');
  /* the widest ones (fire, wings) are held a little closer, to stay in frame */return wield(w,{dx:(r===5?.09:r>=3?.04:0)*(w.left?0:kind==='hammer'||kind==='axe'?.5:1)});}
/* for the unique swords in mythic/ */
export {reach,GRIP,sheet,blade,bar,line,tube,shine,haze,live,grip};
