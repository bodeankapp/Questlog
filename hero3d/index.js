/* VIEWER: the 3D hero. VIEWER.create(host,{theme}) -> {set, resetView, setAutoRotate, setAzimuth, pause, resume, snapshot, destroy}
   set({tier, equipped:{slot:{kind,rarity,name,seed}|null}, companion, colors:{accent,cloth,cloth2,metal}, theme}) */
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {THREE,C,group,bake,free,dropMats,hash} from './kit.js';
import {rig,body} from './body.js';
import {figure,fit} from './figure.js';
export {BUILDS,SKINS} from './figure.js';
import * as helm from './parts/helm.js';import * as chest from './parts/chest.js';import * as legs from './parts/legs.js';import * as boots from './parts/boots.js';
import * as weapon from './parts/weapon.js';import * as trinket from './parts/trinket.js';import * as pets from './parts/pets.js';import * as stage from './parts/stage.js';
export const PARTS={helm,chest,legs,boots,weapon,trinket};
export const SLOTS=['chest','legs','boots','helm','weapon','trinket'],RAR=['common','uncommon','rare','ultra','legendary','mythic'];
let ok=null;
export function supported(){if(ok!==null)return ok;try{const c=document.createElement('canvas'),g=c.getContext('webgl2');ok=!!g;const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){ok=false;}return ok;}
export function norm(slot,e){if(!e)return null;if(typeof e==='string')e={rarity:e};const r=typeof e.rarity==='number'?e.rarity:Math.max(0,RAR.indexOf(e.rarity));return {slot,kind:e.kind||'',r,name:e.name||'',seed:hash(e.seed||e.name||slot+r)};}
/* builds the whole character. Returns {root, joints, ticks} */
export function character(cfg){C.skin=(cfg.look&&cfg.look.skin)||'#d19a6b';const colors=cfg.colors||{},look=cfg.look||{},fig=figure(look),J=rig(fig),grip={},hide={},ticks=[],eq={};SLOTS.forEach(s=>{eq[s]=norm(s,(cfg.equipped||{})[s]);});
  SLOTS.forEach(s=>{const e=eq[s];if(!e)return;let p=null;try{p=PARTS[s].build({...e,colors,eq,tier:cfg.tier|0,female:fig.female});}catch(x){console.warn('part',s,e.kind,x&&x.message);}if(!p)return;(p.hide||[]).forEach(h=>{hide[h]=1;});(p.grips||[]).forEach(h=>{grip[h]=1;});
    Object.keys(p.add||{}).forEach(a=>{if(J[a])[].concat(p.add[a]).forEach(m=>{if(m){m.userData.part=1;J[a].add(m);}});});if(p.tick)ticks.push(p.tick);if(p.pose)p.pose(J,fig);});
  /* the hero always wears something on the head: without a helm he gets the starter hood */
  if(!eq.helm&&helm.starterHood){try{const p=helm.starterHood(colors,eq,fig.female),a=p&&p.add||{head:p};((p&&p.hide)||[]).forEach(h=>{hide[h]=1;});Object.keys(a).forEach(n=>{if(J[n])[].concat(a[n]).forEach(m=>{if(m&&m.isObject3D){m.userData.part=1;J[n].add(m);}});});if(p&&p.tick)ticks.push(p.tick);}catch(x){console.warn('starter hood',x&&x.message);}}
  try{const w=trinket.aura&&trinket.aura(eq);if(w){Object.keys(w.add||{}).forEach(n=>[].concat(w.add[n]).forEach(m=>{if(m&&J[n]){m.userData.part=1;J[n].add(m);}}));if(w.tick)ticks.push(w.tick);}}catch(x){console.warn('aura',x&&x.message);}
  const B=body(colors,grip,fig.female);Object.keys(B).forEach(n=>{if(!hide[n])B[n].forEach(([a,m])=>{m.userData.part=1;J[a].add(m);});});
  /* bake every joint's pieces into a few meshes; joints keep moving */
  Object.keys(J).forEach(n=>{const j=J[n],own=j.children.filter(c=>c.userData.part);if(!own.length)return;const tmp=new THREE.Group();own.forEach(c=>tmp.add(c));const b=bake(tmp);free(tmp);if(look.build||look.female)fit(n,b,fig);j.add(b);});
  return {root:J.root,joints:J,ticks,eq};}
/* idle: breathing, slow looks around with a rest in between, weight from one leg to the other, cloth in the wind.
   Any piece with userData.live and userData.sway={x,y,z radians, s speed, p phase, one: outwards only} swings on its own hinge */
