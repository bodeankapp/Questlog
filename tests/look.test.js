// Your look: male or female, build, skin colour. Old heroes keep their build, new players start balanced.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:360,height:740}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='warning'&&/part|failed|hood|aura/.test(m.text()))errs.push(m.text());});
await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(900);const E=(f,a)=>p.evaluate(f,a),click=s=>E(s=>document.querySelector(s).click(),s);
console.log('new:',await E(()=>lookClean(null).b),'| old:',await E(()=>normalize({xp:500}).look.b),'| junk:',await E(()=>JSON.stringify(lookClean({b:'x',f:'yes',s:99}))));
await E(()=>{state=normalize({curve:2,xp:900,onb:1,tourDone:1,starter:{n:7,last:today(),open:[]},lvGift:10});ui.seenLv=lvl();commit();});await click('.nb[data-id=hero]');await p.waitForTimeout(1500);
await click('.hs-look');await p.waitForTimeout(500);
console.log('sheet: choices',await E(()=>document.querySelectorAll('.lookm .lkb').length+' '+document.querySelectorAll('.lookm .lkc').length),'fits',await E(()=>{const r=document.querySelector('.lookm>div').getBoundingClientRect(),h=document.querySelector('#viewer3d').getBoundingClientRect();return document.documentElement.scrollWidth<=360&&(window.__top=Math.round(r.top-h.top))>170;}));
const pic=()=>E(()=>{const d=V.inst._dbg().hero;let n=0,s=0;d.root.updateMatrixWorld(true);const w=d.joints.armL.position.x,h=d.joints.hips.position.y;return w.toFixed(2)+'/'+h.toFixed(2);});
const seen={};for(const f of [0,1])for(const k of ['assassin','mid','bruiser']){await click('[data-act=look-f][data-id="'+f+'"]');await click('[data-act=look-b][data-id="'+k+'"]');await p.waitForTimeout(250);seen[await pic()]=1;}
console.log('six bodies:',Object.keys(seen).length);
await click('[data-act=look-s][data-id="5"]');console.log('skin:',await E(()=>lookCfg().skin+' '+heroCfg().look.skin));
await click('.lookm [data-act=close]');console.log('closed:',await E(()=>!document.querySelector('.lookm')));
await E(()=>{save();});await p.reload();await p.waitForTimeout(900);console.log('kept:',await E(()=>JSON.stringify(state.look)));
console.log('every gear on every body:',await E(async()=>{let n=0;const d=document.createElement('div');d.style.cssText='width:120px;height:160px';document.body.appendChild(d);const v=VIEWER.create(d);v.pause();const w=['sword','dagger','hammer','mace','kettlebell','axe','spear','staff','wand','bow','pen'];
 for(const f of [false,true])for(const k of VIEWER.BUILDS)for(let i=0;i<w.length;i++){v.set({look:{build:k,female:f,skin:VIEWER.SKINS[i%10]},equipped:{weapon:{kind:w[i],rarity:i%6,name:w[i]},chest:{kind:['armor','robe','hoodie'][i%3],rarity:(i+2)%6,name:'c'}}});let bad=0;v._dbg().hero.root.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position.array;for(let j=0;j<a.length;j+=97)if(!Number.isFinite(a[j]))bad=1;}});if(!bad)n++;}v.destroy();return n;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
