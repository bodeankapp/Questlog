/* Good Enough, the Blade: a great sword of black steel that broke in four. A dragon of fire has wound itself round the pieces and holds them together. Its sheath hangs at his left hip. sheath(), tsuka(), curve() and shards() are shared with e_wraith.js. */
import {THREE,geo,loft,gem,mesh,group,float,tile,bar,shine,line,grip,pipe,wield,fx} from './_forge.js';
import {reach} from '../parts/weapon.js';import {HOLD} from '../body.js';
/* a throwing knife, point down; also in the straps of the set (sets/wraith.js) */
const kunai=()=>group(mesh(loft([{y:-.19,rx:.002,rz:.002},{y:-.055,rx:.040,rz:.016},{y:-.02,rx:.014,rz:.012}],{n:4}),'#c9d6dc',{kind:'metal'}),mesh(loft([{y:-.03,rx:.015,rz:.015},{y:.09,rx:.015,rz:.015}],{n:5}),'#171b36'),mesh(new THREE.TorusGeometry(.026,.008,4,8),'#f2b53a',{kind:'metal',at:[0,.115,0]}));
const WHITE='#f6f4ee',CEL='#a9cfc2',INK='#23284a',GOLD='#f2b53a',LIT='#ffd566',M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.10,...k});
/* the curve of the blade: u 0 at the hilt .. 1 at the point. at(u,s): s -1 = cutting edge (outside of the curve), 1 = the back */
export function curve({y=.17,len=1.62,bend=.40,w=.086}={}){const c=u=>bend*Math.pow(u,2.1),d=u=>bend*2.1*Math.pow(u,1.1)/len,W=u=>w*(1-.20*u);
  const at=(u,s)=>{const k=d(u),l=Math.hypot(k,1);return [c(u)+s*W(u)/l,y+u*len-s*W(u)*k/l];};return {at,mid:u=>at(u,0),y,len};}
/* the blade in long pieces, broken across at a slant. cuts = [[u at the edge, u at the back],..]; s0..s1 = which part of the width; colour(i) -> [face, rim] */
export function shards(K,cuts,{s0=-1,s1=1,gap=.007,d=.034,colour,inset=.74}={}){const o=[];for(let i=0;i<cuts.length-1;i++){const [a,b]=cuts[i],[c,e]=cuts[i+1],n=3,P=[];for(let k=0;k<=n;k++)P.push(K.at(a+gap+(c-a-2*gap)*k/n,s0));for(let k=n;k>=0;k--)P.push(K.at(b+gap+(e-b-2*gap)*k/n,s1));
    /* the ridge runs along the middle, not to one point: a long cut face */
    const m=(s0+s1)/2,h=(s1-s0)/2*inset,F=[],v=[],w=[],u0=(a+b)/2,u1=(c+e)/2,q=(u,s,z)=>[...K.at(u,s),z],N=3;for(let k=0;k<N;k++){const t0=k/N,t1=(k+1)/N,L=(x,y,t)=>x+gap+(y-x-2*gap)*t,A=L(a,c,t0),B=L(a,c,t1),C=L(b,e,t0),D=L(b,e,t1),mA=(A*.62+C*.38),mB=(B*.62+D*.38),sm=s0+(s1-s0)*.62;for(const z of [1,-1]){v.push(...q(A,s0,.004*z),...q(B,s0,.004*z),...q(mB,sm,d*z),...q(A,s0,.004*z),...q(mB,sm,d*z),...q(mA,sm,d*z));w.push(...q(mA,sm,d*z),...q(mB,sm,d*z),...q(D,s1,d*.72*z),...q(mA,sm,d*z),...q(D,s1,d*.72*z),...q(C,s1,d*.72*z));}w.push(...q(C,s1,d*.72),...q(D,s1,d*.72),...q(D,s1,-d*.72),...q(C,s1,d*.72),...q(D,s1,-d*.72),...q(C,s1,-d*.72));}
    [[a,b,0,gap],[c,e,1,-gap]].forEach(([x,y,t,g])=>{const A=q(x+g,s0,0),M1=q((x*.62+y*.38)+g,s0+(s1-s0)*.62,d),M2=q((x*.62+y*.38)+g,s0+(s1-s0)*.62,-d),C1=q(y+g,s1,d*.72),C2=q(y+g,s1,-d*.72);v.push(...A,...M1,...M2,...M1,...C1,...C2,...M1,...C2,...M2);});
    const [f,r]=colour(i);o.push(M(geo(v),r,{seed:i,grad:.04,jit:.05}),M(geo(w),f,{seed:i+20,grad:.05,jit:.06}));}return o;}
