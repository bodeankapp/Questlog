// Sound (app-sound.js): renders every sound without a sound card and measures it. SOUND_OUT=<folder> also writes the WAV files.
require('./_setup');const path=require('path'),fs=require('fs'),ROOT=path.resolve(__dirname,'..'),APP='file://'+path.join(ROOT,'index.html'),OUT=process.env.SOUND_OUT;
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{window.__ctx=0;const R=window.AudioContext;window.AudioContext=function(o){__ctx++;return window.__live=new R(o);};window.__aud=0;const c=document.createElement.bind(document);document.createElement=function(t){if(/^(audio|video)$/i.test(t))__aud++;return c.apply(null,arguments);};});
await p.goto(APP);await p.waitForTimeout(500);
// 1. the motif: its own shape, not one of the famous ones (leaps in semitones, from the ear; the first notes of each)
const m=await p.evaluate(()=>{const iv=a=>a.slice(1).map((n,i)=>n[2]-a[i][2]),core=iv(SND.CORE),full=iv(SND.CORE.concat(SND.ANSWER)),lev=iv(SND.LEVEL),th=iv(SND.THEME);
  const FAMOUS={'Zelda chest item':[1,1,1],'Zelda secret':[-1,-3,-6,-1,8,4,4],'Zelda lullaby':[3,-5,3+4],'Zelda main':[-5,5,0,2,2,1,2],'Zelda storms':[3,9],'Zelda time':[-7,3,4],'Zelda saria':[4,2],'Zelda epona':[-3,-2],'Zelda sun':[-4,9],'Final Fantasy victory':[0,0,0,-4,2,2,-2,2],'Final Fantasy prelude':[2,2,3],'Mario overworld':[0,0,-4,4,3],'Mario coin':[5],'Mario level clear':[5,4,3,5,4],'Mario 1-up':[3,9,-4,2,5],'Pokemon heal':[0,0,-3,8],'Pokemon caught':[0,0,0,-4],'Pokemon level':[0,0,5],'NBC':[9,-4],'Intel':[0,5,-5,7],'Nokia':[-2,-8,2]};
  const has=(a,f)=>f.length>2&&a.some((_,i)=>f.every((x,j)=>a[i+j]===x)),hit=Object.keys(FAMOUS).filter(k=>has(core,FAMOUS[k])||has(full,FAMOUS[k])||has(lev,FAMOUS[k])||has(th,FAMOUS[k])||FAMOUS[k].length>2&&core.slice(0,3).every((x,i)=>x===FAMOUS[k][i]));
  return {core:core.join(),lev:lev.join(),rh:SND.CORE.map(n=>n[1]).slice(0,3).join(),same:SND.LEVEL.every((n,i)=>n[0]===SND.CORE[i][0]),hit:hit.join()||'none',semi:full.some((x,i)=>x===1&&full[i+1]===1)};});
