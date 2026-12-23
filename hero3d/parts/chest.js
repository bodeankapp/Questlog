/* chest pieces: the biggest layer of the hero. build({kind,r,name,seed,colors,eq}) -> {add,hide,tick}
   Kinds: armor robe vest jacket jersey hoodie tee. The item NAME picks a cut inside a kind (hauberk, brigandine, gi, poncho, apron, ...).
   Angles: 0 = front (+z), growing towards +x (the hero's left); PI = back. Rows of an arc run from top to bottom. */
import {gild} from '../legend.js';
import {THREE,C,RARITY,rng,loft,plate,box,gem,cloth,mesh,group,geo,bake} from '../kit.js';
import {swing} from '../body.js';
export const KINDS=['armor','robe','vest','jacket','jersey','hoodie','tee'];
const PI=Math.PI,SD=[['L',1],['R',-1]];
/* soft colours per rarity: cloth (biggest surface), shirt (contrast below), lea/leaD (straps), trim, met(al), glow */
const SOFT=[{cloth:'#8d7a55',shirt:'#c9b48a',lea:'#74492e',leaD:'#4a2e1e',trim:'#a35a35',met:C.iron},
 {cloth:'#5a6440',shirt:'#c3ae82',lea:'#7a4a2c',leaD:'#48301f',trim:'#b88a4a',met:'#8f969c'},
 {cloth:'#3d587a',shirt:'#c4b592',lea:'#6a4229',leaD:'#3d2a20',trim:C.brass,met:C.steel},
 {cloth:'#523f78',shirt:'#8d83a8',lea:'#43304f',leaD:'#2a2036',trim:'#b3abc9',met:'#9a92b4',glow:'#b06cff'},
 {cloth:'#bba676',shirt:'#8c3526',lea:'#6b3a22',leaD:'#45261a',trim:C.gold,met:C.gold,glow:'#ffd35a'},
 {cloth:'#33282f',shirt:'#5c1f1a',lea:'#241c22',leaD:'#171317',trim:'#8a3a22',met:'#544852',glow:C.ember}];
/* plain items come in a few worn colours, picked by seed */
/* capes, and the plates of each rarity */
const CAPE=['#6b5a3e','#4f5a38','#34506e','#46336f','#8f3322','#421612'],IRON=RARITY.map((q,i)=>i===0?'#74492e':i===4?'#dccba2':q.main),IRON2=RARITY.map((q,i)=>i===4?'#b9a273':q.main2);
const WORN=[['#8d7a55','#7d6a4c','#6f7050','#8a6248'],['#5a6440','#4f5f58','#6b5f3c','#5d5348']];
/* ---- shapes ---- */
/* curved sheet from rows {y,rx,rz,x,z, k: push the middle forward, dip: lower the middle, a0,a1} ; torn = ragged last row, teeth = regular points */
function arc(rows,{a0=-PI,a1=PI,n=8,jag=0,torn=0,teeth=0,tw=0,seed=1}={}){const r=rng(seed),L=rows.length-1,full=Math.abs(Math.abs(a1-a0)-2*PI)<1e-4&&rows[0].a0===undefined;
  const P=rows.map((q,y)=>{const o=[],s=q.a0===undefined?a0:q.a0,e=q.a1===undefined?a1:q.a1,rz=q.rz===undefined?q.rx:q.rz;for(let i=0;i<=n;i++){const u=i/n,a=s+(e-s)*(u+(tw&&y%2?.5/n:0)),m=1-Math.abs(2*u-1),j=1+(r()-.5)*2*jag;
      o.push([Math.sin(a)*q.rx*j+(q.x||0),q.y-(q.dip||0)*m-(y===L?(i%2?0:teeth)+(torn?(i%2?.15*r():.45+.55*r())*torn:0):0)+(r()-.5)*jag*.15,Math.cos(a)*rz*j+(q.z||0)+(q.k||0)*m*m]);}if(full)o[n]=o[0];return o;});
  const v=[],t=(a,b,c)=>v.push(...a,...b,...c);for(let y=0;y<L;y++)for(let i=0;i<n;i++){const a=P[y][i],b=P[y][i+1],c=P[y+1][i+1],d=P[y+1][i];(tw?y%2===0:(i+y)%2)?(t(a,d,b),t(b,d,c)):(t(a,d,c),t(a,c,b));}return geo(v);}
/* the torso's own outline: everything worn on it follows this */
const TOR=[{y:.91,rx:.15,rz:.15,z:.01},{y:.83,rx:.30,rz:.205},{y:.69,rx:.445,rz:.285},{y:.48,rx:.43,rz:.305},{y:.29,rx:.355,rz:.262},{y:.12,rx:.31,rz:.235},{y:-.08,rx:.315,rz:.235}];
const grow=(g,f=0)=>TOR.map(q=>({...q,rx:q.rx+g*(q.y>.8?.6:1),rz:q.rz+g*(q.y>.8?.6:1)+f*(q.y>.4&&q.y<.8?1:0)}));
function on(y,a,off){let i=0;while(i<TOR.length-2&&y<TOR[i+1].y)i++;const p=TOR[i],q=TOR[i+1],u=Math.min(1,Math.max(0,(p.y-y)/(p.y-q.y))),x=p.rx+(q.rx-p.rx)*u+off,z=p.rz+(q.rz-p.rz)*u+off;return [Math.sin(a)*x,y,Math.cos(a)*z];}
/* a strap or crack lying on the torso: path of [y,angle], width w (number or per point), off = distance from the body, th = thickness */
export function band(path,w,off=.03,th=.022,sub=4){const S=[];for(let i=0;i<path.length-1;i++)for(let j=0;j<sub;j++){const u=j/sub,a=path[i],b=path[i+1];S.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(a[2]??w)+((b[2]??w)-(a[2]??w))*u]);}const z=path[path.length-1];S.push([z[0],z[1],z[2]??w]);
  const V=(p)=>new THREE.Vector3(...p),mid=S.map(s=>V(on(s[0],s[1],off))),v=[],t=(a,b,c)=>[a,b,c].forEach(p=>v.push(p.x,p.y,p.z)),Q=S.map((s,i)=>{const nrm=new THREE.Vector3(Math.sin(s[1]),0,Math.cos(s[1])),tan=mid[Math.min(S.length-1,i+1)].clone().sub(mid[Math.max(0,i-1)]).normalize(),side=nrm.clone().cross(tan).normalize().multiplyScalar(s[2]/2),up=nrm.multiplyScalar(th);
    return [mid[i].clone().add(side),mid[i].clone().add(side).add(up),mid[i].clone().sub(side).add(up),mid[i].clone().sub(side)];});
  for(let i=0;i<Q.length-1;i++)for(let k=0;k<(th>.008?3:0);k++){const a=Q[i][k],b=Q[i][k+1],c=Q[i+1][k+1],d=Q[i+1][k];t(a,b,c);t(a,c,d);}if(th<=.008)for(let i=0;i<Q.length-1;i++){const a=Q[i][1],b=Q[i][2],c=Q[i+1][2],d=Q[i+1][1];t(a,b,c);t(a,c,d);}return geo(v);}
/* cloth or plate hanging from the belt; the radius opens up so it always clears the legs */
const hem=(y,o=0)=>{const t=Math.min(1.25,-y/.8),s=1-Math.pow(Math.max(0,1-t),1.7);return {y,rx:.358+.20*s+o,rz:.275+.17*s+o};};
const hang=(a,wd,len,{n=4,ny=3,torn=.24,off=0,fl=0,y0=0,teeth=0,dip=0,jag=.02,wide=.25,slope=0,pleat=torn>.1?.024:0,seed=1}={})=>{const r=rng(seed),P=[],K=[],H=[];
  for(let i=0;i<=n;i++){K.push((i%2?1:-1)*pleat*(.6+r()*.8));H.push(len*(1+slope*(i/n-.5))*(1-(i%2?r()*torn*.25:torn*(.55+r()*.75)))+dip*(1-Math.abs(2*i/n-1))+(i%2?teeth:0));}
  const D=H.map(()=>torn>.1?(r()-.5)*.35/n:0);for(let y=0;y<=ny;y++){const v=y/ny;P.push(H.map((h,i)=>{const e=hem(-h*v,off+fl*v*v+K[i]*v*1.6+(r()-.5)*jag*v),t=a+wd*(1+wide*v)*(i/n-.5+D[i]*v);return [Math.sin(t)*e.rx,y0-h*v,Math.cos(t)*e.rz];}));}
  const v=[],t=(...p)=>p.forEach(q=>v.push(...q));for(let y=0;y<ny;y++)for(let i=0;i<n;i++){const a=P[y][i],b=P[y][i+1],c=P[y+1][i+1],d=P[y+1][i];(i+y)%2?t(a,d,b,b,d,c):t(a,d,c,a,c,b);}return geo(v);};
const spike=(r,h,bx=0,n=4)=>loft([{y:0,rx:r,rz:r},{y:h*.45,rx:r*.72,rz:r*.72,x:bx*.3},{y:h,rx:.004,rz:.004,x:bx}],{n,rot:.4});
const buckle=(s,m)=>[mesh(plate([[-s,-s],[s,-s],[s,s],[-s,s]],.03,{bevel:.009}),m,{kind:'metal'}),mesh(box(s*1.05,s*1.05,.036),'#2a1c14')];
/* ---- worker with the item's colours; every helper adds straight to the joints ---- */
function kitOf(o){const r=o.r|0,q=rng(o.seed||1),s={...SOFT[r]},R={...RARITY[r],main:IRON[r],main2:IRON2[r]};if(WORN[r])s.cloth=WORN[r][Math.floor(q()*4)];
  const X={r,R,s,q,n:(o.seed>>>0)%997,add:{},hide:new Set(['torso','upper']),ticks:[],eq:o.eq||{},name:(o.name||'').toLowerCase(),accent:(o.colors&&o.colors.accent)||C.orange,side:q()<.5?1:-1};
  X.hood=!X.eq.helm||/hood/.test(X.eq.helm.kind);/* without a helm the hero wears his starter hood */
  X.m=(j,g,c,opt={})=>{if(r===5&&opt.kind==='metal'&&(c===X.R.main||c===X.R.main2))opt={...opt,kind:'matte'};/* obsidian drinks the light */const m=mesh(g,c,{seed:X.n+=7,jit:.12,...opt});(X.add[j]=X.add[j]||[]).push(m);return m;};
  X.g=(j,...k)=>{(X.add[j]=X.add[j]||[]).push(...k.flat());};
  X.sd=()=>X.n+=13;return X;}
