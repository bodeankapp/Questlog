/* runs in the headless page of chests.mjs: one chest, always the same camera, so its pictures lie exactly on top of each other */
import {THREE,free} from '../kit.js';
import {build,TIERS} from '../chests.js';
export {TIERS};export {scene} from '../chestscene.js';
let R=null;const RIM={wood:'#ffb070',iron:'#7ec4ff',gold:'#ffb45a',legend:'#ffd35a',mythic:'#ff5a2a',quest:'#6ff0dc'};
/* view: 'open' angle in radians, light 0..1 inside, leak = only the light in the seams, tight = framed for a small icon */
export function draw(tier,N,{open=0,light=0,leak=false,tight=false,q=.86,raw=false}={}){const S2=N*2;if(!R){R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.setPixelRatio(1);}R.setSize(S2,S2,false);
  const b=build(tier),S=new THREE.Scene(),L=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);},Q=b.quest;
  L('#ffe6c0',3.4,-3,4.4,4.6);L('#8c9ccc',.9,4,.8,3);L(RIM[tier],4.4,3.6,3,-4.2);L(RIM[tier],2.8,-4.2,1.8,-3.6);S.add(new THREE.HemisphereLight('#b9c2dc','#2c2230',.95),b.root);
  b.lid.rotation.x=-open;b.inner.visible=open>.3;b.lit.visible=open>0&&open<.3;b.seam.visible=leak;if(light>0){const p=new THREE.PointLight(b.glow,light*9,4,1.2);p.position.set(0,1.15,.05);S.add(p);}
  const az=.33,el=.34,cam=new THREE.PerspectiveCamera(24,1,.1,60),T=Q?new THREE.Vector3(0,1.02,-.1):tight?new THREE.Vector3(0,open?1.02:.8,-.1):new THREE.Vector3(0,1.1,-.15),dist=Q?10.6:tight?(open?8.9:tier==='legend'?9.4:8):8.9;
  cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(T);cam.lookAt(T);cam.updateMatrixWorld();
  const mk=()=>{const c=document.createElement('canvas');c.width=c.height=S2;return c;},grab=()=>{const c=mk();c.getContext('2d').drawImage(R.domElement,0,0);return c;},out=mk(),x=out.getContext('2d');
  const hide=(k,on)=>b.root.traverse(m=>{if(m.isMesh&&k(m))m.material.colorWrite=on;}),isGlow=m=>m.userData.k==='glow';
  if(leak){hide(m=>!isGlow(m),false);/* gems keep dark too: only the seams shine */b.root.traverse(m=>{if(m.isMesh&&isGlow(m)){let p=m,s=false;while(p){if(p===b.seam)s=true;p=p.parent;}if(!s)m.visible=false;}});R.render(S,cam);hide(m=>!isGlow(m),true);const g=grab();
    for(const [w,a] of [[.05,.55],[.02,.7],[.006,1]]){x.globalAlpha=a;x.filter='blur('+S2*w+'px)';x.drawImage(g,0,0);x.drawImage(g,0,0);}x.filter='none';x.globalAlpha=1;x.drawImage(g,0,0);}
  else{R.render(S,cam);const main=grab();hide(m=>!isGlow(m),false);R.render(S,cam);hide(m=>!isGlow(m),true);const gl=grab();
    if(!tight){x.globalAlpha=.6;x.filter='blur('+S2*.03+'px)';x.drawImage(gl,0,0);}x.globalAlpha=1;x.filter='none';x.drawImage(main,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.6;x.filter='blur('+S2*.012+'px)';x.globalCompositeOperation='lighter';x.drawImage(gl,0,0);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';}
  if(tight){/* the dark line around small icons, as in icons-page.js */const sil=mk(),y=sil.getContext('2d');y.drawImage(out,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#181216';y.fillRect(0,0,S2,S2);x.globalCompositeOperation='destination-over';for(let i=0;i<20;i++)x.drawImage(sil,Math.cos(i/10*Math.PI)*S2*.013,Math.sin(i/10*Math.PI)*S2*.013);x.globalCompositeOperation='source-over';}
  S.remove(b.root);free(b.root);const f=document.createElement('canvas');f.width=f.height=N;const z=f.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(out,0,0,N,N);return raw?f:f.toDataURL('image/webp',q);}
export async function sheet(tiers,N){const V=[{},{open:.22,light:.6},{open:1.0,light:1},{open:1.75,light:1.2},{leak:true},{tight:true}],c=document.createElement('canvas');c.width=N*V.length;c.height=N*tiers.length;const x=c.getContext('2d');x.fillStyle='#10121c';x.fillRect(0,0,c.width,c.height);
  tiers.forEach((t,j)=>V.forEach((v,i)=>x.drawImage(draw(t,N,{...v,raw:true}),i*N,j*N)));return c.toDataURL();}
