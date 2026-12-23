/* draws one boss: strong key light, two rims in the boss colour, low camera, bloom around everything that glows */
import {THREE,free} from '../kit.js';
import {LIST} from 'boss-list';
export const ids=()=>Object.keys(LIST);
let R=null;
export function draw(id,W,H,opt={}){const mod=LIST[id],echo=!!opt.echo,o=mod.build({echo}),root=o.root||o,acc=o.accent||mod.accent||'#ff6a3a';
  if(!R){R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;}
  R.toneMappingExposure=o.exposure||1.2;R.setPixelRatio(1);R.setSize(W,H,false);const S=new THREE.Scene(),L=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);};
  L('#ffe2b8',3.5,-3,4.6,4.2);L('#8c9ccc',.8,4,.8,3);L(acc,4.6,3.6,3.0,-4.2);L(acc,3.0,-4.2,1.8,-3.6);S.add(new THREE.HemisphereLight('#b9c2dc','#2c2230',.85),root);
  const az=(opt.az||0)+(o.az!=null?o.az:.32),el=o.el!=null?o.el:-.05,cam=new THREE.PerspectiveCamera(26,W/H,.1,400);root.updateMatrixWorld(true);
  const pts=[],v=new THREE.Vector3();let tris=0;root.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;tris+=p.count/3;if(m.userData.k==='haze')return;for(let i=0;i<p.count;i+=2)pts.push(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).clone());});
  const bb=new THREE.Box3().setFromPoints(pts),c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3()).length(),dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));let D=sz*2,T=c.clone();
  for(let k=0;k<7;k++){cam.position.copy(T).addScaledVector(dir,D);cam.lookAt(T);cam.updateMatrixWorld();cam.updateProjectionMatrix();let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){v.copy(p).project(cam);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}
    const h=Math.tan(13*Math.PI/180)*D,rt=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);T.addScaledVector(rt,(x0+x1)/2*h*W/H).addScaledVector(up,(y0+y1)/2*h);const f=Math.max((x1-x0)/2,(y1-y0)/2)/(opt.fill||.93);D*=.15+.85*f;}
  if(opt.zoom){const t=T.clone();t.y+=(opt.ty||0)*sz*.5;cam.position.copy(t).addScaledVector(dir,D/opt.zoom);cam.lookAt(t);}cam.updateMatrixWorld();R.render(S,cam);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),feet=!opt.zoom;const bottom=0;
  const main=document.createElement('canvas');main.width=W;main.height=H;main.getContext('2d').drawImage(R.domElement,0,0);
  if(opt.plain){S.remove(root);free(root);return {cv:main,tris,acc};}
  /* bloom: only the glowing pieces, hidden behind solid ones where they are behind them */
  const seen=new Set();root.traverse(m=>{if(m.isMesh&&m.userData.k!=='glow'&&m.userData.k!=='haze'&&!seen.has(m.material)){seen.add(m.material);m.material.colorWrite=false;}});R.render(S,cam);seen.forEach(m=>{m.colorWrite=true;});
  const gl=document.createElement('canvas');gl.width=W;gl.height=H;gl.getContext('2d').drawImage(R.domElement,0,0);
  x.globalAlpha=.55;x.filter='blur('+(W*.035)+'px)';x.drawImage(gl,0,0);x.globalAlpha=1;x.filter='none';x.drawImage(main,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=.55;x.filter='blur('+(W*.012)+'px)';x.drawImage(gl,0,0);x.globalAlpha=.3;x.filter='blur('+(W*.035)+'px)';x.globalCompositeOperation='source-atop';x.drawImage(gl,0,0);
  S.remove(root);free(root);return {cv,tris,acc};}
