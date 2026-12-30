// The names of the two best grades. Inside the app the rarest is 'mythic' and the second 'legendary'; the player reads them the other way round: Legendary is the rarest, Mythic the second.
// This test walks through the real app and compares the word on the screen with the id of the item. DUMP=1 prints every sentence with one of the two words, to read them by hand.
const APP='file://'+require('path').resolve(__dirname,'..','index.html');require('./_setup');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:860}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/fonts.*/**',r=>r.abort());await p.goto(APP);await p.waitForTimeout(900);
const E=(f,a)=>p.evaluate(f,a);
await E(()=>{window.SAID=[];const pl=(s)=>s.replace(/\s+/g,' ').trim();
  /* everything he can read or hear: texts per block, labels for screen readers, titles */
  window.grab=w=>{document.querySelectorAll('body *').forEach(e=>{if(/^(SCRIPT|STYLE)$/.test(e.tagName))return;['aria-label','title','placeholder','alt'].forEach(a=>{const v=e.getAttribute(a);if(v)SAID.push([w,pl(v)]);});const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(own)SAID.push([w,pl((e.closest('p,li,h1,h2,h3,button,small,th,span')||e).textContent).slice(0,300)]);});};
  const T=toast;window.toast=function(m){SAID.push(['toast',String(m)]);return T.apply(null,arguments);};
  state.onb=1;state.tourDone=1;state.xp=BOSS.cumXp(99);state.doorOpen=true;state.chestsOpened=9;state.gold=99999;state.shards=5000;state.shards2=300;state.shards3=100;ui.seenLv=lvl();
  state.equipped={weapon:{mythic:'m_snooze',il:60},helm:LOOT.makeItem('helm','legendary',60),chest:LOOT.makeItem('chest','ultra',60),legs:LOOT.makeItem('legs','rare',50),boots:LOOT.makeItem('boots','uncommon',50),trinket:LOOT.makeItem('trinket','common',50)};
  state.inventory=['common','uncommon','rare','ultra','legendary','mythic'].map(r=>LOOT.makeItem('helm',r,50)).concat([SETS.make('snooze','helm',50),{mythic:'m_golem',il:50}]);
  state.bossesDefeated=realmOrder(false).slice();state.bossesDefeated.forEach(i=>{if(i<9)state.trophies.push({boss:i,date:'2026-01-01',level:9,rounds:4});});commit();});
await p.waitForTimeout(300);
// 1. the word of an item against its id, in every place that shows one
console.log('labels:',await E(()=>{const W={common:'Common',uncommon:'Uncommon',rare:'Rare',ultra:'Ultra',legendary:'Mythic',mythic:'Legendary'},bad=[],ck=(w,r,t)=>{const g=(t.match(/\b(Common|Uncommon|Rare|Ultra|Mythic|Legendary)\b/g)||[]);if(!g.includes(W[r])||g.some(x=>x!==W[r]))bad.push(w+' '+r+' says '+t.slice(0,80));};let n=0;
  Object.keys(W).forEach(r=>{if(rlabel(r)!==W[r])bad.push('rlabel '+r);n++;});
  const strip=(t,it)=>t.split(it.name).join('');ui.tab='hero';ui.sub='store';ui.modal=null;render();
  document.querySelectorAll('.store .srh').forEach(e=>{const r=upRef(e.dataset.id),it=resolveItem(r,lvl());ck('Storage tile',it.rarity,strip(e.getAttribute('aria-label'),it));n++;});
  ui.sub='';render();document.querySelectorAll('.pd-c').forEach(e=>{const it=resolveItem(state.equipped[e.dataset.id],lvl());ck('Hero slot',it.rarity,strip(e.getAttribute('aria-label'),it));n++;});
  ck('hero picture','mythic',(/weapon (\w+)/.exec(heroSvg())||[])[1].replace(/^./,x=>x.toUpperCase()));ck('hero picture','legendary',(/helm (\w+)/.exec(heroSvg())||[])[1].replace(/^./,x=>x.toUpperCase()));n+=2;
  state.inventory.map(itemId).concat(SLOTS.map(s=>'e:'+s)).forEach(id=>{const it=resolveItem(upRef(id),lvl());ui.modal={type:'item',id};render();ck('item window',it.rarity,document.querySelector('.is-r').textContent);grab('item '+it.rarity);['lv','up'].forEach(k=>{ui.sk=k;render();grab('item '+k);});ui.sk='';n++;});
  state.inventory.forEach(r=>{const it=resolveItem(r,lvl());const d=document.createElement('div');d.innerHTML=itemHtml(r,{});ck('loot window',it.rarity,d.querySelector('.rar').textContent);n++;});
  SETS.LIST.forEach(d=>SLOTS.forEach(sl=>{const x=setItem(d.id,sl);if((x.rarity==='mythic')!==(sl===d.crown))bad.push('set piece '+d.id+sl);n++;}));
  if(!LOOT.describe(LOOT.makeItem('helm','legendary',40)).includes('[Mythic]'))bad.push('describe');
  ui.modal=null;render();return n+' checked | wrong: '+(bad.join(' ; ')||'none');}));