/* gold poured into every break, a little proud of the porcelain, with a side arm here and there */
export const veins=(K,cuts,{s0=-1,s1=1,z=.036,w=.011,c=LIT}={})=>cuts.slice(1,-1).flatMap(([a,b],i)=>{const m=a*.62+b*.38,q=s0+(s1-s0)*.62,o=[mesh(line([[...K.at(a,s0*.97),.35],[...K.at(m,q),1.15],[...K.at(b,s1*.97),.8]],w,z),c,{kind:'glow',jit:.05})];if(i%2===0)o.push(mesh(line([[...K.at(m,q),.9],[...K.at(m+.055,q-.35),.7],[...K.at(m+.085,q-.10),.1]],w*.7,z),c,{kind:'glow',jit:.05}));return o;});
/* the gold that holds them: a bright core, a little slimmer than the porcelain */
export const seam=(K,u1,w,d,c=LIT)=>shine(bar(Array.from({length:12},(_,i)=>K.mid(i/11*u1)),w,d),c);
/* small round guard, lying across the grip */
export const tsuba=(R,y,c,rim,{n=12,bite}={})=>[M(loft([{y:y-.024,rx:R*.94,rz:R*.94},{y,rx:R,rz:R},{y:y+.024,rx:R*.94,rz:R*.94}],{n}),c),M(pipe(Array.from({length:n+1},(_,i)=>{const a=i/n*6.2832,r=R*(bite?bite(i%n):1);return [Math.cos(a)*r,y,Math.sin(a)*r,.017];}),{n:4}),rim)];
/* long handle: wrap with small windows of gold */
export function tsuka(y0,y1,c,trim,{r=.050}={}){const o=grip(y0,y1,r,{wrap:c,trim},{turns:8,n:6}),n=Math.round((y1-y0)/.115);for(let i=0;i<n;i++){const y=y0+(i+.5)*(y1-y0)/n;[1,-1].forEach(z=>o.push(M(gem(.020,1.7),trim,{at:[0,y,z*r*1.04],scale:[1,1,.45]})));}
  o.push(M(loft([{y:y0-.075,rx:r*.8,rz:r*.8},{y:y0-.045,rx:r*1.22,rz:r*1.22},{y:y0+.010,rx:r*1.16,rz:r*1.16}],{n:7}),trim));return o;}
/* the sheath, through the belt at the left hip: P = [x,y,z] on the belt joint, mouth first */
export function sheath({main=INK,ring='#f3f1ea',trim=GOLD,cord='#1d7f86',P=[[.40,.10,.36],[.475,-.02,.10],[.53,-.16,-.20],[.55,-.32,-.52],[.52,-.44,-.80]],w=.060}={}){const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),seg=(a,b,n,r,c)=>M(pipe(Array.from({length:n+1},(_,i)=>[...V.getPoint(a+(b-a)*i/n).toArray(),r]),{n:6,flat:.62}),c);
  return [seg(0,1,7,w,main),seg(0,.045,1,w*1.22,trim),seg(.95,1,1,w*1.14,trim),seg(.12,.19,1,w*1.12,ring),seg(.21,.225,1,w*1.16,trim),seg(.55,.62,1,w*1.12,ring),seg(.64,.655,1,w*1.16,trim),
    /* the cord */M(pipe([[...V.getPoint(.23).toArray(),.020],[.55,-.16,.04,.018],[.56,-.30,-.02,.016],[.54,-.42,.0,.022],[.54,-.50,.0,0]],{n:4}),cord,{jit:.2})];}
