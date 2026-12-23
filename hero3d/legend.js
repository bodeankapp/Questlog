/* What lifts legendary (r 4) a class above ultra: ivory, gold and red with a little blue light, wings, suns, moving pieces and golden dust.
   gild(slot, out, o) adds it to the finished result of parts/<slot>.js. One family, but every kind of every slot gets its own silhouette. */
import {THREE,C,rng,geo,plate,gem,ring,loft,mesh,group,place,bake} from './kit.js';
import {fx} from './fx.js';
import {band} from './parts/chest.js';
const PI=Math.PI,SD=[['L',1],['R',-1]],IV='#efe4c8',IV2='#cdb98c',GO='#e8b84a',GD='#c08a2e',RED='#a8412f',BLUE='#6cc4ff',SUN='#ffd777',M={kind:'metal',jit:.10},G={kind:'glow',jit:.05};
/* a long curved feather: grows +y, bends to -z (backwards), raised quill, gold tip. Returns [vane, tip] */
export function plume(l,w,{bend=.25,curl=0,tip=.30,tipC=GO,c=IV,seed=1}={}){const q=rng(seed),n=4,A=[],B=[];const P=(u,e)=>{const k=[.55,1,1.04,.80,.03][Math.round(u*n)]*w,z=-l*bend*u*u;return [e*k+curl*l*u*u,l*u-(e?Math.abs(e)*.10*l:0)*(u>0?1:0)+(q()-.5)*.012,z+(e?0:w*.38)];};
  const R=[0,1,2,3,4].map(i=>[-1,0,1].map(e=>P(i/n,e))),quad=(v,a,b,c,d)=>v.push(...a,...d,...b,...b,...d,...c);for(let i=0;i<n;i++)for(let j=0;j<2;j++)quad(i/n>=1-tip-.01?B:A,R[i][j],R[i][j+1],R[i+1][j+1],R[i+1][j]);
  return [mesh(geo(A),c,{...M,seed,grad:.3}),mesh(geo(B),tipC,{...M,seed:seed+1})];}
/* a wing: k feathers fanning from the root. a0 -> a1 = angle from straight up (outwards), l0 -> l1 = length; d = side */
export function wing(d,{k=5,l0=.62,l1=.26,a0=.12,a1=1.35,w=.075,bend=.22,lead=GO,rows=1,z=0,seed=3}={}){const o=[];for(let r=rows-1;r>=0;r--)for(let i=0;i<k-r;i++){const u=k>1?i/(k-1):0,s=r?.58:1,l=(l0*(.86+.14*Math.min(1,u*3))+(l1-l0)*Math.pow(u,1.9))*s;
    o.push(place(group(plume(l,w*(r?.9:1)*(1-.2*u),{bend,curl:-d*.10,c:r?GO:i%2?IV2:IV,tipC:r?GD:lead,seed:seed+i+r*9})),[d*(.02+.05*u)*(1+r*.3),-.035*i,z-.018*i+r*.045],[0,0,-d*(a0+(a1-a0)*u+(r?.12:0))]));}
  return o;}
/* sun with rays in the xy plane, facing +z */
export function sun(R,{n=8,long=.5,short=.28,w=.16,hub=.55,c=GO,lit=SUN,back=0}={}){const o=[mesh(ring(R,R*.09,{n:16,m:4}),c,M)];for(let i=0;i<n;i++){const a=i/n*2*PI+PI/2,l=i%2?short:long;o.push(place(group(mesh(plate([[-R*w,0],[R*w,0],[0,R*l]],R*.07,{bevel:R*.02}),i%2?IV:c,{...M,seed:i})),[Math.cos(a)*R*1.06,Math.sin(a)*R*1.06,0],[0,0,a-PI/2]));}
  if(hub)o.push(mesh(plate(Array.from({length:16},(_,i)=>{const a=i/16*2*PI,e=(i%2?.5:1)*R*hub;return [Math.sin(a)*e,Math.cos(a)*e];}),R*.08,{bevel:R*.02}),lit,{...G,at:[0,0,back]}));return o;}
