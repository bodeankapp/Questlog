/* The Shop picture: node hero3d/dev/stall.mjs -> icons3d/shop.webp */
import './turn.mjs';import {build} from 'esbuild';import {createRequire} from 'module';import fs from 'fs';import os from 'os';import path from 'path';import {execSync} from 'child_process';
const {chromium}=createRequire(execSync('npm root -g').toString().trim()+'/x.js')('playwright'),here=new URL('..',import.meta.url).pathname,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'stall-'));
await build({entryPoints:[here+'dev/stall-page.js'],bundle:true,format:'iife',globalName:'P',target:'es2020',outfile:tmp+'/v.js'});fs.writeFileSync(tmp+'/i.html','<body><script src="v.js"></script></body>');
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>console.log('PAGE ERROR',e.message));await p.goto('file://'+tmp+'/i.html');
const B=Buffer.from((await p.evaluate(()=>P.draw(256))).split(',')[1],'base64');fs.writeFileSync(path.resolve(here,'../icons3d/shop.webp'),B);console.log('shop.webp',Math.round(B.length/1024)+' KB');await b.close();fs.rmSync(tmp,{recursive:true});
