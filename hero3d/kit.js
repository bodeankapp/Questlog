/* Style kit for the low-poly hero: faceted shapes, earthy painted colours, torn cloth. Every part file uses only this kit.
   Units: the hero is 3.2 units tall and faces +z; +x is the hero's LEFT hand side as seen from behind (screen right from the front). */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE};
/* small seeded random, so the same item always looks the same */
export function rng(seed){let a=(seed>>>0)||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
export function hash(s){let h=2166136261;s=String(s||'');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
/* earthy base colours */
export const C={skin:'#d19a6b',hair:'#4a3020',linen:'#d8c29a',cloth:'#4b5366',clothDark:'#333a4a',olive:'#6c7048',moss:'#4e5636',leather:'#8a5432',leatherDark:'#55331f',strap:'#6d4227',rust:'#c25a2c',orange:'#d8702f',bone:'#e2d3ae',
  iron:'#8b8f94',steel:'#b4bcc4',darkSteel:'#4a5160',brass:'#c29a4b',gold:'#e0b04a',ivory:'#efe4c8',violet:'#6b4a9c',violetDark:'#35284f',obsidian:'#231f28',ember:'#ff7a2a',blue:'#4c79a8',green:'#5c8a4f',wood:'#7a5232',red:'#a83a2c'};
/* One look per rarity (0 common .. 5 mythic). main = biggest surface, trim = edges, under = cloth beneath, glow = null or light colour */
export const RARITY=[
 {main:C.leather,main2:C.leatherDark,trim:C.strap,under:C.linen,cloth:'#8d7a55',metal:C.iron,glow:null},
 {main:'#7d8288',main2:'#5b6066',trim:C.leather,under:C.olive,cloth:C.moss,metal:C.iron,glow:null},
 {main:'#93a7b8',main2:'#5f7488',trim:C.brass,under:'#3f5f86',cloth:C.blue,metal:C.steel,glow:null},
 {main:'#54466f',main2:C.violetDark,trim:'#a9a2bd',under:'#3a2f55',cloth:C.violet,metal:'#8f86a8',glow:'#b06cff'},
 {main:C.ivory,main2:'#cbb98f',trim:C.gold,under:'#8c3b2a',cloth:'#a8412f',metal:C.gold,glow:'#ffd35a'},
 {main:C.obsidian,main2:'#3a2f36',trim:'#7c3420',under:'#1a161d',cloth:'#5c1f1a',metal:'#4a3f48',glow:C.ember}];
/* painterly material: flat facets, vertex colours and soft brush-like noise */
const NOISE=`
float qh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float qn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(qh(i),qh(i+vec3(1,0,0)),f.x),mix(qh(i+vec3(0,1,0)),qh(i+vec3(1,1,0)),f.x),f.y),mix(mix(qh(i+vec3(0,0,1)),qh(i+vec3(1,0,1)),f.x),mix(qh(i+vec3(0,1,1)),qh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* the air of the current world: how shadows stay readable (amb) and what facets that turn away catch (edge). worlds/light.js sets both */
export const AIR={amb:{value:new THREE.Color().setRGB(.105,.088,.080)},edge:{value:new THREE.Color().setRGB(.34,.22,.11)}};
/* far: for scenery. The brush noise grows with the distance, so far things keep the same visible strokes */
export function paint(m,edge,far){m.onBeforeCompile=s=>{s.uniforms.airA=AIR.amb;s.uniforms.airE=AIR.edge;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;varying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position;int bi=gl_VertexID%3;vB=vec3(bi==0?1.:0.,bi==1?1.:0.,bi==2?1.:0.);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;varying vec3 vB;uniform vec3 airA;uniform vec3 airE;'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>
  /* gouache look: crisp overlapping patches, long dry strokes and speckle; chipped light wear along facet edges */
  vec3 vP=vQ${far?'/max(1.,vViewPosition.z/8.)':''};
  float qa=qn(vP*vec3(7.,5.,7.)),qb=qn(vec3(vP.x*34.+vP.y*9.,vP.y*7.,vP.z*34.)),qc=qn(vP*60.);
  vec3 qw=diffuseColor.rgb;diffuseColor.rgb*=(.80+.34*(qb*.65+qc*.35))*mix(${edge>.3?'.95,1.06':'.86,1.14'},smoothstep(.40,.47,qa)*.5+smoothstep(.60,.65,qa+(qb-.5)*.18)*.5);
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.99,.99,1.0),diffuseColor.rgb*vec3(1.10,1.0,.86),smoothstep(.40,.70,qa));
  vec3 fw=fwidth(vB);vec3 e3=smoothstep(vec3(0.),fw*1.5+.010,vB);float ed=1.-min(min(e3.x,e3.y),e3.z);diffuseColor.rgb+=qw*ed*${edge}*${edge>.3?'(.25+.75*smoothstep(.42,.72,qb))':'(.15+1.5*smoothstep(.42,.72,qb))'};`)
  /* shadows stay warm and readable; facets that turn away from the camera catch a little warm light */
  .replace('#include <opaque_fragment>',`float qr=1.-abs(dot(normal,normalize(vViewPosition)));outgoingLight+=diffuseColor.rgb*(airA+airE*qr*qr*qr);
#include <opaque_fragment>`);};m.customProgramCacheKey=()=>'qpaint'+edge+(far?'far':'');return m;}
/* the three solid materials in one, chosen per vertex (aK: 0 matte, 1 metal, 2 glow): a whole joint of the hero is one draw call. Same look as the separate ones */
function paintAll(m){paint(m,'.20');const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aK;varying float vK;').replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vK;').replace('mix(.86,1.14,','mix(mix(.86,.95,isM),mix(1.14,1.06,isM),').replace('/* gouache look','float isM=step(.5,vK);/* gouache look').replace("ed*.20*(.15+1.5*smoothstep(.42,.72,qb))","ed*mix(.20*(.15+1.5*smoothstep(.42,.72,qb)),.45*(.25+.75*smoothstep(.42,.72,qb)),isM)")
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.95,.38,isM);').replace('#include <metalnessmap_fragment>','float metalnessFactor=.30*isM;').replace('#include <tonemapping_fragment>','#include <tonemapping_fragment>\nif(vK>1.5)gl_FragColor.rgb=vColor.rgb;');};m.customProgramCacheKey=()=>'qpaintall';return m;}
let M=null;
export function mats(){if(!M)M={
  matte:paint(new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,metalness:0,side:THREE.DoubleSide}),'.20'),
  metal:paint(new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.38,metalness:.30,side:THREE.DoubleSide}),'.45'),
  all:paintAll(new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,metalness:0,side:THREE.DoubleSide})),
  glow:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false}),
  haze:new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.35,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,side:THREE.DoubleSide,toneMapped:false})};return M;}
