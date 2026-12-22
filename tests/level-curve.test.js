// The level curve: quick to 10, a steady climb after, and an old save keeps its level, skill levels and progress bar.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{if(localStorage.getItem('x'))return;localStorage.setItem('x','1');
 // old curve: level 37 starts at 2430 XP and takes 86; skill level 20 starts at 560.5
 localStorage.setItem('life-questlog-v1',JSON.stringify({xp:2473,gold:7,totalCompleted:60,onb:1,stats:{body:561,mind:0,craft:0,career:0,spirit:0},quests:[{id:'a',kind:'daily',title:'Habit',stat:'mind',stats:['mind'],effort:1,due:'',created:1,lastDone:null,streak:0,lastXp:0,subs:[],done:false}],bossesDefeated:[],bossUndo30:1,bossXpFix:1}));});
await p.goto(APP);await p.waitForTimeout(900);
const steps=await p.evaluate(()=>{var o=[];for(var l=1;l<99;l++)o.push(BOSS.cumXp(l+1)-BOSS.cumXp(l));return o;});
console.log('first ten quick:',steps.slice(0,9).every(x=>x<40),'| never drops:',steps.every((x,i)=>!i||x>=steps[i-1]),'| total to 99:',await p.evaluate(()=>BOSS.cumXp(99)));
const old={xp:2473,stats:{body:561},quests:[],bossUndo30:1,bossXpFix:1};
console.log('carried:',await p.evaluate(o=>{var s=normalize(o),q=BOSS.progress(s.xp,99);return 'level '+q.L+' bar '+q.pct+' body '+BOSS.skillLevelFor(s.stats.body,99)+' | again: '+(normalize(s).xp===s.xp);},old));
const x0=await p.evaluate(()=>{window.__ql.commit();return window.__ql.state.xp;});await p.reload();await p.waitForTimeout(900);
console.log('reload keeps xp:',(await p.evaluate(()=>window.__ql.state.xp))===x0);
const g=await p.evaluate(()=>{var s=window.__ql.state,a=s.xp;toggleRec('a');return s.quests[0].lastXp;});
console.log('habit still pays:',g);
console.log(await p.evaluate(()=>{state.pots={};var r=n=>Math.round(n*100)/100,a={},b={},c={},e={},sum=0;
 var A=potTake(a,300),B=potTake(b,100),C=potTake(c,100),D=potTake({},300),D2=potTake({},75),big=potTake(e,500,true),big2=potTake({},500,true);
 var back=potBack(a),again=potTake(a,300);
 return 'limit: '+[A,B,C,D,D2].join(' ')+' | big wins: '+big+' '+big2+' | undo and redo: '+(r(back)===r(again));}));
console.log(await p.evaluate(()=>{var s=window.__ql.state,x=s.xp;if(s.quests[0].lastXp)toggleRec('a');var x1=s.xp;toggleRec('a');toggleRec('a');return 'tick and undo is even: '+(Math.abs(window.__ql.state.xp-x1)<0.02);}));
console.log(await p.evaluate(()=>{var t=0;state.pots={};for(var i=0;i<10;i++)t+=potTake({},75);return 'ten Epic habits: '+t;}));
console.log(await p.evaluate(()=>{var out=[];[12,37,60,90].forEach(l=>{var s=JSON.parse(JSON.stringify(state));s.xp=BOSS.cumXp(l)+5.37;s.stats.body=BOSS.cumXp(20)/2+1.1;
 var w=clWire(s),x=w.xp,L=1;while(49*L+L*(L+1)/2<=x)L++;var b=normalize(w);w.xp+=1;out.push(L===l&&b.xp===s.xp&&b.stats.body===s.stats.body&&!b.n2&&BOSS.levelFor(normalize(w).xp,99)>=l);});return 'online copy: '+out.join(' ');}));
console.log(await p.evaluate(()=>{state.pots={};state.stats={body:0,mind:0,craft:0,career:0,spirit:0};var a=mk('main','A','body',5),b=mk('main','B','mind',5);state.quests.push(a,b);var x=state.xp;claim(a.id);claim(b.id);reopen(a.id);reopen(b.id);
 return 'claim and reopen: body '+state.stats.body+' mind '+state.stats.mind;}));
console.log('errors',JSON.stringify(errs));await b.close();})();
