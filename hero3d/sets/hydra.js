/* Quiet Feed: the king of the silent forest. His antlers have caught the moon and hold it over his head; under the hood nothing but dark and two quiet eyes. An owl of leaves sits on one shoulder and looks round, light grows on the other, bone ribs stand open round a seed that glows.
   Crown piece: the Heartseed (mythic/m_hydra.js). The id stays 'hydra': the set is still the reward of that boss. */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,strip,cut,lit,light,halo,live,swing,paintBy,ramp,gem,lerp,sat,pipe,hull,rng,blend,feather,grid,cape,
  G,arms,grow,skirts,hose,onKnee,footOf,soleOf,shaft,under,legAt,TH,SH,pelvis,ringOf,hoodAndEyes,grip,wield,fx,hornOf,flip} from './_kit.js';
const S={bark:'#4a382a',bark2:'#33261d',bark3:'#6b523a',moss:'#3f6630',moss2:'#6d9440',leaf:'#23805a',leaf2:'#144a3a',tip:'#58d88c',bone:'#e9e0c4',bone2:'#b8a988',dark:'#0c1713',cloth:'#142a22',glow:'#5dffa8',glow2:'#eafff0',lo:'#1f9a62'},M=mesh;
const leafC=ramp([[0,S.leaf2],[.45,S.leaf],[.85,'#2f9a60'],[1,S.tip]]);
/* one long leaf with a rib, hanging down from y=0 */
export const leaf=(l,w,{seed=1,bend=.25,c=leafC}={})=>{const n=4,R=[];for(let i=0;i<=n;i++){const u=i/n,e=w*Math.pow(Math.sin(Math.PI*Math.min(1,.12+u*.88)),.8)*(i===n?0:1),z=bend*l*u*u;R.push([[-e,-l*u,z],[0,-l*u-.02*l,z+w*.34*(1-u)],[e,-l*u,z]]);}return paintBy(geo(grid(R)),(x,y)=>c(sat(-y/l)),{jit:.16,grad:0,seed});};
/* a root or branch along points [x,y,z,r] */
const root=(P,c=S.bark,o={})=>{const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),k=(P.length-1)*3,L=[];for(let i=0;i<=k;i++){const u=i/k,p=V.getPoint(u),f=u*(P.length-1),j=Math.min(P.length-2,Math.floor(f));L.push([p.x,p.y,p.z,lerp(P[j][3],P[j+1][3],f-j)*(i%2?1.14:.90)]);}return M(pipe(L,{n:5,seed:o.seed||2}),c,{jit:.18,grad:.1,...o});};
/* antlers that bend together round the moon: beam and tines from bark-dark to bone to light. k = palette [base, bone, tip] */
export function antlers(k=['#3a2c1e','#d6c79e','#8dffc0'],{s=1}={}){const st=[[0,k[0]],[.16,k[1]],[.74,k[1]],[1,k[2]]],Q=[],tips=[],B=[[.13,.44,.03,.072],[.35,.58,-.05,.070],[.52,.80,-.07,.064],[.51,1.08,-.05,.052],[.37,1.30,-.02,.036],[.19,1.42,.02,0]],
    T=[[[.24,.52,.0,.050],[.27,.72,.17,.038],[.22,.90,.27,0]],[[.42,.66,-.06,.052],[.58,.66,-.18,.038],[.74,.76,-.26,.022],[.80,.92,-.24,0]],[[.52,.88,-.07,.052],[.74,.95,-.04,.040],[.89,1.12,.0,.024],[.92,1.32,.04,0]],[[.49,1.12,-.05,.044],[.65,1.24,-.02,.030],[.69,1.44,.02,0]]];
  [1,-1].forEach((d,q)=>[B,...T].forEach((P,i)=>{const R=P.map(p=>[d*p[0]*s,(.44+(p[1]-.44)*s),p[2],p[3]]);Q.push(hornOf(R,st,{n:5,ridge:.10,seed:i+q*7}));tips.push(R[R.length-1].slice(0,3));}));return {Q,tips};}
