/* Good Enough, the Blade: a katana of porcelain that broke, was mended with gold and never finished. The point is only drawn: a golden line where it could have gone on.
   Its sheath hangs at his left hip. katana() and sheath() are shared with the Beyond version (e_wraith.js). */
import {THREE,geo,loft,gem,mesh,group,place,tint,float,shell,shatter,tile,bar,shine,line,grip,pipe,wield,fx} from './_forge.js';
const WHITE='#f6f4ee',CEL='#a9cfc2',INK='#1f4a5c',GOLD='#f2b53a',LIT='#ffd566',M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.10,...k});
/* the curve of the blade: u 0 at the hilt .. 1 at the point. at(u,s): s -1 = cutting edge (outside of the curve), 1 = the back */
export function curve({y=.17,len=1.66,bend=.27,w=.082}={}){const c=u=>bend*Math.pow(u,2.1),d=u=>bend*2.1*Math.pow(u,1.1)/len,W=u=>w*(1-.20*u);
  const at=(u,s)=>{const k=d(u),l=Math.hypot(k,1);return [c(u)+s*W(u)/l,y+u*len-s*W(u)*k/l];};return {at,mid:u=>at(u,0),y,len};}
/* shards along the blade from u0 to u1; ragged = it stops where the work stopped. colour(i) -> [face, rim] */
export function shards(K,{n=9,u1=1,gap=.020,d=.034,ragged=1,colour,point=0}={}){const U=[0,.09,.18,.27,.36,.45,.54,.63,.72,.81,.90,1].map(u=>u*u1),A=U.map(u=>K.at(u,-1)),B=U.map(u=>K.at(u,1));
  const tip=point?[K.at(u1+.045,.60)]:ragged?[K.at(u1-.012,-.35),K.at(u1+.035,.05),K.at(u1-.030,.45)]:[],out=[...A,...tip,...B.reverse()],seeds=[];
  for(let i=0;i<n;i++){const u=(i+.5)/n*u1;seeds.push(K.at(u+.012,i%2?.42:-.40));if(i%3===1)seeds.push(K.at(u+.030,i%2?-.62:.62));}
  return shatter(out,seeds,gap).flatMap((p,i)=>{const [c,r]=colour(i,p.c),[e,f]=tile(p,d);return [M(e,r,{seed:i,grad:.05}),M(f,c,{seed:i+20,grad:.06})];});}
/* the gold that holds them: a bright core, a little slimmer than the porcelain */
export const seam=(K,u1,w,d,c=LIT)=>shine(bar(Array.from({length:12},(_,i)=>K.mid(i/11*u1)),w,d),c);
/* small round guard, lying across the grip */
export const tsuba=(R,y,c,rim,{n=12,bite}={})=>[M(loft([{y:y-.024,rx:R*.94,rz:R*.94},{y,rx:R,rz:R},{y:y+.024,rx:R*.94,rz:R*.94}],{n}),c),M(pipe(Array.from({length:n+1},(_,i)=>{const a=i/n*6.2832,r=R*(bite?bite(i%n):1);return [Math.cos(a)*r,y,Math.sin(a)*r,.017];}),{n:4}),rim)];
/* long handle: wrap with small windows of gold */
export function tsuka(y0,y1,c,trim,{r=.050}={}){const o=grip(y0,y1,r,{wrap:c,trim},{turns:8,n:6}),n=Math.round((y1-y0)/.115);for(let i=0;i<n;i++){const y=y0+(i+.5)*(y1-y0)/n;[1,-1].forEach(z=>o.push(M(gem(.020,1.7),trim,{at:[0,y,z*r*1.04],scale:[1,1,.45]})));}
  o.push(M(loft([{y:y0-.075,rx:r*.8,rz:r*.8},{y:y0-.045,rx:r*1.22,rz:r*1.22},{y:y0+.010,rx:r*1.16,rz:r*1.16}],{n:7}),trim));return o;}
