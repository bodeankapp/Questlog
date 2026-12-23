/* The hero's body: an original stocky wanderer. Joints are groups; every limb hangs down -y from its joint.
   MEASURES (units; hero about 3.1 tall, stands on y 0, faces +z). Heavy, stylised proportions: big hands, boots and shoulders.
     joint       local origin                         what hangs there
     hips        y 1.44, body centre                  pelvis: y -.20..+.16, half width .32, half depth .23
     torso       hips +.12                            waist y0 (rx .30 rz .22) -> ribs y.46 (rx .42 rz .29) -> shoulders y.76 (rx .43 rz .25)
     head        torso (0,.90,.04), origin = chin     head: y 0..+.50, rx .21 rz .23, face at z +.21; eyes y .24. Neck y -.14..+.05 r .12
     armL/armR   torso (+-.46, .74, 0)                upper arm length .46, r .155 -> .125
     foreL/R     arm -.46                             forearm length .44, r .125 -> .095
     handL/R     fore -.44                            a real hand: palm on the outer side, four fingers, a thumb on the +z side. Closed (grip) its fingers form
                                                      a tunnel along local z through HOLD (0,-.145,0), radius about .06: the handle runs through there
     legL/R      hips (+-.18, -.10, 0)                thigh length .60, r .20 -> .15
     shinL/R     leg -.60                             shin length .56, r .15 -> .11
     footL/R     shin -.56                            sole y -.17, toe z +.36, heel z -.15, half width .13
     back        torso (0,.55,-.27)                   capes, quivers, shields, a weapon on the back
     belt        hips (0,.14,0)                       belts and pouches: rx .335 rz .25
   L = +x side (the hero's own left), R = -x side. */
import {THREE,C,rng,geo,loft,plate,mesh,group,place,box,bake} from './kit.js';
import {skinShade} from './figure.js';
export function rig(f){const J={},mk=(n,p,at)=>{const g=new THREE.Group();g.name=n;g.position.set(...at);J[n]=g;if(p)J[p].add(g);return g;};
  mk('root',null,[0,0,0]);mk('hips','root',[0,1.44+f.dy,0]);mk('torso','hips',[0,.12,0]);mk('head','torso',[0,.90*f.ty,.04*f.dp]);mk('back','torso',[0,.55*f.ty,-.27*f.dp]);mk('belt','hips',[0,.14,0]);
  [['L',1],['R',-1]].forEach(([s,d])=>{mk('arm'+s,'torso',[d*.46*f.sh,.74*f.ty,0]);mk('fore'+s,'arm'+s,[0,-.46*f.al,0]);mk('hand'+s,'fore'+s,[0,-.44*f.al,0]);mk('leg'+s,'hips',[d*.18*(f.hp+f.lt)/2,-.10,0]);mk('shin'+s,'leg'+s,[0,-.60*f.ll,0]);mk('foot'+s,'shin'+s,[0,-.56*f.ll,0]);});
  /* resting pose: feet planted wide, chest forward, arms away from the body, head a little down */
  J.torso.rotation.set(.07,.10,0);J.head.rotation.set(.05,-.16,0);
  J.armL.rotation.set(.12,0,.36);J.foreL.rotation.set(-.50,0,-.16);J.armR.rotation.set(-.02,0,-.40);J.foreR.rotation.set(-.55,0,.18);
  J.legL.rotation.set(-.16,.30,.20);J.shinL.rotation.set(.16,0,-.08);J.footL.rotation.set(0,.10,-.12);
  J.legR.rotation.set(.06,-.36,-.21);J.shinR.rotation.set(.08,0,.08);J.footR.rotation.set(-.14,-.10,.13);
  return J;}
/* ---- shape helpers for the body ---- */
const V=(...a)=>new THREE.Vector3(...a);
/* faceted tube along a path: hair locks, fingers, rolls. rs = half width per point (0 = sharp tip), flat = thickness / width */
function tube(pts,rs,{n=4,flat=1,up=[0,0,1],cap=true}={}){const P=pts.map(p=>V(...p)),v=[],R=P.map((p,i)=>{const t=P[Math.min(i+1,P.length-1)].clone().sub(P[Math.max(i-1,0)]).normalize(),s=V(...up).cross(t).normalize(),u=t.clone().cross(s),o=[];for(let k=0;k<n;k++){const a=(k+.5)/n*Math.PI*2;o.push(p.clone().addScaledVector(s,Math.cos(a)*rs[i]).addScaledVector(u,Math.sin(a)*rs[i]*flat).toArray());}return o;});
  const t=(a,b,c)=>v.push(...a,...b,...c);for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const j=(k+1)%n;t(R[i][k],R[i][j],R[i+1][j]);if(rs[i+1]>.004)t(R[i][k],R[i+1][j],R[i+1][k]);}
  if(cap)for(let k=1;k<n-1;k++){t(R[0][0],R[0][k+1],R[0][k]);if(rs[rs.length-1]>.004){const e=R[R.length-1];t(e[0],e[k],e[k+1]);}}return geo(v);}