/* a mushroom of light, grows +y */
export const mush=(h,r,{seed=1,lean=.1}={})=>{const x=lean*h,cap=[[-.20,1.0],[.10,1.06],[.55,.72],[.80,.30],[.86,.01]];return group(M(pipe([[0,0,0,r*.30],[x*.4,h*.5,0,r*.22],[x,h,0,r*.26]],{n:5,seed}),S.bone,{jit:.10,grad:.4}),place(group(paintBy(loft(cap.map(([y,q])=>({y:y*r,rx:q*r,rz:q*r})),{n:8,cap:false,seed,jag:.03}),(X,y)=>new THREE.Color(blend('#0fa06c','#c8ffdc',Math.pow(sat((y/r+.2)/1.0),1.3))),{kind:'glow',jit:.14,grad:0}),M(loft([{y:-.20*r,rx:r,rz:r},{y:.02*r,rx:r*.25,rz:r*.25}],{n:8,cap:false}),'#0f7a5a',{kind:'glow',jit:.2}),...[[.5,.6],[2.3,.5],[4.1,.62]].map(([a,q])=>M(gem(r*.13,.5),'#ffffff',{kind:'glow',at:[Math.sin(a)*r*q,.62*r,Math.cos(a)*r*q]}))),[x,h,0],[0,0,-lean*.8]));};
/* a crescent moon in the xy plane, open to +x */
export const crescent=(R,w,d=.03,col='#f2fff2',col2='#6df0ae')=>{const n=9,o=[],i2=[];for(let i=0;i<=n;i++){const a=PI*.5+.55*0+(i/n)*PI*1.24-PI*.12;o.push([Math.cos(a)*R,Math.sin(a)*R]);const t=1-Math.pow(Math.abs(2*i/n-1),2.2);i2.push([Math.cos(a)*(R-w*t),Math.sin(a)*(R-w*t)]);}const v=[];for(let i=0;i<n;i++){const m=k=>[(o[k][0]+i2[k][0])/2,(o[k][1]+i2[k][1])/2,d];const A=[...o[i],0],B=[...o[i+1],0],C=[...i2[i+1],0],D=[...i2[i],0],E=m(i),F=m(i+1);v.push(...A,...F,...B,...A,...E,...F,...E,...C,...F,...E,...D,...C);}return paintBy(geo(v),(x,y)=>new THREE.Color(Math.hypot(x,y)>R-w*.45?col:col2),{kind:'glow',jit:.10,grad:0});};
/* the owl: body of leaves, a face of two pale discs. Looks along +z, stands on y 0, about .7 high. Returns [body, head] */
const owl=()=>{const f=ramp([[0,'#123c30'],[.55,'#2a8a60'],[1,'#8df0b4']]),A=[M(loft([{y:0,rx:.09,rz:.08},{y:.10,rx:.165,rz:.15},{y:.26,rx:.175,rz:.155},{y:.40,rx:.125,rz:.12}],{n:8}),S.leaf2,{jit:.2})],L=(l,w,at,rot,k)=>{const m=leaf(l,w,{seed:k,bend:-.04,c:f});m.rotation.order='YXZ';m.position.set(...at);m.rotation.set(...rot);return m;};
  [[.36,.13,5],[.27,.165,6],[.18,.16,5]].forEach(([y,r,n],j)=>{for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.42;A.push(L(.17,.052,[Math.sin(a)*r,y,Math.cos(a)*(r-.01)+.012],[-.10,a,0],i+j*7));}});
  [1,-1].forEach(d=>[0,1,2].forEach(i=>A.push(L(.44-.05*i,.075,[d*(.155+.012*i),.37,.03-.06*i],[-.10,d*(1.2+.35*i),-d*.10],i+4))));[-.05,.05].forEach((x,i)=>A.push(L(.34,.06,[x,.14,-.12],[.30,PI,x],i)));
  [1,-1].forEach(d=>[-.03,0,.03].forEach(x=>A.push(M(pipe([[d*.075+x*.5,.03,.08,.018],[d*.075+x,.0,.15,.014],[d*.075+x*1.2,-.05,.17,0]],{n:4}),S.bone))));
  const H=[M(loft([{y:-.02,rx:.12,rz:.115},{y:.07,rx:.180,rz:.150},{y:.18,rx:.185,rz:.150},{y:.27,rx:.12,rz:.11},{y:.30,rx:.02,rz:.02}],{n:9}),S.leaf2,{jit:.2})];
  [1,-1].forEach(d=>{H.push(place(group(paintBy(THREE_disc(.108,.045),(x,y)=>new THREE.Color(blend('#f4eccf','#8fb58a',Math.hypot(x,y)/.108-.25)),{jit:.10,grad:0}),M(gem(.056,1),'#2fe08c',{kind:'glow',jit:.05,at:[0,0,.050],scale:[1,1,.5]}),M(gem(.041,1),'#eafff0',{kind:'glow',jit:0,at:[0,0,.062],scale:[1,1,.5]}),M(gem(.018,1),'#06140e',{kind:'glow',jit:0,at:[0,0,.080],scale:[1,1.4,.4]}),halo(.17,S.glow,.45,[0,0,.06],{n:8})),[d*.092,.135,.118],[0,d*.34,0]),
    L(.26,.050,[d*.085,.25,.04],[PI-.10,0,d*.42],d+3),L(.17,.036,[d*.12,.23,.02],[PI-.10,0,d*.85],d+5));});
  H.push(M(pipe([[0,.150,.150,.026],[0,.095,.205,.022],[0,.030,.190,0]],{n:4}),S.bone2),L(.13,.04,[0,.27,.13],[-.30,0,0],9));return [A,H];};
