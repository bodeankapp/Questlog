/* The website, and so the iPhone: a new version comes in by itself when he returns to the app, the first day too, and progress stays.
   A small server that can pretend to be a version further. ENGINE=webkit runs it in Safari's engine */
const pw=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),E=process.env.ENGINE||'chromium';
const T={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',png:'image/png',webmanifest:'application/manifest+json'},NOW=+/questlog-v(\d+)/.exec(fs.readFileSync(path.join(ROOT,'sw.js'),'utf8'))[1];let ver=NOW;
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';fs.readFile(path.join(ROOT,u),(e,b)=>{if(e){r.writeHead(404);return r.end();}
  if(u==='/index.html'||u==='/sw.js')b=Buffer.from(b.toString().split('?v='+NOW).join('?v='+ver).split('questlog-v'+NOW).join('questlog-v'+ver));
  r.writeHead(200,{'Content-Type':T[u.split('.').pop()]||'application/octet-stream','Cache-Control':'max-age=600'});r.end(b);});}); /* ten minutes, like GitHub Pages */
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await pw[E].launch(),dv=Object.assign({},pw.devices['iPhone 15']);delete dv.defaultBrowserType;const er=[],c=await b.newContext(dv);await c.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{get:()=>true});});
const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.route(/fonts\.g|supabase|api\.github|raw\.github/,r=>r.abort());await p.goto('http://localhost:'+srv.address().port+'/');await p.waitForTimeout(2500);
await p.evaluate(()=>{state.onb=1;state.s3=today();state.tourDone=1;delete state.tour;state.tickHint=0;state.name='Keeps';state.gold=77;if(typeof s3Off==='function')s3Off();save(true);});await p.waitForTimeout(500);await p.reload();await p.waitForTimeout(3500);
const V=()=>p.evaluate(()=>APP_VER),hide=(h)=>p.evaluate(h=>{Object.defineProperty(document,'hidden',{get:()=>h,configurable:true});document.dispatchEvent(new Event('visibilitychange'));},h);
const back=async()=>{await hide(true);await p.waitForTimeout(2300);await hide(false).catch(()=>{});await p.waitForTimeout(4500);};
console.log('starts on:',await V()===NOW);
console.log('settings row:',await p.evaluate(()=>/App version \d+/.test(updCard())&&/upd-now/.test(updCard())));
await back();console.log('nothing new, nothing happens:',await V()===NOW);
ver=NOW+1;await p.evaluate(()=>{ui.tab='home';ui.form=true;render();document.getElementById('f-title').value='half a habit';});await back();console.log('writing: waits',await V()===NOW,'| text still there',await p.evaluate(()=>(document.getElementById('f-title')||{}).value==='half a habit'));
await p.evaluate(()=>{ui.form=false;render();if(document.activeElement)document.activeElement.blur();});await back();console.log('comes back: new version',await V()===NOW+1,'| progress kept',await p.evaluate(()=>state.name+' '+state.gold));
await back();console.log('no circles:',await V()===NOW+1,'| pop-up',await p.evaluate(()=>!!document.getElementById('updp')));
console.log('errors',JSON.stringify(er));await b.close();srv.close();})();
