/* The nine full sets: shared slot builders. A set file (sets/<boss>.js) exports {theme, helm, chest, legs, boots, weapon, trinket}; the slot its boss's mythic fills is left out.
   Every function gets o (the contract of parts/<slot>.js) and gives back {add,hide,tick}. The builders here only make the honest base (cloth, arms, plates that follow the body);
   what makes a set a set (shoulders, crests, capes, emblems) is made in its own file. Angles: 0 = front, + = the hero's left; d = side (+1 left). */
import {THREE,C,rng,geo,loft,mesh,group,place,PI,kit,arc,grow,on,hang,hem,cape,strip,hull,grid,cut,star,lit,live,swing,arms,paintBy,ramp,box,gem,sat,lerp,drop} from '../mythic/g2.js';
import {TH,SH,legAt,tubeOf,shell,onLeg,pelvis} from '../mythic/m_critic.js';
import {shatter} from '../mythic/_forge.js';
export * from '../mythic/g2.js';
export {hoodAndEyes,hornOf,flip,skull} from '../mythic/m_drake.js';
export {TH,SH,legAt,tubeOf,shell as legPlate,onLeg,pelvis,ribbon} from '../mythic/m_critic.js';
export {bar,blade,shine,line,sheet,grip,wield,dart,float,tile,shatter,shell as turned,tint as byY} from '../mythic/_forge.js';
export {spot,cord,serpents,head as snake} from '../mythic/m_hydra.js';
export {pad,flower} from '../mythic/m_behemoth.js';
export {fx} from '../fx.js';
export const G={kind:'metal'};
/* loft without lids that nobody sees */
export const ringOf=(rows,o={})=>loft(rows.map(([y,rx,rz,z=0,x=0])=>({y,rx,rz,z,x})),{n:8,cap:false,...o});
/* ---- chest: cloth, arms, cuirass, collar, belt. S = colours: under, sleeve, plate, plate2, trim, belt, buckle */
export function trunk(X,S,o={}){const M=mesh,T='torso',k=S.kind===undefined?G:S.kind,F=o.front||[{y:.80,rx:.27,rz:.25},{y:.67,rx:.45,rz:.345,k:.02},{y:.50,rx:.485,rz:.38,k:.07},{y:.34,rx:.385,rz:.325,k:.05,dip:.10},{y:.325,rx:.35,rz:.28,k:.04,dip:.10}],W=o.wide||1.42;
  X.put(T,M(arc(grow(.006),{n:9,tw:1,jag:.02,seed:4}),S.under,{jit:.12,grad:.3}));
  if(!o.bare){X.put(T,S.paint?paintBy(arc(F,{a0:-W,a1:W,n:o.n||6}),S.paint,{...k,jit:.10}):M(arc(F,{a0:-W,a1:W,n:o.n||6}),S.plate,{...k,jit:.10,grad:.3}),M(arc(F.map(q=>({...q,k:0,rz:q.rz-.02})),{a0:PI-W,a1:PI+W,n:4}),S.plate2,{...k,grad:.3}));
    if(o.lames!==0)[[.33,.335,.262],[.18,.322,.252]].slice(0,o.lames||2).forEach(([y,x,z],i)=>X.put(T,M(arc([{y,rx:x,rz:z},{y:y-.16,rx:x+.014,rz:z+.03,k:.03,dip:.06}],{n:8}),i?S.plate:S.plate2,{...k,grad:.3})));
    if(S.trim&&o.hemline!==0)X.put(T,M(arc([{y:.40,rx:.434,rz:.360,k:.063,dip:.085},{y:.335,rx:.396,rz:.337,k:.052,dip:.103}],{a0:-W,a1:W,n:6}),S.trim,G));}
  arms(X,{sleeve:S.sleeve,...(S.arm?{under:S.arm}:{})});
  X.put('belt',M(arc([{y:.075,rx:.33,rz:.25},{y:.07,rx:.356,rz:.276},{y:-.075,rx:.372,rz:.289},{y:-.08,rx:.33,rz:.25}],{n:10}),S.belt));}
