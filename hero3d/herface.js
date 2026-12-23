/* Her face: an oval of many small facets with a soft jaw, a small upturned nose, full lips and waves of hair out of the hood.
   Same origin as the other head pieces (chin at y 0, looking +z). Eyes, lashes and brows are made with the headgear (parts/helm.js eyes) */
import {THREE,geo,loft,mesh} from './kit.js';
const lerp=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1],f=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0]))),s=f*f*(3-2*f);return [a[1]+(b[1]-a[1])*s,a[2]+(b[2]-a[2])*s];};
/* height, half width, depth in front */
const T=[[-.020,.040,.168],[.005,.078,.196],[.040,.116,.203],[.085,.148,.199],[.135,.171,.196],[.190,.184,.196],[.245,.187,.194],[.300,.178,.184],[.440,.100,.120]];
const bump=(x,y,cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
const P=(a,y)=>{const [rx,rz]=lerp(T,y),x=Math.sin(a)*rx;let z=Math.cos(a)*rz;const ax=Math.abs(x);
  z+=.010*bump(ax,y,.105,.150,.050,.045)/* cheek */-.004*bump(ax,y,.070,.226,.040,.026)/* eye socket */+.008*bump(ax,y,0,.012,.040,.022)/* chin */+.007*bump(ax,y,0,.088,.050,.022)/* mouth */+.012*bump(ax,y,0,.215,.020,.050)/* bridge */;return [x,y,z];};
const on=(x,y,e=0)=>{const [rx]=lerp(T,y),p=P(Math.asin(Math.max(-1,Math.min(1,x/rx))),y);return [x,y,p[2]+e];};
/* how far forward her face is at a point */
export const herZ=(x,y)=>on(x,y)[2];
export function herFace(sk,skin,tube){const o=[],mix=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString();
  const Y=[-.020,.004,.034,.070,.110,.152,.192,.232,.280,.350,.440],N=10,A=i=>(-1+2*i/N)*1.95;
  /* the hood's shade starts at the eyes and stays soft, so her eyes keep a face around them */
  for(let j=0;j<Y.length-1;j++){const v=[],y=(Y[j]+Y[j+1])/2,k=Math.max(0,Math.min(1,(y-.176)/.12));for(let i=0;i<N;i++){const h=(j+i)%2,a=P(A(i),Y[j]),b=P(A(i+1),Y[j]),c=P(A(i+1),Y[j+1]),d=P(A(i),Y[j+1]);h?v.push(...a,...b,...c,...a,...c,...d):v.push(...a,...b,...d,...b,...c,...d);}
    o.push(mesh(geo(v),mix(mix(skin,'#ffffff',.06),sk('#4a2c20'),k*.86),{jit:.022,grad:.02,seed:j+3}));}
  /* under the chin and a slim neck */
  const u=[];for(let i=0;i<N;i++)u.push(...P(A(i+1),-.020),...P(A(i),-.020),0,-.015,.03);o.push(mesh(geo(u),sk('#9c6a48'),{jit:.03}));
  o.push(mesh(loft([{y:-.19,rx:.105,rz:.10,z:-.035},{y:-.10,rx:.082,rz:.085,z:-.02},{y:.05,rx:.090,rz:.095,z:-.02}],{n:10,cap:false}),sk('#b67f55'),{grad:.4,jit:.04}));
  /* nose: narrow bridge, small round tip that points up a little */
  const n=(y,w,h)=>({y,pts:[[w,-.012],[w*.55,h*.72],[0,h],[-w*.55,h*.72],[-w,-.012]].reverse().map(p=>[p[0],p[1]+on(0,y)[2]])});
  o.push(mesh(loft([n(.131,.013,.006),n(.139,.021,.024),n(.150,.021,.031),n(.162,.015,.024),n(.186,.011,.013),n(.226,.009,.004)]),mix(skin,'#ffffff',.12),{jit:.02,grad:.12}));
  [-1,1].forEach(k=>o.push(mesh(geo([...on(k*.007,.1335,.016),...on(k*.016,.1345,.010),...on(k*.011,.1385,.019)]),sk('#7a4a34'),{jit:0,grad:0})));
  /* lips: bow above, fuller below, corners up */
  const S=(x,y,e)=>on(x*.86,.0885+(y-.0885)*.88,e),up=mix(mix('#a8443f',sk('#a8443f'),.6),skin,.22),lo=mix(mix('#c4625a',sk('#c4625a'),.6),skin,.28),tri=(c,...p)=>o.push(mesh(geo(p.flat()),c,{jit:.02,grad:0}));
  [-1,1].forEach(k=>{const C=S(k*.047,.0935,.002),M=S(k*.020,.0885,.010),M0=S(0,.0895,.011),K=S(k*.013,.1045,.008),D=S(0,.0995,.009),E=S(k*.032,.0985,.006),B=S(k*.017,.0700,.009),B0=S(0,.0685,.010),G=S(k*.034,.0785,.006),Q=S(k*.012,.0785,.0155),f=(c,a,b,d)=>k>0?tri(c,a,b,d):tri(c,a,d,b);
    f(up,C,E,M);f(up,E,K,M);f(up,K,D,M);f(up,D,M0,M);f(lo,C,M,G);f(lo,M,Q,G);f(lo,M,M0,Q);f(lo,G,Q,B);f(lo,Q,B0,B);f(lo,M0,[0,Q[1],Q[2]],Q);f(lo,Q,[0,Q[1],Q[2]],B0);
    f('#5a2320',S(k*.050,.0950,.0025),M,C);f('#5a2320',M,S(k*.020,.0872,.0105),S(0,.0880,.0115));f('#5a2320',M,S(0,.0880,.0115),M0);});
  /* hair: a parted fringe under the brim and long waves in front of the shoulders */
  const H=['#6b3d22','#7d4a2a','#94603a'],lock=(pts,rs,c,s)=>o.push(mesh(tube(pts,rs,{n:6,flat:.6}),H[c],{seed:s,jit:.12,grad:.22}));
  [-1,1].forEach(k=>{const m=(l)=>l.map(p=>[k*p[0],p[1],p[2]]);
    lock(m(k>0?[[-.030,.345,.200],[.036,.322,.224],[.104,.286,.222],[.150,.232,.204],[.176,.160,.182],[.180,.110,.172]]:[[.036,.345,.196],[.078,.305,.218],[.128,.268,.210],[.160,.212,.190],[.178,.150,.172]]),k>0?[.012,.030,.034,.030,.020,.003]:[.010,.024,.028,.022,.003],1,k+3);
    /* a thin strand across the outer corner of the eye */
    lock(m([[.062,.312,.220],[.104,.268,.222],[.122,.220,.208],[.126,.172,.200]]),[.008,.013,.011,.002],2,k+11);
    lock(m([[.120,.300,.150],[.182,.210,.160],[.206,.110,.165],[.196,.010,.190],[.216,-.080,.235],[.204,-.180,.278],[.170,-.265,.300],[.178,-.330,.300]]),[.020,.038,.042,.040,.040,.034,.022,.003],0,k+5);
    lock(m([[.150,.250,.172],[.186,.150,.192],[.180,.055,.204],[.160,-.030,.236],[.172,-.110,.272],[.150,-.190,.296],[.128,-.235,.302]]),[.010,.022,.026,.026,.024,.016,.002],2,k+7);
    lock(m([[.190,.200,.110],[.226,.080,.120],[.236,-.040,.160],[.250,-.140,.210],[.238,-.230,.250]]),[.018,.030,.032,.024,.003],1,k+9);});
  return o;}