const metal={kind:'metal'};
function gemSet(X,j,at,s,rot){X.m(j,plate([[0,-s*1.75],[s*1.25,0],[0,s*1.75],[-s*1.25,0]],.03,{bevel:.012}),X.s.trim,{...metal,at:[at[0],at[1],at[2]-.012],rot});X.m(j,gem(s*.72,1.45),X.s.glow||X.accent,{kind:X.s.glow?'glow':'metal',at,rot,scale:[1,1,.55]});}
/* bare or covered upper arms. cut: bare short long */
function arms(X,cut,col,{torn=.09,fat=0,cuff}={}){SD.forEach(([s,d])=>{const j='arm'+s,sd=X.sd();
    if(cut!=='long')X.m(j,loft([{y:-.50,rx:.115,rz:.115},{y:-.36,rx:.135,rz:.135},{y:-.16,rx:.165,rz:.165},{y:.06,rx:.12,rz:.13,x:-d*.03}],{n:7,rot:d*.3}),C.skin,{jit:.06,grad:.25});
    if(cut==='bare')return;const e=cut==='long'?-.47:-.27;
    X.m(j,arc([{y:.125,rx:.07,rz:.10,x:-d*.08},{y:.05,rx:.17,rz:.18,x:-d*.02},{y:-.08,rx:.20+fat,rz:.20+fat},...(cut==='long'?[{y:-.28,rx:.185+fat,rz:.185+fat}]:[]),{y:e,rx:(cut==='long'?.155:.215)+fat,rz:(cut==='long'?.155:.215)+fat}],{n:7,jag:.04,torn:cut==='long'?0:torn,seed:sd}),col,{grad:.35});
    if(cuff)X.m(j,arc([{y:-.235,rx:.222+fat,rz:.222+fat},{y:-.285,rx:.235+fat,rz:.235+fat},{y:-.30,rx:.20+fat,rz:.20+fat}],{n:7,seed:sd}),cuff);});}
/* forearms: skin or sleeve, then a cuff or a guard from rarity 2 */
function fores(X,{sleeve,wide=0,guard=X.r>=2,steel,cuff,wraps}={}){X.hide.add('fore');const r=X.r;SD.forEach(([s,d])=>{const j='fore'+s,big=r>=4,out=d*PI/2;
    X.m(j,loft([{y:-.44,rx:.085,rz:.09},{y:-.18,rx:.125,rz:.125},{y:.05,rx:.12,rz:.12}],{n:6}),sleeve&&!wide?sleeve:C.skin,{jit:.07});
    if(sleeve)X.m(j,arc([{y:.07,rx:.13},{y:-.04,rx:.168},{y:-.22,rx:.16+wide*.5},{y:-.36-wide*.25,rx:.135+wide}],{n:7,jag:.04,torn:wide?.10:0,seed:X.sd()}),sleeve,{grad:.35});
    if(cuff&&!guard)X.m(j,arc([{y:-.27,rx:.15},{y:-.25,rx:.195},{y:-.40,rx:.165},{y:-.42,rx:.12}],{n:7,jag:.03,seed:X.sd()}),cuff);
    if(wraps)for(let i=0;i<4;i++)X.m(j,arc([{y:-.10-i*.08,rx:.150-i*.009,z:(i%2-.5)*.012},{y:-.195-i*.08,rx:.146-i*.009}],{n:6,jag:.04,seed:X.sd()}),wraps);
    if(!guard){if(!cuff&&!wraps&&!wide){X.m(j,arc([{y:-.09,rx:.172},{y:-.28,rx:.146},{y:-.43,rx:.128}],{n:7,jag:.04,seed:X.sd()}),X.s.leaD);[-.16,-.32].forEach((y,k)=>X.m(j,arc([{y,rx:.178-k*.028},{y:y-.05,rx:.172-k*.028}],{n:7}),X.s.lea));}return;}
    if(wide)return;
    const c=steel?X.R.main:X.s.lea,c2=steel?X.R.main2:X.s.leaD,k=steel?metal:{};
    X.m(j,arc([{y:-.06,rx:.178},{y:-.25,rx:.165},{y:-.44,rx:.135}],{n:7}),c2,k);
    X.m(j,arc([{y:.08,rx:.15,dip:-.10},{y:-.06,rx:.212},{y:-.27,rx:.185},{y:-.40,rx:.158,dip:.03},{y:-.40,rx:.13}],{a0:out-1.45,a1:out+1.45,n:4}),c,k);
    X.m(j,arc([{y:-.375,rx:.150},{y:-.40,rx:.182},{y:-.445,rx:.172},{y:-.45,rx:.13}],{n:7}),X.s.trim,metal);
    X.m(j,arc([{y:-.13,rx:.215},{y:-.175,rx:.212}],{a0:out-1.45,a1:out+1.45,n:4}),X.s.trim,metal);
    if(r>=3)X.m(j,gem(.035,1.6),X.s.glow,{kind:'glow',at:[d*.205,-.24,0]});
    if(big)X.m(j,r===5?spike(.045,.27,0):plate([[0,-.12],[.05,-.02],[.13,.20],[.02,.10],[-.03,0]],.03,{bevel:.01}),r===5?X.R.main2:X.s.trim,{...metal,at:[d*.19,-.02,0],rot:[0,d>0?0:PI,r===5?-d*.55:0]});});}
/* layered shoulder plates; lv = number of layers. crest follows the rarity */
function shoulder(X,d,lv,{c=X.R.main,c2=X.R.main2,k=metal,s=1,crest=X.r>=3,trim=X.s.trim}={}){const j='arm'+(d>0?'L':'R'),o=d*PI/2,A={a0:o-2,a1:o+2,n:6},r=X.r;
  for(let i=lv-1;i>0;i--){const y=-.01-i*.082*s,b=.262*s-i*.014;X.m(j,arc([{y:y+.05,rx:b-.03},{y:y-.075,rx:b+.016,dip:.035},{y:y-.07,rx:b-.02,dip:.035}],A),i%2?c2:c,{...(r===5?{}:k),grad:.3});}
  X.m(j,arc([{y:.205*s,rx:.05,x:-d*.10},{y:.155*s,rx:.17*s,x:-d*.05},{y:.045*s,rx:.262*s},{y:-.065*s,rx:.288*s,dip:.03},{y:-.06*s,rx:.24*s,dip:.03}],A),c,{...k,grad:.28});
  if(trim)X.m(j,arc([{y:-.028*s,rx:.292*s,dip:.03},{y:-.082*s,rx:.303*s,dip:.032},{y:-.085*s,rx:.27*s,dip:.032}],A),trim,k===metal?metal:{});
  if(r>=2&&k===metal)X.m(j,gem(.038,.8),X.s.trim,{...metal,at:[d*.265*s,.055*s,0]});
  if(!crest)return;
  if(r===3)[[.10,.25,-.12,.045],[.17,.20,.05,.04],[.235,.115,.18,.03]].forEach(([x,y,z,w],i)=>X.m(j,spike(w,.23-i*.045,d*.05),c2,{...metal,at:[d*x*s,(y-.07)*s,z*.4],rot:[0,0,-d*(.35+i*.35)]}));
  if(r===5)[[.02,.17,-.07,.055,.34,.05],[.10,.15,.05,.05,.27,.35],[.18,.10,-.06,.05,.25,.7],[.24,.03,.06,.035,.17,1.05]].forEach(([x,y,z,w,h,a])=>X.m(j,spike(w,h,d*.03),X.n%2?c2:c,{...metal,at:[d*x*s,y*s,z],rot:[z*2,0,-d*a]}));}
/* collar around the neck, y top 1.0; lower and tighter under a hood */
function gorget(X,c,{k=metal,tall=X.r>=3&&!X.hood,open=.0,trim=X.s.trim}={}){X.hide.add('scarf');const h=X.hood?.95:tall?1.07:1.0,D=h-.875,f=X.hood?0:tall?.05:.02,A=open?{a0:open,a1:2*PI-open,n:8}:{n:8},w=(y,x,z,dp=0)=>({y:open?y-dp*.35:y,rx:x,rz:z,z:.03,dip:open?0:dp});
  X.m('torso',arc([w(h,.225+f,.245+f,D),w(.90,.235,.24,.05),w(.80,.345,.27)],A),c,k);X.m('torso',arc([w(h+.005,.205+f,.225+f,D),w(h+.018,.238+f,.258+f,D),w(h-.04,.245+f*.8,.262+f*.8,D*.85)],A),trim,k===metal?metal:{});}
