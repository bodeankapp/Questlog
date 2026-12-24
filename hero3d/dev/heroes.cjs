/* node hero3d/dev/heroes.cjs : the pictures of the ready-made heroes on the first screen (S3_HEROES in app-start.js) to icons3d/hero-<id>.webp.
   Drawn by the app itself, so they look exactly like the live hero that follows. */
require('../../tests/_setup');const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'../..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.goto('file://'+root+'/index.html');await p.waitForTimeout(1000);
 const l=await p.evaluate(async()=>{viewerDestroy();const out=[],h=document.createElement('div');h.style.cssText='position:fixed;left:0;top:0;width:560px;height:640px';document.body.appendChild(h);const v=VIEWER.create(h,{theme:'dark'});v.pause();
  for(let i=0;i<S3_HEROES.length;i++){s3Wear(i);const c=heroCfg();c.companion=null;c.world='';v.set(c);v.pause();v.setAzimuth(-.35);const im=new Image();im.src=v.snapshot();await im.decode();
   const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const x=a.getContext('2d');x.drawImage(im,0,0);
   /* same size and ground line for all: a fixed crop around the middle */
   const k=640/im.height,o=document.createElement('canvas');o.width=460;o.height=640;o.getContext('2d').drawImage(a,(460-im.width*k)/2,0,im.width*k,640);out.push([S3_HEROES[i].id,o.toDataURL('image/webp',.84)]);}
  return out;});
 for(const [id,u] of l){const d=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(root+'/icons3d/hero-'+id+'.webp',d);console.log(id,d.length);}await b.close();})();
