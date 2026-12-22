/* VIEWER: the 3D hero. VIEWER.create(host,{theme}) -> {set, resetView, setAutoRotate, setAzimuth, pause, resume, snapshot, destroy}
   set({tier, equipped:{slot:{kind,rarity,name,seed}|null}, companion, colors:{accent,cloth,cloth2,metal}, theme}) */
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {THREE,group,bake,free,dropMats,hash} from './kit.js';
import {rig,body} from './body.js';
import * as helm from './parts/helm.js';import * as chest from './parts/chest.js';import * as legs from './parts/legs.js';import * as boots from './parts/boots.js';
import * as weapon from './parts/weapon.js';import * as trinket from './parts/trinket.js';import * as pets from './parts/pets.js';import * as stage from './parts/stage.js';
export const PARTS={helm,chest,legs,boots,weapon,trinket};
export const SLOTS=['chest','legs','boots','helm','weapon','trinket'],RAR=['common','uncommon','rare','ultra','legendary','mythic'];
let ok=null;
export function supported(){if(ok!==null)return ok;try{const c=document.createElement('canvas'),g=c.getContext('webgl2');ok=!!g;const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){ok=false;}return ok;}
export function norm(slot,e){if(!e)return null;if(typeof e==='string')e={rarity:e};const r=typeof e.rarity==='number'?e.rarity:Math.max(0,RAR.indexOf(e.rarity));return {slot,kind:e.kind||'',r,name:e.name||'',seed:hash(e.seed||e.name||slot+r)};}
/* builds the whole character. Returns {root, joints, ticks} */
export function character(cfg){const colors=cfg.colors||{},J=rig(),B=body(colors),hide={},ticks=[],eq={};SLOTS.forEach(s=>{eq[s]=norm(s,(cfg.equipped||{})[s]);});
  SLOTS.forEach(s=>{const e=eq[s];if(!e)return;let p=null;try{p=PARTS[s].build({...e,colors,eq,tier:cfg.tier|0});}catch(x){console.warn('part',s,e.kind,x&&x.message);}if(!p)return;(p.hide||[]).forEach(h=>{hide[h]=1;});
    Object.keys(p.add||{}).forEach(a=>{if(J[a])[].concat(p.add[a]).forEach(m=>{if(m){m.userData.part=1;J[a].add(m);}});});if(p.tick)ticks.push(p.tick);if(p.pose)p.pose(J);});
  Object.keys(B).forEach(n=>{if(!hide[n])B[n].forEach(([a,m])=>{m.userData.part=1;J[a].add(m);});});
  /* bake every joint's pieces into a few meshes; joints keep moving */
  Object.keys(J).forEach(n=>{const j=J[n],own=j.children.filter(c=>c.userData.part);if(!own.length)return;const tmp=new THREE.Group();own.forEach(c=>tmp.add(c));const b=bake(tmp);free(tmp);j.add(b);});
  return {root:J.root,joints:J,ticks,eq};}
/* idle: breathing, a slow look around, a sway of the arms */
export function idle(J,t){const b=Math.sin(t*1.7);if(!J.base){J.base={};Object.keys(J).forEach(k=>{if(J[k]&&J[k].isObject3D)J.base[k]=J[k].rotation.clone();});J.y=J.hips.position.y;}
  const R=(n,x,y,z)=>{const r=J.base[n];J[n].rotation.set(r.x+x,r.y+y,r.z+z);};J.hips.position.y=J.y+b*.006-.006;J.torso.scale.set(1+b*.006,1,1+b*.012);R('torso',b*.012,Math.sin(t*.5)*.02,0);R('head',-b*.012,Math.sin(t*.43)*.13,0);R('armL',0,0,b*.02);R('armR',0,0,-b*.02);R('foreL',b*.03,0,0);R('foreR',-b*.025,0,0);R('handR',0,0,Math.sin(t*.8)*.02);}
