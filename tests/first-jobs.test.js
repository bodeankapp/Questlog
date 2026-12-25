// The two first jobs of a new player: they lead to Quests and the Dungeon and tick themselves, once.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(700);
const E=(f,a)=>p.evaluate(f,a),row=()=>E(()=>[...document.querySelectorAll('.todo.first')].map(e=>e.querySelector('.qt').textContent+(e.classList.contains('done')?' (done)':'')).join(', '));
await E(()=>{showLevelUp=celebrate=function(){};state=normalize({name:'T',quests:[],curve:2});S3.area='body';s3Plan(['body'],null);delete state.tour;const it=LOOT.makeItem('weapon','rare',1);state.equipped.weapon=it;state.xp=BOSS.cumXp(2);ui.seenLv=lvl();ui.tab='home';commit();});
console.log('new player:',await row(),'| gold',await E(()=>state.gold));
if(process.env.SHOT){await E(()=>{document.querySelector('.todo.first').scrollIntoView({block:'center'});document.getElementById('toast').className='toast';});await p.waitForTimeout(400);await p.screenshot({path:process.env.SHOT});}
await E(()=>document.querySelector('[data-act="first-go"][data-id="quest"]').click());console.log('goes to:',await E(()=>ui.tab),'| not ticked by a tap:',await E(()=>firstOpen()));
const g=await E(()=>state.gold),h0=await E(()=>state.shards);await E(()=>{advAccept(advDefault(advSug(3)[0].b));ui.modal=null;ui.tab='home';render();});console.log('quest started:',await row(),'| gold up',await E(g=>state.gold-g>=25,g),'shards',await E(h=>state.shards-h,h0));
await E(()=>document.querySelector('[data-act="first-go"][data-id="boss"]').click());console.log('goes to:',await E(()=>ui.tab+' '+!!document.querySelector('.dgn-go,.fl.now')));
console.log('a day-one hero wins:',await E(()=>{const i=realmOrder(false)[0];return BOSS.winChance(fightHero(),i)>=.8;}));
await E(()=>{const i=realmOrder(false)[0];state.bossesDefeated.push(i);state.bossPaid.push(i);commit();ui.modal=null;ui.tab='home';render();});console.log('boss beaten:',await row());
const g2=await E(()=>state.gold);await E(()=>{commit();commit();});console.log('pays once:',await E(g=>state.gold===g,g2),'| kept after reload',await E(()=>normalize(JSON.parse(JSON.stringify(state))).tasks.map(t=>t.go).join()));
console.log('old player:',await E(()=>{state=normalize({name:'O',onb:1,tourDone:1,quests:[],curve:2,xp:BOSS.cumXp(9)});ui.seenLv=lvl();commit();return state.tasks.length;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