/* neckerchief in the player's colour for the simple kinds: cut to lie over this chest piece, two torn ends blow to the hero's left */
function kerchief(X){/* small and high, so the piece itself stays visible */X.hide.add('scarf');const c=X.accent,rib=(P,H,sd)=>{const r=rng(sd),v=[],E=P.map((p,i)=>{const h=H[i]*(1+(r()-.5)*.3),z=(i%2?.3:-.3)*h;return [[p[0],p[1]+h,p[2]+z],[p[0]+h*.2,p[1],p[2]-z],[p[0],p[1]-h,p[2]+z]];}),t=(...q)=>q.forEach(a=>v.push(...a));for(let i=0;i<E.length-1;i++)for(let k=0;k<2;k++){const a=E[i][k],b=E[i][k+1],d=E[i+1][k],e=E[i+1][k+1];(i+k)%2?t(a,b,d,b,e,d):t(a,b,e,a,e,d);}return geo(v);};
  X.m('torso',arc([{y:.93,rx:.225,rz:.235,z:.02,dip:.02},{y:.87,rx:.35,rz:.305,z:.015,dip:.02},{y:.80,rx:.425,rz:.36,z:.015,dip:.11}],{n:12,tw:1,jag:.05,torn:.05,seed:X.sd()}),c,{jit:.16,grad:.3});X.m('torso',arc([{y:.97,rx:.205,rz:.225,z:.03,dip:.05},{y:.93,rx:.29,rz:.30,z:.03,dip:.05},{y:.85,rx:.28,rz:.29,z:.03,dip:.04}],{n:9,tw:1,jag:.07,seed:X.sd()}),c,{jit:.16});
  X.m('torso',gem(.075,1),c,{at:[.13,.84,-.35],jit:.15});X.g('torso',swing([.13,.85,-.36],{y:.14,z:.09,s:1.2,p:0},mesh(rib([[.12,.85,-.36],[.38,.92,-.46],[.68,.88,-.50],[1.02,.93,-.52]],[.05,.12,.10,.004],X.sd()),c,{jit:.14,seed:5})),swing([.13,.82,-.36],{y:.10,z:.10,s:1,p:1.7},mesh(rib([[.12,.82,-.36],[.30,.68,-.46],[.55,.56,-.52],[.82,.36,-.52]],[.045,.10,.085,.004],X.sd()),c,{jit:.14,seed:9})));}
/* belt with buckle and pouches */
function belt(X,{c=X.s.lea,pouch=2,sash}={}){X.hide.add('beltbase');X.m('belt',arc([{y:.075,rx:.33,rz:.25},{y:.07,rx:.352,rz:.272},{y:-.075,rx:.368,rz:.285},{y:-.08,rx:.33,rz:.25}],{n:10}),c);
  if(sash){X.m('belt',arc([{y:.13,rx:.335,rz:.255},{y:.10,rx:.352,rz:.275},{y:.045,rx:.362,rz:.284}],{n:10,jag:.02,seed:X.sd()}),sash);}
  const s=.075+.007*X.r;X.g('belt',group(buckle(s,X.r<2?C.bone:X.s.trim)).translateZ(X.r===0?.318:.324));if(X.r>=3)X.m('belt',gem(s*.55,1.2),X.s.glow,{kind:'glow',at:[0,0,.342],scale:[1,1,.5]});
  /* bedroll across the small of the back */
  if(X.r<3&&pouch>1){const y=-.10;X.m('belt',loft([{y:-.27,rx:.075,rz:.075},{y:.27,rx:.08,rz:.08}],{n:6}),X.r?X.s.shirt:'#a08a5c',{at:[0,y,-.375],rot:[0,0,PI/2+.07]});[-.15,.15].forEach(x=>X.m('belt',loft([{y:-.022,rx:.092,rz:.092},{y:.022,rx:.092,rz:.092}],{n:6}),X.s.leaD,{at:[x,y+x*.07,-.375],rot:[0,0,PI/2+.07]}));}
  [[.262,.18,.72],[-.262,.18,-.72],[-.375,-.05,-1.65]].slice(0,pouch).forEach(([x,z,ry],i)=>{const w=i===2?.15:.17;X.g('belt',group(mesh(box(w,.20,.12,{top:.92}),c,{at:[0,-.115,0],seed:X.sd()}),mesh(box(w+.025,.08,.145,{top:.86}),X.s.leaD,{at:[0,-.035,0]}),mesh(box(.03,.05,.16),X.s.trim,{...metal,at:[0,-.085,0]})).translateX(x).translateZ(z).rotateY(ry));});}
/* coat skirt: panels [angle,width,length] in one go */
function skirt(X,c,P,opt={}){X.hide.add('skirt');P.forEach(([a,w,l,e],i)=>X.m('belt',hang(a,w,l*(a*X.side>.1?1.14:1.03),{y0:-.02,seed:X.sd(),off:i%2*.012,slope:(a>0?1:-1)*(Math.abs(a)>2?-.18:.30),...opt,...(e||{})}),i%2?new THREE.Color(c).multiplyScalar(.86).getStyle():c,{grad:.35,jit:.14}));}
/* front cloth with a row of teeth in the player's colour */
function loin(X,c,len=.56,w=.62,mark=X.accent){const g=[mesh(hang(0,w,len+.06,{n:4,ny:3,torn:.16,pleat:.008,off:-.008,wide:-.15,dip:.06,y0:-.02,seed:X.sd()}),c,{seed:X.sd(),jit:.12,grad:.3})];
  if(mark){const at=(u,y,e=.012)=>{const h=hem(y,e-.008);return [Math.sin(u*w*.42)*h.rx,y-.02,Math.cos(u*w*.42)*h.rz];},y=-len*.62,q=(a,b,c,d)=>[...a,...b,...c,...a,...c,...d];g.push(mesh(geo([...q(at(-.98,y),at(0,y-.035),at(0,y-.085),at(-.98,y-.05)),...q(at(0,y-.035),at(.98,y),at(.98,y-.05),at(0,y-.085)),...q(at(0,y+.16,.014),at(.36,y+.085,.014),at(0,y+.01,.014),at(-.36,y+.085,.014))]),mark,{jit:.1,grad:0}));}
  X.g('belt',swing([0,-.02,.27],{x:-.07,z:.02,one:1,s:1.2,p:1},...g));}
/* torn cape: narrow at the shoulders, wide and ragged below, blown towards the hero's left; a darker, shorter layer lies under it */
function capeSheet(len,w0,w1,{nx=8,ny=5,sweep=.26,z=0,torn=.30,seed=1,holes=2,gold=0}={}){const r=rng(seed),P=[],H=[],K=[];for(let i=0;i<=nx;i++){H.push(len*(1-Math.abs(i/nx-.42)*.30)*(1-(i%2?r()*.06:torn*(.45+r()*.75))));K.push((i%2?-1:1)*(.7+r()*.6));}
  for(let y=0;y<=ny;y++){const v=y/ny;P.push(H.map((h,i)=>{const u=2*i/nx-1,w=w0+(w1-w0)*Math.pow(v,.75);return [u*w+sweep*v*v+(y&&y<ny?(r()-.5)*.05:0),.25-.05*u*u-h*v,-.085-z-.30*v*v-.05*v+K[i]*.042*(.35+v)+u*u*(.15-.06*v)];}));}
  const cut=new Set();for(let k=0;k<holes;k++)cut.add((ny-2)+'_'+(1+Math.floor(r()*(nx-2))));const v=[],tip=[],t=(...p)=>p.forEach(q=>v.push(...q));for(let y=0;y<ny;y++)for(let i=0;i<nx;i++){const a=P[y][i],b=P[y][i+1],c=P[y+1][i+1],d=P[y+1][i],h=cut.has(y+'_'+i);if((i+y)%2){if(!h)t(a,d,b);t(b,d,c);}else{t(a,d,c);if(!h)t(a,c,b);}}
  const L=P[ny],M=P[ny-1],mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f-.012];for(let i=0;i<=nx;i++){const e=mix(L[i],L[i],0),up=mix(L[i],M[i],.30);if(i)tip.push(...e,...up,...mix(L[i],L[i-1],.42));if(i<nx)tip.push(...e,...up,...mix(L[i],L[i+1],.42));}
  /* embroidered hem: two bands of gold along the edge, on both sides of the cloth */
  const hem=[];if(gold)for(let i=0;i<nx;i++)for(const o of [-.02,.02]){const k=(a,b,f)=>{const p=mix(a,b,f);return [p[0],p[1],p[2]+.012+o];},a=k(L[i],M[i],.42),b=k(L[i+1],M[i+1],.42),c=k(L[i+1],M[i+1],.20),d=k(L[i],M[i],.20),e=k(L[i],M[i],.56),f=k(L[i+1],M[i+1],.56),g=k(L[i],M[i],.50),h=k(L[i+1],M[i+1],.50);hem.push(...a,...d,...b,...b,...d,...c,...e,...g,...f,...f,...g,...h);}
  return {g:geo(v),tip:geo(tip),hem:gold?geo(hem):null};}
function cape(X,c,len=1.25,w=1){X.hide.add('scarf');const dk=new THREE.Color(c).multiplyScalar(.62).getStyle(),A=capeSheet(len*1.16,.36*w,.62*w,{seed:X.sd(),holes:X.r>=4?X.r===4?0:1:3,gold:X.r===4,torn:X.r===4?.13:.30}),B=capeSheet(len*.95,.33*w,.66*w,{nx:6,ny:3,z:-.03,sweep:.12,seed:X.sd(),holes:0}),hot=X.r===5,e=(g,k)=>hot?mesh(g.tip,k,{kind:'glow'}):X.r===4?group(mesh(g.tip,C.gold,{jit:.15}),g.hem&&mesh(g.hem,'#e8b84a',{kind:'metal',jit:.16})):null;
  X.g('back',swing([0,.22,-.08],{x:.10,z:.035,y:.05,s:1.1,p:0},mesh(A.g,c,{jit:.15,grad:.42,seed:X.sd()}),e(A,C.ember)),swing([0,.22,-.05],{x:.06,z:.03,s:.95,p:-1.2},mesh(B.g,dk,{jit:.14,grad:.4,seed:X.sd()}),hot?e(B,'#c4381a'):null));
  X.m('torso',arc([{y:.94,rx:.21,rz:.20},{y:.87,rx:.35,rz:.28},{y:.73,rx:.49,rz:.37},{y:.58,rx:.47,rz:.385}],{a0:PI-1.5,a1:PI+1.5,n:6,jag:.04,torn:.10,seed:X.sd()}),c,{jit:.14});}
