/* legs pieces. build({kind,r,name,seed,colors,eq}) -> {add:{joint:[Mesh|Group]}, hide:[body piece names], tick?(t)}
   pants (joggers, cargo, trousers, breeches) | greaves (greaves, cuisses, tassets, chaps, wraps) | tights | shorts (shorts, kilt).
   Everything is laid on a leg profile: a list of rings [y,rx,rz,x,z] from top to bottom, x counted outwards. Angles: 0 = front, PI/2 = outside of the leg. */
import {gild} from '../legend.js';
import {THREE,rng,C,RARITY,geo,mesh,group,box,gem,cloth,plate,place} from '../kit.js';
export const KINDS=['pants','greaves','tights','shorts'];
const PI=Math.PI,OUT=PI/2;
/* ---- leg profiles ---- */
const T={
  loose:[[.10,.165,.20],[-.05,.215,.225],[-.20,.228,.228,.006],[-.30,.212,.208],[-.40,.234,.226,.008],[-.49,.205,.202],[-.565,.212,.21],[-.655,.182,.185]],
  straight:[[.10,.165,.20],[-.08,.212,.222],[-.26,.216,.215],[-.44,.205,.20],[-.54,.192,.192],[-.65,.182,.185]],
  balloon:[[.10,.165,.20],[-.05,.215,.225],[-.20,.245,.238,.016],[-.36,.268,.25,.024],[-.48,.245,.232,.016],[-.56,.195,.195],[-.65,.176,.18]],
  slim:[[.10,.165,.20],[-.08,.205,.215],[-.24,.202,.208,0,.008],[-.40,.178,.186,0,.008],[-.54,.152,.158],[-.65,.146,.156]],
  skin:[[-.18,.175,.18],[-.34,.172,.175,0,.004],[-.50,.145,.15],[-.58,.145,.152,0,.006],[-.66,.136,.142]]};
const S={
  loose:[[.07,.166,.172],[-.05,.188,.194],[-.13,.172,.178],[-.20,.18,.184],[-.28,.150,.154],[-.345,.120,.124]],
  straight:[[.07,.166,.172],[-.06,.180,.186],[-.18,.170,.174],[-.28,.148,.152],[-.345,.124,.128]],
  slim:[[.06,.142,.152],[-.06,.146,.154,0,-.004],[-.17,.150,.158,0,-.022],[-.28,.128,.134,0,-.014],[-.36,.106,.112],[-.50,.092,.098]],
  skin:[[.06,.134,.142],[-.06,.138,.144,0,-.004],[-.17,.146,.154,0,-.024],[-.28,.126,.132,0,-.014],[-.40,.098,.104],[-.56,.088,.096]]};
const at=(P,y)=>{let i=0;while(i<P.length-2&&P[i+1][0]>y)i++;const a=P[i],b=P[i+1],t=Math.min(1,Math.max(0,(a[0]-y)/(a[0]-b[0]))),m=k=>(a[k]||0)*(1-t)+(b[k]||0)*t;return {rx:m(1),rz:m(2),x:m(3),z:m(4)};};
/* ---- shapes; d = 1 left leg, -1 right leg ---- */
function skinOf(grid,closed){const v=[],t=(a,b,c)=>v.push(...a,...b,...c);for(let y=0;y<grid.length-1;y++)for(let i=0;i<grid[0].length-(closed?0:1);i++){const j=(i+1)%grid[0].length,a=grid[y][i],b=grid[y][j],c=grid[y+1][j],e=grid[y+1][i];(i+y)%2?(t(a,e,b),t(b,e,c)):(t(a,e,c),t(a,c,b));}return v;}
/* cloth or skin tube around a profile, with sagging folds */
function tube(P,d,{n=8,jag=.045,sag=.02,seed=1,rot=0}={}){const q=rng(seed);return geo(skinOf(P.map((p,y)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*PI*2+rot,j=1+(q()-.5)*2*jag,s=y&&y<P.length-1?Math.sin(a+y*2.1)*sag+(q()-.5)*sag:0;return [d*(Math.sin(a)*p[1]*j+(p[3]||0)),p[0]+s,Math.cos(a)*p[2]*j+(p[4]||0)];})),true));}
/* plate bent around the leg (lite = without the upper and side edges, for trims lying on a plate). rows [y, offset, half angle, dip of the middle, ridge]. mid = where it faces */
function shell(P,d,rows,{mid=0,n=4,th=.022,tilt=0,lite=0}={}){const O=[],I=[];rows.forEach(([y,o,h,dip=0,k=0])=>{const A=[],B=[],b=at(P,y);for(let i=0;i<=n;i++){const u=i/n*2-1,w=1-Math.abs(u),a=mid+u*h,c=o+k*w,yy=y+dip*w+tilt*u;for(const [L,e] of [[A,c],[B,c-th]])L.push([d*(Math.sin(a)*(b.rx+e)+b.x),yy,Math.cos(a)*(b.rz+e)+b.z]);}O.push(A);I.push(B);});
  const m=O.length-1,side=k=>[O.map(r=>r[k]),I.map(r=>r[k])];return geo([...skinOf(O),...skinOf([O[m],I[m]]),...(lite?[]:[...skinOf([O[0],I[0]]),...skinOf(side(0)),...skinOf(side(n))])]);}
