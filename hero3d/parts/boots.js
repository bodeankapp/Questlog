/* boots pieces. build({kind,r,name,seed,colors,eq}) -> {add:{joint:[Mesh|Group]}, hide:[body piece names], tick?(t)}
   One leg is drawn (the hero's left, outside = +x) and flipped for the right. Two surfaces carry everything: the shaft round the shin (angle, height) and the
   last round the foot (arch -3..3, length). Plates, straps, cuffs and cracks are laid ON those surfaces, so they always follow the boot and never sink in. */
import {THREE,C,RARITY,rng,geo,plate,box,gem,ring,loft,mesh,group,place} from '../kit.js';
export const KINDS=['boot','sneaker','cleats','slipper'];
const PI=Math.PI,N=8,lerp=(a,b,t)=>a+(b-a)*t;
/* table lookup: rows [key,...values] in rising key order */
const look=(T,k)=>{if(k<=T[0][0])return T[0];for(let i=1;i<T.length;i++)if(k<=T[i][0]){const f=(k-T[i-1][0])/(T[i][0]-T[i-1][0]);return T[i].map((v,j)=>lerp(T[i-1][j],v,f));}return T[T.length-1];};
/* shaft [y,rx,rz,centre z] -> point at angle a (0 = front, + = outside), exactly on the eight flat sides */
const shaftP=T=>(a,y,off=0)=>{const q=look(T,y),s=2*PI/N,m=((a%s)+s)%s,f=Math.cos(s/2)/Math.cos(m-s/2);return [Math.sin(a)*(q[1]*f+off),y,Math.cos(a)*(q[2]*f+off)+(q[3]||0)];};
/* last [z,half width,height] on sole level yb -> point at arch u (3 outside edge, 0 top ridge, -3 inside edge) */
const ARC=[[0,0,1,0,1],[1,.66,.88,.7,.75],[2,1.05,.45,1,.25],[3,1,0,1,0]];
const footP=(T,yb,lift=.25)=>{const P=(u,z,off=0)=>{const q=look(T,z),k=look(ARC,Math.abs(u)),s=u<0?-1:1,t=Math.max(0,z-.22);return [s*(k[1]*q[1]+k[3]*off)-t*.12,yb+t*lift+t*t*lift*1.5+k[2]*q[2]+k[4]*off,z];};P.T=T;P.yb=yb;P.lift=lift;return P;};
const quad=(v,a,b,c,d,k)=>k?v.push(...a,...d,...b,...b,...d,...c):v.push(...a,...d,...c,...a,...c,...b);
/* a plate laid on surface P: U across, V along (array or function of the index in U), raised by off, edges closed down to the surface */
function patch(P,U,V,off=.02,{sink=-.004}={}){const v=[],o=(i,j)=>typeof off==='function'?off(i,j):off,L=U.map((u,i)=>(typeof V==='function'?V(i,u):V)),A=U.map((u,i)=>L[i].map((w,j)=>P(u,w,o(i,j)))),B=U.map((u,i)=>L[i].map(w=>P(u,w,sink))),I=U.length-1,K=L[0].length-1;
  for(let i=0;i<I;i++)for(let j=0;j<K;j++)quad(v,A[i][j],A[i+1][j],A[i+1][j+1],A[i][j+1],(i+j)%2);
  for(let i=0;i<I;i++){quad(v,B[i][0],B[i+1][0],A[i+1][0],A[i][0],0);quad(v,A[i][K],A[i+1][K],B[i+1][K],B[i][K],0);}for(let j=0;j<K;j++){quad(v,B[0][j],A[0][j],A[0][j+1],B[0][j+1],0);quad(v,A[I][j],B[I][j],B[I][j+1],A[I][j+1],0);}return geo(v);}
/* closed rings round the shaft. rows [y,off]; dy(k,row) moves single corners: zigzag hems, tilted straps */
function tube(P,rows,dy=()=>0){const v=[],A=rows.map((q,j)=>Array.from({length:N},(_,k)=>P(k*2*PI/N,q[0]+dy(k,j),q[1])));for(let j=0;j<A.length-1;j++)for(let k=0;k<N;k++){const n=(k+1)%N;quad(v,A[j][k],A[j][n],A[j+1][n],A[j+1][k],(j+k)%2);}return geo(v);}
const strapG=(P,y,h,off=.016,tilt=0)=>tube(P,[[y-h/2,off],[y+h/2,off],[y+h/2,-.004]],k=>tilt*Math.cos(k*2*PI/N+.6));
/* the foot itself, or a cap over a stretch of it (z0..z1), closed at both ends */
function hull(P,z0,z1,off=0,{nose=off}={}){const zs=[z0,...P.T.map(q=>q[0]).filter(z=>z>z0+.012&&z<z1-.012),z1],v=[],A=zs.map((z,i)=>[3,2,1,0,-1,-2,-3].map(u=>{const p=P(u,z,off);if(i===zs.length-1)p[2]+=nose;return p;}));
  for(let i=0;i<A.length-1;i++)for(let j=0;j<6;j++)quad(v,A[i][j],A[i][j+1],A[i+1][j+1],A[i+1][j],(i+j)%2);[A[0],A[A.length-1]].forEach(q=>{for(let j=1;j<6;j++)v.push(...q[0],...q[j],...q[j+1]);});if(!off&&P.lift>.15)for(let i=2;i<A.length-1;i++)quad(v,A[i][0],A[i][6],A[i+1][6],A[i+1][0],0);return geo(v);}
/* a slab of sole under z0..z1, from y0 up to y1 */
function slab(P,z0,z1,off,y0,y1,{in0=0}={}){const zs=[z0,...P.T.map(q=>q[0]).filter(z=>z>z0+.03&&z<z1-.03),z1],lp=(y,o,k=1)=>[...zs.map(z=>[z,1]),...zs.slice().reverse().map(z=>[z,-1])].map(([z,s])=>{const p=P(s*3,z,o),e=z===z0?-1:z===z1?1:0;return [p[0],(p[1]-P.yb)*k+y,z+e*o];}),a=lp(y0,off-in0,y0<-.165?.35:.85),b=lp(y1,off),v=[],n=a.length;for(let i=0;i<n;i++){const j=(i+1)%n;quad(v,a[i],a[j],b[j],b[i],i%2);}for(let i=1;i<n-1;i++)v.push(...b[0],...b[i],...b[i+1]);return geo(v);}
/* thin strip along points [u,v] on a surface: laces, cracks, seams, crossed straps */
function strip(P,pts,w,off,{vert=0}={}){const v=[],Q=pts.map(p=>p.length>2?p:P(p[0],p[1],off)),E=Q.map((q,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],t=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),p=P(pts[i][0],pts[i][1],off+.02),n=new THREE.Vector3(p[0]-q[0],p[1]-q[1],p[2]-q[2]).normalize(),s=t.cross(n).normalize().multiplyScalar(w*(Array.isArray(vert)?vert[i]:1)/2);return [[q[0]-s.x,q[1]-s.y,q[2]-s.z],[q[0]+s.x,q[1]+s.y,q[2]+s.z]];});for(let i=0;i<Q.length-1;i++)quad(v,E[i][0],E[i][1],E[i+1][1],E[i+1][0],i%2);return geo(v);}
/* set an object on a surface, its +z pointing straight out */
function on(P,u,w,off,o,roll=0){const p=new THREE.Vector3(...P(u,w,off)),q=new THREE.Vector3(...P(u,w,off+.05)),g=new THREE.Group();g.position.copy(p);g.lookAt(q);o.rotation.z+=roll;g.add(o);return g;}
/* four-sided point along +y */
const spikeG=(h,r,bend=0)=>{const b=[[r,0,0],[0,0,r],[-r,0,0],[0,0,-r]],t=[0,h,bend],v=[];if(bend){const m=b.map(p=>[p[0]*.62,h*.5,p[2]*.62+bend*.22]);for(let i=0;i<4;i++){const j=(i+1)%4;quad(v,b[i],b[j],m[j],m[i],i%2);v.push(...m[i],...m[j],...t);}}else for(let i=0;i<4;i++)v.push(...b[i],...b[(i+1)%4],...t);return geo(v);};
/* faceted stud along +z */
const studG=(r,h=r*.7)=>{const v=[],a=i=>[Math.cos(i*PI/2+PI/4)*r,Math.sin(i*PI/2+PI/4)*r,0];for(let i=0;i<4;i++)v.push(...a(i),...a(i+1),0,0,h);return geo(v);};
/* block without a back (buckles, lugs) and a one-sheet feather with a raised spine along +x */
const tile=(w,h,d)=>{const x=w/2,y=h/2,z=d/2,B=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z]],T=B.map(p=>[p[0]*.9,p[1]*.9,z]),v=[];quad(v,T[0],T[1],T[2],T[3],0);for(let i=0;i<4;i++){const j=(i+1)%4;quad(v,B[i],B[j],T[j],T[i],0);}return geo(v);};
const feather=l=>{const p=[[0,-.034,0],[l*.55,-.058,0],[l,.016,0],[l*.6,.048,0],[0,.034,0]],m=[l*.45,-.002,.022],v=[];p.forEach((a,i)=>v.push(...a,...p[(i+1)%5],...m));return geo(v);};
const FR=[-PI/2,-PI/4,0,PI/4,PI/2];

