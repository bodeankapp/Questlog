/* node hero3d/dev/icons.mjs [slot ...]
   Renders every gear piece the part files know (slot x kind x rarity) to icons3d/<slot>-<kind>-<rarity 0..5>.webp (144x144, transparent)
   and a contact sheet on dark, light and mid backgrounds to hero3d/dev/out/icons-<slot>.png. Run it again whenever a part file changes.
   Every mythic with its own model (hero3d/mythic) gets icons3d/<id>.webp (contact sheet icons-mythic.png).
   Every piece of the nine sets (hero3d/sets) gets icons3d/s_<boss>_<slot>.webp (contact sheet icons-sets.png).
   With slot names, `mythic`, `sets` or ids it only does those. Files of kinds that no longer exist are removed. */
import './turn.mjs';import {build} from 'esbuild';import {createRequire} from 'module';import fs from 'fs';import os from 'os';import path from 'path';import {execSync} from 'child_process';
const req=createRequire(execSync('npm root -g').toString().trim()+'/x.js'),{chromium}=req('playwright'),here=new URL('.',import.meta.url).pathname,root=path.resolve(here,'../..'),out=root+'/icons3d',sheets=here+'out',only=process.argv.slice(2);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'h3i-'));await build({entryPoints:[here+'icons-page.js'],bundle:true,format:'iife',globalName:'ICONS',target:'es2017',outfile:tmp+'/v.js'});
fs.writeFileSync(tmp+'/i.html','<body><script src="v.js"></script></body>');fs.mkdirSync(out,{recursive:true});fs.mkdirSync(sheets,{recursive:true});
const G=new Function(fs.readFileSync(root+'/gearicons.js','utf8')+';return GEARICON;')();
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']}),p=await b.newPage();
p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall|swiftshader/i.test(m.text()))console.log('page:',m.text());});p.on('pageerror',e=>console.log('PAGE ERROR',e.message));await p.goto('file://'+tmp+'/i.html');
const kinds=await p.evaluate(()=>ICONS.KINDS);let n=0,bytes=0,fail=[],missing=[],t0=Date.now();
for(const slot of Object.keys(kinds)){if(only.length&&!only.includes(slot))continue;
  const list=kinds[slot].filter(k=>G.kindsOf(slot).includes(k));missing.push(...G.kindsOf(slot).filter(k=>!list.includes(k)).map(k=>slot+'-'+k));if(!list.length)continue;
  fs.readdirSync(out).filter(f=>f.startsWith(slot+'-')).forEach(f=>fs.unlinkSync(out+'/'+f));const row=[];
  for(const kind of list)for(let r=0;r<6;r++){let u=null;try{u=await p.evaluate(([s,k,r])=>ICONS.icon(s,k,r),[slot,kind,r]);}catch(e){console.log(slot,kind,r,e.message.split('\n')[0]);}
    if(!u||!u.startsWith('data:image/webp')){fail.push(slot+'-'+kind+'-'+r);continue;}
    const buf=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(out+'/'+slot+'-'+kind+'-'+r+'.webp',buf);n++;bytes+=buf.length;row.push({kind,r,u});}
  /* contact sheet: a row per kind; per rarity big on the card colours, then 48, 34 and 24 px as in the app */
  const sheet=await p.evaluate(async([row,list])=>{const W=6*150+330,c=document.createElement('canvas');c.width=W;c.height=list.length*150;const x=c.getContext('2d');x.fillStyle='#1b1d26';x.fillRect(0,0,W,c.height);x.font='14px sans-serif';
    for(const e of row){const i=new Image();i.src=e.u;await i.decode();const Y=list.indexOf(e.kind)*150,X=e.r*150;x.fillStyle=e.r%2?'#f4f1ea':'#262a38';x.fillRect(X+2,Y+2,146,146);x.drawImage(i,X+3,Y+3);x.imageSmoothingQuality='high';
      const sx=902+e.r*54;x.fillStyle=e.r%2?'#f4f1ea':'#262a38';x.fillRect(sx,Y+24,52,122);x.drawImage(i,sx+2,Y+26,48,48);x.drawImage(i,sx+9,Y+78,34,34);x.drawImage(i,sx+14,Y+116,24,24);if(!e.r){x.fillStyle='#fff';x.fillText(e.kind,902,Y+16);}}
    return c.toDataURL('image/png');},[row,list]);fs.writeFileSync(sheets+'/icons-'+slot+'.png',Buffer.from(sheet.split(',')[1],'base64'));}