const THREE_disc=(R,h)=>cut(Array.from({length:10},(_,i)=>{const a=i/10*2*PI;return [Math.cos(a)*R*(i%2?1:.93),Math.sin(a)*R*(i%2?1:.93)];}),h);
export function helm(o){const X=kit(o),H='head',Q=[];
  const hc=ramp([[0,'#0f2c20'],[.6,'#1a5a3c'],[1,'#3fae6c']]);
  /* a dark hood with leaves laid over it like feathers */
  const hoodA={a0:PI-2.28,a1:PI+2.28,n:12};
  Q.push(M(arc([{y:.80,rx:.02,rz:.02,z:-.16},{y:.70,rx:.17,rz:.19,z:-.08},{y:.50,rx:.31,rz:.34,z:-.03},{y:.20,rx:.345,rz:.36,z:-.02},{y:-.10,rx:.32,rz:.33,z:-.02}],hoodA),S.dark,{jit:.14}),
    M(arc([{y:.82,rx:.02,rz:.02,z:-.16},{y:.715,rx:.185,rz:.215,z:-.06},{y:.60,rx:.275,rz:.32,z:-.01},{y:.50,rx:.325,rz:.375,z:.0}],{n:12,jag:.05,torn:.08,seed:4}),S.leaf2,{jit:.30}));
  [[.68,.08,8,.36,.95],[.66,.14,9,.36,.60],[.52,.27,10,.40,.34],[.36,.33,11,.44,.18],[.16,.35,11,.40,.10]].forEach(([y,r,n,l,t],j)=>{for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*2*PI;if(Math.cos(a)>.62)continue;const m=leaf(Math.cos(a)>.4?l*.62:l,.085,{seed:i+j*9,bend:-.05,c:hc});m.position.set(Math.sin(a)*r,y,Math.cos(a)*r-.04);m.rotation.order='YXZ';m.rotation.set(-t,a,0);Q.push(m);}});
  const gr=(f,U,W)=>geo(grid(W.map(v=>U.map(u=>f(u,v,0))))),U=[-1.2,-.85,-.5,-.18,0,.18,.5,.85,1.2];
  const fm=(u,v,e=0)=>{const w=Math.sin(Math.min(1,.40+v*.80)*PI*.5),n=Math.exp(-u*u*26);return [Math.sin(u)*(.250*w+e),-.10+.60*v,Math.cos(u)*(.235+.035*w+e)+.040*n*(v<.60&&v>.2?1:.35)+.014];},
    onF=(x,y,e)=>fm(Math.asin(Math.max(-1,Math.min(1,x/.25))),(y+.10)/.60,e),
    slit=(at,c,k,e,h=1)=>[1,-1].forEach(d=>{const P=[[.036,-.010],[.074,.008*h],[.130,.026],[.086,-.010*h]].map(([x,y])=>at(d*x*k,.232+y*k,e));Q.push(M(geo((d>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]).flatMap(i=>P[i])),c,{kind:'glow',jit:0,grad:0}));});
  /* nothing under the hood but dark and two quiet eyes */Q.push(M(gr((u,v)=>{const p=fm(u,v);return [p[0]*.98,p[1],p[2]-.030];},U,[0,.3,.6,1]),'#060c0a',{jit:.03,grad:0}));slit((x,y,e)=>{const p=onF(x,y,e);return [p[0],p[1],p[2]-.012];},S.glow2,.92,.0);
  [[.80,.46,.50],[1.02,.44,.62],[1.28,.42,.60]].forEach(([a,y,l],k)=>[1,-1].forEach(d=>{const m=leaf(l,.080,{seed:k+d,bend:-.04,c:hc});m.rotation.order='YXZ';m.position.set(d*Math.sin(a)*.355,y,Math.cos(a)*.375);m.rotation.set(-.04,d*a,0);Q.push(m);}));
  /* a crown of root round the brow, the antlers grow out of it */
  Q.push(...[0,1].map(q=>root(Array.from({length:9},(_,k)=>{const a=PI+k/8*2*PI;return [Math.sin(a)*.322,.475+.028*Math.sin(k*2.1+q*3)-.02*q,Math.cos(a)*.345-.012,.030];}),q?S.bark:S.bark3,{seed:q+4})),place(lit(gem(.036,1.5),S.lo,S.glow2),[0,.475,.352]));
  const A=antlers(undefined,{s:.93});Q.push(...A.Q);
  /* the moon between them */
  {const g=new THREE.IcosahedronGeometry(.262,5),cr=[[.3,.4,.86,.42],[-.5,-.2,.84,.34],[.45,-.5,.74,.28],[-.25,.65,.72,.26],[.0,-.1,1,.18],[-.8,.3,-.5,.4],[.6,.1,-.8,.4]],m=live([paintBy(g,(x,y,z)=>{const n=[x/.262,y/.262,z/.262];let k=0;cr.forEach(([a,b,c,r])=>{const l=Math.hypot(a,b,c),e=Math.hypot(n[0]-a/l,n[1]-b/l,n[2]-c/l);if(e<r)k=Math.max(k,e>r*.80?.45:1);});return new THREE.Color(blend(blend('#f6fff0','#bdf0cf',.35-n[1]*.5+n[0]*.4),'#79cda2',k*.80));},{kind:'glow',jit:.07,grad:0}),halo(.62,'#7dffb8',.62,[0,0,-.02],{n:16})],[0,1.045,-.05]);m.o.userData.rigid=true;X.put(H,m.o);X.ticks.push(t=>{m.i.position.y=.018*Math.sin(t*.9);m.i.rotation.z=.10*Math.sin(t*.35);});}
  /* moss where they grow, vines hanging between the tines, a small light in every tip */
  [1,-1].forEach(d=>{Q.push(M(gem(.095,.8),S.moss,{at:[d*.17,.47,.03],jit:.25}),M(gem(.060,.8),S.moss2,{at:[d*.27,.54,.02],jit:.25}));
    [[.44,.67,.18],[.80,.93,.30]].forEach(([x,y,l],i)=>X.put(H,swing([d*x,y,-.03],{x:.10,z:.16,s:1.1,p:i+d},M(pipe([[d*x,y,-.03,.008],[d*x+.012,y-l*.6,-.03,.006],[d*x,y-l,-.03,.003]],{n:3}),S.moss,{jit:.2}),...[.35,.65,.95].map((v,k)=>place(leaf(.075,.026,{seed:k,c:()=>new THREE.Color(k===2?S.tip:S.moss2)}),[d*x,y-l*v+.03,-.03],[0,0,(k%2?-1:1)*.5])))));});
  const L=A.tips.map((p,i)=>group(M(gem(.026,1.25),S.glow2,{kind:'glow',jit:0,at:p}),halo(.115,S.glow,.62,[p[0],p[1],p[2]+.02],{n:5}))),lv=live(L,[0,0,0]);X.put(H,lv.o);
  X.fx(H,fx('mote',{color:'#e6fff0',color2:'#3fe68c',n:14,at:[0,1.0,0],r:.95,size:[2.0,1.0,1],speed:.45,scale:.8,seed:3}));
  X.put(H,group(Q));return X.out(['hair','face']);}