export function lights(scene){const key=new THREE.DirectionalLight('#ffe2b8',3.1);key.position.set(-3,5,4.5);const fill=new THREE.DirectionalLight('#8fa6d8',.9);fill.position.set(4,1.5,3);const rim=new THREE.DirectionalLight('#ffb066',2.6);rim.position.set(2.5,3.5,-5);const rim2=new THREE.DirectionalLight('#7f9bff',1.3);rim2.position.set(-4,2,-4);const g=new THREE.Group();g.add(key,fill,rim,rim2);scene.add(g,new THREE.HemisphereLight('#cfd6ea','#4a3a28',1.05));return g;}
export function create(host,opts={}){if(!host||!supported())return null;let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch(e){return null;}
  R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;const cv=R.domElement;cv.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;outline:none;-webkit-tap-highlight-color:transparent';cv.setAttribute('aria-label','3D hero viewer');host.appendChild(cv);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,60),L=lights(scene),ctl=new OrbitControls(cam,cv),PHI=Math.PI/2-.04,TY=1.58;
  ctl.enablePan=false;ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.rotateSpeed=.8;ctl.autoRotate=true;ctl.autoRotateSpeed=1.4;ctl.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};ctl.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:null};cv.style.touchAction='pan-y';ctl.target.set(0,TY,0);
  let hero=null,pet=null,floor=null,sig='',psig='',cfg=null,alive=true,paused=false,seen=true,vis=!document.hidden,raf=0,last=0,t=0,lost=false,dist=8,spin=true,user=false;
  ctl.addEventListener('start',()=>{user=true;ctl.autoRotate=false;});
  function frame(){const a=cam.aspect,h=Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),d=Math.max(3.65/(2*h),2.9/(a*2*h)),k=user?cam.position.distanceTo(ctl.target)/dist:1;dist=d;ctl.minDistance=d*.55;ctl.maxDistance=d*1.25;const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));s.radius=d*k;s.phi=PHI;cam.position.setFromSpherical(s).add(ctl.target);ctl.minPolarAngle=ctl.maxPolarAngle=PHI;ctl.update();}
  function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame();draw();}
  function put(o,on){if(o){scene.remove(o.root);free(o.root);}if(on)scene.add(on.root);return on;}
  function apply(c){cfg=c;const s=JSON.stringify([c.tier,c.equipped,c.colors]);if(s!==sig){sig=s;hero=put(hero,character(c));}
    const p=c.companion+'|'+JSON.stringify(c.colors);if(p!==psig){psig=p;let q=null;try{q=c.companion?pets.build(c.companion,c.colors||{}):null;}catch(e){console.warn('pet',e&&e.message);}pet=put(pet,q);}
    if(!floor)floor=put(null,stage.build(c.colors||{}));}
  function draw(){if(!alive||lost||!hero||!cv.width)return;try{L.rotation.y=ctl.getAzimuthalAngle();idle(hero.joints,t);hero.ticks.forEach(f=>f(t));if(pet&&pet.tick)pet.tick(t);if(floor&&floor.tick)floor.tick(t);R.render(scene,cam);}catch(e){}}
  const go=()=>alive&&!paused&&seen&&vis&&!lost;function loop(n){raf=0;if(!go()){last=0;return;}raf=requestAnimationFrame(loop);const dt=last?Math.min((n-last)/1e3,.1):.016;last=n;t+=dt;ctl.update(dt);draw();}
  function start(){if(go()&&!raf){last=0;raf=requestAnimationFrame(loop);}}function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  let ro=null,io=null;try{ro=new ResizeObserver(size);ro.observe(host);}catch(e){window.addEventListener('resize',size);}try{io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)start();});io.observe(host);}catch(e){}
  const onVis=()=>{vis=!document.hidden;if(vis)start();},onLost=e=>{e.preventDefault();lost=true;stop();},onBack=()=>{lost=false;sig=psig='';if(floor){put(floor,null);floor=null;}if(cfg)apply(cfg);start();};document.addEventListener('visibilitychange',onVis);cv.addEventListener('webglcontextlost',onLost);cv.addEventListener('webglcontextrestored',onBack);
  cam.position.set(0,TY,8);size();
  return {_dbg:()=>({scene,cam,R,hero}),set(c){if(!alive)return;try{apply(c||{});}catch(e){console.warn('VIEWER set failed',e&&e.message);}if(!raf)draw();start();},
    resetView(){user=false;cam.position.setFromSpherical(new THREE.Spherical(dist,PHI,0)).add(ctl.target);ctl.autoRotate=spin;ctl.update();draw();},setAutoRotate(v){spin=!!v;ctl.autoRotate=spin;if(spin)user=false;},setAzimuth(a){const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));s.theta=a;cam.position.setFromSpherical(s).add(ctl.target);ctl.update();draw();},
    pause(){paused=true;stop();},resume(){paused=false;start();},snapshot(){try{draw();return cv.toDataURL('image/png');}catch(e){return '';}},
    destroy(){if(!alive)return;alive=false;stop();try{ro&&ro.disconnect();io&&io.disconnect();}catch(e){}window.removeEventListener('resize',size);document.removeEventListener('visibilitychange',onVis);ctl.dispose();[hero,pet,floor].forEach(o=>o&&free(o.root));dropMats();try{R.dispose();R.forceContextLoss();}catch(e){}cv.remove();}};}
