/* trinket pieces, drawn 2-3 times too big so they read on a phone. build({kind,r,name,seed,colors,eq}) -> {add:{joint:[..]}, hide:[], tick(t)}
   Pendants hang on the chest (torso z about .49), belt charms on the hero's left hip, orb and sigil float by the left shoulder. aura(eq): full-body effect for a strong set. */
import {THREE,C,rng,loft,geo,plate,box,gem,rock,ring,mesh as kitMesh,group,place,bake} from '../kit.js';
export const KINDS=['amulet','ring','watch','coin','medal','compass','hourglass','key','bookmark','wristband','orb','sigil'];
/* body = the trinket's own material, edge = its trim, face = dials and inlays, dark = recesses, gem = stone colour, lit = the stone gives light */
const PAL=[
 {body:'#8f6a42',edge:'#5f4226',face:'#d9c7a0',dark:'#3a281a',gem:'#5f9c90',cord:'#7d4d2c',k:'matte'},
 {body:'#8d9398',edge:'#6b4a2c',face:'#dccfae',dark:'#33383c',gem:'#6fa05a',cord:C.leatherDark,k:'metal'},
 {body:'#cf9f48',edge:'#aebfcb',face:'#eadfc2',dark:'#26405c',gem:'#4f9fe0',cord:'#b98c40',k:'metal'},
 {body:'#a59bc4',edge:'#5b437f',face:'#d6c8f0',dark:'#2c2144',gem:'#b978ff',cord:'#8f86a8',k:'metal',lit:1},
 {body:'#eab546',edge:C.ivory,face:'#fff0c6',dark:'#8c3b2a',gem:'#ffd35a',cord:'#dca63c',k:'metal',lit:1},
 {body:'#3a2f3a',edge:'#8a3a20',face:'#ff9a3c',dark:'#17131b',gem:C.ember,cord:'#4a3a42',k:'metal',lit:1}];
const T=Math.PI*2;
/* the kit's glow is one flat colour; here every facet of a glowing stone still catches the light, so it reads as cut */
function mesh(g,color,o={}){const m=kitMesh(g,color,o);if(o.kind!=='glow')return m;const n=m.geometry.attributes.normal,c=m.geometry.attributes.color;for(let i=0;i<c.count;i++){const d=Math.max(0,-n.getX(i)*.5+n.getY(i)*.55+n.getZ(i)*.67),f=.50+.62*d,w=Math.max(0,d-.86)*2.2;c.setXYZ(i,c.getX(i)*f+w*.5,c.getY(i)*f+w*.5,c.getZ(i)*f+w*.5);}return m;}
/* ---- shapes ---- */
const star=(n,R,r,rot=Math.PI/2)=>Array.from({length:n*2},(_,i)=>{const a=rot+i/(n*2)*T,q=i%2?r:R;return[Math.cos(a)*q,Math.sin(a)*q];});
const poly=(n,R,rot=Math.PI/2)=>Array.from({length:n},(_,i)=>[Math.cos(rot+i/n*T)*R,Math.sin(rot+i/n*T)*R]);
/* cut like a jewel: outline (counter-clockwise) rising to a middle point, flat behind */
function cut(p,h,back=.02,c=[0,0]){const v=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];v.push(a[0],a[1],0,b[0],b[1],0,c[0],c[1],h,b[0],b[1],0,a[0],a[1],0,c[0],c[1],-back);});return geo(v);}
/* coin shape facing +z, with a bevelled rim */
function disc(R,d,n=10,lip=.86){return loft([{y:-d/2,rx:R*.94,rz:R*.94},{y:d*.1,rx:R,rz:R},{y:d/2,rx:R*lip,rz:R*lip}],{n,rot:T/n/2}).rotateX(Math.PI/2);}
/* soft light: bright in the middle, nothing at the rim. Own material: it adds light without touching the canvas alpha, so no dark disc shows on the page behind */
let LIGHT=null;const light=()=>LIGHT||(LIGHT=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor}));
function halo(R,color,power=1,at){const n=10,v=[],k=[],P=[[0,1],[.32,.42],[.66,.09],[1,0]],put=(a,j)=>{v.push(Math.cos(a)*R*P[j][0],Math.sin(a)*R*P[j][0],0);k.push(P[j][1]);};
  for(let i=0;i<n;i++){const a=i/n*T,b=(i+1)/n*T;put(a,0);put(a,1);put(b,1);for(let j=1;j<3;j++){put(a,j);put(a,j+1);put(b,j+1);put(a,j);put(b,j+1);put(b,j);}}
  const m=kitMesh(geo(v),color,{kind:'haze',at});m.material=light();m.userData.live=true;const c=m.geometry.attributes.color,q=new THREE.Color(color).multiplyScalar(power*.6);k.forEach((f,i)=>c.setXYZ(i,q.r*f,q.g*f,q.b*f));return m;}
const path=(p,n)=>new THREE.CatmullRomCurve3(p.map(a=>new THREE.Vector3(...a)),false,'centripetal').getSpacedPoints(n);
function cord(p,R,n,color){const q=path(p,n),v=[],R4=q.map((a,i)=>{const d=q[Math.min(n,i+1)].clone().sub(q[Math.max(0,i-1)]).normalize(),s=new THREE.Vector3(0,0,1).cross(d);if(s.lengthSq()<.02)s.set(1,0,0);s.normalize();const u=d.clone().cross(s);return[0,1,2,3].map(k=>a.clone().addScaledVector(s,R*[1,0,-1,0][k]).addScaledVector(u,R*[0,1,0,-1][k]));});
  for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=R4[i][k],b=R4[i][(k+1)%4],c=R4[i+1][(k+1)%4],d=R4[i+1][k];[a,b,c,a,c,d].forEach(w=>v.push(w.x,w.y,w.z));}return mesh(geo(v),color,{jit:.14,grad:.1});}
/* leather cord for simple finds, a real chain from rare up; gem beads every few links on the best */
function line(p,r,{size=1}={}){const P=PAL[r];let len=0;const q=path(p,24);for(let i=1;i<q.length;i++)len+=q[i].distanceTo(q[i-1]);
  if(r<2)return[cord(p,.021*size,Math.max(4,Math.round(len/.13)),P.cord),...(r?path(p,Math.max(3,Math.round(len/.26))).slice(1,-1).map(a=>mesh(gem(.034*size,1),P.body,{kind:'metal',at:a.toArray()})):[])];
  const n=Math.max(3,Math.round(len/(.062*size))),L=path(p,n),o=new THREE.Object3D(),out=[];
  for(let i=0;i<n;i++){const a=L[i],b=L[i+1],bead=r>2&&i%6===3;o.position.copy(a).lerp(b,.5);o.up.set(0,0,1);o.lookAt(b);o.rotateZ(i%2?Math.PI/2:0);const m=mesh(new THREE.OctahedronGeometry(1,0),bead?P.gem:i%2&&r===5?P.edge:P.cord,{kind:bead?'glow':'metal',seed:i,grad:0,jit:.16,scale:bead?[.026*size,.026*size,.034*size]:[.031*size,.014*size,.042*size]});m.position.copy(o.position);m.quaternion.copy(o.quaternion);out.push(m);}return out;}
