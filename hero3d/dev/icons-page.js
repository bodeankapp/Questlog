/* runs in the headless page of icons.mjs: draws one gear piece on its own, framed tightly, with a thin dark outline */
import {THREE,C,free} from '../kit.js';
import {rig} from '../body.js';
import {figure} from '../figure.js';
import {PARTS,norm,lights} from '../index.js';
import {MYTH as OWN} from '../mythic/index.js';
import {SETS} from '../sets/index.js';
const MYTH={...OWN,...SETS};
export const MYTHS=Object.keys(OWN),PIECES=Object.keys(SETS);
export const KINDS=Object.fromEntries(Object.keys(PARTS).map(s=>[s,PARTS[s].KINDS||[]]));
const N=144,K=4,S=N*K,PAD=5;let R=null,scene,cam,L;
/* camera per slot: turn (azimuth) and height in radians. Weapons are laid out diagonally instead */
const VIEW={helm:[.5,.14],chest:[.42,.06],legs:[.42,.05],boots:[.75,.30],trinket:[.35,.10]};
function init(){R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(S,S,false);R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.22;
  scene=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,60);L=lights(scene);}
const solid=m=>m.isMesh&&m.visible&&m.userData.k!=='haze'&&!m.userData.fx;
/* the points that count for the framing (no haze), in world space */
function points(o){const out=[];o.updateMatrixWorld(true);o.traverse(m=>{if(!solid(m))return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=i-i%3;if(p.getX(k)===p.getX(k+1)&&p.getY(k)===p.getY(k+1)&&p.getZ(k)===p.getZ(k+1))continue;out.push(new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));}});return out;}
/* long direction of a cloud of points (power iteration on the covariance), leaving out the direction 'not' */
function axis(P,not){const c=P.reduce((s,p)=>s.add(p),new THREE.Vector3()).multiplyScalar(1/P.length);let v=new THREE.Vector3(.31,.83,.47);for(let k=0;k<40;k++){const n=new THREE.Vector3();P.forEach(p=>{const d=p.clone().sub(c);if(not)d.addScaledVector(not,-d.dot(not));n.addScaledVector(d,d.dot(v));});if(n.lengthSq()<1e-12)break;v=n.normalize();}return [v,c];}
/* parts bring hair and bare skin along; an icon shows only the gear. They are built in a marker colour (no green at all) and those triangles are taken out.
   Shorts keep their legs: the leg wraps would float in the air */
const MARK='#ff00ff',KEEP={hair:C.hair,skin:C.skin};
function strip(o){o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,c=m.geometry.attributes.color;if(!c)return;for(let i=0;i<p.count;i+=3)if(c.getY(i)===0&&c.getX(i)>.05&&c.getZ(i)>.05)for(let j=1;j<3;j++)p.setXYZ(i+j,p.getX(i),p.getY(i),p.getZ(i));p.needsUpdate=true;});}
function build(slot,kind,r,id){C.hair=MARK;C.skin=kind==='shorts'?KEEP.skin:MARK;try{return build2(slot,kind,r,id);}finally{Object.assign(C,KEEP);}}
function build2(slot,kind,r,id){const e=norm(slot,{kind,rarity:r,name:kind,seed:id||kind,id}),eq={helm:null,chest:null,legs:null,boots:null,weapon:null,trinket:null};eq[slot]=e;const p=(MYTH[id]||PARTS[slot]).build({...e,colors:{},eq,tier:Math.min(3,r)});if(!p||!p.add)return null;
  const fig=figure(),J=rig(fig),by={};Object.keys(p.add).forEach(a=>{if(!J[a])return;by[a]=[].concat(p.add[a]).filter(Boolean);by[a].forEach(m=>J[a].add(m));});if(p.pose)p.pose(J,fig);J.root.updateMatrixWorld(true);
  if(p.tick)p.tick(.6);strip(J.root);/* an icon shows the item only: loose particles stay out */J.root.traverse(m=>{if(m.userData.fx)m.visible=false;});
  /* a charm with something wide around the hero (a tide, a tail): only the charm, or it would be tiny. e_hydra keeps its serpents, together they draw the eye */
  if(MYTH[id]&&slot==='trinket'&&id!=='e_hydra'){J.root.updateMatrixWorld(true);const b=new THREE.Box3(),s=new THREE.Vector3();J.root.traverse(m=>{if(m.isMesh&&!m.userData.fx&&(b.setFromObject(m,true).getSize(s),Math.max(s.x,s.z)>.9||(/_sunk/.test(id)&&(b.max.y<1.75||Math.abs(b.min.x+b.max.x)>.6))))m.visible=false;});}
  return {J,by};}
