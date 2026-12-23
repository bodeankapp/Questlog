/* Can phones with an older version of the app still get this update?
   Takes the update code of every older version (from v145, the first that updates itself properly) out of git history, runs it against
   the release text that is about to be published, and fails when any of them would not download and install it.
     node tools/old-apps.mjs <file with release text> [web.zip]
     node tools/old-apps.mjs --selftest      proves that the check notices the mistake of 23 Dec 2026 */
import {execFileSync} from 'child_process';import fs from 'fs';import vm from 'vm';import crypto from 'crypto';
const git=(...a)=>execFileSync('git',a,{maxBuffer:64e6,stdio:['ignore','pipe','ignore']}).toString(),FIRST=145;
const show=(h,f)=>{try{return git('show',h+':'+f);}catch(e){return '';}};
function versions(){const seen={};git('log','--format=%h','--','sw.js').trim().split('\n').forEach(h=>{const v=+(/questlog-v(\d+)/.exec(show(h,'sw.js'))||[])[1];if(v>=FIRST&&!seen[v]){const s=show(h,'app-native.js');if(/CapacitorUpdater/.test(s))seen[v]=s;}});return seen;}
/* a pretend phone: just enough browser for app-native.js. part = the fingerprint of its Android part */
async function phone(v,src,body,part){const calls=[],store={},any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='then'?undefined:any,apply:()=>any,set:()=>true}),el={getAttribute:()=>'app-native.js?v='+v},
  U={download:a=>{calls.push(['download',a]);return Promise.resolve({id:'b1'});},next:a=>{calls.push(['next',a]);return Promise.resolve();},notifyAppReady:()=>Promise.resolve()},
  plugins={CapacitorUpdater:U,AppBars:{info:()=>Promise.resolve({versionName:'1.'+v+'.1-n'+part}),get:()=>Promise.resolve({}),style:()=>Promise.resolve()}},
  cap={isNativePlatform:()=>true,Plugins:plugins},
  doc={currentScript:el,querySelector:()=>null,/* like the real page: later script tags do not exist yet */querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){},createElement:()=>any,body:any,documentElement:any,hidden:false},
  g={console:{log(){},warn(){},error(){}},document:doc,navigator:{onLine:true,userAgent:'Android'},location:{protocol:'https:',href:'https://localhost/'},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,x)=>{store[k]=String(x);},removeItem:k=>{delete store[k];}},
   Capacitor:cap,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),ui:{},state:null,render(){},toast(){},save(){},
   fetch:()=>Promise.resolve({ok:true,json:()=>Promise.resolve({body,assets:[{name:'LifeQuestlog.apk',browser_download_url:'https://x/LifeQuestlog.apk'},{name:'web.zip',browser_download_url:'https://x/web.zip',updated_at:'2030-01-01T00:00:00Z',id:1}]})})};
  g.window=g;g.isNative=()=>true;g.nPlug=n=>plugins[n]||null;vm.createContext(g);vm.runInContext(src,g);g.nPlug=n=>plugins[n]||null;g.updCheck(true);for(let i=0;i<40;i++)await Promise.resolve();await new Promise(r=>setImmediate(r));
  const d=calls.find(c=>c[0]==='download');return {any:calls.length>0,ver:g.APP_VER,ok:!!d&&calls.some(c=>c[0]==='next'),sum:d&&d[1].checksum};}
async function check(body,quiet){const now=+(/app version v(\d+)/.exec(body)||[])[1],part=(/Android part k([0-9a-f]+)/.exec(body)||/native version n([0-9a-f]+)/.exec(body)||[])[1],sum=(/web sha256 ([0-9a-f]{64})/.exec(body)||[])[1],bad=[],all=versions();
  if(!now||!sum||!part)bad.push('the release text misses the version, the Android part or the checksum');let n=0;
  for(const v of Object.keys(all).map(Number).sort((a,b)=>b-a)){if(v>=now)continue;for(const [name,p] of [['same Android part',part],['older Android part','0ld0ld00'.replace(/l/g,'1')]]){let r;try{r=await phone(v,all[v],body,p);}catch(e){r={ok:false,why:e.message};}n++;
    if(!r.ok||r.sum!==sum)bad.push('v'+v+' with '+name+(r.why?': '+r.why:' does not update itself'));}}
  if(n<10)bad.push('only '+n+' older phones could be checked: is the full git history there?');
  if(!quiet){console.log(bad.length?'NOT SAFE TO PUBLISH:\n  '+bad.join('\n  '):'ok: '+n+' older phones (v'+Math.min(...Object.keys(all))+' and up) all update themselves to v'+now);}return bad;}
const a=process.argv.slice(2);
if(a[0]==='--selftest'){const s='a'.repeat(64),good='Newest test build: app version v999, Android part kabcdef12, web sha256 '+s+', build 1',bug=good.replace('Android part k','native version n');
  const g=await check(good,true),b=await check(bug,true);console.log('today\'s text:',g.length?'blocked: '+g[0]:'all phones update','| the mistake of 23 Dec:',b.length?'caught, '+b.length+' phones would be stuck':'MISSED');process.exit(g.length||!b.length?1:0);}
const body=fs.readFileSync(a[0],'utf8'),bad=await check(body);
if(a[1]){const h=crypto.createHash('sha256').update(fs.readFileSync(a[1])).digest('hex'),v=(/app version v(\d+)/.exec(body)||[])[1],x=(f)=>execFileSync('unzip',['-p',a[1],f],{maxBuffer:64e6}).toString(),idx=x('index.html');
  if(!body.includes('web sha256 '+h)){bad.push('sum');console.log('NOT SAFE: the checksum in the text is not that of web.zip');}
  const miss=[...idx.matchAll(/(?:src|href)="([\w./-]+\.(?:js|css))(\?v=(\d+))?"/g)].filter(m=>{try{return !x(m[1]).length||(m[3]&&m[3]!==v);}catch(e){return true;}}).map(m=>m[0]);
  const me=await phone(+v,x('app-native.js'),body,(/Android part k([0-9a-f]+)/.exec(body)||[])[1]);
  if(me.ver!==+v||me.any){bad.push('self');console.log('NOT SAFE: the new version thinks it is v'+me.ver+' and would keep offering itself');}else console.log('ok: once updated, the app knows it is v'+v+' and stops asking');
  if(miss.length){bad.push('files');console.log('NOT SAFE: missing files or a wrong version number in web.zip: '+miss.join(', '));}else console.log('ok: web.zip is complete and really v'+v);}
process.exit(bad.length?1:0);