console.log('shards:',await E(()=>{const g=k=>getComputedStyle(document.documentElement);return [0,1,2].map(k=>TIERN[k]).join(', ')+' | breaking an item of the second grade gives '+shTxt(brkVal(LOOT.makeItem('helm','legendary',40)))+' | '+chestSh('month')+' | the ids kept their place: '+(TIERK.join()==='shards,shards2,shards3'&&JORD.join()==='common,uncommon,rare,ultra,legendary,mythic'&&LOOT.mythicOdds(50,0,null)<LOOT.odds(50,0,null)[4]);}));
console.log('achievements:',await E(()=>{const a=i=>FEAT.ACHIEVEMENTS.find(x=>x.id===i);return [a('legendary').name+': '+a('legendary').desc,a('level_50').name,a('level_75').name].join(' | ')+' | still counts the same find: '+(()=>{const has=f=>{const s=JSON.parse(JSON.stringify(state)),c=makeCtx();c.legendaryFound=f;s.legendaryFound=f;return a('legendary').test(s,c);};return has(true)&&!has(false);})();}));
// 2. a chest with one of each, opened for real
await E(()=>{ui.modal={type:'loot',nolk:1,ids:state.inventory.slice(0,6).map(itemId),title:'Monthly chest',note:'+10 gold'+chestSh('month')};state.fx=true;render();});await p.waitForTimeout(400);await E(()=>document.querySelector('.jc').click());await p.waitForTimeout(3600);
console.log('chest:',await E(()=>{grab('chest');return [...document.querySelectorAll('.jc-it')].map(e=>/jr(\d)/.exec(e.className)[1]+' '+e.querySelector('.jc-tx span').textContent.split(' ')[0]).join(', ');}));await E(()=>{const c=document.querySelector('.jc');if(c)c.click();});await p.waitForTimeout(500);await E(()=>{grab('loot window');ui.modal=null;render();});
// 3. every page and window
const pages=await E(()=>{const seen=[],go=(t,s,w)=>{ui.tab=t;ui.sub=s||null;ui.info=new Proxy({},{get:()=>1,has:()=>true});ui.open=new Proxy({},{get:()=>true});try{render();}catch(e){seen.push('BROKE '+t+'/'+s+' '+e.message);}grab(t+'/'+(s||''));seen.push(t+'/'+(s||''));};
  for(const [t,s] of [['home'],['plan'],['dungeon'],['hero'],['hero','sets'],['hero','shop'],['hero','store'],['more'],['more','tools'],['more','oldq'],['more','workouts'],['more','stats'],['more','ach'],['more','troph'],['more','compass'],['more','guide'],['more','settings'],['more','pets'],['more','bgs'],['more','quotes'],['more','projects'],['more','suggest'],['more','weeklog'],['more','journal'],['more','feedback']])go(t,s);
  const M=[{type:'hstats'},{type:'look'},{type:'odds',kind:'day'},{type:'odds',kind:'week'},{type:'dkey'},{type:'dinfo'},{type:'tmap'},{type:'setin',id:'drake'}].concat(BOSS.BOSSES.map((x,i)=>({type:'boss',id:i})),SETS.LIST.map(d=>({type:'set',id:d.id})),COMP.LIST.map(c=>({type:'pet',id:c.id})),[...Array(9).keys()].map(i=>({type:'trophy',i})));
  ui.tab='hero';ui.sub=null;ui.info={};ui.open=new Proxy({},{get:()=>true});let bad=0;M.forEach(m=>{ui.modal=m;try{render();grab('window '+m.type);}catch(e){seen.push('BROKE '+m.type+' '+e.message);bad++;}});ui.modal=null;ui.open={};render();
  /* the introductions and what the app says by itself */
  const walk=(o,w,d)=>{if(d>6||!o)return;if(typeof o==='string')SAID.push([w,o]);else if(typeof o==='object')Object.keys(o).forEach(k=>walk(o[k],w,d+1));};walk(TIPS,'introduction',0);walk(INTRO,'guide',0);walk(GUIDE_RULES,'guide',0);walk(QUESTBOOK,'quest',0);walk(FEAT.ACHIEVEMENTS.map(a=>[a.name,a.desc]),'achievement',0);if(typeof SEASONS!=='undefined')walk(SEASONS,'season',0);
  selHold('m_golem');selEnd();ui.modal=null;shPay(2,9999);buyShard(2);prestigeItem('e:weapon');SAID.push(['prestige',prestigeInfo({mythic:'m_snooze',il:60}).replace(/<[^>]+>/g,' ')],['companion gift',(()=>{const l=state.companion?1:0,o=petChests.toString();return (/head:'([^']*)'/.exec(o)||[])[1]+l;})()]);
  chestList().concat(advChests()).forEach(c=>SAID.push(['chest list',[c.title,c.sub,c.head,c.note].join(' ')]));render();return seen;});
console.log('pages:',pages.length,'| broke:',pages.filter(x=>/^BROKE/.test(x)).join(' ; ')||'none');
// 4. what may never be said again. The same phrases are looked for in the code, for texts this walk does not reach
const WRONG=[/legendary shards?/i,/\+?\d+ legendary\b(?! (piece|item))/i,/legendary (?:find|piece of gear)/i,/ultras?,? (?:and|or|,)? ?legendar/i,/mythic items? (?:cannot|can)/i,/boss(?:'s|\\'s)? mythic/i,/(?:your|this|next to a|first) mythic(?! (?:shard|piece))/i,/mythic (?:item|gear) (?:from|of) (?:a|the) boss/i,/mythics and set pieces/i,/mythic sets?\b/i,/mythic quests?\b/i,/^(?:mythic|legendary|ultra|common|uncommon|rare)$/];
const said=await E(()=>SAID),hit=said.filter(x=>/mythic|legendar/i.test(x[1])),bad=[...new Set(hit.filter(x=>WRONG.some(r=>r.test(x[1]))).map(x=>x.join(': ')))];
if(process.env.DUMP)console.log([...new Set(hit.map(x=>x.join(': ')))].join('\n'));
console.log('walked:',said.length>4000,'texts, with one of the words:',hit.length>40,'| wrong:',bad.slice(0,8).join(' ; ')||'none');
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..'),code=[];for(const f of fs.readdirSync(R).filter(f=>/\.(js|html|webmanifest)$/.test(f)&&!/^(viewer3d|sfx-data)\.js$/.test(f))){const s=fs.readFileSync(path.join(R,f),'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|\s)\/\/.*$/gm,'');
  (s.match(/'(?:[^'\\\n]|\\.)*'/g)||[]).forEach(q=>{const t=q.slice(1,-1);if(t.length>9&&WRONG.slice(0,-1).some(r=>r.test(t)))code.push(f+': '+t.slice(0,90));});}
const nat=[];(function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const q=path.join(d,f.name);if(f.isDirectory())w(q);else if(/\.(xml|java|kt|json|swift|sql|ts)$/.test(f.name)&&/mythic|legendary/i.test(fs.readFileSync(q,'utf8')))nat.push(f.name);}})(path.join(R,'android-build'));
console.log('in the code:',code.join(' ; ')||'none','| native texts:',nat.join()||'none');
console.log('errors',JSON.stringify(errs));await b.close();})();