/* the mythics, one by one */
const MY=new Function('window',fs.readFileSync(root+'/loot.js','utf8')+';'+fs.readFileSync(root+'/mythic.js','utf8')+';return MYTHIC;')({}),ids=(await p.evaluate(()=>ICONS.MYTHS)).filter(i=>MY.byId(i)&&(!only.length||only.includes('mythic')||only.includes(i))),own=[];
for(const id of ids){const d=MY.byId(id);let u=null;try{u=await p.evaluate(([s,k,i])=>ICONS.icon(s,k,5,.88,i),[d.slot,G.kind({slot:d.slot,name:d.name}),id]);}catch(e){console.log(id,e.message.split('\n')[0]);}
  if(!u||!u.startsWith('data:image/webp')){fail.push(id);continue;}const buf=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(out+'/'+id+'.webp',buf);n++;bytes+=buf.length;own.push({id,u});}
if(own.length){const sheet=await p.evaluate(async own=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=6*200;c.height=Math.ceil(own.length/6)*230;x.fillStyle='#1b1d26';x.fillRect(0,0,c.width,c.height);x.font='13px sans-serif';x.imageSmoothingQuality='high';let k=0;for(const e of own){const i=new Image();i.src=e.u;await i.decode();const X=k%6*200,Y=(k/6|0)*230;x.fillStyle=k%2?'#f4f1ea':'#262a38';x.fillRect(X+2,Y+2,196,226);x.drawImage(i,X+4,Y+4);x.drawImage(i,X+148,Y+20,48,48);x.drawImage(i,X+155,Y+80,34,34);x.drawImage(i,X+160,Y+124,24,24);x.fillStyle=k%2?'#222':'#fff';x.fillText(e.id,X+8,Y+216);k++;}return c.toDataURL('image/png');},own);fs.writeFileSync(sheets+'/icons-mythic.png',Buffer.from(sheet.split(',')[1],'base64'));}
/* the pieces of the sets */
const SETS=new Function(fs.readFileSync(root+'/loot.js','utf8')+';'+fs.readFileSync(root+'/sets.js','utf8')+';return SETS;')(),pcs=(await p.evaluate(()=>ICONS.PIECES)).filter(i=>!only.length||only.includes('sets')||only.includes(i)),got=[];
for(const id of pcs){const [,s,slot]=id.split('_'),nm=SETS.get(s).p[slot];let u=null;try{u=await p.evaluate(([s,k,i])=>ICONS.icon(s,k,4,.86,i),[slot,G.kind({slot,name:nm?nm[0]:''}),id]);}catch(e){console.log(id,e.message.split('\n')[0]);}
  if(!u||!u.startsWith('data:image/webp')){fail.push(id);continue;}const buf=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(out+'/'+id+'.webp',buf);n++;bytes+=buf.length;got.push({id,u});}
if(got.length){const sheet=await p.evaluate(async own=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=5*200;c.height=Math.ceil(own.length/5)*170;x.fillStyle='#1b1d26';x.fillRect(0,0,c.width,c.height);x.font='12px sans-serif';x.imageSmoothingQuality='high';let k=0;for(const e of own){const i=new Image();i.src=e.u;await i.decode();const X=k%5*200,Y=(k/5|0)*170;x.fillStyle=(k%5+(k/5|0))%2?'#f4f1ea':'#262a38';x.fillRect(X+2,Y+2,196,166);x.drawImage(i,X+4,Y+4);x.drawImage(i,X+148,Y+20,48,48);x.drawImage(i,X+155,Y+80,34,34);x.fillStyle=(k%5+(k/5|0))%2?'#222':'#fff';x.fillText(e.id,X+8,Y+162);k++;}return c.toDataURL('image/png');},got);fs.writeFileSync(sheets+'/icons-sets.png',Buffer.from(sheet.split(',')[1],'base64'));}
await b.close();fs.rmSync(tmp,{recursive:true});
console.log(n+' icons, '+(n?(bytes/n/1024).toFixed(1):0)+' KB each, '+Math.round(bytes/1024)+' KB together, '+((Date.now()-t0)/1000).toFixed(0)+' s -> icons3d/ (contact sheets: hero3d/dev/out/icons-<slot>.png)');
if(missing.length)console.log('no model yet: '+missing.join(' '));if(fail.length)console.log('FAILED: '+fail.join(' '));