/* the sheath, through the belt at the left hip: P = [x,y,z] on the belt joint, mouth first */
export function sheath({main=INK,ring='#f3f1ea',trim=GOLD,cord='#2f7f80',P=[[.40,.10,.36],[.475,-.02,.10],[.53,-.16,-.20],[.55,-.32,-.52],[.52,-.44,-.80]],w=.060}={}){const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),seg=(a,b,n,r,c)=>M(pipe(Array.from({length:n+1},(_,i)=>[...V.getPoint(a+(b-a)*i/n).toArray(),r]),{n:6,flat:.62}),c);
  return [seg(0,1,7,w,main),seg(0,.045,1,w*1.22,trim),seg(.95,1,1,w*1.14,trim),seg(.12,.19,1,w*1.12,ring),seg(.21,.225,1,w*1.16,trim),seg(.55,.62,1,w*1.12,ring),seg(.64,.655,1,w*1.16,trim),
    /* the cord */M(pipe([[...V.getPoint(.23).toArray(),.020],[.55,-.16,.04,.018],[.56,-.30,-.02,.016],[.54,-.42,.0,.022],[.54,-.50,.0,0]],{n:4}),cord,{jit:.2})];}
export function build(o){const S=[],L=[],K=curve(),END=.86;
  S.push(...shards(K,{u1:END,colour:(i,[x,y])=>i===2||i===9?[INK,'#2f6878']:i%5===3?[CEL,'#cfe5dc']:[WHITE,'#fffdf6']}),seam(K,END-.008,.070,.020));
  /* what is missing is one golden line, and two splinters that found their place */
  const g=(P,w=.012,d=.014)=>M(bar(P,P.map((_,i)=>w*(i===P.length-1?.5:1)),d),GOLD);S.push(g([K.at(END-.02,-.93),K.at(.92,-.86),K.at(.97,-.50),K.at(1.03,.78)]),g([K.at(END-.03,.93),K.at(.94,.92),K.at(1.03,.80)]),g([K.at(.93,.90),K.at(.955,-.55)],.007,.009));
  L.push(float([0,0,0],{bob:[.2,.012,0]},...[[.905,.12,.034],[.965,.28,.024]].flatMap(([u,s,r],i)=>{const [x,y]=K.at(u,s),p=[[-r,-r],[r*.9,-r*.8],[r*.7,r],[-r*.5,r*.9]].map(q=>[x+q[0],y+q[1]*1.2]),[e,f]=tile({pts:p,c:[x,y]},.026);return [M(e,GOLD),M(f,i?CEL:WHITE)];})));
  /* gold collar, small guard with a bite out of it, mended too */
  S.push(M(loft([{y:.10,rx:.066,rz:.036},{y:.20,rx:.092,rz:.040},{y:.225,rx:.088,rz:.038}],{n:4,rot:Math.PI/4}),GOLD),...tsuba(.150,.095,WHITE,GOLD,{bite:i=>[1,.98,1.03,.86,.97,1.02,1,.99,1.03,1,.9,1.01][i]}));
  [[.3,1],[1.9,.9],[3.4,1],[5.0,.8]].forEach(([a,k])=>S.push(M(pipe([[Math.cos(a)*.150,.122,Math.sin(a)*.150,.008],[Math.cos(a+.2)*.10*k,.124,Math.sin(a+.2)*.10*k,.007],[Math.cos(a)*.06,.124,Math.sin(a)*.06,.003]],{n:3}),LIT,{kind:'glow'})));
  S.push(...tsuka(-.50,.075,INK,GOLD));
  const t=float([0,-.565,0],{},M(gem(.028,1.2),GOLD,{at:[0,-.03,0]}),mesh(loft([{y:-.30,rx:.046,rz:.046},{y:-.20,rx:.036,rz:.036},{y:-.06,rx:.018,rz:.018}],{n:5,jag:.08}),'#2f7f80',{jit:.22}));L.push(t);
  const f=fx('petal',{color:'#ffffff',color2:'#bfe0d4',n:6,at:[.05,1.2,0],size:[.3,.9,.2],scale:.50,speed:.8,seed:2}),q=fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:12,pts:[.2,.4,.6,.8,.95].map(u=>[...K.mid(u),0]),size:[.10,.22,.10],scale:.80,speed:.7,seed:4});L.push(f.o,q.o);
  const W=wield({o:S,fl:L,hold:{at:[-.72,1.55,.56],el:[-1.0,1.25,-.7],dir:[-.17,.985,.02],face:[-.10,0,1]},ticks:[f.tick,q.tick,t0=>{t.children[0].rotation.set(Math.sin(t0*1.3)*.12,0,-.16+Math.sin(t0*1.05)*.10);}]});W.add.belt=[group(sheath())];return W;}
