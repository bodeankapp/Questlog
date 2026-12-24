/* The Hydra's set: jade serpents that finally look the same way. Scales of jade, gold seams, calm teal light in every eye. Crown piece: Fang of the Quiet Feed (mythic/m_hydra.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,hull,rng,blend,feather,grid,
  G,trunk,collar,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,TOES,footOf,soleOf,shaft,under,legAt,TH,SH,hoodAndEyes,grip,wield,box,fx} from './_kit.js';
const S={jade:'#2f9a74',jade2:'#1d6f5c',mint:'#8fe0b0',belly:'#d9d3a0',gold:'#e0b04a',deep:'#0b3440',cloth:'#0f4f55',teal:'#23d3c4',lo:'#0b7f86',hi:'#9ffbe4',eye:'#fff3a8'},M=mesh;
const SC=cut([[0,-.090],[.058,-.020],[.036,.055],[-.036,.055],[-.058,-.020]],.024,0,[0,-.030]);
const tone=(i,j=0)=>(i*5+j*3)%11===0?S.jade:j%2?'#124c4c':'#186458';
/* neck of a serpent along points [x,y,z,r]: jade back, pale belly on the side it looks to */
const neck=(P,{n=6,seed=1,look=[0,0,1],m=3}={})=>{const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),k=(P.length-1)*m,L=[];for(let i=0;i<=k;i++){const u=i/k,p=V.getPoint(u),f=u*(P.length-1),j=Math.min(P.length-2,Math.floor(f));L.push([p.x,p.y,p.z,lerp(P[j][3],P[j+1][3],f-j)*(i%2?1.06:.97)]);}
  const pts=L.map(p=>new THREE.Vector3(p[0],p[1],p[2])),D=new THREE.Vector3(...look);return paintBy(pipe(L,{n,seed}),(x,y,z)=>{let b=0,d=9;pts.forEach((p,i)=>{const e=Math.hypot(p.x-x,p.y-y,p.z-z);if(e<d){d=e;b=i;}});const s=(x-pts[b].x)*D.x+(y-pts[b].y)*D.y+(z-pts[b].z)*D.z;return new THREE.Color(s>L[b][3]*.45?S.belly:(b%5===0)?S.mint:b%5<3?S.jade:S.jade2);},{...G,jit:.12,grad:0});};
/* a head: long wedge, gold brow, lit eyes, small fangs, a little frill. Looks along +z */
export const viper=(s,{frill=1,open=.10}={})=>{const sec=(z,x,t,b)=>({z:z*s,h:[[.004*s,t*s],[x*.62*s,t*.88*s],[x*s,(t+b)/2*s],[x*.8*s,b*s]]}),q=[M(hull([sec(-.12,.060,.055,-.030),sec(0,.120,.082,-.022),sec(.10,.108,.066,-.016),sec(.21,.066,.040,-.012),sec(.27,.040,.018,-.012)],{seed:2}),S.jade,{...G,jit:.13,grad:.2}),
    place(group(M(hull([sec(-.08,.050,.0,-.040),sec(.06,.092,.0,-.044),sec(.20,.050,.0,-.030),sec(.25,.030,.0,-.018)],{seed:3}),S.belly,{...G,jit:.1})),[0,-.026*s,0],[open*2.2,0,0])];
  [1,-1].forEach(d=>{q.push(M(cut([[.034,.0],[.004,.022],[-.036,.006],[.002,-.018]].map(p=>[p[0]*s,p[1]*s]),.014*s,0),S.eye,{kind:'glow',at:[d*.092*s,.046*s,.095*s],rot:[-.55,d*.72,-d*.30],scale:1.35}),M(pipe([[d*.030*s,.080*s,.175*s,.010*s],[d*.082*s,.084*s,.085*s,.020*s],[d*.110*s,.085*s,-.03*s,.014*s],[d*.130*s,.120*s,-.13*s,0]],{n:4}),S.gold,G),M(pipe([[d*.030*s,-.012*s,.215*s,.010*s],[d*.030*s,-.070*s,.225*s,0]],{n:3}),'#f3f0dc',{jit:.02}));
    if(frill)[[.35,.20],[.85,.17],[1.4,.13]].forEach(([a,l],i)=>q.push(paintBy(pipe([[d*.07*s,.01*s,-.04*s,.026*s],[d*(.07+Math.cos(a)*l*.6)*s,(.01+Math.sin(a)*l*.6)*s,-.10*s,.020*s],[d*(.07+Math.cos(a)*l*1.1)*s,(.01+Math.sin(a)*l*1.1)*s,-.19*s,0]],{n:4,flat:.5,seed:i}),(x,y,z)=>new THREE.Color(blend(S.jade2,S.teal,sat(-z/s/.19))),{...G,jit:.1,grad:0})));});
  return group(q);};
