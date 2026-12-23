require('./_setup');
// Habit lore: at a real habit moment the companion says one line of habit science (after the moment's own message,
// longer than a normal message, with a "New lore card!" tag). Each tip fires once ever, at most one tip a day, and every
// tip said unlocks a card in More > Collection > Habit lore; cards not found yet show ??? and a hint.
const {chromium}=require('playwright');
const SHOTS='/home/claude/style-shots';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});
await c.addInitScript(()=>{try{localStorage.setItem('ql-lore','1');}catch(e){}});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());
const bub=()=>p.evaluate(()=>{const e=document.getElementById('cbub');return e&&!e.hidden&&e.classList.contains('in')?e.querySelector('.cbub-t').innerText.replace(/\s+/g,' ').trim():'none';});
const seen=()=>p.evaluate(()=>Object.keys((window.__ql.state.lore||{}).seen||{}).join(',')||'-');
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
await p.goto(APP);await p.evaluate(()=>{showLevelUp=function(){};});await p.waitForTimeout(1500);
await p.evaluate(()=>{const S=window.__ql.state;S.quests=S.quests.filter(q=>q.kind!=='daily');S.activity=[];S.totalCompleted=0;
  S.quests.push({id:'h1',kind:'daily',title:'Read',done:{},xp:10,effort:1,streak:0},{id:'h2',kind:'daily',title:'Walk',done:{},xp:10,effort:1,streak:0},{id:'h3',kind:'daily',title:'Stretch',done:{},xp:10,effort:1,streak:0});
  localStorage.setItem('ql-bub',String(Date.now()-60000));window.__ql.commit();});
await p.waitForTimeout(400);
console.log('before any tick:',await bub(),'| seen',await seen());
// first habit ever: the moment message first, then the tip
await p.evaluate(()=>toggleRec('h1'));await p.waitForTimeout(500);console.log('moment first:',await bub());
// the first tick also earns an achievement, so the tip waits for that card to go too
let tip='none',w=0;for(;w<12000&&!/lore card/i.test(tip);w+=250){await p.waitForTimeout(250);tip=await bub();}
console.log('tip:',tip,'| waited for the box and the achievement card:',w>=3000);
console.log('box:',await p.evaluate(()=>{const e=document.getElementById('cbub').getBoundingClientRect(),n=document.querySelector('.nav>div').getBoundingClientRect();return (e.bottom<=n.top?'above the menu':'over the menu')+', inside screen: '+(e.left>=0&&e.right<=innerWidth);}));
await p.screenshot({path:SHOTS+'/lore-tip.png'});
await p.waitForTimeout(4000);console.log('still up after 4 s:',(await bub())!=='none');
await p.waitForTimeout(2000);console.log('after 6 s:',await bub());
// once ever: untick and tick again, and tick another habit
await p.evaluate(()=>{toggleRec('h1');toggleRec('h1');localStorage.setItem('ql-bub',String(Date.now()-60000));});await p.waitForTimeout(4200);
console.log('tick again:',await bub(),'| seen',await seen());
// daily cap: a different moment today (making a habit Hard) gives no tip
await p.evaluate(()=>{window.__ql.state.quests.find(q=>q.id==='h2').effort=3;localStorage.setItem('ql-bub',String(Date.now()-60000));window.__ql.commit();});await p.waitForTimeout(4200);
console.log('second moment same day:',await bub(),'| seen',await seen());
// a new day: the next moment gets its tip
await p.evaluate(()=>{const S=window.__ql.state;S.lore.day=FEAT.addDays(today(),-1);S.quests.find(q=>q.id==='h2').effort=1;localStorage.setItem('ql-bub',String(Date.now()-60000));window.__ql.commit();});await p.waitForTimeout(800);
console.log('next day:',await bub(),'| seen',await seen());
await p.evaluate(()=>document.getElementById('cbub').click());await p.waitForTimeout(500);console.log('tapped:',await bub());
// moments the app spots when it opens: a missed day, a long break
console.log('open moments:',await p.evaluate(()=>{const S=window.__ql.state,q=S.quests.find(x=>x.id==='h3'),t=today(),k=S.lore.last;
  q.streak=5;q.lastDone=FEAT.addDays(t,-2);S.lore.last=FEAT.addDays(t,-4);const m=loreMoments(null,loreSnap());S.lore.last=k;q.streak=0;q.lastDone=null;return Object.keys(m).filter(x=>x!=='fresh').join(',');}));
console.log('streak moments:',await p.evaluate(()=>{const S=window.__ql.state,q=S.quests.find(x=>x.id==='h3'),prev=loreSnap();q.lastDone=today();q.streak=7;const m=loreMoments(prev,loreSnap());q.lastDone=null;q.streak=0;return Object.keys(m).join(',');}));
// the collection: found cards open a sheet, the rest show ??? and a hint
await p.evaluate(()=>document.querySelector('.nb[data-id="more"]').click());await p.waitForTimeout(200);
await p.evaluate(()=>{document.querySelector('[data-act="go"][data-id="ach"]').click();document.querySelector('[data-act="go"][data-id="troph"]').click();});await p.waitForTimeout(300);
console.log('lore section:',await p.evaluate(()=>{const h=[...document.querySelectorAll('.sech')].find(x=>/Habit lore/i.test(x.textContent));return h?h.textContent.replace(/\s+/g,' '):'missing';}));
console.log('found cards:',await p.evaluate(()=>[...document.querySelectorAll('.lore-c:not(.lk) b')].map(x=>x.textContent).join(' | ')));
console.log('locked cards:',await p.evaluate(()=>{const l=[...document.querySelectorAll('.lore-c.lk')];return l.length+' all ??? '+l.every(x=>x.querySelector('b').textContent==='???')+' | first hint: '+l[0].querySelector('.small').textContent;}));
await p.evaluate(()=>{const h=[...document.querySelectorAll('.sech')].find(x=>/Habit lore/i.test(x.textContent));window.scrollTo(0,h.getBoundingClientRect().top+scrollY-70);});await p.waitForTimeout(300);
await p.screenshot({path:SHOTS+'/lore-collection.png'});
await p.evaluate(()=>document.querySelector('.lore-c[data-lore="tick"]').click());await p.waitForTimeout(500);
console.log('card sheet:',await p.evaluate(()=>{const e=document.getElementById('sheet');return e&&!e.hidden?e.querySelector('h2').textContent+' | '+e.querySelector('li').textContent.slice(-26)+' | '+e.querySelector('.sheet-card>p.small').textContent.slice(0,16):'none';}));
await p.screenshot({path:SHOTS+'/lore-card.png'});
await p.evaluate(()=>document.querySelector('[data-sheet="ok"]').click());await p.waitForTimeout(400);
// what was found is saved with the player's progress (a page reload is not used here: Chromium sometimes drops file:// storage on reload)
console.log('saved: seen',await p.evaluate(()=>Object.keys((JSON.parse(localStorage.getItem('life-questlog-v1')).lore||{}).seen||{}).join(',')),'| texts ok:',await p.evaluate(()=>LORE.every(L=>L.say.split(/\s+/).length<=20&&(!L.down||L.down.split(/\s+/).length<=20)&&/\([^()]*\d{4}\)$/.test(L.b))));
console.log('errors',JSON.stringify(errs));await b.close();})();
