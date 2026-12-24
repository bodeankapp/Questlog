/* One camera and one light rig for everything: the live hero (index.js) and the pre-rendered worlds (dev/world-page.js) use exactly this file,
   so ground and hero always share perspective, horizon, light and colour. */
import {THREE,AIR} from '../kit.js';
/* the camera looks straight ahead from CAM.y, CAM.d in front of the hero. Framing is only cropping: every stage shows a part of the same view */
export const CAM={d:8,y:1.95};
/* the world pictures: w x h pixels, u pixels per unit at the hero, x,y = the point between his feet */
export const PIC={w:1600,h:960,u:160,x:800,y:756};
/* projection for a box of w x h pixels in which one unit (at the hero) is u pixels and the feet stand at x,y */
export function project(cam,w,h,u,x,y){const n=.1,f=140,k=n/CAM.d/u;cam.projectionMatrix.makePerspective(-x*k,(w-x)*k,(y-CAM.y*u)*k,(y-CAM.y*u-h)*k,n,f);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.position.set(0,CAM.y,CAM.d);cam.rotation.set(0,0,0);cam.updateMatrixWorld();}
/* where the hero stands in a box: whole hero, a raised weapon and the companion always fit; pad = pixels kept free below the feet */
export function fit(w,h,pet){const low=.33,u=Math.min(h/(3.62+low),w/2/(pet?2.12:1.47));return {u,x:w/2,y:h-low*u-(h-(3.62+low)*u)/2};}
/* look: key = the brightest thing of the world, it throws the shadow; fill = soft light from the front; rim, rim2 = light from behind.
   Each is [colour, strength, [x,y,z] where it comes from]. sky/ground/hemi = light from above and the bounce of the ground. */
export const PLAIN={key:['#ffe0b0',3.6,[-3.2,5,3.6]],fill:['#7f93c4',.75,[4,1,3]],rim:['#ffb870',3.4,[3,3.4,-4.5]],rim2:['#8fa2ff',1,[-4,1.5,-4]],sky:'#b9c2dc',ground:'#3a2c1c',hemi:.85,exp:1.12,shade:['#0a0705',.0],pool:.55};
export function rig(scene){const g=new THREE.Group(),L={},H=new THREE.HemisphereLight();['key','fill','rim','rim2'].forEach(n=>{L[n]=new THREE.DirectionalLight();g.add(L[n],L[n].target);});g.add(H);scene.add(g);
  return {group:g,key:L.key,set(look){const k={...PLAIN,...look};['key','fill','rim','rim2'].forEach(n=>{const [c,i,p]=k[n];L[n].color.set(c);L[n].intensity=i;L[n].position.set(...p).normalize().multiplyScalar(26);});H.color.set(k.sky);H.groundColor.set(k.ground);H.intensity=k.hemi;
    AIR.amb.value.set(k.amb||'#5c5551');AIR.edge.value.set(k.edge||'#9e825f');if(!k.amb)AIR.amb.value.setRGB(.105,.088,.080);if(!k.edge)AIR.edge.value.setRGB(.34,.22,.11);return k;}};}
export function shadow(light,size,half,radius){light.castShadow=true;light.shadow.mapSize.set(size,size);const c=light.shadow.camera;c.left=c.bottom=-half;c.right=c.top=half;c.near=.5;c.far=70;c.updateProjectionMatrix();light.shadow.radius=radius;light.shadow.bias=-.002;light.shadow.normalBias=.02;}
