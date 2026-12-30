/* draws one world exactly as the live viewer sees it: same camera, lights, tone mapping. Then glow and a little shading by hand */
import {THREE,free} from '../kit.js';
import {rig,project,shadow,PIC,CAM} from '../worlds/light.js';
import {LIST} from 'world-list';
let R=null;const canv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
export function draw(id,K=2,hv){const mod=LIST[id],W=PIC.w*K,H=PIC.h*K,o=mod.build(hv),root=o.root||o,look=mod.look;
  if(!R){R=new THREE.WebGLRenderer({alpha:false,antialias:true,preserveDrawingBuffer:true,stencil:false});R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;}R.setPixelRatio(1);R.setSize(W,H,false);R.setClearColor(look.haze?look.haze[0]:'#000',1);
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(),L=rig(S),l=L.set(look);R.toneMappingExposure=l.exp;shadow(L.key,4096,look.reach||15,2.2);S.add(root);if(look.haze)S.fog=new THREE.Fog(look.haze[0],look.haze[1],look.haze[2]);project(cam,W,H,PIC.u*K,PIC.x*K,PIC.y*K);
  let tris=0,waters=[],seen=new Set();root.traverse(m=>{if(!m.isMesh)return;tris+=m.geometry.attributes.position.count/3;const k=m.userData.k;if(k==='water')waters.push(m);if(['wmatte','wmetal','matte','metal'].includes(k)){m.castShadow=m.userData.cast!==false;m.receiveShadow=true;}if(k!=='lamp'&&k!=='glow'&&k!=='haze')seen.add(m.material);});
  if(waters.length){/* the mirror image: the world upside down, only what is above the water */const y=waters[0].userData.y,g=new THREE.Group();waters.forEach(m=>{m.visible=false;});S.remove(root);g.add(root);g.scale.y=-1;g.position.y=2*y;S.add(g);R.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,-1,0),y+.002)];R.render(S,cam);R.clippingPlanes=[];S.remove(g);S.add(root);
    const c=canv(W,H);c.getContext('2d').drawImage(R.domElement,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;waters.forEach(m=>{m.visible=true;m.material.uniforms.map.value=t;if(S.fog){m.material.uniforms.fogC.value.copy(S.fog.color).convertLinearToSRGB();m.material.uniforms.fogN.value.set(S.fog.near,S.fog.far);}});}
  R.render(S,cam);const main=canv(W,H);main.getContext('2d').drawImage(R.domElement,0,0);
  /* only what glows, hidden where something solid stands before it */
  const fog=S.fog;S.fog=null;R.setClearColor('#000',1);const hz=[];root.traverse(m=>{if(m.isMesh&&m.userData.k==='haze'){hz.push(m);m.visible=false;}});seen.forEach(m=>{m.colorWrite=false;});R.render(S,cam);seen.forEach(m=>{m.colorWrite=true;});hz.forEach(m=>{m.visible=true;});S.fog=fog;
  const gl=canv(W,H);gl.getContext('2d').drawImage(R.domElement,0,0);const c=canv(PIC.w,PIC.h),x=c.getContext('2d'),B=look.bloom==null?1:look.bloom;x.imageSmoothingQuality='high';x.drawImage(main,0,0,PIC.w,PIC.h);x.globalCompositeOperation='lighter';
  [[.006,.45],[.02,.5],[.055,.42]].forEach(([r,a])=>{x.globalAlpha=a*B;x.filter='blur('+PIC.w*r+'px)';x.drawImage(gl,0,0,PIC.w,PIC.h);});x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='multiply';
  /* calm, darker top for name and gold; the nearest ground a little darker. Both stay away from hero and feet */
  const g=x.createLinearGradient(0,0,0,PIC.h),d=look.top==null?.42:look.top,e=look.low==null?.35:look.low,v=q=>'rgb('+[q,q,q].map(a=>Math.round(a*255)).join()+')';g.addColorStop(0,v(1-d));g.addColorStop(.12,v(1-d*.75));g.addColorStop(.34,v(1));g.addColorStop((PIC.y+48)/PIC.h,v(1));g.addColorStop(1,v(1-e));x.fillStyle=g;x.fillRect(0,0,PIC.w,PIC.h);x.globalCompositeOperation='source-over';
  S.remove(root);free(root);return {cv:c,tris:Math.round(tris)};}
