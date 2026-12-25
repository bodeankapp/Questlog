/* The Master Plan: a crane-demon folded from a thousand plans that were never begun. Rulers and quills for claws, a compass needle for a beak. */
import {THREE,C,rng,geo,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,motes,hull,poly} from '../bosskit.js';
import {spline,frames,orient,crag,grip,V} from './_big1.js';
export const accent='#ff5247';
const PA='#e9d8ae',PA2='#cdb583',PA3='#a98c5c',BL='#3a72b0',BL2='#28508a',MAP='#cda86a',MAP2='#a98150',INK='#1b2f55',PALE='#bcd6ec',RED='#e23b30',RED2='#a3231f',GO='#cf9f4a',WO='#d9a552';
/* everything of paper goes through here: flat folded faces with ink lines and a worn edge, collected per colour */
function press(){const by={},put=(c,...p)=>{const v=by[c]=by[c]||[];p.forEach(q=>v.push(q.x,q.y,q.z));};
  const strip=(a,b,t,n,c)=>{const d=b.clone().sub(a).normalize(),s=new THREE.Vector3().crossVectors(d,n).multiplyScalar(t/2);put(c,a.clone().add(s),b.clone().add(s),b.clone().sub(s),a.clone().add(s),b.clone().sub(s),a.clone().sub(s));};
  return {put,strip,
  /* quad a b c d: a-b is the root, d-c the far end. nu, nv = lines along and across; face = the side that is seen */
  quad(a,b,c,d,col,{nu=0,nv=0,ink=null,edge=null,face=[0,.1,1],t=.022,route=0}={}){const [A,B,Cc,D]=[a,b,c,d].map(p=>p.isVector3?p:V(p)),n=new THREE.Vector3().crossVectors(B.clone().sub(A),D.clone().sub(A));if(n.lengthSq()<1e-7)n.crossVectors(Cc.clone().sub(A),D.clone().sub(A));n.normalize();if(n.dot(V(face))<0)n.negate();put(col,A,B,Cc,A,Cc,D);
    const P=(u,v)=>A.clone().lerp(B,u).lerp(D.clone().lerp(Cc,u),v).addScaledVector(n,.014);ink=ink||(col===BL||col===BL2?PALE:col===MAP||col===MAP2?'#6b5a35':'#5f7fae');
    for(let i=1;i<=nu;i++)strip(P(i/(nu+1),.06),P(i/(nu+1),.93),t,n,ink);for(let i=1;i<=nv;i++)strip(P(.07,i/(nv+1)),P(.93,i/(nv+1)),t,n,ink);
    if(edge){strip(P(.02,1),P(.98,1),.05,n,edge);}
    if(route){const q=[[.2,.15],[.55,.3],[.35,.5],[.7,.66],[.5,.85]].map(p=>P(...p).addScaledVector(n,.012));for(let i=0;i<4;i++)strip(q[i],q[i+1],.045,n,RED);}},
  out:()=>group(Object.keys(by).map((c,i)=>mesh(geo(by[c]),c,{seed:i+5,jit:.07,grad:.12})))};}