/* strap all the way round */
const band=(P,d,y,h,o,{tilt=0,n=8,rot=0}={})=>{const g=[y+h/2,y-h/2].map(q=>{const b=at(P,q);return Array.from({length:n},(_,i)=>{const a=(i+.5)/n*PI*2+rot;return [d*(Math.sin(a)*(b.rx+o)+b.x),q+Math.sin(a)*tilt,Math.cos(a)*(b.rz+o)+b.z];});});return geo(skinOf(g,true));};
/* put an object on the leg surface, facing outwards */
const on=(P,d,o,a,y,off,tip=0)=>{const b=at(P,y);o.position.set(d*(Math.sin(a)*(b.rx+off)+b.x),y,Math.cos(a)*(b.rz+off)+b.z);o.rotation.set(tip,d*a,0,'YXZ');return o;};
/* painted line across the surface through points [angle, y]: cracks, seams, embroidery */
function line(P,d,pts,w,o,taper=1){const v=[],R=pts.map(([a,y],i)=>{const b=at(P,y),e=i===0||i===pts.length-1?w*(1-taper):w,p=pts[Math.max(0,i-1)],q=pts[Math.min(pts.length-1,i+1)],r=(b.rx+b.rz)/2,ta=(q[0]-p[0])*r,ty=q[1]-p[1],l=Math.hypot(ta,ty)||1,na=-ty/l*e/r,ny=ta/l*e;return [1,-1].map(s=>{const A=a+na*s;return [d*(Math.sin(A)*(b.rx+o)+b.x),y+ny*s,Math.cos(A)*(b.rz+o)+b.z];});});
  for(let i=0;i<R.length-1;i++){const [a,b]=R[i],[c,e]=R[i+1];v.push(...a,...b,...c,...b,...e,...c);}return geo(v);}
/* blade-like spike, base at the origin, pointing up +y and a little out */
const spike=(w,h,t=.5)=>geo([[1,0],[0,t],[-1,0],[0,-t]].flatMap((p,i,A)=>{const q=A[(i+1)%4];return [p[0]*w,0,p[1]*w,q[0]*w,0,q[1]*w,w*.35,h,0];}));
/* flame: leaning tongues, yellow at the root and red at the tips; one mesh */
const flame=(s,q)=>{const m=mesh(geo([[0,1.25,0],[-.40,.74,.22],[.42,.90,-.12]].flatMap(([x,h,z],k)=>{const w=.33-k*.03,l=(q()-.5)*.35;return [0,1,2].flatMap(i=>{const a=i*2.09+k,b=a+2.09,B=c=>[(x*.75+Math.cos(c)*w)*s,h*.36*s,(z+Math.sin(c)*w)*s];return [x*.15*s,-.16*s,z*.15*s,...B(a),...B(b),(x*1.15+l)*s,h*1.35*s,z*s,...B(b),...B(a)];});})),'#ffffff',{kind:'glow'}),p=m.geometry.attributes.position,c=m.geometry.attributes.color,o=new THREE.Color(),A=new THREE.Color('#ffd257'),Z=new THREE.Color('#e8481c');
  for(let i=0;i<p.count;i++){o.copy(A).lerp(Z,Math.min(1,Math.max(0,p.getY(i)/s*.85)));c.setXYZ(i,o.r,o.g,o.b);}return m;};
/* chunky pouch with a flap and a buckle */
const pouch=(w,h,e,c,c2,m)=>group(mesh(box(w,h,e,{top:.92}),c,{jit:.13}),mesh(box(w*1.12,h*.42,e*1.18,{top:.84}),c2,{at:[0,h*.34,0]}),mesh(box(w*.2,h*.34,.014),m,{kind:'metal',at:[0,h*.14,e*.6]}));