export const LOW={at:[-.64,1.66,.40],el:[-1.25,1.66,-.45],dir:[-.47,-.87,-.10],face:[-.12,.05,-1],rev:true};
export const guard=(W,o)=>{const p=W.pose;/* the free hand rests on the sheath at his hip, thumb by the mouth */W.grips=[...W.grips,'L'];W.pose=(J,f)=>{p(J,f);const G=[[.47,1.58,.30],[1.15,1.50,-.50],[.22,-.42,-.88]],y=J.hips.position.y-1.44,k=(f.hp+1)/2;reach(J,'L',[G[0][0]*k,G[0][1]+y,G[0][2]*(f.dp+1)/2],[G[1][0],G[1][1]+y,G[1][2]],new THREE.Vector3(...G[2]).normalize(),f);};return W;};
/* broad and long. at(u,s) as in curve() */
export const STRAIGHT={y:.21,len:1.72,w:.142};
/* where it broke: [u at the edge, u at the back] */
export const CUTS=[[0,0],[.235,.29],[.52,.455],[.755,.80],[1,1]];
/* the engraving: a dragon climbs the flat of the blade, head to the point, with flames between the bends */
export function dragon(K,{c='#ff4a24',c2='#ffc65a',z=.041,u0=.075,u1=.77,bends=4}={}){const mid=.44,A=.40,at=(u,s)=>K.at(u,s),B=t=>{const u=u0+(u1-u0)*t;return at(u,mid+A*(1-.25*t)*Math.sin(t*Math.PI*2*bends/2));},N=44,o=[],L=(P,w,k=c)=>o.push(mesh(line(P,w,z),k,{kind:'glow',jit:.05}));
  L(Array.from({length:N+1},(_,i)=>{const t=i/N;return [...B(t),.2+1.0*Math.sin(Math.min(1,t*1.15)*Math.PI*.60)];}),.0150);
  /* a row of spines along the whole back */
  for(let i=0;i<20;i++){const t=.10+i*.0405,p=B(t),q=B(t-.02),dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy),w=.016+.016*t;L([[p[0]+dy/l*.008,p[1]-dx/l*.008,1.2],[p[0]+dy/l*w*1.5-dx/l*.018,p[1]-dx/l*w*1.5-dy/l*.018,.1]],.0085,c2);}
  /* four legs with open claws */
  [[.27,1],[.45,-1],[.63,1],[.80,-1]].forEach(([t,k])=>{const p=B(t),u=(p[1]-K.at(0,mid)[1])/(K.at(1,mid)[1]-K.at(0,mid)[1]),s0=mid+A*Math.sin(t*Math.PI*bends)*(1-.25*t),e=mid+k*.10-Math.sign(s0-mid)*.30,J=[u+.030,(s0+e)/2],F=[u+.012,e];L([[...p,1.5],[...at(...J),1.2],[...at(...F),.9]],.010);[-.022,-.004,.016].forEach((q,i)=>L([[...at(...F),1],[...at(F[0]+q-.010,F[1]-Math.sign(s0-mid)*(.20-.05*(i!==1))),.1]],.0075,c2));});
  /* head: long open jaw, brow, two antler horns, a burning mane and whiskers */
  const H=u1,E=(P,w,k)=>L(P.map(([u,v,q])=>[...at(H+u,mid+v),q]),w,k);
  E([[-.030,0,1.5],[.010,.10,2.3],[.040,.20,1.9],[.066,.26,1.1],[.088,.16,.5]],.0135);E([[.004,-.10,1.8],[.036,-.30,1.2],[.062,-.42,.6],[.072,-.34,.1]],.0125);
  E([[.046,.12,1],[.054,.02,.1]],.009,'#fff3c8');E([[.066,.18,1],[.070,.04,.1]],.009,'#fff3c8');
  E([[.016,.24,1.2],[-.014,.44,1],[-.050,.50,.6],[-.078,.40,.1]],.011,c2);E([[-.022,.46,.9],[-.030,.62,.1]],.009,c2);
  [[-.10,-.34],[-.02,-.46],[.06,-.40]].forEach(([v,w],i)=>E([[-.004-.006*i,v,1.3],[-.040,(v+w)/2,1],[-.080+.012*i,w,.1]],.010,c2));E([[.072,.26,.7],[.060,.46,.6],[.034,.52,.1]],.007,c2);
  [1,-1].forEach(q=>o.push(mesh(gem(.012,1.2),'#fff8dc',{kind:'glow',at:[...at(H+.026,mid+.19),q*(z+.006)]})));
  /* old signs by the hilt */
  [[.022,.8],[.040,.55],[.058,.8]].forEach(([u,w])=>L([[...at(u,mid-w*.6),.5],[...at(u,mid+w*.6),1]],.007,c2));return o;}
