import {THREE,free} from '../kit.js';import {build} from '../stall.js';
export function draw(N){const S2=N*3,R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.setSize(S2,S2,false);
  const S=new THREE.Scene(),b=build(),L=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);};L('#ffe6c0',3.6,-3,4.4,4.8);L('#8c9ccc',1.1,4,.8,3);L('#ffb45a',4,3.6,3,-4.2);L('#ffb45a',2.6,-4.2,1.8,-3.6);S.add(new THREE.HemisphereLight('#c4cce2','#3a2c34',1.1),b);
  const p=new THREE.PointLight('#ffd9a0',2.6,3,1.2);p.position.set(0,1.9,.7);S.add(p);
  const az=-.3,el=.17,cam=new THREE.PerspectiveCamera(24,1,.1,60),T=new THREE.Vector3(.08,1.42,0);cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(8.7).add(T);cam.lookAt(T);
  R.render(S,cam);const mk=()=>{const c=document.createElement('canvas');c.width=c.height=S2;return c;},out=mk(),x=out.getContext('2d');x.drawImage(R.domElement,0,0);
  const sil=mk(),y=sil.getContext('2d');y.drawImage(out,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#181216';y.fillRect(0,0,S2,S2);x.globalCompositeOperation='destination-over';for(let i=0;i<20;i++)x.drawImage(sil,Math.cos(i/10*Math.PI)*S2*.011,Math.sin(i/10*Math.PI)*S2*.011);
  free(b);const f=document.createElement('canvas');f.width=f.height=N;const z=f.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(out,0,0,N,N);return f.toDataURL('image/webp',.88);}