/* ---- moving bits: an outer group that stays put (kit: userData.live) around an inner one that moves ---- */
function live(kids,at,rot){const i=bake(group(kids)),o=group(i);o.userData.live=true;place(o,at,rot);return{o,i};}
function flames(ticks,at,n,w,h,seed,arc=0){const q=rng(seed),k=[];for(let i=0;i<n;i++){const x=n>1?(i/(n-1)-.5)*w:0,s=(.75+q()*.5)*(1-Math.abs(x)/w*.7);[[1,'#ff6a1c',0],[.55,'#ffc24a',.012]].forEach(([z,c,f])=>k.push(mesh(loft([{y:0,rx:.032*z,rz:.026*z},{y:h*.34*s*z,rx:.040*z,rz:.03*z,x:.012},{y:h*s*z,rx:.002,rz:.002,x:-.02+q()*.05}],{n:4,rot:q()*2}),c,{kind:'glow',at:[x,arc*x*x,f]})));}
  const f=live(k,at);ticks.push(t=>{const a=Math.sin(t*9+seed%7),b=Math.sin(t*5.3+seed%5);f.i.scale.set(1+b*.05,1+a*.13+b*.08,1);f.i.rotation.z=b*.06;});return f.o;}
/* what surrounds a round piece of radius R: the higher the rarity, the richer the outline */
function setting(r,R,ticks,seed){const P=PAL[r],o=[];
  if(r===0)o.push(mesh(box(.05,.09,.075),P.edge,{at:[0,R*.96,0]}));
  if(r===1)[.785,2.356,3.927,5.498].forEach(a=>o.push(mesh(gem(.036,1),P.body,{kind:'metal',at:[Math.cos(a)*R,Math.sin(a)*R,.02]})));
  if(r===2)o.push(mesh(cut(star(4,R*1.42,R*.86),.02,.03),P.edge,{kind:'metal',at:[0,0,-.02]}));
  if(r===3)[-2.75,-2.2,-1.571,-.94,-.39].forEach((a,i)=>{const l=[.7,.95,1.35,.95,.7][i];o.push(mesh(new THREE.OctahedronGeometry(.04,0).scale(1,2.1*l,1),i%2?P.edge:P.gem,{kind:i%2?'metal':'glow',at:[Math.cos(a)*R*1.12,Math.sin(a)*R*1.12,-.005],rot:[0,0,a-Math.PI/2]}));});
  if(r===4){o.push(mesh(cut(star(12,R*1.5,R*1.02),.03,.03),P.body,{kind:'metal',at:[0,0,-.025],jit:.14}),mesh(cut(star(4,R*1.72,R*.7),.02,.03),P.edge,{at:[0,0,-.035]}));}
  if(r===5){const q=rng(seed);o.push(mesh(cut(Array.from({length:14},(_,i)=>{const a=Math.PI/2+i/14*T,l=i%2?.95:1.32+q()*.28;return[Math.cos(a)*R*l,Math.sin(a)*R*l];}),.03,.04),P.dark,{kind:'metal',at:[0,0,-.03],jit:.2}),mesh(ring(R*1.03,.014,{n:12,m:3}),P.gem,{kind:'glow',at:[0,0,.012]}),flames(ticks,[0,R*.72,-.045],5,R*1.7,R*1.25,seed,-1.6));}
  if(r>2)o.push(halo(R*2.3,P.gem,r===3?.55:.65,[0,0,-.055]));return o;}
/* ---- pendants (origin = the ring they hang on) ---- */
const eyelet=(P,k)=>mesh(ring(.038,.013,{n:6,m:3}),P.body,{kind:k||P.k});
function amulet({r,name,seed},ticks){const P=PAL[r],q=rng(seed),n=(name||'').toLowerCase(),k=P.k,g=P.lit?'glow':'metal',o=[eyelet(P)],c=(kids,y)=>o.push(place(group(kids),[0,y,0]));
  if(/\beye\b/.test(n)){const lid=[[.21,0],[.10,.10],[0,.13],[-.10,.10],[-.21,0],[-.10,-.10],[0,-.13],[.10,-.10]];c([...setting(r,.145,ticks,seed),mesh(cut(lid.map(a=>[a[0]*1.12,a[1]*1.2]),.045,.03),P.body,{kind:k}),mesh(cut(lid.map(a=>[a[0]*.86,a[1]*.84]),.03,.01),P.lit?P.face:C.ivory,{at:[0,0,.030],kind:r===5?'glow':'matte'}),mesh(disc(.068,.03,8),r===5?'#c22f10':P.gem,{at:[0,0,.066],kind:g}),mesh(cut([[.018,0],[0,.056],[-.018,0],[0,-.056]],.02),'#120c10',{at:[0,0,.084]})],-.19);return o;}
  if(/anchor/.test(n)){const B=r===5?'#75616f':P.body;c([mesh(box(.055,.40,.055,{top:.8}),B,{kind:k}),mesh(box(.24,.045,.05),P.edge,{kind:k,at:[0,.12,0]}),mesh(plate([[-.20,-.04],[-.235,-.13],[-.13,-.22],[0,-.265],[.13,-.22],[.235,-.13],[.20,-.04],[.15,-.10],[.09,-.165],[0,-.19],[-.09,-.165],[-.15,-.10]],.06,{bevel:.012}),B,{kind:k}),...[-1,1].map(s=>mesh(gem(.055,1.5),P.edge,{kind:k,at:[s*.205,-.05,0],rot:[0,0,s*.25]})),mesh(gem(.05,1.3),P.gem,{kind:g,at:[0,.005,.04]}),...(r>2?[halo(.34,P.gem,.6,[0,-.05,-.05]),mesh(box(.016,.24,.02),P.gem,{kind:'glow',at:[0,-.09,.034]}),...[-1,1].map(i=>mesh(box(.016,.13,.02),P.gem,{kind:'glow',at:[i*.085,-.200,.030],rot:[0,0,i*-1.03]}))]:[]),...(r===5?[flames(ticks,[-.205,.0,0],1,.1,.16,seed),flames(ticks,[.205,.0,0],1,.1,.16,seed+3)]:[])],-.26);return o;}
  if(/chain/.test(n)){[0,1,2].forEach(i=>o.push(mesh(ring(.085,.026,{n:8,m:4}).scale(.74,1.15,1),i===1?P.edge:P.body,{kind:'metal',at:[i===2?.012:0,-.10-i*.125,0],rot:[0,i===1?.95:.12,i===2?.12:0],seed:i})));o.push(mesh(gem(.045,1.4),P.gem,{kind:g,at:[0,-.35,.05]}));if(r>2)o.push(halo(.32,P.gem,.6,[0,-.25,-.06]));if(r===5)o.push(flames(ticks,[0,-.30,-.02],3,.18,.2,seed));return o;}
  if(/charm/.test(n)){/* four-leaf clover */const leaf=[[0,0],[.075,.045],[.10,.105],[.06,.145],[0,.115],[-.06,.145],[-.10,.105],[-.075,.045]];c([...(r>1?setting(r,.12,ticks,seed):[]),...[0,1,2,3].map(i=>mesh(cut(leaf,.045,.02,[0,.08]),i%2?P.gem:new THREE.Color(P.gem).multiplyScalar(.8),{kind:r<3?'matte':'metal',rot:[0,0,i*Math.PI/2+Math.PI/4],at:[0,0,.025],seed:i})),mesh(cut(poly(6,.045),.035),P.body,{kind:g,at:[0,0,.045]})],-.18);return o;}
  if(/talisman/.test(n)){/* carved bone disc, fangs and feathers */const fang=(x,y,a,s)=>mesh(loft([{y:-.15*s,rx:.004,rz:.004,x:.025},{y:-.06*s,rx:.026*s,rz:.022*s},{y:.02,rx:.030*s,rz:.026*s}],{n:4}),r===5?P.edge:C.bone,{at:[x,y,.01],rot:[0,0,a],kind:'matte'});c([...(r>1?setting(r,.125,ticks,seed):[]),mesh(disc(.135,.055,9),r?P.body:C.bone,{kind:k}),mesh(cut(star(3,.10,.035,-Math.PI/2),.018,.005),P.lit?P.gem:P.edge,{kind:P.lit?'glow':'matte',at:[0,0,.030]}),fang(-.085,-.115,-.25,1),fang(0,-.14,0,1.35),fang(.085,-.115,.25,1),...[-1,1].map(s=>mesh(cut([[0,.02],[-.035,-.09],[0,-.24],[.035,-.09]],.012,.004,[0,-.09]),q()>.5?P.gem:C.rust,{at:[s*.145,-.06,-.02],rot:[0,0,s*.42]}))],-.18);return o;}
  /* the classic: a big cut stone in a setting that grows with the rarity */
  if(r===0){c([mesh(rock(.115,seed,.16).scale(1,1.2,.6),P.gem,{jit:.16}),mesh(ring(.125,.018,{n:7,m:3}).scale(.55,1.18,1.0),P.cord,{rot:[0,1.2,0]}),mesh(box(.27,.032,.155),P.edge,{rot:[0,0,.16],at:[0,.015,0]}),...[-1,1].map(s=>mesh(loft([{y:-.12,rx:.003,rz:.003,x:-s*.02},{y:0,rx:.027,rz:.024}],{n:4}),C.bone,{at:[s*.14,.02,.0],rot:[0,0,s*.3]}))],-.20);o[1].scale.setScalar(1.22);return o;}
  const drop=[[.105,-.01],[.075,.085],[0,.14],[-.075,.085],[-.105,-.01],[-.07,-.10],[0,-.16],[.07,-.10]],fr=drop.map(a=>[a[0]*1.42,a[1]*1.32]);
  c([...setting(r,.15,ticks,seed),mesh(cut(fr,.05,.03),P.body,{kind:k,jit:.13}),mesh(cut(drop.map(a=>[a[0]*1.08,a[1]*1.06]),.02,.01),P.dark,{at:[0,0,.026]}),mesh(cut(drop.map(a=>[a[0]*.86,a[1]*.88]),.065,.01,[-.012,.02]),P.gem,{kind:r<3?'metal':'glow',at:[0,0,.032],jit:.2}),...(P.lit?[mesh(cut([[.02,0],[0,.045],[-.02,0],[0,-.045]],.01),'#fff2d8',{kind:'glow',at:[-.022,.035,.088]})]:[]),mesh(box(.075,.06,.06,{top:.7}),P.edge,{kind:k,at:[0,.185,.01]})],-.235);return o;}
