/* what ties the hero to the world picture: the shadow he throws (in the direction of that world's light), a soft dark spot under each boot
   and, on wet or polished ground, the veil over his mirror image. The ground itself is in the picture. */
import {THREE} from '../kit.js';
const R=4.2;
/* receives the live shadow map; fades out away from the feet */
export function shade(){const g=new THREE.CircleGeometry(R,40);g.rotateX(-Math.PI/2);const m=new THREE.ShadowMaterial({transparent:true,depthWrite:false,toneMapped:false});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;').replace('( 1.0 - getShadowMask() ) );','( 1.0 - getShadowMask() ) * (1.0-smoothstep(1.1,'+(R-.4).toFixed(1)+',length(vG))) );');};
  const o=new THREE.Mesh(g,m);o.position.y=.006;o.receiveShadow=true;o.renderOrder=-3;return o;}
/* contact: one wide soft pool and a darker one under each boot; turns with the hero */
export function pools(){const v=[],c=[],pool=(x,z,rx,rz,rot,al,y)=>{const n=18,P=(f,i)=>{const a=i/n*Math.PI*2,X=Math.cos(a)*rx*f,Z=Math.sin(a)*rz*f;return [x+X*Math.cos(rot)+Z*Math.sin(rot),y,z-X*Math.sin(rot)+Z*Math.cos(rot)];},K=[[0,1],[.35,.88],[.6,.5],[.8,.18],[1,0]],t=(...q)=>q.forEach(([k,i])=>{v.push(...P(K[k][0],i));c.push(1,1,1,al*K[k][1]);});
    for(let i=0;i<n;i++){t([0,0],[1,i],[1,i+1]);for(let k=1;k<4;k++){t([k,i],[k+1,i],[k+1,i+1]);t([k,i],[k+1,i+1],[k,i+1]);}}};
  pool(0,.02,1.0,.78,0,.42,.008);pool(.365,.14,.28,.43,.42,.85,.010);pool(-.40,-.09,.28,.43,-.46,.85,.012);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,4));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));m.renderOrder=-2;return m;}
/* multiplies what is already drawn (the mirror image) by k near the feet, down to 0 further away */
export function veil(){const g=new THREE.PlaneGeometry(9,9,1,1);g.rotateX(-Math.PI/2);const m=new THREE.ShaderMaterial({uniforms:{k:{value:.3}},transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.SrcAlphaFactor,
    vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 q;void main(){gl_FragColor=vec4(0.,0.,0.,k*(1.-smoothstep(.5,3.4,length(q))));}'});const o=new THREE.Mesh(g,m);o.renderOrder=99;return o;}