/* mythic fire: glowing cracks, flames on the shoulders and sparks */
function cracks(X,off=.05,front=true){const G=X.s.glow,b=(p,w=.02)=>X.m('torso',band(p,w,off,.004,1),G,{kind:'glow'});const f=front?0:PI;
  b([[.70,f+.10,.006],[.60,f-.06,.03],[.52,f+.10,.036],[.42,f-.04,.03],[.33,f+.06,.006]]);b([[.52,f+.10,.03],[.57,f+.34,.022],[.52,f+.52,.016],[.58,f+.72,.004]]);b([[.60,f-.06,.028],[.64,f-.32,.02],[.56,f-.50,.016],[.60,f-.70,.004]]);b([[.42,f-.04,.024],[.36,f-.26,.016],[.38,f-.42,.004]]);}
function fire(X,sides=[1,-1],at=[.12,.15,0],s=1){sides.forEach((d,i)=>{const fl=(w,h,c,x,z)=>mesh(spike(w,h,d*.03,5),c,{kind:'glow',at:[x,0,z]}),g=group(fl(.06,.26,C.ember,0,0),fl(.04,.17,'#ffb03a',d*.05,.05),fl(.042,.19,'#ff5a1c',-d*.06,-.03),mesh(spike(.10,.34,d*.05,6),'#ff6a1c',{kind:'haze',at:[0,-.02,0]}));const b=bake(g);b.scale.setScalar(s);const o=group(b);o.position.set(d*at[0],at[1],at[2]);o.rotation.z=-d*.38;o.userData.live=true;X.g('arm'+(d>0?'L':'R'),o);
    X.ticks.push(t=>{o.scale.set(1+Math.sin(t*7+i)*.08,1+Math.sin(t*9.3+i*2)*.16+Math.sin(t*5.1+i)*.10,1);});});
  [0,1].forEach(i=>{const r=X.q,g=bake(group(...[0,1,2,3].map(()=>mesh(gem(.014+r()*.012,1.4),'#ffa040',{kind:'glow',at:[(r()-.5)*1.3,r()*.5,(r()-.5)*.8]}))));const o=group(g);o.userData.live=true;X.g('torso',o);X.ticks.push(t=>{const u=(t*.28+i*.5)%1;o.position.set(Math.sin(t+i*3)*.05,.35+u*.9,0);o.scale.setScalar(Math.sin(u*PI));});});}
const strapAcross=(X,d,c=X.s.lea,off=.045,w=.10)=>{X.m('torso',band([[.80,-d*.62],[.50,-d*.12],[.12,d*.62]],w,off),c);X.m('torso',band([[.80,PI+d*.62],[.45,PI],[.12,PI-d*.62]],w,off),c);const p=on(.50,-d*.12,off+.035);X.g('torso',place3(group(buckle(.055,X.s.met===C.iron?C.brass:X.s.trim)),p,[0,-d*.12,d*.72]));};
const place3=(o,p,r)=>{o.position.set(...p);o.rotation.set(...r);return o;};
/* ---- kinds ---- */
function armor(X){const {r,R,s}=X,t='torso',mail=/hauberk|mail/.test(X.name),brig=/brigandine/.test(X.name),heart=/heartstone/.test(X.name),plateC=R.main,k=r===0?{}:metal,un=['#a9966c','#6c7048','#3a5878','#3a2f55','#8c3b2a','#2a1f24'][r];
  X.m(t,arc(grow(.005),{n:11,tw:1,jag:.025,seed:X.sd()}),mail?R.main2:un,mail?metal:{});
  /* chest and back */
  if(mail)[.80,.66,.52,.38,.24].forEach((y,i)=>{const p=on(y,PI/2,.03),q=on(y-.15,PI/2,.05),z=on(y,0,.035)[2],z2=on(y-.15,0,.055)[2];X.m(t,arc([{y,rx:p[0],rz:z},{y:y-.15,rx:q[0],rz:z2}],{n:16,teeth:.035}),i%2?R.main:R.main2,{...metal,jit:.2});});
  else{const f=[{y:.80,rx:.27,rz:.25},{y:.67,rx:.45,rz:.345,k:.02},{y:.50,rx:.485,rz:.38,k:.07},{y:.34,rx:.385,rz:.325,k:.05,dip:.10},{y:.325,rx:.35,rz:.28,k:.04,dip:.10}];
    X.m(t,arc(f,{a0:-1.42,a1:1.42,n:6}),brig?s.cloth:plateC,brig?{}:k);X.m(t,arc(f.map(q=>({...q,k:0,rz:q.rz-.02})),{a0:PI-1.42,a1:PI+1.42,n:6}),brig?s.cloth:plateC,brig?{}:k);
    [[.33,.335,.262],[.18,.322,.252]].forEach(([y,x,z],i)=>X.m(t,arc([{y,rx:x,rz:z},{y:y-.16,rx:x+.014,rz:z+.03,k:.03,dip:.06}],{n:10}),i?R.main:R.main2,{...k,grad:.3}));
    if(r>=1&&!brig)X.m(t,arc([{y:.40,rx:.434,rz:.360,k:.063,dip:.085},{y:.335,rx:.396,rz:.337,k:.052,dip:.103}],{a0:-1.42,a1:1.42,n:6}),s.trim,metal);
    if(brig)[.68,.56,.44].forEach((y,i)=>[-.85,-.42,.42,.85,PI-.7,PI,PI+.7].forEach(a=>{const p=on(y,a,.075-(Math.abs(a)>2?.0:-.025));X.m(t,plate([[-.055,-.055],[.055,-.055],[.055,.045],[0,.06],[-.055,.045]],.022),i%2?R.main2:R.main,{...metal,at:p,rot:[0,a,0]});}));}
  /* straps, or a jewel in a frame */
  if(r<2){X.m(t,band([[.84,-.55],[.62,-.52]],.085,.07),s.leaD);X.m(t,band([[.84,.55],[.62,.52]],.085,.07),s.leaD);[-1,1].forEach(d=>X.g(t,place3(group(buckle(.045,C.brass)),on(.66,d*.53,.10),[-.1,d*.53,0])));}
  if(r===0&&!mail){X.m(t,arc([{y:.555,rx:.488,rz:.392,k:.06,dip:.06},{y:.40,rx:.445,rz:.372,k:.07,dip:.10}],{a0:-1.15,a1:1.15,n:4}),C.iron,metal);[-.72,-.3,.3,.72].forEach(a=>{const p=on(.46-.06*(1-Math.abs(a)),a,.135-.05*Math.abs(a));X.m(t,gem(.024,1),C.brass,{...metal,at:p});});}
  if(r>=2&&!mail)gemSet(X,t,[0,.545,.445],heart?.115:.045+.012*r,[-.05,0,0]);if(mail&&r>=2){strapAcross(X,X.side,s.lea,.075);}
  if(r>=3&&!mail)[-1,1].forEach(d=>{X.m(t,band([[.68,d*.58,.02],[.60,d*.42,.05],[.56,d*.20,.03]],.04,.085,.02,2),s.trim,metal);X.m(t,band([[.40,d*.95,.015],[.47,d*.60,.045],[.45,d*.24,.02]],.04,.085,.02,2),s.trim,metal);});
  if(r===4)[-2,-1,0,1,2].forEach(i=>X.m(t,plate([[-.022,0],[.022,0],[0,.15-.018*Math.abs(i)]],.02,{bevel:.006}),C.gold,{...metal,at:[i*.045,.60-.012*i*i,.44],rot:[-.32,0,-i*.42]}));
  if(r===5&&!mail)cracks(X,.092);if(r===5&&mail)cracks(X,.085);
  if(r>=1)gorget(X,mail?R.main2:R.main);
  /* arms */
  arms(X,'short',mail?R.main2:un,{torn:mail?.05:.10,...(r>=1&&!mail?{}:{})});const lv=[1,2,2,3,3,3][r];if(r===0){shoulder(X,X.side,2,{c:C.iron,c2:'#666a70',k:metal,trim:s.leaD});shoulder(X,-X.side,1,{c:C.leatherDark,k:{},trim:null,s:.86});}else SD.forEach(([,d])=>shoulder(X,d,lv,{s:[1,.98,1.03,1.05,1.1,1.1][r]}));
  if(r>=1)fores(X,{guard:r>=2,steel:true});
  /* hips: plates over torn cloth */
  belt(X,{pouch:r<2?2:0});const cl=['#a9966c',s.cloth,s.cloth,s.cloth,'#8f3322','#421612'][r];
  skirt(X,mail?R.main2:cl,mail?[[.75,1.25,.50],[-.75,1.25,.50],[2.35,1.45,.52],[-2.35,1.45,.52]]:[[1.25,1.0,.56],[-1.25,1.0,.62],[2.45,1.1,.74],[-2.45,1.1,.68]],mail?{torn:.04,teeth:.05,n:6}:{});loin(X,mail?cl:r===4?s.cloth:cl,r>=2?.68:.58,.6);
  if(!mail||r>=2)[.72,-.72,1.62,-1.62].slice(0,r===0?2:4).forEach((a,i)=>{const pl=(y0,l,o,c)=>X.m('belt',hang(a,.80,l,{y0,ny:2,n:3,torn:0,jag:0,off:o,dip:.05,wide:.10}),c,k);if(r>=2)pl(-.20,.26,.085,R.main2);pl(-.035,.25,.03,plateC);if(r>=1){const h=hem(-.25,.05);X.m('belt',arc([{...h,y:-.245,dip:.05},{...h,y:-.30,rx:h.rx+.012,rz:h.rz+.012,dip:.05}],{a0:a-.45,a1:a+.45,n:3}),s.trim,metal);}});
  if(r>=3)cape(X,CAPE[r],r===4?1.4:1.3,r===4?1.1:1);if(r===5)fire(X);}