/* bark: a plate with splits; the rows go through arc() */
const bark=(rows,A,c=S.bark)=>M(arc(rows,{...A,jag:.030}),c,{jit:.22,grad:.35});
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  put(T,M(arc(grow(.006),{n:10,jag:.02,seed:4}),S.dark,{jit:.12}));arms(X,{sleeve:S.cloth,under:S.cloth});
  /* light deep in the chest, and roots that close round it like ribs */
  put(T,place(group(lit(new THREE.IcosahedronGeometry(.150,0),S.lo,S.glow2),halo(.56,S.glow,.85,[0,0,.08],{n:12})),[0,.575,.300]));
  [1,-1].forEach(d=>{[[.80,.73],[.68,.60],[.56,.47],[.44,.34],[.33,.22]].forEach(([y,y2],i)=>put(T,hornOf([[...at(d*1.6,y+.05,.03),.034],[...at(d*1.1,y+.04,.090),.050],[...at(d*.70,y,.140),.044],[...at(d*.44,y2,.160),.030],[...at(d*.30,y2-.05,.140),0]],[[0,S.bark],[.30,S.bone2],[.7,S.bone],[1,'#eafff0']],{n:5,seed:i+2+d})));
    put(T,M(arc([{y:.76,rx:.44,rz:.36},{y:.50,rx:.46,rz:.375},{y:.22,rx:.38,rz:.32}],{a0:d>0?.35:-1.0,a1:d>0?1.0:-.35,n:3}),'#0f5c42',{kind:'glow',jit:.25}));
    put(T,M(strip(at,[[d*.90,.80,.3],[d*.78,.62],[d*.86,.46],[d*.70,.28,.2]],.020,.095),S.glow,{kind:'glow',jit:.05}));});
  put(T,bark([{y:.36,rx:.41,rz:.345},{y:.20,rx:.385,rz:.315},{y:.08,rx:.385,rz:.310}],{n:11},S.bark2),bark([{y:.82,rx:.40,rz:.33},{y:.56,rx:.50,rz:.39},{y:.30,rx:.43,rz:.355}],{a0:PI-1.35,a1:PI+1.35,n:6}));
  /* a mantle of long leaves in three rows, high at the neck */
  [[1.02,.23,.27,11,.34,.55,.080],[.95,.36,.32,12,.44,.75,.098],[.87,.47,.37,13,.52,.50,.108]].slice().reverse().forEach(([y,rx,rz,n,l,t,w],j)=>{for(let i=0;i<n;i++){const a=(i+.5*(j%2))/n*2*PI,cs=Math.cos(a);if(cs>.72)continue;const m=leaf(l*(1-.18*Math.max(0,cs)),w,{seed:i+j*20,bend:-.10});m.position.set(Math.sin(a)*rx,y-.04*Math.abs(Math.sin(a)),cs*rz);m.rotation.order='YXZ';m.rotation.set(-t*(.6+.5*Math.abs(Math.sin(a))),a,(i%2-.5)*.12);put(T,m);}});
  /* standing collar: leaves that point up behind the head */
  for(let i=1;i<8;i++){const a=PI+(i-4)*.36,m=leaf(.52-.05*Math.abs(i-4),.085,{seed:i,bend:.08});m.rotation.order='YXZ';m.position.set(Math.sin(a)*.27,.92,Math.cos(a)*.27);m.rotation.set(PI-.42,a+PI,0);put(T,m);}
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2,B=[];
    /* shoulder: a stump of bark, moss on top, branches that break out, leaves under it */
    B.push(bark([{y:.25,rx:.06,x:-d*.08},{y:.20,rx:.20,x:-d*.04},{y:.06,rx:.31},{y:-.10,rx:.335,dip:.05},{y:-.105,rx:.27,dip:.05}],{a0:O-2.1,a1:O+2.1,n:8},S.bark),M(arc([{y:.285,rx:.04,x:-d*.06},{y:.245,rx:.19,x:-d*.03},{y:.13,rx:.285},{y:.095,rx:.29}],{a0:O-1.9,a1:O+1.9,n:9,jag:.05,torn:.10,seed:i+4}),S.moss,{jit:.28}));
    [[-1.2,.44],[-.8,.52],[-.4,.60],[0,.64],[.4,.60],[.8,.52],[1.2,.44]].forEach(([u,l],k)=>{const m=leaf(l,.105,{seed:k+i*7,bend:-.12}),a=O+u;m.rotation.order='YXZ';m.position.set(Math.sin(a)*.29,-.04,Math.cos(a)*.29);m.rotation.set(-.30,a,0);B.push(m);});
    if(d<0)[[[.10,.16,.05,.050],[.30,.36,.06,.036],[.36,.56,.0,.020],[.30,.72,-.02,0]],[[.24,.28,.06,.034],[.44,.34,.10,.022],[.56,.48,.10,0]],[[.12,.14,-.10,.044],[.30,.24,-.20,.030],[.42,.42,-.22,0]]].forEach((P,k)=>B.push(hornOf(P.map(p=>[d*p[0],...p.slice(1)]),[[0,S.bark],[.5,S.bark3],[.8,S.bone],[1,'#8dffc0']],{n:5,seed:k})));
    B.push(M(strip((u,v,e)=>{const r=.31+.035*v+e;return [Math.sin(O+u)*r,.05-.14*v,Math.cos(O+u)*r];},[[-.7,.2,.3],[-.35,.7],[0,.25],[.35,.8],[.7,.3,.3]],.022,.020),S.glow,{kind:'glow'}),M(gem(.034,1),S.glow,{kind:'glow',at:[d*.20,.27,.10]}),M(gem(.024,1),S.glow,{kind:'glow',at:[d*.12,.285,-.02]}));
    if(d<0)[[.20,.24,.14,.17,.105,.5],[.05,.27,.13,.22,.080,-.2],[.30,.13,.12,.13,.075,.9],[.24,.20,-.10,.20,.085,.6],[.10,.28,-.02,.30,.070,.1]].forEach(([x,y,z,h,r,b],k)=>B.push(place(mush(h,r,{seed:k+2}),[d*x,y,z],[.12,0,-d*b])));
    put(j,place(group(B),[d*.02,.02,0],[0,0,-d*.06],1.22));
    /* the owl watches from his left shoulder: it looks one way, waits, and looks the other */
    if(d>0){const [A,K]=owl(),b=group(A),h=live(K,[0,.40,.01]),g=group(b,h.o);h.o.userData.rigid=true;place(g,[.215,.255,.03],[.06,.10,-.30],1.02);put(j,g);X.ticks.push(t=>{const u=Math.sin(t*.55),k=Math.sign(u)*Math.pow(Math.abs(u),.35);h.i.rotation.set(.05*Math.sin(t*1.1),-.15+.75*k,.16*Math.sin(t*.55+.6));});}
    /* forearm: bark split over light, roots round it, thorns to the back */
    const f='fore'+s;put(f,M(arc([{y:.04,rx:.165},{y:-.44,rx:.132}],{n:8}),S.dark),bark([{y:.08,rx:.185},{y:-.06,rx:.225},{y:-.26,rx:.195},{y:-.42,rx:.160}],{a0:O-1.25,a1:O+1.25,n:6},S.bark),M(strip((u,v,e)=>{const r=lerp(.232,.170,v)+e;return [Math.sin(O+u)*r,-.03-.38*v,Math.cos(O+u)*r];},[[-.3,.0,.4],[.2,.25],[-.15,.5],[.18,.72],[0,1,.2]],.026,.016),S.glow,{kind:'glow'}),root(Array.from({length:7},(_,k)=>{const u=k/6,a=u*2*PI*1.4+i;return [Math.sin(a)*(.215-.05*u),.05-.46*u,Math.cos(a)*(.215-.05*u),.022*(1-.4*u)];}),S.bark3),...[-.02,-.17,-.30].map((y,k)=>M(pipe([[d*.20,y,-.06,.026],[d*.30,y+.06,-.13,.016],[d*.35,y+.16,-.17,0]],{n:4}),k%2?S.bark3:S.bone2)));});
  /* a cloak of leaves that dissolves into light */
  const K=cape({len:1.70,w0:.44,w1:.92,torn:.30,seed:31,ny:8,nx:10,sweep:.10}),cc=ramp([[0,'#0e2a20'],[.42,'#16523c'],[.75,'#26946a'],[1,'#8df0b8']]),lv=[];
  [.10,.22,.34,.46,.58,.70,.82].forEach((v,j)=>{for(let i=0;i<7;i++){const U=-.90+i*.30+(j%2)*.15,w=.115,h=.135,p=[[U,v-.02],[U+w,v+h*.45],[U,v+h*1.25],[U-w,v+h*.45]].map(([a,b])=>K.at(Math.max(-1,Math.min(1,a)),Math.min(.99,b),.030));lv.push([p,v+.05*(i%2)]);}});
  put('back',swing([0,.20,-.08],{x:.085,z:.03,y:.04,s:1.0,p:0},paintBy(K.g,(x,y)=>cc(sat((.25-y)/1.7)),{jit:.14,grad:0}),...lv.map(([p,v],i)=>M(geo([...p[0],...p[1],...p[2],...p[0],...p[2],...p[3]]),'#'+cc(sat(v+.12)).getHexString(),{jit:.20,grad:0,seed:i}))));
  /* belt of root, leaves and moss for a skirt, a skull-white clasp */
  put('belt',root(Array.from({length:9},(_,k)=>{const a=PI+k/8*2*PI;return [Math.sin(a)*.415,.0+.02*Math.sin(k*2),Math.cos(a)*.335,.044];}),S.bark3),root(Array.from({length:9},(_,k)=>{const a=k/8*2*PI;return [Math.sin(a)*.42,-.045+.03*Math.cos(k*2.2),Math.cos(a)*.34,.030];}),S.bark));
  const dk=ramp([[0,'#0f2a20'],[.45,'#19513a'],[.8,'#2a9a66'],[1,'#8df0b0']]);skirts(X,[[1.35,.95,.86],[-1.35,.95,.92],[2.3,1.0,1.02],[-2.3,1.0,.98],[PI,.9,1.05]],0,{paint:(x,y)=>dk(sat(.02-y/1.08)),torn:.32});
  [[1.0,.70],[-1.0,.72],[1.75,.78],[-1.75,.82],[2.2,.86],[-2.2,.84],[2.7,.9],[-2.7,.88]].forEach(([a,l],k)=>{const m=leaf(l,.120,{seed:k+3,bend:-.05,c:dk});m.rotation.order='YXZ';m.position.set(Math.sin(a)*.42,-.03,Math.cos(a)*.345);m.rotation.set(-.20,a,0);put('belt',m);});
  /* two slabs of bark on the hips, a narrow cloth with three signs of light */
  [.62,-.62].forEach(a=>[[-.03,.24,0],[-.23,.24,.05]].forEach(([y,h,e],q)=>put('belt',bark([{y,rx:.40+e,rz:.33+e},{y:y-h*.6,rx:.455+e,rz:.375+e},{y:y-h,rx:.46+e,rz:.38+e,dip:.05}],{a0:a-.36+.05*q,a1:a+.36-.05*q,n:3},q?S.bark2:S.bark))));
  {const f=(u,v)=>[u*(.115+.03*v),-.02-.86*v,.385+.10*v-.03*u*u],g=[0,.25,.5,.75].map(v=>[-1,-.4,.4,1].map(u=>f(u,v)));g.push([[-1,.97],[-.4,.86],[.4,1.0],[1,.84]].map(([u,v])=>f(u,v)));put('belt',swing([0,0,.34],{x:.05,z:.03,s:1,p:1},paintBy(geo(grid(g)),(x,y)=>dk(sat(-y/1.05)),{jit:.12,grad:0}),...[.24,.42,.60].map((v,i)=>M(cut([[0,.045],[.030,0],[0,-.045],[-.030,0]].reverse().map(p=>p.map(q=>q*(1.2-i*.15))),.010),S.glow,{kind:'glow',at:[0,-.02-.86*v,.395+.10*v],rot:[.1,0,0]}))));}
  put('belt',place(group(M(cut([[0,.085],[.075,.04],[.06,-.045],[0,-.10],[-.06,-.045],[-.075,.04]].reverse(),.055),S.bone,{jit:.1}),lit(gem(.038,1.3),S.lo,S.glow2,{at:[0,0,.050]})),[0,.0,.385]));
  X.fx('back',fx('mote',{color:'#e6fff0',color2:'#3fe68c',n:12,at:[0,-.4,.2],r:1.0,size:[2.1,1.5,1.6],speed:.45,scale:.8,seed:6}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase'],{glove:'#2a2019'});}
export function legs(o){const X=kit(o);hose(X,S.cloth,S.dark);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,a=legAt(TH,d),b=legAt(SH,d);
    /* roots wind down the thigh over plates of bark */
    [[-.04,.20],[-.21,.19],[-.37,.17]].forEach(([y,h],k)=>X.put(L,bark([{y,rx:.245,rz:.250},{y:y-h*.5,rx:.268-.012*k,rz:.272-.012*k},{y:y-h,rx:.245-.012*k,rz:.250-.012*k,dip:.03}],{a0:d*.75-1.15,a1:d*.75+1.15,n:6},k%2?S.bark2:S.bark)));
    X.put(L,root(Array.from({length:8},(_,k)=>{const u=k/7;return [...a(-.6+u*5.4,.02-.56*u,.075),.028];}),S.bark3,{seed:i+4}),M(strip((u,v,e)=>a(u,v,e),[[.35,-.10,.3],[.62,-.22],[.40,-.34],[.60,-.46,.2]],.022,.098),S.glow,{kind:'glow'}));
    /* knee: the moon caught in a knot of wood, two tines over it */
    X.put(N,onKnee(d,group(M(cut([[0,.17],[.13,.08],[.15,-.05],[.06,-.17],[-.06,-.17],[-.15,-.05],[-.13,.08]].reverse(),.075),S.bark3,{jit:.18}),place(crescent(.098,.075,.022),[.012,-.012,.078],[0,0,-.5]),M(gem(.024,1),'#ffffff',{kind:'glow',at:[.030,.018,.088]}),halo(.20,S.glow,.55,[0,0,.08],{n:9}),...[1,-1].map(q=>hornOf([[q*.07,.11,.02,.036],[q*.15,.20,.07,.028],[q*.15,.34,.09,0]],[[0,S.bark3],[.4,S.bone],[1,'#8dffc0']],{n:5}))),{off:.070}),bark([{y:-.10,rx:.215,rz:.225},{y:-.24,rx:.205,rz:.215}],{a0:-1.5,a1:1.5,n:6},S.bark2));
    /* mushrooms of light up the outside of the thigh */
    [[1.15,-.10,.15,.074,.9],[1.45,-.24,.13,.060,1.1],[.95,-.33,.11,.052,1.0],[1.75,-.40,.12,.058,1.1]].forEach(([q,y,h,r,l],k)=>{const g=group(place(mush(h,r,{seed:k,lean:-.3}),null,[l,0,0]));g.position.set(...a(q,y,.045));g.rotation.y=d*q;X.put(L,g);});});
  X.fx('hips',fx('mote',{color:'#e6fff0',color2:'#3fe68c',n:4,at:[0,-.55,.1],r:.45,size:[.9,.5,.6],speed:.5,scale:.65,seed:9}));
  return X.out(['thigh','shin','pelvis']);}