/* a limb of stacked folded cups along a path, a crease to the front */
function folds(K,P,cols,{flare=1.32,neck=.74,n=4,lines=1,over=1.25}={}){const F=frames(P,[0,.02,1]);for(let i=0;i<F.length-1;i++){const f=F[i],q=F[i+1],R=(f,r,a,o=0)=>f.p.clone().addScaledVector(f.B,Math.cos(a)*r).addScaledVector(f.S,Math.sin(a)*r).addScaledVector(f.T,o),l=q.p.distanceTo(f.p);for(let j=0;j<n;j++){const a=j/n*6.283,b=(j+1)/n*6.283,m=(a+b)/2,fc=f.B.clone().multiplyScalar(Math.cos(m)).addScaledVector(f.S,Math.sin(m)).toArray(),c=cols[(i+(j%2?0:1))%cols.length];K.quad(R(f,f.r*neck,a),R(f,f.r*neck,b),R(f,f.r*flare,b,l*over),R(f,f.r*flare,a,l*over),c,{nv:lines,face:fc,t:.016,edge:i%2?PA3:null});}}}
/* wax seal with a stamped star, facing +z */
function seal(r,seed=1){const q=rng(seed),o=Array.from({length:13},(_,i)=>{const a=i/13*6.283,k=r*(.94+.2*q());return [Math.cos(a)*k,Math.sin(a)*k];}),g=group(mesh(plate(o,.16*r,{bevel:.05*r}),RED,{seed,jit:.08}),mesh(ring(r*.70,r*.075,{n:12,m:4}),'#ff6a58',{at:[0,0,.09*r]}));for(let i=0;i<4;i++)g.add(mesh(poly([[0,0],[.13*r,.2*r],[0,.58*r],[-.13*r,.2*r]]),i%2?RED2:'#7d1916',{at:[0,0,.10*r],rot:[0,0,i*1.571]}));g.add(mesh(gem(.1*r,.8),'#ffb09a',{kind:'glow',at:[0,0,.12*r]}));return g;}
/* a wooden ruler, snapped off; root at 0, along +y */
function ruler(l,w,seed=1,{tip=true}={}){const q=[[-w/2,0],[w/2,0],[w/2,l*.86],[w*.22,l*.8],[w*.1,l],[-w*.18,l*.84],[-w/2,l*.95]],g=group(mesh(plate(q,w*.3),WO,{seed,jit:.1})),v=[],n=Math.floor(l*.8/.085);for(let i=1;i<n;i++){const y=i*.085,k=w*(i%5?.25:.48),z=w*.155;v.push(w/2-k,y-.011,z,w/2,y-.011,z,w/2,y+.011,z,w/2-k,y-.011,z,w/2,y+.011,z,w/2-k,y+.011,z);}g.add(mesh(geo(v),'#3a2616',{jit:0,grad:0}));if(tip)g.add(aim(mesh(spike(w*.8,l*.42,{d:.3}),'#f0dcae'),[0,l*.78,0],[0,1,0]));return g;}
/* steel nib, point along +y */
const nib=(l,w)=>group(mesh(loft([{y:0,rx:w*.36,rz:w*.24},{y:l*.3,rx:w*.55,rz:w*.26},{y:l*.62,rx:w*.36,rz:w*.16},{y:l,rx:.004,rz:.004}],{n:6}),GO,{kind:'metal'}),mesh(poly([[-.02,l*.32],[.02,l*.32],[.006,l*.92]]),INK,{at:[0,0,w*.27],jit:0}));
function quill(l,s=1,col=PA,seed=1,f0=.26){const r=rng(seed),g=group(mesh(tube([[0,0,0,.035*s],[.03*s,l*.5,0,.032*s],[-.02*s,l,0,.012*s]],{n:5}),'#efe2c2'),place(nib(.52*s,.20*s),[0,.03,0],[0,0,Math.PI])),by={},n=17,cx=y=>.03*s*Math.sin(y/l*3.1);for(let i=0;i<n;i++)for(const q of [-1,1]){const u=i/(n-1),y=l*(f0+(.93-f0)*u),w=(q>0?.30:.22)*s*Math.pow(Math.sin(.35+u*2.35),.8)*(.86+.28*r()),h=.55*s*(1-.35*u),c=u>.80?INK:u>.66?BL:(i+q)%3?'#f3e9d2':'#d9c9a4',gp=(i*5+q)%11===0?.55:1;(by[c]=by[c]||[]).push(cx(y),y,.02,q*w*gp,y+h,.05*s,cx(y),y+h*.62,.03,cx(y),y,.02,q*w*.72*gp,y+h*.42,-.02,q*w*gp,y+h,.05*s);}
  g.add(aim(mesh(spike(.2*s,.6*s,{d:.2}),INK),[0,l*.93,0],[0,1,0]));Object.keys(by).forEach((c,i)=>g.add(mesh(geo(by[c]),c,{seed:i})));return g;}
