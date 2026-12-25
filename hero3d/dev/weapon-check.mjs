/* bounds and triangle count of every weapon, over a stretch of the idle movement: node dev/weapon-check.mjs */
import {build} from 'esbuild';import fs from 'fs';import os from 'os';import path from 'path';import {pathToFileURL} from 'url';
const here=new URL('..',import.meta.url).pathname,d=fs.mkdtempSync(path.join(os.tmpdir(),'wc-')),f=d+'/x.mjs';
await build({stdin:{contents:"export * from './parts/weapon.js';export {idle} from './index.js';export {rig} from './body.js';export {figure} from './figure.js';export {THREE,bake,group,hash} from './kit.js';",resolveDir:here},bundle:true,format:'esm',platform:'node',outfile:f,logLevel:'error'});
const {build:mk,KINDS,idle,rig,figure,THREE,bake,hash}=await import(pathToFileURL(f));
const L=[...KINDS.map(k=>[k,k+' x']),['sword','Bullet-Journal Katana'],['sword','Stopwatch Saber'],['sword','Journal Rapier'],['spear','Highlighter Lance'],['spear','Lance'],['pen','Quill']];
for(const [k,name] of L){let s=name.padEnd(22);for(let r=0;r<6;r++){const fg=figure(),J=rig(fg),p=mk({kind:k,r,name,seed:hash(name),colors:{},eq:{}}),own=[];for(const j in p.add)p.add[j].forEach(o=>{J[j].add(o);own.push([j,o]);});p.pose(J,fg);const B=own.map(([j,o])=>{const t=new THREE.Group();t.add(o);const b=bake(t);J[j].add(b);return b;});
  let tri=0;B[0]&&B.forEach(b=>b.traverse(o=>{if(o.isMesh)tri+=o.geometry.attributes.position.count/3;}));const bb=new THREE.Box3();for(let t=0;t<8;t+=.5){idle(J,t);p.tick(t);J.root.updateMatrixWorld(true);bb.union(new THREE.Box3().setFromObject(B[0],true));}
  const bad=bb.min.x<-1.45||bb.max.x>1.45||bb.min.y<0||bb.max.y>3.6;s+=` ${tri}t x${(Math.abs(bb.min.x)>bb.max.x?bb.min.x:bb.max.x).toFixed(2)} y${bb.min.y.toFixed(2)}..${bb.max.y.toFixed(2)}${bad?'!':' '}|`;}console.log(s);}
fs.rmSync(d,{recursive:true});