/* separate blobs in the picture. Keeps those of at least 1.5% of the biggest one (or only the biggest) */
function islands(one){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(R.domElement,0,0);const D=x.getImageData(0,0,S,S).data,L=new Int32Array(S*S),st=[],B=[null];
  for(let i=0;i<S*S;i++){if(L[i]||D[i*4+3]<=150)continue;const b={n:0,x0:S,x1:0,y0:S,y1:0},id=B.length;B.push(b);L[i]=id;st.push(i);while(st.length){const k=st.pop(),X=k%S,Y=(k-X)/S;b.n++;b.x0=Math.min(b.x0,X);b.x1=Math.max(b.x1,X+1);b.y0=Math.min(b.y0,Y);b.y1=Math.max(b.y1,Y+1);
    if(X&&!L[k-1]&&D[k*4-1]>150){L[k-1]=id;st.push(k-1);}if(X<S-1&&!L[k+1]&&D[k*4+7]>150){L[k+1]=id;st.push(k+1);}if(Y&&!L[k-S]&&D[(k-S)*4+3]>150){L[k-S]=id;st.push(k-S);}if(Y<S-1&&!L[k+S]&&D[(k+S)*4+3]>150){L[k+S]=id;st.push(k+S);}}}
  const max=Math.max(1,...B.slice(1).map(b=>b.n)),ok=B.map(b=>!!b&&b.n>=max*(one?1:.015)),keep=new Uint8Array(S*S),o={x0:S,x1:0,y0:S,y1:0,keep,dropped:B.length>1&&ok.slice(1).some(v=>!v)};for(let i=0;i<S*S;i++)keep[i]=ok[L[i]]?1:0;
  B.forEach((b,i)=>{if(ok[i]){o.x0=Math.min(o.x0,b.x0);o.x1=Math.max(o.x1,b.x1);o.y0=Math.min(o.y0,b.y0);o.y1=Math.max(o.y1,b.y1);}});return o;}