function compass({r,seed},ticks){const P=PAL[r],R=.155,y=-.22,o=[eyelet(P)],d=[...setting(r,R,ticks,seed),mesh(disc(R,.07,12),P.body,{kind:P.k}),mesh(disc(R*.82,.02,12),r===5?P.dark:P.face,{at:[0,0,.034],grad:0,jit:.05}),...[0,1,2,3].map(i=>mesh(box(.016,.036,.014),r===5?P.gem:P.dark,{kind:r===5?'glow':'matte',at:[Math.cos(i*T/4)*R*.68,Math.sin(i*T/4)*R*.68,.05],rot:[0,0,i*T/4-T/4]})),mesh(box(.07,.05,.05,{top:.7}),P.edge,{kind:P.k,at:[0,R+.015,0]})];
  const nd=live([mesh(cut([[.032,0],[0,.115],[-.032,0]],.028,.004,[0,.012]),r<3?'#d8402a':P.gem,{kind:r<3?'matte':'glow'}),mesh(cut([[-.032,0],[0,-.115],[.032,0]],.028,.004,[0,-.012]),r===5?'#8a8088':r===4?'#8c3b2a':'#3c4654'),mesh(gem(.02,1),P.body,{kind:'metal',at:[0,0,.028]})],[0,0,.052]);
  ticks.push(t=>{nd.i.rotation.z=.55+Math.sin(t*.7)*.35+Math.sin(t*2.9)*.10;});o.push(place(group(d,nd.o),[0,y,0]));return o;}
function medal({r,seed,colors},ticks){const P=PAL[r],q=rng(seed),A=['#7d4a34','#4e6a44','#3f6a9c','#6b4a9c','#a8412f','#5c1f1a'][r],B=r<2?C.linen:r===5?C.ember:P.face,o=[];
  [[-.055,A],[0,B],[.055,A]].forEach(([x,c],i)=>o.push(mesh(cut([[x-.029,-.20-(i===1?.03:0)],[x+.029,-.20-(i===1?.03:0)],[x+.031,0],[x-.031,0]],.012,.006,[x,-.1]),c,{at:[0,0,0],grad:.3})));
  o.push(mesh(box(.22,.052,.05),P.body,{kind:P.k}));if(r>1)[-1,1].forEach(s=>o.push(mesh(gem(.036,1),P.edge,{kind:'metal',at:[s*.115,0,0]})));
  const R=.115,m=[...(r?setting(r,R,ticks,seed):[mesh(ring(.03,.012,{n:6,m:3}),P.edge,{at:[0,R+.015,0]})]),mesh(disc(R,.05,10),P.body,{kind:'metal'}),mesh(cut(star(5,R*.80,R*.36),.035,.004),r===5?P.gem:r===4?P.edge:r<2?P.face:P.gem,{kind:P.lit&&r!==4?'glow':'metal',at:[0,0,.026]})];
  if(r===4)m.push(mesh(gem(.03,1),'#d8402a',{at:[0,0,.06],kind:'metal'}));o.push(place(group(m),[0,-.30,.02]));return o;}
/* ---- things on the belt ---- */
function watch({r,seed},ticks){const P=PAL[r],R=.15,d=[...setting(r,R,ticks,seed),mesh(disc(R,.085,12),P.body,{kind:P.k}),mesh(disc(R*.82,.02,12),r===5?P.dark:P.face,{at:[0,0,.040],grad:0,jit:.05}),mesh(loft([{y:0,rx:.024,rz:.024},{y:.045,rx:.024,rz:.024},{y:.055,rx:.042,rz:.036},{y:.085,rx:.036,rz:.03}],{n:6}),P.edge,{kind:'metal',at:[0,R-.01,0]})];
  for(let i=0;i<12;i+=r<2?3:1)d.push(mesh(box(.013,i%3?.018:.034,.012),r===5?P.gem:P.dark,{kind:r===5?'glow':'matte',at:[Math.sin(i*T/12)*R*.68,Math.cos(i*T/12)*R*.68,.054],rot:[0,0,-i*T/12]}));
  const hand=(l,w,c)=>mesh(cut([[w,0],[0,l],[-w,0],[0,-.025]],.012,.002),c,{kind:P.lit?'glow':'matte'}),ink=r===5?C.ember:r===4?'#b8402a':r===3?'#7a35d8':'#2b2018',m=live([hand(.10,.013,ink)],[0,0,.056]),h=live([hand(.066,.016,ink),mesh(gem(.017,1),P.body,{kind:'metal'})],[0,0,.062]);
  ticks.push(t=>{m.i.rotation.z=-.9-t*.5;h.i.rotation.z=1.0-t*.042;});return[eyelet(P,'metal'),place(group(d,m.o,h.o),[0,-R-.10,0])];}