console.log('motif: leaps',m.core,'| lengths',m.rh,'| level-up',m.lev,'same rhythm',m.same,'| like a famous one:',m.hit,'| chromatic run',m.semi);
// 2. every sound, rendered
const list=[['common','chest',0],['uncommon','chest',1],['rare','chest',2],['ultra','chest',3],['legendary','chest',4],['mythic','chest',5],['level-up','level',0],['level-up-fast','level',0,700],['finale','finale',5],['tick','tick',0]],res={};
for(const [n,k,r,at] of list){const x=await p.evaluate(async([k,r,at])=>{const P=k==='finale'?qfPlan(5):k==='chest'?jcPlan(r):null,o=P?{r:r,B:P.B,quiet:P.quiet,hits:P.hits,steps:P.steps,metal:Math.max(0,r-1)}:{r:r,at:at},R=44100,len=k==='finale'?11.5:k==='tick'?1:k==='level'?4.5:P.B/1000+4.2,c=new OfflineAudioContext(2,Math.round(R*len),R);const P0=SND.schedule(c,k,o,0);for(let t=.12;t<len-.1;t+=.12)c.suspend(t).then(()=>{SND.pump(P0);c.resume();});
    const t0=performance.now(),buf=await c.startRendering(),ms=performance.now()-t0,a=buf.getChannelData(0),b2=buf.getChannelData(1);let pk=0,clip=0;for(let i=0;i<a.length;i++){const v=Math.max(Math.abs(a[i]),Math.abs(b2[i]));if(v>pk)pk=v;if(v>=.985)clip++;}
    const rms=(s,e)=>{let q=0,n=0;for(let i=Math.max(0,Math.round(s*R));i<Math.min(a.length,e*R);i++){q+=a[i]*a[i];n++;}return n?Math.sqrt(q/n):0;};
    // loudest 400 ms after the opening, the hush before it, the moment the hit starts, and how long the tail lasts
    const B=P?P.B/1000:k==='level'?(at||1550)/1000:0;let loud=0;for(let t=B;t<len-.4;t+=.05)loud=Math.max(loud,rms(t,t+.4));let on=-1;for(let i=Math.round((P?P.quiet/1000+.06:0)*R);i<a.length;i++)if(Math.abs(a[i])>.09){on=i/R;break;}let tail=0;for(let t=0;t<len-.05;t+=.05)if(rms(t,t+.05)>.006)tail=t;
    const s16=new Int16Array(a.length*2);for(let i=0;i<a.length;i++){s16[i*2]=a[i]*32767;s16[i*2+1]=b2[i]*32767;}let s='';const u=new Uint8Array(s16.buffer);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
    return {pk,clip,loud:20*Math.log10(loud),wait:P?20*Math.log10(rms(P.quiet/1000-.4,P.quiet/1000)):0,hush:P?20*Math.log10(rms(P.quiet/1000+.07,B-.01)+1e-9):0,late:P?(on-B)*1000:0,tail:tail-B,ms:ms/len,end:a[a.length-1],pcm:btoa(s)};},[k,r,at]);
  const buf=Buffer.from(x.pcm,'base64');delete x.pcm;res[n]=x;if(OUT){const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+buf.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(44100,24);h.writeUInt32LE(176400,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(buf.length,40);fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,n+'.wav'),Buffer.concat([h,buf]));
    console.log('  '+n.padEnd(14),Object.keys(x).map(k=>k+' '+(+x[k]).toFixed(k==='pk'||k==='tail'?2:1)).join('  '));}}
const T=['common','uncommon','rare','ultra','legendary','mythic'],c=T.map(n=>res[n]),all=Object.values(res);
console.log('no clipping:',all.every(x=>x.pk<.95&&!x.clip),'| nothing silent:',all.every(x=>x.pk>.03));
console.log('louder with rarity:',c.every((x,i)=>!i||x.loud>c[i-1].loud-.5)&&c[5].loud>c[0].loud+2,'| not more than 10 dB apart:',c[5].loud-c[0].loud<10,'| longer tail:',c[5].tail>c[0].tail+1);
console.log('hush before the lid:',c.concat(res.finale).every(x=>x.wait-x.hush>9),'| hit on time (ms):',c.concat(res.finale).every(x=>x.late>-8&&x.late<25));
console.log('finale: theme 6 to 8 s',res.finale.tail>6&&res.finale.tail<8.6,'| tick is small:',res.tick.loud<c[0].loud-9);
// 3. live: nothing before the first touch, one context, asleep afterwards, never a media element
const live=await p.evaluate(()=>({n:__ctx,on:SND.on()}));await p.mouse.click(5,5);await p.waitForTimeout(200);const n1=await p.evaluate(()=>__ctx);
await p.evaluate(()=>{SND.play('tick');SND.play('motif',{r:0});});await p.waitForTimeout(300);const run=await p.evaluate(()=>__live.state);await p.waitForFunction(()=>__live.state==='suspended',null,{timeout:15000}).catch(()=>{});
console.log('live: before a touch',live.n,'| after',n1,'| playing',run,'| afterwards',await p.evaluate(()=>__live.state),'| contexts',await p.evaluate(()=>__ctx),'| audio elements',await p.evaluate(()=>__aud+document.querySelectorAll('audio,video').length));
// 4. the switch, on by default and apart from the effects
await p.evaluate(()=>{ui.tab='more';ui.sub='settings';render();});const sw=()=>p.evaluate(()=>[...document.querySelectorAll('.jsw')].map(x=>x.dataset.act+':'+x.getAttribute('aria-checked')).join(' '));const s0=await sw();await p.click('[data-act=snd]');const s1=await sw(),q=await p.evaluate(()=>{const n=SND.A.n;SND.play('motif',{r:5});return SND.A.n===n&&state.snd===false;});
await p.evaluate(()=>save(true));await p.reload();await p.waitForTimeout(500);console.log('switch:',s0,'->',s1,'| silent:',q,'| after reload:',await p.evaluate(()=>SND.on()));
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),swj=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8'),v=(/app-ui\.js\?v=(\d+)/.exec(html)||[])[1];console.log('files cached:',['app-sound.js','app-finale.js'].every(f=>html.includes(f+'?v='+v)&&swj.includes('./'+f+'?v='+v)));
console.log('errors',JSON.stringify(errs));await b.close();})();