/* legendary gets its wings, suns and golden dust from legend.js */
export function build(o){return (o.r|0)===4?gild("legs",make(o),o):make(o);}
function make({kind,r=0,name='',seed=1,colors={},eq={}}){
  if(!KINDS.includes(kind))kind='pants';r=Math.max(0,Math.min(5,r|0));eq=eq||{};
  const q=rng(seed),nm=name.toLowerCase(),has=x=>x.test(nm),R=RARITY[r],side=q()<.5?1:-1;
  const kilt=kind==='shorts'&&has(/kilt/),chaps=has(/chaps/),wraps=has(/wraps/),tass=has(/tasset/),cuis=has(/cuisse/);
  const lowShoe=eq.boots&&/sneaker|slipper|cleats/.test(eq.boots.kind||'');
  /* colours: cloth, plates, trims */
  const K={cloth:['#85734f','#5c6641','#4c6680','#5a4a78','#8a3b2c','#43323a'][r],cloth2:['#5d4a31','#3f4830','#34485e','#3f3357','#5e2a24','#5a2620'][r],
    plate:['#7d4a2c','#868c92','#9bb0c2','#6f5d92',C.ivory,'#40384a'][r],plate2:[C.leatherDark,'#646a71','#6b8297','#4c3d6c','#d3c194','#2c2632'][r],
    trim:['#a87443',C.leather,C.brass,'#b9b0d0',C.gold,'#8a3a22'][r],strap:r===5?'#5a2a20':r===3?'#3b2f4a':r===4?'#6d3322':C.strap,buckle:[C.iron,C.iron,C.brass,'#b9b0d0',C.gold,'#a34a2a'][r],glow:R.glow};
  const bandage=r===5?'#6a3a30':r===4?C.ivory:C.linen;
  const hot=r===5,pk=r&&!hot?'metal':'matte',add={hips:[],legL:[],legR:[],shinL:[],shinR:[]},live=[];
  const both=f=>[['L',1],['R',-1]].forEach(([s,d],i)=>f(d,(...m)=>add['leg'+s].push(...m.filter(Boolean)),(...m)=>add['shin'+s].push(...m.filter(Boolean)),i));
  const jewel=(P,d,a,y,o,s)=>K.glow&&r!==5?group(on(P,d,group(mesh(gem(s*1.45,1.25),K.trim,{kind:'metal',scale:[1,1,.4]}),mesh(gem(s,1.3),r===4?'#e8503a':K.glow,{kind:r===4?'metal':'glow',at:[0,0,s*.35]})),a,y,o)):null;
  const crack=(P,d,pts,o,w=.013)=>mesh(line(P,d,pts,w,o),K.glow,{kind:'glow'});
  const pelvis=(rx,rz,c)=>add.hips.push(mesh(tube([[.18,.315,.235],[0,rx,rz],[-.13,rx,rz],[-.24,rx*.72,rz*.88],[-.35,rx*.26,rz*.60]],1,{n:9,jag:.025,sag:.012}),c,{grad:.12,jit:.12}));
  const buckle=(P,d,a,y,o=.026)=>on(P,d,mesh(box(.055,.06,.016),K.buckle,{kind:'metal'}),a,y,o);
  const fire=(g,m,at,s)=>{const f=flame(s,q);f.position.set(...at);f.userData.live=true;f.userData.ph=q()*6;live.push(f);g(f);};

  /* knee guard on the shin joint. st: cop (heavy armour), pad (padded leather with a plate), slim (long diamond), wrap (bandage with a small plate) */
  const knee=(P,d,sh,st)=>{const R0=at(P,0),kO=st==='cop'?.080:.074;
    if(st==='cop'){const h=.86;
      sh(mesh(band(P,d,-.095,.034,.014),K.strap),mesh(shell(P,d,[[.165,.020,h*.44,.02],[.075,.036,h*.70,.0,.010]],{lite:1}),K.plate2,{kind:pk}),
        mesh(shell(P,d,[[.090,.030,h*.60,.020,.006],[.005,.055,h,0,.022],[-.105,.030,h*.62,-.045,.008]],{}),K.plate,{kind:pk,jit:.10}));
      if(r)sh(mesh(shell(P,d,[[.022,.066,h*1.03,0,.024],[-.014,.066,h*1.03,0,.024]],{th:.022,lite:1}),K.trim,{kind:pk}));
      else [-.5,.5].forEach(a=>sh(on(P,d,mesh(gem(.022,1),C.iron,{kind:'metal'}),a,.0,.062)));
      if(r)sh(mesh(shell(P,d,hot?[[.17,.05,.05],[.02,.032,.36],[-.10,.030,.12]]:[[.085,.030,.16],[0,.038,.34],[-.085,.030,.16]],{mid:1.02,n:2}),K.plate2,{kind:pk}));
    }else if(st==='pad'||st==='wrap'){
      if(st==='pad')sh(mesh(band(P,d,.03,.032,.014,{tilt:.008}),K.strap),mesh(band(P,d,-.085,.032,.014,{tilt:-.008}),K.strap),mesh(shell(P,d,[[.095,.022,.56,.012],[.0,.044,.72,0,.004],[-.125,.022,.54,-.012]],{}),r===5?'#4a3230':r===3?'#4a3a58':C.leatherDark,{jit:.13}));
      else [.035,-.045].forEach((y,k)=>sh(mesh(band(P,d,y,.085,.014+k*.006,{tilt:k?.014:-.014}),k?bandage:K.cloth2,{jit:.12})));
      const e=st==='pad'?.046:.028;
      if(r===1)sh(mesh(shell(P,d,[[.060,e-.004,.10,.02],[-.01,e+.008,.40,0,.012],[-.085,e-.004,.12,-.025]],{lite:1}),C.iron,{kind:'metal'}));
      if(r>=2)sh(mesh(shell(P,d,[[.080,e-.002,.30,.030],[.0,e+.012,.54,0,.012],[-.095,e-.002,.28,-.040]],{th:.018,lite:1}),K.trim,{kind:'metal'}),mesh(shell(P,d,[[.056,e+.008,.24,.022,.004],[.0,e+.024,.42,0,.014],[-.070,e+.008,.22,-.028,.004]],{}),K.plate,{kind:'metal',jit:.10}));
    }else{
      sh(mesh(shell(P,d,[[.155,.018,.10,.03],[.02,.030,.60,0,.016],[-.165,.018,.12,-.05]],{th:.018,lite:1}),K.trim,{kind:'metal'}),mesh(shell(P,d,[[.120,.028,.07,.02],[.02,.044,.46,0,.018],[-.130,.028,.08,-.035]],{}),K.plate,{kind:'metal',jit:.10}));}
    if(r===3||r===4)sh(jewel(P,d,0,0,kO+.004,r===4?.032:.030));
    if(r===4)sh(mesh(spike(.032,.12),K.trim,{kind:'metal',at:[0,.055,R0.rz+.050],rot:[.18,OUT,0]}));
    if(hot)sh(mesh(spike(.045,.18),K.plate2,{kind:'metal',at:[0,.03,R0.rz+.045],rot:[.55,OUT,0]}),crack(P,d,[[-.36,.05],[-.14,.012],[-.20,-.03],[.06,-.075],[.02,-.125]],kO+.006,.014),crack(P,d,[[-.14,.012],[.18,.03],[.38,-.02]],kO+.006,.011));};
  /* outer thigh plate with 1-3 lames */
  const thigh=(P,d,lg,{mid=.62,y0=-.12,len=.34,h=.80,lames=1}={})=>{const step=len/lames;
    for(let k=lames-1;k>=0;k--){const a=y0-k*step,b=a-step-(k<lames-1?.045:.0),o=.020+(lames-1-k)*.009,last=k===lames-1;
      lg(mesh(shell(P,d,[[a,o,h*(1-k*.05),k?0:.03,.004],[(a+b)/2,o+.008,h*(1-k*.05),0,.014],[b,o+.003,h*(last?.62:.92-k*.05),hot?-.07:-.045,.010]],{mid,n:4,th:.018}),k%2?K.plate2:K.plate,{kind:pk,seed:k+5,jit:.10}));
      if(hot){const y=(a+b)/2,z=k%2?-1:1;lg(crack(P,d,[[mid-.38,y+.055*z],[mid-.10,y+.012],[mid+.04,y+.04*z],[mid+.36,y-.045*z]],o+.025,.014));}
      lg(mesh(shell(P,d,[[b+.034,o+.012,h*(last?.68:.93-k*.05),hot?-.07:-.045,.013],[b-.004,o+.010,h*(last?.61:.91-k*.05),hot?-.07:-.045,.013]],{mid,n:4,th:.018,lite:1}),K.trim,{kind:pk,seed:k+9}));}
    if(r<2)[-.6,.6].forEach(u=>lg(on(P,d,mesh(gem(.023,1),C.iron,{kind:'metal'}),mid+h*u,y0-.045,.026)));};
  /* hip plate hanging from the belt at the side. Every chest piece and the starter coat has tails there, so it lies on top of them */
  const hip=(d,{lames=1,len=.17,w=.17,ry=1.32}={})=>{const g=new THREE.Group();for(let k=lames-1;k>=0;k--){const y=-k*len*.62,ww=w*(1+k*.10);const pts=hot?[[-ww*.8,0],[ww*.8,0],[ww,-len*.75],[ww*.55,-len*.80],[ww*.12,-len*1.35],[-ww*.25,-len*.86],[-ww*.9,-len*1.05]]:[[-ww*.82,0],[ww*.82,0],[ww,-len*.70],[0,-len*1.12],[-ww,-len*.70]];
      const H=(p,z,c,o={})=>{const v=[],D=o.th||.024,F=(x,yy)=>[x,yy,z-Math.abs(x)*.42],B=(x,yy)=>[x*.98,yy,z-Math.abs(x)*.42-D],m=[0,-len*.42];p.forEach((a,i)=>{const b=p[(i+1)%p.length];v.push(...F(...m),...F(...a),...F(...b),...F(...a),...B(...a),...F(...b),...F(...b),...B(...a),...B(...b));});return mesh(geo(v),c,{kind:pk,seed:k+3,jit:.10});};
      const z=.012+(lames-k)*.014;const one=group(H(pts,z,k%2?K.plate2:K.plate));if(r>=2){const big=pts.map(([x,y])=>[x*1.10,y<0?y*1.10-.008:y]);one.add(H(big,z-.014,K.trim,{th:.032}));}
      place(one,[0,y,-k*.004]);g.add(one);}
    g.add(mesh(box(w*.42,.17,.02),K.strap,{at:[0,.06,.0],rot:[.10,0,0]}));place(g,[d*Math.sin(ry)*.435,.0,Math.cos(ry)*.365],null);g.rotation.set(0,d*ry,0,'YXZ');g.rotateX(-.36);add.hips.push(g);
    if(r>=3&&!hot)g.add(mesh(gem(.028,1.4),r===4?'#e8503a':K.glow,{kind:r===4?'metal':'glow',at:[0,-len*.42,.022+lames*.014]}));
    return g;};
  /* strap with a pouch on the outer thigh */
  const satchel=(P,d,lg,y=-.34)=>{lg(mesh(band(P,d,y+.05,.042,.018,{tilt:.02}),K.strap),mesh(band(P,d,y-.05,.030,.018,{tilt:-.012}),K.strap),on(P,d,pouch(.140,.150,.046,r===5?'#4b3430':C.leather,r===5?'#33241f':C.leatherDark,K.buckle),OUT*.72,y,.022));};
  /* narrow ankle inside any boot, seen above low shoes */
  const ankle=(d,sh,c=C.skin)=>lowShoe&&sh(mesh(tube([[-.30,.105,.11],[-.40,.094,.10],[-.56,.086,.094]],d,{n:6,jag:0,sag:0}),c,{jit:.06}));

  if(kind==='pants'){
    const cargo=has(/cargo/),jog=has(/jogger|track/),bree=has(/breech/),P=bree?T.balloon:has(/trouser|slack/)?T.straight:T.loose,Q=bree||P===T.straight?S.straight:S.loose;
    pelvis(.335,.243,K.cloth);
    both((d,lg,sh,i)=>{const mine=d===side;
      lg(mesh(tube(P,d,{seed:i+seed%97,jag:.05,sag:.026}),K.cloth,{seed:i+2,jit:.13,grad:.34}));
      sh(mesh(tube(Q,d,{seed:i+seed%89+7,jag:.05,sag:.02}),bree?K.cloth2:K.cloth,{seed:i+4,jit:.13,grad:.34}));ankle(d,sh);
      /* hem: a tight cuff, so the end looks sewn and slips into any boot */
      sh(mesh(band(Q,d,-.325,.05,.010),jog?K.trim:K.cloth2,{jit:.12}));
      if(jog)lg(mesh(line(P,d,[[OUT,.04],[OUT,-.20],[OUT,-.40],[OUT,-.60]],.026,.012,0),r===4?C.gold:r===5?K.cloth2:'#d9c9a0',{jit:.05}));
      if(jog)sh(mesh(line(Q,d,[[OUT,.05],[OUT,-.13],[OUT,-.29]],.024,.014,0),r===4?C.gold:r===5?K.cloth2:'#d9c9a0',{jit:.05}));
      if(bree)sh(mesh(band(Q,d,-.015,.05,.022),K.trim,{jit:.12}),buckle(Q,d,OUT*.8,-.015,.03));
      /* knees */
      if(r===0){if(mine)sh(mesh(shell(Q,d,[[.09,.022,.50],[-.02,.026,.62,0,.012],[-.13,.022,.50,-.01]],{tilt:.018,th:.016}),'#b59a64',{jit:.12}),...[-.5,.5].flatMap(a=>[.05,-.07].map(y=>on(Q,d,mesh(box(.012,.045,.012),C.leatherDark,{rot:[0,0,0]}),a,y,.034))));
        else lg(mesh(shell(P,d,[[-.27,.018,.34],[-.42,.018,.40,.01]],{mid:.75,n:3,tilt:-.02,th:.014}),K.cloth2,{jit:.12}));}
      else knee(Q,d,sh,'pad');
      if(r)sh(buckle(Q,d,PI-.1,-.085,.024));
      /* pockets, straps, plates */
      const full=cargo||r>=2;
      if(cargo||(r>=1&&mine)||(r===2))if(!(r>=2&&mine)&&r<4)lg(on(P,d,group(mesh(box(.17,.19,.06,{top:.95}),K.cloth2,{jit:.12}),mesh(box(.19,.07,.075,{top:.9}),C.leatherDark,{at:[0,.075,.002]}),mesh(box(.03,.03,.014),K.buckle,{kind:'metal',at:[0,.055,.042]})),OUT*.95,-.31,.022));
      if(full&&mine)satchel(P,d,lg,-.43);
      if(r===1&&!mine)lg(mesh(band(P,d,-.42,.04,.016,{tilt:.018}),K.strap),buckle(P,d,.6,-.41));
      if(r===3&&!mine)thigh(P,d,lg,{lames:1,len:.24,h:.66,mid:.55,y0:-.27});
      if(r>=4&&!mine)thigh(P,d,lg,{lames:2,len:.27,h:.72,mid:.55,y0:-.25});
      if(r===4)lg(mesh(band(P,d,-.49,.030,.018),K.trim,{kind:'metal'}));
      if(hot){lg(crack(P,d,[[.28,-.10],[.05,-.19],[.22,-.28],[-.08,-.38],[.04,-.47],[-.16,-.55]],.018),crack(P,d,[[.22,-.28],[.52,-.36],[.44,-.45]],.018,.010));}
    });
    if(r>=2)hip(-side,{lames:r>=4?2:1,len:.17,w:r===2?.12:.15});
    if(r>=4)hip(side,{lames:1,len:.17,w:.14});
  }

  if(kind==='greaves'){
    const P=T.straight,Q=S.straight,un=chaps?['#7f7350',C.moss,'#3f5f86','#3a2f55','#8c3b2a','#2c232b'][r]:['#8d7a55',C.olive,'#3f5f86','#4a3a6b','#8c3b2a','#332831'][r],bone=r===5?'#6a3a30':r===4?C.ivory:C.linen;
    pelvis(.325,.238,un);
    both((d,lg,sh,i)=>{const mine=d===side;
      lg(mesh(tube(P,d,{seed:i+seed%97,sag:.018}),un,{seed:i+2,jit:.13,grad:.34}));sh(mesh(tube(Q,d,{seed:i+9,sag:.012}),un,{seed:i+4,jit:.13,grad:.34}));ankle(d,sh);
      if(wraps){/* bandages wound round the leg, a loose end flying */
        [-.14,-.225,-.31,-.395,-.48].forEach((y,k)=>lg(mesh(band(P,d,y,.075,.016+(k%2)*.008,{tilt:(k%2?1:-1)*.035}),k%2?bone:r?K.cloth:'#b8a070',{jit:.13,seed:k})));
        [-.03,-.115,-.20,-.285].forEach((y,k)=>sh(mesh(band(Q,d,y,.075,.012+(k%2)*.006,{tilt:(k%2?-1:1)*.022}),k%2?r?K.cloth:'#b8a070':bone,{jit:.13,seed:k})));
        lg(on(P,d,mesh(cloth(.075,.24,{nx:2,ny:3,torn:.3,flare:.3,wave:.03,seed:i+3}),bone,{jit:.13}),OUT*1.05,-.30,.035,-.35));
        if(r>=1)thigh(P,d,lg,{lames:r>=4?2:1,len:.20,h:.62,mid:.55,y0:-.30});
      }else if(chaps){/* flared leather panels, open at the back, fringe on the outside */
        const cl=['#8a5432','#7a4a2a','#6f4a34','#4c3d6c','#8a4a2a','#3a2c30'][r],W=[[.02,.022,1.25],[-.20,.034,1.45],[-.42,.036,1.4],[-.60,.045,1.3,-.02]];
        lg(mesh(shell(P,d,W,{mid:.55,n:6,th:.016}),cl,{jit:.14,grad:.35}));sh(mesh(shell(Q,d,[[.02,.030,1.35],[-.10,.034,1.35],[-.19,.020,1.2,-.02]],{mid:.55,n:5,th:.016}),cl,{jit:.14,seed:3}));
        const fr=[];for(let k=0;k<6;k++){const y=-.05-k*.095,b=at(P,y),x=b.rx+.035;fr.push(d*x,y+.03,-.05,d*x,y-.05,-.05,d*(x+.060+(k%2)*.022),y-.135,-.08);}lg(mesh(geo(fr),K.trim,{jit:.15}));
        [-.14,-.46].forEach(y=>lg(mesh(band(P,d,y,.04,.046),K.strap),buckle(P,d,.75,y,.055)));
      }else{const L=[1,1,2,2,3,2][r]+(cuis&&r<4?1:0);
        thigh(P,d,lg,{lames:L,len:[.27,.28,.29,.30,.31,.31][r],h:cuis?1.12:[.72,.80,.86,.90,.95,.95][r],mid:.52,y0:-.22});
        lg(mesh(band(P,d,-.40,.036,.014),K.strap));}
      knee(Q,d,sh,'cop');if(r)sh(buckle(Q,d,PI-.1,-.095,.024));
      /* shin guard: short above high boots, full length over low shoes */
      const e=lowShoe?-.42:-.215;
      if(!wraps||r>=2){sh(mesh(shell(lowShoe?Q.concat([[-.50,.112,.118]]):Q,d,[[-.10,.022,.92,-.02,.02],[(e-.10)/2,.022,.95,0,.03],[e,lowShoe?.03:.006,.70,-.03,.02]],{lite:1}),K.plate2,{kind:pk}));}
      if(hot){lg(crack(P,d,[[-.35,-.10],[-.62,-.22],[-.42,-.34],[-.70,-.46]],.018,.012));}
    });
    const ln=[0,1,2,2,3,3][r]+(tass?1:0);if(ln)[1,-1].forEach(d=>{hip(d,{lames:Math.min(3,ln),len:tass?.20:.165,w:tass?.19:r===1?.14:.165,ry:tass?1.12:1.32});});
    else if(!wraps)hip(side,{lames:1,len:.17,w:.13});
  }

  if(kind==='tights'){
    const P=T.slim,Q=S.slim,main=['#5e6b63','#4c6048','#35557e','#4a3870','#7d2f27','#2e2630'][r],pan=['#8f9a83','#8a9a62','#7fa3c6','#8b74b8','#e6d6ac','#5c2620'][r];
    pelvis(.318,.236,main);
    both((d,lg,sh,i)=>{const mine=d===side;
      lg(mesh(tube(P,d,{seed:i+3,jag:.012,sag:.012}),main,{seed:i+2,jit:.08,grad:.34}));sh(mesh(tube(Q,d,{seed:i+5,jag:.012,sag:.008}),main,{seed:i+4,jit:.08,grad:.30}));
      /* sweeping side panel from hip to calf */
      lg(mesh(shell(P,d,[[.02,.013,.34],[-.22,.013,.46],[-.42,.013,.36,0],[-.57,.013,.50]],{mid:OUT*.95,n:3,th:.012}),pan,{jit:.08}));
      sh(mesh(shell(Q,d,[[-.07,.013,.50],[-.18,.013,.36],[-.33,.012,.12]],{mid:OUT*1.1,n:2,th:.012}),pan,{jit:.08}));
      sh(mesh(band(Q,d,-.475,.05,.010),pan,{jit:.08}));
      /* ribbed knee */
      if(r<2)[.055,-.005,-.065].forEach((y,k)=>sh(mesh(shell(Q,d,[[y+.022,.018,.70-k*.06],[y-.022,.028,.70-k*.06,-.012]],{n:3,th:.014}),r?K.plate2:K.cloth2,{jit:.1})));
      else knee(Q,d,sh,'slim');
      lg(mesh(shell(P,d,[[-.04,.013,.30],[-.22,.013,.55],[-.36,.013,.10,-.03]],{mid:PI-.1,n:2,th:.012}),K.cloth2,{jit:.08}));
      if(r===0)lg(mesh(line(P,d,[[-.30,-.06],[.10,-.26],[-.05,-.44],[.30,-.56]],.012,.014,0),pan));
      if(r>=1){lg(mesh(band(P,d,-.17,.05,.014,{tilt:-.02}),K.strap),buckle(P,d,.45,-.175,.022));if(mine)satchel(P,d,lg,-.43);else lg(mesh(band(P,d,-.36,.036,.014,{tilt:.02}),K.strap));}
      if(r>=2)sh(mesh(shell(Q,d,[[-.13,.018,.80,-.02,.014],[-.23,.018,.72,-.02,.016],[-.30,.008,.40,-.04,.01]],{}),K.plate,{kind:'metal'}));
      if(r>=2&&!mine)thigh(P,d,lg,{lames:r>=4?2:1,len:.24,h:.62,mid:.5,y0:-.27});
      if(r===3)lg(mesh(line(P,d,[[.95,.0],[.80,-.20],[1.0,-.42],[.75,-.56]],.010,.022,.5),K.glow,{kind:'glow'}));
      if(r===4)lg(mesh(line(P,d,[[-.55,-.12],[-.10,-.22],[-.45,-.32],[-.02,-.42],[-.35,-.54]],.012,.016,0),K.trim,{kind:'metal'}));
      if(hot){lg(crack(P,d,[[-.35,-.08],[-.05,-.18],[-.30,-.28],[.06,-.38],[-.14,-.47],[.05,-.55]],.018),crack(P,d,[[-.30,-.28],[-.70,-.34],[-.62,-.44]],.018,.010));}
    });
    if(r>=3)[1,-1].forEach(d=>hip(d,{lames:r>=4?2:1,len:.15,w:.12}));
  }

  if(kind==='shorts'){
    const Q=S.skin,W=bandage;
    pelvis(.33,.24,K.cloth);
    const E=-.43,P=[[.10,.165,.20],[-.05,.218,.228],[-.18,.236,.236,.010],[-.30,.232,.228,.012],[E,.252,.246,.020]];
    both((d,lg,sh,i)=>{const mine=d===side;
      lg(mesh(tube(T.skin,d,{seed:i+3,jag:.012,sag:.006}),C.skin,{jit:.07,grad:.3}));sh(mesh(tube(Q,d,{seed:i+5,jag:.012,sag:.006}),C.skin,{jit:.07,grad:.3}));
      /* wrapped shins and knee */
      [-.12,-.19,-.26,-.33].forEach((y,k)=>sh(mesh(band(Q,d,y,.066,.010+(k%2)*.006,{tilt:(k%2?1:-1)*.016}),k%2?W:r?K.cloth2:'#b8a070',{jit:.12,seed:k})));
      if(r===0){if(mine)sh(mesh(band(Q,d,.035,.06,.022,{tilt:.022}),W,{jit:.12}),mesh(band(Q,d,-.02,.06,.018,{tilt:-.02}),'#c9b283',{jit:.12}));}
      else knee(Q,d,sh,'wrap');
      if(!kilt){
        lg(mesh(tube(P,d,{seed:i+seed%97,jag:.05,sag:.026}),K.cloth,{seed:i+2,jit:.13,grad:.30}));
        /* hem: torn points when common, a turned cuff with trim higher up */
        if(r===0){const v=[],n=10,b=P[4];for(let k=0;k<n;k++){const a=k/n*PI*2,c=(k+1)/n*PI*2,f=(x,y,e)=>[d*(Math.sin(x)*(b[1]+e)+b[3]),y,Math.cos(x)*(b[2]+e)];v.push(...f(a,E+.05,.004),...f(c,E+.05,.004),...f((a+c)/2+.1,E-.05-q()*.07,.006));}lg(mesh(geo(v),K.cloth,{jit:.13,grad:0}));
          if(mine)lg(mesh(shell(P,d,[[-.20,.018,.32],[-.34,.02,.36,.01]],{mid:.55,n:3,tilt:.02,th:.014}),'#b59a64',{jit:.12}));}
        else lg(mesh(band(P,d,E+.02,.085,.014),K.cloth2,{jit:.12}),r>=2&&mesh(band(P,d,E+.05,.026,.024),K.trim,{kind:'metal'}));
        lg(mesh(line(P,d,[[OUT,.05],[OUT,-.18],[OUT,-.36]],.024,.016,0),r>=2?K.trim:'#d9c9a0',{jit:.05,kind:r>=2?'metal':'matte'}));
        if(r>=2&&!mine)thigh(P,d,lg,{lames:r>=4?2:1,len:.20,h:.66,mid:.55,y0:-.17});
        if(hot)lg(crack(P,d,[[.20,-.08],[-.10,-.16],[.12,-.24],[-.18,-.31],[-.05,-.38]],.022,.014));
      }
    });
    if(kilt){/* pleated wool, wider at the hem, ragged edge */
      const n=22,rows=[[.17,.322,.242],[-.06,.362,.262],[-.30,.425,.300],[-.60,.490,.350]],G=rows.map(([y,rx,rz],k)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*PI*2,p=1+(i%2?1:-1)*.026*k,e=k===3?(i%2?-.02:0)-q()*.075*(r>=3?.4:1):0;return [Math.sin(a)*rx*p,y+e,Math.cos(a)*rz*p];}));
      add.hips.push(mesh(geo(skinOf(G,true)),K.cloth,{jit:.13,grad:.28}));
      const KP=rows.map(w=>[w[0],w[1],w[2],0,0]);
      [[-.19,.030],[-.36,.050]].forEach(([y,h],k)=>add.hips.push(mesh(band(KP,1,y,h,.026+k*.008,{n:16}),k?K.cloth2:r>=2?K.trim:'#c9b283',{jit:.1})));
      [.13,.62,1.12,1.62,2.12,2.62,3.0].forEach((a,k)=>[1,-1].forEach(d=>add.hips.push(mesh(line(KP,d,[[a,.02],[a,-.18],[a,-.36],[a,-.57]],k%2?.007:.015,.026,0),k%2?(r>=2?K.trim:'#c9b283'):K.cloth2,{jit:.1}))));
      /* leather strips with metal tips: more of them with every rarity */
      const m=[0,2,3,4,5,5][r];for(let k=0;k<m;k++)[1,-1].forEach(d=>{const a=.42+k*.42;add.hips.push(on(KP,d,group(mesh(box(.10,.30,.022,{top:.85}),r>=3?K.plate2:C.leather,{at:[0,-.07,0],jit:.12}),mesh(plate([[-.055,.0],[.055,.0],[.055,-.05],[0,-.105],[-.055,-.05]],.03),K.trim,{kind:'metal',at:[0,-.20,.004]})),a,-.25,.030,-.20));});
      if(r>=3)[1,-1].forEach(d=>hip(d,{lames:r>=4?2:1,len:.15,w:.13}));
      if(hot)add.hips.push(crack(KP,1,[[.10,-.06],[-.10,-.16],[.12,-.25],[-.06,-.35],[.08,-.47]],.046,.016),crack(KP,1,[[.12,-.25],[.30,-.32],[.24,-.42]],.046,.012),crack(KP,-1,[[2.3,-.06],[2.7,-.18],[2.4,-.30],[2.75,-.45]],.046,.015));
    }else if(r>=3)[1,-1].forEach(d=>hip(d,{lames:r>=4?2:1,len:.15,w:.13}));
  }

  let tick=null;
  if(hot){[1,-1].forEach(d=>{fire(f=>add.hips.push(f),0,[d*.45,-.05,.02],.17);fire(f=>add[d>0?'shinL':'shinR'].push(f),0,[d*.150,.02,.125],.13);});
    tick=t=>live.forEach(f=>{const p=f.userData.ph,a=1+.22*Math.sin(t*7+p)+.12*Math.sin(t*13+p*2);f.scale.set(1.06-a*.1,a,1.06-a*.1);f.rotation.z=.10*Math.sin(t*4+p);});}
  return {add,hide:['thigh','shin','pelvis'],...(tick?{tick}:{})};
}