/* cloven hooves, black as wet stone, light in the cracks; roots and moss above */
export function boots(o){const X=kit(o);X.both((s,d,i)=>{const N='shin'+s,F='foot'+s,hoof=q=>M(loft([[-.172,[[.012,-.15],[.165,-.13],[.190,.06],[.130,.27],[.040,.33],[.014,.20]]],[-.120,[[.012,-.15],[.160,-.13],[.182,.05],[.122,.245],[.038,.300],[.014,.19]]],[.03,[[.010,-.13],[.130,-.115],[.145,.02],[.090,.135],[.030,.160],[.012,.12]]],[.09,[[.008,-.11],[.105,-.095],[.115,.0],[.070,.085],[.022,.10],[.010,.08]]]].map(([y,p])=>({y,pts:(q>0?p.slice().reverse():p).map(([x,z])=>[q*x,z])})),{}),'#1b1a1e',{...G,jit:.16,grad:.3});
    X.put(F,hoof(1),hoof(-1),M(arc([{y:.16,rx:.135,rz:.140,z:-.02},{y:.08,rx:.165,rz:.165,z:-.01},{y:-.01,rx:.178,rz:.180,z:.0}],{n:10,jag:.05,torn:.12,seed:i+3}),S.bark2,{jit:.25}),
      ...[1,-1].map(q=>M(pipe([[q*.10,-.16,.262,.004],[q*.085,-.09,.225,.010],[q*.100,-.03,.175,.007],[q*.085,.02,.135,.002]],{n:3}),S.glow,{kind:'glow',jit:0})),...[1,-1].map(q=>M(gem(.030,1.4),'#1b1a1e',{...G,at:[q*.07,.0,-.175],rot:[.5,0,0]})),under(S.glow,.55,.48),
      ...[[.215,-.165,.12,.17,.080],[.235,-.165,-.04,.26,.066],[.17,-.165,-.19,.15,.060],[-.13,-.165,-.20,.20,.055]].map(([x,y,z,h,r],k)=>place(mush(h,r,{seed:k,lean:.25*(k%2?1:-1)}),[d*x,y,z],[0,k*2,-d*.18*(x>0?1:-1)])));
    X.put(N,shaft([[-.62,.125,.135],[-.44,.150,.158],[-.22,.196,.200]],S.dark),bark([{y:-.20,rx:.225,rz:.232,dip:-.07},{y:-.34,rx:.222,rz:.230},{y:-.58,rx:.172,rz:.182}],{n:9},S.bark),...[0,2.1,4.2].map((q,k)=>root(Array.from({length:6},(_,m)=>{const u=m/5,A=q+u*2.6,r=lerp(.150,.245,u);return [Math.sin(A)*r,-.60+.44*u,Math.cos(A)*r,.030*(1-.6*u)];}),k%2?S.bark3:S.bark,{seed:k})),M(arc([{y:-.165,rx:.235,rz:.24},{y:-.205,rx:.262,rz:.268},{y:-.265,rx:.24,rz:.246}],{n:10,jag:.05,torn:.12,seed:i+2}),S.moss,{jit:.28}),...[.2,.75,1.3,1.85,2.4].map((q,k)=>{const m=leaf(.42-.12*Math.abs(k-2)/2,.066,{seed:k});m.rotation.order='YXZ';m.position.set(d*Math.sin(q)*.235,-.20,Math.cos(q)*.235);m.rotation.set(PI-.55,d*q+PI,0);return m;}));});
  X.fx('root',fx('mote',{color:'#e6fff0',color2:'#3fe68c',n:9,at:[0,.14,.05],r:.80,size:[1.6,.16,1.3],speed:.5,scale:.75,seed:8}));
  return X.out(['foot']);}