const drapeTop=(X,c,rows,o)=>X.m('torso',arc(rows,{n:10,jag:.03,seed:X.sd(),...o}),c,{grad:.4});
function lapels(X,c,w=.085,off=.03,low=.10){[-1,1].forEach(d=>X.m('torso',band([[.86,d*.75],[.62,d*.30],[low,-d*.10]],w,off+(d>0?.012:0)),c));}
function robe(X){const {r,R,s,name}=X,t='torso',is=e=>e.test(name),P=X.m;
  const cl=s.cloth,sk=s.shirt,rich=r>=3;
  if(is(/poncho/)){P(t,arc(grow(.005),{n:11,tw:1,jag:.025,seed:X.sd()}),sk);arms(X,'long',sk);fores(X,{sleeve:sk,guard:r>=2});belt(X,{pouch:3});X.hide.add('scarf');
    const row=[[.91,.24,.22],[.82,.45,.33],[.66,.64,.41],[.52,.75,.47],[.40,.82,.52]],tone=[cl,cl,s.trim,cl],dy=i=>i>=2?[0,.02,.13,.26,.42][i]:0;
    /* two halves, each pointed in the middle: front and back */
    [0,PI].forEach(f=>{for(let i=0;i<4;i++){const a=row[i],b=row[i+1];P(t,arc([{y:a[0],rx:a[1],rz:a[2],dip:dy(i)},{y:b[0],rx:b[1],rz:b[2],dip:dy(i+1)}],{a0:f-PI/2,a1:f+PI/2,n:6,torn:i===3?.15:0,seed:X.sd()}),i===2&&r===0?'#c9b48a':tone[i],{grad:.2,jit:.13});}
      P(t,arc([{y:.66,rx:.655,rz:.425,dip:.13},{y:.64,rx:.68,rz:.44,dip:.14}],{a0:f-PI/2,a1:f+PI/2,n:12,teeth:.055}),s.leaD);const M=5;for(let i=0;i<M;i++){const a=f+(i/(M-1)-.5)*1.9,u=1-Math.abs(i/(M-1)-.5)*1.25;P(t,plate([[-.05,0],[0,-.075],[.05,0],[0,.075]],.014),i%2?X.accent:s.shirt,{at:[Math.sin(a)*.725,.585-.20*u,Math.cos(a)*.465],rot:[-.32*Math.cos(a),a,0]});}});
    drapeTop(X,s.trim,[{y:1.0,rx:.23,rz:.245,z:.02},{y:.93,rx:.29,rz:.29,z:.02},{y:.84,rx:.42,rz:.33},{y:.80,rx:.36,rz:.28}],{n:9,jag:.06});
    skirt(X,sk,[[.95,1.1,.42],[-.95,1.1,.46],[2.5,1.2,.5],[-2.5,1.2,.5]]);loin(X,cl,.5);
    if(r>=2)gemSet(X,t,[0,.80,.36],.05+.008*r,[-.7,0,0]);if(r>=4)[-1,1].forEach(d=>gemSet(X,t,[d*.44,.79,.12],.045,[-.4,d*1.1,0]));if(r===5)fire(X,[1,-1],[.10,.10,0]);return;}
  if(is(/tabard/)){P(t,arc(grow(.005),{n:11,tw:1,jag:.025,seed:X.sd()}),R.main2,metal);[.60,.42,.24].forEach((y,i)=>P(t,arc([{...at2(y,.02)},{...at2(y-.17,.035)}],{n:14,teeth:.03}),i%2?R.main2:R.metal,{...metal,jit:.2}));
    [0,PI].forEach(f=>{P(t,arc([{y:.86,rx:.30,rz:.24},{y:.70,rx:.42,rz:.345},{y:.46,rx:.43,rz:.365},{y:.10,rx:.37,rz:.295}],{a0:f-.72,a1:f+.72,n:4}),cl);[-1,1].forEach(d=>P(t,band([[.80,f+d*.70],[.46,f+d*.68],[.08,f+d*.66]],.045,.075,.014,2),s.trim));});
    emblem(X,.40);arms(X,'short',R.main2,{torn:.05,cuff:s.trim});fores(X,{steel:r>=2,guard:r>=2});belt(X,{pouch:r<2?1:0});
    skirt(X,cl,[[0,1.15,.80,{off:.01}],[PI,1.2,.84]],{wide:.05,torn:.2,n:6});[-1,1].forEach(d=>P('belt',hang(d*1.45,1.0,.40,{torn:.03,teeth:.05,n:6,off:-.02}),R.main2,metal));P('belt',hem2(0,1.12,-.56,.055,.03),s.trim);
    if(r>=1)SD.forEach(([,d])=>shoulder(X,d,Math.min(3,1+(r>>1)),{s:.94}));gorget(X,cl,{k:{},tall:false});if(r>=4)cape(X,CAPE[r],1.3);if(r===5){cracks(X,.09);fire(X);}return;}
  if(is(/apron/)){const lea=r<2?s.lea:r===4?'#8a4a26':s.lea;P(t,arc(grow(.005),{n:11,tw:1,jag:.025,seed:X.sd()}),r===4?C.ivory:sk);arms(X,'short',r===4?C.ivory:sk,{torn:0,fat:.015,cuff:r===4?C.gold:sk});fores(X,{guard:r>=2});
    P(t,arc([{y:.72,rx:.34,rz:.325},{y:.68,rx:.40,rz:.345},{y:.40,rx:.43,rz:.355},{y:.06,rx:.385,rz:.305}],{a0:-.85,a1:.85,n:5}),lea,{grad:.3});[-1,1].forEach(d=>{P(t,band([[.70,d*.62],[.86,d*.95]],.085,.05,.022,3),s.leaD);P(t,band([[.86,PI-d*.95],[.45,PI],[.08,PI+d*.8]],.085,.035),s.leaD);X.g(t,place3(group(buckle(.045,s.met)),on(.67,d*.60,.09),[-.1,d*.6,0]));});
    P(t,arc([{y:.73,rx:.36,rz:.345},{y:.665,rx:.412,rz:.36}],{a0:-.85,a1:.85,n:5}),r>=2?s.trim:s.leaD,r>=2?metal:{});
    /* chest pocket with tools */
    P(t,box(.26,.17,.06),s.leaD,{at:[0,.36,.405],rot:[-.05,0,0]});P(t,box(.035,.20,.035),C.wood,{at:[-.06,.47,.385],rot:[0,0,.1]});P(t,box(.10,.055,.055),s.met,{...metal,at:[-.075,.575,.385],rot:[0,0,.1]});P(t,plate([[-.018,-.1],[.018,-.1],[.025,.08],[0,.15],[-.025,.08]],.02),s.met,{...metal,at:[.06,.48,.385],rot:[0,0,-.15]});
    if(r>=2)[-.42,.42].forEach(a=>P(t,plate([[-.09,-.08],[.09,-.08],[.075,.075],[0,.10],[-.075,.075]],.03,{bevel:.01}),R.main,{...metal,at:on(.565,a,.095),rot:[-.02,a,0]}));if(r>=3)gemSet(X,t,[0,.655,.40],.04+.006*r,[-.1,0,0]);
    belt(X,{pouch:3});skirt(X,lea,[[0,1.35,.80,{torn:.14,n:6,off:.012}],[2.35,1.2,.42],[-2.35,1.2,.46]],{torn:.12});P('belt',hem2(0,1.4,-.60,.05,.03),r>=2?s.trim:s.leaD,r>=2?metal:{});
    if(r>=1)shoulder(X,X.side,r>=3?3:2,r<2?{c:s.lea,c2:s.leaD,k:{},trim:s.leaD}:{});if(r>=3)shoulder(X,-X.side,2,{s:.95});if(r>=2)gorget(X,lea,{k:{},tall:false});if(r===5){cracks(X,.09);fire(X,[X.side]);}return;}
  if(is(/lab coat/)){coat(X,{c:r<2?'#d9cda8':r===4?C.ivory:cl,under:r<2?'#5d6b52':sk,len:.92,cuff:s.lea,lap:r<2?'#c2b48c':s.trim});
    /* belt of potion bottles across the chest */
    const d=X.side;P(t,band([[.78,-d*.70],[.48,-d*.05],[.12,d*.75]],.11,.085),s.lea);const V=['#7fd36a','#ffb347','#6fc3ff','#d27bff'];[[.66,-.45],[.55,-.20],[.42,.10],[.30,.38]].forEach(([y,a],i)=>{const p=on(y,d*a,.14);X.g(t,place3(group(mesh(loft([{y:-.075,rx:.03,rz:.03},{y:-.03,rx:.042,rz:.042},{y:.03,rx:.036,rz:.036},{y:.05,rx:.018,rz:.018}],{n:5}),r===5?['#ff7a2a','#ffb03a'][i%2]:V[(i+X.n)%4],{kind:'glow'}),mesh(box(.034,.035,.034),C.wood,{at:[0,.07,0]})),p,[0,d*a,d*.55]));});
    if(r>=3)cape(X,cl,1.1,.8);if(r===5)fire(X,[1,-1],[.10,.02,0]);return;}
  if(is(/\bgi\b/)){const g=r===0?'#cdbb93':cl;P(t,arc(grow(.012),{n:11,tw:1,jag:.025,seed:X.sd()}),g,{grad:.3});P(t,arc([{y:.90,rx:.13,rz:.215},{y:.72,rx:.17,rz:.318},{y:.50,rx:.05,rz:.318}],{a0:-1.1,a1:1.1,n:2}),C.skin,{jit:.05});lapels(X,r<2?s.leaD:s.trim,.10,.034,.10);
    arms(X,'bare');SD.forEach(([a,d])=>P('arm'+a,arc([{y:.14,rx:.08,rz:.11,x:-d*.09},{y:.07,rx:.20,rz:.205,x:-d*.02},{y:-.10,rx:.275,rz:.25}],{n:7,jag:.05,torn:.13,seed:X.sd()}),g,{grad:.3}));fores(X,{guard:r>=3,wraps:r<3?C.linen:null});if(r>=3)SD.forEach(([a])=>P('arm'+a,arc([{y:-.26,rx:.172},{y:-.32,rx:.165}],{n:7}),s.trim,metal));
    belt(X,{c:r===0?s.leaD:r===4?'#8f3322':s.lea,pouch:0,sash:r>=2?s.trim:r===1?C.linen:null});X.g('belt',...[-.16,.10].map((x,i)=>mesh(cloth(.10,.50+i*.1,{nx:2,ny:4,torn:.2,flare:.3,bow:0,wave:.02,seed:X.sd()}),r===4?'#8f3322':r===0?s.leaD:s.trim,{at:[x,-.05,.32],rot:[-.24,x,x*.8]})));
    skirt(X,g,[[.80,1.35,.50],[-.80,1.35,.55],[2.4,1.4,.58],[-2.4,1.4,.52]]);
    X.hide.add('scarf');drapeTop(X,r<2?s.leaD:s.trim,[{y:.95,rx:.21,rz:.22},{y:.86,rx:.31,rz:.25},{y:.82,rx:.27,rz:.21}],{a0:.75,a1:2*PI-.75,n:8,jag:.02});
    if(r>=1){/* heavy prayer beads */const N=11;for(let i=0;i<N;i++){const a=(i/(N-1)-.5)*2.5,y=.55+.30*Math.pow(Math.abs(a)/1.25,1.7),lit=r>=3&&i%5===0;P(t,gem(i===5?.07:.045+r*.002,1),lit?s.glow:i%2?C.wood:r>=2?s.trim:C.bone,{kind:lit?'glow':'metal',at:on(y,a,.09)});}}
    if(r>=3)shoulder(X,X.side,3);if(r>=4){shoulder(X,-X.side,2);cape(X,CAPE[r],1.2,.9);}if(r===5)fire(X);return;}
  if(is(/tunic/)){P(t,arc(grow(.012),{n:11,tw:1,jag:.025,seed:X.sd()}),cl,{grad:.3});P(t,arc([{y:.90,rx:.12,rz:.215},{y:.74,rx:.13,rz:.318},{y:.55,rx:.02,rz:.33}],{a0:-1.1,a1:1.1,n:2}),sk);[-1,1].forEach(d=>P(t,band([[.88,d*.62],[.74,d*.34],[.50,0]],.055,.04,.02,2),s.trim));if(r<3)[.62,.70].forEach(y=>[-1,1].forEach(d=>P(t,box(.17,.02,.02),C.linen,{at:[0,y,.34],rot:[0,0,d*.45]})));
    arms(X,'short',cl,{fat:.02,torn:.05,cuff:s.trim});fores(X);strapAcross(X,X.side,s.lea,.05,.105);belt(X,{pouch:3});
    skirt(X,cl,[[.72,1.2,.50],[-.72,1.2,.54],[2.35,1.45,.60],[-2.35,1.45,.56]],{torn:.10});[.72,-.72,2.35,-2.35].forEach(a=>P('belt',hem2(a,1.3,-.34,.04,.03),s.trim));loin(X,sk,.52,.5);
    if(r>=1)shoulder(X,X.side,r>=3?3:2,r<2?{c:s.lea,c2:s.leaD,k:{},trim:s.leaD}:{});if(r>=2)gorget(X,s.lea,{k:{},tall:false,open:.45});if(r>=3)shoulder(X,-X.side,2);if(r>=3)gemSet(X,t,[0,.50,.40],.05,[0,0,0]);if(r>=4)cape(X,CAPE[r],1.25);if(r===5){fire(X);}return;}
  /* robe and cloak: layered mage cloth, open skirt, wide sleeves, shoulder mantle */
  const ck=is(/cloak/),in2=r===4?'#9a3e2b':sk;P(t,arc(grow(.012),{n:11,tw:1,jag:.025,seed:X.sd()}),ck?in2:cl,{grad:.3});if(!ck){P(t,arc([{y:.90,rx:.12,rz:.215},{y:.72,rx:.16,rz:.318},{y:.40,rx:.05,rz:.325}],{a0:-1.1,a1:1.1,n:2}),in2);lapels(X,s.trim,.10,.034,.06);}else strapAcross(X,X.side,s.lea,.045);
  arms(X,'long',ck?in2:cl,{fat:.015});fores(X,ck?{sleeve:in2}:{sleeve:cl,wide:.10+r*.006});if(!ck)SD.forEach(([a])=>P('fore'+a,arc([{y:-.335,rx:.225+r*.006},{y:-.385,rx:.245+r*.006}],{n:7}),s.trim,r>=2?metal:{}));
  belt(X,{pouch:r<3?2:1,sash:r===4?C.gold:s.trim});
  skirt(X,ck?in2:cl,ck?[[.8,1.3,.5],[-.8,1.3,.52],[2.4,1.4,.55],[-2.4,1.4,.55]]:[[.86,1.15,.86],[-.86,1.15,.90],[2.4,1.5,.94],[-2.4,1.5,.90]],{torn:.18,n:5});if(!ck)[.86,-.86].forEach(d=>P('belt',band2(d-Math.sign(d)*.60,.80),s.trim));loin(X,in2,.74,.55);
  X.hide.add('scarf');const mk=ck?cl:r===4?'#8f3322':r<2?s.lea:R.main2;
  drapeTop(X,mk,[{y:.93,rx:.23,rz:.235,z:.01},{y:.84,rx:.42,rz:.31},{y:.70,rx:.60,rz:.385},{y:.52,rx:.665,rz:.43}],{n:12,teeth:.09,torn:.05});if(r>=1)P(t,arc([{y:.715,rx:.60,rz:.392},{y:.655,rx:.632,rz:.41}],{n:12}),s.trim,r>=2?metal:{});
  drapeTop(X,ck?cl:s.trim,[{y:X.hood?.95:1.0+(r>2?.03:0),rx:.235+(r>2?.03:0),rz:.25+(r>2?.03:0),z:.02},{y:.90,rx:.25,rz:.25,z:.015},{y:.83,rx:.40,rz:.32}],{a0:.28,a1:2*PI-.28,n:9,jag:.03});
  gemSet(X,t,[0,.80,.36],.045+.009*r,[-.6,0,0]);if(r===0||ck)[-1,1].forEach(d=>P(t,gem(.05,1),s.met,{...metal,at:[d*.17,.80,.33]}));
  if(ck||r>=3)cape(X,ck?cl:CAPE[r],ck?1.45:1.2,ck?1.2:.95);
  if(r>=3&&!ck)[-1,1].forEach(d=>{/* stole with runes */P('belt',hang(d*.36,.26,.70,{n:2,ny:3,torn:.05,off:.03,wide:-.2,seed:X.sd()}),mk);[-.2,-.36,-.52].forEach((y,i)=>{const h=hem(y,.05);P('belt',gem(.028,1.3),s.glow,{kind:'glow',at:[Math.sin(d*.34)*h.rx,y,Math.cos(.34)*h.rz],scale:[1,1,.4]});});});
  if(r===4&&!ck){/* sun disc behind the shoulders */const g=group(mesh(new THREE.TorusGeometry(.40,.022,4,14),C.gold,metal),...[...Array(9)].map((_,i)=>{const a=-.2+(i/8)*(PI+.4);return mesh(plate([[-.035,0],[.035,0],[0,i%2?.15:.24]],.025,{bevel:.008}),i%2?C.gold:s.glow,{kind:i%2?'metal':'glow',at:[Math.cos(a)*.41,Math.sin(a)*.41,0],rot:[0,0,a-PI/2]});}));g.position.set(0,.42,-.16);X.g('back',g);}
  if(r===5){cracks(X,.06);fire(X,[1,-1],ck?[.12,.15,0]:[.10,.02,0]);if(!ck)SD.forEach(([a])=>P('arm'+a,spike(.05,.30),R.main2,{...metal,at:[0,.16,-.08],rot:[-.2,0,a==='L'?-.3:.3]}));}
  if(ck&&r>=2)SD.forEach(([,d])=>shoulder(X,d,r>=4?2:1,{s:1.12}));}
