/* Good Enough, the Blade: a katana of porcelain that broke, was mended with gold and never finished. The point is only drawn: a golden line where it could have gone on.
   Its sheath hangs at his left hip. katana() and sheath() are shared with the Beyond version (e_wraith.js). */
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
/* low guard: blade down and behind him, thumb to the pommel; the free hand comes up in front of the chest */
/* in the whole set: drawn over the shoulder, the blade across the moon, clear of the armour */
export const HIGH={at:[-.74,2.62,.0],el:[-1.6,2.1,-.1],dir:[.82,.56,-.10],face:[0,.2,1]};
export const inSet=o=>{const E=o.eq||{};return ['helm','chest','legs','boots','trinket'].every(k=>/^s_wraith_/.test((E[k]||{}).id||''));};
export const LOW={at:[-.62,1.60,.32],el:[-1.25,1.66,-.45],dir:[-.45,-.82,-.32],face:[-.35,.35,-1],rev:true};
export const guard=(W,o)=>{const p=W.pose,all=inSet(o);/* in the whole set: a throwing knife in the free hand */if(all){W.grips=[...W.grips,'L'];const k=kunai();k.position.set(...HOLD);k.rotation.x=Math.PI/2;k.scale.setScalar(1.35);W.add.handL=[k];}W.pose=(J,f)=>{p(J,f);const k=(f.sh+.12)/1.12,y=J.hips.position.y-1.44+.86*(f.ty-1);reach(J,'L',[.36*k,1.96+y,.62*(f.dp+1)/2],[1.20*k,1.45+y,.20],new THREE.Vector3(-.80,.45,.30).normalize(),f);};return W;};
export function build(o){const S=[],L=[],K=curve(),END=.86;
  const CUT=[[0,0],[.13,.20],[.33,.26],[.44,.52],[.66,.60],[.76,.83],[.86,.90]];S.push(...shards(K,CUT,{colour:i=>[[WHITE,'#fffdf6'],[CEL,'#dcece5'],[WHITE,'#fffdf6'],[INK,'#e9f1ea'],[WHITE,'#fffdf6'],[CEL,'#f3f7f0']][i]}),seam(K,END,.040,.010),...veins(K,CUT));
  /* what is missing is one golden line, and two splinters that found their place */
  const g=(P,w=.012,d=.014)=>M(bar(P,P.map((_,i)=>w*(i===P.length-1?.5:1)),d),GOLD);S.push(g([K.at(END-.02,-.93),K.at(.92,-.86),K.at(.97,-.50),K.at(1.03,.78)]),g([K.at(END-.03,.93),K.at(.94,.92),K.at(1.03,.80)]),g([K.at(.93,.90),K.at(.955,-.55)],.007,.009));
  L.push(float([0,0,0],{bob:[.2,.012,0]},...[[.905,.12,.034],[.965,.28,.024]].flatMap(([u,s,r],i)=>{const [x,y]=K.at(u,s),p=[[-r,-r],[r*.9,-r*.8],[r*.7,r],[-r*.5,r*.9]].map(q=>[x+q[0],y+q[1]*1.2]),[e,f]=tile({pts:p,c:[x,y]},.026);return [M(e,GOLD),M(f,i?CEL:WHITE)];})));
  /* gold collar, small guard with a bite out of it, mended too */
  S.push(M(loft([{y:.10,rx:.066,rz:.036},{y:.20,rx:.092,rz:.040},{y:.225,rx:.088,rz:.038}],{n:4,rot:Math.PI/4}),GOLD),...tsuba(.150,.095,WHITE,GOLD,{bite:i=>[1,.98,1.03,.86,.97,1.02,1,.99,1.03,1,.9,1.01][i]}));
  [[.3,1],[1.9,.9],[3.4,1],[5.0,.8]].forEach(([a,k])=>S.push(M(pipe([[Math.cos(a)*.150,.122,Math.sin(a)*.150,.008],[Math.cos(a+.2)*.10*k,.124,Math.sin(a+.2)*.10*k,.007],[Math.cos(a)*.06,.124,Math.sin(a)*.06,.003]],{n:3}),LIT,{kind:'glow'})));
  S.push(...tsuka(-.50,.075,INK,GOLD));
  const t=group(group(M(gem(.028,1.2),GOLD,{at:[0,-.03,0]}),mesh(loft([{y:-.30,rx:.046,rz:.046},{y:-.20,rx:.036,rz:.036},{y:-.06,rx:.018,rz:.018}],{n:5,jag:.08}),'#1d7f86',{jit:.22})));t.position.set(0,-.565,0);t.userData.live=true;
  const f=fx('petal',{color:'#4a5488',color2:'#171b36',n:5,at:[.05,1.2,0],size:[.3,.9,.2],scale:.50,speed:.8,seed:2}),q=fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:12,pts:[.2,.4,.6,.8,.95].map(u=>[...K.mid(u),0]),size:[.10,.22,.10],scale:.80,speed:.7,seed:4});L.push(f.o,q.o);
  const W=wield({o:S,fl:L,hang:t,hold:inSet(o)?HIGH:LOW,ticks:[f.tick,q.tick]});W.add.belt=[group(sheath())];return guard(W,o);}