/* collar: standing ring round the neck, open in front so mouth and chin stay free */
export const collar=(X,c,trim,{h=1.0,k=G,open=0,flare=0,n=10,teeth=0}={})=>{const A=open?{a0:open,a1:2*PI-open,n}:{n},w=(y,x,z,dp)=>({y,rx:x+flare*(y-.80),rz:z+flare*(y-.80),z:.03,dip:open?0:dp});
  X.put('torso',mesh(arc([w(h,.245,.265,h-.885),w(.90,.255,.262,.05),w(.79,.375,.30,.02)],A),c,{...k,grad:.3}));if(trim)X.put('torso',mesh(arc([w(h+.008,.232,.250,h-.885),w(h+.018,.262,.282,h-.885),w(h-.045,.268,.286,(h-.885)*.85)],A),trim,G));};
/* forearm guard: a splinted cuff. rows from elbow to wrist */
export const vambrace=(X,{under,plate,trim,k=G,flare=.03,point=.09,gem:gm}={})=>X.both((s,d)=>{const f='fore'+s,B={a0:d*PI/2-1.6,a1:d*PI/2+1.6,n:5};X.put(f,mesh(arc([{y:-.05,rx:.170},{y:-.25,rx:.158},{y:-.44,rx:.130}],{n:7}),under),mesh(arc([{y:.07,rx:.155+flare,dip:-point},{y:-.06,rx:.215+flare*.6},{y:-.26,rx:.186},{y:-.40,rx:.164,dip:.02},{y:-.40,rx:.13}],B),plate,{...k,grad:.3}),mesh(arc([{y:-.37,rx:.158},{y:-.395,rx:.186},{y:-.44,rx:.176},{y:-.445,rx:.13}],{n:7}),trim,G));
  if(gm)X.put(f,lit(gem(.030,1.6),gm[0],gm[1],{at:[d*.212,-.19,0]}));});
/* hanging panels [angle, width, length, options]; paint(x,y,z) -> colour, or plain colours in turn */
export const skirts=(X,P,cols,{paint,...opt}={})=>P.forEach(([a,w,l,e={}],i)=>{const g=hang(a,w,l,{y0:-.02,seed:i+5,off:i%2*.012,slope:(a>0?1:-1)*(Math.abs(a)>2?-.18:.30),...opt,...e});X.put('belt',paint?paintBy(g,paint,{jit:.13,grad:0}):mesh(g,cols[i%cols.length],{grad:.35,jit:.13}));});
/* the narrow cloth in front, on its own hinge. at(u -1..1, v 0..1, off) = a point on it, marks = f(at) -> meshes that move along */
export function loin(X,{len=.70,w=.58,c,paint,torn=.12,dip=.06,n=4,wide=-.12}={},marks){const at=(u,v,e=0)=>{const h=hem(-(len-.08)*v,e-.004);return [Math.sin(u*w*.42)*h.rx,-.02-(len-.08)*v,Math.cos(u*w*.42)*h.rz];},g=hang(0,w,len,{n,ny:3,torn,pleat:.006,off:-.008,wide,dip,y0:-.02,seed:2});
  X.put('belt',swing([0,-.02,.27],{x:-.06,z:.02,one:1,s:1.2,p:1},paint?paintBy(g,paint,{jit:.10,grad:0}):mesh(g,c,{jit:.1,grad:.3}),...(marks?[].concat(marks(at)).flat(3):[])));}
