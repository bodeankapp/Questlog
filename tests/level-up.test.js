const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(800);
const need=await p.evaluate(()=>BOSS.cumXp(27));
await p.addInitScript(n=>{if(localStorage.getItem('x'))return;localStorage.setItem('x','1');const k=v=>String(v).padStart(2,'0'),T=new Date();
 localStorage.setItem('life-questlog-v1',JSON.stringify({curve:2,xp:n-1,gold:0,quests:[{id:'a',kind:'daily',title:'Habit',stat:'mind',stats:['mind'],effort:3,due:'',created:1,lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0,days:[],req:[]}]}));},need);
await p.goto(APP);await p.waitForTimeout(900);
console.log('overlay at load:',await p.evaluate(()=>!!document.getElementById('lvup')),'lvl',await p.evaluate(()=>BOSS.levelFor(JSON.parse(localStorage.getItem('life-questlog-v1')).xp,99)));

await p.evaluate(()=>{const o=document.getElementById('lvup');if(o)o.remove();LVHOLD=null;state.xp=BOSS.cumXp(28)-0.5;state.lvGift=10;ui.seenLv=27;});
await p.evaluate(()=>{document.querySelector('[data-act=toggle]').click();});
for(const t of [300,1000,1500,2000,2600,3300]){await p.waitForTimeout(t===300?300:t-(t===1000?300:t===1500?1000:t===2000?1500:t===2600?2000:2600));console.log(t,await p.evaluate(()=>{var e=document.getElementById('lvup');return e?e.className+' '+e.textContent:'gone';}));if(t===300||t===1500||t===2000)await p.screenshot({path:require('os').tmpdir()+'/lu'+t+'.png'});}
console.log('errors',errs);await b.close();})();