/* outer group stays on the joint, the inner one moves */
const live=(at,...k)=>{const i=bake(group(...k)),o=group(i);o.userData.live=true;place(o,at);return {o,i};};
/* a jewel of blue light in a gold frame */
const jewel=(s,at,rot)=>place(group(mesh(plate([[0,-s*1.9],[s*1.35,0],[0,s*1.9],[-s*1.35,0]],.028,{bevel:.010}),GO,M),mesh(gem(s*.82,1.5),BLUE,{...G,at:[0,0,.018],scale:[1,1,.6]})),at,rot);
function chest(X,o){const {add,tick,seed,kind}=X,robe=/robe/.test(kind),side=rng(seed+5)()<.5?1:-1;
  /* shoulders: every cut has its own wings */
  const W={armor:{k:6,l0:.80,l1:.46,a0:.18,a1:1.42,w:.092,rows:2},robe:{k:4,l0:.50,l1:.36,a0:.85,a1:1.75,w:.085,rows:1},vest:{k:5,l0:.56,l1:.44,a0:.55,a1:1.75,w:.095,rows:2},jacket:{k:4,l0:.80,l1:.46,a0:.62,a1:1.40,w:.080,bend:.5,rows:1},jersey:{k:4,l0:.66,l1:.40,a0:.30,a1:1.15,w:.085,rows:2},hoodie:{k:5,l0:.62,l1:.40,a0:.50,a1:1.55,w:.085,bend:.4,rows:1},tee:{k:6,l0:.94,l1:.44,a0:.15,a1:1.45,w:.095,rows:2}}[kind]||{};
  SD.forEach(([s,d])=>{if(kind==='tee'&&d!==side){add('arm'+s,jewel(.045,[d*.27,.02,.06],[0,d*1.2,0]));return;}
    const w=live([d*.15,.12,-.10],wing(d,{...W,seed:seed%31+3}));w.o.rotation.set(-.12,d*.18,-d*.46);add('arm'+s,w.o);tick(t=>{w.i.rotation.z=-d*(.035+.045*Math.sin(t*1.35+(d>0?0:.5)));w.i.rotation.y=d*.05*Math.sin(t*.9+1);});
    add('arm'+s,jewel(.050,[d*.10,.205,.115],[-.55,d*.35,0]));});
  /* the back: a turning sun on the cape; the robe carries a great one behind the shoulders */
  const R=robe?.50:.20,b=live(robe?[0,.36,-.20]:[.035,-.06,-.345],sun(R,robe?{n:18,long:.46,short:.24,w:.085,hub:0}:{n:12,hub:.62}));b.o.rotation.x=robe?0:.16;b.o.userData.rigid=true;add('back',b.o);tick(t=>{b.i.rotation.z=t*.16;});
  /* inlays with a soft light on the breast */
  const off={armor:.118,vest:.105,robe:.10,jacket:.10,hoodie:.105,jersey:.095,tee:.095}[kind]||.10;
  if(!robe)[1,-1].forEach(d=>[[[.68,.58,.4],[.60,.42,1],[.56,.20,.6]],[[.40,.95,.3],[.47,.60,1],[.45,.24,.4]]].forEach(p=>{const L=w=>p.map(([y,a,k])=>[y,d*a,w*k]);if(kind!=='armor')add('torso',mesh(band(L(.052),.04,off-.022,.018,2),GO,M));add('torso',mesh(band(L(.020),.02,off-.002,.012,2),BLUE,G));}));
  const f=fx('stardust',{pts:[[-.62,1.18,-.12],[.62,1.18,-.12],[-.80,.98,-.12],[.80,.98,-.12],[-.45,.10,-.45],[.45,.05,-.48],[0,-.35,-.62],[.30,-.30,-.60]],size:[.16,.16,.12],n:11,color:'#fff3c4',color2:'#f0a030',speed:.8,seed:seed%97});add('torso',f.o);tick(f.tick);}
function helm(X,o){const {add,tick,seed,kind}=X,ch=(o.eq||{}).chest,sunny=ch&&ch.r===4&&/robe/.test(ch.kind),/* the robe has its own sun behind the head */top={helm:.64,cap:.60,hat:.98,hood:.66,visor:.62,band:.60,crown:.80,beanie:.78}[kind]||.64;
  const wings=(W,at,rx=-.12)=>SD.forEach(([s,d])=>{const w=live([d*at[0],at[1],at[2]],wing(d,{...W,seed:seed%29+5}));w.o.rotation.set(rx,d*.55,0);add('head',w.o);tick(t=>{w.i.rotation.z=-d*(.02+.05*Math.sin(t*1.7+(d>0?0:.3)));});});
  const saint=(R,y,z,opt={})=>{if(sunny)return orbit(R+.02,kind==='hood'?.62:.56,8,ray);const h=live([0,y,z],sun(R,{n:16,long:.40,short:.22,w:.085,hub:0,...opt}));h.o.userData.rigid=true;add('head',h.o);tick(t=>{h.i.rotation.z=t*.14;h.o.position.y=h.o.userData.y===undefined?(h.o.userData.y=h.o.position.y):h.o.userData.y+Math.sin(t*1.2)*.008;});};
  /* a flat crown of light that turns above the head */
  const orbit=(R,y,n,f)=>{const h=live([0,y,-.02],mesh(ring(R,.014,{n:18,m:4}).rotateX(PI/2),GO,M),...Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return place(group(f(i)),[Math.sin(a)*R,0,Math.cos(a)*R],[0,a,0]);}));h.o.rotation.set(.10,0,-.10);add('head',h.o);let y0;tick(t=>{if(y0===undefined)y0=h.o.position.y;h.i.rotation.y=t*.45;h.o.position.y=y0+Math.sin(t*1.3)*.014;});};
  const ray=i=>mesh(plate([[-.024,0],[.024,0],[0,i%2?.075:.13]],.018,{bevel:.005}),i%2?IV:SUN,i%2?M:G);
  if(kind==='helm')wings({k:4,l0:.56,l1:.34,a0:.30,a1:1.15,w:.068,rows:1,bend:.35},[.285,.37,-.05]);
  else if(kind==='cap')wings({k:4,l0:.46,l1:.22,a0:.30,a1:1.3,w:.062,bend:.4},[.285,.40,-.06]);
  else if(kind==='visor'){wings({k:3,l0:.52,l1:.34,a0:.18,a1:.80,w:.060,bend:.35},[.30,.33,-.05]);saint(.25,.60,-.27,{n:12});}
  else if(kind==='hood')saint(.36,.44,-.36);
  else if(kind==='band')saint(.34,.42,-.30,{n:12,long:.5});
  else if(kind==='crown')orbit(.40,.56,8,ray);
  else if(kind==='hat')orbit(.33,.55,8,ray);
  else orbit(.36,.62,8,ray);
  const f=fx('mote',{at:[0,top-.12,-.02],size:[1.05,.34,.95],n:5,color:'#fff0b0',color2:'#ffc24a',scale:.85,seed:seed%89});add('head',f.o);tick(f.tick);}