export function idle(J,t){if(!J.base){J.base={};J.sway=[];Object.keys(J).forEach(k=>{if(J[k]&&J[k].isObject3D)J.base[k]=J[k].rotation.clone();});J.y=J.hips.position.y;J.root.traverse(o=>{if(o.userData.sway)J.sway.push([o,o.rotation.clone(),o.userData.sway]);});}
  const S=Math.sin,b=S(t*1.7),w=S(t*.42),soft=v=>v*(1.5-.5*v*v),look=soft(soft(S(t*.37+.4)))-.38,gust=.7+.3*S(t*.31)+.12*S(t*.83),R=(n,x,y,z)=>{const r=J.base[n];if(r)J[n].rotation.set(r.x+x,r.y+y,r.z+z);};
  /* the hips drift sideways; the legs lean back by the same amount, so the boots stay planted */
  const dx=w*.028,lean=dx/1.2;J.hips.position.set(dx,J.y+b*.003,0);R('hips',0,0,w*.012);R('legL',0,0,-lean-w*.012);R('legR',0,0,-lean-w*.012);R('footL',0,0,lean);R('footR',0,0,lean);
  J.torso.scale.set(1+b*.007,1+b*.003,1+b*.016);R('torso',b*.014,w*.022+look*.02,-w*.022);R('head',-b*.012+S(t*.29)*.02,look*.092,w*.018);
  R('armL',S(t*.85)*.018,0,b*.022+w*.012);R('armR',S(t*.85+2)*.018,0,-b*.022+w*.012);R('foreL',b*.03+S(t*.6)*.02,0,0);R('foreR',-b*.025+S(t*.55)*.02,0,0);R('handL',0,0,S(t*.7+1)*.03);R('handR',0,0,S(t*.8)*.02);
  for(const [o,r,c] of J.sway){const p=t*(c.s||1)+(c.p||0),k=c.one?gust*(.5+.36*S(p)+.14*S(p*2.3)):gust*(.75*S(p)+.25*S(p*2.1+1));o.rotation.set(r.x+(c.x||0)*k,r.y+(c.y||0)*k,r.z+(c.z||0)*k);}}
export function lights(scene){const D=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);return l;},g=new THREE.Group();g.add(D('#ffe0b0',3.6,-3.2,5,3.6),D('#7f93c4',.75,4,1,3),D('#ffb870',3.4,3,3.4,-4.5),D('#8fa2ff',1.0,-4,1.5,-4));scene.add(g,new THREE.HemisphereLight('#b9c2dc','#3a2c1c',.85));return g;}
export function create(host,opts={}){if(!host||!supported())return null;let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch(e){return null;}
  R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;const cv=R.domElement;cv.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;outline:none;-webkit-tap-highlight-color:transparent';cv.setAttribute('aria-label','3D hero viewer');host.appendChild(cv);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,60),L=lights(scene),ctl=new OrbitControls(cam,cv),PHI=Math.PI/2-.04,TY=1.58;
  ctl.enablePan=false;ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.rotateSpeed=.8;ctl.autoRotate=true;ctl.autoRotateSpeed=1.4;ctl.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};ctl.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:null};cv.style.touchAction='pan-y';ctl.target.set(0,TY,0);
  let hero=null,pet=null,floor=null,sig='',psig='',cfg=null,alive=true,paused=false,seen=true,vis=!document.hidden,raf=0,last=0,t=0,lost=false,dist=8,spin=true,user=false;
  ctl.addEventListener('start',()=>{user=true;ctl.autoRotate=false;});
  /* fit hero, ground and room for a raised weapon (y 3.6, x +-1.45) into any box; spare height goes above and below */
  function frame(){const h=Math.tan(THREE.MathUtils.degToRad(cam.fov/2)),H=h*.975,e=Math.PI/2-PHI,c=Math.cos(e),n=Math.sin(e),off=cam.position.clone().sub(ctl.target),up=(y,z,T,D)=>((y-T)*c-z*n)/(D-(y-T)*n-z*c);
    let d=(pet?1.56:1.45)/(cam.aspect*H)+.3,T=TY;const fit=D=>{let a=.5,b=3;for(let i=0;i<22;i++){T=(a+b)/2;up(3.6,.1,T,D)>-up(-.12,.95,T,D)?a=T:b=T;}return up(3.6,.1,T,D);};if(fit(d)>H){let a=d,b=40;for(let i=0;i<22;i++){d=(a+b)/2;fit(d)>H?a=d:b=d;}fit(d);}
    const k=user?off.length()/dist:1;dist=d;ctl.target.y=T;ctl.minDistance=d*.55;ctl.maxDistance=d*1.25;const s=new THREE.Spherical().setFromVector3(off);s.radius=d*k;s.phi=PHI;cam.position.setFromSpherical(s).add(ctl.target);ctl.minPolarAngle=ctl.maxPolarAngle=PHI;ctl.update();}
  function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();frame();draw();}
  function put(o,on){if(o){scene.remove(o.root);free(o.root);}if(on)scene.add(on.root);return on;}
  function apply(c){cfg=c;const s=JSON.stringify([c.tier,c.equipped,c.colors,c.look]);if(s!==sig){sig=s;hero=put(hero,character(c));}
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