/* cape on the wind. paint(v 0 top..1 hem, u) -> colour; marks = f(K) */
export function cloak(X,{len=1.42,w0:a=.37,w1=.70,torn=.16,seed=12,sweep=.16,nx=8,ny=6,fold,split,z=0,trim,hemC,paint,sway=[.085,.03,.04]}={},marks){const K=cape({len,w0:a,w1,seed,torn,sweep,nx,ny,split,z,...(fold?{fold}:{})});
  X.put('back',swing([0,.20,-.08],{x:sway[0],z:sway[1],y:sway[2],s:1.05,p:0},paintBy(K.g,(x,y,Z)=>paint(sat((.25-y)/len),x),{jit:.13,grad:0}),...(hemC?[mesh(K.edge(.05,.012),hemC,{jit:.14})]:[]),...(trim?[mesh(K.side(1,.07),trim,{jit:.14}),mesh(K.side(-1,.07),trim,{jit:.14})]:[]),...(marks?[].concat(marks(K)).flat(3):[])));return K;}
/* what joins the cape to the shoulders */
export const yoke=(X,c,{torn=.08,y=.94}={})=>X.put('torso',mesh(arc([{y,rx:.21,rz:.20},{y:y-.07,rx:.35,rz:.28},{y:y-.21,rx:.49,rz:.37},{y:y-.36,rx:.47,rz:.385}],{a0:PI-1.5,a1:PI+1.5,n:6,jag:.04,torn,seed:9}),c,{jit:.14}));
export const buckle=(X,...k)=>X.put('belt',place(group(k),[0,0,.318]));
/* ---- legs: cloth all the way, then plates by rows of legPlate(): [y, off, half angle, dip, ridge] */
export function hose(X,c,c2,hip=c){X.put('hips',pelvis(hip));X.both((s,d,i)=>{X.put('leg'+s,mesh(tubeOf(TH,[.10,-.08,-.24,-.40,-.54,-.65],.010,{n:8,d,jag:.012,seed:i+2}),c,{grad:.3}));X.put('shin'+s,mesh(tubeOf(SH,[.07,-.06,-.17,-.28,-.36,-.50],.010,{n:8,d,jag:.008,seed:i+5}),c2,{grad:.3}));});}
export const thigh=(d,rows,c,{mid=.2,...o}={})=>mesh(shell(TH,d,rows,{mid}),c,{...G,jit:.08,grad:.25,...o});
export const greave=(d,rows,c,{mid=0,...o}={})=>mesh(shell(SH,d,rows,{mid}),c,{...G,jit:.08,grad:.25,...o});
export const onKnee=(d,g,{a=0,y=.03,off=.070,tip=-.05}={})=>onLeg(SH,d,g,a,y,off,tip);
/* ---- boots. toe = sections [z, half width, bottom, top] of the foot, back to front; shaft rows [y,rx,rz] on the shin joint */
export const TOES={round:[[-.185,.105,-.115,.06],[-.06,.138,-.115,.10],[.10,.146,-.115,.055],[.24,.140,-.115,.01],[.345,.095,-.115,-.035]],
 point:[[-.185,.100,-.115,.07],[-.06,.130,-.115,.11],[.10,.135,-.115,.055],[.25,.105,-.115,.000],[.37,.050,-.100,-.020],[.47,.012,-.045,.005]],
 square:[[-.200,.125,-.115,.07],[-.05,.155,-.115,.11],[.12,.172,-.115,.075],[.27,.175,-.115,.05],[.355,.165,-.115,.0]]};
