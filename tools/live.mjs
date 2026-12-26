/* Writes what phones need to update with only the changed files: a small latest.json and files.json (name, SHA-256, and whether the file is made by the build).
     node tools/live.mjs <www folder> <out folder> <commit> <app version> <android part> <sha256 of web.zip>        first: the made files and files.json
     node tools/live.mjs latest <out folder> <commit of the live branch>                                          then: latest.json, pointing at that commit */
import fs from 'fs';import path from 'path';import crypto from 'crypto';import {execFileSync} from 'child_process';
const RAW='https://raw.githubusercontent.com/bodeankapp/Questlog/',a=process.argv.slice(2),sum=b=>crypto.createHash('sha256').update(b).digest('hex');
if(a[0]==='latest'){const [,out,live]=a,f=path.join(out,'files.json'),j=JSON.parse(fs.readFileSync(f,'utf8'));fs.writeFileSync(path.join(out,'latest.json'),JSON.stringify({web:j.web,native:j.native,sha:j.sha,files:RAW+live+'/files.json'})+'\n');}
else{const [www,out,commit,web,native,sha]=a,list=[],walk=d=>fs.readdirSync(path.join(www,d)).sort().forEach(n=>{const r=d?d+'/'+n:n;if(fs.statSync(path.join(www,r)).isDirectory())return walk(r);const b=fs.readFileSync(path.join(www,r));let same=false;try{same=execFileSync('git',['show',commit+':'+r],{maxBuffer:64e6,stdio:['ignore','pipe','ignore']}).equals(b);}catch(e){}
    list.push(same?[r,sum(b)]:[r,sum(b),1]);if(!same){fs.mkdirSync(path.dirname(path.join(out,'web',r)),{recursive:true});fs.writeFileSync(path.join(out,'web',r),b);}});
  fs.mkdirSync(out,{recursive:true});walk('');const made=list.filter(x=>x[2]).map(x=>x[0]);if(list.length<50||!list.some(x=>x[0]==='index.html')||made.length>10)throw new Error('odd list: '+list.length+' files, made: '+made);
  /* the live branch is its own latest commit when a phone reads this: its files keep their place, and a wrong one is refused by its SHA-256 */
  fs.writeFileSync(path.join(out,'files.json'),JSON.stringify({web:+web,native,sha,base:RAW+commit+'/',live:RAW+'live/web/',list})+'\n');console.log('live: '+list.length+' files, made by the build: '+made.join(', '));}
