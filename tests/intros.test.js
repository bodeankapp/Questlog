const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_http'); // served over http, not file:// (see _http.js)
// First-visit intros per page (once), the Guide, and reminders switched on by default in the Android app.
// Runs like a real player (no ql-skip-intro), with the home tour already done.
const {chromium}=require('playwright');
/* intro: the marks an older version left behind; they must not hide the new intros */
const seed={name:'Dean',intro:{plan:1,projects:1,dungeon:1,hero:1},onb:1,tourDone:1,xp:0,quests:[{id:'h1',kind:'daily',title:'Read',done:{},effort:1}]};
(async()=>{const b=await chromium.launch();const errs=[];
const open=async(extra)=>{const c=await b.newContext({viewport:{width:390,height:844},userAgent:extra&&extra.ua||undefined});
  await c.addInitScript(([s,fake])=>{window.QL_CLOUD={url:'',key:''};if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}if(fake)eval(fake);},[seed,extra&&extra.fake||'']);
  const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(1500);return [c,p];};
const sheet=p=>p.evaluate(()=>{const s=document.getElementById('sheet');return s&&!s.hidden?s.querySelector('h2').textContent:'none';});
const ok=p=>p.evaluate(()=>{const b=document.querySelector('[data-sheet="ok"]');if(b)b.click();});
const tab=(p,t)=>p.evaluate(t=>document.querySelector('.nb[data-id="'+t+'"]').click(),t);
const tip=p=>p.evaluate(()=>TP.on?document.getElementById('tip-h').textContent:'none');
const shown=p=>p.waitForFunction(()=>TP.on,null,{timeout:15000}).then(()=>tip(p),()=>'none');
const quiet=async p=>{await p.waitForTimeout(1200);return tip(p);};
const next=p=>p.click('[data-tip="next"]');
const skip=p=>p.click('[data-tip="skip"]');
let [c,p]=await open();
console.log('home:',await quiet(p));
await tab(p,'plan');console.log('quests first time:',await shown(p),'| saved:',await p.evaluate(()=>JSON.parse(localStorage.getItem('life-questlog-v1')).tips.plan),'| points at it:',await p.evaluate(()=>{const h=document.querySelector('.tour-hole').getBoundingClientRect(),t=tipEl(TP.l[0][0]).getBoundingClientRect(),b=document.querySelector('#tips .tour-tip').getBoundingClientRect();return h.left<=t.left&&h.top<=t.top&&b.top>=0&&b.bottom<=innerHeight;}));
await p.evaluate(()=>render());await p.waitForTimeout(80);console.log('redraw keeps it:',await tip(p));
let n=1;await next(p);while(await p.evaluate(()=>TP.on)){n++;await next(p);}console.log('steps:',n,'| after:',await quiet(p));
await tab(p,'home');await tab(p,'plan');console.log('quests again:',await quiet(p));
await tab(p,'hero');await shown(p);await p.mouse.click(8,8);console.log('tap outside closes:',await tip(p),'| only the intro took the tap:',await p.evaluate(()=>ui.tab==='hero'&&!ui.modal),'| not a second one:',await quiet(p));
console.log('empty storage stays quiet:',await (async()=>{await p.click('.hd-store');return quiet(p);})());await tab(p,'hero');await p.evaluate(()=>{bagAdd(LOOT.makeItem('helm','rare',9));render();});await p.click('.hd-store');console.log('storage:',await shown(p));await p.keyboard.press('Escape');console.log('escape:',await tip(p));
await tab(p,'dungeon');console.log('dungeon:',await shown(p));await skip(p);console.log('skip:',await tip(p));
/* never over a chest, level-up or card, and then it is not lost */
await tab(p,'home');await p.evaluate(()=>{state.xp=BOSS.cumXp(12);ui.seenLv=lvl();ui.tab='hero';ui.sub='shop';render();ui.modal={type:'loot',ids:[],title:'Daily chest',juiced:true};render();});
console.log('under a chest:',await quiet(p),'| marked:',await p.evaluate(()=>!!state.tips.shop));await p.evaluate(()=>{ui.modal=null;render();});console.log('chest closed:',await shown(p));await skip(p);
await p.evaluate(()=>{ui.sub='ach';render();celebrate([{cap:'x',title:'x',sub:''}]);});console.log('with a card on screen:',await quiet(p));await p.evaluate(()=>{celHide();TP.till=0;});
await p.evaluate(()=>{ui.tab='more';ui.sub='pets';render();});await shown(p);await p.evaluate(()=>showLevelUp(4,5,''));console.log('card asked for during an intro waits:',await p.evaluate(()=>{celebrate([{cap:'y',title:'y',sub:''}]);return !CEL.on;}));await p.evaluate(()=>{tipsEnd();CEL.q=[];const e=document.getElementById('lvup');if(e)e.remove();LVHOLD=null;});
/* targets that are not there */
console.log('missing targets:',await p.evaluate(()=>{const o=TIPS.bgs;TIPS.bgs=[['.nope','a','a']];ui.sub='bgs';render();return tipSteps('bgs').length;}),await quiet(p),'| marked:',await p.evaluate(()=>!!state.tips.bgs));
console.log('texts:',await p.evaluate(()=>{const b=[],keys=[];Object.keys(TIPS).forEach(k=>{if(!TIPS[k].length&&k!=='home')b.push(k);TIPS[k].forEach(s=>{if(s.length!==3&&s.length!==4||s[3]&&keys.indexOf(s[3])>=0||/\u2014|\u2013/.test(s[1]+s[2])||s[2].length>95||s[1].length>22)b.push(k+': '+s[1]);if(s[3])keys.push(s[3]);try{document.querySelector(s[0]);}catch(e){b.push('selector '+s[0]);}});});return b.join()||'fine';}),'| pages:',await p.evaluate(()=>['dungeon','plan','hero','more','shop','store','journal','pets','ach','tools','workouts','settings','project','compass'].every(k=>TIPS[k])));
/* a page nobody introduces: fails here. Every page the app can show, found in the code itself, needs steps in TIPS. SELF = pages that are an explanation themselves */
const code=['app-ui.js','app-pages.js','app-guide.js'].map(f=>require('fs').readFileSync(require('path').resolve(__dirname,'..',f),'utf8'));
console.log('every page has one:',await p.evaluate(([ui,pg,gd])=>{const SELF=['guide','feedback','oldq'],keys=new Set(['more','home','habit']);
 const map=/html=\{(journal:[^}]*)\}\[sub\]/.exec(ui)[1];map.split(',').forEach(x=>keys.add(x.split(':')[0]));(pg.match(/ui\.sub==='(\w+)'/g)||[]).forEach(x=>keys.add(x.split("'")[1]));
 const line=gd.split('\n').find(l=>/^function introKey/.test(l));(line.match(/(?:return |\?|:)'(\w+)'/g)||[]).forEach(x=>keys.add(x.split("'")[1]));const sm=/\{log:'(\w+)',edit:'(\w+)'/.exec(line);sm.slice(1).forEach(x=>keys.add(x));
 const l=[...keys].filter(k=>k&&SELF.indexOf(k)<0&&k!=='home'&&!(TIPS[k]&&TIPS[k].length));return (l.join(' ')||'none missing')+' of '+(keys.size>=26?'enough':keys.size);},code));
/* a new function on a page he saw long ago: that step alone, once. A new player gets it with the rest and never again. Also on Home, where the tour is the introduction */
console.log('new on a page:',await (async()=>{const go=(t,s)=>p.evaluate(([t,s])=>{ui.modal=null;ui.tab='home';ui.sub='';render();ui.tab=t;ui.sub=s;render();},[t,s]);const r=[];
 await p.evaluate(()=>{window.__b=[TIPS.bgs,TIPS.stats];TIPS.bgs=TIPS.bgs.concat([['.bgc','Brand new','Try it.','tnew']]);TIPS.stats=TIPS.stats.concat([['.seg','Also new','Try it.','tnew2']]);state.tips.bgs=1;delete state.tips.stats;});
 await go('more','bgs');r.push(await shown(p),await p.evaluate(()=>TP.l.length));await next(p);await go('more','bgs');r.push(await quiet(p));
 await go('more','stats');r.push(await shown(p),await p.evaluate(()=>TP.l.length));await skip(p);await go('more','stats');r.push(await quiet(p));
 await p.evaluate(()=>{[TIPS.bgs,TIPS.stats]=window.__b;TIPS.home=[['.seg2','New at home','Try it.','tnew3']];});await go('home','');r.push(await shown(p));await next(p);await go('more','bgs');await go('home','');r.push(await quiet(p));
 await p.evaluate(()=>{delete state.tips['+tnew3'];state.tour=1;TR.on=false;tipsKeep([]);delete state.tour;tipsKeep(TIPS.home);});await go('more','bgs');await go('home','');r.push(await quiet(p));await p.evaluate(()=>{TIPS.home=[];['bgs','stats','+tnew','+tnew2','+tnew3'].forEach(k=>{delete state.tips[k];});save();});return r.join(' | ');})());
await tab(p,'more');await p.evaluate(()=>{state.tips.more=1;TP.vis='more';tipsEnd();document.querySelector('[data-act="go"][data-id="guide"]').click();});await p.waitForTimeout(300);
console.log('guide:',await p.evaluate(()=>[...document.querySelectorAll('#app .card .cap')].map(x=>x.textContent).slice(0,6).join(' | ')));
console.log('styles:',await p.evaluate(()=>UISTYLES.map(u=>u[0]).slice(0,2).join(',')));
await p.reload();await p.waitForTimeout(1500);console.log('seen after reload:',await p.evaluate(()=>Object.keys(state.tips).sort().join()));await tab(p,'plan');console.log('after reload, quests:',await quiet(p));
/* sync */
console.log('sync:',await p.evaluate(()=>{const j=x=>JSON.stringify(x),h=clHash(),t=state.tips;state.tips={r:0,zz:1};const same=clHash()===h;state.tips=t;return 'looking is no upload '+same+' | both '+j(tipsJoin({r:0,hero:1},{r:0,plan:1}))+' | replayed wins '+j(tipsJoin({r:0,hero:1},{r:1}));}));
console.log('adopt keeps seen:',await p.evaluate(()=>{const o=clSet;window.clSet=()=>{};const S=CL.session;CL.session={user:{id:'x'}};const s=JSON.parse(JSON.stringify(state));s.tips={r:0,stats:1};clAdopt(s,1);window.clSet=o;CL.session=S;return !!state.tips.stats&&!!state.tips.plan;}));
await p.evaluate(()=>{ui.tab='more';ui.sub='settings';render();document.querySelector('[data-act="tour-again"]').click();});console.log('replay resets:',await p.evaluate(()=>JSON.stringify(state.tips)+' home tour '+(state.tour===1)));await p.waitForTimeout(1500);await p.evaluate(()=>{tourEnd();});
await tab(p,'hero');console.log('after replay, hero:',await shown(p));
await c.close();
// Android app: reminders switch on by themselves once, with a heads-up
const fake=`window.__calls=[];(function(){var rec=function(n){return new Proxy({},{get:function(o,m){if(m==='then')return undefined;return function(a){window.__calls.push(n+'.'+m);return Promise.resolve(m==='requestPermissions'?{display:'granted'}:{});};}});};window.Capacitor={isNativePlatform:function(){return true;},Plugins:{LocalNotifications:rec('LN'),WidgetBridge:rec('WB'),Filesystem:rec('FS'),AppBars:rec('AB'),CapacitorUpdater:rec('CU')}};})();`;
[c,p]=await open({fake,ua:'Mozilla/5.0 (Linux; Android 14) Chrome/131 Mobile'});await p.waitForFunction(()=>SHEET.open,null,{timeout:20000}).catch(()=>0);
console.log('android notice:',await sheet(p),'| asked:',await p.evaluate(()=>window.__calls.includes('LN.requestPermissions')),'| reminder on:',await p.evaluate(()=>window.__ql.state.rem&&window.__ql.state.rem.on),'| scheduled:',await p.evaluate(()=>window.__calls.includes('LN.schedule')));
await ok(p);await p.waitForTimeout(400);await p.reload();await p.waitForTimeout(2000);
console.log('android second start:',await sheet(p),'| asked again:',await p.evaluate(()=>window.__calls.filter(x=>x==='LN.requestPermissions').length));
await c.close();
console.log('errors',JSON.stringify(errs));await b.close();})();
