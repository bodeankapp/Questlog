// Sets stay hidden until the first mythic, then they introduce themselves once.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.removeItem('ql-skip-intro');localStorage.setItem('life-questlog-v1',JSON.stringify({name:'T',onb:1,tourDone:1,xp:3000,totalCompleted:9,quests:[]}));}});
await p.goto(APP);await p.waitForTimeout(1200);
const see=()=>p.evaluate(()=>{const o=[];ui.modal=null;ui.tab='hero';ui.sub=null;render();o.push(!!document.querySelector('.hd-sets'));ui.sub='sets';render();o.push(!!document.querySelector('.setspg'));ui.sub=null;o.push(setHunts()!=='');o.push(setPick()!=='');ui.tab='more';ui.sub='ach';render();o.push(/Full set|Nine Wardrobes/.test(document.getElementById('app').innerText));ui.sub=null;ui.tab='home';render();return o.join();});
console.log('before:',await see(),'intro',await p.evaluate(()=>SKIP_INTRO+' '+!!state.sets.on));
await p.evaluate(()=>{bagAdd(MYTHIC.resolve({mythic:'m_drake'},20));state.tips=state.tips||{};['home','hero','more','ach','sets'].forEach(k=>tipsSeen()[k]=1);commit();});
await p.waitForFunction(()=>ui.modal&&ui.modal.type==='setin',null,{timeout:12000}).catch(()=>{});
console.log('intro:',await p.evaluate(()=>ui.modal&&ui.modal.type+' '+ui.modal.id+' '+document.querySelector('.modal h2').textContent));if(process.env.SHOT){await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOT});}
await p.evaluate(()=>document.querySelector('.modal [data-act="set-open"]').click());console.log('button:',await p.evaluate(()=>ui.modal.type+' '+ui.modal.id));
console.log('after:',await see());await p.evaluate(()=>{save();});await p.reload();await p.waitForTimeout(3000);console.log('once:',await p.evaluate(()=>state.sets.on+' '+(ui.modal&&ui.modal.type)));
console.log('errors',JSON.stringify(errs));await b.close();})();