function coin({r,seed},ticks){/* a string of old coins with square holes; the lowest and biggest carries the rarity */
  const P=PAL[r],q=rng(seed),kd='metal',tone=['#b87a42','#a2a8ac','#e0ac48','#8d74c8','#f2bd48','#4a3c48'][r],rim=r===5?P.gem:r===3?'#d9ccff':r===4?C.ivory:P.edge,one=R=>[mesh(disc(R,.05,10,.9),tone,{kind:kd,jit:.14}),mesh(ring(R*.80,R*.085,{n:10,m:3}),rim,{kind:r===5?'glow':kd,at:[0,0,.024]}),mesh(cut(poly(4,R*.36,T/8),.006,.004),P.lit&&r!==4?P.gem:'#2a1c14',{kind:P.lit&&r!==4?'glow':'matte',at:[0,0,.028]}),...[0,1,2,3].map(i=>mesh(box(R*.10,R*.24,.016),rim,{kind:r===5?'glow':kd,at:[Math.cos(i*T/4)*R*.52,Math.sin(i*T/4)*R*.52,.028]}))],w=()=>(q()-.5)*.3;
  return[eyelet(P,kd),place(group(one(.095)),[-.02,-.10,-.02],[.1,-.25,w()]),place(group(one(.112)),[.03,-.235,.005],[0,.2,w()]),place(group([...(r?setting(r,.135,ticks,seed):[]),...one(.135)]),[-.005,-.405,.035],[-.05,-.05,w()*.5]),...[-1,1].map(i=>mesh(cut([[-.022,-.17],[0,-.14],[.022,-.17],[.016,0],[-.016,0]],.012,.006,[0,-.08]),r===5?P.edge:'#b8402a',{at:[i*.024,-.525,.02],rot:[0,0,i*.16]})),mesh(gem(.03,1),r===5?P.edge:'#b8402a',{at:[0,-.53,.03]})];}
function hourglass({r,seed},ticks){const P=PAL[r],sand=['#d9b36a','#d9b36a','#7fc0f0','#c48cff','#ffd35a','#ff7a2a'][r],k=P.k,lk=P.lit?'glow':'matte',o=[],W=.135,plateAt=(y,f)=>[mesh(loft([{y:-.026,rx:W*(f>0?.94:1.08),rz:W*(f>0?.94:1.08)},{y:.026,rx:W*(f>0?1.08:.94),rz:W*(f>0?1.08:.94)}],{n:6}),P.body,{kind:k,at:[0,y,0]}),mesh(loft([{y:-.016,rx:W*.8,rz:W*.8},{y:.016,rx:W*.6,rz:W*.6}],{n:6}),P.edge,{kind:k,at:[0,y+f*.038,0],rot:[f<0?Math.PI:0,0,0]})];
  o.push(...plateAt(.17,1),...plateAt(-.17,-1));
  [.52,2.62,4.71].forEach((a,i)=>{const x=Math.cos(a)*W*.86,z=Math.sin(a)*W*.86;o.push(mesh(loft([{y:-.15,rx:.018,rz:.018},{y:0,rx:r>1?.026:.016,rz:r>1?.026:.016},{y:.15,rx:.018,rz:.018}],{n:4}),P.edge,{kind:k,at:[x,0,i===2?z:z*.4]}));});
  /* sand below, a rest above, a thin stream; the glass is a light film around it */
  o.push(mesh(loft([{y:-.142,rx:.088,rz:.088},{y:-.09,rx:.085,rz:.085},{y:-.035,rx:.012,rz:.012}],{n:7}),sand,{kind:lk,jit:.12}),mesh(loft([{y:.02,rx:.012,rz:.012},{y:.085,rx:.075,rz:.075},{y:.10,rx:.03,rz:.03}],{n:7}),sand,{kind:lk,jit:.12}),mesh(box(.012,.09,.012),sand,{kind:lk,at:[0,-.01,0]}),mesh(loft([{y:-.145,rx:.10,rz:.10},{y:-.08,rx:.098,rz:.098},{y:0,rx:.024,rz:.024},{y:.08,rx:.098,rz:.098},{y:.145,rx:.10,rz:.10}],{n:7,cap:false}),'#4b6874',{kind:'haze'}));
  if(r===2||r===4)[-1,1].forEach(s=>[.17,-.17].forEach(y=>o.push(mesh(gem(.04,1.2),r===4?P.edge:P.gem,{kind:'metal',at:[s*W*1.08,y,.02]}))));
  if(r===3)[-1,0,1].forEach(s=>o.push(mesh(gem(.036,2),P.gem,{kind:'glow',at:[s*.075,-.245+Math.abs(s)*.02,0]})));
  if(r===4)o.push(mesh(cut(star(8,.11,.06),.03),P.body,{kind:k,at:[0,.17,.135]}),mesh(cut(star(8,.11,.06),.03),P.body,{kind:k,at:[0,-.17,.135]}));
  if(r===5){[-1,1].forEach(s=>[1,-1].forEach(f=>o.push(mesh(loft([{y:0,rx:.034,rz:.034},{y:.13,rx:.003,rz:.003,x:s*.05}],{n:4}),P.dark,{kind:k,at:[s*W*.95,f*.17,0],rot:[f<0?Math.PI:0,0,-s*.5*(f<0?-1:1)]}))));o.push(flames(ticks,[0,.20,0],4,.18,.16,seed));}
  if(r>2)o.push(halo(.33,P.gem,.6,[0,0,-.10]));return[eyelet(P,'metal'),place(group(o),[0,-.27,0],[.05,-.36,.06])];}