/* six-petal guard of black iron in a gold rim, with cut-outs that glow */
export const guardOf=(R,c,rim,hot)=>{const n=24,r=i=>R*(1+.10*Math.cos(i/n*6*6.2832)),P=k=>Array.from({length:n},(_,i)=>[Math.cos(i/n*6.2832)*r(i)*k,Math.sin(i/n*6.2832)*r(i)*k*.82]).reverse();
  return [M(loft([{y:.092,pts:P(.95)},{y:.118,pts:P(1)},{y:.146,pts:P(.95)}]),c),M(pipe(Array.from({length:n+1},(_,i)=>[Math.cos(i/n*6.2832)*r(i%n),.119,Math.sin(i/n*6.2832)*r(i%n)*.82,.017]),{n:4}),rim),...Array.from({length:6},(_,i)=>{const a=(i+.5)/6*6.2832;return mesh(gem(.022,1),hot,{kind:'glow',at:[Math.cos(a)*R*.66,.142,Math.sin(a)*R*.55],scale:[1,.5,1]});})];};
export const INKED='#15151d',RED='#a81c28',HOT='#ff5a2c';
export const RSHEATH={main:'#17171f',ring:RED,trim:'#e2a53c',cord:RED,P:[[.40,.10,.36],[.47,.0,.10],[.54,-.11,-.20],[.61,-.22,-.52],[.67,-.32,-.84]],w:.062};
/* one piece of the blade between two breaks: dark flat, a wavy temper line, a wide bright edge; the last one runs into the point */
function piece(K,[a,b],[c,e],last,{flat='#1b1c26',edge='#eef2f8',temper='#8f97ab',d=.046}={}){const n=5,F=[],E=[],T=[],g=.016,k=(s,A,B)=>A+(B-A)*(s+1)/2,P=(i,s,z)=>{const u0=k(s,a,b)+(a?g:0),u1=k(s,c,e)-(last?.10*(1-(s+1)/2):g);return [...K.at(u0+(u1-u0)*i/n,last&&i===n?1:s),z];},w=i=>-.36+(i%2?.13:-.09),q=(L,z,A,B,C,D)=>z>0?L.push(...A,...B,...C,...A,...C,...D):L.push(...A,...C,...B,...A,...D,...C);
  for(const z of [1,-1])for(let i=0;i<n;i++){const j=i+1;q(E,z,P(i,-1,0),P(i,w(i),d*.6*z),P(j,w(j),d*.6*z),P(j,-1,0));q(T,z,P(i,w(i),d*.6*z),P(i,.02,d*z),P(j,.02,d*z),P(j,w(j),d*.6*z));q(F,z,P(i,.02,d*z),P(i,.80,d*.9*z),P(j,.80,d*.9*z),P(j,.02,d*z));q(F,z,P(i,.80,d*.9*z),P(i,1,0),P(j,1,0),P(j,.80,d*.9*z));}
  /* the breaks themselves glow */const G=[];[[0,a>0],[n,!last]].forEach(([i,on])=>{if(on)G.push(...P(i,-1,0),...P(i,.02,d),...P(i,.02,-d),...P(i,.02,d),...P(i,1,0),...P(i,.02,-d));});
  return [mesh(geo(E),edge,{kind:'metal',jit:.04,grad:0}),mesh(geo(T),temper,{kind:'metal',jit:.10,grad:0}),mesh(geo(F),flat,{kind:'metal',jit:.12,grad:.1}),...(G.length?[mesh(geo(G),LIT,{kind:'glow'})]:[])];}