/* The scythe of silence: a living branch that holds a crescent of light */
export function weapon(o){const Q=[],L=[],y0=-1.36;
  Q.push(root([[.02,y0,0,.006],[-.03,-1.0,.0,.030],[.03,-.55,.0,.036],[-.01,0,0,.038],[.02,.50,0,.038],[-.04,.98,0,.042],[.02,1.30,0,.050]],S.bark3,{seed:5}),...grip(-.16,.16,.058,{wrap:S.cloth,trim:S.bone2},{turns:5}),
    root(Array.from({length:8},(_,k)=>{const u=k/7,a=u*2*PI*2.6;return [Math.sin(a)*.050-.01,lerp(.30,1.18,u),Math.cos(a)*.050,.013];}),S.bark));
  /* the head: branches that curl round, moss, tines */
  const T=(P,st=[[0,S.bark],[.4,S.bark3],[.75,S.bone],[1,'#8dffc0']])=>hornOf(P,st,{n:5});
  Q.push(T([[.0,1.22,0,.050],[-.13,1.40,0,.036],[-.15,1.58,0,.020],[-.07,1.72,0,0]]),T([[-.11,1.36,0,.028],[-.25,1.45,0,.016],[-.30,1.58,0,0]]),T([[.02,1.24,0,.048],[.14,1.44,.0,.038],[.27,1.57,.0,.026],[.40,1.62,0,0]]),M(gem(.066,.8),S.moss2,{at:[.02,1.28,.01],jit:.25}));
  /* the blade: a crescent, bright along the inner edge */
  const N=12,arcP=(u,k)=>{const a=lerp(2.05,-.55,u),R=lerp(.92,.735+.0*u,k)*(1-.02*u),w=Math.sin(Math.PI*Math.min(1,.16+u*.84)),cx=.34,cy=.76;const r=lerp(.90,.90-.165*w,k);return [cx-.10+Math.cos(a)*r*.60,cy+Math.sin(a)*r];},out=[],mid=[],inn=[];
  for(const z of [1,-1])for(let i=0;i<N;i++){const p=(k,q,h)=>[...arcP(q/N,k),h*z],f=(D,k0,h0,k1,h1)=>{const a=p(k0,i,h0),b=p(k1,i,h1),c=p(k1,i+1,h1),e=p(k0,i+1,h0);z>0?D.push(...a,...b,...c,...a,...c,...e):D.push(...a,...c,...b,...a,...e,...c);};f(out,0,.008,.20,.026);f(mid,.20,.026,.52,.026);f(inn,.52,.026,1,.0);}
  Q.push(paintBy(geo(out),x=>new THREE.Color(S.bark2),{jit:.2,grad:0}),M(geo(mid),'#1f9a62',{kind:'glow',jit:.14,grad:0}),M(geo(inn),'#eafff0',{kind:'glow',jit:.05,grad:0}));
  /* a little lantern of light hangs from it */
  L.push(live([M(pipe([[0,0,0,.006],[0,-.16,0,.006]],{n:3}),S.moss),place(crescent(.070,.050,.018),[0,-.24,0],[0,0,-.6]),halo(.20,S.glow,.5,[0,-.24,.02],{n:10})],[-.37,1.60,0]).o);
  const f=fx('mote',{color:'#eafff2',color2:'#3fe68c',n:14,at:[-.60,1.30,0],r:.60,size:[1.2,.9,.4],speed:.7,scale:.85,seed:4});L.push(f.o);
  const W=[place(group(Q),null,[0,PI,0]),halo(.50,S.glow,.34,[-.60,1.42,-.05],{n:8})];return wield({o:W,fl:L,lock:true,hold:{at:[-.80,1.42,.46],el:[-1.1,1.2,-.6],dir:[.05,1,.0],face:[.42,0,1]},ticks:[f.tick]});}