/* ---- one leg ---- */
function leg({kind,r,name,seed,colors},live){
  const R=r===5?{...RARITY[5],main:'#463c4c',main2:'#372f3c',metal:'#6a5866'}:RARITY[r],q=rng(seed+17),v3=Math.floor(q()*3),shin=[],foot=[],s=(...m)=>shin.push(...m.flat()),f=(...m)=>foot.push(...m.flat());
  const L=[C.leather,'#69717c',C.leatherDark,R.under,R.under,'#3a2d33'][r],L2=[C.leatherDark,'#4a3a2e','#3d2a20','#2a2140','#5e2519','#19151b'][r],SOLE=['#2f2118','#2b241f','#241d1a','#1c1728','#4a2a1a','#120f14'][r],cuffC=['#a87443','#a06a3c','#3f6690','#7a56ac','#b5472f','#6a241b'][r];
  const M=(g,c,o)=>mesh(g,c,{jit:.13,seed:seed%97+3,...o}),X=(g,c,o)=>M(g,c,{kind:'metal',jit:.10,...o}),G=(g,c=R.glow,o)=>mesh(g,c||C.brass,{kind:R.glow?'glow':'metal',...o});
  const buckle=(P,u,w,off,sz=.034,roll=0)=>[on(P,u,w,off,X(tile(sz*2,sz*2,.022),r>1?R.trim:C.brass),roll),on(P,u,w,off+.008,M(tile(sz*1.05,sz*.95,.022),L2),roll)];
  const studs=(P,list,off,sz=.018,c=R.trim)=>list.map(([u,w])=>on(P,u,w,off,X(studG(sz),c)));
  const jewel=(P,u,w,off,sz)=>[on(P,u,w,off,X(studG(sz*1.75,sz*.6),R.trim),PI/4),on(P,u,w,off+sz*.35,G(gem(sz,1.5)))];
  const flame=(P,at,h,w,lean=-.3)=>{const m=mesh(loft([{y:0,rx:w*.55,rz:w*.55},{y:h*.28,rx:w,rz:w*.8},{y:h*.62,rx:w*.55,rz:w*.5,z:lean*h*.35},{y:h,rx:.003,rz:.003,z:lean*h}],{n:4,rot:.4,cap:false,jag:.10,seed:live.length+3}),C.ember,{kind:'glow'}),p=m.geometry.attributes.position,c=m.geometry.attributes.color,a=new THREE.Color('#ffe08a'),b=new THREE.Color('#ff7a1e'),d=new THREE.Color('#b32408'),o=new THREE.Color();for(let i=0;i<p.count;i++){const y=p.getY(i)/h;y<.4?o.copy(a).lerp(b,y/.4):o.copy(b).lerp(d,(y-.4)/.6);c.setXYZ(i,o.r,o.g,o.b);}
    m.position.set(...at);m.userData.live=true;live.push(m);P.push(m);};
  /* swept wing: feathers fan from the heel, back and outward */
  const wing=(at,ry,k=1,n=4)=>{const fe=[[.50,1.12],[.46,.78],[.37,.44],[.26,.10]].slice(0,n).map(([l,a],i)=>place(group(X(feather(l),i===0?R.trim:i%2?R.main:R.main2,{seed:i+2,grad:.3})),[0,.015*(3-i),-.012*i],[0,0,a]));return place(group(...fe,place(X(gem(.052,1.1),R.trim),[0,.02,.0])),at,[0,ry,0],k);};
  const crack=(P,pts,w,off)=>G(strip(P,pts,w,off,{vert:pts.map((_,i)=>i===0||i===pts.length-1?.25:1)}),i5());const i5=()=>q()<.5?'#ff8a2e':'#ff5a14';
  const sole=(P,{th=.06,off=.018,heel=true,c=SOLE,welt=null}={})=>{const y=P.yb,z0=P.T[0][0],z1=P.T[P.T.length-1][0];f(M(slab(P,z0,z1,off,y-th*.45,y+.012),welt||c));if(heel){f(M(slab(P,z0,-.02,off+.006,y-th,y-th*.4,{in0:-.008}),c),M(slab(P,.09,z1-.02,off+.004,y-th,y-th*.4,{in0:-.004}),c));}};
  /* linen strips round the ankle: low shoes only */
  const WR=shaftP([[-.62,.112,.118,.0],[-.46,.140,.146,0],[-.30,.170,.176,0]]);
  const wraps=(c,n=3,off=.017)=>{for(let i=0;i<n;i++){const y=-.545+i*(.23/n)+.03,e=n<3?.02:0;s(M(tube(WR,[[y-.052-e,off],[y+.040+e,off+.004],[y+.046+e,-.006]],k=>(i%2?-1:1)*.022*Math.cos(k*PI/4+i)),c,{seed:i*5+seed%50,jit:.15}));}};

  if(kind==='boot'){
    const top=[-.20,-.17,-.18,-.17,-.17,-.17][r],S=shaftP([[-.64,.128,.138,.0],[-.50,.146,.158,-.004],[-.36,.170,.178,-.01],[-.22,.196,.200,0],[-.14,.206,.212,0]]);
    const T=[[-.18,.088,.17],[-.10,.130,.27],[.07,.142,.25],[.18,.150,.18],[.30,.160,.155],[.40,.125,.115],[.45,.062,.055]],F=footP(r===3?T.map((t,i)=>i===6?[.52,.034,.050]:i===5?[.42,.105,.105]:t):T,-.105,r===3?.20:.13);
    s(M(tube(S,[[-.62,0],[-.50,0],[-.36,0],[top,.004]]),L),M(tube(S,[[top,.004],[top-.10,-.055]]),L2));f(M(hull(F,-.18,F.T[6][0]),r===0?L2:r<3?L:L2));sole(F,{th:.065,off:.020,welt:r<2?'#6b4a2c':r===4?R.trim:null});
    /* folded cuff: long points hang over the shaft, higher rarities cut deeper */
    const cuff=(lo,zig,out,c,o={})=>s(M(tube(S,[[lo,out],[lo+.10,out+.006],[top+.022,out*.55],[top-.03,-.012]],(k,j)=>j===0?(k%2?zig:-zig)+(q()-.5)*.02:j===2?(k%2?-.006:.006):0),c,o));
    if(r===0){cuff(-.35,.034,.046,cuffC,{jit:.17});s(...[-.42,.42,1.2].flatMap(a=>[-1,1].map(d=>M(strip(S,[[a-.15*d,-.325],[a+.15*d,-.245]],.016,.062),C.linen))));s(M(strapG(S,-.50,.050,.018,.012),C.strap),M(strapG(S,-.405,.042,.018,-.012),L2),buckle(S,.75,-.50,.020,.032),buckle(S,.75,-.41,.020,.026));
      f(M(patch(F,[-2.9,-1.6,0,1.6,2.9],[.10,.165],.017),C.strap),buckle(F,1.5,.132,.020,.028));s(on(S,-1.0+v3*.3,-.35,.0,M(tile(.09,.10,.05),'#7d6a44'),.2));
    }else if(r===1){cuff(-.40,.052,.058,cuffC,{jit:.16});s(M(tube(S,[[top-.005,.050],[top+.030,.040],[top+.018,-.012]],(k,j)=>j===0?(k%2?-.022:.01):0),C.linen,{jit:.18}));
      /* crossed lacing up the front, broad strap, leather toe guard */
      s(M(strapG(S,-.545,.052,.020,.016),C.leather),buckle(S,.8,-.545,.022,.034));[0,1].forEach(i=>[-1,1].forEach(d=>s(M(strip(S,[[-d*.62,-.52+i*.055],[0,-.492+i*.055],[d*.62,-.465+i*.055]],.022,.012),C.linen))));
      f(M(hull(F,.25,.45,.018),C.leatherDark),M(patch(F,[-2.95,-1.6,0,1.6,2.95],[.075,.155],.022),C.leather),buckle(F,1.45,.115,.024,.032),M(patch(F,[2.9,2,1],[-.16,-.02],.016),C.leather),M(patch(F,[-2.9,-2,-1],[-.16,-.02],.016),C.leather),studs(F,[[1.2,.285],[-1.2,.285],[0,.285]],.018,.018,R.metal));
    }else if(r===2){cuff(-.33,.030,.050,cuffC,{jit:.14});
      /* iron shin guard rising to a point above the cuff, brass edge */
      s(X(patch(S,FR.map(a=>a*.80),(i)=>[[-.50,-.36,-.21],[-.545,-.36,-.17],[-.575,-.35,-.105],[-.545,-.36,-.17],[-.50,-.36,-.21]][i],(i,j)=>[.044,.076,.090][j]+(i===2?.012:0)),R.main),
        X(patch(S,FR.map(a=>a*.84),(i)=>[[-.255,-.200],[-.215,-.160],[-.155,-.095],[-.215,-.160],[-.255,-.200]][i],(i,j)=>.099+(i===2?.012:0)),R.trim),
        X(strip(S,[[0,-.53],[0,-.40],[0,-.22]],.030,.106),R.trim),M(strapG(S,-.44,.045,.024,0),C.strap),studs(S,[[.95,-.44],[-.95,-.44]],.026,.024),X(strapG(S,-.575,.050,.022,.01),R.main2));
      f(X(hull(F,.24,.45,.024),R.main),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],[.215,.255],.034),R.trim),X(patch(F,[-2.2,-1,0,1,2.2],(i)=>[[.0,.165],[.02,.18],[.05,.20],[.02,.18],[.0,.165]][i],(i,j)=>j?.034:.018),R.main2),studs(F,[[1.15,.33],[-1.15,.33]],.024,.020),[1,-1].map(d=>on(F,d*1.9,-.04,.006,X(studG(.062,.035),R.trim),PI/4)));
    }else if(r===3){cuff(-.31,.034,.044,cuffC);
      /* overlapping violet lames, a knee blade and swept fins */
      s(X(patch(S,FR,(i)=>[[-.46,-.36],[-.50,-.37],[-.545,-.38],[-.50,-.37],[-.46,-.36]][i],(i,j)=>j?.030:.046),R.main2),X(patch(S,FR,(i)=>[[-.37,-.27],[-.41,-.28],[-.455,-.28],[-.41,-.28],[-.37,-.27]][i],(i,j)=>j?.044:.062),R.main),
        X(patch(S,[-1.15,-.62,0,.62,1.15],(i)=>[[-.30,-.20],[-.325,-.16],[-.37,-.03],[-.325,-.16],[-.30,-.20]][i],(i,j)=>(j?.075:.066)+(i===2?.028:0)),R.trim),jewel(S,0,-.225,.098,.034),
        [[-.30,.24],[-.40,.19],[-.49,.14]].map(([y,l],i)=>place(X(plate([[0,-.034],[l*.7,.03],[l,.115],[l*.35,.052],[0,.036]],.022),i%2?R.main2:R.trim,{grad:.3}),[.13-i*.012,y,-.075],[0,PI*.24,0])));
      f(X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.02,.12],[.03,.13],[.04,.15],[.04,.17],[.04,.15],[.03,.13],[.02,.12]][i],(i,j)=>j?.034:.020),R.main),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.13,.23],[.14,.24],[.15,.26],[.15,.28],[.15,.26],[.14,.24],[.13,.23]][i],(i,j)=>j?.032:.016),R.main2),X(hull(F,.27,.52,.016),R.trim),G(strip(F,[[2.6,-.12],[2.6,.04],[2.6,.2]],.018,.036)),X(patch(F,[-2.9,-2,-1],[-.18,-.05],.018),R.main),X(patch(F,[1,2,2.9],[-.18,-.05],.018),R.main));
    }else if(r===4){cuff(-.34,.040,.050,cuffC);
      s(X(patch(S,FR.map(a=>a*.86),(i)=>[[-.47,-.35,-.23],[-.53,-.36,-.19],[-.585,-.36,-.16],[-.53,-.36,-.19],[-.47,-.35,-.23]][i],(i,j)=>[.044,.076,.092][j]+(i===2?.012:0)),R.main),
        /* gold sun crest: three rays above the knee line */
        X(patch(S,FR.map(a=>a*.90),(i)=>[[-.275,-.205],[-.245,-.115],[-.265,-.165],[-.245,-.115],[-.275,-.205]][i],(i,j)=>.100+(i===2?.012:0)),R.trim),X(patch(S,[-.34,0,.34],(i)=>[[-.225,-.165],[-.30,-.015],[-.225,-.165]][i],(i,j)=>i===1?.134:.102),R.trim),jewel(S,0,-.225,.132,.038),
        X(strip(S,[[-1.1,-.40],[-.6,-.445],[0,-.50],[.6,-.445],[1.1,-.40]],.034,.090),R.trim),X(strapG(S,-.585,.045,.026,.0),R.trim));
      f(X(hull(F,.25,.45,.024),R.main),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.215,.255],[.22,.26],[.23,.275],[.24,.335],[.23,.275],[.22,.26],[.215,.255]][i],.036),R.trim),X(patch(F,[-2.95,-1.8,0,1.8,2.95],i=>[[-.03,.17],[.0,.19],[.06,.22],[.0,.19],[-.03,.17]][i],(i,j)=>j?.034:.018),R.main),jewel(F,0,.13,.028,.022));
      f(wing([.115,.06,-.10],PI*.20,1.0),wing([-.115,.06,-.10],PI*.66,.72,3));
    }else{cuff(-.33,.050,.052,cuffC,{jit:.2});
      s(X(patch(S,FR.map(a=>a*.92),(i)=>[[-.46,-.35,-.20],[-.54,-.37,-.13],[-.59,-.36,-.17],[-.52,-.34,-.10],[-.46,-.35,-.22]][i],(i,j)=>[.046,.080,.096][j]+(i===2?.018:0)),R.main,{jit:.2}),
        crack(S,[[0,-.57],[.10,-.49],[-.08,-.42],[.12,-.34],[-.02,-.26],[.05,-.19]],.032,.116),crack(S,[[.12,-.34],[.42,-.31],[.62,-.25]],.026,.100),crack(S,[[-.08,-.42],[-.40,-.38],[-.66,-.31]],.026,.096),crack(S,[[1.0,-.50],[1.22,-.41],[1.04,-.34],[1.30,-.25]],.026,.092),crack(S,[[-1.05,-.48],[-1.25,-.38],[-1.08,-.27]],.024,.092),
        /* horns round the rim */
        [[-1.35,.13,-.4],[-.72,.16,-.25],[.72,.18,-.25],[1.35,.15,-.4]].map(([a,h])=>{const g=on(S,a,-.235,.045,place(X(spikeG(h,.036,.05),R.metal),[0,0,0],[.35,0,0]));return g;}),X(strapG(S,-.585,.055,.028),R.metal));
      f(X(hull(F,.22,.45,.024),R.main,{jit:.2}),crack(F,[[-2.4,.27],[-1.2,.31],[0,.27],[1.2,.32],[2.4,.27]],.024,.030),X(patch(F,[-2.95,-1.8,0,1.8,2.95],i=>[[-.03,.16],[.0,.18],[.05,.22],[.0,.18],[-.03,.16]][i],(i,j)=>j?.036:.018),R.metal),
        [[-.085,-.05],[-.005,0],[.07,.05]].map(([x,ry])=>place(X(spikeG(.13,.036,-.05),'#5a4c55'),[x-.02,-.045,.415],[1.35,0,-ry*2])),G(slab(F,-.18,.45,.014,-.137,-.122)),[1,-1].map(d=>place(X(spikeG(.16,.040,-.04),R.metal),[d*.09,.0,-.15],[-1.0,0,-d*.45])));
      flame(foot,[.02,.02,-.20],.30,.070,-.45);flame(foot,[.125,.03,-.10],.21,.050,-.4);flame(shin,[.15,-.215,-.13],.24,.052,-.2);
    }
  }else if(kind==='sneaker'){
    /* rugged low trail boots: big lugged sole, tongue, laces, ankle wraps */
    const F=footP([[-.17,.085,.15],[-.09,.124,.225],[.05,.132,.215],[.16,.148,.170],[.29,.158,.140],[.38,.122,.105],[.43,.062,.055]],-.095,.15),A=shaftP([[-.60,.126,.136,.01],[-.45,.152,.162,.0],[-.40,.160,.170,0]]);
    const up=[C.leather,'#6d7681',C.leatherDark,'#4a3d68','#e6d6b2','#2b2429'][r],pan=['#a87443',C.moss,'#4f7196','#7a56ac','#b5472f','#6a241b'][r],lace=[C.linen,C.linen,C.brass,'#cdb8ff',R.trim,'#ff8a2e'][r];
    wraps([C.linen,'#b9a77d','#c9bda2','#6b5c8c','#d9c69b','#4a2a26'][r],2,.019);
    s(M(tube(A,[[-.60,0],[-.47,.0],[-.445,.022],[-.42,.014],[-.45,-.02]],(k,j)=>j>0?(k===4?.055:k===3||k===5?.025:k===0?-.02:0):0),r===0?pan:up));
    f(M(hull(F,-.17,.43),up));f(M(slab(F,-.17,.43,.024,-.125,-.082),r===4?R.trim:r===3?R.trim:r<2?'#b59a6a':SOLE),M(slab(F,-.17,-.03,.030,-.17,-.12,{in0:-.012}),SOLE),M(slab(F,.08,.42,.026,-.17,-.12,{in0:-.010}),SOLE));
    /* tread lugs climbing the sides */
    [.10,.20,.30].forEach((z,i)=>[1,-1].forEach(d=>f(on(F,d*3,z,.016,M(tile(.055,.075,.045),SOLE,{at:[0,-.035,0]})))));
    /* toe guard, eyestays, tongue and laces */
    f((r>1?X:M)(hull(F,.29,.43,.018),r===0?C.leatherDark:r===1?C.leather:R.main));
    const lk={kind:r===5?'glow':r===2||r===4?'metal':'matte'};f(...[1,-1].map(d=>M(patch(F,[d*.55,d*1.35,d*2.2],i=>[[.10,.285],[.06,.29],[.03,.21]][i],.016),pan)),M(patch(F,[-.5,0,.5],[.12,.285],.008),L2));
    [.185,.245].forEach(z=>[1,-1].forEach(d=>f(M(strip(F,[[-1.05*d,z-.030],[0,z],[1.05*d,z+.030]],.026,.030),lace,lk))));
    f(on(F,0,.155,.036,group(...[1,-1].map(d=>M(geo([0,0,0,d*.085,-.042,.012,d*.105,.020,.004]),lace,lk)),M(studG(.026,.022),lace,lk))));
    if(r<3)s(M(patch(A,[-.55,0,.55],i=>[[-.54,-.39],[-.54,-.335],[-.54,-.39]][i],(i,j)=>j?.062:.030),r===0?'#a08a5e':pan));
    const heel=(c,off=.018,m=M)=>f(m(patch(F,[1.2,2,2.95],[-.17,-.06],off),c),m(patch(F,[-2.95,-2,-1.2],[-.17,-.06],off),c),place(m(box(.13,.16,.03,{top:.8}),c),[0,-.01,-.178],[.08,0,0]));
    if(r===0){heel(C.leatherDark);f(on(F,1.9,.27,.010,M(tile(.07,.06,.02),'#7d6a44'),.3));}
    if(r===1){heel(C.leather);f(M(patch(F,[1.4,2.7],i=>[[.02,.07],[-.06,-.01]][i],.026),C.linen),M(patch(F,[1.4,2.7],i=>[[.11,.16],[.03,.08]][i],.026),C.linen));s(M(tube(A,[[-.475,.040],[-.42,.046],[-.385,.030],[-.41,-.01]],(k,j)=>j===0?(k%2?.014:-.014):0),'#d8c8a2',{jit:.18}),M(strapG(WR,-.36,.035,.026,.015),C.leather),buckle(WR,.8,-.36,.028,.028));}
    if(r===2){heel(R.main,.022,X);f(...[1,-1].map(d=>X(patch(F,[d*1.3,d*2.8],i=>[[.03,.10],[-.07,.02]][i],.030),R.trim)),...[1,-1].map(d=>X(patch(F,[d*1.3,d*2.8],i=>[[.13,.18],[.05,.10]][i],.030),R.main)),studs(F,[[1.2,.36],[-1.2,.36]],.018,.018),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],[.268,.298],.028),R.trim));s(X(strapG(A,-.475,.050,.030,.012),R.main),studs(A,[[.8,-.475],[-.8,-.475]],.032,.028),M(strapG(WR,-.36,.035,.026,.015),C.blue));}
    if(r===3){heel(R.main,.022,X);f(G(slab(F,-.17,.43,.028,-.112,-.096)),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.26,.29],[.25,.29],[.23,.28],[.20,.28],[.23,.28],[.25,.29],[.26,.29]][i],.028),R.trim),
        /* swept speed fins */
        ...[[.105,.02,.27,.0],[.115,-.045,.20,.0]].flatMap(([x,y,l],i)=>[1,-1].map(d=>place(X(plate([[0,-.036],[l*.6,.0],[l,.10-i*.03],[l*.45,.055],[0,.036]],.022),i?R.trim:R.main,{grad:.3}),[d*x,y,-.06],[0,PI*.5-d*.62*1,0]))));
      s(X(patch(A,FR,i=>[[-.50,-.44],[-.50,-.42],[-.505,-.33],[-.50,-.42],[-.50,-.44]][i],(i)=>.036+(i===2?.02:0)),R.main),jewel(A,0,-.425,.060,.030),X(strapG(A,-.515,.034,.026),R.trim));}
    if(r===4){heel(R.trim,.022,X);f(...[1,-1].map(d=>X(patch(F,[d*1.2,d*2,d*2.8],i=>[[.12,.20],[.02,.08],[-.05,-.01]][i],.030),R.trim)),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.26,.30],[.26,.30],[.25,.30],[.23,.32],[.25,.30],[.26,.30],[.26,.30]][i],.030),R.trim),wing([.12,.05,-.09],PI*.20,.95),wing([-.12,.05,-.09],PI*.66,.72,3));
      s(X(patch(A,FR,i=>[[-.50,-.44],[-.50,-.41],[-.505,-.31],[-.50,-.41],[-.50,-.44]][i],(i)=>.036+(i===2?.02:0)),R.trim),jewel(A,0,-.42,.060,.032));}
    if(r===5){heel(R.main,.024,X);f(G(slab(F,-.17,.43,.030,-.128,-.108)),crack(F,[[2.6,-.02],[1.9,.05],[2.3,.12],[1.6,.20],[2.2,.27]],.028,.022),crack(F,[[-2.6,-.02],[-1.9,.05],[-2.3,.12],[-1.6,.20],[-2.2,.27]],.028,.022),...[-.07,0,.07].map((x,i)=>place(X(spikeG(.10+(i===1?.03:0),.032,.03),R.metal),[x-.02,.02,.36],[1.0,0,-x*3])),...[1,-1].map(d=>place(X(plate([[0,-.04],[.16,.02],[.24,.13],[.09,.06],[0,.04]],.024),R.metal),[d*.11,.0,-.08],[0,PI*.5-d*.6,0])));
      s(X(patch(A,FR,i=>[[-.51,-.42],[-.50,-.34],[-.51,-.39],[-.50,-.31],[-.51,-.42]][i],(i)=>.036+(i===2?.018:0)),R.main,{jit:.2}),crack(A,[[-1.0,-.47],[-.4,-.42],[0,-.47],[.45,-.41],[1.0,-.45]],.026,.060));
      flame(foot,[0,-.03,-.215],.28,.072,-.85);flame(foot,[.10,-.05,-.16],.20,.052,-.9);flame(foot,[-.09,-.05,-.17],.17,.046,-.9);}
  }else if(kind==='cleats'){
    /* climbing spikes: foot stands high on an iron frame with teeth */
    const F=footP([[-.17,.085,.15],[-.09,.124,.225],[.06,.134,.205],[.17,.146,.155],[.29,.152,.125],[.38,.118,.095],[.43,.062,.050]],-.050,.16),A=shaftP([[-.60,.126,.136,.0],[-.44,.154,.164,0],[-.34,.176,.184,0],[-.28,.184,.192,0]]);
    const up=[C.leatherDark,'#59616b','#33404f','#3a2f55',R.under,'#2b2228'][r],top=[-.40,-.38,-.36,-.35,-.34,-.33][r],fr=[C.iron,C.iron,R.main,R.trim,R.trim,'#5a4c55'][r],pt=['#a6a9ac','#b0b4b8',C.steel,'#c3bbd6',C.gold,'#6a5a64'][r],big=[.105,.115,.125,.135,.14,.15][r];
    s(M(tube(A,[[-.60,0],[-.46,.002],[top,.006],[top-.06,-.03]]),up),M(tube(A,[[top-.055,.030],[top+.006,.036],[top+.026,.018],[top-.01,-.012]],(k,j)=>j===0?(k%2?.018:-.018)*(1+r*.25):0),cuffC));
    if(r<2)wraps(C.linen,0);f(M(hull(F,-.17,.43),up),M(slab(F,-.17,.43,.014,-.075,-.040),SOLE));
    f(X(slab(F,-.17,.42,.030,-.100,-.072),fr));
    /* teeth, splayed outward so they read from every side */
    const tz=r<1?[-.12,.10,.30]:[-.13,.0,.13,.29];tz.forEach(z=>[1,-1].forEach(d=>{const p=F(d*3,z,.012);f(place(X(spikeG(big,.040),pt),[p[0],-.082,z],[0,0,PI+d*.30],[1,.84,1]));}));
    /* front claws */
    const cl=[[-.05,.05],[-.055,.045],[-.085,-.005,.075],[-.085,-.005,.075],[-.09,-.005,.08],[-.09,-.005,.08]][r];cl.forEach(x=>f(place(X(spikeG(big*1.35,.042,-.055-r*.006),pt,{grad:.4}),[x-.02,-.055,.405],[1.62,0,-x*1.6])));
    if(r>1)f(...[1,-1].map(d=>place(X(spikeG(big*1.05,.036,-.04),pt),[d*.055,-.055,-.165],[-1.5,0,-d*.2])));
    const over=(z0,z1,off,c,m=M)=>m(patch(F,[-2.95,-1.7,0,1.7,2.95],[z0,z1],off),c);
    if(r===0){f(over(.17,.225,.018,C.strap),buckle(F,1.45,.197,.020,.028));s(M(strapG(A,-.50,.050,.020,.012),C.strap),buckle(A,.8,-.50,.022,.032));}
    if(r===1){f(over(.09,.145,.018,C.leather),over(.21,.265,.018,C.leather),buckle(F,1.45,.117,.02,.028),buckle(F,1.45,.237,.02,.028),M(patch(F,[2.95,2,1],[-.16,-.05],.016),C.leather),M(patch(F,[-2.95,-2,-1],[-.16,-.05],.016),C.leather));s(M(strapG(A,-.52,.050,.020,.012),C.leather),M(strapG(A,-.445,.042,.018,-.012),C.leather),buckle(A,.8,-.52,.022,.032),[-.9,0,.9].map(a=>on(A,a,-.445,.018,place(X(spikeG(.055,.022),pt),[0,0,0],[PI/2,0,0]))));}
    if(r===2){f(X(hull(F,.27,.43,.020),R.main),over(.245,.28,.030,R.trim,X),over(.09,.155,.022,C.strap),studs(F,[[1.4,.122],[-1.4,.122]],.022,.026));
      s(X(patch(A,FR,i=>[[-.50,-.42],[-.53,-.40],[-.57,-.33],[-.53,-.40],[-.50,-.42]][i],i=>.036+(i===2?.02:0)),R.main),X(strip(A,[[-1.4,-.43],[-.75,-.415],[0,-.35],[.75,-.415],[1.4,-.43]],.030,.062),R.trim),on(A,0,-.45,.05,place(X(spikeG(.10,.036),pt),[0,0,0],[PI/2-.3,0,0])),studs(A,[[1.1,-.47],[-1.1,-.47]],.036,.022));}
    if(r===3){f(X(hull(F,.26,.43,.020),R.main),over(.13,.23,(i,j)=>j?.034:.018,R.main2,X),over(.03,.12,(i,j)=>j?.034:.018,R.main,X));
      s(X(patch(A,FR,i=>[[-.47,-.38],[-.52,-.36],[-.57,-.28],[-.52,-.36],[-.47,-.38]][i],i=>.036+(i===2?.022:0)),R.main),jewel(A,0,-.42,.062,.030),
        /* ridge of thorns up the back and sides */
        [[PI,-.52,.17],[PI,-.43,.20],[PI*.72,-.46,.15],[-PI*.72,-.46,.15]].map(([a,y,h])=>on(A,a,y,.0,place(X(spikeG(h,.042,.06),R.trim),[0,0,0],[PI/2-.55,0,0]))));f(G(slab(F,-.17,.43,.033,-.071,-.056)));}
    if(r===4){f(X(hull(F,.26,.43,.022),R.main),X(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.23,.27],[.23,.275],[.24,.285],[.25,.34],[.24,.285],[.23,.275],[.23,.27]][i],.034),R.trim),over(.07,.17,.024,R.main,X),jewel(F,0,.12,.026,.022));
      s(X(patch(A,FR,i=>[[-.49,-.40],[-.53,-.38],[-.58,-.34],[-.53,-.38],[-.49,-.40]][i],i=>.036+(i===2?.02:0)),R.main),X(patch(A,[-1.5,-.75,0,.75,1.5],i=>[[-.42,-.34],[-.41,-.34],[-.42,-.22],[-.41,-.34],[-.42,-.34]][i],i=>.048+(i===2?.03:0)),R.trim),jewel(A,0,-.375,.078,.030));
      f(wing([.12,.07,-.10],PI*.20,.9),wing([-.12,.07,-.10],PI*.66,.68,3));}
    if(r===5){f(X(hull(F,.24,.43,.022),R.main,{jit:.2}),over(.06,.17,.026,R.metal,X),G(slab(F,-.17,.43,.034,-.072,-.052)),crack(F,[[-2.4,.29],[-1.2,.33],[0,.28],[1.2,.33],[2.4,.29]],.024,.030));
      s(X(patch(A,FR,i=>[[-.49,-.36],[-.55,-.30],[-.58,-.34],[-.55,-.27],[-.49,-.36]][i],i=>.038+(i===2?.02:0)),R.main,{jit:.2}),crack(A,[[-.7,-.38],[-.2,-.46],[.15,-.40],[.6,-.45]],.026,.064),crack(A,[[-.05,-.44],[.05,-.52],[0,-.565]],.022,.064),
        [[PI*.62,-.46,.17],[-PI*.62,-.46,.17],[PI,-.50,.19]].map(([a,y,h])=>on(A,a,y,.0,place(X(spikeG(h,.045,.06),R.metal),[0,0,0],[PI/2-.6,0,0]))));
      flame(foot,[.11,.05,-.12],.24,.056,-.4);flame(foot,[-.06,.04,-.19],.21,.050,-.5);flame(shin,[.15,-.36,-.11],.20,.046,-.3);}
  }else soft();

  /* open and house shoes, one design per name */
  function soft(){const nm=String(name||'').toLowerCase(),t=/sandal/.test(nm)?'sandal':/clog/.test(nm)?'clog':/moccasin/.test(nm)?'moccasin':/loafer/.test(nm)?'loafer':'slipper';
    const wrapC=[C.linen,'#b9a77d','#c9bda2','#6b5c8c','#d9c69b','#4a2a26'][r],V=[[-.18,.09,.16],[-.09,.13,.19],[.05,.135,.17],[.17,.150,.155],[.29,.160,.150],[.39,.125,.115],[.44,.062,.055]];
    if(t==='sandal'){
      const F=footP([[-.13,.070,.13],[-.06,.094,.21],[.05,.098,.20],[.16,.118,.125],[.27,.128,.085]],-.100,.05),W=footP([[-.17,.085,.1],[-.08,.118,.1],[.06,.122,.1],[.20,.148,.1],[.32,.150,.1],[.40,.10,.1]],-.100,.10),A=shaftP([[-.62,.098,.106,0],[-.50,.118,.126,0],[-.36,.156,.162,0],[-.28,.168,.174,0]]),st=[C.strap,C.leather,C.leather,'#7a56ac','#a8412f','#6a241b'][r],hi=[0,1,2,2,2,2][r];
      s(M(tube(A,[[-.62,0],[-.48,0],[-.35,0],[-.33,-.03]]),C.skin,{jit:.07}),M(tube(A,[[-.375,.018],[-.33,.032],[-.29,.016],[-.31,-.02]],k=>k%2?.008:-.008),wrapC));f(M(hull(F,-.13,.27),C.skin,{jit:.07}));
      [[-.105,.030,.105],[-.045,.026,.10],[.005,.025,.09],[.052,.024,.08],[.095,.022,.066]].forEach(([x,w,l],i)=>f(place(M(box(w*1.85,.062-i*.004,l,{top:.8}),C.skin,{jit:.07,seed:i}),[x-.004,-.066,.265+l*.42-i*.012],[.08,-.05+i*.05,0])));
      f(M(slab(W,-.17,.40,.012,-.17+.02*(r>3),-.098),r===4?R.trim:SOLE,{kind:r===4?'metal':'matte'}),M(slab(W,-.17,.40,.020,-.128,-.106),r===5?R.glow:r<2?'#a87443':r===4?R.main:R.trim,{kind:r===5?'glow':'matte'}));
      const cross=(z0,z1,c,m=M,off=.018)=>m(patch(F,[-3,-1.7,0,1.7,3],[z0,z1],off),c);
      f(cross(.185,.255,st),cross(.075,.125,st),M(strip(F,[[0,.24],[0,.16],[0,.06]],.036,.024),st),M(patch(F,[3,2,1,0],[-.09,-.035],.018),st),M(patch(F,[-3,-2,-1,0],[-.09,-.035],.018),st));
      s(M(strapG(A,-.535,.042,.018,.014),st),buckle(A,.8,-.535,.020,.028));
      for(let i=0;i<hi;i++)[-1,1].forEach(d=>s(M(strip(A,[[-d*1.57,-.50+i*.062],[-d*.78,-.485+i*.062],[0,-.462+i*.062],[d*.78,-.445+i*.062],[d*1.57,-.425+i*.062]],.028,.012),st)));
      if(r===1)f(on(F,0,.22,.03,M(studG(.036,.03),C.linen)),studs(F,[[1.4,.22],[-1.4,.22]],.018,.018,R.metal));
      if(r===2)f(X(patch(F,[-1.6,0,1.6],i=>[[.18,.255],[.15,.275],[.18,.255]][i],.030),R.trim),studs(F,[[0,.10]],.026,.030,R.main));
      if(r===2)s(X(patch(A,[-.75,0,.75],i=>[[-.50,-.42],[-.56,-.36],[-.50,-.42]][i],.030),R.main),studs(A,[[0,-.46]],.032,.030));
      if(r>2){const c=r===4?R.trim:R.main;f(X(patch(F,[-2.4,-1.2,0,1.2,2.4],i=>[[.185,.25],[.17,.265],[.15,.28],[.17,.265],[.185,.25]][i],.032),c),jewel(F,0,.215,.032,.026));s(X(patch(A,FR,i=>[[-.50,-.42],[-.54,-.39],[-.59,-r*.01-.26],[-.54,-.39],[-.50,-.42]][i],i=>.032+(i===2?.022:0)),r===4?R.main:R.main),X(strip(A,[[-1.5,-.41],[-.75,-.385],[0,-.30],[.75,-.385],[1.5,-.41]],.030,.058),R.trim),jewel(A,0,-.43,.058,.028));}
      if(r===3)f(...[1,-1].map(d=>place(X(plate([[0,-.034],[.15,.02],[.24,.12],[.10,.055],[0,.034]],.022),R.trim),[d*.09,.04,-.06],[0,PI*.5-d*.62,0])));
      if(r===4)f(wing([.105,.07,-.08],PI*.20,.95),wing([-.105,.07,-.08],PI*.66,.72,3));
      if(r===5){s(crack(A,[[-.7,-.50],[-.2,-.52],[.1,-.36],[.5,-.44]],.022,.062));flame(foot,[.10,-.06,-.15],.24,.055,-.5);flame(foot,[-.06,-.06,-.17],.19,.046,-.6);flame(shin,[.13,-.34,-.10],.18,.044,-.3);}
      return;}
    if(t==='clog'){
      /* carved wood: huge round toe that tips upward */
      const F=footP([[-.18,.105,.10],[-.10,.140,.125],[.05,.142,.16],[.15,.162,.215],[.28,.176,.215],[.39,.140,.165],[.47,.060,.07]],-.105,.32),wd=['#a5743f','#8b6a45','#5f4631','#4a3b63','#eadcb8','#29222a'][r],m=r>3?X:M;wraps(wrapC,3);
      f(m(hull(F,-.18,.47),wd,{jit:.16}),M(slab(F,-.18,.0,.008,-.17,-.09,{in0:-.01}),r<2?'#5c3d24':SOLE),M(slab(F,.09,.32,-.004,-.17,-.09,{in0:.012}),r<2?'#5c3d24':SOLE));
      const E=shaftP([[-.62,.12,.13,.0],[-.50,.146,.156,.0]]);s(M(tube(E,[[-.62,.0],[-.545,.024],[-.515,.018],[-.54,-.02]]),cuffC,{jit:.18}));
      f(m(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.13,.175],[.12,.165],[.105,.150],[.10,.145],[.105,.150],[.12,.165],[.13,.175]][i],.018),r<2?C.leatherDark:R.trim,r>1?{kind:'metal'}:{}));
      if(r===0)f(...[1,2,3].map(i=>M(strip(F,[[1.6-i*.3,.20+i*.03],[1.9-i*.3,.30+i*.02]],.012,.004),'#6b4526')),studs(F,[[1.6,.145],[-1.6,.145]],.02,.02,C.iron));
      if(r>0&&r<3){const c=r===1?C.linen:C.brass;f(M(strip(F,[[-1.9,.25],[-1.3,.31],[-.65,.25],[0,.32],[.65,.25],[1.3,.31],[1.9,.25]],.030,.012),r===1?C.rust:C.blue),...[-1,1].map(d=>on(F,d*1.0,.215,.010,M(studG(.030,.02),c),PI/4)));}
      if(r===1)f(M(patch(F,[-2.95,-2,-1,0,1,2,2.95],[.375,.415],.014),C.iron,{kind:'metal'}));
      if(r===2)f(X(hull(F,.35,.47,.018),R.main),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.2],[-.18,-.04],.018),R.main)),studs(F,[[1.5,.13],[-1.5,.13]],.022,.028));
      if(r>2){f(X(hull(F,.36,.47,.020),r===5?R.metal:R.trim),jewel(F,0,.165,.028,.030),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.0],i=>[[-.18,.02],[-.18,-.02],[-.18,-.08]][i],.022),r===4?R.trim:R.main)));}
      if(r===3)f(place(X(spikeG(.20,.045,-.10),R.trim),[-.03,.07,.47],[.55,0,0]),G(strip(F,[[2.2,.0],[1.6,.12],[2.0,.24],[1.4,.33]],.024,.026)),G(strip(F,[[-2.2,.0],[-1.6,.12],[-2.0,.24],[-1.4,.33]],.024,.026)));
      if(r===4)f(X(strip(F,[[-1.9,.26],[-1.2,.33],[-.6,.26],[0,.34],[.6,.26],[1.2,.33],[1.9,.26]],.034,.012),R.trim),wing([.135,.01,-.09],PI*.20,.95),wing([-.135,.01,-.09],PI*.66,.72,3));
      if(r===5){f(crack(F,[[2.4,.0],[1.6,.10],[2.0,.20],[1.0,.27],[1.4,.35]],.032,.012),crack(F,[[-2.4,.0],[-1.6,.10],[-2.0,.20],[-1.0,.27],[-1.4,.35]],.032,.012),crack(F,[[1.0,.27],[0,.23],[-1.0,.27]],.026,.012),G(slab(F,-.18,.40,.004,-.125,-.105)),...[-.08,0,.08].map(x=>place(X(spikeG(.12,.036,.05),R.metal),[x-.02,.085+.02*(x===0),.38],[.6,0,-x*4])));flame(foot,[.12,-.02,-.15],.25,.06,-.5);flame(foot,[-.08,-.02,-.19],.20,.05,-.6);flame(foot,[.02,.06,-.17],.17,.045,-.6);}
      return;}
    if(t==='moccasin'){
      /* soft suede: puckered toe seam, fringe and beads */
      const F=footP([[-.17,.09,.17],[-.09,.128,.235],[.05,.130,.215],[.16,.146,.165],[.28,.155,.140],[.37,.122,.105],[.42,.064,.055]],-.140,.10),A=shaftP([[-.62,.120,.130,0],[-.48,.146,.154,0],[-.40,.160,.166,0],[-.33,.172,.178,0]]),su=['#a9763f','#8a7a55','#6d5a48','#5a4a7c','#eadcb8','#35292c'][r],fr=['#c79a5c',C.linen,C.blue,'#8f72c4','#b5472f','#7a2a1c'][r],top=-.40+r*.012;
      f(M(hull(F,-.17,.42),su),M(slab(F,-.17,.42,.012,-.17,-.132),SOLE));s(M(tube(A,[[-.62,0],[-.48,0],[top,.004],[top-.07,-.03]]),su));
      /* fringed cuff, long and short points */
      const fringe=(y,l,c,off,n)=>{const v=[];for(let i=0;i<n;i++){const a=(i+.5)/n*2*PI,w=PI/n*.86,e=l*(.75+q()*.5),A=P2(a-w,y,off+.006),B=P2(a+w,y,off+.006),D=P2(a+w*.7,y-e*.75,off+.026),E=P2(a-w*.75,y-e,off+.028);v.push(...A,...E,...D,...A,...D,...B);}s(M(geo(v),c,{jit:.22}),M(tube(A,[[y-.028,off+.008],[y+.012,off+.016],[y+.026,-.008]]),c));},P2=A;fringe(top,.105+r*.006,fr,.026,16);if(r>0)fringe(top+.045,.075,r===1?C.leather:r>3?R.trim:su,.036,14);
      f(M(patch(F,[-1.3,0,1.3],i=>[[.13,.30],[.12,.345],[.13,.30]][i],.014),r<2?C.linen:fr));[-1,1].forEach(d=>[.17,.225,.28].forEach(z=>f(M(strip(F,[[d*1.1,z],[d*1.75,z+.012]],.016,.020),C.leatherDark))));
      s(M(strapG(A,-.525,.034,.016,.016),C.strap),...[-.018,.022].map((x,i)=>place(M(plate([[-.012,0],[.012,0],[.016,-.12-i*.02],[-.014,-.10]],.012),C.strap),[x+.02,-.525,.166],[-.32,0,x*6])));
      if(r===0)f(on(F,0,.21,.012,M(studG(.024,.018),C.rust)));
      if(r>0)f(...[[-.7,.21],[0,.25],[.7,.21],[0,.175]].slice(0,r>1?4:3).map(([u,z],i)=>on(F,u,z,.013,M(studG(.024,.022),r>3?R.trim:i%2?C.bone:C.rust),PI/4)));
      if(r===2)s(X(patch(A,[-.75,0,.75],i=>[[-.52,-.45],[-.57,-.42],[-.52,-.45]][i],i=>.030+(i===1?.014:0)),R.trim),...[-1,1].map(d=>on(A,d*1.5,-.50,.012,X(studG(.045,.028),R.main),PI/4))),f(X(hull(F,.33,.42,.016),R.main));
      if(r>2){f(X(hull(F,.33,.42,.018),r===5?R.metal:R.trim),jewel(F,0,.215,.016,.028));s([-1,1].map(d=>on(A,d*1.35,top-.02,.052,X(studG(.062,.036),R.trim),PI/4)),jewel(A,0,top-.01,.062,.030));}
      if(r===3)[[.6,.20],[1.1,.23],[-.9,.18]].forEach(([a,h],i)=>s(on(A,a+PI*.55*(a<0?-1:1),-.42,.02,place(X(plate([[-.022,0],[.022,0],[.030,h*.7],[0,h],[-.026,h*.55]],.012),i%2?R.main:R.trim),[0,0,0],[.42,0,0]))));
      if(r===4)f(wing([.12,.05,-.09],PI*.20,.95),wing([-.12,.05,-.09],PI*.66,.72,3));
      if(r===5){f(G(slab(F,-.17,.42,.016,-.150,-.134)),crack(F,[[2.4,-.05],[1.8,.05],[2.3,.13],[1.9,.22]],.026,.012),crack(F,[[-2.4,-.05],[-1.8,.05],[-2.3,.13],[-1.9,.22]],.026,.012));flame(foot,[.10,.0,-.17],.26,.06,-.45);flame(foot,[-.07,-.02,-.19],.20,.05,-.5);flame(shin,[.14,-.38,-.12],.19,.046,-.3);}
      return;}
    if(t==='loafer'){
      /* neat leather: low vamp, saddle strap, tassels, stacked heel */
      const F=footP([[-.17,.084,.15],[-.09,.120,.165],[.04,.126,.160],[.13,.138,.165],[.27,.150,.125],[.38,.112,.095],[.45,.055,.050]],-.092,.14),le=['#7a4526','#59616b','#4b2f22','#463861','#efe4c8','#29222a'][r],m=r>3?X:M;
      s(M(tube(WR,[[-.60,.0],[-.46,.012],[-.335,.018],[-.355,-.02]]),wrapC),M(tube(WR,[[-.385,.030],[-.325,.036],[-.315,-.01]]),r<2?C.leather:R.cloth));[0,1].forEach(i=>s(M(strip(WR,[[-.55,-.53+i*.075],[0,-.50+i*.075],[.55,-.53+i*.075]],.022,.022),r<2?C.leather:R.cloth)));
      f(m(hull(F,-.17,.45),le),M(slab(F,-.17,.45,.016,-.108,-.076),r===4?R.trim:'#a87f4c'),M(slab(F,-.17,.0,.014,-.17,-.10,{in0:-.012}),SOLE),M(slab(F,.08,.42,.008,-.17,-.10,{in0:-.004}),SOLE));
      f(m(patch(F,[-1.5,-.7,0,.7,1.5],i=>[[.12,.20],[.11,.22],[.09,.23],[.11,.22],[.12,.20]][i],.020),r===0?C.leatherDark:r===1?C.leather:R.main2),m(patch(F,[-2.95,-1.8,0,1.8,2.95],[.125,.180],.034),[C.leather,C.leatherDark,R.trim,R.main,R.trim,R.metal][r],r>1?{kind:'metal'}:{}));
      /* tassels, or something better */
      const tas=c=>f(...[-1,1].map(d=>place(group(M(loft([{y:-.085,rx:.034,rz:.026},{y:-.01,rx:.012,rz:.012}],{n:5}),c),M(gem(.018,1),r>1?R.trim:C.brass)),[d*.042-.005,.085,.215],[-1.15,0,d*.35])));
      if(r===0)tas('#a87443');if(r===1){tas(C.linen);f(M(hull(F,.33,.45,.014),C.leather),M(patch(F,[2.95,2,1.2],[-.17,-.06],.014),C.leather),M(patch(F,[-2.95,-2,-1.2],[-.17,-.06],.014),C.leather));}
      if(r===2){f(X(hull(F,.33,.45,.018),R.main),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.0],[-.17,-.05],.018),R.main)),buckle(F,0,.153,.036,.046));}
      if(r>2)f(X(hull(F,.32,.45,.018),r===5?R.metal:R.trim),jewel(F,0,.155,.036,.034),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.0],i=>[[-.17,.03],[-.17,-.03],[-.17,-.08]][i],.020),r===4?R.trim:R.main)));
      if(r===3)f(...[1,-1].map(d=>place(X(plate([[0,-.034],[.15,.03],[.22,.15],[.09,.065],[0,.034]],.022),R.trim),[d*.10,.02,-.09],[0,PI*.5-d*.62,0])),G(slab(F,-.17,.45,.022,-.096,-.082)));
      if(r===4)f(wing([.115,.03,-.10],PI*.20,.95),wing([-.115,.03,-.10],PI*.66,.72,3));
      if(r===5){f(G(slab(F,-.17,.45,.022,-.098,-.080)),crack(F,[[2.4,.0],[1.7,.08],[2.2,.19],[1.3,.26],[1.7,.32]],.026,.014),crack(F,[[-2.4,.0],[-1.7,.08],[-2.2,.19],[-1.3,.26],[-1.7,.32]],.026,.014));flame(foot,[.10,-.02,-.17],.25,.058,-.5);flame(foot,[-.07,-.02,-.19],.20,.05,-.6);flame(foot,[.02,.04,-.16],.18,.045,-.5);}
      return;}
    /* slipper: plump cloth shoe with a curled toe and a thick fur collar */
    const F=footP(V,-.115,.17),cl=['#8d7a55',C.moss,'#46698f','#6b4a9c','#a8412f','#4a1f1d'][r],fur=[C.linen,'#d8c8a2','#e6dcc6','#b9add2','#fff0cf','#5a4a50'][r],E=shaftP([[-.62,.124,.134,0],[-.48,.146,.156,0],[-.38,.166,.172,0]]);
    wraps(wrapC,3);f(M(hull(F,-.18,.44),cl,{jit:.16}),M(slab(F,-.18,.44,.014,-.17,-.108,{in0:.004}),r<2?'#5c3d24':r===4?R.trim:SOLE,{kind:r===4?'metal':'matte'}));
    s(M(tube(E,[[-.62,.012],[-.56,.056],[-.49,.052],[-.455,.012],[-.49,-.01]],(k,j)=>j>0&&j<3?(k%2?.016:-.016):0),fur,{jit:.2}));
    /* the curl grows with rarity */
    const ch=.10+r*.022,cb=[-.02,.035,.47];f(M(loft([{y:-.03,rx:.062,rz:.055,z:-.055},{y:ch*.5,rx:.050,rz:.045,z:.012},{y:ch,rx:.034,rz:.032,z:.0},{y:ch*1.35,rx:.012,rz:.012,z:-.055}],{n:5}),cl,{at:cb}));const tip=[-.02,.035+ch*1.35,.415];
    if(r<3)f(place(M(new THREE.IcosahedronGeometry(.042+r*.005,0),r===2?C.brass:fur,{kind:r===2?'metal':'matte'}),tip));else f(place(G(gem(.040,1.35)),tip));
    f(M(patch(F,[-2.95,-2,-1,0,1,2,2.95],i=>[[.13,.18],[.13,.18],[.12,.17],[.11,.16],[.12,.17],[.13,.18],[.13,.18]][i],.018),r<2?C.leather:R.trim,r>1?{kind:'metal'}:{}));
    if(r===0)f(on(F,1.2,.26,.006,M(tile(.085,.075,.02),'#6d5a3a'),.25),on(F,-1.1,.31,.006,M(tile(.06,.06,.02),C.rust),-.3));
    if(r===1)f(M(strip(F,[[-2.2,.25],[-1.5,.32],[-.75,.25],[0,.32],[.75,.25],[1.5,.32],[2.2,.25]],.030,.012),C.linen),M(patch(F,[2.95,2,1.2],[-.18,-.06],.014),C.leather),M(patch(F,[-2.95,-2,-1.2],[-.18,-.06],.014),C.leather));
    if(r===2)f(...[[0,.26],[1.1,.23],[-1.1,.23],[1.6,.33],[-1.6,.33]].map(([u,z])=>on(F,u,z,.008,X(studG(.030,.022),R.trim))),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.2],[-.18,-.05],.016),R.main)),X(patch(F,[-1.4,0,1.4],i=>[[.10,.19],[.07,.225],[.10,.19]][i],.030),R.main));
    if(r>2)f(X(patch(F,[-1.9,-1,0,1,1.9],i=>[[.12,.20],[.10,.24],[.07,.32],[.10,.24],[.12,.20]][i],.030),r===4?R.trim:r===5?R.metal:R.main),jewel(F,0,.16,.034,.034),...[1,-1].map(d=>X(patch(F,[d*2.95,d*2,d*1.0],i=>[[-.18,.05],[-.18,-.01],[-.18,-.07]][i],.020),r===4?R.main:r===3?R.trim:R.main)));
    if(r===3)f(G(strip(F,[[2.6,.19],[1.9,.28],[2.5,.34]],.022,.010)),G(strip(F,[[-2.6,.19],[-1.9,.28],[-2.5,.34]],.022,.010)));
    if(r===4)f(X(strip(F,[[-2.6,.22],[-1.9,.31],[-1.2,.27]],.026,.010),R.trim),X(strip(F,[[2.6,.22],[1.9,.31],[1.2,.27]],.026,.010),R.trim),wing([.13,.02,-.10],PI*.20,.95),wing([-.13,.02,-.10],PI*.66,.72,3));
    if(r===5){f(G(slab(F,-.18,.44,.020,-.128,-.108)),crack(F,[[2.5,.20],[1.7,.26],[2.2,.32],[1.2,.36]],.028,.010),crack(F,[[-2.5,.20],[-1.7,.26],[-2.2,.32],[-1.2,.36]],.028,.010));flame(foot,[.12,-.02,-.16],.25,.058,-.5);flame(foot,[-.08,-.02,-.20],.20,.05,-.6);flame(foot,[tip[0],tip[1]+.01,tip[2]],.15,.040,-.3);}
  }
  return {shin,foot};}

export function build(o){const live=[],r=Math.max(0,Math.min(5,o.r|0)),k=KINDS.includes(o.kind)?o.kind:'boot',p={...o,r,kind:k,seed:(o.seed>>>0)||1},A=leg(p,live),B=leg(p,live),flip=l=>place(group(l),null,null,[-1,1,1]);
  const out={add:{shinL:[group(A.shin)],footL:[group(A.foot)],shinR:[flip(B.shin)],footR:[flip(B.foot)]},hide:['foot']};
  /* small flames lick and lean; each has its own beat */
  if(live.length)out.tick=t=>live.forEach((m,i)=>{const b=m.userData.b||(m.userData.b={s:m.scale.clone(),z:m.rotation.z,x:m.rotation.x}),w=i*2.3,h=1+.20*Math.sin(t*7.1+w)+.12*Math.sin(t*12.7+w*1.7);m.scale.set(b.s.x*(1.06-.16*(h-1)),b.s.y*h,b.s.z);m.rotation.z=b.z+.13*Math.sin(t*4.3+w);m.rotation.x=b.x+.08*Math.sin(t*5.2+w);});
  return out;}
