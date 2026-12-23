/* one or two renders at a time on this machine: waits for a free seat, gives it back on exit */
import fs from 'fs';const S=['/tmp/render-seat-1','/tmp/render-seat-2'];let mine=null;
const alive=f=>{try{process.kill(+fs.readFileSync(f,'utf8'),0);return true;}catch(e){return false;}};
for(;!mine;){for(const f of S){try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});mine=f;break;}catch(e){if(!alive(f))try{fs.unlinkSync(f);}catch(x){}}}if(!mine)await new Promise(r=>setTimeout(r,400));}
const bye=()=>{try{if(mine)fs.unlinkSync(mine);mine=null;}catch(e){}};process.on('exit',bye);['SIGINT','SIGTERM'].forEach(s=>process.on(s,()=>{bye();process.exit(1);}));
