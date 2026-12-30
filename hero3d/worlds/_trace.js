/* the trace of a set in its world: its own weapon, the very model the hero holds (blade up, grip at 0). Only used by build(), so only in the picture */
import {THREE,rng} from '../kit.js';import {W,glow,k,metal} from './_kit.js';import {norm} from '../index.js';import {MYTH} from '../mythic/index.js';import {SETS} from '../sets/index.js';
export function trace(boss,kind,{at=[0,0,0],rot=[0,0,0],scale=1,down=false,sink=.2,neck=null}={}){const crown=!!(MYTH['m_'+boss]&&!SETS['s_'+boss+'_weapon']),id=crown?'m_'+boss:'s_'+boss+'_weapon',e=norm('weapon',{kind,rarity:crown?5:4,name:kind,seed:id,id}),eq={helm:null,chest:null,legs:null,boots:null,weapon:e,trinket:null},p=(crown?MYTH[id]:SETS[id]).build({...e,colors:{},eq,tier:3});
  let best=[],n=-1;Object.keys(p.add).filter(a=>/^hand/.test(a)).forEach(a=>{const l=[].concat(p.add[a]).filter(Boolean);let c=0;l.forEach(o=>o.traverse(m=>{if(m.isMesh)c+=m.geometry.attributes.position.count;}));if(c>n){n=c;best=l;}});
  const G=new THREE.Group(),O=new THREE.Group();best.forEach(o=>G.add(o));if(neck)best[0].add(metal(new THREE.CylinderGeometry(.045,.055,neck[1]-neck[0],7),neck[2],{at:[0,(neck[0]+neck[1])/2,0]}));/* a hand hides the gap in the hilt, here it shows */G.traverse(m=>{if(m.isMesh&&(m.userData.fx||m.userData.k==='haze'))m.visible=false;if(m.isMesh)m.userData.k=m.userData.k||'metal';});const rm=[];G.traverse(m=>{if(m.isMesh&&!m.visible)rm.push(m);});rm.forEach(m=>m.parent.remove(m));
  const b=new THREE.Box3().setFromObject(G);if(down){G.rotation.z=Math.PI;G.position.y=b.max.y-sink;}else G.position.y=-b.min.y-sink;
  O.add(G);O.position.set(...at);O.rotation.set(...rot);O.scale.setScalar(scale);return O;}
/* the picture for the Hero page (build(true) -> w-<id>-h.webp): there the weapon stands close by the hero, in the free strip between the gear tiles and him, so the world can stay centred.
   Weapon and what lies around its foot move together from [x,z] to `to`; s = size, y = height */
export const HV=-.98;
export function stand(hv,[x,z],{to=[HV,z],s=1,y=0}={},...kids){const g=new THREE.Group();kids.forEach(o=>g.add(o));if(hv){g.scale.setScalar(s);g.position.set(to[0]-x*s,y,to[1]-z*s);}return g;}