export function icon(slot,kind,r,q=.86,myth=''){if(!R)init();const b=build(slot,kind,r,myth);if(!b)return null;const {J,by}=b,obj=new THREE.Group();
  if(slot==='weapon'){/* only what the hand holds; the longest side runs from bottom left to top right, the flat side faces us */
    const hand=Object.keys(by).sort((x,y)=>points(J[y]).length-points(J[x]).length).find(a=>/^hand/.test(a))||Object.keys(by)[0];if(!hand)return null;const g=new THREE.Group();by[hand].forEach(m=>g.add(m));const P=points(g);if(!P.length)return null;
    let [u,c]=axis(P);const [w]=axis(P,u);const ends=P.map(p=>p.clone().sub(c).dot(u)),hi=Math.max(...ends),lo=Math.min(...ends),grip=-c.dot(u);
    /* which end points up: the one far from the hand; held near the middle (spear, staff) the thicker end, that is the head */
    const len=hi-lo,up=hi-grip,dn=grip-lo,wide=s=>{let m=0;P.forEach((p,i)=>{if(s>0?ends[i]>hi-len*.25:ends[i]<lo+len*.25){const d=p.clone().sub(c);d.addScaledVector(u,-ends[i]);m=Math.max(m,d.length());}});return m;};
    if(kind==='kettlebell'||Math.abs(up-dn)>len*.35?up<dn:wide(1)<wide(-1))u=u.clone().negate();
    const f=new THREE.Vector3().crossVectors(w,u).normalize(),M=new THREE.Matrix4().makeBasis(w,u,f).transpose();g.applyMatrix4(M);
    /* very long and thin: a little shorter, so a spear is not a hairline at 24 px */
    const wd=P.map(p=>p.clone().sub(c).dot(w)),asp=len/(Math.max(...wd)-Math.min(...wd)),t=new THREE.Group(),q2=new THREE.Group();q2.add(g);q2.scale.y=Math.max(.66,Math.min(1,4/asp));t.add(q2);t.rotation.y=.42;const d=new THREE.Group();d.add(t);d.rotation.z=-Math.PI/4;obj.add(d);
    cam.position.set(0,0,20);}
  else{const [a,h]=VIEW[slot]||[.4,.1];
    obj.add(J.root);cam.position.set(Math.sin(a)*Math.cos(h)*20,Math.sin(h)*20,Math.cos(a)*Math.cos(h)*20);}
  cam.up.set(0,1,0);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);L.rotation.y=Math.atan2(cam.position.x,cam.position.z);scene.add(obj);
  const inv=cam.matrixWorldInverse;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;points(obj).forEach(p=>{p.applyMatrix4(inv);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);});if(x1<x0){scene.remove(obj);return null;}
  const frame=()=>{const s=Math.max(x1-x0,y1-y0)/2*N/(N-PAD*2),cx=(x0+x1)/2,cy=(y0+y1)/2;cam.left=cx-s;cam.right=cx+s;cam.top=cy+s;cam.bottom=cy-s;cam.updateProjectionMatrix();R.render(scene,cam);};frame();
  /* loose sparks (and the ring's floating sign) would make the item itself tiny: frame without them, and wipe them out below */
  let I=islands(kind==='ring');if(I.dropped){const w=cam.right-cam.left,l=cam.left,t=cam.top;x0=l+I.x0/S*w;x1=l+I.x1/S*w;y1=t-I.y0/S*w;y0=t-I.y1/S*w;frame();I=islands(kind==='ring');}
  scene.remove(obj);free(obj);
  /* outline: the solid shape, dark, shifted all around behind the picture; then scaled down in steps for clean edges */
  const mk=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c;},sil=mk(S),sx=sil.getContext('2d');sx.drawImage(R.domElement,0,0);const id=sx.getImageData(0,0,S,S),D=id.data;for(let i=0;i<D.length;i+=4){D[i]=24;D[i+1]=18;D[i+2]=22;D[i+3]=D[i+3]>150?255:0;}for(let i=0;i<S*S;i++)if(!I.keep[i])D[i*4+3]=0;sx.putImageData(id,0,0);
  const big=mk(S),bx=big.getContext('2d'),o=2.1*K;for(let i=0;i<24;i++)bx.drawImage(sil,Math.cos(i/12*Math.PI)*o,Math.sin(i/12*Math.PI)*o);{const pic=mk(S),px=pic.getContext('2d');px.drawImage(R.domElement,0,0);if(I.dropped){px.globalCompositeOperation='destination-in';px.drawImage(big,0,0);}bx.drawImage(pic,0,0);}
  /* a faint light rim outside the dark line, so obsidian gear still stands out on a dark card */
  const rim=mk(S),rx=rim.getContext('2d'),w=3.1*K;for(let i=0;i<24;i++)rx.drawImage(sil,Math.cos(i/12*Math.PI)*w,Math.sin(i/12*Math.PI)*w);rx.globalCompositeOperation='source-in';rx.fillStyle='rgba(255,246,228,.34)';rx.fillRect(0,0,S,S);bx.globalCompositeOperation='destination-over';bx.drawImage(rim,0,0);
  const half=mk(S/2),hx=half.getContext('2d');hx.imageSmoothingQuality='high';hx.drawImage(big,0,0,S/2,S/2);const out=mk(N),ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(half,0,0,N,N);return out.toDataURL('image/webp',q);}
