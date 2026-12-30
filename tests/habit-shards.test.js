// Habits give basic shards by difficulty and level, with a limit a day; undo takes them back; ticking twice never pays twice.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>{const out=[];CRIT_ONE_IN=1e9;const at=(L,ef)=>{state=normalize({curve:2,xp:BOSS.cumXp(L),onb:1,tourDone:1,quests:ef.map((e,i)=>Object.assign(mk('daily','H'+i,'mind',e),{id:'h'+i}))});state.shards=0;ui.modal=null;ui.tab='home';commit();};
 [1,10,50,99].forEach(L=>{at(L,[1,2,3,5]);const g=[0,1,2,3].map(i=>{const x=state.shards;toggleRec('h'+i);return state.shards-x;});const full=state.shards;[0,1,2,3].forEach(i=>toggleRec('h'+i));out.push('level '+L+': '+g.join(',')+' | undone '+state.shards);});
 at(1,[5,5,5,5]);[0,1,2,3].forEach(i=>toggleRec('h'+i));out.push('limit: '+state.shards);toggleRec('h0');toggleRec('h0');out.push('again: '+state.shards);
 at(99,[5,5,5,5]);[0,1,2,3].forEach(i=>toggleRec('h'+i));out.push('limit at 99: '+state.shards);
 at(20,[2]);toggleRec('h0');out.push('toast: '+$('#toast').textContent);return out.join('\n');}));
console.log('errors',JSON.stringify(errs));await b.close();})();