/* colours of the blade, so the Forever version can be the same sword in white */
export function katana(o,{len=STRAIGHT.len,w=STRAIGHT.w,metal={},ink={},wrap=RED,guard:gd=INKED,hot=HOT,au='#e8ab3e',fire=['#c81e12','#ff5a1c','#ffc65a'],fxs=[],sheathOf=RSHEATH}={}){const S=[],L=[],K=curve({...STRAIGHT,len,w,bend:.13}),C=CUTS;
  for(let i=0;i<4;i++)S.push(...piece(K,C[i],C[i+1],i===3,metal));
  /* light in every break, and the dragon across them all */
  C.slice(1,-1).forEach(([a,b])=>[[.030,hot],[.013,'#fff6da']].forEach(([r,c],i)=>[1,-1].forEach(z=>S.push(mesh(line([[...K.at(a,-1.02),.2],[...K.at(a*.55+b*.45+.012,-.2),1.2],[...K.at(a*.35+b*.65-.012,.4),1],[...K.at(b,1.04),.3]],r,.020+.012*i),c,{kind:'glow',jit:.05})))));
  S.push(...dragon(K,{z:.056,...ink}));
  /* flames torn off the back of the blade */
  const n=13,lay=(k,z,out,c)=>{const v=[];for(let i=0;i<n;i++){const u=.06+.90*i/n,w=.92/n*(k>1?.8:1.15),l=out*(.62+.38*Math.sin(i*2.4+k))*(1-.45*Math.max(0,u-.6)),q=(U,o)=>{const [x,y]=K.at(Math.max(0,Math.min(.99,U)),.86);return [x+o,y,z];},A=q(u,0),B=q(u+w,0),D=q(u+w*.25,l*.55),E=q(u+w*.80,l*.42),T=q(u-w*.95,l);v.push(...A,...B,...E,...A,...E,...D,...D,...E,...T);}return M(geo(v),c,{kind:'glow',jit:.10,grad:0});};
  const B=float([0,0,0],{},...[1,-1].flatMap(z=>[lay(0,.004*z,.25,fire[0]),lay(1,.014*z,.165,fire[1]),lay(2,.024*z,.085,fire[2])]));L.push(B);
  /* stepped collar, a wide guard with two horns that hold the blade, crimson wrap over gold */
  S.push(M(loft([{y:.13,rx:.110,rz:.046},{y:.26,rx:.180,rz:.060},{y:.30,rx:.165,rz:.050}],{n:4,rot:Math.PI/4}),au),...guardOf(.225,gd,au,hot),...tsuka(-.54,.075,wrap,au,{r:.054}));
  [1,-1].forEach(s=>S.push(M(pipe([[s*.15,.12,0,.040],[s*.30,.16,0,.046],[s*.335,.32,0,.034],[s*.27,.48,0,0]],{n:5}),au),mesh(gem(.030,1.3),hot,{kind:'glow',at:[s*.305,.19,.040]}),mesh(gem(.030,1.3),hot,{kind:'glow',at:[s*.305,.19,-.040]})));
  const cord=(x,l)=>mesh(loft([{y:-l,rx:.040,rz:.040},{y:-l*.62,rx:.034,rz:.034},{y:-l*.45,rx:.014,rz:.014},{y:-.02,rx:.012,rz:.012}],{n:5,jag:.08}),wrap,{jit:.2,at:[x,0,0]}),t=group(group(M(gem(.030,1.2),au,{at:[0,-.02,0]}),cord(-.03,.34),cord(.035,.26)));t.position.set(0,-.60,0);t.userData.live=true;
  const f=fx('ember',{color:'#ffb060',color2:'#c81e12',n:14,pts:[.15,.35,.55,.75,.92].map(u=>[...K.mid(u),0]),size:[.24,.24,.12],scale:.85,speed:.8,seed:4});L.push(f.o);const E=fxs.map(q=>fx(...q(K)));E.forEach(e=>L.push(e.o));
  const W=wield({o:S,fl:L,hang:t,hold:LOW,ticks:[f.tick,...E.map(e=>e.tick),t=>{B.children[0].scale.x=1+.09*Math.sin(t*5.1)+.05*Math.sin(t*8.7);}]});W.add.belt=[group(sheath(sheathOf))];return guard(W,o);}
export const build=o=>katana(o);
