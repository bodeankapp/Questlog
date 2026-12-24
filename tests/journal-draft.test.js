// Journal: unsaved text survives any re-render (forced render, a timer finishing and its "Mark done" tap),
// and a past entry is edited in place with its own text box, Save and Cancel.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('**/fonts.*/**',r=>r.abort());
await p.addInitScript(()=>{if(localStorage.getItem('x'))return;localStorage.setItem('x','1');
 const now=Date.now(),k=v=>String(v).padStart(2,'0'),d=new Date(now),day=d.getFullYear()+'-'+k(d.getMonth()+1)+'-'+k(d.getDate()),t1=now-3600e3;
 const mk=(id,title,extra)=>Object.assign({id,kind:'daily',title,stat:'body',stats:['body'],effort:1,due:'',created:1,lastDone:null,streak:0,lastXp:0,subs:[],done:false,doneAt:null,awarded:0,days:[],req:[]},extra||{});
 localStorage.setItem('life-questlog-v1',JSON.stringify({xp:3000,gold:100,quests:[mk('g','Gym',{tmin:5})],
  journal:[{id:'j1',date:day,t:t1,text:'Morning run felt heavy.',mood:2,tags:['run']}]}));});
await p.goto(APP);await p.waitForTimeout(900);
const openJournal=()=>p.evaluate(()=>{ui.tab='more';ui.sub='journal';window.__ql.render();});
const val=id=>p.evaluate(i=>{const e=document.getElementById(i);return e?e.value:'(none)';},id);
await openJournal();await p.waitForTimeout(200);

// 1. draft survives a forced render, with focus and caret kept
await p.click('#j-text');await p.keyboard.type('Half a new note');
await p.evaluate(()=>{const e=document.getElementById('j-text');e.setSelectionRange(4,4);});
await p.evaluate(()=>window.__ql.render());
console.log('after render:',await val('j-text'),'| focus',await p.evaluate(()=>document.activeElement.id),'caret',await p.evaluate(()=>document.activeElement.selectionStart));
await p.evaluate(()=>window.__ql.commit());await p.waitForTimeout(100);
console.log('after commit:',await val('j-text'));

// 2. a timer finishes while typing; its banner appears and "Mark done" is tapped
await p.click('#j-text');await p.keyboard.press('End');await p.keyboard.type(' about the timer');
await p.fill('#j-tags','work');
await p.evaluate(()=>{window.__ql.state.timers=window.__ql.state.timers||{};window.__ql.state.timers.qg={end:Date.now()-1};tmCheck();});await p.waitForTimeout(100);
console.log('banner:',await p.locator('[data-act=tm-done]').count(),'| text',await val('j-text'));
await p.click('[data-act=tm-done]');await p.waitForTimeout(400);
await p.evaluate(()=>{window.__ql.state.timers={};if(window.__ql.state.lvlUp)window.__ql.state.lvlUp=null;ui.modal=null;ui.tab='more';ui.sub='journal';window.__ql.render();});
console.log('after mark done:',await val('j-text'),'| tags',await val('j-tags'),'| gym done',await p.evaluate(()=>window.__ql.state.quests[0].done||!!window.__ql.state.quests[0].lastDone));

// 3. inline edit of the past entry: main box keeps the draft, edit box is in the entry card
await p.click('[data-act=jedit][data-id=j1]');await p.waitForTimeout(100);
console.log('inline:',await p.evaluate(()=>{const ta=document.getElementById('je-text');return !!ta&&!!ta.closest('.card').querySelector('[data-act=jcancel]')&&ta.closest('[data-form]').dataset.form;}),
 '| main box',await val('j-text'),'| edit box',await val('je-text'),'| tags',await val('je-tags'),'| focus',await p.evaluate(()=>document.activeElement.id));
await p.fill('#je-text','Morning run felt heavy, but I finished it.');
await p.evaluate(()=>window.__ql.render());
console.log('edit after render:',await val('je-text'),'| main',await val('j-text'));
await p.click('[data-act=jemood][data-id="4"]');
await p.fill('#je-tags','run, proud');
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='.toast,.cbub,.celeb{display:none!important}';document.head.appendChild(s);document.querySelector('.jedit').scrollIntoView({block:'center'});});
await p.screenshot({path:process.env.SHOT||require('os').tmpdir()+'/journal-inline.png'});
await p.click('[data-form=jedit] button[type=submit]');await p.waitForTimeout(200);
console.log('saved:',JSON.stringify(await p.evaluate(()=>window.__ql.state.journal.map(e=>({id:e.id,text:e.text,mood:e.mood,tags:e.tags})))),'| edit box gone',await val('je-text'),'| main',await val('j-text'));

// 4. cancel leaves the entry alone; the main box still saves a new entry
await p.click('[data-act=jedit][data-id=j1]');await p.fill('#je-text','throw this away');await p.click('[data-act=jcancel]');await p.waitForTimeout(100);
console.log('after cancel:',await p.evaluate(()=>window.__ql.state.journal[0].text));
await p.click('[data-form=journal] button[type=submit]');await p.waitForTimeout(300);
console.log('new entry:',JSON.stringify(await p.evaluate(()=>window.__ql.state.journal.map(e=>e.text))),'| box now',JSON.stringify(await val('j-text')));
// 5. the app restarts in the middle of a sentence (an update, or Android closing it): text, tags, mood and page are back
await openJournal();await p.click('#j-text');await p.keyboard.type('Today I was thinking ab');await p.fill('#j-tags','calm');await p.evaluate(()=>{ui.jMood=4;});await p.evaluate(()=>window.__ql.render());
await p.reload();await p.waitForTimeout(900);console.log('after a restart:',await val('j-text'),'|',await val('j-tags'),'| mood',await p.evaluate(()=>ui.jMood),'| page',await p.evaluate(()=>ui.sub));
await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('ql-draft'));o.t-=5*36e5;localStorage.setItem('ql-draft',JSON.stringify(o));});await p.reload();await p.waitForTimeout(900);
console.log('hours later:',await p.evaluate(()=>ui.tab));await openJournal();console.log('still there:',await val('j-text'));
await p.evaluate(()=>{ui.jEdit=null;});await p.click('[data-form=journal] button[type=submit]');await p.waitForTimeout(300);console.log('gone once saved:',await p.evaluate(()=>localStorage.getItem('ql-draft')));
await p.evaluate(()=>{ui.modal=null;ui.tab='more';ui.sub='journal';window.__ql.render();});await p.click('[data-act=jedit][data-id=j1]');await p.fill('#je-text','A better ending');await p.reload();await p.waitForTimeout(900);console.log('an edit too:',await val('je-text'));
await p.evaluate(()=>{localStorage.setItem('ql-draft','{broken');});await p.reload();await p.waitForTimeout(700);console.log('broken draft:',await p.evaluate(()=>!!document.querySelector('.nav')));
// 6. the updater waits while he writes
await p.evaluate(()=>{window.__u=[];const o=nPlug;window.nPlug=n=>n==='CapacitorUpdater'?{setMultiDelay:x=>{__u.push('hold '+x.delayConditions[0].kind);return Promise.resolve();},cancelDelay:()=>{__u.push('free');return Promise.resolve();}}:o(n);NV.hold=false;});
await openJournal();await p.click('#j-text');await p.keyboard.type('Dear diary');await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(600);const mid=await p.evaluate(()=>__u.join());
await p.click('[data-form=journal] button[type=submit]');await p.waitForTimeout(800);console.log('updates wait:',mid,'| after saving:',await p.evaluate(()=>__u.join()));
console.log('errors',errs);await b.close();})();