const at2=(y,o)=>({y,rx:on(y,PI/2,o)[0],rz:on(y,0,o)[2]});
const hem2=(a,w,y,h,o)=>{const p=hem(y,o),q=hem(y-h,o);return arc([p,q],{a0:a-w/2*(1+.2*-y),a1:a+w/2*(1+.2*-y),n:5});};
/* vertical trim along a skirt edge at angle a */
const band2=(a,len)=>{const R=[];for(let i=0;i<=3;i++){const y=-.03-len*i/3;R.push({...hem(y,.018),a0:a-.055,a1:a+.055});}return arc(R,{n:1});};
function emblem(X,y){const {r,s}=X,z=on(y,0,.08)[2];if(r>=2)return gemSet(X,'torso',[0,y+.08,z+.02],.05+.01*r,[-.05,0,0]);X.m('torso',plate([[0,-.13],[.05,-.03],[.12,0],[.05,.04],[0,.16],[-.05,.04],[-.12,0],[-.05,-.03]],.02),r?s.trim:s.lea,{at:[0,y+.06,z+.005]});}
/* long open coat: jacket and lab coat */
function coat(X,{c,under,len,cuff,lap}){const {r,s}=X,t='torso',P=X.m,G=(y,g)=>({a0:g,a1:2*PI-g});P(t,arc(grow(.0),{n:11,tw:1,jag:.025,seed:X.sd()}),under);[.62,.46,.30].forEach(y=>P(t,gem(.026,1),s.trim,{...metal,at:on(y,0,.015)}));
  P(t,arc([{y:.87,rx:.27,rz:.22,...G(0,.55)},{y:.70,rx:.475,rz:.335,...G(0,.42)},{y:.48,rx:.468,rz:.36,...G(0,.36)},{y:.29,rx:.395,rz:.315,...G(0,.33)},{y:.10,rx:.348,rz:.284,...G(0,.30)},{y:-.02,rx:.355,rz:.28,...G(0,.30)}],{n:10,jag:.022,seed:X.sd()}),c,{grad:.35});
  [-1,1].forEach(d=>{P(t,arc([{y:.90,rx:.24,rz:.245,a0:d*.40,a1:d*.95},{y:.74,rx:.42,rz:.375,a0:d*.30,a1:d*.98},{y:.60,rx:.47,rz:.40,a0:d*.30,a1:d*.80},{y:.22,rx:.40,rz:.335,a0:d*.28,a1:d*.34}],{n:2}),lap);
    P(t,box(.17,.13,.04),lap,{at:on(.27,d*.80,.085),rot:[.12,d*.8,0]});});
  arms(X,'long',c,{fat:.02});fores(X,{sleeve:c,cuff,guard:r>=2});belt(X,{pouch:r<3?2:1});
  skirt(X,c,[[1.05,1.25,len],[-1.05,1.25,len+.05],[2.50,1.15,len+.06,{fl:.05}],[-2.50,1.15,len,{fl:.05}]],{torn:.2,n:5});[1,-1].forEach(d=>P('belt',band2(d*.44,len*.72),lap));loin(X,under,.5,.5);
  gorget(X,lap,{k:{},open:.5,tall:true,trim:r>=2?s.trim:s.leaD});}