function key({r,name,seed},ticks){const P=PAL[r],kd='metal',main=['#a9794a',P.body,P.body,P.body,P.body,'#6a5866'][r],o=[],bow=[];const teeth=(w,s,c)=>[mesh(box(.042*s,.32*s,.042*s),c,{kind:kd,at:[0,-.16*s,0]}),mesh(box(.07*s,.035*s,.06*s),P.edge,{kind:kd,at:[0,-.02*s,0]}),mesh(box(.105*s,.045*s,.034*s),c,{kind:kd,at:[.06*s,-.29*s,0]}),mesh(box(.08*s,.04*s,.034*s),c,{kind:kd,at:[.05*s,-.215*s,0]})];
  if(r<2)bow.push(mesh(ring(.092,.027,{n:8,m:4}),main,{kind:kd,at:[0,.09,0]}));
  if(r===1)bow.push(mesh(gem(.045,1.2),P.gem,{kind:'metal',at:[0,.09,0]}));
  if(r===2)[[0,.17],[-.085,.07],[.085,.07]].forEach(([x,y],i)=>bow.push(mesh(ring(.062,.023,{n:7,m:4}),main,{kind:kd,at:[x,y,0],seed:i})),bow.push(mesh(gem(.05,1.2),P.gem,{kind:'metal',at:[0,.095,.02]})));
  if(r===3)bow.push(mesh(ring(.10,.022,{n:6,m:4}),main,{kind:kd,at:[0,.10,0]}),mesh(new THREE.OctahedronGeometry(.062,0).scale(1,1.7,.8),P.gem,{kind:'glow',at:[0,.10,0]}),...[-.9,.9,0].map(a=>mesh(gem(.034,2.2),P.edge,{kind:'metal',at:[Math.sin(a)*.14,.10+Math.cos(a)*.14,0],rot:[0,0,-a]})));
  if(r===4)bow.push(mesh(cut(star(8,.17,.105),.05),main,{kind:kd,at:[0,.11,0]}),mesh(cut(poly(6,.07),.05),'#d8402a',{kind:'metal',at:[0,.11,.035]}),...[-1,1].flatMap(s=>[0,1].map(i=>mesh(cut(s>0?[[0,0],[.17-i*.05,.10-i*.03],[.12-i*.03,.0-i*.02],[.03,-.03]]:[[-.03,-.03],[-.12+i*.03,-i*.02],[-.17+i*.05,.10-i*.03],[0,0]],.02,.01,[s*.07,.02]),P.edge,{at:[s*.07,.06-i*.05,-.01]}))));
  if(r===5)bow.push(mesh(ring(.095,.032,{n:7,m:4}),main,{kind:kd,at:[0,.10,0]}),mesh(gem(.052,1.35),P.gem,{kind:'glow',at:[0,.10,0]}),...[-1,1].map(s=>mesh(loft([{y:0,rx:.034,rz:.03},{y:.10,rx:.022,rz:.02,x:s*.05},{y:.20,rx:.003,rz:.003,x:s*.02}],{n:4}),P.dark,{kind:kd,at:[s*.085,.13,0],rot:[0,0,-s*.35]})),flames(ticks,[0,.16,-.02],4,.17,.2,seed));
  if(r>2)bow.push(halo(.27,P.gem,.6,[0,.09,-.05]));
  if(r===5)o.push(mesh(box(.014,.26,.05),P.gem,{kind:'glow',at:[0,-.15,0]}));
  const s=1.18,out=[place(group(teeth(1,1,main),bow,o),[0,-.24,.03],[0,0,.10],s),mesh(ring(.055,.013,{n:7,m:3}),P.cord,{kind:'metal',at:[0,-.02,0]})];if(r<2||/chain|ring/i.test(name||''))out.push(place(group(teeth(1,.8,r?C.brass:C.iron),mesh(ring(.06,.02,{n:7,m:4}),r?C.brass:C.iron,{kind:'metal',at:[0,.06,0]})),[-.05,-.15,-.02],[0,.2,-.42]));return out;}
function bookmark({r,seed},ticks){const P=PAL[r],q=rng(seed),cover=['#5d6b45','#4f6270','#345a86','#4a3570','#a03a2a','#332833'][r],rib=['#d8602f','#c9b060','#e0b04a','#c07cff','#f2c14e','#ff7a2a'][r],k='metal',o=[],w=.25,h=.32,d=.11;
  o.push(mesh(box(w-.03,h-.035,d-.03),r===5?'#5a3a2c':C.bone,{at:[.012,0,0],jit:.12}),...[-1,1].map(s=>mesh(box(w,h,.024),cover,{at:[0,0,s*(d/2-.006)],jit:.13,seed:s+4})),mesh(box(.034,h,d+.012),cover,{at:[-w/2,0,0],jit:.13}),mesh(box(.05,.034,d+.03),r===5?P.edge:P.body,{kind:P.k,at:[-w/2+.006,.09,0]}),mesh(box(.05,.034,d+.03),r===5?P.edge:P.body,{kind:P.k,at:[-w/2+.006,-.09,0]}));
  const z=d/2+.008;if(r>0)[[1,1],[1,-1]].forEach(([a,b])=>o.push(mesh(cut(a*b>0?[[.028,-.05],[.028,.028],[-.05,.028]].map(p=>[p[0]*a,p[1]*b]):[[.028,-.028],[.028,.05],[-.05,-.028]],.012,.004,[a*.012,b*.012]),P.body,{kind:k,at:[a*(w/2-.026),b*(h/2-.026),z]})));
  if(r===5)o.push(mesh(cut([[.05,0],[0,.075],[-.05,0],[0,-.075]],.03),P.gem,{kind:'glow',at:[0,.02,z]}),mesh(ring(.085,.012,{n:6,m:3}),P.edge,{kind:k,at:[0,.02,z]}),flames(ticks,[0,h/2,0],5,.2,.17,seed));else o.push(mesh(cut(r<2?poly(4,.055):star(r===4?8:4,.08,.035),.028,.004),r===3?P.gem:r===4?P.body:P.edge,{kind:r===3?'glow':k,at:[.005,.02,z]}));
  if(r===3)[-1,1].forEach(s=>o.push(mesh(gem(.03,2),P.gem,{kind:'glow',at:[.13,s*.14,z-.02],rot:[0,0,-s*.6]})));if(r===4)o.push(mesh(ring(.098,.011,{n:10,m:3}),P.edge,{kind:k,at:[.005,.02,z]}));
  /* the bookmark itself: a long ribbon out of the pages with a charm at the end */
  const tail=(x,l,s)=>{const y0=-h/2+.05,L=[[0,0],[.35,.012],[.7,-.01],[1,.02]],v=[];for(let i=0;i<3;i++){const a=L[i],b=L[i+1],ya=y0-a[0]*l,yb=y0-b[0]*l,za=.066+a[1]+a[0]*.03,zb=.066+b[1]+b[0]*.03,W=.044;v.push(x-W,ya,za,x-W,yb,zb,x+W,yb,zb,x-W,ya,za,x+W,yb,zb,x+W,ya,za);if(i===2)v.push(x-W,yb,zb,x-W,yb-.075,zb+.01,x,yb,zb,x,yb,zb,x+W,yb-.075,zb+.01,x+W,yb,zb);}return mesh(geo(v),rib,{kind:P.lit&&r!==4?'glow':'matte',grad:.25,jit:.12,seed:s});};
  o.push(tail(.035,.34,1),mesh(cut(star(4,.055,.024),.025),P.body,{kind:k,at:[.035,-h/2-.20,.115]}));if(r>1)o.push(mesh(gem(.028,1.3),P.lit?P.gem:P.edge,{kind:P.lit?'glow':k,at:[.035,-h/2-.20,.135]}));if(r>2)o.push(halo(.34,P.gem,.5,[0,-.02,-.08]));
  return[place(group(o),[0,-.25,0],[0,.12,(q()-.5)*.12-.05])];}