export function dropMats(){if(M)Object.values(M).forEach(m=>m.dispose());M=null;}
/* ---- geometry ---- */
/* loft: stack polygon rings into a faceted solid. ring = {y, rx, rz, n?, x?, z?, rot?, sq? (0 round .. 1 boxy), pts? [[x,z],..]} from low y to high y */
export function loft(rings,{n=7,rot=0,cap=true,jag=0,seed=1}={}){const r=rng(seed),R=rings.map(q=>{const k=q.pts?q.pts.length:n,o=[];for(let i=0;i<k;i++){if(q.pts){o.push([q.pts[i][0]+(q.x||0),q.y,q.pts[i][1]+(q.z||0)]);continue;}
    const a=(i/k)*Math.PI*2+rot+(q.rot||0),c=Math.cos(a),s=Math.sin(a),e=1+(q.sq||0)*(1/Math.max(Math.abs(c),Math.abs(s))-1),j=1+(r()-.5)*2*jag;o.push([c*q.rx*e*j+(q.x||0),q.y+(r()-.5)*jag*q.rx,s*q.rz*e*j+(q.z||0)]);}return o;});
  const v=[],t=(a,b,c)=>v.push(...a,...b,...c),k=R[0].length;
  for(let y=0;y<R.length-1;y++)for(let i=0;i<k;i++){const j=(i+1)%k,a=R[y][i],b=R[y][j],c=R[y+1][j],d=R[y+1][i];if((i+y)%2){t(a,d,b);t(b,d,c);}else{t(a,d,c);t(a,c,b);}}
  if(cap)[[R[0],0],[R[R.length-1],1]].forEach(([q,up])=>{const m=q.reduce((s,p)=>[s[0]+p[0]/k,s[1]+p[1]/k,s[2]+p[2]/k],[0,0,0]);for(let i=0;i<k;i++){const j=(i+1)%k;up?t(q[i],m,q[j]):t(q[i],q[j],m);}});
  return geo(v);}