/* fur or wool ruff */
function ruff(X,c,s=1){X.hide.add('scarf');[[.95,.23,.24,.34],[.86,.33,.29,.47]].forEach(([y,x,z,b],i)=>X.m('torso',arc([{y:y+.04,rx:x-.01,rz:z,z:.02},{y,rx:x+.08*s,rz:z+.05*s},{y:y-.10,rx:b*s+.02,rz:(b-.10)*s+.02}],{n:12,teeth:.06,torn:.04,jag:.05,seed:X.sd()}),c,{jit:.2,grad:.45}));}
function vest(X){const {r,R,s}=X,t='torso',P=X.m,c=r===4?'#8a4a26':r===0?s.lea:r===1?'#66482f':s.lea,fur=['#a08a62','#6e6350','#d6cdb8','#4b3b66','#f3ead2','#3a2520'][r];
  P(t,arc(grow(.0),{n:11,tw:1,jag:.025,seed:X.sd()}),r===4?C.ivory:s.shirt);P(t,arc([{y:.86,rx:.28,rz:.225,a0:.6,a1:2*PI-.6},{y:.70,rx:.47,rz:.335,a0:.40,a1:2*PI-.40},{y:.48,rx:.47,rz:.362,a0:.24,a1:2*PI-.24},{y:.29,rx:.395,rz:.315,a0:.19,a1:2*PI-.19},{y:.10,rx:.348,rz:.284,a0:.16,a1:2*PI-.16},{y:-.04,rx:.355,rz:.28,a0:.2,a1:2*PI-.2}],{n:10,jag:.022,seed:X.sd()}),c,{grad:.35});
  [-1,1].forEach(d=>P(t,band([[.80,d*.56],[.46,d*.25],[.12,d*.17]],.06,.062,.018,2),r>=2?s.trim:s.leaD,r>=2?metal:{}));[.44,.30,.16].forEach(y=>{P(t,box(.24,.035,.025),s.leaD,{at:on(y,0,.075),rot:[0,0,0]});P(t,box(.055,.055,.035),s.met,{...metal,at:on(y,.0,.08)});});
  /* pockets, or riveted plates on better ones */
  [-1,1].forEach(d=>{if(r<2){P(t,box(.17,.14,.045),s.leaD,{at:on(.50,d*.70,.075),rot:[0,d*.7,0]});P(t,box(.185,.05,.06),s.lea,{at:on(.565,d*.70,.08),rot:[0,d*.7,0]});}else [[.58,.70],[.40,.78]].forEach(([y,a],i)=>P(t,plate([[-.10,-.08],[0,-.11],[.10,-.08],[.10,.08],[-.10,.08]],.03,{bevel:.01}),i?R.main2:R.main,{...metal,at:on(y,d*a,.085),rot:[i?.12:0,d*a,0]}));P(t,box(.15,.12,.045),s.leaD,{at:on(.20,d*.85,.075),rot:[.12,d*.85,0]});});
  arms(X,'bare');SD.forEach(([a,d])=>{P('arm'+a,arc([{y:.13,rx:.09,rz:.12,x:-d*.08},{y:.05,rx:.195,rz:.20,x:-d*.02},{y:-.05,rx:.225,rz:.22}],{n:7,jag:.05,torn:.07,seed:X.sd()}),c);P('arm'+a,arc([{y:-.24,rx:.166},{y:-.33,rx:.155}],{n:7,jag:.03,seed:X.sd()}),d===X.side?X.accent:C.linen);});fores(X);
  if(r>=1)ruff(X,fur,.92+r*.03);if(r===0)strapAcross(X,X.side,s.leaD,.085);belt(X,{pouch:3});skirt(X,c,[[1.15,1.15,.40],[-1.15,1.15,.44],[2.45,1.2,.52],[-2.45,1.2,.48]],{torn:.14});loin(X,r===4?C.ivory:s.shirt,.52,.55);
  if(r>=2)shoulder(X,X.side,r>=4?3:2);if(r>=3)shoulder(X,-X.side,r>=4?3:2,{s:.95});if(r>=3)gemSet(X,t,[0,.655,.40],.04+.006*r,[-.1,0,0]);
  if(r>=3)cape(X,CAPE[r],r===3?.95:1.2,.9);if(r===5){cracks(X,.09);fire(X);}}
function jacket(X){const {r,R,s}=X,c=['#6e4830','#5d5a38','#3b5578','#4a3570',C.ivory,'#2c2229'][r],lap=[C.leatherDark,'#3f3f28',s.trim,'#2f2349','#a8803a','#6a241a'][r];coat(X,{c,under:r===5?'#1b161c':r===4?'#8c3526':r===0?C.linen:s.shirt,len:.80+r*.02,cuff:lap,lap});
  /* storm flaps over the shoulders */
  [0,PI].forEach(f=>{if(r<3)X.m('torso',arc([{y:.87,rx:.33,rz:.27,a0:f-1.45,a1:f+1.45},{y:.70,rx:.50,rz:f?.375:.385},{y:.54,rx:.49,rz:f?.40:.40}],{a0:f?f-1.4:.62,a1:f?f+1.4:1.35,n:f?6:2,torn:.07,seed:X.sd()}),f?new THREE.Color(c).multiplyScalar(.85).getStyle():c);});
  SD.forEach(([a,d])=>{const j='arm'+a;if(r<2||(r===2&&d!==X.side)){X.m(j,arc([{y:.16,rx:.08,rz:.12,x:-d*.10},{y:.10,rx:.20,rz:.21,x:-d*.03},{y:-.04,rx:.262,rz:.255},{y:-.15,rx:.275,rz:.265}],{n:7,jag:.05,torn:.08,seed:X.sd()}),c);X.m(j,box(.11,.035,.17),lap,{at:[d*.06,.15,0],rot:[0,0,-d*.5]});X.m(j,gem(.032,.8),s.trim,{...metal,at:[d*.13,.135,0]});}else shoulder(X,d,r>=4?3:2);X.m(j,arc([{y:-.35,rx:.192},{y:-.40,rx:.185}],{n:7}),lap);});
  if(r<3){X.m('torso',band([[.20,PI-.75],[.17,PI],[.20,PI+.75]],.075,.055,.022,3),lap);[-1,1].forEach(d=>X.m('torso',gem(.034,.9),s.trim,{...metal,at:on(.19,PI+d*.62,.085)}));X.m('torso',band([[.52,PI],[.20,PI]],.03,.05,.014,2),lap);}
  if(r<=2)strapAcross(X,X.side,s.lea,.095,.09);if(r>=3)[-1,1].forEach(d=>[.52,.38].forEach(y=>X.m('torso',band([[y,d*.20],[y+.03,d*.62]],.035,.10,.018,2),s.trim,metal)));if(r>=3)gemSet(X,'torso',[0,.70,.39],.045+.007*r,[-.2,0,0]);
  if(r>=3)cape(X,CAPE[r],1.15,.9);if(r===5)fire(X);}