/* ---- worn on the left arm ---- */
function ringPart({r,seed},ticks){const P=PAL[r],R=.158,Y=-.125,o=[],h=[],col=P.lit?P.gem:r===2?'#7cc4ff':r?'#b8d69a':'#e8b070';
  const lp=(y0,y1,a,b)=>loft([{y:y0,rx:a,rz:a*1.02},{y:(y0+y1)/2,rx:b,rz:b*1.02},{y:y1,rx:a,rz:a*1.02}],{n:9,cap:false});
  h.push(mesh(lp(-.040,.040,R,R*1.10),r===0?'#a77a48':P.body,{kind:'metal',jit:.13}),mesh(lp(-.013,.013,R*1.09,R*1.13),col,{kind:'glow'}));
  /* the stone sits on the front of the fist */
  const s=[mesh(cut(poly(6,r<2?.062:.078),.03,.03),r===5?P.dark:P.edge,{kind:'metal'}),mesh(cut(poly(6,r<2?.043:.056),.06,.01),P.gem,{kind:P.lit?'glow':'metal',at:[0,0,.018]})];
  if(r===2)s.push(...[-1,1].map(a=>mesh(gem(.032,1.2),P.gem,{kind:'metal',at:[a*.10,0,-.01]})));if(r===3)s.push(...[-1,1].map(a=>mesh(gem(.036,2),P.gem,{kind:'glow',at:[a*.085,.03,0],rot:[0,0,-a*.6]})));if(r===4)s.unshift(mesh(cut(star(8,.14,.085),.02),P.body,{kind:'metal',at:[0,0,-.01]}));
  if(r===5)s.push(...[-1,1].map(a=>mesh(loft([{y:0,rx:.028,rz:.024},{y:.13,rx:.002,rz:.002,x:-a*.03}],{n:4}),P.dark,{kind:'metal',at:[a*.075,.02,0],rot:[.2,0,-a*.3]})),flames(ticks,[0,.05,-.01],3,.11,.15,seed));
  h.push(place(group(s),[.03,0,R*1.12],[-.05,.18,0]),halo(.12+.032*r,P.gem,.35+.08*r,[.03,0,R*1.12-.02]));o.push(place(group(h),[0,Y,0],[.06,0,.05]));
  /* its spark circles the fist, inside a faint ring */
  const f=live([mesh(gem(.026+.003*r,1.5),col,{kind:'glow'}),halo(.10+.012*r,P.gem,.9),mesh(ring(.075+.004*r,.007,{n:10,m:3}),P.gem,{kind:'glow',rot:[1.1,.3,0]})],[0,Y,0]),ph=seed%6;ticks.push(t=>{const a=t*.8+ph;f.i.position.set(.25+Math.cos(a)*.05,.24+Math.sin(t*1.3+ph)*.03,.17+Math.sin(a)*.07);f.i.rotation.y=t*.9;});
  return{handL:[...o,f.o]};}
function wristband({r,seed,colors},ticks){const P=PAL[r],o=[],q=rng(seed),k=r?'metal':'matte',n=9,B=(y0,y1,a,b,c,kd='matte',jag=0)=>mesh(loft([{y:y0,rx:a,rz:a},{y:(y0+y1)/2,rx:(a+b)/2+.012,rz:(a+b)/2+.012},{y:y1,rx:b,rz:b}],{n,rot:.17,jag,seed}),c,{kind:kd,jit:.13});
  const base=['#8f6a42','#54402c','#34587f','#4a3570',C.ivory,P.dark][r];o.push(B(-.36,-.13,.182,.212,base,r===5?'metal':'matte',r?0:.02));
  const R=y=>.2+(y+.245)*.13+.014;
  if(r===0)o.push(B(-.29,-.255,.205,.21,colors&&colors.accent||C.orange),B(-.235,-.20,.212,.216,C.bone));
  else o.push(B(-.375,-.335,.190,.196,P.body,k),B(-.155,-.115,.218,.222,P.body,k));
  const F=(a,y,kids,s=1)=>o.push(place(group(kids),[Math.sin(a)*R(y),y,Math.cos(a)*R(y)],[-.12,a,0],s));
  if(r===1)[-1.3,-.65,0,.65,1.3,1.95].forEach(a=>F(a,-.245,[mesh(gem(.042,1),P.body,{kind:k})]));
  if(r===2)F(.15,-.245,[mesh(cut(poly(6,.095),.03),P.body,{kind:k}),mesh(cut(poly(6,.066),.055),P.gem,{kind:k,at:[0,0,.02]})]),[-.8,1.1].forEach(a=>F(a,-.245,[mesh(gem(.042,1.3),P.edge,{kind:k})]));
  if(r===3)[-.9,-.35,.2,.75,1.3].forEach((a,i)=>F(a,-.245,[mesh(gem(.045,i%2?1.9:1.3).rotateX(.25),P.gem,{kind:'glow'})]));
  if(r===4)F(.15,-.235,[mesh(cut(star(8,.15,.09),.03),P.body,{kind:k}),mesh(cut(poly(6,.068),.055),'#d8402a',{kind:k,at:[0,0,.025]})]),[-1,1].forEach(s=>F(.15+s*.95,-.18,[0,1,2].map(i=>mesh(cut([[.035,0],[0,.20-i*.04],[-.035,0],[0,-.04]],.02),i?P.body:'#fff0c6',{kind:k,at:[s*i*.045,0,.01-i*.006],rot:[-.25,0,-s*(.15+i*.3)]}))));
  if(r===5){[-1.5,-.7,.15,1.0,1.8].forEach((a,i)=>F(a,-.17,[mesh(loft([{y:0,rx:.042,rz:.03},{y:i===2?.10:.17,rx:.003,rz:.003,z:.05}],{n:4}),P.body,{kind:k,rot:[.45,0,0]})]));[-1.25,-.72,1.02,1.55].forEach((a,i)=>F(a,-.245,[mesh(plate([[.014,.07],[-.02,.02],[.01,-.005],[-.012,-.07],[.026,0],[-.002,.02]],.02),P.gem,{kind:'glow',at:[0,0,.012],rot:[0,0,i%2?.5:-.3]})]));F(.15,-.245,[mesh(cut(poly(6,.095),.03),P.edge,{kind:k}),mesh(cut(poly(6,.066),.055),P.gem,{kind:'glow',at:[0,0,.02]})]);}
  /* a small charm swings under it */
  const c=live([mesh(box(.012,.07,.012),P.cord,{at:[0,-.035,0]}),mesh(cut(r<2?poly(5,.04):[[.034,0],[0,.045],[-.034,0],[0,-.065]],.02),r<3?P.gem:P.edge,{kind:'metal',at:[0,-.095,0]})],[.02,-.345,.20]);ticks.push(t=>{c.i.rotation.z=Math.sin(t*1.9)*.16;c.i.rotation.x=.45;});o.push(c.o);
  if(r>2)o.push(halo(.28,P.gem,.6,[0,-.245,-.0]));return{foreL:o};}
