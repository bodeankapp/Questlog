// node build.mjs [outfile]  ->  one classic script that defines the global VIEWER (default: ../viewer3d.js)
import {build} from 'esbuild';
const out=process.argv[2]||new URL('../viewer3d.js',import.meta.url).pathname;
await build({entryPoints:[new URL('./index.js',import.meta.url).pathname],bundle:true,minify:true,format:'iife',globalName:'VIEWER',target:'es2017',outfile:out,legalComments:'eof'});
console.log('built',out);
