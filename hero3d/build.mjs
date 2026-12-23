// node build.mjs [outfile]  ->  one classic script that defines the global VIEWER (default: ../viewer3d.js)
import {build} from 'esbuild';
import fs from 'fs';
/* worlds/index.js: the live side (light and moving bits) of every world file; the scenery (build) stays out of the app */
const dir=new URL('./worlds/',import.meta.url).pathname,ids=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!f.startsWith('_')&&!['index.js','light.js'].includes(f)).map(f=>f.slice(0,-3)).sort();
fs.writeFileSync(dir+'index.js','/* written by build.mjs: every world file in this folder. look = its light, near = the moving bits around the feet */\n'+ids.map((f,i)=>`import {look as l${i},near as n${i}} from './${f}.js';`).join('\n')+'\nexport const WORLDS={'+ids.map((f,i)=>`'${f}':{look:l${i},near:n${i}}`).join(',')+'};\n');
const out=process.argv[2]||new URL('../viewer3d.js',import.meta.url).pathname;
await build({entryPoints:[new URL('./index.js',import.meta.url).pathname],bundle:true,minify:true,format:'iife',globalName:'VIEWER',target:'es2017',outfile:out,legalComments:'eof'});
console.log('built',out);