/* arena jersey: padded team colours with a bold chest band, striped sleeves and shoulder guards */
function jersey(X){const {r,R,s}=X,t='torso',P=X.m,c=r===0?['#8a4a34','#5a6440','#4f6478','#8d7a55'][X.n%4]:s.cloth,b=r===0?C.linen:r===3?'#cfc6e0':r===4?'#8f3322':r===5?'#8a2f1c':C.bone;
  P(t,arc(grow(.014),{n:11,tw:1,jag:.025,seed:X.sd()}),c,{grad:.3});/* chevron band and side panels */[0,PI].forEach(f=>{P(t,arc([{...at2(.62,.035),dip:.16},{...at2(.47,.04),dip:.16}],{a0:f-PI/2,a1:f+PI/2,n:6}),b);P(t,arc([{...at2(.425,.035),dip:.16},{...at2(.38,.038),dip:.16}],{a0:f-PI/2,a1:f+PI/2,n:6}),r>=2?s.trim:b,r>=2?metal:{});});
  [-1,1].forEach(d=>P(t,band([[.88,d*.62],[.76,d*.36],[.62,0]],.06,.045,.02,2),r>=2?s.trim:s.leaD));P(t,arc([{y:.90,rx:.12,rz:.215},{y:.78,rx:.13,rz:.315},{y:.66,rx:.02,rz:.335}],{a0:-1.1,a1:1.1,n:2}),C.linen);[.70,.77].forEach(y=>[-1,1].forEach(d=>P(t,box(.14,.018,.02),s.leaD,{at:[0,y,.345],rot:[0,0,d*.42]})));
  arms(X,'short',c,{fat:.03,torn:.05});SD.forEach(([a,d])=>{P('arm'+a,arc([{y:-.13,rx:.245},{y:-.18,rx:.25}],{n:7}),b);P('arm'+a,arc([{y:-.22,rx:.252},{y:-.27,rx:.258}],{n:7}),b);if(r<2)P('arm'+a,arc([{y:-.36,rx:.15},{y:-.42,rx:.145}],{n:7}),X.accent);});fores(X);
  /* padded, laced shoulder guards */
  const g=r<2?{c:s.lea,c2:s.leaD,k:{},trim:r?s.trim:s.leaD}:{};shoulder(X,X.side,[1,2,2,3,3,3][r],g);shoulder(X,-X.side,[1,1,2,2,3,3][r],{...g,s:.94});[-1,1].forEach(d=>P(t,band([[.83,d*1.0],[.70,d*.72]],.12,.05,.03,2),r<2?s.lea:R.main2,r<2?{}:metal));
  belt(X,{pouch:r<2?2:0,sash:b});skirt(X,c,[[.78,1.3,.42],[-.78,1.3,.46],[2.35,1.45,.50],[-2.35,1.45,.46]],{torn:.09});[.78,-.78,2.35,-2.35].forEach(a=>P('belt',hem2(a,1.3,-.27,.055,.03),b));loin(X,b,.50,.42,null);
  if(r>=2)gorget(X,r===4?C.ivory:s.lea,{k:{},tall:false,open:.4});else{X.hide.add('scarf');drapeTop(X,s.lea,[{y:.96,rx:.215,rz:.225},{y:.86,rx:.31,rz:.25},{y:.82,rx:.27,rz:.22}],{a0:.55,a1:2*PI-.55,n:8});}
  if(r>=2)gemSet(X,t,[0,.42,.385],.05+.01*r,[0,0,0]);if(r>=3)cape(X,CAPE[r],r===3?1:1.25,.85);if(r===5){cracks(X,.062);fire(X);}}
/* wanderer's hooded wool coat: the hood lies on the shoulders */
function hoodie(X){const {r,R,s}=X,t='torso',P=X.m,c=[X.q()<.5?'#7a6248':'#6b6a4c',s.cloth,'#41608a','#543d80',C.ivory,'#30262d'][r],d2=new THREE.Color(c).multiplyScalar(.72).getStyle(),lin=[C.linen,'#b9955c','#cfc3a4','#2f2349','#8f3322','#7a2a1a'][r];
  P(t,arc(grow(.03),{n:11,tw:1,jag:.025,seed:X.sd()}),c,{grad:.35});P(t,arc([{y:.10,rx:.375,rz:.292},{y:.03,rx:.392,rz:.31},{y:-.06,rx:.375,rz:.295}],{n:10,jag:.02,seed:X.sd()}),d2);
  /* belly pocket, stitched on */
  P(t,arc([{y:.36,rx:.33,rz:.39,a0:-.36,a1:.36},{y:.24,rx:.375,rz:.375,a0:-.62,a1:.62},{y:.09,rx:.395,rz:.335,a0:-.72,a1:.72}],{n:4}),r<2?s.lea:d2);[-1,1].forEach(d=>P(t,band([[.34,d*.36],[.24,d*.62],[.12,d*.70]],.032,.095,.014,1),r>=2?s.trim:s.leaD,r>=2?metal:{}));
  if(r<2){P(t,plate([[-.09,-.08],[.08,-.09],[.09,.07],[-.07,.09]],.016),X.q()<.5?C.olive:C.rust,{at:on(.52,X.side*.85,.045),rot:[0,X.side*.85,.2]});}
  /* fallen hood: thick rolled rim, lining inside and a pointed bag on the back */
  X.hide.add('scarf');const hd=X.hood?.08:0;P(t,arc([{y:1.08-hd,rx:.255,rz:.27,z:-.01,dip:.25-hd},{y:1.06-hd,rx:.335,rz:.33,z:-.02,dip:.24-hd},{y:.93-hd*.5,rx:.42,rz:.39,z:-.03,dip:.17},{y:.75,rx:.44,rz:.345,dip:.06}],{n:12,jag:.045,seed:X.sd()}),c,{jit:.15,grad:.35});P(t,arc([{y:.90,rx:.15,rz:.17,z:.0,dip:.10},{y:1.082-hd,rx:.25,rz:.265,z:-.01,dip:.25-hd},{y:1.076-hd,rx:.285,rz:.293,z:-.012,dip:.245-hd}],{n:12}),lin);
  P(t,loft([{y:.34,rx:.02,rz:.02,z:-.50},{y:.52,rx:.14,rz:.07,z:-.44},{y:.74,rx:.27,rz:.14,z:-.35},{y:.93-hd,rx:.27,rz:.12,z:-.27}],{n:7,rot:.2,jag:.05,seed:X.sd()}),d2,{jit:.15});
  [-1,1].forEach(d=>{P(t,band([[.82,d*.26],[.56,d*.20]],.026,.10,.02,2),lin);P(t,loft([{y:-.05,rx:.022,rz:.022},{y:.0,rx:.03,rz:.03},{y:.03,rx:.012,rz:.012}],{n:5}),r>=2?s.trim:C.bone,{...metal,at:on(.53,d*.20,.13)});});
  arms(X,'long',c,{fat:.03});SD.forEach(([a])=>P('arm'+a,arc([{y:-.36,rx:.20},{y:-.43,rx:.192}],{n:7,jag:.04,seed:X.sd()}),d2));fores(X,{sleeve:c,cuff:d2});
  belt(X,{pouch:r<3?3:1});skirt(X,c,[[.85,1.25,.44],[-.85,1.25,.48],[2.4,1.4,.54],[-2.4,1.4,.50]],{torn:.15});loin(X,lin,.48,.5);
  if(r>=1)shoulder(X,X.side,[0,2,2,3,3,3][r],r<2?{c:s.lea,c2:s.leaD,k:{},trim:s.leaD}:{});if(r>=3)shoulder(X,-X.side,2,{s:.98});
  if(r>=2){P(t,band([[.62,-1.35],[.50,-.7],[.47,0],[.50,.7],[.62,1.35]],.075,.055,.022,2),s.lea);gemSet(X,t,[0,.475,.42],.04+.008*r,[0,0,0]);}
  if(r>=3)cape(X,CAPE[r],1.1,.95);if(r===5){cracks(X,.062);fire(X);}}
/* rough laced shirt with a leather harness */
function tee(X){const {r,R,s}=X,t='torso',P=X.m,c=[X.q()<.5?C.linen:'#a89a72',s.cloth,'#5b7fa8','#5b4289',C.ivory,'#3a2d33'][r],w=[C.leather,s.lea,s.lea,s.lea,'#8a4a26',s.lea][r];
  P(t,arc(grow(.012),{n:11,tw:1,jag:.025,seed:X.sd()}),c,{grad:.4});P(t,arc([{y:.90,rx:.12,rz:.215},{y:.72,rx:.14,rz:.318},{y:.50,rx:.02,rz:.328}],{a0:-1.1,a1:1.1,n:2}),C.skin,{jit:.05});[-1,1].forEach(d=>P(t,band([[.88,d*.62],[.72,d*.34],[.46,0]],.05,.034,.018,2),r>=2?s.trim:new THREE.Color(c).multiplyScalar(.7).getStyle()));[.56,.64,.72].forEach(y=>P(t,box(.10+(y-.5)*.45,.018,.02),s.leaD,{at:[0,y,.345],rot:[0,0,(y*100%2?1:-1)*.35]}));
  P(t,plate([[-.09,-.07],[.08,-.08],[.09,.07],[-.08,.08]],.014),r<2?C.olive:s.trim,{at:on(.30,-X.side*.62,.03),rot:[.12,-X.side*.62,.15]});
  arms(X,'short',c,{fat:.02,torn:.13});SD.forEach(([a,d])=>{if(d===X.side)P('arm'+a,arc([{y:-.35,rx:.152},{y:-.44,rx:.142}],{n:7,jag:.04,seed:X.sd()}),r?X.accent:C.rust);});fores(X);
  strapAcross(X,X.side,w,.045,.10);if(r>=1){strapAcross(X,-X.side,s.leaD,.065,.075);P(t,band([[.30,-PI],[.30,-PI/2],[.30,0],[.30,PI/2],[.30,PI]],.075,.03,.02,2),w);}
  belt(X,{pouch:3});skirt(X,c,[[.8,1.3,.38],[-.8,1.3,.43],[2.4,1.4,.50],[-2.4,1.4,.44]],{torn:.17});loin(X,r===0?'#8d7a55':r===4?'#8f3322':s.shirt,.48,.45);
  if(r>=1)shoulder(X,X.side,[0,1,2,3,3,3][r],r<2?{c:w,c2:s.leaD,k:{},trim:s.leaD}:{});if(r>=3)shoulder(X,-X.side,2,{s:.96});if(r>=2)gorget(X,w,{k:{},tall:false,open:.45});if(r>=2)gemSet(X,t,[0,.46,.40],.045+.009*r,[0,0,0]);
  if(r>=3)cape(X,CAPE[r],1.05,.85);if(r===5){cracks(X,.05);fire(X);}}
const MAKE={armor,robe,vest,jacket,jersey,hoodie,tee};
/* legendary gets its wings, suns and golden dust from legend.js */
export function build(o){return (o.r|0)===4?gild("chest",make(o),o):make(o);}
function make(o){const X=kitOf(o),k=/heartstone/.test(X.name)?'armor':MAKE[o.kind]?o.kind:'armor';MAKE[k](X);if(!X.hide.has('scarf'))kerchief(X);return {add:X.add,hide:[...X.hide],tick:X.ticks.length?t=>X.ticks.forEach(f=>f(t)):undefined};}
