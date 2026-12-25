const APP='file://'+require('path').resolve(__dirname,'..','index.html');
require('./_setup');
// The More menu has seven rows in two groups. Pages that used to be rows of their own sit inside them
// (Journal: Adventure log, Quotes; Trophies: Collection, Stats), the Shop also opens from Hero, and Quest ideas from Quests.
// Every old page id still opens its page, and Back returns to where the page was opened from.
const {chromium}=require('playwright');
const seed={name:'Dean',onb:1,tourDone:1,xp:0,quests:[{id:'h1',kind:'daily',title:'Read',done:{},effort:1}]};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844}});const errs=[];
await c.addInitScript(s=>{if(!localStorage.getItem('ql-test-seeded')){localStorage.setItem('ql-test-seeded','1');localStorage.setItem('life-questlog-v1',JSON.stringify(s));}},seed);
const p=await c.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/fonts.*/**',r=>r.abort());await p.route('https://api.github.com/**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(1200);
await p.evaluate(()=>{window.__ql.state.xp=BOSS.cumXp(6);window.__ql.commit();});await p.waitForTimeout(3600); /* Shop open */
const ev=(f,a)=>p.evaluate(f,a);
const ck=async s=>{await ev(s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click();},s);await p.waitForTimeout(150);};
const where=()=>ev(()=>{const h=document.querySelector('#app h2'),t=document.querySelector('#app .sg[aria-pressed="true"]');return ui.tab+(ui.sub?'/'+ui.sub:'')+' '+(h?h.textContent:'-')+(t?' › '+t.textContent:'');});
await ck('.nb[data-id="more"]');
console.log('rows:',await ev(()=>[...document.querySelectorAll('.mrow')].map(r=>r.dataset.id).join(',')),'| groups:',await ev(()=>document.querySelectorAll('#app .card ul.menu').length));
console.log('labels:',await ev(()=>[...document.querySelectorAll('.mrow > span:not(.chev) > span:first-child')].map(x=>x.textContent).join(' | ')));
// every page id a link or old menu row could use
const ids=['tools','workouts','journal','weeklog','quotes','pets','bgs','ach','troph','stats','guide','settings','feedback','shop','suggest'];const out=[];
for(const id of ids){await ck('.nb[data-id="more"]');await ev(id=>{const x=document.createElement('button');x.dataset.act='go';x.dataset.id=id;x.id='lnk';document.body.appendChild(x);x.click();x.remove();},id);await p.waitForTimeout(120);out.push(id+'='+(await where()).replace(/^more\/\S+ /,''));}
console.log('routes:',out.join(' | '));
// tabs switch inside a page, and Back from any tab goes to More
await ck('.nb[data-id="more"]');await ck('.mrow[data-id="ach"]');await ck('.sg[data-id="troph"]');await ck('.sg[data-id="stats"]');console.log('tabs:',await where());
await ck('[data-act="go"][data-id=""]');console.log('back from tab:',await where());
// pages that left the menu: reached from their own tab, Back returns there
await ck('.nb[data-id="hero"]');await ck('.hshop');console.log('shop from hero:',await where());await ck('[data-act="go"][data-id=""]');console.log('shop back:',await where());
await ck('.nb[data-id="more"]');await ck('.mrow[data-id="shop"]');console.log('shop from more:',await where());await ck('[data-act="go"][data-id=""]');console.log('shop back to more:',await where());
await ck('.nb[data-id="more"]');await ck('.mrow[data-id="tools"]');await ck('.mrow[data-id="suggest"]');console.log('ideas from tools:',await where());await ck('[data-act="go"][data-id=""]');console.log('ideas back:',await where());

// the nav button always gives the plain More menu, even after a page opened from another tab
await ck('.nb[data-id="hero"]');await ck('.hshop');await ck('.nb[data-id="more"]');await ck('.mrow[data-id="tools"]');await ck('.mrow[data-id="journal"]');await ck('.sg[data-id="quotes"]');await ck('[data-act="go"][data-id=""]');console.log('journal back:',await where());await ck('[data-act="go"][data-id=""]');console.log('nav then back:',await where());
await ck('.nb[data-id="home"]');await ev(()=>{const x=document.createElement('button');x.dataset.act='go';x.dataset.id='journal';document.body.appendChild(x);x.click();x.remove();});await ck('[data-act="go"][data-id=""]');console.log('journal from home, back:',await ev(()=>ui.tab+' '+ui.sub));await ck('.nb[data-id="more"]');
console.log('guide map:',await ev(()=>{ui.sub='guide';render();const g=[...document.querySelectorAll('#app .card')].find(x=>/Where things are/.test(x.textContent));return g?g.querySelectorAll('li').length+' lines':'missing';}));
console.log('errors',JSON.stringify(errs));await b.close();})();