/* ---- floating by the left shoulder ---- */
const SPOT=[.86,1.24,.14];
function orb({r,seed},ticks){const P=PAL[r],q=rng(seed),core=[],spin=[],o=[],R=.145+.006*r,cc=['#b9ab8c','#6fa862','#4f9fe0','#a45cf5','#ffcf52','#241d26'][r];
  core.push(mesh(r===5?rock(R*.92,seed,.05):new THREE.IcosahedronGeometry(R,1),cc,{kind:'metal',jit:.22,grad:r>2?.7:.4}));
  if(r<3)core.push(mesh(cut([[.035,0],[0,.055],[-.035,0],[0,-.055]],.012),'#fff6e0',{kind:'glow',at:[-.05,.065,R*.86],rot:[-.3,-.3,.4],scale:.7}));
  if(r===5){/* a dark shell that has burst open around a burning core */core.length=0;core.push(mesh(new THREE.IcosahedronGeometry(R*.72,0),'#ff8a2e',{kind:'glow',jit:.5}));const g=new THREE.IcosahedronGeometry(R*1.05,0),p=g.attributes.position;for(let i=0;i<p.count;i+=3){if(q()<.18)continue;const a=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(p,i+j)),m=a[0].clone().add(a[1]).add(a[2]).divideScalar(3),e=1+q()*.16,v=[];const u=a.map(w=>w.clone().lerp(m,.17).multiplyScalar(e)),b=m.clone().multiplyScalar(.72*e);[[0,1,2]].forEach(f=>f.forEach(j=>v.push(...u[j].toArray())));[[0,1],[1,2],[2,0]].forEach(([x,y])=>v.push(...u[y].toArray(),...u[x].toArray(),...b.toArray()));core.push(mesh(geo(v),i%2?P.dark:P.body,{kind:'metal',seed:i}));}o.push(flames(ticks,[0,R*.75,-.02],5,.22,.26,seed,-3));}
  if(r===3||r===4){/* light breaks through some of its facets */const g=new THREE.IcosahedronGeometry(R*1.012,1),p=g.attributes.position,v=[];for(let i=0;i<p.count;i+=3)if(q()<.34)for(let j=0;j<3;j++)v.push(p.getX(i+j),p.getY(i+j),p.getZ(i+j));core.push(mesh(geo(v),r===3?'#d9a8ff':'#fff0b0',{kind:'glow',jit:.3}));}
  if(r===0)o.push(...[0,1].map(i=>mesh(ring(R*1.04,.018,{n:10,m:3}),P.cord,{rot:[i?1.35:0,i?.25:.9,.25]})),mesh(box(.05,.06,.05),P.edge,{at:[.03,R*1.06,.02]}));
  if(r>0)spin.push(mesh(ring(R*1.42,r<3?.017:.020,{n:14,m:4}),r===2?P.body:r===5?P.edge:P.body,{kind:'metal',rot:[1.25,0,0]}));
  if(r===2)spin.push(...[0,1,2].map(i=>mesh(gem(.036,1),P.edge,{kind:'metal',at:[Math.cos(i*T/3)*R*1.42,-Math.sin(i*T/3)*R*1.42*-.31,Math.sin(i*T/3)*R*1.42*.95]})));
  if(r>2)spin.push(...[0,1,2,3].map(i=>{const a=i*T/4+.4;return mesh(new THREE.OctahedronGeometry(.036,0).scale(1,1.9,1),r===3?P.gem:r===4?P.edge:P.dark,{kind:r===3?'glow':'metal',at:[Math.cos(a)*R*1.8,(i%2-.5)*.13,Math.sin(a)*R*1.8]});}));
  if(r===4)o.push(mesh(ring(R*1.62,.016,{n:14,m:4}),P.edge,{rot:[.15,.5,0]}),...Array.from({length:8},(_,i)=>{const a=i*T/8;return mesh(cut([[.026,0],[0,.10],[-.026,0]],.014,.014,[0,.03]),P.body,{kind:'metal',at:[Math.cos(a)*R*1.62*.88,Math.sin(a)*R*1.62,-.02+Math.cos(a)*-.11],rot:[0,.5,a-Math.PI/2]});}));
  o.push(halo(R*(r<3?1.7:2.7),r===5?P.gem:cc,[.35,.4,.55,.75,.75,.8][r],[0,0,-.12]));
  const f=live([],SPOT),c=bake(group(core)),s=bake(group(spin)),st=o.filter(x=>x.userData.live),b=bake(group(o.filter(x=>!x.userData.live)));f.i.add(b,c,s,...st);s.rotation.z=.32;const w=group(s);w.rotation.z=.2;f.i.add(w);
  ticks.push(t=>{f.i.position.y=Math.sin(t*1.25)*.045;f.i.position.x=Math.sin(t*.7)*.015;c.rotation.y=t*.35;s.rotation.y=-t*.6;});return{torso:[f.o]};}
/* rune strokes on a 2 x 3 grid, invented marks */
const RUNES=[[[-1.4,2.8,1.4,2.8],[-1.4,2.8,1.4,-2.8],[1.4,2.8,-1.4,-2.8],[-1.4,-2.8,1.4,-2.8]],[[-1.5,.5,0,2.9],[0,2.9,1.5,.5],[-1.5,-2.2,0,.2],[0,.2,1.5,-2.2]],[[0,3,1.5,0],[1.5,0,0,-3],[0,-3,-1.5,0],[-1.5,0,0,3],[0,-1,0,1]],[[-1.5,-.4,1.5,-.4],[1.5,-.4,0,2.9],[0,2.9,-1.5,-.4],[0,-.4,0,-2.9]],[[-1.5,2.8,-1.5,.2],[-1.5,.2,0,-1.2],[0,-1.2,1.5,.2],[1.5,.2,1.5,2.8],[0,-1.2,0,-3],[0,1,0,2.4]]];
function sigil({r,seed},ticks){const P=PAL[r],q=rng(seed),o=[],col=['#e0a060','#a8dc7c','#7cc8ff','#c78cff','#b8402a','#fff0c0'][r],stone=['#6d6a62','#666f74','#4e6780','#40305e',C.ivory,P.dark][r];
  const out=[[.13,-.18],[.165,-.06],[.155,.14],[.05,.215],[-.09,.205],[-.16,.12],[-.155,-.12],[-.04,-.225]].map(a=>[a[0]*(1+(q()-.5)*.12),a[1]*(1+(q()-.5)*.08)]);
  if(r===5){/* broken in three, held together by the fire inside */const pc=[[[[.02,.0],[.165,.03],[.17,.15],[.05,.23],[-.02,.11]],.018,.02],[[[-.02,.10],[.03,.225],[-.10,.22],[-.17,.12],[-.165,-.05],[.0,-.01]],-.02,.012],[[[-.01,-.03],[-.16,-.075],[-.14,-.15],[-.03,-.25],[.14,-.18],[.16,.0],[.02,-.02]],0,-.022]];pc.forEach(([p,x,y],i)=>o.push(mesh(plate(p,.075,{bevel:.014}),i?stone:P.body,{kind:'metal',at:[x,y,0],jit:.18,seed:i+3})));o.push(mesh(plate(out.map(a=>[a[0]*.82,a[1]*.86]),.05),'#e8551c',{kind:'glow'}),flames(ticks,[0,.17,-.07],5,.24,.20,seed,-2.5));}
  else{o.push(mesh(plate(out,.085,{bevel:.02}),stone,{jit:.16,seed}));if(r>1)o.push(mesh(plate(out.map(a=>[a[0]*1.13,a[1]*1.11]),.04),P.body,{kind:'metal'}));}
  const k=.040,z=r===5?.046:.05;RUNES[seed%RUNES.length].forEach(([a,b,c,d])=>{const x=(c-a)*k,y=(d-b)*k,l=Math.hypot(x,y);o.push(kitMesh(box(r<2?.026:.030,l+.022,.02),col,{kind:'glow',at:[(a+c)/2*k,(b+d)/2*k,z],rot:[0,0,Math.atan2(-x,y)]}));});
  if(r===2)[[0,.27],[0,-.28]].forEach(([x,y])=>o.push(mesh(gem(.045,1.2),P.body,{kind:'metal',at:[x,y,0]})));
  if(r===4)o.push(mesh(cut(star(12,.40,.27),.02),P.body,{kind:'metal',at:[0,0,-.06],jit:.14}));
  const bits=[];if(r!==1&&r!==2)(r===0?[.7,3.6]:[.5,1.7,2.6,3.8,5.4]).forEach((a,i)=>bits.push(mesh(r===3?gem(.04,1.8):rock(.034+q()*.02,i+3),r===3?P.gem:r===4?P.edge:stone,{kind:r===3?'glow':r===5?'metal':'matte',at:[Math.cos(a)*(r===4?.44:.28),Math.sin(a)*(r===4?.44:.34),(q()-.5)*.1]})));
  o.push(halo(r<3?.34:.5,r>3?P.gem:col,[.3,.4,.5,.65,.55,.65][r],[0,0,-.09]));
  const f=live([],[SPOT[0]+.03,SPOT[1]-.02,SPOT[2]]),st=o.filter(x=>x.userData.live);f.i.add(bake(group(o.filter(x=>!x.userData.live))),...st);const s=bits.length?bake(group(bits)):null;if(s)f.i.add(s);
  ticks.push(t=>{f.i.position.y=Math.sin(t*1.1)*.045;f.i.rotation.set(0,-.12+Math.sin(t*.6)*.28,Math.sin(t*.8)*.05);if(s)s.rotation.z=t*.18;});return{torso:[f.o]};}
