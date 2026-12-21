// Serves the app over http://127.0.0.1 for the tests, the way players get it (GitHub Pages / the Android app),
// instead of file://. Chromium sometimes hands a reloaded file:// page an empty, throwaway localStorage, which made
// reload checks flake ("after reload, quests", lost intros) although nothing was wrong with the app.
// Every test that does page.goto(file://.../index.html) is sent to the local server; service workers stay off as before.
const http=require('http'),fs=require('fs'),path=require('path');
const pw=require('playwright');
if(!pw.chromium.__qlHttp){
  const ROOT=path.resolve(__dirname,'..'),FILE='file://'+ROOT;
  const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml',
    '.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.woff2':'font/woff2','.mp3':'audio/mpeg'};
  const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split(/[?#]/)[0]);const f=path.join(ROOT,u==='/'?'index.html':u);
    if(f!==ROOT&&!f.startsWith(ROOT+path.sep)){r.writeHead(403);return r.end();}
    fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});r.end(d);});});
  let base='';const ready=new Promise(res=>srv.listen(0,'127.0.0.1',()=>{base='http://127.0.0.1:'+srv.address().port;res();}));srv.unref();
  const fix=p=>{const go=p.goto.bind(p);p.goto=async(url,...o)=>{if(typeof url==='string'&&url.startsWith(FILE)){await ready;url=base+url.slice(FILE.length);}return go(url,...o);};return p;};
  const launch=pw.chromium.launch.bind(pw.chromium);
  pw.chromium.launch=async(...a)=>{const b=await launch(...a);const nc=b.newContext.bind(b);
    b.newContext=async(o,...x)=>{const c=await nc(Object.assign({serviceWorkers:'block'},o||{}),...x);const np=c.newPage.bind(c);c.newPage=async(...y)=>fix(await np(...y));return c;};
    b.newPage=async(...x)=>{const c=await b.newContext(...x);return c.newPage();};
    return b;};
  pw.chromium.__qlHttp=true;}