/* torn ribbon along a path: hgt = half height per point; ragged edges and a split end */
function strip(pts,hgt,{seed=1,rag=.1,lean=.13,fork=null}={}){const r=rng(seed),v=[],E=pts.map((p,i)=>{const h=hgt[i],K=fork&&i===pts.length-1?fork:[0,0,0],a=i&&i<pts.length-1?1+(r()-.5)*2*rag:1,b=i&&i<pts.length-1?1+(r()-.5)*2*rag:1,z=i%2?lean:-lean;return [[p[0]+K[0],p[1]+h*a,p[2]+h*z],[p[0]-h*.1+K[1],p[1]+h*.05,p[2]-h*z*.9],[p[0]+K[2],p[1]-h*b,p[2]+h*z]];}),t=(a,b,c)=>v.push(...a,...b,...c);
  for(let i=0;i<E.length-1;i++)for(let k=0;k<2;k++){const a=E[i][k],b=E[i][k+1],c=E[i+1][k+1],d=E[i+1][k];if((i+k)%2){t(a,b,d);t(b,c,d);}else{t(a,b,c);t(a,c,d);}}return geo(v);}
/* small wedge stitches along a path of points, all facing direction o */
function seam(pts,n,{w=.05,h=.018,o=[0,0,1]}={}){const v=[],P=pts.map(p=>V(...p)),O=V(...o);for(let i=0;i<n;i++){const f=(i+.5)/n*(P.length-1),k=Math.min(P.length-2,Math.floor(f)),d=P[k+1].clone().sub(P[k]).normalize(),c=P[k].clone().lerp(P[k+1],f-k),s=d.clone().cross(O).normalize(),z=i%2?.35:-.2,q=(a,b)=>c.clone().addScaledVector(s,a*w/2).addScaledVector(d,b*h+a*z*h).toArray();v.push(...q(-1,.5),...q(1,.4),...q(1,-.4),...q(-1,.5),...q(1,-.4),...q(-1,-.5));}return geo(v);}
/* coat panel hanging from the belt between two angles (0 = front, + = the hero's left). at(u,v,off) gives a point on its surface */
function panel({a0,a1,h,nx=5,ny=3,fx=.40,fz=.30,pleat=.022,torn=.22,seed=1,rx=.342,rz=.262,off=0,y=-.045}){const r=rng(seed),L=[],K=[],N=[];for(let i=0;i<=nx;i++){L.push((Array.isArray(h)?h[0]+(h[1]-h[0])*i/nx:h)*(1-(i%2?torn*(.55+r()*.6):r()*torn*.3)));K.push((i%2?1:-1)*pleat*(.7+r()*.6));N.push((r()-.5)*.5/nx);}
  const li=(A,u)=>{const f=Math.max(0,Math.min(1,u))*nx,i=Math.min(nx-1,Math.floor(f));return A[i]+(A[i+1]-A[i])*(f-i);},at=(u,v,e=0)=>{const a=a0+(a1-a0)*(u+li(N,u)*v),H=li(L,u)*v,g=off+e+li(K,u)*v;return [Math.sin(a)*(rx+fx*H+g),y-H,Math.cos(a)*(rz+fz*H+g)];};
  const v=[],t=(...p)=>p.forEach(q=>v.push(...q));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=at(i/nx,j/ny),b=at((i+1)/nx,j/ny),c=at((i+1)/nx,(j+1)/ny),d=at(i/nx,(j+1)/ny);(i+j)%2?t(a,d,b,b,d,c):t(a,d,c,a,c,b);}return {g:geo(v),at,mid:(a0+a1)/2};}
/* a patch lying on a panel surface */
function patch(at,u0,u1,v0,v1,e=.014){const a=at(u0,v0,e),b=at(u1,v0+.02,e),c=at(u1-.02,v1,e),d=at(u0+.03,v1-.03,e),m=at((u0+u1)/2,(v0+v1)/2,e+.006);return geo([a,b,m,b,c,m,c,d,m,d,a,m].flat());}
/* a piece that sways: one baked mesh hinged at `at`. sway = {x,y,z: swing in radians, s: speed, p: phase, one: only swing outwards} (read by idle) */
export function swing(at,sway,...kids){const g=bake(group(place(group(...kids),at.map(a=>-a))));g.position.set(...at);g.userData.live=true;g.userData.sway=sway;return g;}
/* named pieces, so gear can hide what it covers: face torso upper fore hand pelvis thigh shin foot scarf beltbase skirt */
/* centre of the closed hand, where a handle runs through (along local z, thumb side = +z) */
export const HOLD=[0,-.145,0];
/* one hand. d = +1 left, -1 right (its outer side); grip: closed round a handle, else hanging loosely.
   Fingerless leather glove: palm, back and first finger bones are leather, the rest is skin, so every finger reads */