export function geo(v){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;}
/* flat outline (x,y) given thickness along z, with a sharpened edge when bevel > 0: blades, plates, crests, buckles */
export function plate(pts,depth,{bevel=0}={}){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,depth-bevel*2),bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:1,curveSegments:2});g.translate(0,0,-depth/2+bevel);return g;}
export function box(w,h,d,{top=1,topZ=top,y=0}={}){return loft([{y:y-h/2,pts:[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].reverse()},{y:y+h/2,pts:[[-w/2*top,-d/2*topZ],[w/2*top,-d/2*topZ],[w/2*top,d/2*topZ],[-w/2*top,d/2*topZ]].reverse()}]);}
export function gem(r,h=1.5){const g=new THREE.OctahedronGeometry(r,0);g.scale(1,h,1);return g;}
export function rock(r,seed=1,jag=.22){const g=new THREE.IcosahedronGeometry(r,0),p=g.attributes.position,q=rng(seed),m={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(a=>a.toFixed(3)).join();const f=m[k]||(m[k]=1+(q()-.5)*2*jag);p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f);}return g;}
export function ring(r,tube,{n=8,m=4,arc=Math.PI*2}={}){return new THREE.TorusGeometry(r,tube,m,n,arc);}
/* hanging cloth: w wide, h long, top edge at y=0, hangs down -y, faces +z. torn = ragged hem, bow = curve around the body, flare = wider at the hem */
export function cloth(w,h,{nx=5,ny=4,torn=.25,bow=.12,flare=.2,wave=.05,seed=1}={}){const r=rng(seed),P=[];for(let y=0;y<=ny;y++){P[y]=[];for(let x=0;x<=nx;x++){const u=x/nx-.5,v=y/ny;P[y][x]=[u*w*(1+flare*v),-h*v-(y===ny?r()*torn*h:0)+(y===ny&&x%2?torn*h*.6:0),-4*u*u*bow+(r()-.5)*wave*2*v+Math.sin(x*1.7)*wave*v];}}
  const v=[],t=(a,b,c)=>v.push(...a,...b,...c);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=P[y][x],b=P[y][x+1],c=P[y+1][x+1],d=P[y+1][x];(x+y)%2?(t(a,d,b),t(b,d,c)):(t(a,d,c),t(a,c,b));}return geo(v);}
/* paint a geometry: every facet gets its own slightly different shade, darker low down. Returns a Mesh. kind: matte | metal | glow | haze */
export function mesh(g,color,{kind='matte',jit=.09,grad=.18,seed=7,at,rot,scale}={}){if(g.index)g=g.toNonIndexed();else g=g.clone();for(const k of Object.keys(g.attributes))if(k!=='position')g.deleteAttribute(k);
  const p=g.attributes.position,c=new Float32Array(p.count*3),b=new THREE.Color(color),r=rng(seed+p.count),o=new THREE.Color();g.computeBoundingBox();const y0=g.boundingBox.min.y,yh=Math.max(1e-4,g.boundingBox.max.y-y0),lit=kind==='glow'||kind==='haze';
  for(let i=0;i<p.count;i+=3){const y=((p.getY(i)+p.getY(i+1)+p.getY(i+2))/3-y0)/yh,f=lit?1+(r()-.5)*.12:(1+(r()-.5)*2*jit)*(1-grad+grad*1.35*y),w=(r()-.5)*jit*.35;o.copy(b).multiplyScalar(f);for(let j=0;j<3;j++){c[(i+j)*3]=o.r*(1+w);c[(i+j)*3+1]=o.g;c[(i+j)*3+2]=o.b*(1-w);}}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mats()[kind]);m.userData.k=kind;if(at)m.position.set(...at);if(rot)m.rotation.set(...rot);if(scale)Array.isArray(scale)?m.scale.set(...scale):m.scale.setScalar(scale);return m;}