/* ---- hanging: chest cord and belt chain ---- */
function chest(kids,r,ticks){const y=.60,z=.495,p=[[.012,y,z],[.14,.715,.468],[.27,.84,.325],[.31,.93,.06],[.17,.985,-.20],[0,1.0,-.27]],q=p.map(a=>[-a[0],a[1],a[2]]).reverse();const f=live(kids,[0,y-.02,z]);ticks.push(t=>{f.i.rotation.z=Math.sin(t*1.4)*.035;});return{torso:[...line([...q,...p],r),f.o]};}
function belt(kids,r,ticks,drop=.1){const A=[.385,-.02-drop,.315];const f=live(kids,A,[-.04,.38,0]);ticks.push(t=>{f.i.rotation.z=Math.sin(t*1.5+1)*.045;f.i.rotation.x=Math.sin(t*1.1)*.02;});
  return{belt:[...line([[.12,.02,.292],[.20,-.055,.325],[.30,-.045,.325],[.335,.055,.25]],r,{size:.85}),...line([[.335,.055,.25],[.375,.0,.30],A],r,{size:.95}),mesh(box(.075,.10,.05),PAL[r].body,{kind:'metal',at:[.325,.03,.235],rot:[0,.85,0]})]
    .concat(f.o)};}
export function build(o){const kind=KINDS.includes(o.kind)?o.kind:'amulet',r=Math.max(0,Math.min(5,o.r|0)),e={...o,kind,r,seed:o.seed>>>0||1},ticks=[];let add;
  if(kind==='amulet')add=chest(amulet(e,ticks),r,ticks);else if(kind==='compass')add=chest(compass(e,ticks),r,ticks);
  else if(kind==='medal'){add={torso:[place(group(medal(e,ticks)),[.20,.585,.455],[-.03,.30,-.03],1.12)]};}
  else if(kind==='ring')add=ringPart(e,ticks);else if(kind==='wristband')add=wristband(e,ticks);else if(kind==='orb')add=orb(e,ticks);else if(kind==='sigil')add=sigil(e,ticks);
  else add=belt({watch,coin,hourglass,key,bookmark}[kind](e,ticks),r,ticks,{watch:.13,coin:.06,hourglass:.10,key:.10,bookmark:.08}[kind]);
  return{add,hide:[],tick:t=>ticks.forEach(f=>f(t))};}
/* ---- full-body effect for a strong set. eq = {slot:{r}|null}. One moving mesh (motes or embers), never in front of the face ---- */
export function aura(eq){const L=Object.keys(eq||{}).map(k=>eq[k]).filter(Boolean),R=e=>e.r!==undefined?e.r:e.rarity|0,myth=L.filter(e=>R(e)>=5).length>=3;if(!myth&&L.filter(e=>R(e)>=4).length<3)return null;
  const q=rng(myth?77:55),N=myth?20:13,W=myth?14:0,base=new THREE.OctahedronGeometry(1,0).attributes.position,nv=base.count,M=N*nv,A=new Float32Array((M+W*12)*3),col=new Float32Array(A.length),c=new THREE.Color(),P=[];
  for(let i=0;i<N;i++){P.push({a:q()*T,d:.66+q()*.34,h:(i+q()*.8)/N,v:myth?.13+q()*.12:.035+q()*.03,s:myth?.015+q()*.017:.022+q()*.016,w:(q()-.5)*(myth?.5:.22),f:q()*T});c.set(myth?['#e8300a','#ff4c0e','#ff7018'][i%3]:['#ffae2a','#ffc040','#ffd870'][i%3]);for(let j=0;j<nv;j++)c.toArray(col,(i*nv+j)*3);}
  /* mythic: a low rim of ember light around the feet, fading inwards over the ground and upwards to ankle height */
  const LV=[0,1,0],ORD=[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]];/* brightness per height step; corner order of one panel: [side, step] */
  for(let i=0;i<W;i++)for(let l=0;l<2;l++)ORD.forEach(([e,u],j)=>{const k=(i+e)%W,a=k/W*T,n=l+u,h=[.012,.03,.27+.09*Math.sin(k*2.4)][n],d=[.62,1,1.12][n];A.set([Math.cos(a)*.62*d,h,Math.sin(a)*.50*d+.05],(M+(i*2+l)*6+j)*3);});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(A,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(g,light());m.userData.k='haze';m.frustumCulled=false;const o=group(m);o.userData.live=true;
  const tick=t=>{for(let i=0;i<N;i++){const p=P[i],u=(p.h+t*p.v)%1,a=p.a+t*p.w+(myth?u*1.2:0),d=p.d*(myth?1-u*.18:1),y=(myth?.05:.35)+u*(myth?2.5:2.6),s=p.s*Math.min(1,u*7,(1-u)*4)*(.8+.2*Math.sin(t*(myth?7:2)+p.f)),x=Math.cos(a)*d+Math.sin(t*1.1+p.f)*.04,z=Math.sin(a)*d*.85;for(let j=0;j<nv;j++){const k=(i*nv+j)*3;A[k]=x+base.getX(j)*s;A[k+1]=y+base.getY(j)*s*1.7;A[k+2]=z+base.getZ(j)*s;}}
    for(let i=0;i<W;i++)for(let l=0;l<2;l++)ORD.forEach(([e,u],j)=>{const f=(.10+.035*Math.sin(t*2.3+(i+e)%W*1.8))*LV[l+u],k=(M+(i*2+l)*6+j)*3;col[k]=f;col[k+1]=f*.24;col[k+2]=f*.03;});
    g.attributes.position.needsUpdate=true;if(W)g.attributes.color.needsUpdate=true;};
  tick(0);return{add:{root:[o]},tick};}