function handOf(d,grip,glove,seed){const o=[],skin=C.skin,K=[[.079,.90],[.027,1.0],[-.026,.97],[-.077,.84]],rd=.0285,L=(pts,rs,c,k)=>o.push(mesh(tube(pts.map(p=>[d*p[0],p[1],p[2]]),rs,{n:6,up:[0,0,1]}),c,{seed:seed+k,jit:.07,grad:.16}));
  /* palm and back of the hand: narrow at the wrist, wide at the knuckles, hollow on the palm side */
  const pal=(y,a,b,z)=>({y,pts:[[d*b,-z*.72],[d*b,z*.72],[d*(b*.6+a*.4),z],[d*a,z*.8],[d*a,-z*.8],[d*(b*.6+a*.4),-z]]});
  o.push(mesh(loft([pal(-.205,.046,.098,.100),pal(-.165,.050,.122,.112),pal(-.095,.046,.118,.106),pal(-.035,-.020,.092,.082),pal(.03,-.062,.066,.066)]),glove,{seed,jit:.09,grad:.2}));
  /* heel of the thumb */
  o.push(mesh(loft([{y:-.125,rx:.030,rz:.034,x:d*.035,z:.092},{y:-.080,rx:.046,rz:.046,x:d*.018,z:.080},{y:-.020,rx:.040,rz:.040,x:d*.008,z:.050}],{n:6}),glove,{seed:seed+2,jit:.08}));
  if(grip){const cx=-.004,cy=HOLD[1],P=(a,R)=>[cx+Math.cos(a)*R,cy-Math.sin(a)*R],rad=x=>x*Math.PI/180;
    K.forEach(([z,k],i)=>{const R=.094,A=[22,62,104,146,188,222].map((a,j)=>{const q=P(rad(a),R+(j===2||j===4?.004:0));return [...q,z*(1-j*.012)];});
      L(A.slice(0,3),[rd*1.12,rd*1.16,rd*1.06],glove,i+3);L(A.slice(1).map((q,j)=>j?q:[(q[0]+A[2][0])/2,(q[1]+A[2][1])/2,q[2]]),[rd*.98,rd*1.04,rd*1.02,rd*.98,rd*.72],skin,i+9);
      o.push(mesh(new THREE.OctahedronGeometry(rd*1.05,0),'#8a5533',{at:[d*(.104),-.176,z],scale:[.9,1.1,.95],seed:i,jit:.08}));});
    /* thumb: from the wrist over the front of the handle, down across the first two fingers */
    L([[.022,-.075,.100],[-.048,-.060,.122]],[.040,.038],glove,20);L([[-.034,-.062,.120],[-.082,-.078,.104],[-.120,-.128,.076],[-.122,-.172,.056]],[.034,.036,.034,.022],skin,21);}
  else{K.forEach(([z,k],i)=>{const b=i===3?.016:i===0?-.008:0,l=k,q=[[.076,-.180],[.074,-.232*1],[.050,-.232-.052*l],[.006-b,-.232-.088*l],[-.034-b,-.232-.100*l]].map((p,j)=>[p[0],p[1],z*(1+j*.012)]);
      L(q.slice(0,2),[rd*1.12,rd*1.10],glove,i+3);L([[q[1][0],q[1][1]+.018,q[1][2]],...q.slice(1)],[rd*.96,rd*1.02,rd*1.0,rd*.94,rd*.66],skin,i+9);
      o.push(mesh(new THREE.OctahedronGeometry(rd*1.05,0),'#8a5533',{at:[d*.106,-.186,z],scale:[.9,1.1,.95],seed:i,jit:.08}));});
    L([[.022,-.070,.098],[.004,-.120,.132]],[.040,.037],glove,20);L([[.006,-.110,.128],[-.012,-.160,.146],[-.036,-.208,.142]],[.034,.034,.022],skin,21);}
  /* strap over the back of the hand, folded cuff at the wrist */
  o.push(mesh(plate([[-.088,-.024],[.088,-.024],[.080,.024],[-.080,.024]],.016),C.leatherDark,{at:[d*.118,-.110,0],rot:[0,Math.PI/2,d*.05],jit:.1}),mesh(loft([{y:-.018,rx:.104,rz:.108},{y:.05,rx:.128,rz:.132}],{n:7,rot:.2,cap:false,jag:.05,seed}),C.leather,{jit:.12}));
  return o;}