export function group(...kids){const g=new THREE.Group();kids.flat().forEach(k=>k&&g.add(k));return g;}
export function place(o,at,rot,scale){if(at)o.position.set(...at);if(rot)o.rotation.set(...rot);if(scale)Array.isArray(scale)?o.scale.set(...scale):o.scale.setScalar(scale);return o;}
/* mirror a mesh or group for the other side of the body */
export function mirror(o){const g=new THREE.Group();const c=o.clone(true);g.add(c);g.scale.x=-1;return g;}
/* join everything that does not move into a few meshes (one per material): fast on phones. Objects with userData.live stay separate */
export function bake(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by={},live=[];const walk=o=>{if(o!==root&&o.userData.live){live.push(o);return;}if(o.isMesh){const g=o.geometry.clone(),m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);g.applyMatrix4(m);
      if(m.determinant()<0){const p=g.attributes.position.array,c=g.attributes.color.array;for(const a of [p,c])for(let i=0;i<a.length;i+=9)for(let j=0;j<3;j++){const t=a[i+3+j];a[i+3+j]=a[i+6+j];a[i+6+j]=t;}}g.computeVertexNormals();(by[o.userData.k]=by[o.userData.k]||[]).push(g);}o.children.slice().forEach(walk);};walk(root);
  const out=new THREE.Group();out.userData.baked=1;Object.keys(by).forEach(k=>{const m=new THREE.Mesh(mergeGeometries(by[k]),mats()[k]);m.userData.k=k;out.add(m);by[k].forEach(g=>g.dispose());});
  live.forEach(o=>{const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);out.add(o);m.decompose(o.position,o.quaternion,o.scale);});return out;}
/* last step for a finished hero: the matte, metal and glow mesh of one baked group become one mesh. Groups that bake() did not make are left alone */
/* takes out triangles without any surface (closed tips, folded corners) */
function slim(g){const p=g.attributes.position.array,keep=[];for(let i=0;i<p.length;i+=9){const a=p[i+3]-p[i],b=p[i+4]-p[i+1],c=p[i+5]-p[i+2],d=p[i+6]-p[i],e=p[i+7]-p[i+1],f=p[i+8]-p[i+2],x=b*f-c*e,y=c*d-a*f,z=a*e-b*d;if(x*x+y*y+z*z>1e-13)keep.push(i/9);}
  if(keep.length*9===p.length)return;Object.keys(g.attributes).forEach(k=>{const s=g.attributes[k],w=s.itemSize*3,o=new s.array.constructor(keep.length*w);keep.forEach((t,i)=>o.set(s.array.subarray(t*w,t*w+w),i*w));g.setAttribute(k,new THREE.BufferAttribute(o,s.itemSize,s.normalized));});}
const AK={matte:0,metal:1,glow:2};
export function unify(root){const G=[];root.traverse(o=>{if(o.userData.baked)G.push(o);});G.forEach(o=>{const l=o.children.filter(m=>m.isMesh&&!m.userData.live&&!m.children.length&&m.userData.k in AK&&m.material===mats()[m.userData.k]&&m.visible);if(l.length<2)return;
  const g=mergeGeometries(l.map(m=>{m.updateMatrix();const q=m.geometry.clone().applyMatrix4(m.matrix);q.setAttribute('aK',new THREE.BufferAttribute(new Float32Array(q.attributes.position.count).fill(AK[m.userData.k]),1));return q;}));if(!g)return;slim(g);const n=new THREE.Mesh(g,mats().all);n.userData.k='all';l.forEach(m=>{o.remove(m);m.geometry.dispose();});o.add(n);});return root;}
export function free(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();});}