export const footOf=(secs,c,{seed=2,...o}={})=>mesh(hull(secs.map(([z,x,b,t])=>({z,h:[[.010,t],[x*.62,t-.018],[x,(b+t)/2],[x*.98,b]]})),{seed,jag:.02}),c,{jit:.12,grad:.3,...o});
/* a lame that laps over the instep: z0..z1, out = how far off the foot */
export const instep=(secs,z0,z1,c,{out=.018,seed=3,peak=.012,...o}={})=>{const at=z=>{let i=0;while(i<secs.length-2&&z>secs[i+1][0])i++;const a=secs[i],b=secs[i+1],t=sat((z-a[0])/(b[0]-a[0]));return [1,2,3].map(k=>lerp(a[k],b[k],t));},sec=(z,e)=>{const [x,b,t]=at(z);return {z,h:[[.012,t+e+peak],[(x+e)*.64,t-.014+e],[x+e,(b+t)/2],[x+e*1.1,b+.035]]};};return mesh(hull([sec(z0,out*.3),sec(lerp(z0,z1,.35),out*.8),sec(z1,out*1.5),sec(z1+.012,out*.4)],{seed}),c,{...G,jit:.10,grad:.3,...o});};
export const soleOf=(secs,c,{th=.052,out=.016}={})=>{const P=[...secs.map(([z,x])=>[x+out,z]),...secs.slice().reverse().map(([z,x])=>[-x-out,z])],z0=secs[0][0],z1=secs[secs.length-1][0];return mesh(loft([{y:-.172,pts:P.map(([x,z])=>[x*.95,z===z0?z-out*.4:z===z1?z+out*.4:z]).reverse()},{y:-.172+th,pts:P.map(([x,z])=>[x,z===z0?z-out:z===z1?z+out:z]).reverse()}],{}),c,{jit:.1});};
export const shaft=(rows,c,o={})=>mesh(ringOf(rows,{n:8,rot:.39}),c,{jit:.12,grad:.3,...o});
/* light on the ground under a step */
export {under} from '../mythic/m_behemoth.js';
/* ---- broken porcelain on any surface: outline and seeds in the (u,v) of at(u,v,off); every shard is a cut tile on a bed of light */
export function mosaic(at,outline,seeds,{gap=.02,h=.028,base=.012,c=()=>'#f3f1ea',seam='#ffd566',seed=1,jit=.06,bed=1}={}){const T=shatter(outline,seeds,gap),o=[],q=rng(seed);
  T.forEach(({pts,c:m},i)=>{const v=[],w=[],k=h*(.8+q()*.4),n=pts.length,I=pts.map(p=>[m[0]+(p[0]-m[0])*.74,m[1]+(p[1]-m[1])*.74]);for(let a=0;a<n;a++){const b=(a+1)%n,A=at(...pts[a],base),B=at(...pts[b],base),E=at(...I[a],base+k),F=at(...I[b],base+k);v.push(...A,...B,...F,...A,...F,...E);w.push(...E,...F,...at(...m,base+k*1.12));}
    const col=c(i,m);o.push(mesh(geo(v),new THREE.Color(col).multiplyScalar(.90),{...G,jit,seed:i,grad:.05}),mesh(geo(w),col,{...G,jit,seed:i+20,grad:.06}));});
  if(bed){const v=[],m=outline.reduce((s,p)=>[s[0]+p[0]/outline.length,s[1]+p[1]/outline.length],[0,0]),mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],R=3;outline.forEach((a,i)=>{const b=outline[(i+1)%outline.length];for(let r=0;r<R;r++){const t0=r/R*.94,t1=(r+1)/R*.94,A=mid(m,a,t0),B=mid(m,b,t0),E=mid(m,a,t1),F=mid(m,b,t1),f=p=>at(...p,base+h*.30);if(r)v.push(...f(A),...f(E),...f(F),...f(A),...f(F),...f(B));else v.push(...f(m),...f(E),...f(F));}});o.push(mesh(geo(v),seam,{kind:'glow',jit:.05}));}
  return o;}
/* a thing that hovers beside the free left hand: it bobs and turns a little */
export function hover(X,kids,{at=[.93,1.36,.30],bob=.035,turn=.35,spin=0,tilt=[0,0,0],scale=1}={}){const a=live(kids,at,tilt);a.o.scale.setScalar(scale);a.o.userData.rigid=true;X.put('root',a.o);X.ticks.push(t=>{a.i.position.y=Math.sin(t*1.25)*bob;a.i.rotation.y=spin?t*spin:Math.sin(t*.7)*turn;});return a;}
export {THREE,C,rng,geo,loft};
