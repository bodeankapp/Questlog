/* Who the hero is: build (bruiser, mid, assassin), male or female, skin. One rig and one set of gear for everybody:
   figure() gives the proportions, rig() places the joints with them, and fit() reshapes every finished piece on its joint. The male bruiser is the 1:1 original. */
import {THREE,C} from './kit.js';
export const BUILDS=['bruiser','mid','assassin'];
export const SKINS=['#f3cfae','#e6b58a','#d19a6b','#b87f52','#9a6440','#7a4b30','#5c3825','#42281c','#86a05c','#8f9cc6'];
/* sh shoulder width, ch chest, wa waist, dp depth, hp hips, ar arm thickness, al arm length, lt thigh, lc calf, ll leg length, ty trunk height, hd head, hn hands */
const B={bruiser:{sh:1,ch:1,wa:1,dp:1,hp:1,ar:1,al:1,lt:1,lc:1,ll:1,ty:1,hd:1,hn:1},
 mid:{sh:.80,ch:.81,wa:.78,dp:.85,hp:.85,ar:.76,al:1,lt:.82,lc:.84,ll:1.08,ty:1,hd:.95,hn:.92},
 assassin:{sh:.63,ch:.66,wa:.60,dp:.70,hp:.69,ar:.58,al:1.05,lt:.64,lc:.68,ll:1.13,ty:.99,hd:.89,hn:.85}};
const F={sh:.81,ch:.85,wa:.76,dp:.90,hp:1.10,ar:.75,al:.97,lt:1.02,lc:.84,ll:1.02,ty:.97,hd:.94,hn:.85};
export function figure(look={}){const b=B[look.build]||B.bruiser,f=!!look.female,o={female:f};Object.keys(b).forEach(k=>{o[k]=b[k]*(f?F[k]:1);});o.ft=(o.lc+1)/2*(f?.92:1);o.dy=1.13*(o.ll-1)-.17*(1-o.ft);return o;}
const mix=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t)),bell=(y,c,w)=>Math.exp(-((y-c)/w)*((y-c)/w));
/* per joint: where a point of the original goes */
function warp(n,g){const k=n.replace(/[LR]$/,'');
  if(k==='head')return p=>p.multiplyScalar(g.hd);
  if(k==='hand')return p=>p.multiplyScalar(g.hn);
  if(k==='foot')return p=>p.multiplyScalar(g.ft);
  if(k==='torso')return p=>{const y=p.y,w=y<.25?mix(g.hp,g.wa,(y+.10)/.25):mix(g.wa,g.ch,(y-.25)/.27),z=mix(g.dp*(g.female?.93:1),g.dp,(y-.2)/.25);p.x*=mix(w,Math.min(g.ch,g.sh),(y-.55)/.2);p.z=p.z*z+(g.female&&p.z>0?.045*bell(y,.50,.14)*Math.min(1,p.z/.2):0);p.y*=g.ty;return p;};
  if(k==='back')return p=>{p.x*=g.ch;p.z*=g.dp;p.y*=p.y<0?(g.ll+1)/2:g.ty;return p;};
  if(k==='hips'||k==='belt')return p=>{p.x*=g.hp;p.z*=mix(g.dp,1,.25);if(p.y<0)p.y*=(g.ll+1)/2;return p;};
  /* shoulder pads keep a little more size than the arm under them */
  if(k==='arm')return p=>{const r=mix(g.ar,(g.ar*2+1)/3,(p.y+.32)/.2);p.x*=r;p.z*=r;p.y*=p.y<0?g.al:r;return p;};
  if(k==='fore')return p=>{p.x*=g.ar;p.z*=g.ar;p.y*=g.al;return p;};
  if(k==='leg')return p=>{const r=mix(g.lt,g.lc,(-p.y-.1)/.5);p.x*=r;p.z*=r;p.y*=g.ll;return p;};
  if(k==='shin')return p=>{const r=mix(g.lc,(g.lc+g.ft)/2,(-p.y-.25)/.3);p.x*=r;p.z*=r;p.y*=g.ll;return p;};
  return null;}
/* reshapes everything that hangs on a joint. Pieces that move by themselves keep their own hinge, which moves along */
export function fit(n,obj,g){const w=warp(n,g);if(!w)return;const v=new THREE.Vector3(),o=new THREE.Vector3();
  (function walk(x,P,Q){x.updateMatrix();const M=P.clone().multiply(x.matrix);/* the hinge */o.setFromMatrixPosition(M);w(o);const N=M.clone().setPosition(o);x.position.copy(o.clone().applyMatrix4(Q.clone().invert()));/* userData.rigid: only moves along, keeps its shape (a round sun stays round) */if(x.userData.rigid){const k=(g.ch+1)/2;x.scale.multiplyScalar(k);return;}
    if(x.isMesh){const inv=N.clone().invert(),a=x.geometry.attributes[x.userData.fx?'aP':'position'];/* particles: the places where they are born */for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(M);w(v);v.applyMatrix4(inv);a.setXYZ(i,v.x,v.y,v.z);}a.needsUpdate=true;if(!x.userData.fx){x.geometry.computeVertexNormals();x.geometry.computeBoundingSphere();x.geometry.computeBoundingBox();}}
    x.children.forEach(c=>walk(c,M,N));})(obj,new THREE.Matrix4(),new THREE.Matrix4());}
/* colours a skin shade that was picked for the original tan */
const base=new THREE.Color('#d19a6b');
export function skinShade(skin){if(!skin||skin==='#d19a6b')return h=>h;const t=new THREE.Color(skin),k=[t.r/base.r,t.g/base.g,t.b/base.b];return h=>{const c=new THREE.Color(h);c.setRGB(Math.min(1,c.r*k[0]),Math.min(1,c.g*k[1]),Math.min(1,c.b*k[2]));return '#'+c.getHexString();};}