const drip=(p,l,w=.05)=>mesh(tube([[p[0],p[1],p[2],w*.9],[p[0],p[1]-l*.35,p[2],w*.42],[p[0],p[1]-l*.75,p[2],w*.5],[p[0],p[1]-l*.93,p[2],w*1.05],[p[0],p[1]-l-.02,p[2],0]],{n:5}),INK,{jit:.1,grad:-.2,kind:'metal'});
export function build(){const root=group(),add=(...m)=>root.add(...m),K=press(),r=rng(8),A=accent;
  /* ---- wings: three layers of pleats each, blueprint behind, plans before it, a map in front ---- */
  for(const s of [-1,1]){const bone=spline([[s*.55,4.95,-.25,.3],[s*1.15,5.75,-.35,.27],[s*1.72,6.5,-.3,.23],[s*2.0,7.1,-.1,.16]],7),B=t=>{const x=Math.min(6.999,t*7),i=Math.floor(x),f=x-i;return V([0,1,2].map(k=>bone[i][k]*(1-f)+bone[i+1][k]*f));};
    [[1,16,-.42,[BL,BL2],5],[.74,13,-.12,['#cbb282','#a88f60'],4],[.47,10,.16,['#a9814c','#8a6a3e'],2]].forEach(([q,n,z,cs,nv],l)=>{const ray=i=>{const t=i/n,a=2.12-2.05*Math.pow(t,.9)+(l*.03),L=(2.05+1.05*Math.sin(t*2.2)+.32*t)*q*(i%2?1.0:.84)*(.94+.12*r()),o=B(t);o.z+=z+(i%2?.13:-.13);const d=V([Math.sin(a)*s*.92,Math.cos(a),(i%2?.10:-.05)-.10]);return [o,o.clone().addScaledVector(d,L)];};let p=ray(0);
      for(let i=0;i<n;i++){const c=ray(i+1),torn=(i*7+l*5+(s>0?2:0))%9===0;K.quad(p[0],c[0],torn?c[1].clone().lerp(c[0],.22):c[1],p[1],cs[i%2],{nu:l===2?0:1,nv,edge:l===0?PALE:l===1?PA3:MAP2,route:l===1&&i%6===3});if(l<2&&i%4===1)add(drip(p[1].clone().lerp(p[0],.02).toArray(),.35+.4*r(),.045));p=c;}});
    folds(K,bone.map(p=>[p[0],p[1],p[2]+.42,p[3]]),[BL2,'#1f4175','#8a6a3e'],{flare:1.2,over:1.15});
    /* red thread round the bone, seal on the wrist, thumb claws */
    bone.slice(1,7).forEach((p,i)=>{if(i%2)add(orient(mesh(ring(p[3]*1.28,.032,{n:8,m:3}),RED),[p[0],p[1],p[2]+.42],V(bone[i+2]).sub(V(bone[i+1])).toArray()).rotateX(1.57));});
    if(s>0)add(place(seal(.27,s+4),[s*2.0,7.0,.52],[-.1,s*.2,s*.3]));
    add(aim(ruler(1.0,.2,s+3),[s*2.0,7.15,.34],[s*.05,.9,.45]));}
  /* ---- tail: long folded points behind, down to the floor ---- */
  for(let i=0;i<9;i++){const u=(i-4)/4,x=u*1.55,y0=3.4,z=-.75-.1*(i%2),yb=.35+.75*Math.abs(u)+.3*(i%2),w=.36,c=[BL,PA,BL2,PA2][i%4],m=[u*.45,y0,-.55],e=[x*1.12,yb,z-.3],k=[(m[0]+e[0])/2+u*.2,(y0+yb)/2,z-.1];K.quad([m[0]-.1,y0,z],[m[0],y0,z+.12],[k[0],k[1],k[2]+.16],[k[0]-w,k[1],k[2]],c,{nv:3});K.quad([m[0],y0,z+.12],[m[0]+.1,y0,z],[k[0]+w,k[1],k[2]],[k[0],k[1],k[2]+.16],c===BL?BL2:c===PA?PA2:c,{nv:3});K.quad([k[0]-w,k[1],k[2]],[k[0],k[1],k[2]+.16],e,e,c,{nv:3});K.quad([k[0],k[1],k[2]+.16],[k[0]+w,k[1],k[2]],e,e,c===BL?BL2:c===PA?PA2:c,{nv:3});}
  /* ---- body: a folded keel with layers of plans laid over it ---- */
  const T=[0,5.35,.15],Bk=[0,4.2,-.85],Bo=[0,2.15,.2];for(const s of [-1,1]){const S=[s*1.12,4.85,.0],W=[s*.72,3.15,.1],Q=[0,4.0,.92],f=[s*.5,0,1];K.quad(T,S,Q,Q,PA3,{face:f});K.quad(S,W,Q,Q,PA3,{face:f});K.quad(W,Bo,Q,Q,PA3,{face:f});K.quad(T,S,Bk,Bk,BL2,{face:[s,0,-1]});K.quad(S,W,Bk,Bk,BL2,{face:[s,0,-1]});K.quad(W,Bo,Bk,Bk,BL2,{face:[s,0,-1]});
    for(let j=6;j>=0;j--){const u=j/6,y=5.2-u*2.45,w=1.22-.62*Math.abs(u-.12)-.12*u,zc=.42+.78*Math.sin(Math.min(1,.18+u*.95)*2.6),h=.66,c=[[PA,PA2],[BL,BL2],[PA,PA2],[MAP,MAP2],[PA,PA2],[BL,BL2],[PA,PA2]][j][s>0?1:0];K.quad([0,y,zc],[s*w,y+.34,zc-.78],[s*w*1.04,y-h*.35,zc-.60],[0,y-h,zc+.20],c,{nu:2,nv:2,face:f,edge:j%2?PALE:PA3,t:.02});}}
  /* collar: two tall lapels folded outward */
  for(const s of [-1,1])for(let i=0;i<4;i++){const a=.35+i*.42,x=Math.sin(a)*s,z=Math.cos(a);K.quad([x*.42,5.1,.15+z*.38],[Math.sin(a+.42)*s*.42,5.1,.15+Math.cos(a+.42)*.38],[Math.sin(a+.21)*s*1.25,5.72+.2*i,.15+Math.cos(a+.21)*1.0],[Math.sin(a+.21)*s*1.25,5.72+.2*i,.15+Math.cos(a+.21)*1.0],i%2?RED:PA,{nv:2,face:[s*.6,.5,.7]});}
  /* red thread, crossed over the breast like a parcel, held by the great seal */
  const th=(a,b,m)=>add(mesh(tube(spline([[...a,.042],[...m,.042],[...b,.042]],6),{n:4}),RED,{jit:.12}));th([-1.2,4.95,.05],[.72,3.0,.75],[-.05,4.05,1.44]);th([1.2,4.95,.05],[-.72,3.0,.75],[.05,4.05,1.46]);th([-.98,4.1,.4],[.98,4.1,.4],[0,4.12,1.45]);
  add(place(seal(.56,3),[0,4.08,1.50],[-.02,0,.15]));
  /* the list with nothing ticked, hanging from the seal; two more strips beside it */
  const strip=(x,y,z,w,l,t,rz,boxes)=>{const g=press(),n=5;for(let i=0;i<n;i++){const v=i/n,q=(i+1)/n,zz=v=>.10*Math.sin(v*5+x*3),W=k=>i===n-1&&k?.7:1;g.quad([-w/2,-v*l,zz(v)],[w/2,-v*l,zz(v)],[w/2,-q*l,zz(q)],[-w/2,-q*l-(i===n-1?.18:0),zz(q)],i%2?PA:'#f1e3bd',{});if(boxes&&i<n){const y=-(v+.5/n)*l,Z=zz(v+.5/n)+.03,b=w*.13,X=-w*.28,L=(a,b)=>g.strip(V(a),V(b),.026,V([0,0,1]),INK);L([X-b,y-b,Z],[X+b,y-b,Z]);L([X+b,y-b,Z],[X+b,y+b,Z]);L([X+b,y+b,Z],[X-b,y+b,Z]);L([X-b,y+b,Z],[X-b,y-b,Z]);L([-w*.05,y+.03,Z],[w*.38,y+.03,Z]);L([-w*.05,y-.06,Z],[w*.25,y-.06,Z]);}}return place(g.out(),[x,y,z],[t,0,rz]);};
  add(strip(0,3.62,1.40,.62,1.75,.12,.03,true),strip(-.58,3.45,1.02,.32,1.25,.1,-.06,false),strip(.58,3.45,1.02,.32,1.4,.1,.07,false),place(seal(.17,7),[-.58,3.4,1.10]),place(seal(.17,9),[.58,3.4,1.10]));
  /* skirt of folded points */
  for(let i=0;i<9;i++){const a=(i-4)*.40,x=Math.sin(a),z=Math.cos(a),b=.2,c=[PA2,BL,MAP][i%3],e=[x*1.12,1.35+.3*(i%2),.1+z*.85];K.quad([Math.sin(a-b)*.7,3.15,.1+Math.cos(a-b)*.55],[x*.78,3.2,.1+z*.66],[x*1.02,2.3,.1+z*.92],[Math.sin(a-b*1.4)*.92,2.35,.1+Math.cos(a-b*1.4)*.72],c,{nv:2,face:[x,0,z]});K.quad([x*.78,3.2,.1+z*.66],[Math.sin(a+b)*.7,3.15,.1+Math.cos(a+b)*.55],[Math.sin(a+b*1.4)*.92,2.35,.1+Math.cos(a+b*1.4)*.72],[x*1.02,2.3,.1+z*.92],c===BL?BL2:c===PA2?PA3:MAP2,{nv:2,face:[x,0,z]});K.quad([Math.sin(a-b*1.4)*.92,2.35,.1+Math.cos(a-b*1.4)*.72],[x*1.02,2.3,.1+z*.92],e,e,c,{nv:1,face:[x,0,z]});K.quad([x*1.02,2.3,.1+z*.92],[Math.sin(a+b*1.4)*.92,2.35,.1+Math.cos(a+b*1.4)*.72],e,e,c===BL?BL2:c===PA2?PA3:MAP2,{nv:1,face:[x,0,z]});}
  /* ---- legs: backward knees, toes of ruler and nib ---- */
  for(const s of [-1,1]){const f=s<0?.45:-.05,H=[s*.5,2.75,.1],N=[s*.98,1.85,-.45+f*.4],E=[s*.95,.36,.25+f];folds(K,spline([[...H,.40],[...N,.24]],3),[PA,PA2,MAP]);folds(K,spline([[...N,.2],[...E,.13]],5),[PA2,BL,PA],{flare:1.3});add(mesh(crag(.24,3),BL2,{at:N}),aim(mesh(spike(.26,.7,{d:.5}),PA),N,[s*.2,.5,-1]),mesh(crag(.21,5),BL2,{at:E}));for(let i=0;i<3;i++)add(mesh(ring(.215-.012*i,.028,{n:7,m:3}),RED,{at:[s*(.975-.004*i),.95-i*.09,-.02+f*.75+i*.045],rot:[1.2,0,0]}));
    for(let i=0;i<4;i++){const a=i===3?3.0:(i-1)*.62+s*.12,x=Math.sin(a),z=Math.cos(a),l=i===3?.55:.85,M=[E[0]+x*l*.55,.42,E[2]+z*l*.55],e=[E[0]+x*l,.16,E[2]+z*l];add(limb([[...E,.13],[...M,.115],[...e,.09]],i%2?PA2:PA,{n:4,seed:i}));add(aim(i%2?nib(.62,.24):ruler(.6,.19,i),[e[0]-x*.05,e[1]+.02,e[2]-z*.05],[x,-.16,z],0).rotateY(i%2?0:0));}}
  /* ---- arms: thin folded paper with long drawing-tool fingers ---- */
  const arm=(s,sh,el,wr,dir,sd,face,hold)=>{folds(K,spline([[...sh,.32],[...el,.2]],4),[PA,PA2,BL]);folds(K,spline([[...el,.24],[...wr,.13]],4),[MAP,PA2,PA]);add(mesh(crag(.2,2),BL2,{at:el}));if(hold)return;const g=group(mesh(crag(.27,sd),BL2,{at:[0,.1,0],scale:[1.15,1,.7]}),mesh(ring(.2,.04,{n:8,m:3}),RED,{at:[0,-.1,0],rot:[1.57,0,0]}));
    for(let i=0;i<4;i++){const u=(i-1.5)/1.5,k=[u*.24,.24,0],m=[u*.46,.68-.1*Math.abs(u),.10],d=[u*.34,.95,.42];g.add(limb([[...k,.085],[...m,.07]],i%2?PA:PA2,{n:4,seed:i}));g.add(aim(i%2?nib(.82,.21):ruler(.92,.17,i+sd),m,d));}g.add(aim(nib(.6,.2),[-s*.25,.12,.05],[-s*.8,.5,.5]));add(orient(g,wr,dir,face));};
  arm(1,[1.0,4.8,.25],[1.85,3.75,.5],[1.72,3.3,1.42],0,3,0,true);{const q=group(quill(5.3,1.5,PA,4,.60),place(grip(.62,BL2,'#f0dcae',{seed:3}),[0,3.05,0],[0,-.5,0]));add(place(q,[1.66,.42,1.62],[-.03,0,-.10]));}arm(-1,[-1.0,4.8,.25],[-1.75,3.95,.5],[-1.62,4.2,1.45],[-.12,1,.42],6,[.2,-.2,1]);
  /* the great quill he never sets to paper */
  /* ---- neck: a snake of folded cups ---- */
  const NK=spline([[0,5.0,.15,.46],[0,5.75,-.15,.38],[0,6.6,-.08,.33],[0,7.3,.35,.33]],9);folds(K,NK,[PA2,'#b99f6c',BL2,PA2],{flare:1.3,over:1.35,n:6});[2,4,6].forEach(i=>add(orient(group(mesh(ring(NK[i][3]*1.16,.035,{n:9,m:3}),RED,{rot:[1.57,0,0]})),NK[i].slice(0,3),V(NK[i+1]).sub(V(NK[i-1])).toArray())));
  /* compass dial behind the head */
  const D=group(mesh(loft([{y:-.04,rx:1.40,rz:1.40},{y:.02,rx:1.40,rz:1.40}],{n:28}),'#14264a',{at:[0,0,-.06],rot:[1.57,0,0],jit:.05,grad:0}),mesh(ring(1.42,.075,{n:28,m:4}),GO,{kind:'metal'}),mesh(ring(1.16,.03,{n:28,m:3}),'#8d6a2e',{kind:'metal'}));for(let i=0;i<32;i++){const a=i/32*6.283;D.add(mesh(box(i%4?.03:.06,i%4?.13:.22,.05),i%4?GO:RED,{kind:i%4?'metal':'matte',at:[Math.cos(a)*1.28,Math.sin(a)*1.28,0],rot:[0,0,a-1.57]}));}for(let i=0;i<8;i++){const a=i/8*6.283+1.57,l=i%2?1.62:2.1;for(const q of [-1,1])D.add(mesh(geo([0,0,.1,Math.cos(a)*l,Math.sin(a)*l,0,Math.cos(a+q*.36)*.55,Math.sin(a+q*.36)*.55,0]),q>0?(i%2?MAP2:BL2):(i%2?'#6f5430':'#1b3a69')));}
  add(place(D,[.0,7.6,-.55],[-.05,-.1,.12],1.3));
  /* ---- head ---- */
  const h=group(),H=press(),m=(s,p)=>[s*p[0],p[1],p[2]];
  h.add(mesh(hull([{z:-.62,h:[[0,.22],[.18,.12],[.2,-.1],[0,-.2]]},{z:-.1,h:[[0,.46],[.36,.26],[.43,-.08],[.2,-.36],[0,-.38]]},{z:.38,h:[[0,.32],[.24,.2],[.31,-.08],[.17,-.28],[0,-.3]]},{z:.62,h:[[0,.18],[.13,.1],[.17,-.06],[.1,-.18],[0,-.2]]}],{}),'#f7eed6',{seed:4,jit:.05}));
  /* beak: a compass needle, red above, ink steel below, wide open */
  const nd=(l,w,t,c,c2,up)=>{const g=group();for(const s of [-1,1])g.add(mesh(geo([0,up*t,-.05,s*w,0,.12,0,up*t*.55,l, 0,0,-.0,s*w,0,.12,0,up*t*.55-up*.02,l, 0,up*t,-.05,s*w,0,.12,0,0,-.12]),s>0?c:c2,{seed:s+3,jit:.05,grad:.1}));return g;};
  h.add(place(nd(1.95,.23,.24,RED,'#c42f28',1),[0,.03,.45],[.10,0,0]),place(nd(1.45,.20,.18,'#9dbfe0','#6f97c4',-1),[0,-.17,.42],[.42,0,0]));
  h.add(mesh(poly([[-.12,0],[.12,0],[.02,.95],[-.02,.95]]),'#5a1216',{at:[0,-.08,.5],rot:[1.75,0,0]}));
  for(const s of [-1,1]){for(let i=0;i<7;i++){const u=i/7;h.add(horn([s*(.20-.022*i),.02-.03*i,.62+i*.17],[s*.1,-1,.12],.17-.013*i+(i%2)*.05,.034,'#f4e8c8',{rings:2,curl:[0,0,0],n:3}));if(i<5)h.add(horn([s*(.17-.025*i),-.2-.07*i,.62+i*.17],[s*.1,1,.1],.12,.03,'#f4e8c8',{rings:2,curl:[0,0,0],n:3}));}
    /* pivot of the needle */
    h.add(place(group(mesh(loft([{y:-.03,rx:.13,rz:.13},{y:.03,rx:.12,rz:.12}],{n:9}),GO,{kind:'metal',rot:[1.57,0,0]}),mesh(gem(.045,1),RED,{at:[0,0,.05]})),[s*.235,-.12,.5],[0,s*1.25,0]));
    /* mask of ink round the eye, eye, folded brow */
    H.quad(m(s,[.10,.34,.50]),m(s,[.46,.34,-.12]),m(s,[.50,-.12,-.1]),m(s,[.24,-.14,.46]),INK,{face:[s,0,.5]});
    h.add(glare([s*.405,.10,.20],.68,s,A,{h:.46,tilt:.42,socket:'#0c1428',rot:[0,s*1.02,0]}));
    H.quad(m(s,[.05,.30,.66]),m(s,[.05,.52,.1]),m(s,[.60,.72,-.42]),m(s,[.52,.30,.16]),'#f7eed6',{nu:1,nv:2,face:[s*.5,1,.4],edge:PA3});H.quad(m(s,[.05,.30,.66]),m(s,[.52,.30,.16]),m(s,[.48,.22,.14]),m(s,[.09,.2,.62]),PA3,{face:[s,0,1]});
    /* cheeks: folded points going back, like ears of a page */
    for(let i=0;i<4;i++)H.quad(m(s,[.36,.18-i*.13,.0]),m(s,[.33,-.02-i*.1,.14]),m(s,[.95-i*.12,.42-i*.36,-.55-i*.05]),m(s,[.95-i*.12,.42-i*.36,-.55-i*.05]),['#f7eed6',BL,'#e9d8ae',BL2][i],{nv:2,face:[s,0,.6]});}
  /* red crest of the crane, folded in tall points */
  for(let i=0;i<5;i++){const u=(i-2)/2,b=[u*.2,.42,.05],e=[u*.62,1.42-.32*u*u,-.42],w=.15;H.quad([b[0]-w,.36,-.1],[b[0],.44,.16],e,e,i%2?RED:'#f2513f',{face:[0,.4,1]});H.quad([b[0],.44,.16],[b[0]+w,.36,-.1],e,e,RED2,{face:[0,.4,1]});}
  h.add(H.out(),drip([0,-.02,2.32],.62,.06),drip([0,-.72,1.55],.5,.05),drip([.09,-.45,1.1],.36,.04));add(place(h,[.08,7.5,.62],[.16,-.44,-.05],1.92));
  add(K.out());
  /* ---- the floor: spilled ink, crumpled first drafts, rolled plans ---- */
  add(mesh(loft([{y:0,rx:1.7,rz:1.25},{y:.05,rx:1.6,rz:1.15}],{n:15,jag:.12,seed:4}),INK,{kind:'metal',at:[0,0,.35],jit:.12,grad:0}));
  [[-1.55,.95,.26],[1.45,1.25,.22],[-1.95,.1,.2],[.2,1.65,.18],[1.95,.2,.24]].forEach(([x,z,q],i)=>add(mesh(crag(q,i+3,{jag:.24}),i%2?PA2:PA,{at:[x,q*.8,z],seed:i})));
  [[-1.5,-.4,.5,PA],[1.6,-.55,-.4,BL]].forEach(([x,z,a,c],i)=>add(place(group(mesh(tube([[0,-.65,0,.15],[0,.65,0,.15]],{n:8}),c),mesh(ring(.155,.03,{n:8,m:3}),RED,{rot:[1.57,0,0]}),mesh(ring(.1,.02,{n:8,m:3}),PA3,{at:[0,.66,0],rot:[1.57,0,0]})),[x,.16,z],[1.5,0,a+1.2])));
  add(motes(16,.9,2.0,.6,7,A,{size:.045}));
  return {root,az:.16,el:-.05,exposure:1.12};}