export function body(colors,grip={},female=false){const sk=skinShade(C.skin),c={accent:colors.accent||C.orange,skin:C.skin},o={};const S=(n,a,...k)=>{(o[n]=o[n]||[]).push([a,group(...k)]);};const sh='#7b7a5a',trou='#56583a',coat='#434a5c',coatLit='#535b6e',glove='#75452a',thread='#a8946a';
  /* head: only the lower face shows under the hood or helmet the hero always wears. Angular jaw, chin, mouth and nose tip in the light; from the nose bridge up the skin sinks into shadow */
  const hd=(y,f,k,b)=>({y,pts:[[f[0],f[1]],[-f[0],f[1]],[-k[0],k[1]],[-b[0],b[1]],[-b[2],b[3]],[b[2],b[3]],[b[0],b[1]],[k[0],k[1]]].reverse()}),shade='#120c0a',stub='#9c6a48',lit=sk('#dfaa7a'),lip=female?sk('#d0685a'):sk('#c98a62'),F=(col,...v)=>mesh(geo(v),col,{jit:.03,grad:.06});
  S('face','head',mesh(loft([{y:-.17,rx:.125,rz:.12,z:-.035},{y:.05,rx:.13,rz:.125,z:-.03}],{n:7,cap:false}),sk('#a8744d'),{grad:.5}),
    /* jaw to cheekbones */
    mesh(loft([hd(-.012,[.052,.180],[.095,.105],[.105,.0,.08,-.09]),hd(.040,[.066,.212],[.142,.120],[.170,.0,.12,-.13]),hd(.098,[.060,.188],[.158,.108],[.196,-.005,.14,-.16]),hd(.160,[.088,.190],[.178,.112],[.207,.0,.155,-.18]),hd(.205,[.098,.182],[.176,.106],[.207,.0,.16,-.19])],{cap:false}),c.skin,{jit:.06,grad:.22}),mesh(geo([.052,-.012,.180,-.052,-.012,.180,0,-.012,.03, .095,-.012,.105,.052,-.012,.180,0,-.012,.03, -.052,-.012,.180,-.095,-.012,.105,0,-.012,.03]),sk('#8a5b3b')),
    /* the shadow of the hood: skin that darkens in steps towards the brim, ragged lower edge across the cheeks */
    mesh(loft([hd(.174,[.095,.1915],[.182,.115],[.211,.0,.161,-.189]),hd(.203,[.101,.187],[.181,.111],[.212,.0,.164,-.194])],{cap:false}),sk('#63402c'),{jit:.14,grad:.1}),mesh(loft([hd(.203,[.101,.186],[.180,.110],[.211,.0,.163,-.193]),hd(.232,[.106,.190],[.180,.111],[.212,.0,.163,-.193])],{cap:false}),sk('#38221a'),{jit:.12,grad:.1}),mesh(loft([hd(.232,[.106,.190],[.180,.111],[.212,.0,.163,-.193]),hd(.264,[.112,.194],[.180,.112],[.212,.0,.163,-.193])],{cap:false}),sk('#1f130f'),{jit:.12,grad:.1}),
    mesh(loft([hd(.264,[.112,.194],[.180,.112],[.212,.0,.163,-.193]),hd(.30,[.115,.196],[.180,.112],[.212,.0,.163,-.193]),hd(.44,[.08,.13],[.13,.08],[.15,.0,.11,-.14])]),shade,{jit:.1,grad:.1}),
    ...[-1,1].flatMap(k=>[F(sk('#7d5239'),k*.030,.176,.1935,k*.097,.176,.1925,k*.072,.140,.1945),F(sk('#6b4530'),k*.097,.176,.1925,k*.183,.176,.116,k*.150,.143,.146),
      /* nostril wing */
      mesh(tube([[k*.026,.150,.196],[k*.034,.138,.180]],[.018,.012],{n:4}),sk('#b97a50'),{jit:.04})]),
    /* nose: lit tip, bridge going up into the dark */
    mesh(loft([{y:.128,pts:[[.030,.0],[0,.052],[-.030,.0]].reverse()},{y:.150,pts:[[.034,.0],[0,.088],[-.034,.0]].reverse()},{y:.204,pts:[[.027,.0],[0,.060],[-.027,.0]].reverse()}]),lit,{at:[0,0,.176],jit:.05,grad:.35}),mesh(loft([{y:.203,pts:[[.028,.0],[0,.062],[-.028,.0]].reverse()},{y:.285,pts:[[.022,.01],[0,.035],[-.022,.01]].reverse()}],{cap:false}),sk('#33201a'),{at:[0,0,.176],jit:.04}),
    /* mouth: relaxed, corners up in a small confident smile; soft lower lip */
    F(sk('#4a261a'),-.070,.106,.1905,-.034,.0905,.1985,-.030,.097,.1985, -.034,.0905,.1985,.036,.0905,.1985,-.030,.097,.1985, .036,.0905,.1985,.032,.097,.1985,-.030,.097,.1985, .036,.0905,.1985,.074,.110,.1900,.032,.097,.1985),
    F(lip,-.030,.0975,.199,.032,.0975,.199,.018,.108,.2005, -.030,.0975,.199,.018,.108,.2005,-.016,.108,.2005),F(lip,-.034,.090,.199,0,.073,.206,.036,.090,.199),F(sk('#a8714c'),-.026,.071,.205,.0,.062,.206,.026,.071,.205),
    mesh(loft([{y:-.022,pts:[[.050,-.02],[.030,.028],[-.030,.028],[-.050,-.02]].reverse()},{y:.024,pts:[[.066,-.01],[.038,.042],[-.038,.042],[-.066,-.01]].reverse()},{y:.058,pts:[[.050,-.01],[.024,.014],[-.024,.014],[-.050,-.01]].reverse()}]),lit,{at:[0,0,.186],jit:.06,grad:.35}),F(sk('#a06a45'),-.006,.020,.2295,.006,.020,.2295,0,-.014,.2205));
  /* her: two locks of hair that fall out of the hood, a braid over the shoulder */
  if(female)o.face[0][1].children.forEach(m=>{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+m.position.y;if(y<.10&&y>-.03)p.setX(i,p.getX(i)*(.74+.26*Math.max(0,y)/.10));}});
  if(female){const h='#6b3d22',h2='#8f5a34';S('face','head',...[-1,1].flatMap(k=>[
    mesh(tube([[k*.120,.33,.160],[k*.176,.22,.185],[k*.205,.09,.200],[k*.192,-.04,.235],[k*.215,-.15,.275],[k*.190,-.25,.300],[k*.150,-.30,.300]],[.022,.036,.042,.038,.034,.020,.003],{n:5,flat:.55}),h,{seed:k+4,jit:.16}),
    mesh(tube([[k*.100,.32,.180],[k*.150,.20,.206],[k*.172,.08,.222],[k*.150,-.01,.245],[k*.158,-.09,.268],[k*.135,-.14,.275]],[.012,.020,.022,.020,.014,.002],{n:4,flat:.6}),h2,{seed:k+8,jit:.12})]));}
  /* torso: thick linen shirt, padded vest over it, a strap that runs all the way round */
  const TR=[[-.2,.35,.255],[.2,.385,.295],[.5,.452,.345],[.78,.425,.262],[.95,.36,.22]],rad=y=>{let i=0;while(i<TR.length-2&&y>TR[i+1][0])i++;const a=TR[i],b=TR[i+1],f=(y-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];},
    on=(a,y,e=0)=>{const [x,z]=rad(y),k=1+.05*Math.abs(Math.sin(2*a));return [Math.sin(a)*(x*k+e),y,Math.cos(a)*(z*k+e)];},
    belt=(k0,k1,w,e,n)=>{const v=[],E=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let y=k0;for(let q=0;q<8;q++)y=k0+k1*on(a,y)[0];const p=on(a,y,e),d=.75*w;E.push([on(a,y+d,e-.03),[...on(a,y+d,e)],[...on(a,y-d,e)],on(a,y-d,e-.03)]);}for(let i=0;i<n;i++)for(let q=0;q<3;q++)v.push(...E[i][q],...E[i][q+1],...E[i+1][q+1],...E[i][q],...E[i+1][q+1],...E[i+1][q]);return geo(v);};
  S('torso','torso',mesh(loft([{y:-.08,rx:.31,rz:.23},{y:.12,rx:.32,rz:.235},{y:.46,rx:.41,rz:.285},{y:.68,rx:.435,rz:.27},{y:.82,rx:.30,rz:.20},{y:.90,rx:.14,rz:.14}],{n:10,rot:.31,jag:.02,cap:false}),sh,{grad:.35}),
    ...[-1,1].map(s=>mesh(loft([{y:-.12,pts:[[s*.05,.235],[s*.30,.13],[s*.345,-.05],[s*.24,-.20],[s*.03,-.245]]},{y:.20,pts:[[s*.06,.285],[s*.33,.17],[s*.375,-.05],[s*.27,-.235],[s*.03,-.275]]},{y:.50,pts:[[s*.115,.335],[s*.375,.21],[s*.445,-.03],[s*.32,-.27],[s*.03,-.325]]},{y:.78,pts:[[s*.19,.235],[s*.36,.15],[s*.42,-.02],[s*.32,-.20],[s*.05,-.24]]}],{cap:false}),coat,{jit:.12,grad:.3,seed:s+5})),
    /* folded lapels, lacing across the open front, seam down the back */
    ...[-1,1].map(s=>mesh(geo([s*.045,-.02,.268,s*.115,.0,.262,s*.135,.30,.322, s*.045,-.02,.268,s*.135,.30,.322,s*.07,.27,.322, s*.07,.27,.322,s*.135,.30,.322,s*.215,.56,.338, s*.07,.27,.322,s*.215,.56,.338,s*.115,.56,.35]),coatLit,{seed:s+8,jit:.1})),
    mesh(seam([[0,.09,.297],[0,.33,.340]],4,{w:.15,h:.02}),thread,{grad:0}),mesh(seam([[0,.02,-.285],[0,.30,-.318],[0,.62,-.318]],8,{w:.085,h:.018,o:[0,0,-1]}),thread,{grad:.1}),
    mesh(belt(.47,-.87,.062,.028,14),C.leather,{jit:.13,grad:.1}),mesh(plate([[-.062,-.075],[.062,-.075],[.062,.075],[-.062,.075]],.03,{bevel:.01}),C.brass,{kind:'metal',at:[-.02,.485,.388],rot:[-.05,0,.86]}),mesh(plate([[-.03,-.04],[.03,-.04],[.03,.04],[-.03,.04]],.036),C.leatherDark,{at:[-.02,.485,.388],rot:[-.05,0,.86]}));
  ['L','R'].forEach((s,i)=>{const d=i?-1:1;
    S('upper','arm'+s,mesh(loft([{y:-.42,rx:.15,rz:.15},{y:-.30,rx:.185,rz:.18},{y:-.05,rx:.18,rz:.185},{y:.09,rx:.11,rz:.13,x:-d*.04}],{n:7,rot:i*.4,jag:.05,seed:i+2}),sh,{seed:i+3,jit:.12,grad:.3}),mesh(loft([{y:-.50,rx:.115,rz:.115},{y:-.36,rx:.13,rz:.13}],{n:7,cap:false}),c.skin),
      /* layered shoulder flap, stitched along the edge */
      mesh(loft([{y:-.21,rx:.232,rz:.232,x:d*.02},{y:-.02,rx:.205,rz:.22},{y:.115,rx:.09,rz:.12,x:-d*.05}],{n:7,rot:.2,jag:.10,seed:i+31,cap:false}),coat,{seed:i+33,jit:.13}),mesh(loft([{y:-.10,rx:.232,rz:.24,x:d*.015},{y:.03,rx:.19,rz:.21,x:-d*.01},{y:.13,rx:.08,rz:.11,x:-d*.05}],{n:6,rot:.5,jag:.09,seed:i+35,cap:false}),coatLit,{seed:i+36,jit:.12}),
      mesh(seam([[-d*.05,-.145,.232],[d*.12,-.145,.21]],3,{w:.055,h:.02}),thread,{grad:0}));
    S('fore','fore'+s,mesh(loft([{y:-.42,rx:.085,rz:.09},{y:-.10,rx:.13,rz:.13},{y:.05,rx:.115,rz:.115}],{n:7,rot:i,cap:false}),c.skin,{seed:i+5}),
      /* leather bracer with straps */
      mesh(loft([{y:-.43,rx:.115,rz:.12},{y:-.30,rx:.128,rz:.133},{y:-.10,rx:.168,rz:.172}],{n:7,rot:.2,jag:.03,seed:i+6}),C.leatherDark,{jit:.14,seed:i+6}),...[-.16,-.29].map((y,k)=>mesh(loft([{y:y-.022,rx:.163-k*.022,rz:.168-k*.022},{y:y+.022,rx:.168-k*.022,rz:.173-k*.022}],{n:7,rot:.2,cap:false}),C.strap,{jit:.12})));
    S('hand','hand'+s,...handOf(d,!!grip[s],glove,i+7));
    /* baggy trousers gathered above the boots, knee wrap */
    S('thigh','leg'+s,mesh(loft([{y:-.62,rx:.165,rz:.17},{y:-.42,rx:.215,rz:.21},{y:-.10,rx:.225,rz:.235},{y:.10,rx:.17,rz:.20}],{n:8,rot:i*.3,jag:.05,seed:i+12,cap:false}),trou,{seed:i+11,grad:.35,jit:.13}),...(i?[]:[mesh(plate([[-.07,-.08],[.075,-.07],[.06,.08],[-.075,.065]],.012),'#7d6a42',{at:[.03,-.43,.215],rot:[.12,.12,.1]}),mesh(seam([[-.04,-.355,.226],[.10,-.35,.22]],3,{w:.045,h:.014}),thread,{grad:0}),mesh(seam([[-.03,-.505,.222],[.09,-.50,.216]],3,{w:.045,h:.014}),thread,{grad:0})]));
    S('shin','shin'+s,mesh(loft([{y:-.50,rx:.115,rz:.12},{y:-.26,rx:.165,rz:.17},{y:-.05,rx:.18,rz:.185},{y:.08,rx:.16,rz:.165}],{n:7,rot:i*.3,jag:.05,seed:i+14,cap:false}),trou,{seed:i+13,grad:.35,jit:.13}),mesh(loft([{y:-.10,rx:.186,rz:.196},{y:.04,rx:.182,rz:.192}],{n:7,rot:i*.3,jag:.04,seed:i+15,cap:false}),C.linen,{jit:.12}));
    /* chunky boots with folded cuffs */
    S('foot','shin'+s,mesh(loft([{y:-.60,rx:.13,rz:.14},{y:-.42,rx:.14,rz:.15},{y:-.22,rx:.185,rz:.19}],{n:7,rot:.25,jag:.03,seed:i+20,cap:false}),C.leather,{jit:.13,seed:i+21}),mesh(loft([{y:-.33,rx:.225,rz:.23},{y:-.24,rx:.232,rz:.238},{y:-.17,rx:.19,rz:.195}],{n:7,rot:.25,jag:.10,seed:i+22}),'#a87443',{jit:.13,seed:i+23}),mesh(loft([{y:-.50,rx:.15,rz:.162},{y:-.45,rx:.152,rz:.164}],{n:7,rot:.25,cap:false}),C.strap),mesh(plate([[-.035,-.035],[.035,-.035],[.035,.035],[-.035,.035]],.02),C.brass,{kind:'metal',at:[d*.05,-.475,.158],rot:[0,d*.3,0]}));
    S('foot','foot'+s,mesh(loft([{y:-.17,pts:[[.10,-.15],[.13,.10],[.10,.34],[-.10,.34],[-.13,.10],[-.10,-.15]].reverse()},{y:-.115,pts:[[.105,-.155],[.135,.10],[.105,.35],[-.105,.35],[-.135,.10],[-.105,-.155]].reverse()}],{cap:false}),'#2f2118'),mesh(loft([{y:-.115,pts:[[.095,-.14],[.125,.10],[.09,.33],[-.09,.33],[-.125,.10],[-.095,-.14]].reverse()},{y:-.02,pts:[[.10,-.14],[.125,.09],[.075,.28],[-.075,.28],[-.125,.09],[-.10,-.14]].reverse()},{y:.10,pts:[[.10,-.13],[.115,.05],[.06,.14],[-.06,.14],[-.115,.05],[-.10,-.13]].reverse()}]),C.leatherDark,{seed:i+17,jit:.13}));});
  S('pelvis','hips',mesh(loft([{y:-.24,rx:.24,rz:.19},{y:-.06,rx:.33,rz:.24},{y:.18,rx:.315,rz:.235}],{n:9,rot:.2,jag:.02}),trou,{grad:.3}));
  /* torn coat skirt: two front panels, two long tails behind over a dark lining, linen cloth in front. Every panel is hinged at the belt */
  const F1=panel({a0:.30,a1:1.42,h:[.60,.86],nx:5,torn:.28,seed:41}),F2=panel({a0:-.34,a1:-1.42,h:[.52,.80],nx:5,torn:.28,seed:46}),B1=panel({a0:1.32,a1:3.02,h:[.86,1.06],nx:7,ny:4,torn:.28,fz:.36,seed:52,off:.012}),B2=panel({a0:-1.32,a1:-3.0,h:[.80,.90],nx:7,ny:4,torn:.28,fz:.36,seed:58,off:.012}),LN=panel({a0:2.5,a1:3.78,h:.66,nx:5,ny:2,fz:.28,seed:63,torn:.3,off:-.022}),LC=panel({a0:-.31,a1:.31,h:.66,nx:3,ny:3,fz:.15,fx:.18,pleat:.012,torn:.14,seed:71,off:.022});
  const hang=(p,sw,col,seed,...x)=>{const m=p.mid;return swing([Math.sin(m)*.34,-.04,Math.cos(m)*.26],{x:-Math.cos(m)*sw,z:Math.sin(m)*sw,one:1,s:1.1+seed%3*.17,p:seed},mesh(p.g,col,{seed,jit:.14,grad:.34}),...x);},line=(p,u,v0,v1)=>[p.at(u,v0,.02),p.at(u,(v0+v1)/2,.02),p.at(u,v1,.02)],out=m=>[Math.sin(m),0,Math.cos(m)];
  S('skirt','belt',mesh(LN.g,'#262b37',{jit:.10,grad:.3}),
    hang(F1,.09,coat,41,mesh(seam(line(F1,.09,.12,.88),5,{o:out(.4)}),thread,{grad:.2})),hang(F2,.09,coat,42,mesh(seam(line(F2,.09,.12,.88),5,{o:out(-.4)}),thread,{grad:.2}),mesh(patch(F2.at,.36,.72,.40,.72),C.olive,{jit:.08,grad:.1}),mesh(seam([F2.at(.38,.40,.026),F2.at(.70,.42,.026)],3,{w:.045,h:.014,o:out(-.95)}),thread,{grad:0})),
    hang(B1,.10,coat,43,mesh(patch(B1.at,.55,.80,.34,.60),'#6e4a33',{jit:.08,grad:.1}),mesh(seam([B1.at(.56,.34,.026),B1.at(.79,.36,.026)],4,{w:.045,h:.014,o:out(2.5)}),thread,{grad:0}),mesh(seam([B1.at(.58,.57,.026),B1.at(.78,.60,.026)],3,{w:.045,h:.014,o:out(2.5)}),thread,{grad:0})),hang(B2,.10,coat,44,mesh(seam(line(B2,.93,.10,.85),6,{o:[0,0,-1]}),thread,{grad:.2})),
    /* the linen cloth carries the player's colour: a hem band and a small quest mark */
    hang(LC,.07,C.linen,45,mesh(patch(LC.at,.04,.96,.62,.72,.012),c.accent,{jit:.08,grad:0}),mesh(geo([...LC.at(.5,.38,.016),...LC.at(.30,.47,.016),...LC.at(.5,.57,.016),...LC.at(.5,.38,.016),...LC.at(.5,.57,.016),...LC.at(.70,.47,.016)]),c.accent,{jit:.1,grad:0})));
  S('beltbase','belt',mesh(loft([{y:-.075,rx:.352,rz:.268},{y:.065,rx:.335,rz:.255}],{n:10,rot:.31,cap:false}),C.leather,{jit:.14}),mesh(plate([[-.10,-.09],[.10,-.09],[.10,.09],[-.10,.09]],.035,{bevel:.012}),C.bone,{kind:'metal',at:[0,-.015,.306],rot:[.05,0,0]}),mesh(plate([[-.05,-.045],[.05,-.045],[.05,.045],[-.05,.045]],.045),C.leatherDark,{at:[0,-.015,.309],rot:[.05,0,0]}),
    ...[[.255,.16,.75,.19],[-.255,.16,-.75,.19],[-.355,-.03,-1.6,.16]].flatMap(([x,z,ry,w],i)=>[mesh(box(w,.21,.13,{top:.92}),C.leather,{at:[x*1.04,-.105,z*1.04],rot:[0,ry,0],seed:i+60,jit:.13}),mesh(box(w+.025,.085,.15,{top:.86}),C.leatherDark,{at:[x*1.04,-.025,z*1.04],rot:[0,ry,0],seed:i+63}),mesh(box(.03,.05,.16),C.brass,{kind:'metal',at:[x*1.04,-.085,z*1.04],rot:[0,ry,0]})]),
    /* small knife on the left hip */
    place(group(mesh(loft([{y:-.30,rx:.012,rz:.020},{y:-.20,rx:.026,rz:.045},{y:0,rx:.030,rz:.052}],{n:5}),C.leatherDark,{jit:.14}),mesh(box(.05,.028,.12),C.brass,{kind:'metal',at:[0,.012,0]}),mesh(loft([{y:.02,rx:.024,rz:.030},{y:.15,rx:.028,rz:.036}],{n:5}),C.wood),mesh(box(.055,.03,.07),C.bone,{at:[0,.162,0]})),[.405,-.02,-.05],[.55,0,.20]),
    /* rolled map tied across the small of the back */
    place(group(mesh(tube([[-.21,0,0],[.21,.0,0]],[.062,.062],{n:6}),'#c4a874',{jit:.10}),mesh(tube([[-.222,0,0],[-.212,0,0]],[.040,.040],{n:6}),'#8d7750',{jit:.05}),mesh(tube([[.212,0,0],[.222,0,0]],[.040,.040],{n:6}),'#8d7750',{jit:.05}),...[-.10,.10].map(x=>mesh(tube([[x-.018,0,0],[x+.018,0,0]],[.070,.070],{n:6,cap:false}),C.strap))),[.02,-.03,-.335],[0,.05,.10]));
  /* mantle and scarf in the player's accent colour, cut low in front so mouth and chin stay free; torn strips blow out to the hero's left */
  const dip=(g,a,y0,y1)=>{const q=g.attributes.position;for(let k=0;k<q.count;k++){const f=Math.max(0,Math.min(1,(q.getZ(k)+.08)/.30)),h=Math.max(0,Math.min(1,(q.getY(k)-y0)/(y1-y0)));q.setY(k,q.getY(k)-a*f*h);}return g;};
  S('scarf','torso',mesh(dip(loft([{y:.60,rx:.43,rz:.36,z:.01},{y:.74,rx:.42,rz:.345,z:.01},{y:.86,rx:.29,rz:.27,z:.02},{y:.94,rx:.215,rz:.225,z:.02}],{n:9,rot:.2,jag:.10,seed:6,cap:false}),.12,.60,.86),c.accent,{jit:.16,grad:.3}),mesh(dip(loft([{y:.82,rx:.262,rz:.262,z:.03},{y:.90,rx:.272,rz:.278,z:.035},{y:.965,rx:.195,rz:.20,z:.02}],{n:8,rot:.5,jag:.08,seed:16,cap:false}),.145,.70,.82),c.accent,{jit:.16,seed:12,rot:[0,0,-.04]}),
    mesh(tube([[.06,.95,-.24],[.17,.87,-.30],[.24,.78,-.28]],[.06,.085,.05],{n:5}),c.accent,{jit:.14,seed:3}),
    swing([.16,.86,-.29],{y:.10,z:.07,s:1.25,p:0},mesh(strip([[.12,.86,-.29],[.32,.90,-.36],[.52,.85,-.40],[.72,.88,-.46]],[.075,.115,.130,.135],{seed:21}),c.accent,{jit:.12,seed:22}),
      swing([.72,.88,-.46],{y:.22,z:.13,s:1.25,p:-1.1},mesh(strip([[.72,.88,-.46],[.90,.83,-.45],[1.10,.87,-.51]],[.135,.120,.095],{seed:23,rag:.06,fork:[.13,-.09,.02]}),c.accent,{jit:.12,seed:24}))),
    swing([.16,.82,-.28],{y:.09,z:.10,s:1.05,p:1.7},mesh(strip([[.12,.82,-.28],[.30,.71,-.37],[.50,.64,-.39],[.68,.50,-.46],[.84,.42,-.45]],[.06,.085,.085,.080,.065],{seed:31,fork:[.10,-.05,.0]}),c.accent,{jit:.14,seed:32,grad:.4})));
  return o;}