function legs(X){const {add,tick,seed,kind}=X,full=!/shorts/.test(kind);
  SD.forEach(([s,d])=>{/* war skirt: two red ribbons with gold ends blow from the hip */
    const rib=(l,c,sd)=>{const q=rng(sd),v=[],e=[],n=4,P=[];for(let i=0;i<=n;i++){const u=i/n,w=.050+.035*u,x=d*.10*u*u+(q()-.5)*.02,z=-.05*u+Math.sin(u*5+sd)*.028;P.push([[x-w,-l*u,z],[x+w,-l*u-(i===n?.07:0),z+.012]]);}for(let i=0;i<n;i++){const [a,b]=P[i],[f,g]=P[i+1];(i===n-1?e:v).push(...a,...f,...b,...b,...f,...g);}return [mesh(geo(v),c,{jit:.14,grad:.3}),mesh(geo(e),GO,M)];};
    const r=live([d*.435,-.02,-.02],place(group(rib(.62,RED,seed%7+2)),[0,0,.02],[0,d*1.45,0]),place(group(rib(.50,'#7d2c20',seed%5+9)),[-d*.01,0,-.13],[0,d*1.9,0]));add('hips',r.o);tick(t=>{r.i.rotation.z=d*(.10+.07*Math.sin(t*1.3+d));r.i.rotation.x=.08*Math.sin(t*1.05+1+d);});
    if(full){/* small wings sweep up and out beside the knee */const w=group(wing(d,{k:4,l0:.40,l1:.20,a0:.25,a1:1.35,w:.054,bend:.18,seed:seed%23+4}));add('shin'+s,place(w,[d*.165,.02,.05],[-.12,d*.35,-d*.12]));}
    add('leg'+s,jewel(.036,[d*.235,-.20,.075],[0,d*1.15,0]));});}
function boots(X){const {add,tick,seed}=X;
  SD.forEach(([s,d])=>{const w=live([d*.150,.07,-.06],wing(d,{k:4,l0:.54,l1:.34,a0:.30,a1:1.05,w:.064,bend:.30,seed:seed%19+6}));w.o.rotation.set(-.20,d*.45,-d*.10);add('foot'+s,w.o);tick(t=>{w.i.rotation.z=-d*(.05+.10*Math.sin(t*2.1+d));});});
  const f=fx('stardust',{pts:[[.46,.10,-.02],[-.50,.10,-.22],[.40,.06,.34],[-.44,.06,.12]],size:[.16,.06,.16],n:8,color:'#fff0b8',color2:'#f0a030',dir:[0,.26,-.10],scale:.85,speed:.8,seed:seed%83});add('root',f.o);tick(f.tick);}
function trinket(X,o){const {add,tick,seed,out}=X,float=/orb|sigil/.test(o.kind),J=Object.keys(out.add)[0]||'torso';
  const at=float?[.88,1.24,.14]:o.kind==='ring'||o.kind==='wristband'?[0,-.16,0]:J==='belt'?[.385,-.34,.32]:[0,.36,.50];
  const f=fx('mote',{at,size:float?[.85,.40,.85]:[.46,.34,J==='torso'?.18:.40],n:5,color:'#fff3c0',color2:'#ffc24a',scale:.8,seed:seed%71});add(J,f.o);tick(f.tick);}
const DO={chest,helm,legs,boots,trinket};
export function gild(slot,out,o){const ticks=[],A=out.add;if(!DO[slot])return out;Object.keys(A).forEach(k=>{A[k]=[].concat(A[k]);});
  DO[slot]({out,kind:o.kind||'',seed:(o.seed>>>0)||1,add:(j,...m)=>{(A[j]=A[j]||[]).push(...m);},tick:f=>ticks.push(f)},o);
  const t0=out.tick;out.tick=t=>{if(t0)t0(t);ticks.forEach(f=>f(t));};return out;}