/* put a head at the end of a neck, looking along dir */
const crown=(o,at,dir,up=[0,1,0])=>{const m=new THREE.Matrix4(),z=new THREE.Vector3(...dir).normalize(),x=new THREE.Vector3(...up).cross(z).normalize(),y=z.clone().cross(x);o.quaternion.setFromRotationMatrix(m.makeBasis(x,y,z));o.position.set(...at);return o;};
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#0f3d46');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* the hood of a cobra spreads behind the head: ribs of gold, lit marks */
  const W=[[.06,.15,-.13],[.20,.36,-.18],[.38,.54,-.21],[.58,.62,-.22],[.78,.52,-.20],[.96,.30,-.15],[1.08,.03,-.09]],rows=W.map(([y,w,z])=>[-1,-.72,-.40,0,.40,.72,1].map(u=>[u*w,y-.09*u*u+(y>.9?.03*Math.cos(u*3):0),z-.035*(1-u*u)+(Math.abs(u)>.9?.06:0)])),hc=ramp([[0,S.jade2],[.45,S.jade],[.8,S.mint],[1,S.gold]]);
  Q.push(paintBy(geo(grid(rows)),(x,y)=>hc(Math.pow(Math.min(1,Math.abs(x)/.50),1.4)),{...G,jit:.14,grad:0}),paintBy(geo(grid(rows.map(r=>r.map(p=>[p[0]*.985,p[1],p[2]-.030])))),(x,y)=>hc(Math.pow(Math.min(1,Math.abs(x)/.56),1.2)),{...G,jit:.12,grad:0}),...[0].map(u=>M(pipe(W.slice(0,6).map(([y,w,z],i)=>[u*w,y-.09*u*u,z-.035*(1-u*u)-.045,i===0||i===5?.003:.016]),{n:3}),S.gold,G)),...[[-.26,.58,.17],[.26,.58,.17]].map(([x,y,R])=>place(group(M(cut([[-R,0],[0,R*.62],[R,0],[0,-R*.62]],.03),S.gold,G),lit(cut([[-R*.66,0],[0,R*.40],[R*.66,0],[0,-R*.40]],.045),S.lo,S.hi),M(cut([[-R*.12,0],[0,R*.40],[R*.12,0],[0,-R*.40]],.05),S.deep,{grad:0})),[x,y,-.262],[0,PI+Math.sign(x)*-.10,0])));
  [1,-1].forEach(d=>{Q.push(M(pipe(W.map(([y,w,z],i)=>[d*w,y-.05,z+.05,i===6?0:.020]),{n:4}),S.gold,G));[[.40,.40,.070],[.60,.45,.090],[.80,.34,.065]].forEach(([y,x,r])=>Q.push(place(group(M(cut([[-r,0],[-r*.4,r*.62],[r*.4,r*.62],[r,0],[r*.4,-r*.62],[-r*.4,-r*.62]],.018),S.gold,G),lit(cut([[-r*.62,0],[0,r*.42],[r*.62,0],[0,-r*.42]],.030),S.lo,S.hi),M(cut([[-r*.12,0],[0,r*.40],[r*.12,0],[0,-r*.40]],.036),S.deep,{grad:0})),[d*x,y,-.175-.02*(y>.6)],[0,-d*.10,d*.12])));});
  /* scaled cap, gold brow */
  Q.push(M(arc([{y:.66,rx:.03,rz:.03,z:-.02},{y:.625,rx:.17,rz:.185,z:-.02},{y:.52,rx:.265,rz:.285,z:-.02},{y:.40,rx:.292,rz:.312,z:-.012}],{n:10}),S.jade2,{...G,grad:.3}));[[.555,.245,.272,8,0],[.455,.285,.305,9,.5]].forEach(([y,rx,rz,n,h],j)=>{for(let i=0;i<n;i++){const a=(i+h)/n*2*PI,m=M(SC,tone(i,j),{...G,seed:i+j*9,jit:.14,scale:1.25});m.position.set(Math.sin(a)*rx,y,Math.cos(a)*rz-.014);m.rotation.order='YXZ';m.rotation.set(j?-.12:-.62,a,0);Q.push(m);}});
  Q.push(M(arc([{y:.405,rx:.305,rz:.325,z:-.012,dip:.03},{y:.35,rx:.314,rz:.334,z:-.012,dip:.035},{y:.345,rx:.28,rz:.30,z:-.012,dip:.035}],{a0:-1.9,a1:1.9,n:8}),S.gold,G),...[1,-1].map(d=>M(arc([{y:.35,rx:.305,rz:.32,z:-.01},{y:.20,rx:.300,rz:.315,z:-.01},{y:.09,rx:.262,rz:.275,z:-.01}],{a0:d*1.02,a1:d*1.9,n:3,teeth:.03}),S.jade,{...G,grad:.3})));
  /* one serpent lies over the crown and looks where he looks */
  Q.push(neck([[0,.36,-.33,.045],[0,.58,-.27,.066],[0,.70,-.08,.070],[0,.655,.10,.062]],{look:[0,-1,0]}),place(viper(1.05,{frill:0}),[0,.600,.215],[.20,0,0]));
  X.put(H,group(Q));X.fx(H,fx('mote',{color:'#c8fff2',color2:'#22b8b0',n:5,at:[0,.62,-.05],r:.50,size:[1,.5,1],speed:.5,scale:.65,seed:3}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.deep,sleeve:S.cloth,plate:S.jade2,plate2:S.deep,trim:null,belt:'#123c40',arm:S.cloth},{lames:0});
  const scale=(y,a,i,j,f,k=1.15)=>outward(M(SC,tone(i,j),{...G,seed:i+j*11,jit:.14,scale:k}),y,a,f,.18);
  [[.70,.75,3,.055],[.59,.62,4,.075],[.48,.66,4,.075],[.37,.60,4,.060],[.26,.62,4,.045],[.15,.60,4,.045]].forEach(([y,a0,n,f],j)=>{for(const d of [1,-1])for(let i=0;i<n;i++)put(T,scale(y,d*(a0+(i+(j%2)*.35)*.25),i,j,f));});
  [[.68,5],[.54,5],[.40,5],[.26,5]].forEach(([y,n],j)=>{for(let i=0;i<n;i++)put(T,scale(y,PI+(i-(n-1)/2)*.40+(j%2)*.16,i,j,.055,1.35));});
  /* pale belly rings in the middle, framed in gold */
  [[.70,.30,.055],[.60,.36,.095],[.50,.36,.105],[.40,.33,.090],[.30,.31,.060],[.20,.30,.050],[.10,.30,.050]].forEach(([y,w,f],i)=>{const r=Y=>{const p=on(Y,PI/2,f),q=on(Y,0,f);return {rx:p[0],rz:q[2]};};put(T,M(arc([{y:y+.045,...r(y+.045)},{y:y-.050,...r(y-.05),dip:.02,k:.012},{y:y-.052,rx:r(y-.05).rx-.02,rz:r(y-.05).rz-.02,dip:.02}],{a0:-w,a1:w,n:4}),i%2?'#c4bd88':S.belly,{...G,grad:.25}));});
  put(T,...[1,-1].map(d=>M(strip((u,v,e)=>on(v,u,e),[[d*.50,.80],[d*.40,.62],[d*.40,.46],[d*.35,.28],[d*.34,.04]],.040,.125-.0),S.gold,G)));
  collar(X,S.jade2,S.gold,{h:.99});
  /* shoulders: scaled domes, and out of each a neck that rises and watches. They sway, never at the same time */
  both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2,a1:d*PI/2+2,n:6},f=P=>d>0?P:P.map(p=>[-p[0],...p.slice(1)]);
    put(j,M(arc([{y:-.13,rx:.25},{y:-.25,rx:.275,dip:.04},{y:-.245,rx:.23}],{...A,teeth:.03}),S.jade2,{...G,grad:.3}),M(arc([{y:.21,rx:.05,x:-d*.10},{y:.165,rx:.18,x:-d*.05},{y:.05,rx:.275},{y:-.09,rx:.312,dip:.04},{y:-.085,rx:.26,dip:.04}],{...A,teeth:.03}),S.jade,{...G,jit:.15,grad:.35}),M(arc([{y:-.045,rx:.312,dip:.04},{y:-.095,rx:.325,dip:.045},{y:-.10,rx:.29,dip:.045}],A),S.gold,G));
    {const P=[[.04,.12,-.04,.105],[.28,.26,-.16,.098],[.54,.34,-.14,.082],[.62,.44,.0,.066],[.60,.48,.08,.060]],w=live([neck(f(P),{seed:i+1,look:[-d*.3,0,1]}),crown(viper(1.45,{open:.16,frill:0}),[d*.60,.490,.15],[d*.55,-.16,1])]);put(j,w.o);X.ticks.push(t=>{w.i.rotation.z=.055*Math.sin(t*.9+i*2.2);w.i.rotation.x=.05*Math.sin(t*1.15+i);});}
    /* forearm: a serpent coils round it */
    const F='fore'+s,B={a0:d*PI/2-1.7,a1:d*PI/2+1.7,n:5};put(F,M(arc([{y:.04,rx:.160},{y:-.10,rx:.182},{y:-.30,rx:.165},{y:-.44,rx:.135}],{n:7}),S.deep),neck(Array.from({length:9},(_,k)=>{const u=k/8,a=u*2*PI*1.9;return [d*Math.sin(a)*(.205-.045*u),.05-.42*u,Math.cos(a)*(.205-.045*u),.020+.020*Math.sin(u*PI)];}),{n:4,look:[0,0,0]}),M(arc([{y:-.40,rx:.155},{y:-.42,rx:.180},{y:-.46,rx:.170},{y:-.465,rx:.13}],{n:7}),S.gold,G));});
  /* a cape like shed skin: scales that fade into teal light */
  const cc=ramp([[0,'#0c3a42'],[.45,'#13705f'],[.8,'#2fa98a'],[1,'#8ff0d2']]);yoke(X,'#0c3a42');cloak(X,{len:1.48,w0:.36,w1:.70,torn:.12,seed:31,split:.32,ny:7,paint:v=>cc(v)},K=>{const q=[];[.16,.30,.44,.58,.72,.86].forEach((v,j)=>[-.75,-.45,-.15,.15,.45,.75].forEach((u,i)=>{const U=u+(j%2)*.15,s=.085-.004*j,p=[[U,v-s*.8],[U+s,v],[U,v+s*.9],[U-s,v]].map(([a,b])=>K.at(a,Math.min(.97,b),.020));if(Math.abs(U)<.92)q.push(...p[0],...p[1],...p[2],...p[0],...p[2],...p[3]);}));return [paintBy(geo(q),(x,y)=>cc(sat((.25-y)/1.42)+.22),{...G,jit:.18,grad:0}),M(K.edge(.05,.014),S.gold,{jit:.12})];});
  const wet=(x,y)=>cc(sat(.10+(-y)/.95));skirts(X,[[1.18,1.05,.64],[-1.18,1.05,.70],[2.45,1.1,.84],[-2.45,1.1,.78]],0,{paint:wet,torn:.14});
  loin(X,{len:.74,w:.52,c:S.belly,torn:.02,dip:.10},at=>[...[.12,.26,.40,.54,.68,.82].map(v=>M(strip(at,[[-.95,v],[0,v+.045],[.95,v]],.018,.010),'#a99f68',{grad:0})),...[1,-1].map(d=>M(strip(at,[[d*.98,.02],[d*.98,.5],[d*.98,.96]],.030,.014),S.gold,G))]);
  [.78,-.78,1.7,-1.7].forEach((a,q)=>[[-.08,3],[-.19,2],[-.30,1]].forEach(([y,n],j)=>{for(let i=0;i<n;i++){const A=a+(i-(n-1)/2)*.30,t=-(y-.03)/.8,s=1-Math.pow(Math.max(0,1-t),1.7),m=M(SC,tone(i,j+q),{...G,seed:i+j*7,scale:1.42,jit:.14});m.position.set(Math.sin(A)*(.40+.2*s),y,Math.cos(A)*(.317+.17*s));m.rotation.order='YXZ';m.rotation.set(-.14,A,0);put('belt',m);}}));
  buckle(X,place(viper(.62),[0,.0,-.01],[.5,0,0]));
  X.fx('back',fx('mote',{color:'#c8fff2',color2:'#22b8b0',n:9,at:[0,-.4,.2],r:.95,size:[2,1.3,1.6],speed:.5,scale:.7,seed:6}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
const coil=(at,y0,y1,turns,r0,off,d,{a=0,n=5,k=14}={})=>neck(Array.from({length:k},(_,i)=>{const u=i/(k-1),p=at(a+u*turns*2*PI,lerp(y0,y1,u),off);return [...p,r0*(.35+.65*Math.sin(Math.min(1,u*1.35)*PI*.5))];}),{n,look:[0,0,0],m:2});
export function legs(o){const X=kit(o);hose(X,S.cloth,S.deep);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,a=legAt(TH,d),b=legAt(SH,d);
    for(let j=0;j<4;j++)for(let k=0;k<4;k++){const m=M(SC,tone(k,j),{...G,seed:k+j*5,scale:1.22,jit:.14});m.position.set(...a(-.55+k*.60+(j%2)*.3,-.10-j*.125,.028));m.rotation.order='YXZ';m.rotation.set(.14,d*(-.55+k*.60+(j%2)*.3),0);X.put(L,m);}
    /* a serpent winds up the shin and lays its head on the knee */
    X.put(N,coil(b,-.46,-.02,1.62,.050,.050,d,{a:.9,k:16}),onKnee(d,group(place(viper(.92),[0,0,.0],[.75,0,0])),{y:.045,off:.055}),greave(d,[[-.10,.026,1.2,0],[-.28,.034,1.2,0],[-.46,.028,.9,0]],S.jade2));});
  X.fx('hips',fx('mote',{color:'#c8fff2',color2:'#22b8b0',n:4,at:[0,-.75,0],r:.50,size:[1,.5,1],speed:.5,scale:.6,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
/* two serpents that carry him: the head is the toe, the tail goes round the ankle */
export function boots(o){const X=kit(o),Z=TOES.round;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s,b=(u,v,e)=>{const r=lerp(.145,.205,sat((v+.58)/.38))+e;return [d*Math.sin(u)*r,v,Math.cos(u)*r];};
    X.put(F,footOf(Z.slice(0,4),S.jade2,G),soleOf(Z.slice(0,4),S.deep),place(group(place(viper(1.35,{frill:0,open:.05}),[0,0,0])),[0,-.070,.235],[.06,0,0]),under('#23d3c4',.40,.40));
    for(let r=0;r<3;r++)for(let k=0;k<3-r%2;k++)X.put(F,M(SC,tone(k,r),{...G,seed:r*3+k,scale:1.0,at:[(k-(2-r%2)/2)*.088,.098-r*.032,-.01+r*.075],rot:[-1.05,0,0]}));
    X.put(N,shaft([[-.60,.125,.135],[-.42,.150,.158],[-.22,.196,.200]],S.deep),coil(b,-.52,-.22,2.15,.052,.030,d,{a:PI,k:20}),M(arc([{y:-.215,rx:.215,rz:.222},{y:-.170,rx:.240,rz:.246},{y:-.165,rx:.19,rz:.20}],{n:8}),S.gold,G),
      ...[[.25,.26],[.75,.22],[1.25,.17]].map(([q,l],k)=>place(group(paintBy(feather(l,.045,{bend:.4,seed:k}),(x,y)=>new THREE.Color(blend(S.jade2,S.teal,y/l)),{...G,jit:.1,grad:0})),[d*.205,-.24-.02*k,-.05-.03*k],[-.35,0,-d*q])));});
  X.fx('root',fx('mote',{color:'#c8fff2',color2:'#22b8b0',n:6,at:[0,.12,.05],r:.70,size:[1.4,.14,1.2],speed:.6,scale:.65,seed:8}));
  return X.out(['foot']);}
/* Three Heads, One Plan: a jade staff with three serpents that agreed on one direction; light between them */
export function weapon(o){const Q=[],L=[],y0=-1.30;
  Q.push(neck(Array.from({length:12},(_,i)=>{const u=i/11;return [Math.sin(u*PI*5)*.012,lerp(y0,.92,u),0,i===0?.012:.042];}),{n:6,look:[0,0,0]}),M(loft([{y:y0-.10,rx:.004,rz:.004},{y:y0+.02,rx:.050,rz:.050},{y:y0+.10,rx:.042,rz:.042}],{n:6}),S.gold,G),...[-.62,.34,.80].map(y=>M(loft([{y:y-.030,rx:.056,rz:.056},{y,rx:.070,rz:.070},{y:y+.030,rx:.056,rz:.056}],{n:7}),S.gold,G)),...grip(-.16,.16,.056,{wrap:S.cloth,trim:S.gold},{turns:4}));
  /* a thin serpent of gold runs up the shaft */
  Q.push(M(pipe(Array.from({length:22},(_,i)=>{const u=i/21,a=u*2*PI*3;return [Math.sin(a)*.056,lerp(-1.1,-.30,u),Math.cos(a)*.056,.012];}),{n:3}),S.gold,G));
  const side=[[0,.80,0,.060],[.17,.98,0,.066],[.32,1.16,.02,.060],[.31,1.34,.05,.052],[.24,1.46,.05,.050]];[1,-1].forEach(d=>Q.push(neck(side.map(p=>[d*p[0],...p.slice(1)]),{look:[-d,0,.2]}),crown(viper(1.15,{frill:0}),[d*.27,1.51,.12],[d*.9,-.12,.75],[0,1,0])));
  Q.push(neck([[0,.86,0,.062],[.03,1.12,-.03,.070],[-.03,1.42,-.03,.060],[0,1.70,.02,.052]],{look:[0,0,1]}),crown(viper(1.40),[0,1.80,.10],[0,-.30,1]));
  const orb=live([lit(new THREE.IcosahedronGeometry(.115,0),S.lo,S.hi),M(gem(.055,1.2),'#ffffff',{kind:'glow'}),halo(.30,S.teal,.45,[0,0,-.05],{n:14})],[0,1.20,.15]);L.push(orb.o);
  const f=fx('mote',{color:'#d8fff6',color2:'#22b8b0',n:8,at:[0,1.35,0],r:.42,size:[.9,.8,.6],speed:.8,scale:.8,seed:4});L.push(f.o);
  return wield({o:Q,fl:L,lock:true,hold:{at:[-.92,1.42,.42],el:[-1.1,1.2,-.6],dir:[-.05,1,.03],face:[.12,0,1]},ticks:[f.tick,t=>{orb.i.scale.setScalar(1+.07*Math.sin(t*2));orb.i.rotation.y=t*.5;}]});}
